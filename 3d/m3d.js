var Yd=0,Bh=1,Kd=2;var qs=1,Zd=2,Hr=3,vi=0,mn=1,Zt=2,Ys=0,Wr=1,kh=2,zh=3,Vh=4,Jd=5;var Ks=100,$d=101,jd=102,Qd=103,ep=104,tp=200,np=201,ip=202,sp=203,Gh=204,Hh=205,rp=206,ap=207,op=208,lp=209,cp=210,hp=211,up=212,fp=213,dp=214,nl=0,il=1,sl=2,Er=3,rl=4,al=5,ol=6,ll=7,El=0,pp=1,mp=2,$n=0,Wh=1,Xh=2,qh=3,Ja=4,Yh=5,Kh=6,Zh=7,Ch="attached",gp="detached",Jh=300,Zs=301,Xr=302,Rl=303,Cl=304,Hn=1e3,Kn=1001,Rr=1002,Xt=1003,Il=1004;var Js=1005;var en=1006,qr=1007;var jn=1008;var Un=1009,$h=1010,jh=1011,Yr=1012,Pl=1013,hi=1014,Xn=1015,ui=1016,Ll=1017,Nl=1018,$s=1020,Qh=35902,eu=35899,tu=1021,nu=1022,Qn=1023,Oi=1026,Yi=1027,Dl=1028,Ul=1029,ps=1030,Fl=1031;var Ol=1033,$a=33776,ja=33777,Qa=33778,eo=33779,Bl=35840,kl=35841,zl=35842,Vl=35843,Gl=36196,Hl=37492,Wl=37496,Xl=37488,ql=37489,to=37490,Yl=37491,Kl=37808,Zl=37809,Jl=37810,$l=37811,jl=37812,Ql=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,ac=37820,oc=37821,lc=36492,cc=36494,hc=36495,uc=36283,fc=36284,no=36285,dc=36286,xp=2200,_p=2201,yp=2202,Ds=2300,Us=2301,el=2302,Ih=2303,Ps=2400,Ls=2401,Aa=2402,pc=2500,vp=2501,iu=0,io=1,Kr=2,Mp=3200;var so=0,Sp=1,fi="",Ft="srgb",En="srgb-linear",Ea="linear",_t="srgb";var tl=7680;var bp=519,wp=512,Tp=513,Ap=514,su=515,Ep=516,Rp=517,ru=518,au=519,ou=35044;var lu="300 es",Zn=2e3,Cr=2001;function cg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cp(){let n=Ir("canvas");return n.style.display="block",n}var od={},Pr=null;function Ra(...n){let e="THREE."+n.shift();Pr?Pr("log",e,...n):console.log(e,...n)}function Ip(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=Ip(n);let e="THREE."+n.shift();if(Pr)Pr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function qe(...n){n=Ip(n);let e="THREE."+n.shift();if(Pr)Pr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ns(...n){let e=n.join(" ");e in od||(od[e]=!0,Oe(...n))}function Pp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Lp={[nl]:nl,[sl]:ol,[rl]:rl,[Er]:al,[il]:il,[ol]:sl,[ll]:ll,[al]:Er},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=1234567,wa=Math.PI/180,Fs=180/Math.PI;function Mi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function cu(n,e){return(n%e+e)%e}function ug(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function fg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ta(n,e,t){return(1-t)*n+t*e}function dg(n,e,t,i){return Ta(n,e,1-Math.exp(-t*i))}function pg(n,e=1){return e-Math.abs(cu(n,e*2)-e)}function mg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function gg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function xg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function _g(n,e){return n+Math.random()*(e-n)}function yg(n){return n*(.5-Math.random())}function vg(n){n!==void 0&&(ld=n);let e=ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mg(n){return n*wa}function Sg(n){return n*Fs}function bg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function wg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uu(n,e){if(e.constructor===Float32Array)return n;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function fu(n,e){if(e.constructor===Float32Array)return n;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var gc={DEG2RAD:wa,RAD2DEG:Fs,generateUUID:Mi,clamp:at,euclideanModulo:cu,mapLinear:ug,inverseLerp:fg,lerp:Ta,damp:dg,pingpong:pg,smoothstep:mg,smootherstep:gg,randInt:xg,randFloat:_g,randFloatSpread:yg,seededRandom:vg,degToRad:Mg,radToDeg:Sg,isPowerOfTwo:bg,ceilPowerOfTwo:wg,floorPowerOfTwo:hu,setQuaternionFromProperEuler:Tg,normalize:fu,denormalize:uu},je=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),w=Math.sin(S);m=Math.sin(m*S)/w,o=Math.sin(o*S)/w,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rh.copy(this).projectOnVector(e),this.sub(rh)}reflect(e){return this.sub(rh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new F,cd=new xt,Ye=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],S=s[1],w=s[4],y=s[7],v=s[2],M=s[5],_=s[8];return r[0]=a*x+o*S+l*v,r[3]=a*g+o*w+l*M,r[6]=a*m+o*y+l*_,r[1]=c*x+h*S+u*v,r[4]=c*g+h*w+u*M,r[7]=c*m+h*y+u*_,r[2]=d*x+f*S+p*v,r[5]=d*g+f*w+p*M,r[8]=d*m+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(e,t)),this}rotate(e){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-e)),this}translate(e,t){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ah=new Ye,hd=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ag(){let n={enabled:!0,workingColorSpace:En,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[En]:{primaries:e,whitePoint:i,transfer:Ea,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var it=Ag();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fr===void 0&&(fr=Ir("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=fr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oh(s[a].image)):r.push(oh(s[a]))}else r=oh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Rg=0,lh=new F,tn=class n extends li{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Kn,s=Kn,r=en,a=jn,o=Qn,l=Un,c=n.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Mi(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Jh;tn.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,y=(f+1)/2,v=(m+1)/2,M=(h+d)/4,_=(u+x)/4,b=(p+g)/4;return w>y&&w>v?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=_/i):y>v?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=b/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=_/r,s=b/r),this.set(i,s,r,t),this}let S=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-p)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends li{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends hl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ca=class extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xe=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,x,g)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Ig)}lookAt(e,t,i){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ss.crossVectors(i,Vn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ss.crossVectors(i,Vn)),ss.normalize(),Co.crossVectors(Vn,ss),s[0]=ss.x,s[4]=Co.x,s[8]=Vn.x,s[1]=ss.y,s[5]=Co.y,s[9]=Vn.y,s[2]=ss.z,s[6]=Co.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],S=i[3],w=i[7],y=i[11],v=i[15],M=s[0],_=s[4],b=s[8],T=s[12],E=s[1],N=s[5],L=s[9],I=s[13],C=s[2],P=s[6],B=s[10],z=s[14],ie=s[3],Z=s[7],Q=s[11],Y=s[15];return r[0]=a*M+o*E+l*C+c*ie,r[4]=a*_+o*N+l*P+c*Z,r[8]=a*b+o*L+l*B+c*Q,r[12]=a*T+o*I+l*z+c*Y,r[1]=h*M+u*E+d*C+f*ie,r[5]=h*_+u*N+d*P+f*Z,r[9]=h*b+u*L+d*B+f*Q,r[13]=h*T+u*I+d*z+f*Y,r[2]=p*M+x*E+g*C+m*ie,r[6]=p*_+x*N+g*P+m*Z,r[10]=p*b+x*L+g*B+m*Q,r[14]=p*T+x*I+g*z+m*Y,r[3]=S*M+w*E+y*C+v*ie,r[7]=S*_+w*N+y*P+v*Z,r[11]=S*b+w*L+y*B+v*Q,r[15]=S*T+w*I+y*z+v*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],S=l*f-c*d,w=o*f-c*u,y=o*d-l*u,v=a*f-c*h,M=a*d-l*h,_=a*u-o*h;return t*(x*S-g*w+m*y)-i*(p*S-g*v+m*M)+s*(p*w-x*v+m*_)-r*(p*y-x*M+g*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],S=t*o-i*a,w=t*l-s*a,y=t*c-r*a,v=i*l-s*o,M=i*c-r*o,_=s*c-r*l,b=h*x-u*p,T=h*g-d*p,E=h*m-f*p,N=u*g-d*x,L=u*m-f*x,I=d*m-f*g,C=S*I-w*L+y*N+v*E-M*T+_*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=(o*I-l*L+c*N)*P,e[1]=(s*L-i*I-r*N)*P,e[2]=(x*_-g*M+m*v)*P,e[3]=(d*M-u*_-f*v)*P,e[4]=(l*E-a*I-c*T)*P,e[5]=(t*I-s*E+r*T)*P,e[6]=(g*y-p*_-m*w)*P,e[7]=(h*_-d*y+f*w)*P,e[8]=(a*L-o*E+c*b)*P,e[9]=(i*E-t*L-r*b)*P,e[10]=(p*M-x*y+m*S)*P,e[11]=(u*y-h*M-f*S)*P,e[12]=(o*T-a*N-l*b)*P,e[13]=(t*N-i*T+s*b)*P,e[14]=(x*w-p*v-g*S)*P,e[15]=(h*v-u*w+d*S)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,S=l*c,w=l*h,y=l*u,v=i.x,M=i.y,_=i.z;return s[0]=(1-(x+m))*v,s[1]=(f+y)*v,s[2]=(p-w)*v,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+m))*M,s[6]=(g+S)*M,s[7]=0,s[8]=(p+w)*_,s[9]=(g-S)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=dr.set(s[0],s[1],s[2]).length(),o=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let c=1/a,h=1/o,u=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Zn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Zn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Cr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Zn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Zn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Cr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},dr=new F,si=new Xe,Cg=new F(0,0,0),Ig=new F(1,1,1),ss=new F,Co=new F,Vn=new F,fd=new Xe,dd=new xt,xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dd.setFromEuler(this),this.setFromQuaternion(dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,pd=new F,pr=new xt,Ii=new Xe,Io=new F,ma=new F,Lg=new F,Ng=new xt,md=new F(1,0,0),gd=new F(0,1,0),xd=new F(0,0,1),_d={type:"added"},Dg={type:"removed"},mr={type:"childadded",child:null},ch={type:"childremoved",child:null},Nt=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new xi,i=new xt,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ye}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Io.copy(e):Io.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(ma,Io,this.up):Ii.lookAt(Io,ma,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Ii),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),mr.child=e,this.dispatchEvent(mr),mr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dg),ch.child=e,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,Lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Ng,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nt.DEFAULT_UP=new F(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new An;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Po={h:0,s:0,l:0};function hh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=cu(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=hh(a,r,e+1/3),this.g=hh(a,r,e),this.b=hh(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=Np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return it.workingToColorSpace(vn.copy(this),e),Math.round(at(vn.r*255,0,255))*65536+Math.round(at(vn.g*255,0,255))*256+Math.round(at(vn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(vn.copy(this),t);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Ft){it.workingToColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,s=vn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Po);let i=Ta(rs.h,Po.h,t),s=Ta(rs.s,Po.s,t),r=Ta(rs.l,Po.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Ce;Ce.NAMES=Np;var Pa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bi=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new F,Pi=new F,uh=new F,Li=new F,gr=new F,xr=new F,yd=new F,fh=new F,dh=new F,ph=new F,mh=new St,gh=new St,xh=new St,hs=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),Pi.subVectors(i,t),uh.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Pi),l=ri.dot(uh),c=Pi.dot(Pi),h=Pi.dot(uh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(e,t),gh.fromBufferAttribute(e,i),xh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mh,r.x),a.addScaledVector(gh,r.y),a.addScaledVector(xh,r.z),a}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),Pi.subVectors(e,t),ri.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ri.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,i),xr.subVectors(r,i),fh.subVectors(e,i);let l=gr.dot(fh),c=xr.dot(fh);if(l<=0&&c<=0)return t.copy(i);dh.subVectors(e,s);let h=gr.dot(dh),u=xr.dot(dh);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(gr,a);ph.subVectors(e,r);let f=gr.dot(ph),p=xr.dot(ph);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(xr,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return yd.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(yd,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(gr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),No.subVectors(this.max,ga),_r.subVectors(e.a,ga),yr.subVectors(e.b,ga),vr.subVectors(e.c,ga),as.subVectors(yr,_r),os.subVectors(vr,yr),Es.subVectors(_r,vr);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Es.z,Es.y,as.z,0,-as.x,os.z,0,-os.x,Es.z,0,-Es.x,-as.y,as.x,0,-os.y,os.x,0,-Es.y,Es.x,0];return!_h(t,_r,yr,vr,No)||(t=[1,0,0,0,1,0,0,0,1],!_h(t,_r,yr,vr,No))?!1:(Do.crossVectors(as,os),t=[Do.x,Do.y,Do.z],_h(t,_r,yr,vr,No))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new F,new F,new F,new F,new F,new F,new F,new F],ai=new F,Lo=new Wn,_r=new F,yr=new F,vr=new F,as=new F,os=new F,Es=new F,ga=new F,No=new F,Do=new F,Rs=new F;function _h(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rs.fromArray(n,r);let o=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),h=i.dot(Rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new F,Uo=new je,Fg=0,wt=class extends li{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ou,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fu(e,this.array)}};var Os=class extends wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var La=class extends wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Mt=class extends wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Og=new Wn,xa=new F,yh=new F,In=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Og.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(yh)),this.expandByPoint(xa.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bg=0,Yn=new Xe,vh=new Nt,Mr=new F,Gn=new Wn,_a=new Wn,hn=new F,Ot=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cg(e)?La:Os)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return vh.lookAt(e),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Gn.min,_a.min),Gn.expandByPoint(hn),hn.addVectors(Gn.max,_a.max),Gn.expandByPoint(hn)):(Gn.expandByPoint(_a.min),Gn.expandByPoint(_a.max))}Gn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(e,c),hn.add(Mr)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new F,l[T]=new F;let h=new F,u=new F,d=new F,f=new je,p=new je,x=new je,g=new F,m=new F;function S(T,E,N){c[T]=c[E]=c[N]=1,h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,N),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(L),o[T].add(g),o[E].add(g),o[N].add(g),l[T].add(m),l[E].add(m),l[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,E=w.length;T<E;++T){let N=w[T],L=N.start,I=N.count;for(let C=L,P=L+I;C<P;C+=3)S(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new F,v=new F,M=new F,_=new F;function b(T){M.fromBufferAttribute(s,T),_.copy(M);let E=o[T];y.copy(E),y.sub(M.multiplyScalar(M.dot(E))).normalize(),v.crossVectors(_,E);let L=v.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,L)}for(let T=0,E=i.count;T<E;++T)c[T]&&b(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new wt(d,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ou,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function vd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Mi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Tn=new F,Ur=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?mc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):fu(e,this.data.array)}},Mh=new F,kg=new F,zg=new Ye,oi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mh.subVectors(i,t).cross(kg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||zg.getNormalMatrix(e),s=this.coplanarPoint(Mh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vg=0,Rn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Wr,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Hh,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Di=new F,Sh=new F,Fo=new F,Oo=new F,Bs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Sh.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Oo.copy(this.origin).sub(Sh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fo),o=Oo.dot(this.direction),l=-Oo.dot(Fo),c=Oo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sh).addScaledVector(Fo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=i.x-a.x,S=i.y-a.y,w=i.z-a.z,y=Math.abs(l),v=Math.abs(c),M=Math.abs(h),_,b,T,E,N,L,I,C,P,B,z,ie;if(y>=v&&y>=M?(T=l,L=u,P=p,ie=m,l>=0?(_=c,b=h,E=d,N=f,I=x,C=g,B=S,z=w):(_=h,b=c,E=f,N=d,I=g,C=x,B=w,z=S)):v>=M?(T=c,L=d,P=x,ie=S,c>=0?(_=h,b=l,E=f,N=u,I=g,C=p,B=w,z=m):(_=l,b=h,E=u,N=f,I=p,C=g,B=m,z=w)):(T=h,L=f,P=g,ie=w,h>=0?(_=l,b=c,E=u,N=d,I=p,C=x,B=m,z=S):(_=c,b=l,E=d,N=u,I=x,C=p,B=S,z=m)),T===0)return null;let Z=_/T,Q=b/T,Y=1/T,q=E-Z*L,ue=N-Q*L,W=I-Z*P,se=C-Q*P,X=B-Z*ie,ee=z-Q*ie,te=X*se-ee*W,D=q*ee-ue*X,O=W*ue-se*q;if(s){if(te<0||D<0||O<0)return null}else if((te<0||D<0||O<0)&&(te>0||D>0||O>0))return null;let V=te+D+O;if(V===0)return null;let j=Y*(te*L+D*P+O*ie);return(V>0?j<0:j>0)?null:this.at(j/V,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Md=new Xe,Cs=new Bs,Bo=new In,Sd=new F,ko=new F,zo=new F,Vo=new F,bh=new F,Go=new F,bd=new F,Ho=new F,ct=class extends Nt{constructor(e=new Ot,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(bh.fromBufferAttribute(u,e),a?Go.addScaledVector(bh,h):Go.addScaledVector(bh.sub(t),h))}t.add(Go)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(Bo.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Bo,Sd)===null||Cs.origin.distanceToSquared(Sd)>(e.far-e.near)**2))&&(Md.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Md),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,v=w;y<v;y+=3){let M=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=Wo(this,m,e,i,c,h,u,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=o.getX(g),w=o.getX(g+1),y=o.getX(g+2);s=Wo(this,a,e,i,c,h,u,S,w,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],S=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=S,v=w;y<v;y+=3){let M=y,_=y+1,b=y+2;s=Wo(this,m,e,i,c,h,u,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let S=g,w=g+1,y=g+2;s=Wo(this,a,e,i,c,h,u,S,w,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Gg(n,e,t,i,s,r,a,o){let l;if(e.side===mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===vi,o),l===null)return null;Ho.copy(o),Ho.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ho);return c<t.near||c>t.far?null:{distance:c,point:Ho.clone(),object:n}}function Wo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ko),n.getVertexPosition(l,zo),n.getVertexPosition(c,Vo);let h=Gg(n,e,t,i,ko,zo,Vo,bd);if(h){let u=new F;hs.getBarycoord(bd,ko,zo,Vo,u),s&&(h.uv=hs.getInterpolatedAttribute(s,o,l,c,u,new je)),r&&(h.uv1=hs.getInterpolatedAttribute(r,o,l,c,u,new je)),a&&(h.normal=hs.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};hs.getNormal(ko,zo,Vo,d.normal),h.face=d,h.barycoord=u}return h}var ya=new St,wd=new St,Td=new St,Hg=new St,Ad=new Xe,Xo=new F,wh=new In,Ed=new Xe,Th=new Bs,ki=class extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ch,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Xo),this.boundingBox.expandByPoint(Xo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Xo),this.boundingSphere.expandByPoint(Xo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wh.copy(this.boundingSphere),wh.applyMatrix4(s),e.ray.intersectsSphere(wh)!==!1&&(Ed.copy(s).invert(),Th.copy(e.ray).applyMatrix4(Ed),!(this.boundingBox!==null&&Th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Th)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ch?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;wd.fromBufferAttribute(s.attributes.skinIndex,e),Td.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ya.copy(t),t.set(0,0,0,0)):(ya.set(t.x,t.y,t.z,1),t.set(0,0,0)),ya.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Td.getComponent(r);if(a!==0){let o=wd.getComponent(r);Ad.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Hg.copy(ya).applyMatrix4(Ad),a)}}return t.isVector4&&(t.w=ya.w),t.applyMatrix4(this.bindMatrixInverse)}},Fr=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Or=class extends tn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Xt,h=Xt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rd=new Xe,Wg=new Xe,Na=class n{constructor(e=[],t=[]){this.uuid=Mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Xe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Wg;Rd.multiplyMatrices(o,t[r]),Rd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Or(t,e,e,Qn,Xn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Oe("Skeleton: No bone found with UUID:",r),a=new Fr),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Pn=class extends wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new Xe,Cd=new Xe,qo=[],Id=new Wn,Xg=new Xe,va=new ct,Ma=new In,ci=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Sr),Id.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Id)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Sr),Ma.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Cd.multiplyMatrices(i,Sr),va.matrixWorld=Cd,va.raycast(e,qo);for(let a=0,o=qo.length;a<o;a++){let l=qo[a];l.instanceId=r,l.object=this,t.push(l)}qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(s*this.count),s,this.count,Dl,Xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Is=new In,qg=new je(.5,.5),Yo=new F,us=class{constructor(e=new oi,t=new oi,i=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],S=r[12],w=r[13],y=r[14],v=r[15];if(s[0].setComponents(c-a,f-h,m-p,v-S).normalize(),s[1].setComponents(c+a,f+h,m+p,v+S).normalize(),s[2].setComponents(c+o,f+u,m+x,v+w).normalize(),s[3].setComponents(c-o,f-u,m-x,v-w).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,f-d,m-g,v-y).normalize();else if(s[4].setComponents(c-l,f-d,m-g,v-y).normalize(),t===Zn)s[5].setComponents(c+l,f+d,m+g,v+y).normalize();else if(t===Cr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(e){Is.center.set(0,0,0);let t=qg.distanceTo(e.center);return Is.radius=.7071067811865476+t,Is.applyMatrix4(e.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Yo.x=s.normal.x>0?e.max.x:e.min.x,Yo.y=s.normal.y>0?e.max.y:e.min.y,Yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pd=new Xe,fl=class n{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new us),i[s].setFromProjectionMatrix(Pd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Br=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dl=new F,pl=new F,Ld=new Xe,Sa=new Bs,Ko=new In,Ah=new F,Nd=new F,ks=class extends Nt{constructor(e=new Ot,t=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)dl.fromBufferAttribute(t,s-1),pl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=dl.distanceTo(pl);e.setAttribute("lineDistance",new Mt(i,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,e.ray.intersectsSphere(Ko)===!1)return;Ld.copy(s).invert(),Sa.copy(e.ray).applyMatrix4(Ld);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=h.getX(x),S=h.getX(x+1),w=Zo(this,e,Sa,l,m,S,x);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Zo(this,e,Sa,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Zo(this,e,Sa,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Zo(this,e,Sa,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zo(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(dl.fromBufferAttribute(o,s),pl.fromBufferAttribute(o,r),t.distanceSqToSegment(dl,pl,Ah,Nd)>i)return;Ah.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ah);if(!(c<e.near||c>e.far))return{distance:c,point:Nd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Dd=new F,Ud=new F,Da=class extends ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Dd.fromBufferAttribute(t,s),Ud.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Dd.distanceTo(Ud);e.setAttribute("lineDistance",new Mt(i,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ua=class extends ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},kr=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fd=new Xe,Ph=new Bs,Jo=new In,$o=new F,Fa=class extends Nt{constructor(e=new Ot,t=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(s),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;Fd.copy(s).invert(),Ph.copy(e.ray).applyMatrix4(Fd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);$o.fromBufferAttribute(u,g),Od($o,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)$o.fromBufferAttribute(u,p),Od($o,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Od(n,e,t,i,s,r,a){let o=Ph.distanceSqToPoint(n);if(o<t){let l=new F;Ph.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Oa=class extends tn{constructor(e=[],t=Zs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zs=class extends tn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends tn{constructor(e,t,i=hi,s,r,a,o=Xt,l=Xt,c,h=Oi,u=1){if(h!==Oi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends zi{constructor(e,t=hi,i=Zs,s,r,a=Xt,o=Xt,l,c=Oi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ka=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ln=class n extends Ot{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(u,2));function p(x,g,m,S,w,y,v,M,_,b,T){let E=y/_,N=v/b,L=y/2,I=v/2,C=M/2,P=_+1,B=b+1,z=0,ie=0,Z=new F;for(let Q=0;Q<B;Q++){let Y=Q*N-I;for(let q=0;q<P;q++){let ue=q*E-L;Z[x]=ue*S,Z[g]=Y*w,Z[m]=C,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[g]=0,Z[m]=M>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(q/_),u.push(1-Q/b),z+=1}}for(let Q=0;Q<b;Q++)for(let Y=0;Y<_;Y++){let q=d+Y+P*Q,ue=d+Y+P*(Q+1),W=d+(Y+1)+P*(Q+1),se=d+(Y+1)+P*Q;l.push(q,ue,se),l.push(ue,W,se),ie+=6}o.addGroup(f,ie,T),f+=ie,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var za=class n extends Ot{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;S(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(f,2));function S(){let y=new F,v=new F,M=0,_=(t-e)/i;for(let b=0;b<=r;b++){let T=[],E=b/r,N=E*(t-e)+e;for(let L=0;L<=s;L++){let I=L/s,C=I*l+o,P=Math.sin(C),B=Math.cos(C);v.x=N*P,v.y=-E*i+g,v.z=N*B,u.push(v.x,v.y,v.z),y.set(P,_,B).normalize(),d.push(y.x,y.y,y.z),f.push(I,1-E),T.push(p++)}x.push(T)}for(let b=0;b<s;b++)for(let T=0;T<r;T++){let E=x[T][b],N=x[T+1][b],L=x[T+1][b+1],I=x[T][b+1];(e>0||T!==0)&&(h.push(E,N,I),M+=3),(t>0||T!==r-1)&&(h.push(N,L,I),M+=3)}c.addGroup(m,M,0),m+=M}function w(y){let v=p,M=new je,_=new F,b=0,T=y===!0?e:t,E=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;let N=p;for(let L=0;L<=s;L++){let C=L/s*l+o,P=Math.cos(C),B=Math.sin(C);_.x=T*B,_.y=g*E,_.z=T*P,u.push(_.x,_.y,_.z),d.push(0,E,0),M.x=P*.5+.5,M.y=B*.5*E+.5,f.push(M.x,M.y),p++}for(let L=0;L<s;L++){let I=v+L,C=N+L;y===!0?h.push(C,C+1,I):h.push(C+1,C,I),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nn=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let S=m*d-a;for(let w=0;w<c;w++){let y=w*u-r;p.push(y,-S,0),x.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let w=S+c*m,y=S+c*(m+1),v=S+1+c*(m+1),M=S+1+c*m;f.push(w,y,M),f.push(y,v,M)}this.setIndex(f),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Va=class n extends Ot{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let S=[],w=m/i,y=a+w*o,v=e*Math.cos(y),M=Math.sqrt(e*e-v*v),_=0;m===0&&a===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let T=b/t,E=s+T*r;u.x=-M*Math.cos(E),u.y=v,u.z=M*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(T+_,1-w),S.push(c++)}h.push(S)}for(let m=0;m<i;m++)for(let S=0;S<t;S++){let w=h[m][S+1],y=h[m][S],v=h[m+1][S],M=h[m+1][S+1];(m!==0||a>0)&&f.push(w,y,M),(m!==i-1||l<Math.PI)&&f.push(y,v,M)}this.setIndex(f),this.setAttribute("position",new Mt(p,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Bd(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Bd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let s in i)e[s]=i[s]}return e}function Bd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Yg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function du(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Dp={clone:js,merge:Sn},Kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kg,this.fragmentShader=Zg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=Yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new St().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ml=class extends Jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends Rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new je(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ga=class extends Rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=El,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gl=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ba(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Jg(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function kd(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function $g(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var _i=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends _i{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ps,endingEnd:Ps}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ls:r=e,o=2*t-i;break;case Aa:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ls:a=e,l=2*i-t;break;case Aa:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,S=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let v=0;v!==o;++v)r[v]=m*a[h+v]+S*a[c+v]+w*a[l+v]+y*a[u+v];return r}},Ha=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},yl=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},vl=class extends _i{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,S=u[m],w=u[m+1],y=e*d+p*2,v=h[y],M=h[y+1],_=Qg(i,t,S,v,s);r[p]=Up(_,x,w,M,g)}return r}};function Up(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function jg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Qg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Up(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=jg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ba(e.settings)&&(i.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case el:t=this.InterpolantFactoryMethodSmooth;break;case Ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ba(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ba(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&hg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===el,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Vd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Us;var Vi=class extends Dn{constructor(e,t,i){super(e,t,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ds;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Wa.prototype.ValueTypeName="color";var Gi=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};Gi.prototype.ValueTypeName="number";var Ml=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)xt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Hi=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Hi.prototype.ValueTypeName="quaternion";Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Dn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Ds;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};fs.prototype.ValueTypeName="vector";var Vs=class{constructor(e="",t=-1,i=[],s=pc){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Mi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(tx(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Dn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Jg(l);l=kd(l,1,h),c=kd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Gi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ex(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return fs;case"color":return Wa;case"quaternion":return Hi;case"bool":case"boolean":return Vi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function tx(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ex(n.type);if(n.times===void 0){let i=[],s=[];$g(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),ba(n.settings)&&(t.settings={inTangents:cs(n.settings.inTangents,Float32Array),outTangents:cs(n.settings.outTangents,Float32Array)}),t}var gi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Gd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Gd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Gd(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new Sl,yi=class{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},Lh=class extends Error{constructor(e,t){super(e),this.response=t}},zr=class extends yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:i,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ui[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){S();function S(){u.read().then(({done:w,value:y})=>{if(w)m.close();else{x+=y.byteLength;let v=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let M=0,_=h.length;M<_;M++){let b=h[M];b.onProgress&&b.onProgress(v)}m.enqueue(y),S()}},w=>{m.error(w)})}}});return new Response(g)}else throw new Lh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{gi.add(`file:${e}`,c);let h=Ui[e];delete Ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ui[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ui[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var br=new WeakMap,bl=class extends yi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=br.get(a);u===void 0&&(u=[],br.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ir("img");function l(){h(),t&&t(this);let u=br.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}br.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),gi.remove(`image:${e}`);let d=br.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}br.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Xa=class extends yi{constructor(e){super(e)}load(e,t,i,s){let r=new tn,a=new bl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Gs=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hs=class extends Gs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Eh=new Xe,Hd=new F,Wd=new F,Vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Eh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Cr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jo=new F,Qo=new xt,mi=new F,qa=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,Qo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(jo,Qo,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new F,Xd=new je,qd=new je,Qt=class extends qa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,qd),t.subVectors(qd,Xd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nh=class extends Vr{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Fs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ws=class extends Gs{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Dh=class extends Vr{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},Xs=class extends Gs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Xi=class extends qa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends Vr{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends Gs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new Uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ya=class extends Ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rh=new WeakMap,Ka=class extends yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Rh.has(a)===!0?(s&&s(Rh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return gi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Rh.set(l,c),gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var wr=-90,Tr=1,Gr=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(wr,Tr,e,t);s.layers=this.layers,this.add(s);let r=new Qt(wr,Tr,e,t);r.layers=this.layers,this.add(r);let a=new Qt(wr,Tr,e,t);a.layers=this.layers,this.add(a);let o=new Qt(wr,Tr,e,t);o.layers=this.layers,this.add(o);let l=new Qt(wr,Tr,e,t);l.layers=this.layers,this.add(l);let c=new Qt(wr,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},wl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tl=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){xt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;xt.multiplyQuaternionsFlat(e,a,e,t,e,i),xt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},pu="\\[\\]\\.:\\/",nx=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",ix="[^"+pu.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",mu),rx=/(WCOD+)?/.source.replace("WCOD",ix),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),lx=new RegExp("^"+sx+rx+ax+ox+"$"),cx=["material","materials","bones","map"],Fh=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(e){let t=lx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Fh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Al=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Ps,endingEnd:Ps};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=_p,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case vp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case pc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===yp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===xp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Ls,s.endingEnd=Ls):(e?s.endingStart=this.zeroSlopeAtStart?Ls:Ps:s.endingStart=Aa,t?s.endingEnd=this.zeroSlopeAtEnd?Ls:Ps:s.endingEnd=Aa)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}},hx=new Float32Array(1),Za=class extends li{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=s[u],f=d.name,p=h[f];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new Tl(bt.create(i,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new Ha(new Float32Array(2),new Float32Array(2),1,hx),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Vs.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=pc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Al(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Vs.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var Oh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function gu(n,e,t,i){let s=ux(i);switch(t){case tu:return n*e;case Dl:return n*e/s.components*s.byteLength;case Ul:return n*e/s.components*s.byteLength;case ps:return n*e*2/s.components*s.byteLength;case Fl:return n*e*2/s.components*s.byteLength;case nu:return n*e*3/s.components*s.byteLength;case Qn:return n*e*4/s.components*s.byteLength;case Ol:return n*e*4/s.components*s.byteLength;case $a:case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:case Vl:return Math.max(n,16)*Math.max(e,8)/4;case Bl:case zl:return Math.max(n,8)*Math.max(e,8)/2;case Gl:case Hl:case Xl:case ql:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wl:case to:case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case hc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uc:case fc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case no:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ux(n){switch(n){case Un:case $h:return{byteLength:1,components:1};case Yr:case jh:case ui:return{byteLength:2,components:1};case Ll:case Nl:return{byteLength:2,components:4};case hi:case Pl:case Xn:return{byteLength:4,components:1};case Qh:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function dx(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_x=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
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
#endif`,Mx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sx=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ox=`#define PI 3.141592653589793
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
} // validated`,Bx=`vec3 transformedNormal = objectNormal;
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
#endif`,kx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,r_=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,u_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,f_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,w_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E_=`#if defined( USE_MORPHCOLORS )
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
#endif`,R_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,I_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F_=`#ifdef USE_NORMALMAP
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
#endif`,O_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j_=`float getShadowMask() {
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
}`,Q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ny=`#ifdef USE_SKINNING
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
#endif`,iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,py=`uniform sampler2D t2D;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`#include <common>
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
}`,vy=`#if DEPTH_PACKING == 3200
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
}`,My=`#define DISTANCE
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
}`,Sy=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ty=`uniform float scale;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#define LAMBERT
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
}`,Iy=`#define LAMBERT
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
}`,Py=`#define MATCAP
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
}`,Ly=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Uy=`#define PHONG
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
}`,Fy=`#define PHONG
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
}`,Oy=`#define STANDARD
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
}`,By=`#define STANDARD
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
}`,ky=`#define TOON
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
}`,zy=`#define TOON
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
}`,Vy=`uniform float size;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Wy=`uniform vec3 color;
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
}`,Xy=`uniform float rotation;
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
}`,qy=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:xx,alphatest_fragment:_x,alphatest_pars_fragment:yx,aomap_fragment:vx,aomap_pars_fragment:Mx,batching_pars_vertex:Sx,batching_vertex:bx,begin_vertex:wx,beginnormal_vertex:Tx,bsdfs:Ax,iridescence_fragment:Ex,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Ix,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Lx,color_fragment:Nx,color_pars_fragment:Dx,color_pars_vertex:Ux,color_vertex:Fx,common:Ox,defaultnormal_vertex:Bx,displacementmap_pars_vertex:kx,displacementmap_vertex:zx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Gx,colorspace_fragment:Hx,colorspace_pars_fragment:Wx,envmap_fragment:Xx,envmap_common_pars_fragment:qx,envmap_pars_fragment:Yx,envmap_pars_vertex:Kx,envmap_physical_pars_fragment:r_,envmap_vertex:Zx,fog_vertex:Jx,fog_pars_vertex:$x,fog_fragment:jx,fog_pars_fragment:Qx,gradientmap_pars_fragment:e_,lightmap_pars_fragment:t_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:i_,lights_pars_begin:s_,lights_toon_fragment:a_,lights_toon_pars_fragment:o_,lights_phong_fragment:l_,lights_phong_pars_fragment:c_,lights_physical_fragment:h_,lights_physical_pars_fragment:u_,lights_fragment_begin:f_,lights_fragment_maps:d_,lights_fragment_end:p_,lightprobes_pars_fragment:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:x_,logdepthbuf_pars_vertex:__,logdepthbuf_vertex:y_,map_fragment:v_,map_pars_fragment:M_,map_particle_fragment:S_,map_particle_pars_fragment:b_,metalnessmap_fragment:w_,metalnessmap_pars_fragment:T_,morphinstance_vertex:A_,morphcolor_vertex:E_,morphnormal_vertex:R_,morphtarget_pars_vertex:C_,morphtarget_vertex:I_,normal_fragment_begin:P_,normal_fragment_maps:L_,normal_pars_fragment:N_,normal_pars_vertex:D_,normal_vertex:U_,normalmap_pars_fragment:F_,clearcoat_normal_fragment_begin:O_,clearcoat_normal_fragment_maps:B_,clearcoat_pars_fragment:k_,iridescence_pars_fragment:z_,opaque_fragment:V_,packing:G_,premultiplied_alpha_fragment:H_,project_vertex:W_,dithering_fragment:X_,dithering_pars_fragment:q_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:K_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:J_,shadowmap_vertex:$_,shadowmask_pars_fragment:j_,skinbase_vertex:Q_,skinning_pars_vertex:ey,skinning_vertex:ty,skinnormal_vertex:ny,specularmap_fragment:iy,specularmap_pars_fragment:sy,tonemapping_fragment:ry,tonemapping_pars_fragment:ay,transmission_fragment:oy,transmission_pars_fragment:ly,uv_pars_fragment:cy,uv_pars_vertex:hy,uv_vertex:uy,worldpos_vertex:fy,background_vert:dy,background_frag:py,backgroundCube_vert:my,backgroundCube_frag:gy,cube_vert:xy,cube_frag:_y,depth_vert:yy,depth_frag:vy,distance_vert:My,distance_frag:Sy,equirect_vert:by,equirect_frag:wy,linedashed_vert:Ty,linedashed_frag:Ay,meshbasic_vert:Ey,meshbasic_frag:Ry,meshlambert_vert:Cy,meshlambert_frag:Iy,meshmatcap_vert:Py,meshmatcap_frag:Ly,meshnormal_vert:Ny,meshnormal_frag:Dy,meshphong_vert:Uy,meshphong_frag:Fy,meshphysical_vert:Oy,meshphysical_frag:By,meshtoon_vert:ky,meshtoon_frag:zy,points_vert:Vy,points_frag:Gy,shadow_vert:Hy,shadow_frag:Wy,sprite_vert:Xy,sprite_frag:qy},Ee={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},bi={basic:{uniforms:Sn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Sn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Sn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Sn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Sn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ce(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Sn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Sn([Ee.points,Ee.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Sn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Sn([Ee.common,Ee.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Sn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Sn([Ee.sprite,Ee.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Sn([Ee.common,Ee.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Sn([Ee.lights,Ee.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};bi.physical={uniforms:Sn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var xc={r:0,b:0,g:0},Yy=new Xe,rm=new Ye;rm.set(-1,0,0,0,1,0,0,0,1);function Ky(n,e,t,i,s,r){let a=new Ce(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let y=S.backgroundBlurriness>0;w=e.get(w,y)}return w}function p(S){let w=!1,y=f(S);y===null?g(a,o):y&&y.isColor&&(g(y,1),w=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,w){let y=f(w);y&&y.isCubeTexture?(c===void 0&&(c=new ct(new Ln(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:js(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,M,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rm),c.material.toneMapped=it.getTransfer(y.colorSpace)!==_t,(h!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ct(new Nn(2,2),new Jn({name:"BackgroundMaterial",uniforms:js(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=it.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,w){S.getRGB(xc,du(n)),t.buffers.color.setClear(xc.r,xc.g,xc.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:p,addToRenderList:x,dispose:m}}function Zy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(N,L,I,C,P){let B=!1,z=u(N,C,I,L);r!==z&&(r=z,c(r.object)),B=f(N,C,I,P),B&&p(N,C,I,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(N,L,I,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function u(N,L,I,C){let P=C.wireframe===!0,B=i[L.id];B===void 0&&(B={},i[L.id]=B);let z=N.isInstancedMesh===!0?N.id:0,ie=B[z];ie===void 0&&(ie={},B[z]=ie);let Z=ie[I.id];Z===void 0&&(Z={},ie[I.id]=Z);let Q=Z[P];return Q===void 0&&(Q=d(l()),Z[P]=Q),Q}function d(N){let L=[],I=[],C=[];for(let P=0;P<t;P++)L[P]=0,I[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:C,object:N,attributes:{},index:null}}function f(N,L,I,C){let P=r.attributes,B=L.attributes,z=0,ie=I.getAttributes();for(let Z in ie)if(ie[Z].location>=0){let Y=P[Z],q=B[Z];if(q===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),Y===void 0||Y.attribute!==q||q&&Y.data!==q.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function p(N,L,I,C){let P={},B=L.attributes,z=0,ie=I.getAttributes();for(let Z in ie)if(ie[Z].location>=0){let Y=B[Z];Y===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor));let q={};q.attribute=Y,Y&&Y.data&&(q.data=Y.data),P[Z]=q,z++}r.attributes=P,r.attributesNum=z,r.index=C}function x(){let N=r.newAttributes;for(let L=0,I=N.length;L<I;L++)N[L]=0}function g(N){m(N,0)}function m(N,L){let I=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;I[N]=1,C[N]===0&&(n.enableVertexAttribArray(N),C[N]=1),P[N]!==L&&(n.vertexAttribDivisor(N,L),P[N]=L)}function S(){let N=r.newAttributes,L=r.enabledAttributes;for(let I=0,C=L.length;I<C;I++)L[I]!==N[I]&&(n.disableVertexAttribArray(I),L[I]=0)}function w(N,L,I,C,P,B,z){z===!0?n.vertexAttribIPointer(N,L,I,P,B):n.vertexAttribPointer(N,L,I,C,P,B)}function y(N,L,I,C){x();let P=C.attributes,B=I.getAttributes(),z=L.defaultAttributeValues;for(let ie in B){let Z=B[ie];if(Z.location>=0){let Q=P[ie];if(Q===void 0&&(ie==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),ie==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let Y=Q.normalized,q=Q.itemSize,ue=e.get(Q);if(ue===void 0)continue;let W=ue.buffer,se=ue.type,X=ue.bytesPerElement,ee=se===n.INT||se===n.UNSIGNED_INT||Q.gpuType===Pl;if(Q.isInterleavedBufferAttribute){let te=Q.data,D=te.isInterleavedBuffer===!0?te.stride:te.itemSize,O=Q.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let V=0;V<Z.locationSize;V++)m(Z.location+V,te.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let V=0;V<Z.locationSize;V++)g(Z.location+V);n.bindBuffer(n.ARRAY_BUFFER,W);for(let V=0;V<Z.locationSize;V++)w(Z.location+V,q/Z.locationSize,se,Y,D*X,(O+q/Z.locationSize*V)*X,ee)}else{if(Q.isInstancedBufferAttribute){for(let te=0;te<Z.locationSize;te++)m(Z.location+te,Q.meshPerAttribute);N.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let te=0;te<Z.locationSize;te++)g(Z.location+te);n.bindBuffer(n.ARRAY_BUFFER,W);for(let te=0;te<Z.locationSize;te++)w(Z.location+te,q/Z.locationSize,se,Y,q*X,q/Z.locationSize*te*X,ee)}}else if(z!==void 0){let Y=z[ie];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(Z.location,Y);break;case 3:n.vertexAttrib3fv(Z.location,Y);break;case 4:n.vertexAttrib4fv(Z.location,Y);break;default:n.vertexAttrib1fv(Z.location,Y)}}}}S()}function v(){T();for(let N in i){let L=i[N];for(let I in L){let C=L[I];for(let P in C){let B=C[P];for(let z in B)h(B[z].object),delete B[z];delete C[P]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let L=i[N.id];for(let I in L){let C=L[I];for(let P in C){let B=C[P];for(let z in B)h(B[z].object),delete B[z];delete C[P]}}delete i[N.id]}function _(N){for(let L in i){let I=i[L];for(let C in I){let P=I[C];if(P[N.id]===void 0)continue;let B=P[N.id];for(let z in B)h(B[z].object),delete B[z];delete P[N.id]}}}function b(N){for(let L in i){let I=i[L],C=N.isInstancedMesh===!0?N.id:0,P=I[C];if(P!==void 0){for(let B in P){let z=P[B];for(let ie in z)h(z[ie].object),delete z[ie];delete P[B]}delete I[C],Object.keys(I).length===0&&delete i[L]}}}function T(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:v,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function Jy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $y(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Qn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Un&&_!==Xn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:y,maxSamples:v,samples:M}}function jy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new oi,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let S=r?0:i,w=S*4,y=m.clippingState||null;l.value=y,y=h(p,d,w,f);for(let v=0;v!==w;++v)y[v]=t[v];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,y=f;w!==x;++w,y+=4)a.copy(u[w]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var oo=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Ys});r.uniforms.tEquirect.value=t;let a=new ct(s,r),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=en),new Gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Op=256,Qy=3,ev=20,am=256,om=16,tv=3,nv=new F,iv=new Ce,Jr=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new ct(new Ln(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=nv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(iv));let g=new Gr(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Op,hu(e))}_fromTexture(e,t){e.mapping===Zs||e.mapping===Xr?this._setSize(e.image.length===0?Op:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Bp(e,!1,!1),i=Math.log2(e)-Qy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Zs||e.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sv(),this._integrationMaterial=rv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/om);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-tv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(am*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=av());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Bp(n,e,t){return new oo(n,{minFilter:jn,generateMipmaps:e,type:ui,colorSpace:En,depthBuffer:t})}function lo(n,e,t){return new Jn({name:n,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:mn,blending:Ys,depthTest:!1,depthWrite:!1})}function sv(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${am}u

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
	`)}function rv(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:om}},`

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
	`)}function av(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ev}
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
	`)}function kp(){return lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zp(){return lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ov(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Rl||f===Cl)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new oo(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Rl||f===Cl,x=f===Zs||f===Xr;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Jr(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let S=d.image;return p&&S&&S.height>0||x&&S&&l(S)?(i===null&&(i=new Jr(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Rl?d.mapping=Zs:f===Cl&&(d.mapping=Xr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function lv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ns("WebGLRenderer: "+i+" extension not supported."),s}}}function cv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let S=x!==null?x.array.length:g.array.length/3-1,w=g.count>=65535?La:Os,y=new w(Math.ceil(S/3)*6,1),v=y.array;if(x!==null){let _=x.array;m=x.version;for(let b=0,T=0;b<S;b+=3){let E=_[b+0],N=_[b+1],L=_[b+2];v[T++]=E,v[T++]=N,v[T++]=N,v[T++]=L,v[T++]=L,v[T++]=E}}else{m=g.version;for(let _=0,b=0;_<S;_+=3){let T=_+0,E=_+1,N=_+2;v[b++]=T,v[b++]=E,v[b++]=E,v[b++]=N,v[b++]=N,v[b++]=T}}y.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function hv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function uv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function fv(n,e,t){let i=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let T=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,v=1;y>e.maxTextureSize&&(v=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*v*4*u),_=new Ca(M,y,v,u);_.type=Xn,_.needsUpdate=!0;let b=w*4;for(let E=0;E<u;E++){let N=g[E],L=m[E],I=S[E],C=y*v*4*E;for(let P=0;P<N.count;P++){let B=P*b;f===!0&&(s.fromBufferAttribute(N,P),M[C+B+0]=s.x,M[C+B+1]=s.y,M[C+B+2]=s.z,M[C+B+3]=0),p===!0&&(s.fromBufferAttribute(L,P),M[C+B+4]=s.x,M[C+B+5]=s.y,M[C+B+6]=s.z,M[C+B+7]=0),x===!0&&(s.fromBufferAttribute(I,P),M[C+B+8]=s.x,M[C+B+9]=s.y,M[C+B+10]=s.z,M[C+B+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new je(y,v)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function dv(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var pv={[Wh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[Ja]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};function mv(n,e,t,i,s,r){let a=new Mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ot;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let u=new ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ct(h,u),f=new Xi(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,S=null,w=[],y=!1;this.setSize=function(v,M){a.setSize(v,M),o!==null&&o.setSize(v,M),l!==null&&l.setSize(v,M);for(let _=0;_<w.length;_++){let b=w[_];b.setSize&&b.setSize(v,M)}},this.setEffects=function(v){w=v,y=w.length>0&&w[0].isRenderPass===!0;let M=a.width,_=a.height;w.length>0&&o===null&&(o=new Mn(M,_,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(M,_,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(T=>T.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new zi(M,_),r===!0&&(c.format=Yi,c.type=$s)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let T=0;T<w.length;T++){let E=w[T];E.setSize&&E.setSize(M,_),b&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(v,M){if(g||v.toneMapping===$n&&w.length===0)return!1;if(S=M,M!==null){let _=M.width,b=M.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return y===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=$n,!0},this.hasRenderPass=function(){return y},this.end=function(v,M){v.toneMapping=m,g=!0;let _=a,b=o;for(let T=0;T<w.length;T++){let E=w[T];E.enabled!==!1&&(E.render(v,b,_,M),E.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(p!==v.outputColorSpace||x!==v.toneMapping){p=v.outputColorSpace,x=v.toneMapping,u.defines={},it.getTransfer(p)===_t&&(u.defines.SRGB_TRANSFER="");let T=pv[x];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,v.setRenderTarget(S),v.render(d,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var lm=new tn,cm=new zi(1,1),hm=new Ba(1),um=new Ca,fm=new ul,dm=new Oa,Vp=[],Gp=[],Hp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function $r(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vp[s];if(r===void 0&&(r=new Float32Array(s),Vp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vc(n,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function _v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function vv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Xp.set(i),n.uniformMatrix2fv(this.addr,!1,Xp),rn(t,i)}}function Mv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Wp.set(i),n.uniformMatrix3fv(this.addr,!1,Wp),rn(t,i)}}function Sv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,i))return;Hp.set(i),n.uniformMatrix4fv(this.addr,!1,Hp),rn(t,i)}}function bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function Av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function Ev(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function Cv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function Mc(n){return n.version===0&&(n.compareFunction=au,n.needsUpdate=!0),n}function Pv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Mc(cm):r=lm,t.setTexture2D(e||r,s)}function Lv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fm,s)}function Nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Mc(hm):r=dm,t.setTextureCube(e||r,s)}function Dv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||um,s)}function Uv(n){switch(n){case 5126:return gv;case 35664:return xv;case 35665:return _v;case 35666:return yv;case 35674:return vv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return bv;case 35667:case 35671:return wv;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Ev;case 36294:return Rv;case 36295:return Cv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Nv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Fv(n,e){n.uniform1fv(this.addr,e)}function Ov(n,e){let t=$r(e,this.size,2);n.uniform2fv(this.addr,t)}function Bv(n,e){let t=$r(e,this.size,3);n.uniform3fv(this.addr,t)}function kv(n,e){let t=$r(e,this.size,4);n.uniform4fv(this.addr,t)}function zv(n,e){let t=$r(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vv(n,e){let t=$r(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gv(n,e){let t=$r(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hv(n,e){n.uniform1iv(this.addr,e)}function Wv(n,e){n.uniform2iv(this.addr,e)}function Xv(n,e){n.uniform3iv(this.addr,e)}function qv(n,e){n.uniform4iv(this.addr,e)}function Yv(n,e){n.uniform1uiv(this.addr,e)}function Kv(n,e){n.uniform2uiv(this.addr,e)}function Zv(n,e){n.uniform3uiv(this.addr,e)}function Jv(n,e){n.uniform4uiv(this.addr,e)}function $v(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Mc(cm):a=lm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function jv(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fm,r[a])}function Qv(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Mc(hm):a=dm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function e1(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);sn(i,r)||(n.uniform1iv(this.addr,r),rn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||um,r[a])}function t1(n){switch(n){case 5126:return Fv;case 35664:return Ov;case 35665:return Bv;case 35666:return kv;case 35674:return zv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Hv;case 35667:case 35671:return Wv;case 35668:case 35672:return Xv;case 35669:case 35673:return qv;case 5125:return Yv;case 36294:return Kv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return e1}}var yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Uv(t.type)}},vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t1(t.type)}},Mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},xu=/(\w+)(\])?(\[|\.)?/g;function qp(n,e){n.seq.push(e),n.map[e.id]=e}function n1(n,e,t){let i=n.name,s=i.length;for(xu.lastIndex=0;;){let r=xu.exec(i),a=xu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qp(t,c===void 0?new yu(o,n,e):new vu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Mu(o),qp(t,u)),t=u}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);n1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Yp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var i1=37297,s1=0;function r1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Kp=new Ye;function a1(n){it._getMatrix(Kp,it.workingColorSpace,n);let e=`mat3( ${Kp.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Ea:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r1(n.getShaderSource(e),o)}else return r}function o1(n,e){let t=a1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l1={[Wh]:"Linear",[Xh]:"Reinhard",[qh]:"Cineon",[Ja]:"ACESFilmic",[Kh]:"AgX",[Zh]:"Neutral",[Yh]:"Custom"};function c1(n,e){let t=l1[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _c=new F;function h1(){it.getLuminanceCoefficients(_c);let n=_c.x.toFixed(4),e=_c.y.toFixed(4),t=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function f1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ao(n){return n!==""}function Jp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $p(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(n){return n.replace(p1,m1)}function m1(n,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Su(t)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(n){return n.replace(g1,x1)}function x1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var _1={[qs]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function y1(n){return _1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v1={[Xr]:"ENVMAP_MODE_REFRACTION"};function M1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":v1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S1={[El]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};function b1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S1[n.combine]||"ENVMAP_BLENDING_NONE"}function w1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=y1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=M1(t),u=b1(t),d=u1(t),f=f1(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ao).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ao).join(`
`),g.length>0&&(g+=`
`)):(x=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),g=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?nt.tonemapping_pars_fragment:"",t.toneMapping!==$n?c1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,o1("linearToOutputTexel",t.outputColorSpace),h1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),a=Su(a),a=Jp(a,t),a=$p(a,t),o=Su(o),o=Jp(o,t),o=$p(o,t),a=jp(a),o=jp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+x+a,w=m+g+o,y=Yp(s,s.VERTEX_SHADER,S),v=Yp(s,s.FRAGMENT_SHADER,w);s.attachShader(p,y),s.attachShader(p,v),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(E){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",L=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(v)||"",C=N.trim(),P=L.trim(),B=I.trim(),z=!0,ie=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,v);else{let Z=Zp(s,y,"vertex"),Q=Zp(s,v,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+Z+`
`+Q)}else C!==""?Oe("WebGLProgram: Program Info Log:",C):(P===""||B==="")&&(ie=!1);ie&&(E.diagnostics={runnable:z,programLog:C,vertexShader:{log:P,prefix:x},fragmentShader:{log:B,prefix:g}})}s.deleteShader(y),s.deleteShader(v),_=new Zr(s,p),b=d1(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,i1)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=v,this}var T1=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wu(e),t.set(e,i)),i}},wu=class{constructor(e){this.id=T1++,this.code=e,this.usedTimes=0}};function A1(n){return n===ps||n===to||n===no}function E1(n,e,t,i,s,r){let a=new Ia,o=new bu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,T,E,N,L){let I=E.fog,C=N.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||P,B),ie=d[_.type],Z=i.precision;_.precision!==null&&(Z=i.getMaxPrecision(_.precision),Z!==_.precision&&Oe("WebGLProgram.getParameters:",_.precision,"not supported, using",Z,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Y=Q!==void 0?Q.length:0,q=0;C.morphAttributes.position!==void 0&&(q=1),C.morphAttributes.normal!==void 0&&(q=2),C.morphAttributes.color!==void 0&&(q=3);let ue,W,se,X;if(ie){let Ae=bi[ie];ue=Ae.vertexShader,W=Ae.fragmentShader}else{ue=_.vertexShader,W=_.fragmentShader;let Ae=o.getVertexShaderStage(_),vt=o.getFragmentShaderStage(_);o.update(_,Ae,vt),se=Ae.id,X=vt.id}let ee=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),D=N.isInstancedMesh===!0,O=N.isBatchedMesh===!0,V=!!_.map,j=!!_.matcap,fe=!!z,de=fe&&z.isPMREMTexture===!0,Re=!!_.aoMap,Ge=!!_.lightMap,Ke=!!_.bumpMap&&_.wireframe===!1,Ne=!!_.normalMap,ke=!!_.displacementMap,Te=!!_.emissiveMap,rt=!!_.metalnessMap,It=!!_.roughnessMap,Pt=_.anisotropy>0,H=_.clearcoat>0,Tt=_.diffuseRoughness>0,yt=_.dispersion>0,At=_.retroreflectivity>0,we=_.iridescence>0,jt=_.sheen>0,We=_.transmission>0,Ze=Pt&&!!_.anisotropyMap,U=H&&!!_.clearcoatMap,A=H&&!!_.clearcoatNormalMap,J=H&&!!_.clearcoatRoughnessMap,pe=Tt&&!!_.diffuseRoughnessMap,he=we&&!!_.iridescenceMap,xe=we&&!!_.iridescenceThicknessMap,Se=jt&&!!_.sheenColorMap,oe=jt&&!!_.sheenRoughnessMap,le=!!_.specularMap,ye=!!_.specularColorMap,k=!!_.specularIntensityMap,ce=We&&!!_.transmissionMap,ae=We&&!!_.thicknessMap,ve=!!_.gradientMap,ge=!!_.alphaMap,_e=_.alphaTest>0,ze=!!_.alphaHash,tt=!!_.extensions,me=$n;_.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(me=n.toneMapping);let He=de?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,et={shaderID:ie,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:W,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Z,batching:O,batchingColor:O&&N._colorsTexture!==null,instancing:D,instancingColor:D&&N.instanceColor!==null,instancingMorph:D&&N.morphTexture!==null,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:V,matcap:j,envMap:fe,envMapMode:fe&&z.mapping,envMapPMREM:de,envMapMaxLod:de?He.length-1:null,envMapSize:de?He[0].width:null,aoMap:Re,lightMap:Ge,bumpMap:Ke,normalMap:Ne,displacementMap:ke,emissiveMap:Te,normalMapObjectSpace:Ne&&_.normalMapType===Sp,normalMapTangentSpace:Ne&&_.normalMapType===so,packedNormalMap:Ne&&_.normalMapType===so&&A1(_.normalMap.format),metalnessMap:rt,roughnessMap:It,anisotropy:Pt,anisotropyMap:Ze,clearcoat:H,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:Tt,diffuseRoughnessMap:pe,dispersion:yt,retroreflection:At,iridescence:we,iridescenceMap:he,iridescenceThicknessMap:xe,sheen:jt,sheenColorMap:Se,sheenRoughnessMap:oe,specularMap:le,specularColorMap:ye,specularIntensityMap:k,transmission:We,transmissionMap:ce,thicknessMap:ae,gradientMap:ve,opaque:_.transparent===!1&&_.blending===Wr&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:_e,alphaHash:ze,combine:_.combine,mapUv:V&&f(_.map.channel),aoMapUv:Re&&f(_.aoMap.channel),lightMapUv:Ge&&f(_.lightMap.channel),bumpMapUv:Ke&&f(_.bumpMap.channel),normalMapUv:Ne&&f(_.normalMap.channel),displacementMapUv:ke&&f(_.displacementMap.channel),emissiveMapUv:Te&&f(_.emissiveMap.channel),metalnessMapUv:rt&&f(_.metalnessMap.channel),roughnessMapUv:It&&f(_.roughnessMap.channel),anisotropyMapUv:Ze&&f(_.anisotropyMap.channel),clearcoatMapUv:U&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(_.sheenRoughnessMap.channel),specularMapUv:le&&f(_.specularMap.channel),specularColorMapUv:ye&&f(_.specularColorMap.channel),specularIntensityMapUv:k&&f(_.specularIntensityMap.channel),transmissionMapUv:ce&&f(_.transmissionMap.channel),thicknessMapUv:ae&&f(_.thicknessMap.channel),alphaMapUv:ge&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ne||Pt),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!C.attributes.uv&&(V||ge),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&Ne===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:L.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:V&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===_t,decodeVideoTextureEmissive:Te&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===_t,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Zt,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:tt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&_.extensions.multiDraw===!0||O)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)b.push(T),b.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let b=d[_.type],T;if(b){let E=bi[b];T=Dp.clone(E.uniforms)}else T=_.uniforms;return T}function w(_,b){let T=h.get(b);return T!==void 0?++T.usedTimes:(T=new w1(n,b,_,s),c.push(T),h.set(b,T)),T}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function v(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:S,acquireProgram:w,releaseProgram:y,releaseShaderCache:v,programs:c,dispose:M}}function R1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function C1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function em(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let S=n[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=p,S.materialVariant=a(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=g,S.group=m),e++,S}function l(d,f,p,x,g,m,S){S.reversedDepth===!0&&(g=-g);let w=o(d,f,p,x,g,m);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,f,p,x,g,m){let S=o(d,f,p,x,g,m);p.transmission>0?i.unshift(S):p.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||C1),i.length>1&&i.sort(f||em),s.length>1&&s.sort(f||em)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function I1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new tm,n.set(i,[a])):s>=r.length?(a=new tm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function P1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ce};break;case"SpotLight":t={position:new F,direction:new F,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function L1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var N1=0;function D1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function U1(n){let e=new P1,t=L1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Xe,a=new Xe;function o(c){let h=0,u=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,S=0,w=0,y=0,v=0,M=0,_=0,b=0,T=0,E=0;c.sort(D1);for(let L=0,I=c.length;L<I;L++){let C=c[L],P=C.color,B=C.intensity,z=C.distance,ie=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ps?ie=C.shadow.map.texture:ie=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*B,u+=P.g*B,d+=P.b*B;else if(C.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(C.sh.coefficients[Z],B);E++}else if(C.isSunLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,Y=t.get(C);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=ie;let q=Q.getViewportCount();for(let ue=0;ue<q;ue++)i.sunShadowMatrix[x+ue]=Q.getMatrix(ue),i.sunShadowCascade[x+ue]=Q._cascadeData[ue];x+=q,p++}i.sun[f]=Z,f++}else if(C.isDirectionalLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,Y=t.get(C);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=ie,i.directionalShadowMatrix[g]=C.shadow.matrix,v++}i.directional[g]=Z,g++}else if(C.isSpotLight){let Z=e.get(C);Z.position.setFromMatrixPosition(C.matrixWorld),Z.color.copy(P).multiplyScalar(B),Z.distance=z,Z.coneCos=Math.cos(C.angle),Z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Z.decay=C.decay,i.spot[S]=Z;let Q=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,Q.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[S]=Q.matrix,C.castShadow){let Y=t.get(C);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,i.spotShadow[S]=Y,i.spotShadowMap[S]=ie,_++}S++}else if(C.isRectAreaLight){let Z=e.get(C);Z.color.copy(P).multiplyScalar(B),Z.halfWidth.set(C.width*.5,0,0),Z.halfHeight.set(0,C.height*.5,0),i.rectArea[w]=Z,w++}else if(C.isPointLight){let Z=e.get(C);if(Z.color.copy(C.color).multiplyScalar(C.intensity),Z.distance=C.distance,Z.decay=C.decay,C.castShadow){let Q=C.shadow,Y=t.get(C);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=ie,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=Z,m++}else if(C.isHemisphereLight){let Z=e.get(C);Z.skyColor.copy(C.color).multiplyScalar(B),Z.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[y]=Z,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let N=i.hash;(N.sunLength!==f||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==S||N.rectAreaLength!==w||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==v||N.numPointShadows!==M||N.numSpotShadows!==_||N.numSpotMaps!==b||N.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=S,i.rectArea.length=w,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,N.sunLength=f,N.directionalLength=g,N.pointLength=m,N.spotLength=S,N.rectAreaLength=w,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=v,N.numPointShadows=M,N.numSpotShadows=_,N.numSpotMaps=b,N.numLightProbes=E,i.version=N1++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let y=c[S];if(y.isSunLight){let v=i.sun[u];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function nm(n){let e=new U1(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function F1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new nm(n),e.set(s,[o])):r>=a.length?(o=new nm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var O1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,k1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],z1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],im=new Xe,ro=new F,_u=new F;function V1(n,e,t){let i=new us,s=new je,r=new je,a=new St,o=new gl,l=new xl,c={},h=t.maxTextureSize,u={[vi]:mn,[mn]:vi,[Zt]:Zt},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:O1,fragmentShader:B1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ot;p.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ct(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let m=this.type;this.render=function(M,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Zd&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let T=n.getRenderTarget(),E=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Ys),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=m!==this.type;I&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(P=>P.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,P=M.length;C<P;C++){let B=M[C],z=B.shadow;if(z===void 0){Oe("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ie=z.getFrameExtents();s.multiply(ie),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,z.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Z,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hr){if(B.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Mn(s.x,s.y,{format:ps,type:ui,minFilter:en,magFilter:en,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new zi(s.x,s.y,Xn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Oi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt}else B.isPointLight?(z.map=new oo(s.x),z.map.depthTexture=new Ba(s.x,hi)):(z.map=new Mn(s.x,s.y),z.map.depthTexture=new zi(s.x,s.y,hi)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Oi,this.type===qs?(z.map.depthTexture.compareFunction=Z?ru:su,z.map.depthTexture.minFilter=en,z.map.depthTexture.magFilter=en):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,b);let Y=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let q=0;q<Q;q++){let ue=z.getCamera(q);if(B.isPointLight){let W=z.camera,se=z.matrix,X=B.distance||W.far;X!==W.far&&(W.far=X,W.updateProjectionMatrix()),ro.setFromMatrixPosition(B.matrixWorld),W.position.copy(ro),_u.copy(W.position),_u.add(k1[q]),W.up.copy(z1[q]),W.lookAt(_u),W.updateMatrixWorld(),se.makeTranslation(-ro.x,-ro.y,-ro.z),im.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(im,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,q),n.clear();else{q===0&&(n.setRenderTarget(z.map),n.clear());let W=z.getViewport(q);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),L.viewport(a)}i=z.getFrustum(q),y(_,b,ue,B,Y,this.type)}z.isPointLightShadow!==!0&&this.type===Hr&&S(z,b),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(T,E,N)};function S(M,_){let b=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Mn(s.x,s.y,{format:ps,type:ui}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(_,null,b,f,x,null)}function w(M,_,b,T){let E=null,N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)E=N;else if(E=b.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=E.uuid,I=_.uuid,C=c[L];C===void 0&&(C={},c[L]=C);let P=C[I];P===void 0&&(P=E.clone(),C[I]=P,_.addEventListener("dispose",v)),E=P}if(E.visible=_.visible,E.wireframe=_.wireframe,T===Hr?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=n.properties.get(E);L.light=b}return E}function y(M,_,b,T,E,N){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Hr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let C=e.update(M),P=M.material;if(Array.isArray(P)){let B=C.groups;for(let z=0,ie=B.length;z<ie;z++){let Z=B[z],Q=P[Z.materialIndex];if(Q&&Q.visible){let Y=w(M,Q,T,N);M.onBeforeShadow(n,M,_,b,C,Y,Z),n.renderBufferDirect(b,null,C,Y,M,Z),M.onAfterShadow(n,M,_,b,C,Y,Z)}}}else if(P.visible){let B=w(M,P,T,N);M.onBeforeShadow(n,M,_,b,C,B,null),n.renderBufferDirect(b,null,C,B,M,null),M.onAfterShadow(n,M,_,b,C,B,null)}}let I=M.children;for(let C=0,P=I.length;C<P;C++)y(I[C],_,b,T,E,N)}function v(M){M.target.removeEventListener("dispose",v);for(let b in c){let T=c[b],E=M.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function G1(n,e){function t(){let k=!1,ce=new St,ae=null,ve=new St(0,0,0,0);return{setMask:function(ge){ae!==ge&&!k&&(n.colorMask(ge,ge,ge,ge),ae=ge)},setLocked:function(ge){k=ge},setClear:function(ge,_e,ze,tt,me){me===!0&&(ge*=tt,_e*=tt,ze*=tt),ce.set(ge,_e,ze,tt),ve.equals(ce)===!1&&(n.clearColor(ge,_e,ze,tt),ve.copy(ce))},reset:function(){k=!1,ae=null,ve.set(-1,0,0,0)}}}function i(){let k=!1,ce=!1,ae=null,ve=null,ge=null;return{setReversed:function(_e){if(ce!==_e){let ze=e.get("EXT_clip_control");_e?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ce=_e;let tt=ge;ge=null,this.setClear(tt)}},getReversed:function(){return ce},setTest:function(_e){_e?te(n.DEPTH_TEST):D(n.DEPTH_TEST)},setMask:function(_e){ae!==_e&&!k&&(n.depthMask(_e),ae=_e)},setFunc:function(_e){if(ce&&(_e=Lp[_e]),ve!==_e){switch(_e){case nl:n.depthFunc(n.NEVER);break;case il:n.depthFunc(n.ALWAYS);break;case sl:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case rl:n.depthFunc(n.EQUAL);break;case al:n.depthFunc(n.GEQUAL);break;case ol:n.depthFunc(n.GREATER);break;case ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=_e}},setLocked:function(_e){k=_e},setClear:function(_e){ge!==_e&&(ge=_e,ce&&(_e=1-_e),n.clearDepth(_e))},reset:function(){k=!1,ae=null,ve=null,ge=null,ce=!1}}}function s(){let k=!1,ce=null,ae=null,ve=null,ge=null,_e=null,ze=null,tt=null,me=null;return{setTest:function(He){k||(He?te(n.STENCIL_TEST):D(n.STENCIL_TEST))},setMask:function(He){ce!==He&&!k&&(n.stencilMask(He),ce=He)},setFunc:function(He,et,Ae){(ae!==He||ve!==et||ge!==Ae)&&(n.stencilFunc(He,et,Ae),ae=He,ve=et,ge=Ae)},setOp:function(He,et,Ae){(_e!==He||ze!==et||tt!==Ae)&&(n.stencilOp(He,et,Ae),_e=He,ze=et,tt=Ae)},setLocked:function(He){k=He},setClear:function(He){me!==He&&(n.clearStencil(He),me=He)},reset:function(){k=!1,ce=null,ae=null,ve=null,ge=null,_e=null,ze=null,tt=null,me=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,w=null,y=null,v=null,M=null,_=null,b=new Ce(0,0,0),T=0,E=!1,N=null,L=null,I=null,C=null,P=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ie=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(Z)[1]),z=ie>=1):Z.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),z=ie>=2);let Q=null,Y={},q=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),W=new St().fromArray(q),se=new St().fromArray(ue);function X(k,ce,ae,ve){let ge=new Uint8Array(4),_e=n.createTexture();n.bindTexture(k,_e),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<ae;ze++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(ce+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return _e}let ee={};ee[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),ee[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ee[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(n.DEPTH_TEST),a.setFunc(Er),Ke(!1),Ne(Bh),te(n.CULL_FACE),Re(Ys);function te(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function D(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function O(k,ce){return d[k]!==ce?(n.bindFramebuffer(k,ce),d[k]=ce,k===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ce),k===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function V(k,ce){let ae=p,ve=!1;if(k){ae=f.get(ce),ae===void 0&&(ae=[],f.set(ce,ae));let ge=k.textures;if(ae.length!==ge.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,ze=ge.length;_e<ze;_e++)ae[_e]=n.COLOR_ATTACHMENT0+_e;ae.length=ge.length,ve=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ve=!0);ve&&n.drawBuffers(ae)}function j(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let fe={[Ks]:n.FUNC_ADD,[$d]:n.FUNC_SUBTRACT,[jd]:n.FUNC_REVERSE_SUBTRACT};fe[Qd]=n.MIN,fe[ep]=n.MAX;let de={[tp]:n.ZERO,[np]:n.ONE,[ip]:n.SRC_COLOR,[Gh]:n.SRC_ALPHA,[cp]:n.SRC_ALPHA_SATURATE,[op]:n.DST_COLOR,[rp]:n.DST_ALPHA,[sp]:n.ONE_MINUS_SRC_COLOR,[Hh]:n.ONE_MINUS_SRC_ALPHA,[lp]:n.ONE_MINUS_DST_COLOR,[ap]:n.ONE_MINUS_DST_ALPHA,[hp]:n.CONSTANT_COLOR,[up]:n.ONE_MINUS_CONSTANT_COLOR,[fp]:n.CONSTANT_ALPHA,[dp]:n.ONE_MINUS_CONSTANT_ALPHA};function Re(k,ce,ae,ve,ge,_e,ze,tt,me,He){if(k===Ys){g===!0&&(D(n.BLEND),g=!1);return}if(g===!1&&(te(n.BLEND),g=!0),k!==Jd){if(k!==m||He!==E){if((S!==Ks||v!==Ks)&&(n.blendEquation(n.FUNC_ADD),S=Ks,v=Ks),He)switch(k){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qe("WebGLState: Invalid blending: ",k);break}else switch(k){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zh:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",k);break}w=null,y=null,M=null,_=null,b.set(0,0,0),T=0,m=k,E=He}return}ge=ge||ce,_e=_e||ae,ze=ze||ve,(ce!==S||ge!==v)&&(n.blendEquationSeparate(fe[ce],fe[ge]),S=ce,v=ge),(ae!==w||ve!==y||_e!==M||ze!==_)&&(n.blendFuncSeparate(de[ae],de[ve],de[_e],de[ze]),w=ae,y=ve,M=_e,_=ze),(tt.equals(b)===!1||me!==T)&&(n.blendColor(tt.r,tt.g,tt.b,me),b.copy(tt),T=me),m=k,E=!1}function Ge(k,ce){k.side===Zt?D(n.CULL_FACE):te(n.CULL_FACE);let ae=k.side===mn;ce&&(ae=!ae),Ke(ae),k.blending===Wr&&k.transparent===!1?Re(Ys):Re(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ve=k.stencilWrite;o.setTest(ve),ve&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Te(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):D(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(k){N!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),N=k)}function Ne(k){k!==Yd?(te(n.CULL_FACE),k!==L&&(k===Bh?n.cullFace(n.BACK):k===Kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):D(n.CULL_FACE),L=k}function ke(k){k!==I&&(z&&n.lineWidth(k),I=k)}function Te(k,ce,ae){k?(te(n.POLYGON_OFFSET_FILL),(C!==ce||P!==ae)&&(C=ce,P=ae,a.getReversed()&&(ce=-ce,ae=-ae),n.polygonOffset(ce,ae))):D(n.POLYGON_OFFSET_FILL)}function rt(k){k?te(n.SCISSOR_TEST):D(n.SCISSOR_TEST)}function It(k){k===void 0&&(k=n.TEXTURE0+B-1),Q!==k&&(n.activeTexture(k),Q=k)}function Pt(k,ce,ae){ae===void 0&&(Q===null?ae=n.TEXTURE0+B-1:ae=Q);let ve=Y[ae];ve===void 0&&(ve={type:void 0,texture:void 0},Y[ae]=ve),(ve.type!==k||ve.texture!==ce)&&(Q!==ae&&(n.activeTexture(ae),Q=ae),n.bindTexture(k,ce||ee[k]),ve.type=k,ve.texture=ce)}function H(){let k=Y[Q];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function At(){try{n.texSubImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function we(){try{n.texSubImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function jt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function Ze(){try{n.texStorage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function U(){try{n.texStorage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function A(){try{n.texImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function J(){try{n.texImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function pe(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function he(k,ce){u[k]!==ce&&(n.pixelStorei(k,ce),u[k]=ce)}function xe(k){W.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function Se(k){se.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),se.copy(k))}function oe(k,ce){let ae=c.get(ce);ae===void 0&&(ae=new WeakMap,c.set(ce,ae));let ve=ae.get(k);ve===void 0&&(ve=n.getUniformBlockIndex(ce,k.name),n.uniformBlockBinding(ce,ve,ve),ae.set(k,ve))}function le(k,ce,ae){let ge=c.get(ce).get(k);l[ge]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,ae),l[ge]=ae)}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,Y={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,S=null,w=null,y=null,v=null,M=null,_=null,b=new Ce(0,0,0),T=0,E=!1,N=null,L=null,I=null,C=null,P=null,W.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:D,bindFramebuffer:O,drawBuffers:V,useProgram:j,setBlending:Re,setMaterial:Ge,setFlipSided:Ke,setCullFace:Ne,setLineWidth:ke,setPolygonOffset:Te,setScissorTest:rt,activeTexture:It,bindTexture:Pt,unbindTexture:H,compressedTexImage2D:Tt,compressedTexImage3D:yt,texImage2D:A,texImage3D:J,pixelStorei:he,getParameter:pe,updateUBOMapping:oe,uniformBlockBinding:le,texStorage2D:Ze,texStorage3D:U,texSubImage2D:At,texSubImage3D:we,compressedTexSubImage2D:jt,compressedTexSubImage3D:We,scissor:xe,viewport:Se,reset:ye}}function H1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,A){return g?new OffscreenCanvas(U,A):Ir("canvas")}function S(U,A,J){let pe=1,he=Ze(U);if((he.width>J||he.height>J)&&(pe=J/Math.max(he.width,he.height)),pe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let xe=Math.floor(pe*he.width),Se=Math.floor(pe*he.height);d===void 0&&(d=m(xe,Se));let oe=A?m(xe,Se):d;return oe.width=xe,oe.height=Se,oe.getContext("2d").drawImage(U,0,0,xe,Se),Oe("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+xe+"x"+Se+")."),oe}else return"data"in U&&Oe("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),U;return U}function w(U){return U.generateMipmaps}function y(U){n.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(U,A,J,pe,he,xe=!1){if(U!==null){if(n[U]!==void 0)return n[U];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Se;pe&&(Se=e.get("EXT_texture_norm16"),Se||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=A;if(A===n.RED&&(J===n.FLOAT&&(oe=n.R32F),J===n.HALF_FLOAT&&(oe=n.R16F),J===n.UNSIGNED_BYTE&&(oe=n.R8),J===n.UNSIGNED_SHORT&&Se&&(oe=Se.R16_EXT),J===n.SHORT&&Se&&(oe=Se.R16_SNORM_EXT)),A===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.R8UI),J===n.UNSIGNED_SHORT&&(oe=n.R16UI),J===n.UNSIGNED_INT&&(oe=n.R32UI),J===n.BYTE&&(oe=n.R8I),J===n.SHORT&&(oe=n.R16I),J===n.INT&&(oe=n.R32I)),A===n.RG&&(J===n.FLOAT&&(oe=n.RG32F),J===n.HALF_FLOAT&&(oe=n.RG16F),J===n.UNSIGNED_BYTE&&(oe=n.RG8),J===n.UNSIGNED_SHORT&&Se&&(oe=Se.RG16_EXT),J===n.SHORT&&Se&&(oe=Se.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.RG8UI),J===n.UNSIGNED_SHORT&&(oe=n.RG16UI),J===n.UNSIGNED_INT&&(oe=n.RG32UI),J===n.BYTE&&(oe=n.RG8I),J===n.SHORT&&(oe=n.RG16I),J===n.INT&&(oe=n.RG32I)),A===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),J===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),J===n.UNSIGNED_INT&&(oe=n.RGB32UI),J===n.BYTE&&(oe=n.RGB8I),J===n.SHORT&&(oe=n.RGB16I),J===n.INT&&(oe=n.RGB32I)),A===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),J===n.UNSIGNED_INT&&(oe=n.RGBA32UI),J===n.BYTE&&(oe=n.RGBA8I),J===n.SHORT&&(oe=n.RGBA16I),J===n.INT&&(oe=n.RGBA32I)),A===n.RGB&&(J===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGB16_EXT),J===n.SHORT&&Se&&(oe=Se.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),A===n.RGBA){let le=xe?Ea:it.getTransfer(he);J===n.FLOAT&&(oe=n.RGBA32F),J===n.HALF_FLOAT&&(oe=n.RGBA16F),J===n.UNSIGNED_BYTE&&(oe=le===_t?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Se&&(oe=Se.RGBA16_EXT),J===n.SHORT&&Se&&(oe=Se.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function _(U,A){let J;return U?A===null||A===hi||A===$s?J=n.DEPTH24_STENCIL8:A===Xn?J=n.DEPTH32F_STENCIL8:A===Yr&&(J=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hi||A===$s?J=n.DEPTH_COMPONENT24:A===Xn?J=n.DEPTH_COMPONENT32F:A===Yr&&(J=n.DEPTH_COMPONENT16),J}function b(U,A){return w(U)===!0||U.isFramebufferTexture&&U.minFilter!==Xt&&U.minFilter!==en?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function T(U){let A=new WeakRef(U);i.get(U).__ref=A,p.add(A),x.register(U,A,A)}function E(U){let A=i.get(U).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function N(U){I(U.target)}function L(U){C(U.target)}function I(U){U.removeEventListener("dispose",N),E(U),B(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function C(U){U.removeEventListener("dispose",L),E(U),ie(U)}function P(){for(let U of p){let A=U.deref();A!==void 0&&(A.isRenderTarget===!0?C(A):I(A))}p.clear(),u.clear()}function B(U){let A=i.get(U);if(A.__webglInit===void 0)return;let J=U.source,pe=f.get(J);if(pe){let he=pe[A.__cacheKey];he.usedTimes--,he.usedTimes===0&&z(U),Object.keys(pe).length===0&&f.delete(J)}i.remove(U)}function z(U){let A=i.get(U);n.deleteTexture(A.__webglTexture);let J=U.source,pe=f.get(J);delete pe[A.__cacheKey],a.memory.textures--}function ie(U){let A=i.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();let J=U.depthTexture;if(J&&J.renderTarget===U&&I(J),U.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(A.__webglFramebuffer[he]))for(let xe=0;xe<A.__webglFramebuffer[he].length;xe++)n.deleteFramebuffer(A.__webglFramebuffer[he][xe]);else n.deleteFramebuffer(A.__webglFramebuffer[he]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[he])}else{if(Array.isArray(A.__webglFramebuffer))for(let he=0;he<A.__webglFramebuffer.length;he++)n.deleteFramebuffer(A.__webglFramebuffer[he]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let he=0;he<A.__webglColorRenderbuffer.length;he++)A.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[he]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let pe=U.textures;for(let he=0,xe=pe.length;he<xe;he++){let Se=i.get(pe[he]);Se.__webglTexture&&(n.deleteTexture(Se.__webglTexture),a.memory.textures--),i.remove(pe[he])}i.remove(U)}let Z=0;function Q(){Z=0}function Y(){return Z}function q(U){Z=U}function ue(){let U=Z;return U>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,U}function W(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function se(U,A){let J=i.get(U);if(U.isVideoTexture&&jt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let pe=U.image;if(pe===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(J,U,A);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+A)}function X(U,A){let J=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){Ge(J,U,A);return}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+A)}function ee(U,A){let J=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){Ge(J,U,A);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+A)}function te(U,A){let J=i.get(U);if(U.version>0&&J.__version!==U.version){Ke(J,U,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+A)}let D={[Hn]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[Rr]:n.MIRRORED_REPEAT},O={[Xt]:n.NEAREST,[Il]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[qr]:n.LINEAR_MIPMAP_NEAREST,[jn]:n.LINEAR_MIPMAP_LINEAR},V={[wp]:n.NEVER,[au]:n.ALWAYS,[Tp]:n.LESS,[su]:n.LEQUAL,[Ap]:n.EQUAL,[ru]:n.GEQUAL,[Ep]:n.GREATER,[Rp]:n.NOTEQUAL};function j(U,A){if(A.type===Xn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===en||A.magFilter===qr||A.magFilter===Js||A.magFilter===jn||A.minFilter===en||A.minFilter===qr||A.minFilter===Js||A.minFilter===jn)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,D[A.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,D[A.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,D[A.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,O[A.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,O[A.minFilter]),A.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,V[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Xt||A.minFilter!==Js&&A.minFilter!==jn||A.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function fe(U,A){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",N),T(A));let pe=A.source,he=f.get(pe);he===void 0&&(he={},f.set(pe,he));let xe=W(A);if(xe!==U.__cacheKey){he[xe]===void 0&&(he[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),he[xe].usedTimes++;let Se=he[U.__cacheKey];Se!==void 0&&(he[U.__cacheKey].usedTimes--,Se.usedTimes===0&&z(A)),U.__cacheKey=xe,U.__webglTexture=he[xe].texture}return J}function de(U,A,J){return Math.floor(Math.floor(U/J)/A)}function Re(U,A,J,pe){let xe=U.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,J,pe,A.data);else{xe.sort((k,ce)=>k.start-ce.start);let Se=0;for(let k=1;k<xe.length;k++){let ce=xe[Se],ae=xe[k],ve=ce.start+ce.count,ge=de(ae.start,A.width,4),_e=de(ce.start,A.width,4);ae.start<=ve+1&&ge===_e&&de(ae.start+ae.count-1,A.width,4)===ge?ce.count=Math.max(ce.count,ae.start+ae.count-ce.start):(++Se,xe[Se]=ae)}xe.length=Se+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let k=0,ce=xe.length;k<ce;k++){let ae=xe[k],ve=Math.floor(ae.start/4),ge=Math.ceil(ae.count/4),_e=ve%A.width,ze=Math.floor(ve/A.width),tt=ge,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(n.TEXTURE_2D,0,_e,ze,tt,me,J,pe,A.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function Ge(U,A,J){let pe=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(pe=n.TEXTURE_3D);let he=fe(U,A),xe=A.source;t.bindTexture(pe,U.__webglTexture,n.TEXTURE0+J);let Se=i.get(xe);if(xe.version!==Se.__version||he===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let me=it.getPrimaries(it.workingColorSpace),He=A.colorSpace===fi?null:it.getPrimaries(A.colorSpace),et=A.colorSpace===fi||me===He?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let le=S(A.image,!1,s.maxTextureSize);le=We(A,le);let ye=r.convert(A.format,A.colorSpace),k=r.convert(A.type),ce=M(A.internalFormat,ye,k,A.normalized,A.colorSpace,A.isVideoTexture);j(pe,A);let ae,ve=A.mipmaps,ge=A.isVideoTexture!==!0,_e=Se.__version===void 0||he===!0,ze=xe.dataReady,tt=b(A,le);if(A.isDepthTexture)ce=_(A.format===Yi,A.type),_e&&(ge?t.texStorage2D(n.TEXTURE_2D,1,ce,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,ce,le.width,le.height,0,ye,k,null));else if(A.isDataTexture)if(ve.length>0){ge&&_e&&t.texStorage2D(n.TEXTURE_2D,tt,ce,ve[0].width,ve[0].height);for(let me=0,He=ve.length;me<He;me++)ae=ve[me],ge?ze&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ae.width,ae.height,ye,k,ae.data):t.texImage2D(n.TEXTURE_2D,me,ce,ae.width,ae.height,0,ye,k,ae.data);A.generateMipmaps=!1}else ge?(_e&&t.texStorage2D(n.TEXTURE_2D,tt,ce,le.width,le.height),ze&&Re(A,le,ye,k)):t.texImage2D(n.TEXTURE_2D,0,ce,le.width,le.height,0,ye,k,le.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ge&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,ce,ve[0].width,ve[0].height,le.depth);for(let me=0,He=ve.length;me<He;me++)if(ae=ve[me],A.format!==Qn)if(ye!==null)if(ge){if(ze)if(A.layerUpdates.size>0){let et=gu(ae.width,ae.height,A.format,A.type);for(let Ae of A.layerUpdates){let vt=ae.data.subarray(Ae*et/ae.data.BYTES_PER_ELEMENT,(Ae+1)*et/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Ae,ae.width,ae.height,1,ye,vt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ae.width,ae.height,le.depth,ye,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,ce,ae.width,ae.height,le.depth,0,ae.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ae.width,ae.height,le.depth,ye,k,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,ce,ae.width,ae.height,le.depth,0,ye,k,ae.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ge&&_e&&t.texStorage2D(n.TEXTURE_2D,tt,ce,ve[0].width,ve[0].height);for(let me=0,He=ve.length;me<He;me++)ae=ve[me],A.format!==Qn?ye!==null?ge?ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,ae.width,ae.height,ye,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,me,ce,ae.width,ae.height,0,ae.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?ze&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ae.width,ae.height,ye,k,ae.data):t.texImage2D(n.TEXTURE_2D,me,ce,ae.width,ae.height,0,ye,k,ae.data)}else if(A.isDataArrayTexture)if(ge){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,ce,le.width,le.height,le.depth),ze)if(A.layerUpdates.size>0){let me=gu(le.width,le.height,A.format,A.type);for(let He of A.layerUpdates){let et=le.data.subarray(He*me/le.data.BYTES_PER_ELEMENT,(He+1)*me/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,He,le.width,le.height,1,ye,k,et)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ye,k,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,le.width,le.height,le.depth,0,ye,k,le.data);else if(A.isData3DTexture)ge?(_e&&t.texStorage3D(n.TEXTURE_3D,tt,ce,le.width,le.height,le.depth),ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ye,k,le.data)):t.texImage3D(n.TEXTURE_3D,0,ce,le.width,le.height,le.depth,0,ye,k,le.data);else if(A.isFramebufferTexture){if(_e)if(ge)t.texStorage2D(n.TEXTURE_2D,tt,ce,le.width,le.height);else{let me=le.width,He=le.height;for(let et=0;et<tt;et++)t.texImage2D(n.TEXTURE_2D,et,ce,me,He,0,ye,k,null),me>>=1,He>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),le.parentNode!==me){me.appendChild(le),u.add(A),me.onpaint=He=>{let et=He.changedElements;for(let Ae of u)et.includes(Ae.image)&&(Ae.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{let et=n.RGBA,Ae=n.RGBA,vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,et,Ae,vt,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ve.length>0){if(ge&&_e){let me=Ze(ve[0]);t.texStorage2D(n.TEXTURE_2D,tt,ce,me.width,me.height)}for(let me=0,He=ve.length;me<He;me++)ae=ve[me],ge?ze&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ye,k,ae):t.texImage2D(n.TEXTURE_2D,me,ce,ye,k,ae);A.generateMipmaps=!1}else if(ge){if(_e){let me=Ze(le);t.texStorage2D(n.TEXTURE_2D,tt,ce,me.width,me.height)}ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,k,le)}else t.texImage2D(n.TEXTURE_2D,0,ce,ye,k,le);w(A)&&A.mipmapsAutoUpdate===!0&&y(pe),Se.__version=xe.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Ke(U,A,J){if(A.image.length!==6)return;let pe=fe(U,A),he=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+J);let xe=i.get(he);if(he.version!==xe.__version||pe===!0){t.activeTexture(n.TEXTURE0+J);let Se=it.getPrimaries(it.workingColorSpace),oe=A.colorSpace===fi?null:it.getPrimaries(A.colorSpace),le=A.colorSpace===fi||Se===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ye=A.isCompressedTexture||A.image[0].isCompressedTexture,k=A.image[0]&&A.image[0].isDataTexture,ce=[];for(let Ae=0;Ae<6;Ae++)!ye&&!k?ce[Ae]=S(A.image[Ae],!0,s.maxCubemapSize):ce[Ae]=k?A.image[Ae].image:A.image[Ae],ce[Ae]=We(A,ce[Ae]);let ae=ce[0],ve=r.convert(A.format,A.colorSpace),ge=r.convert(A.type),_e=M(A.internalFormat,ve,ge,A.normalized,A.colorSpace),ze=A.isVideoTexture!==!0,tt=xe.__version===void 0||pe===!0,me=he.dataReady,He=b(A,ae);j(n.TEXTURE_CUBE_MAP,A);let et;if(A.isDepthTexture){if(_e=_(A.format===Yi,A.type),tt)if(ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,ae.width,ae.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,ae.width,ae.height,0,ve,ge,null)}else if(ye){ze&&tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,He,_e,ae.width,ae.height);for(let Ae=0;Ae<6;Ae++){et=ce[Ae].mipmaps;for(let vt=0;vt<et.length;vt++){let ln=et[vt];A.format!==Qn?ve!==null?ze?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,vt,0,0,ln.width,ln.height,ve,ln.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,vt,_e,ln.width,ln.height,0,ln.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,vt,0,0,ln.width,ln.height,ve,ge,ln.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,vt,_e,ln.width,ln.height,0,ve,ge,ln.data)}}}else{if(et=A.mipmaps,ze&&tt){et.length>0&&He++;let Ae=Ze(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,He,_e,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(k){ze?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ce[Ae].width,ce[Ae].height,ve,ge,ce[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,ce[Ae].width,ce[Ae].height,0,ve,ge,ce[Ae].data);for(let vt=0;vt<et.length;vt++){let ns=et[vt].image[Ae].image;ze?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,vt+1,0,0,ns.width,ns.height,ve,ge,ns.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,vt+1,_e,ns.width,ns.height,0,ve,ge,ns.data)}}else{ze?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ve,ge,ce[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,_e,ve,ge,ce[Ae]);for(let vt=0;vt<et.length;vt++){let ln=et[vt];ze?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,vt+1,0,0,ve,ge,ln.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,vt+1,_e,ve,ge,ln.image[Ae])}}}w(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),xe.__version=he.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Ne(U,A,J,pe,he,xe){let Se=r.convert(J.format,J.colorSpace),oe=r.convert(J.type),le=M(J.internalFormat,Se,oe,J.normalized,J.colorSpace),ye=i.get(A),k=i.get(J);if(k.__renderTarget=A,!ye.__hasExternalTextures){let ce=Math.max(1,A.width>>xe),ae=Math.max(1,A.height>>xe);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,xe,le,ce,ae,A.depth,0,Se,oe,null):t.texImage2D(he,xe,le,ce,ae,0,Se,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),we(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,he,k.__webglTexture,0,At(A)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,he,k.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(U,A,J){if(n.bindRenderbuffer(n.RENDERBUFFER,U),A.depthBuffer){let pe=A.depthTexture,he=pe&&pe.isDepthTexture?pe.type:null,xe=_(A.stencilBuffer,he),Se=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(A),xe,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(A),xe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,xe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,U)}else{let pe=A.textures;for(let he=0;he<pe.length;he++){let xe=pe[he],Se=r.convert(xe.format,xe.colorSpace),oe=r.convert(xe.type),le=M(xe.internalFormat,Se,oe,xe.normalized,xe.colorSpace);we(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(A),le,A.width,A.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(A),le,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,le,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(U,A,J){let pe=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=i.get(A.depthTexture);he.__renderTarget=A;let xe=pe?A.depthTexture.image[0]:A.depthTexture.image;(!he.__webglTexture||xe.width!==A.width||xe.height!==A.height)&&(xe.width=A.width,xe.height=A.height,A.depthTexture.needsUpdate=!0),pe?te(A.depthTexture,0):se(A.depthTexture,0);let Se=he.__webglTexture,oe=At(A),le=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,ye=A.depthTexture.format===Yi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Oi)we(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,le,Se,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,ye,le,Se,0);else if(A.depthTexture.format===Yi)we(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,le,Se,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,ye,le,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(U){let A=i.get(U),J=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let pe=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),pe){let he=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,pe.removeEventListener("dispose",he)};pe.addEventListener("dispose",he),A.__depthDisposeCallback=he}A.__boundDepthTexture=pe}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let pe=0;pe<6;pe++)Te(A.__webglFramebuffer[pe],U,pe);else U.texture.mipmaps.length>0?Te(A.__webglFramebuffer[0],U,0):Te(A.__webglFramebuffer,U,0);else if(J){A.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[pe]),A.__webglDepthbuffer[pe]===void 0)A.__webglDepthbuffer[pe]=n.createRenderbuffer(),ke(A.__webglDepthbuffer[pe],U,!1);else{let he=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=A.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,xe)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ke(A.__webglDepthbuffer,U,!1);else{let he=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function It(U,A,J){let pe=i.get(U);A!==void 0&&Ne(pe.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&rt(U)}function Pt(U){let A=U.texture,J=i.get(U),pe=i.get(A);U.addEventListener("dispose",L),T(U);let he=U.textures,xe=U.isWebGLCubeRenderTarget===!0,Se=he.length>1;if(Se||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=A.version,a.memory.textures++),xe){J.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0){J.__webglFramebuffer[oe]=[];for(let le=0;le<A.mipmaps.length;le++)J.__webglFramebuffer[oe][le]=n.createFramebuffer()}else J.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)J.__webglFramebuffer[oe]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Se)for(let oe=0,le=he.length;oe<le;oe++){let ye=i.get(he[oe]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&we(U)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let oe=0;oe<he.length;oe++){let le=he[oe];J.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[oe]);let ye=r.convert(le.format,le.colorSpace),k=r.convert(le.type),ce=M(le.internalFormat,ye,k,le.normalized,le.colorSpace,U.isXRRenderTarget===!0),ae=At(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,ce,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,J.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(J.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),j(n.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps.length>0)for(let le=0;le<A.mipmaps.length;le++)Ne(J.__webglFramebuffer[oe][le],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else Ne(J.__webglFramebuffer[oe],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);w(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let oe=0,le=he.length;oe<le;oe++){let ye=he[oe],k=i.get(ye),ce=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ce=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,k.__webglTexture),j(ce,ye),Ne(J.__webglFramebuffer,U,ye,n.COLOR_ATTACHMENT0+oe,ce,0),w(ye)&&y(ce)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(oe=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,pe.__webglTexture),j(oe,A),A.mipmaps.length>0)for(let le=0;le<A.mipmaps.length;le++)Ne(J.__webglFramebuffer[le],U,A,n.COLOR_ATTACHMENT0,oe,le);else Ne(J.__webglFramebuffer,U,A,n.COLOR_ATTACHMENT0,oe,0);w(A)?y(oe):A.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&rt(U)}function H(U){let A=U.textures;for(let J=0,pe=A.length;J<pe;J++){let he=A[J];if(w(he)&&he.mipmapsAutoUpdate===!0){let xe=v(U),Se=i.get(he).__webglTexture;t.bindTexture(xe,Se),y(xe),t.unbindTexture()}}}let Tt=[];function yt(U){if(U.samples>0){if(we(U)===!1){let A=U.textures,J=U.width,pe=U.height,he=n.COLOR_BUFFER_BIT,xe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(U),oe=A.length>1;if(oe)for(let ye=0;ye<A.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ye=0;ye<A.length;ye++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);let k=i.get(A[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,k,0)}n.blitFramebuffer(0,0,J,pe,0,0,J,pe,he,n.NEAREST),l===!0&&(Tt.length=0,Tt.push(n.COLOR_ATTACHMENT0+ye),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Tt.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let ye=0;ye<A.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);let k=i.get(A[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,k,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let A=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function At(U){return Math.min(s.maxSamples,U.samples)}function we(U){let A=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(U){let A=a.render.frame;h.get(U)!==A&&(h.set(U,A),U.update())}function We(U,A){let J=U.colorSpace,pe=U.format,he=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==En&&J!==fi&&(it.getTransfer(J)===_t?(pe!==Qn||he!==Un)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",J)),A}function Ze(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=Q,this.getTextureUnits=Y,this.setTextureUnits=q,this.setTexture2D=se,this.setTexture2DArray=X,this.setTexture3D=ee,this.setTextureCube=te,this.rebindTextures=It,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=we,this.dispose=P}function W1(n,e){function t(i,s=fi){let r,a=it.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===Ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$h)return n.BYTE;if(i===jh)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===Pl)return n.INT;if(i===hi)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===ui)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===nu)return n.RGB;if(i===Qn)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Yi)return n.DEPTH_STENCIL;if(i===Dl)return n.RED;if(i===Ul)return n.RED_INTEGER;if(i===ps)return n.RG;if(i===Fl)return n.RG_INTEGER;if(i===Ol)return n.RGBA_INTEGER;if(i===$a||i===ja||i===Qa||i===eo)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bl||i===kl||i===zl||i===Vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gl||i===Hl||i===Wl||i===Xl||i===ql||i===to||i===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gl||i===Hl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xl)return r.COMPRESSED_R11_EAC;if(i===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(i===to)return r.COMPRESSED_RG11_EAC;if(i===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kl||i===Zl||i===Jl||i===$l||i===jl||i===Ql||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$l)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ql)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ec)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ic)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ac)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lc||i===cc||i===hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===lc)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===fc||i===no||i===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var X1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q1=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jn({vertexShader:X1,fragmentShader:q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends li{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new Tu,m={},S=t.getContextAttributes(),w=null,y=null,v=[],M=[],_=new je,b=null,T=null,E=new Qt;E.viewport=new St;let N=new Qt;N.viewport=new St;let L=[E,N],I=new wl,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let se=v[W];return se===void 0&&(se=new Nr,v[W]=se),se.getTargetRaySpace()},this.getControllerGrip=function(W){let se=v[W];return se===void 0&&(se=new Nr,v[W]=se),se.getGripSpace()},this.getHand=function(W){let se=v[W];return se===void 0&&(se=new Nr,v[W]=se),se.getHandSpace()};function B(W){let se=M.indexOf(W.inputSource);if(se===-1)return;let X=v[se];X!==void 0&&(X.update(W.inputSource,W.frame,c||a),X.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ie);for(let W=0;W<v.length;W++){let se=M[W];se!==null&&(M[W]=null,v[W].disconnect(se))}C=null,P=null,g.reset();for(let W in m)delete m[W];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,y=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),T!==null){let W=T.camera;W.fov=T.fov,W.zoom=T.zoom,W.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ie),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,ee=null,te=null;S.depth&&(te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=S.stencil?Yi:Oi,ee=S.stencil?$s:hi);let D={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(D),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Mn(d.textureWidth,d.textureHeight,{format:Qn,type:Un,depthTexture:new zi(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let X={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Mn(f.framebufferWidth,f.framebufferHeight,{format:Qn,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie(W){for(let se=0;se<W.removed.length;se++){let X=W.removed[se],ee=M.indexOf(X);ee>=0&&(M[ee]=null,v[ee].disconnect(X))}for(let se=0;se<W.added.length;se++){let X=W.added[se],ee=M.indexOf(X);if(ee===-1){for(let D=0;D<v.length;D++)if(D>=M.length){M.push(X),ee=D;break}else if(M[D]===null){M[D]=X,ee=D;break}if(ee===-1)break}let te=v[ee];te&&te.connect(X)}}function Z(W,se){se===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(se.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let se=W.near,X=W.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(X=g.depthFar)),I.near=N.near=E.near=se,I.far=N.far=E.far=X,(C!==I.near||P!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,P=I.far),I.layers.mask=W.layers.mask|6,E.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let ee=W.parent,te=I.cameras;Z(I,ee);for(let D=0;D<te.length;D++)Z(te[D],ee);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&W.isPerspectiveCamera&&(T={camera:W,fov:W.fov,zoom:W.zoom}),Q(W,I,ee)};function Q(W,se,X){X===null?W.matrix.copy(se.matrixWorld):(W.matrix.copy(X.matrixWorld),W.matrix.invert(),W.matrix.multiply(se.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(se.projectionMatrix),W.projectionMatrixInverse.copy(se.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Fs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return m[W]};let Y=null;function q(W,se){if(h=se.getViewerPose(c||a),p=se,h!==null){let X=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ee=!1;X.length!==I.cameras.length&&(I.cameras.length=0,ee=!0);for(let V=0;V<X.length;V++){let j=X[V],fe=null;if(f!==null)fe=f.getViewport(j);else{let Re=u.getViewSubImage(d,j);fe=Re.viewport,V===0&&(e.setRenderTargetTextures(y,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(y))}let de=L[V];de===void 0&&(de=new Qt,de.layers.enable(V),de.viewport=new St,L[V]=de),de.matrix.fromArray(j.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(j.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(fe.x,fe.y,fe.width,fe.height),V===0&&(I.matrix.copy(de.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ee===!0&&I.cameras.push(de)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let V=u.getDepthInformation(X[0]);V&&V.isValid&&V.texture&&g.init(V,s.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let V=0;V<X.length;V++){let j=X[V].camera;if(j){let fe=m[j];fe||(fe=new ka,m[j]=fe);let de=u.getCameraImage(j);fe.sourceTexture=de}}}}for(let X=0;X<v.length;X++){let ee=M[X],te=v[X];ee!==null&&te!==void 0&&te.update(ee,se,c||a)}Y&&Y(W,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}let ue=new sm;ue.setAnimationLoop(q),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}},Y1=new Xe,pm=new Ye;pm.set(-1,0,0,0,1,0,0,0,1);function K1(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,du(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=e.get(m),w=S.envMap,y=S.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Y1.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Z1(n,e,t,i){let s={},r={};function a(S,w){let y=w.program;i.uniformBlockBinding(S,y,s[S.id])}function o(S,w){let y=s[S.id];y===void 0&&(p(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",g));let v=w.program;i.updateUBOMapping(S,v);let M=e.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let w=n.createBuffer(),y=S.__size,v=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,v),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],y=S.uniforms,v=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,_=y.length;M<_;M++){let b=y[M];if(Array.isArray(b))for(let T=0,E=b.length;T<E;T++)h(b[T],M,T,v);else h(b,M,0,v)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,w,y,v){if(d(S,w,y,v)===!0){let M=S.__offset,_=S.value;if(Array.isArray(_)){let b=0;for(let T=0;T<_.length;T++){let E=_[T],N=x(E,!0);u(E,S.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,S.__data)}}function u(S,w,y){typeof S=="number"||typeof S=="boolean"?w[y]=S:S.isMatrix3?(w[y]=S.elements[0],w[y+1]=S.elements[1],w[y+2]=S.elements[2],w[y+3]=0,w[y+4]=S.elements[3],w[y+5]=S.elements[4],w[y+6]=S.elements[5],w[y+7]=0,w[y+8]=S.elements[6],w[y+9]=S.elements[7],w[y+10]=S.elements[8],w[y+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-y),y):S.toArray(w,y)}function d(S,w,y,v){let M=S.value,_=w+"_"+y;if(Array.isArray(M)){v[_]===void 0&&(v[_]=[]);let b=v[_],T=!1;for(let E=0;E<M.length;E++)f(M[E],b,E)===!0&&(T=!0);return T}return f(M,v,_)}function f(S,w,y){if(w[y]===void 0)return typeof S=="number"||typeof S=="boolean"?w[y]=S:ArrayBuffer.isView(S)?w[y]=S.slice():w[y]=S.clone(),!0;{let v=w[y];if(typeof S=="number"||typeof S=="boolean"){if(v!==S)return w[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(v.equals(S)===!1)return v.copy(S),!0}}return!1}function p(S){let w=S.uniforms,y=0,v=16;for(let _=0,b=w.length;_<b;_++){let T=Array.isArray(w[_])?w[_]:[w[_]];for(let E=0,N=T.length;E<N;E++){let L=T[E],I=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(w[_])||Array.isArray(L.value),P=y;for(let z=0,ie=I.length;z<ie;z++){let Z=I[z],Q=x(Z,C),Y=y%v,q=Y%Q.boundary,ue=Y+q;y+=q,ue!==0&&v-ue<Q.storage&&(y+=v-ue),z===0&&(P=y),y+=Q.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((y-P)/Float32Array.BYTES_PER_ELEMENT),L.__offset=P}}let M=y%v;return M>0&&(y+=v-M),S.__size=y,S.__cache={},this}function x(S,w){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(S){let w=S.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var J1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function $1(){return Si===null&&(Si=new Or(J1,16,16,ps,ui),Si.name="DFG_LUT",Si.minFilter=en,Si.magFilter=en,Si.wrapS=Kn,Si.wrapT=Kn,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var yc=class{constructor(e={}){let{canvas:t=Cp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Ol,Fl,Ul]),m=new Set([Un,hi,Yr,$s,Ll,Nl]),S=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},v=null,M=null,_=[],b=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1,L=null,I=null,C=null,P=null;this._outputColorSpace=Ft;let B=0,z=0,ie=null,Z=-1,Q=null,Y=new St,q=new St,ue=null,W=new Ce(0),se=0,X=t.width,ee=t.height,te=1,D=null,O=null,V=new St(0,0,X,ee),j=new St(0,0,X,ee),fe=!1,de=new us,Re=new fl,Ge=!1,Ke=!1,Ne=new Xe,ke=new F,Te=new St,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Pt(){return ie===null?te:1}let H=i;function Tt(R,G){return t.getContext(R,G)}let yt,At,we,jt,We,Ze,U,A,J,pe,he,xe,Se,oe,le,ye,k,ce,ae,ve,ge,_e,ze;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),H===null){let G="webgl2";if(H=Tt(G,R),H===null)throw Tt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(R){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),qe("WebGLRenderer: "+R.message),R}function tt(){yt=new lv(H),yt.init(),ge=new W1(H,yt),At=new $y(H,yt,e,ge),we=new G1(H,yt),At.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),I=H.createFramebuffer(),C=H.createFramebuffer(),P=H.createFramebuffer(),jt=new uv(H),We=new R1,Ze=new H1(H,yt,we,We,At,ge,jt),U=new ov(E),A=new dx(H),_e=new Zy(H,A),J=new cv(H,A,jt,_e),pe=new dv(H,J,A,_e,jt),ce=new fv(H,At,Ze),le=new jy(We),he=new E1(E,U,yt,At,_e,le),xe=new K1(E,We),Se=new I1,oe=new F1(yt),k=new Ky(E,U,we,pe,p,l),ye=new V1(E,pe,At),ze=new Z1(H,jt,At,we),ae=new Jy(H,yt,jt),ve=new hv(H,yt,jt),jt.programs=he.programs,E.capabilities=At,E.extensions=yt,E.properties=We,E.renderLists=Se,E.shadowMap=ye,E.state=we,E.info=jt}x!==Un&&(T=new mv(x,t.width,t.height,o,s,r));let me=new Au(E,H);this.xr=me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=yt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=yt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(R){R!==void 0&&(te=R,this.setSize(X,ee,!1))},this.getSize=function(R){return R.set(X,ee)},this.setSize=function(R,G,ne=!0){if(me.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,ee=G,t.width=Math.floor(R*te),t.height=Math.floor(G*te),ne===!0&&(t.style.width=R+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(X*te,ee*te).floor()},this.setDrawingBufferSize=function(R,G,ne){X=R,ee=G,te=ne,t.width=Math.floor(R*ne),t.height=Math.floor(G*ne),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(x===Un){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Y)},this.getViewport=function(R){return R.copy(V)},this.setViewport=function(R,G,ne,K){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,G,ne,K),we.viewport(Y.copy(V).multiplyScalar(Pt()).round())},this.getScissor=function(R){return R.copy(j)},this.setScissor=function(R,G,ne,K){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,G,ne,K),we.scissor(q.copy(j).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){we.setScissorTest(fe=R)},this.setOpaqueSort=function(R){D=R},this.setTransparentSort=function(R){O=R},this.getClearColor=function(R){return R.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,ne=!0){let K=0;if(R){let $=!1;if(ie!==null){let be=ie.texture.format;$=g.has(be)}if($){let be=ie.texture.type,Le=m.has(be),Me=k.getClearColor(),Ie=k.getClearAlpha(),Fe=Me.r,$e=Me.g,ot=Me.b;Le?(S[0]=Fe,S[1]=$e,S[2]=ot,S[3]=Ie,H.clearBufferuiv(H.COLOR,0,S)):(w[0]=Fe,w[1]=$e,w[2]=ot,w[3]=Ie,H.clearBufferiv(H.COLOR,0,w))}else K|=H.COLOR_BUFFER_BIT}G&&(K|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(K|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&H.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),k.dispose(),Se.dispose(),oe.dispose(),Ze.dispose(),We.dispose(),U.dispose(),pe.dispose(),J.dispose(),_e.dispose(),ze.dispose(),he.dispose(),me.dispose(),me.removeEventListener("sessionstart",$f),me.removeEventListener("sessionend",jf),ws.stop()};function He(R){R.preventDefault(),Ra("WebGLRenderer: Context Lost."),N=!0}function et(){Ra("WebGLRenderer: Context Restored."),N=!1;let R=jt.autoReset,G=ye.enabled,ne=ye.autoUpdate,K=ye.needsUpdate,$=ye.type;tt(),jt.autoReset=R,ye.enabled=G,ye.autoUpdate=ne,ye.needsUpdate=K,ye.type=$}function Ae(R){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function vt(R){let G=R.target;G.removeEventListener("dispose",vt),ln(G)}function ln(R){ns(R),We.remove(R)}function ns(R){let G=We.get(R).programs;G!==void 0&&(G.forEach(function(ne){he.releaseProgram(ne)}),R.isShaderMaterial&&he.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ne,K,$,be){G===null&&(G=rt);let Le=$.isMesh&&$.matrixWorld.determinantAffine()<0,Me=ag(R,G,ne,K,$);we.setMaterial(K,Le);let Ie=ne.index,Fe=1;if(K.wireframe===!0){if(Ie=J.getWireframeAttribute(ne),Ie===void 0)return;Fe=2}let $e=ne.drawRange,ot=ne.attributes.position,De=$e.start*Fe,lt=($e.start+$e.count)*Fe;be!==null&&(De=Math.max(De,be.start*Fe),lt=Math.min(lt,(be.start+be.count)*Fe)),Ie!==null?(De=Math.max(De,0),lt=Math.min(lt,Ie.count)):ot!=null&&(De=Math.max(De,0),lt=Math.min(lt,ot.count));let Yt=lt-De;if(Yt<0||Yt===1/0)return;_e.setup($,K,Me,ne,Ie);let Lt,Et=ae;if(Ie!==null&&(Lt=A.get(Ie),Et=ve,Et.setIndex(Lt)),$.isMesh)K.wireframe===!0?(we.setLineWidth(K.wireframeLinewidth*Pt()),Et.setMode(H.LINES)):Et.setMode(H.TRIANGLES);else if($.isLine){let xn=K.linewidth;xn===void 0&&(xn=1),we.setLineWidth(xn*Pt()),$.isLineSegments?Et.setMode(H.LINES):$.isLineLoop?Et.setMode(H.LINE_LOOP):Et.setMode(H.LINE_STRIP)}else $.isPoints?Et.setMode(H.POINTS):$.isSprite&&Et.setMode(H.TRIANGLES);if($.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Et.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let xn=$._multiDrawStarts,Ue=$._multiDrawCounts,wn=$._multiDrawCount,gt=Ie?A.get(Ie).bytesPerElement:1,Ts=We.get(K).currentProgram.getUniforms();for(let _n=0;_n<wn;_n++)Ts.setValue(H,"_gl_DrawID",_n),Et.render(xn[_n]/gt,Ue[_n])}else if($.isInstancedMesh)Et.renderInstances(De,Yt,$.count);else if(ne.isInstancedBufferGeometry){let xn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ue=Math.min(ne.instanceCount,xn);Et.renderInstances(De,Yt,Ue)}else Et.render(De,Yt)};function Jf(R,G,ne,K){L!==null&&R.isNodeMaterial&&L.setObject(K,R),Ge===!0&&le.setState(R,ne,!1),R.transparent===!0&&R.side===Zt&&R.forceSinglePass===!1?(R.side=mn,R.needsUpdate=!0,pa(R,G,K),R.side=vi,R.needsUpdate=!0,pa(R,G,K),R.side=Zt):pa(R,G,K)}this.compile=function(R,G,ne=null){ne===null&&(ne=R),L!==null&&L.renderStart(R,G,ne),M=oe.get(ne),M.init(G),b.push(M),ne.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),R!==ne&&R.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(M.pushLight($),$.castShadow&&M.pushShadow($))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),Ke=this.localClippingEnabled,Ge=le.init(this.clippingPlanes,Ke),Ge===!0&&le.setGlobalState(this.clippingPlanes,G),L!==null&&ye.render(M.state.shadowsArray,ne,G);let K=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let be=$.material;if(be)if(Array.isArray(be))for(let Le=0;Le<be.length;Le++){let Me=be[Le];Jf(Me,ne,G,$),K.add(Me)}else Jf(be,ne,G,$),K.add(be)}),M=b.pop(),L!==null&&L.renderEnd(),K},this.compileAsync=function(R,G,ne=null){let K=this.compile(R,G,ne);return new Promise($=>{function be(){if(K.forEach(function(Le){let Ie=We.get(Le).currentProgram;(Ie===void 0||Ie.isReady())&&K.delete(Le)}),K.size===0){$(R);return}setTimeout(be,10)}yt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ih=null;function sg(R){ih&&ih(R)}function $f(){ws.stop()}function jf(){ws.start()}let ws=new sm;ws.setAnimationLoop(sg),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(R){ih=R,me.setAnimationLoop(R),R===null?ws.stop():ws.start()},me.addEventListener("sessionstart",$f),me.addEventListener("sessionend",jf),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(R,G);let ne=me.enabled===!0&&me.isPresenting===!0,K=T!==null&&(ie===null||ne)&&T.begin(E,ie);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(G),G=me.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,G,ie),M=oe.get(R,b.length),M.init(G),M.state.textureUnits=Ze.getTextureUnits(),b.push(M),Ne.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Re.setFromArrayCamera(G):de.setFromProjectionMatrix(Ne,Zn,G.reversedDepth),Ke=this.localClippingEnabled,Ge=le.init(this.clippingPlanes,Ke),v=Se.get(R,_.length),v.init(),_.push(v),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Le=E.xr.getDepthSensingMesh();Le!==null&&sh(Le,G,-1/0,E.sortObjects)}sh(R,G,0,E.sortObjects),v.finish(),L!==null&&L.updateLights(M.state.lightsArray),E.sortObjects===!0&&v.sort(D,O),It=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,It&&k.addToRenderList(v,R),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&le.beginShadows();let $=M.state.shadowsArray;if(ye.render($,R,G),Ge===!0&&le.endShadows(),(K&&T.hasRenderPass())===!1){let Le=v.opaque,Me=v.transmissive;if(M.setupLights(),G.isArrayCamera){let Ie=G.cameras;if(Me.length>0)for(let Fe=0,$e=Ie.length;Fe<$e;Fe++){let ot=Ie[Fe];ed(Le,Me,R,ot)}It&&k.render(R);for(let Fe=0,$e=Ie.length;Fe<$e;Fe++){let ot=Ie[Fe];Qf(v,R,ot,ot.viewport)}}else Me.length>0&&ed(Le,Me,R,G),It&&k.render(R),Qf(v,R,G)}ie!==null&&z===0&&(Ze.updateMultisampleRenderTarget(ie),Ze.updateRenderTargetMipmap(ie)),K&&T.end(E),R.isScene===!0&&R.onAfterRender(E,R,G),_e.resetDefaultState(),Z=-1,Q=null,b.pop(),b.length>0?(M=b[b.length-1],Ze.setTextureUnits(M.state.textureUnits),Ge===!0&&le.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?v=_[_.length-1]:v=null,L!==null&&L.renderEnd()};function sh(R,G,ne,K){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Le=G.isArrayCamera?Re:de;if(!R.frustumCulled||R.intersectsFrustum(Le)){K&&Te.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ne);let Me=pe.update(R),Ie=R.material;Ie.visible&&v.push(R,Me,Ie,ne,Te.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let Le=G.isArrayCamera?Re:de;if(!R.frustumCulled||R.intersectsFrustum(Le)){let Me=pe.update(R),Ie=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Te.copy(R.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Te.copy(Me.boundingSphere.center)),Te.applyMatrix4(R.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ie)){let Fe=Me.groups;for(let $e=0,ot=Fe.length;$e<ot;$e++){let De=Fe[$e],lt=Ie[De.materialIndex];lt&&lt.visible&&v.push(R,Me,lt,ne,Te.z,De,G)}}else Ie.visible&&v.push(R,Me,Ie,ne,Te.z,null,G)}}}let be=R.children;for(let Le=0,Me=be.length;Le<Me;Le++)sh(be[Le],G,ne,K)}function Qf(R,G,ne,K){let{opaque:$,transmissive:be,transparent:Le}=R;M.setupLightsView(ne),Ge===!0&&le.setGlobalState(E.clippingPlanes,ne),K&&we.viewport(Y.copy(K)),$.length>0&&Eo($,G,ne),be.length>0&&Eo(be,G,ne),Le.length>0&&Eo(Le,G,ne),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function ed(R,G,ne,K){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let De=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new Mn(1,1,{generateMipmaps:!0,type:De?ui:Un,minFilter:jn,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let be=M.state.transmissionRenderTarget[K.id],Le=K.viewport||Y;be.setSize(Le.z*E.transmissionResolutionScale,Le.w*E.transmissionResolutionScale);let Me=E.getRenderTarget(),Ie=E.getActiveCubeFace(),Fe=E.getActiveMipmapLevel();E.setRenderTarget(be),E.getClearColor(W),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),It&&k.render(ne);let $e=E.toneMapping;E.toneMapping=$n;let ot=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),Ge===!0&&le.setGlobalState(E.clippingPlanes,K),Eo(R,ne,K),Ze.updateMultisampleRenderTarget(be),Ze.updateRenderTargetMipmap(be),yt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let lt=0,Yt=G.length;lt<Yt;lt++){let Lt=G[lt],{object:Et,geometry:xn,material:Ue,group:wn}=Lt;if(Ue.side===Zt&&Et.layers.test(K.layers)){let gt=Ue.side;Ue.side=mn,Ue.needsUpdate=!0,td(Et,ne,K,xn,Ue,wn),Ue.side=gt,Ue.needsUpdate=!0,De=!0}}De===!0&&(Ze.updateMultisampleRenderTarget(be),Ze.updateRenderTargetMipmap(be))}E.setRenderTarget(Me,Ie,Fe),E.setClearColor(W,se),ot!==void 0&&(K.viewport=ot),E.toneMapping=$e}function Eo(R,G,ne){let K=G.isScene===!0?G.overrideMaterial:null;for(let $=0,be=R.length;$<be;$++){let Le=R[$],{object:Me,geometry:Ie,group:Fe}=Le,$e=Le.material;$e.allowOverride===!0&&K!==null&&($e=K),Me.layers.test(ne.layers)&&td(Me,G,ne,Ie,$e,Fe)}}function td(R,G,ne,K,$,be){L!==null&&$.isNodeMaterial&&L.setObject(R,$),R.onBeforeRender(E,G,ne,K,$,be),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(E,G,ne,K,R,be),$.transparent===!0&&$.side===Zt&&$.forceSinglePass===!1?($.side=mn,$.needsUpdate=!0,E.renderBufferDirect(ne,G,K,$,R,be),$.side=vi,$.needsUpdate=!0,E.renderBufferDirect(ne,G,K,$,R,be),$.side=Zt):E.renderBufferDirect(ne,G,K,$,R,be),R.onAfterRender(E,G,ne,K,$,be)}function nd(R){let G=0;for(let ne of R)ne.texture!==null&&G++;return G}function pa(R,G,ne){G.isScene!==!0&&(G=rt);let K=We.get(R),$=M.state.lights,be=M.state.shadowsArray,Le=$.state.version,Me=he.getParameters(R,$.state,be,G,ne,M.state.lightProbeGridArray),Ie=he.getProgramCacheKey(Me),Fe=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let $e=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=U.get(R.envMap||K.environment,$e),K.envMapRotation=K.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",vt),Fe=new Map,K.programs=Fe,K.programVariants=new Map);let ot=Fe.get(Ie);if(ot!==void 0){if(K.currentProgram===ot&&K.lightsStateVersion===Le)return sd(R,Me),ot}else Me.uniforms=he.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,ne,Me),R.onBeforeCompile(Me,E),ot=he.acquireProgram(Me,Ie),Fe.set(Ie,ot),K.uniforms=Me.uniforms;let De=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(De.clippingPlanes=le.uniform),sd(R,Me),K.needsLights=lg(R),K.lightsStateVersion=Le,K.needsLights&&(De.ambientLightColor.value=$.state.ambient,De.lightProbe.value=$.state.probe,De.sunLights.value=$.state.sun,De.sunLightShadows.value=$.state.sunShadow,De.directionalLights.value=$.state.directional,De.directionalLightShadows.value=$.state.directionalShadow,De.spotLights.value=$.state.spot,De.spotLightShadows.value=$.state.spotShadow,De.rectAreaLights.value=$.state.rectArea,De.ltc_1.value=$.state.rectAreaLTC1,De.ltc_2.value=$.state.rectAreaLTC2,De.pointLights.value=$.state.point,De.pointLightShadows.value=$.state.pointShadow,De.hemisphereLights.value=$.state.hemi,De.sunShadowMatrix.value=$.state.sunShadowMatrix,De.sunShadowCascade.value=$.state.sunShadowCascade,De.directionalShadowMatrix.value=$.state.directionalShadowMatrix,De.spotLightMatrix.value=$.state.spotLightMatrix,De.spotLightMap.value=$.state.spotLightMap,De.pointShadowMatrix.value=$.state.pointShadowMatrix),K.numLightProbeGrids=nd(M.state.lightProbeGridArray),K.currentProgram=ot,K.uniformsList=null,ot}function rg(R,G,ne,K,$){let be=We.get(R),Le=be.currentProgram.id+","+K+","+$,Me=be.programVariants.get(Le);return Me===void 0?(Me=pa(R,G,ne),be.programVariants.set(Le,Me)):(be.currentProgram=Me,be.uniformsList=null,be.outputColorSpace=K,be.toneMapping=$),Me}function id(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Zr.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function sd(R,G){let ne=We.get(R);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function ag(R,G,ne,K,$){G.isScene!==!0&&(G=rt),Ze.resetTextureUnits();let be=G.fog,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,Me=ie===null?E.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:it.workingColorSpace,Ie=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Fe=U.get(K.envMap||Le,Ie),$e=K.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ot=!!ne.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),De=!!ne.morphAttributes.position,lt=!!ne.morphAttributes.normal,Yt=!!ne.morphAttributes.color,Lt=$n;K.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Lt=E.toneMapping);let Et=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,xn=Et!==void 0?Et.length:0,Ue=We.get(K),wn=M.state.lights;if(Ge===!0&&(Ke===!0||R!==Q)){let zt=R===Q&&K.id===Z;le.setState(K,R,zt)}let gt=!1,Ts=!1;K.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==wn.state.version||$.isBatchedMesh&&Ue.batching===!1||!$.isBatchedMesh&&Ue.batching===!0||$.isBatchedMesh&&Ue.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ue.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ue.instancing===!1||!$.isInstancedMesh&&Ue.instancing===!0||$.isSkinnedMesh&&Ue.skinning===!1||!$.isSkinnedMesh&&Ue.skinning===!0||$.isInstancedMesh&&Ue.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ue.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ue.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ue.instancingMorph===!1&&$.morphTexture!==null||Ue.envMap!==Fe||K.fog===!0&&Ue.fog!==be||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==le.numPlanes||Ue.numIntersection!==le.numIntersection)||Ue.vertexAlphas!==$e||Ue.vertexTangents!==ot||Ue.morphTargets!==De||Ue.morphNormals!==lt||Ue.morphColors!==Yt||Ue.morphTargetsCount!==xn||Ue.numLightProbeGrids!==nd(M.state.lightProbeGridArray)?gt=!0:(Ue.outputColorSpace!==Me||Ue.toneMapping!==Lt)&&(Ts=!0):(gt=!0,Ue.__version=K.version);let _n=Ue.currentProgram;(gt===!0||Ts===!0)&&(_n=Ts===!0?rg(K,G,$,Me,Lt):pa(K,G,$),L&&K.isNodeMaterial&&L.onUpdateProgram(K,_n,Ue));let Ro=!1,is=!1,As=!1,dt=_n.getUniforms(),dn=Ue.uniforms;if(we.useProgram(_n.program)&&(Ro=!0,is=!0,As=!0),K.id!==Z&&(Z=K.id,is=!0),Ro||Q!==R){we.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),dt.setValue(H,"projectionMatrix",R.projectionMatrix),dt.setValue(H,"viewMatrix",R.matrixWorldInverse);let cn=dt.map.cameraPosition;cn!==void 0&&cn.setValue(H,ke.setFromMatrixPosition(R.matrixWorld)),At.logarithmicDepthBuffer&&dt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&dt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,is=!0,As=!0)}if(Ue.needsLights&&(wn.state.sunShadowMap.length>0&&dt.setValue(H,"sunShadowMap",wn.state.sunShadowMap,Ze),wn.state.directionalShadowMap.length>0&&dt.setValue(H,"directionalShadowMap",wn.state.directionalShadowMap,Ze),wn.state.spotShadowMap.length>0&&dt.setValue(H,"spotShadowMap",wn.state.spotShadowMap,Ze),wn.state.pointShadowMap.length>0&&dt.setValue(H,"pointShadowMap",wn.state.pointShadowMap,Ze)),$.isSkinnedMesh){dt.setOptional(H,$,"bindMatrix"),dt.setOptional(H,$,"bindMatrixInverse");let zt=$.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),dt.setValue(H,"boneTexture",zt.boneTexture,Ze))}$.isBatchedMesh&&(dt.setOptional(H,$,"batchingTexture"),dt.setValue(H,"batchingTexture",$._matricesTexture,Ze),dt.setOptional(H,$,"batchingIdTexture"),dt.setValue(H,"batchingIdTexture",$._indirectTexture,Ze),dt.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&dt.setValue(H,"batchingColorTexture",$._colorsTexture,Ze));let ii=ne.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ce.update($,ne,_n),(is||Ue.receiveShadow!==$.receiveShadow)&&(Ue.receiveShadow=$.receiveShadow,dt.setValue(H,"receiveShadow",$.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(dn.envMapIntensity.value=G.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=$1()),is){if(dt.setValue(H,"toneMappingExposure",E.toneMappingExposure),Ue.needsLights&&og(dn,As),be&&K.fog===!0&&xe.refreshFogUniforms(dn,be),xe.refreshMaterialUniforms(dn,K,te,ee,M.state.transmissionRenderTarget[R.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let zt=y,cn=0;for(let Ci of M.state.lightProbeGridArray)Ci.texture!==null&&(zt.textures[cn]=Ci.texture,zt.min[cn]=Ci.boundingBox.min,zt.max[cn]=Ci.boundingBox.max,zt.resolution[cn]=Ci.resolution,cn++);for(let Ci in zt)zt[Ci].length=cn;dn.probesSH.value=zt.textures,dn.probesMin.value=zt.min,dn.probesMax.value=zt.max,dn.probesResolution.value=zt.resolution}Zr.upload(H,id(Ue),dn,Ze)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Zr.upload(H,id(Ue),dn,Ze),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&dt.setValue(H,"center",$.center),dt.setValue(H,"modelViewMatrix",$.modelViewMatrix),dt.setValue(H,"normalMatrix",$.normalMatrix),dt.setValue(H,"modelMatrix",$.matrixWorld),K.uniformsGroups!==void 0){let zt=K.uniformsGroups;for(let cn=0,Ci=zt.length;cn<Ci;cn++){let ad=zt[cn];ze.update(ad,_n),ze.bind(ad,_n)}}return _n}function og(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function lg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(R,G,ne){let K=We.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),We.get(R.texture).__webglTexture=G,We.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ne,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let ne=We.get(R);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,ne=0){ie=R,B=G,z=ne;let K=null,$=!1,be=!1;if(R){let Me=We.get(R);if(Me.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(H.FRAMEBUFFER,Me.__webglFramebuffer),Y.copy(R.viewport),q.copy(R.scissor),ue=R.scissorTest,we.viewport(Y),we.scissor(q),we.setScissorTest(ue),Z=-1;return}else if(Me.__webglFramebuffer===void 0)Ze.setupRenderTarget(R);else if(Me.__hasExternalTextures)Ze.rebindTextures(R,We.get(R.texture).__webglTexture,We.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let $e=R.depthTexture;if(Me.__boundDepthTexture!==$e){if($e!==null&&We.has($e)&&(R.width!==$e.image.width||R.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(R)}}let Ie=R.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);let Fe=We.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Fe[G])?K=Fe[G][ne]:K=Fe[G],$=!0):R.samples>0&&Ze.useMultisampledRTT(R)===!1?K=We.get(R).__webglMultisampledFramebuffer:Array.isArray(Fe)?K=Fe[ne]:K=Fe,Y.copy(R.viewport),q.copy(R.scissor),ue=R.scissorTest}else Y.copy(V).multiplyScalar(te).floor(),q.copy(j).multiplyScalar(te).floor(),ue=fe;if(ne!==0&&(K=I),we.bindFramebuffer(H.FRAMEBUFFER,K)&&we.drawBuffers(R,K),we.viewport(Y),we.scissor(q),we.setScissorTest(ue),$){let Me=We.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Me.__webglTexture,ne)}else if(be){let Me=G;for(let Ie=0;Ie<R.textures.length;Ie++){let Fe=We.get(R.textures[Ie]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ie,Fe.__webglTexture,ne,Me)}}else if(R!==null&&ne!==0){let Me=We.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Me.__webglTexture,ne)}Z=-1};function rd(R){let G=We.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=At.textureFormatReadable(R.format),G.__typeReadable=At.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,ne,K,$,be,Le,Me=0){if(!(R&&R.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=We.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ie=Ie[Le],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){we.bindFramebuffer(H.FRAMEBUFFER,Ie);try{let Fe=R.textures[Me],$e=Fe.format,ot=Fe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Me);let De=rd(Fe);if(De.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-K&&ne>=0&&ne<=R.height-$&&H.readPixels(G,ne,K,$,ge.convert($e),ge.convert(ot),be)}finally{let Fe=ie!==null?We.get(ie).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,G,ne,K,$,be,Le,Me=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=We.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ie=Ie[Le],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(G>=0&&G<=R.width-K&&ne>=0&&ne<=R.height-$){we.bindFramebuffer(H.FRAMEBUFFER,Ie);let Fe=R.textures[Me],$e=Fe.format,ot=Fe.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Me);let De=rd(Fe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.bufferData(H.PIXEL_PACK_BUFFER,be.byteLength,H.STREAM_READ),H.readPixels(G,ne,K,$,ge.convert($e),ge.convert(ot),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Yt=ie!==null?We.get(ie).__webglFramebuffer:null;we.bindFramebuffer(H.FRAMEBUFFER,Yt);let Lt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Pp(H,Lt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,be),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(lt),H.deleteSync(Lt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,ne=0){let K=Math.pow(2,-ne),$=Math.floor(R.image.width*K),be=Math.floor(R.image.height*K),Le=G!==null?G.x:0,Me=G!==null?G.y:0;Ze.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,Le,Me,$,be),we.unbindTexture()},this.copyTextureToTexture=function(R,G,ne=null,K=null,$=0,be=0){let Le,Me,Ie,Fe,$e,ot,De,lt,Yt,Lt=R.isCompressedTexture?R.mipmaps[be]:R.image;if(ne!==null)Le=ne.max.x-ne.min.x,Me=ne.max.y-ne.min.y,Ie=ne.isBox3?ne.max.z-ne.min.z:1,Fe=ne.min.x,$e=ne.min.y,ot=ne.isBox3?ne.min.z:0;else{let dt=Math.pow(2,-$);Le=Math.floor(Lt.width*dt),Me=Math.floor(Lt.height*dt),R.isDataArrayTexture?Ie=Lt.depth:R.isData3DTexture?Ie=Math.floor(Lt.depth*dt):Ie=1,Fe=0,$e=0,ot=0}K!==null?(De=K.x,lt=K.y,Yt=K.z):(De=0,lt=0,Yt=0);let Et=ge.convert(G.format),xn=ge.convert(G.type),Ue;G.isData3DTexture?(Ze.setTexture3D(G,0),Ue=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ze.setTexture2DArray(G,0),Ue=H.TEXTURE_2D_ARRAY):(Ze.setTexture2D(G,0),Ue=H.TEXTURE_2D),we.activeTexture(H.TEXTURE0),we.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),we.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),we.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let wn=we.getParameter(H.UNPACK_ROW_LENGTH),gt=we.getParameter(H.UNPACK_IMAGE_HEIGHT),Ts=we.getParameter(H.UNPACK_SKIP_PIXELS),_n=we.getParameter(H.UNPACK_SKIP_ROWS),Ro=we.getParameter(H.UNPACK_SKIP_IMAGES);we.pixelStorei(H.UNPACK_ROW_LENGTH,Lt.width),we.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Lt.height),we.pixelStorei(H.UNPACK_SKIP_PIXELS,Fe),we.pixelStorei(H.UNPACK_SKIP_ROWS,$e),we.pixelStorei(H.UNPACK_SKIP_IMAGES,ot);let is=R.isDataArrayTexture||R.isData3DTexture,As=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let dt=We.get(R),dn=We.get(G),ii=We.get(dt.__renderTarget),zt=We.get(dn.__renderTarget);we.bindFramebuffer(H.READ_FRAMEBUFFER,ii.__webglFramebuffer),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let cn=0;cn<Ie;cn++)is&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,We.get(R).__webglTexture,$,ot+cn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,We.get(G).__webglTexture,be,Yt+cn)),H.blitFramebuffer(Fe,$e,Fe+Le,$e+Me,De,lt,De+Le,lt+Me,H.DEPTH_BUFFER_BIT,H.NEAREST);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||We.has(R)){let dt=We.get(R),dn=We.get(G);we.bindFramebuffer(H.READ_FRAMEBUFFER,C),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,P);for(let ii=0;ii<Ie;ii++)is?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dt.__webglTexture,$,ot+ii):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dt.__webglTexture,$),As?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,dn.__webglTexture,be,Yt+ii):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,dn.__webglTexture,be),$!==0?H.blitFramebuffer(Fe,$e,Fe+Le,$e+Me,De,lt,De+Le,lt+Me,H.COLOR_BUFFER_BIT,H.NEAREST):As?H.copyTexSubImage3D(Ue,be,De,lt,Yt+ii,Fe,$e,Le,Me):H.copyTexSubImage2D(Ue,be,De,lt,Fe,$e,Le,Me);we.bindFramebuffer(H.READ_FRAMEBUFFER,null),we.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else As?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Ue,be,De,lt,Yt,Le,Me,Ie,Et,xn,Lt.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(Ue,be,De,lt,Yt,Le,Me,Ie,Et,Lt.data):H.texSubImage3D(Ue,be,De,lt,Yt,Le,Me,Ie,Et,xn,Lt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,be,De,lt,Le,Me,Et,xn,Lt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,be,De,lt,Lt.width,Lt.height,Et,Lt.data):H.texSubImage2D(H.TEXTURE_2D,be,De,lt,Le,Me,Et,xn,Lt);we.pixelStorei(H.UNPACK_ROW_LENGTH,wn),we.pixelStorei(H.UNPACK_IMAGE_HEIGHT,gt),we.pixelStorei(H.UNPACK_SKIP_PIXELS,Ts),we.pixelStorei(H.UNPACK_SKIP_ROWS,_n),we.pixelStorei(H.UNPACK_SKIP_IMAGES,Ro),be===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(Ue),we.unbindTexture()},this.initRenderTarget=function(R){We.get(R).__webglFramebuffer===void 0&&Ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ze.setTextureCube(R,0):R.isData3DTexture?Ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ze.setTexture2DArray(R,0):Ze.setTexture2D(R,0),we.unbindTexture()},this.resetState=function(){B=0,z=0,ie=null,we.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ut={VB_Pass:{t:.75,fwd:.409,up:.505},VB_Dig:{t:.767,fwd:.521,up:.325},VB_Set:{t:.767,fwd:.151,up:1.003},VB_SetB:{t:.767,fwd:.106,up:1.001},VB_Attack:{t:1.217,fwd:.209,right:.043,up:1.175},VB_Tip:{t:1.2,fwd:.23,right:.055,up:1.201},VB_FloatServe:{t:1.3,fwd:.226,right:.037,up:1.166,toss:.633},VB_JumpServe:{t:1.917,fwd:.209,right:.043,up:1.175,toss:.467}},Ki={from:-.373,to:.427,h:.9},j1={VB_Attack:[-2.267,-2.055,-1.808,-1.473,-1.114,-.842,-.625,-.429,-.303,-.189,-.097,-.049,-.007],VB_FloatServe:[0,-.009,-.017,-.022,-.026,-.029,-.031,-.029,-.019,.014,.115,.225,.336,.429,.472,.504,.536,.561,.569],VB_JumpServe:[0,0,0,.001,.005,.015,.052,.118,.203,.3,.456,.64,.78,.894,.996,1.061,1.121,1.168,1.193,1.215,1.234,1.249,1.259,1.263]};function Qs(n,e){let t=j1[n],i=Math.max(0,Math.min(t.length-1,e/.1)),s=Math.floor(i);return t[s]+((t[s+1]??t[s])-t[s])*(i-s)}var xm=ut.VB_Attack.t,ho=.17,bc=new F,wc=new F,co=new F,Eu=new F,Tc=new F,Ac=new F;function _m(n,e){let t=n.bones,i=.071*n.root.scale.x;t.ha[0].getWorldPosition(bc),t.ha[1].getWorldPosition(wc),co.subVectors(wc,bc);let s=co.length(),r=Math.max(0,Math.min(1,(.17-s)/.06));if(r<=0||s<1e-4)return;co.multiplyScalar(1/s),Eu.addVectors(bc,wc).multiplyScalar(.5);let a=(s+(i-s)*r)/2,o=[Eu.clone().addScaledVector(co,-a),Eu.clone().addScaledVector(co,a)];for(let l=0;l<2;l++){t.ua[l].getWorldPosition(Ac),t.la[l].getWorldPosition(Tc);let c=Tc.clone().sub(Ac).normalize().multiplyScalar(.2).add(new F(0,-1,0));e(t.ua[l],t.la[l],t.ha[l],n.Lu,n.Lf,o[l],c.normalize(),1)}}function ym(n){let e=n.bones,t=o=>o[0].getWorldPosition(bc.clone()).add(o[1].getWorldPosition(wc.clone())).multiplyScalar(.5),i=t(e.la),s=t(e.ha),r=s.clone().sub(i).normalize(),a=new F(0,1,0).addScaledVector(r,-r.y).normalize();return i.lerp(s,.65).addScaledVector(a,.14).toArray()}var ei=new F,mm=new F;function vm(n,e,t,i,s){let r=n.bones,a=new r.ft[0].quaternion.constructor,o=a.clone();(!n.cf||t)&&(n.cf=[null,null]);let l=Math.hypot(n.vx,n.vz);for(let c=0;c<2;c++){r.ft[c].getWorldPosition(ei);let h=n.cf[c];h||(h=n.cf[c]={x:ei.x,z:ei.z,u:1});let u=.09;if(h.u>=1){let f=Math.hypot(ei.x-h.x,ei.z-h.z),p=n.cf[1-c];(f>.34||f>.12&&(!p||p.u>=1||p.u>.6))&&(h.fx=h.x,h.fz=h.z,h.u=0,h.d=Math.max(.12,.2-l*.02),h.h=Math.min(.13,.03+f*.16))}let d=ei.y;if(h.u<1){h.u=Math.min(1,h.u+e/h.d);let f=h.u*h.u*(3-2*h.u);h.x=h.fx+(ei.x+n.vx*u-h.fx)*f,h.z=h.fz+(ei.z+n.vz*u-h.fz)*f,d+=Math.sin(Math.PI*h.u)*h.h}r.ft[c].getWorldQuaternion(a),mm.set(h.x,d,h.z),r.ca[c].getWorldPosition(Tc),r.th[c].getWorldPosition(Ac),s(n,c,mm,Tc.clone().sub(Ac).addScaledVector(i,.4).normalize(),1),r.ft[c].parent.getWorldQuaternion(o),r.ft[c].quaternion.copy(o.invert().multiply(a)),r.ft[c].updateMatrixWorld(!0)}}var Q1=[.09,.59],jr=new F,Qr=new F,Sc=new F,gm=new F,Ru=n=>(n%1+1)%1;function Mm(n,e,t,i){let{legIK:s,aimBone:r,fromFacing:a}=i,o=Math.hypot(n.vx,n.vz),l=n.run;l||(l=n.run={w:0,on:!1,ph:0,f:[null,null]});let c=!!t&&t.ok&&(n.y||0)<.02&&o>(l.on?.5:.85);if(c&&!l.on&&(l.ph=Ru(n.loco||0),l.f=[null,null]),l.on=c,l.w=Math.max(0,Math.min(1,l.w+(c?e*9:-e*(t&&t.ok?7:16)))),l.w<=0)return;let h=t&&t.cad||1.3,u=1/h;c&&(l.ph=Ru(l.ph+e*h));let d=n.bones,f=n.vx,p=n.vz,x=o>.05?f/o:0,g=o>.05?p/o:0;jr.copy(a(n,[1,0,0])),Qr.copy(a(n,[0,0,1]));let m=Math.abs(x*Qr.x+g*Qr.z),S=.42+.09*Math.min(4,o),w=Math.min(.56,S/Math.max(.3,o*u)),y=w/2,v=d.ft[0].quaternion.clone(),M=v.clone();for(let _=0;_<2;_++){let b=_?1:-1;d.ft[_].getWorldPosition(ei);let T=l.f[_];T||(T=l.f[_]={x:ei.x,z:ei.z,down:!0,tot:.2,rx:0,rz:0,y:0});let E=b*(n.hipW*(1.05+.5*m)),N=n.x+Qr.x*E+jr.x*.03,L=n.z+Qr.z*E+jr.z*.03,I=Ru(l.ph-(Q1[_]-y)),C=I<w,P=(1-I)*u,B=0,z=0;if(c){let Z=Math.hypot(T.x-N,T.z-L);if(T.down&&(!C&&Z>.1||Z>.62)&&(T.down=!1,T.rx=T.x-N,T.rz=T.z-L,T.tot=Math.max(.14,C?u*.45:P),T.left=T.tot),T.down)B=Math.max(0,Math.min(1,(I/w-.62)/.38))*.55*(C?1:0),z=B*.12;else{T.left-=e;let Q=Math.max(0,Math.min(1,1-T.left/T.tot)),Y=Q*Q,q=Y*Q,ue=Math.min(.3,o*w*u/2),W=-.25*T.tot,se=-.38*T.tot,X=2*q-3*Y+1,ee=q-2*Y+Q,te=3*Y-2*q,D=q-Y,O=.15*m*Math.sin(Math.PI*Q)*(b>0?1:-.6);T.x=N+T.rx*X+f*W*ee+x*ue*te+f*se*D+jr.x*O,T.z=L+T.rz*X+p*W*ee+g*ue*te+p*se*D+jr.z*O,z=Math.sin(Math.PI*Math.pow(Q,.85))*(.07+.075*Math.min(4.2,o))*(1-.45*m),B=.9*(1-Q)*(1-Q)-.18*Q,Q>=1&&(T.down=!0)}T.y=z,T.heel=B,n.pf[_]=new F(T.x,n.footY,T.z),n.stp[_]=null}else z=T.y=Math.max(0,(T.y||0)-e*1.2),B=T.heel=(T.heel||0)*Math.max(0,1-e*10);gm.set(T.x,n.footY+z,T.z).lerp(ei,1-l.w),d.ft[_].getWorldQuaternion(v),Sc.copy(jr).addScaledVector(Qr,b*.12),Sc.x+=x*.25,Sc.z+=g*.25,s(n,_,gm,Sc.normalize(),1),d.ft[_].parent.getWorldQuaternion(M),d.ft[_].quaternion.copy(M.invert().multiply(v)),d.ft[_].updateMatrixWorld(!0);let ie=n.footD[_];r(d.ft[_],d.ball[_],a(n,[ie[0],ie[1]-B,ie[2]+b*.08]),l.w)}}function bm(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Sm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Sm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Sm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new wt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Cu(n,e){if(e===iu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Kr||e===io){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Kr)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function Ec(n){let e=new Map,t=new Map,i=n.clone();return wm(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function wm(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)wm(n.children[i],e.children[i],t)}var Rc=class extends yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Cc(t,st.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cc(t,st.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ju(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=qi.extractUrlBase(e);a=qi.resolveURL(c,this.path)}else a=qi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new zr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Cm){try{a[st.KHR_BINARY_GLTF]=new $u(e)}catch(u){s&&s(u);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new rf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:a[u]=new Du;break;case st.KHR_DRACO_MESH_COMPRESSION:a[u]=new ju(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[u]=new Qu;break;case st.KHR_MESH_QUANTIZATION:a[u]=new ef;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function eM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Vt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Nu=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],En);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ds(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Xs(h),c.distance=u;break;case"spot":c=new Ws(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Du=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return nn}extendParams(e,t,i){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],En),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Uu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Fu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new je(r,r)}return Promise.all(s)}},Ou=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Bu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},ku=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],En)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Ft)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],En),Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],En),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Ft)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let i=Vt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Yu=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ku=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Zu=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Cc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Ju=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==ti.TRIANGLES&&c.mode!==ti.TRIANGLE_STRIP&&c.mode!==ti.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Xe,g=new F,m=new xt,S=new F(1,1,1),w=new ci(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&S.fromBufferAttribute(l.SCALE,v),w.setMatrixAt(v,x.compose(g,m,S));let y=null;for(let v in l)if(v==="_COLOR_0"){let M=l[v];w.instanceColor=new Pn(M.array,M.itemSize,M.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(y===null){let _=w.geometry;y=new Ot,y.name=_.name;for(let b in _.attributes)y.setAttribute(b,_.attributes[b]);for(let b in _.morphAttributes)y.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let b of _.groups)y.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),w.geometry=y}let M=l[v];y.setAttribute(v,new Pn(M.array,M.itemSize,M.normalized))}Nt.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Cm="glTF",uo=12,Tm={JSON:1313821514,BIN:5130562},$u=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,uo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-uo,r=new DataView(e,uo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Tm.JSON){let c=new Uint8Array(e,uo+a,o);this.content=i.decode(c)}else if(l===Tm.BIN){let c=uo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ju=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=nf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=nf[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=ea[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},o,c,En,d)})})}},Qu=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ef=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},Ic=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,S=1-g,w=m-d+u;for(let y=0;y!==o;y++){let v=a[x+y+o],M=a[x+y+l]*h,_=a[p+y+o],b=a[p+y]*h;r[y]=S*v+w*M+g*_+m*b}return r}},tM=new xt,tf=class extends Ic{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return tM.fromArray(r).normalize().toArray(r),r}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Am={9728:Xt,9729:en,9984:Il,9985:qr,9986:Js,9987:jn},Em={33071:Kn,33648:Rr,10497:Hn},Iu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nM={CUBICSPLINE:void 0,LINEAR:Us,STEP:Ds},Pu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Rt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vi})),n.DefaultMaterial}function er(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function wi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sM(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function rM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function aM(n){let e,t=n.extensions&&n.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lu(t.attributes):e=n.indices+":"+Lu(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Lu(n.targets[i]);return e}function Lu(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function sf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function oM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lM=new Xe,rf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Xa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ka(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return er(r,o,s),wi(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(qi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Iu[s.type],o=ea[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new wt(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Iu[s.type],c=ea[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,w=t.cache.get(S);w||(x=new c(o,m*f,s.count*f/h),w=new Dr(x,f/h),t.cache.add(S,w)),g=new Ur(w,l,d%f/h,p)}else o===null?x=new c(s.count*l):x=new c(o,d,s.count*l),g=new wt(x,l,p);if(s.sparse!==void 0){let m=Iu.SCALAR,S=ea[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,v=new S(a[1],w,s.sparse.count*m),M=new c(a[2],y,s.sparse.count*l);o!==null&&(g=new wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,b=v.length;_<b;_++){let T=v[_];if(g.setX(T,M[_*l]),l>=2&&g.setY(T,M[_*l+1]),l>=3&&g.setZ(T,M[_*l+2]),l>=4&&g.setW(T,M[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Am[d.magFilter]||en,h.minFilter=Am[d.minFilter]||jn,h.wrapS=Em[d.wrapS]||Hn,h.wrapT=Em[d.wrapT]||Hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Xt&&h.minFilter!==en,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new tn(g);m.needsUpdate=!0,f(m)}),t.load(qi.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),wi(d,a),d.userData.mimeType=a.mimeType||oM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new kr,Rn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Br,Rn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Rt}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let u=s[st.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],En),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ft)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);let h=r.alphaMode||Pu.OPAQUE;if(h===Pu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Pu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==nn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new je(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==nn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==nn){let u=r.emissiveFactor;o.emissive=new Ce().setRGB(u[0],u[1],u[2],En)}return r.emissiveTexture!==void 0&&a!==nn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),wi(u,r),t.associations.set(u,{materials:e}),r.extensions&&er(s,u,r),u})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Rm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=aM(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Rm(new Ot,c,t),c.mode===ti.TRIANGLE_STRIP?d=d.then(f=>Cu(f,io)):c.mode===ti.TRIANGLE_FAN&&(d=d.then(f=>Cu(f,Kr))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?iM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,S=c[f];if(g.mode===ti.TRIANGLES||g.mode===ti.TRIANGLE_STRIP||g.mode===ti.TRIANGLE_FAN||g.mode===void 0){let w=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");w&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=w&&y?new ki(x,S):new ct(x,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ti.LINES)m=new Da(x,S);else if(g.mode===ti.LINE_STRIP)m=new ks(x,S);else if(g.mode===ti.LINE_LOOP)m=new Ua(x,S);else if(g.mode===ti.POINTS)m=new Fa(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&rM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),wi(m,r),g.extensions&&er(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&er(s,u[0],r),u[0];let d=new An;r.extensions&&er(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Qt(gc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Xi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),wi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Xe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Na(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],x=f.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,S=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",S)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let w=0,y=d.length;w<y;w++){let v=d[w],M=f[w],_=p[w],b=x[w],T=g[w];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let E=i._createAnimationTracks(v,M,_,b,T);if(E)for(let N=0;N<E.length;N++)m.push(E[N])}let S=new Vs(r,void 0,m);return wi(S,s),S})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,lM)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new F().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Fr:c.length>1?h=new An:c.length===1?h=c[0]:h=new Nt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),wi(h,r),r.extensions&&er(i,h,r),r.matrix!==void 0){let u=new Xe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new An;i.name&&(r.name=s.createUniqueName(i.name)),wi(r,i),i.extensions&&er(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Ec(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Rn||d instanceof tn)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ms[r.path]===ms.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(ms[r.path]){case ms.weights:h=Gi;break;case ms.rotation:h=Hi;break;case ms.translation:case ms.scale:h=fs;break;default:i.itemSize===1?h=Gi:h=fs;break}let u=s.interpolation!==void 0?nM[s.interpolation]:Us,d=this._getArrayFromAccessor(i);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+ms[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=sf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Hi?tf:Ic;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cM(n,e,t){let i=e.attributes,s=new Wn;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){let h=sf(ea[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,l=new F;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=sf(ea[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new In;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function Rm(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=nf[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return it.workingColorSpace!==En&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),wi(n,e),cM(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?sM(n,e.targets,t):n})}var Pc=class extends Bi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ln;e.deleteAttribute("uv");let t=new Rt({side:mn}),i=new Rt,s=new Xs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ct(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ci(e,i,6),o=new Nt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ct(e,ta(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ct(e,ta(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ct(e,ta(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ct(e,ta(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ct(e,ta(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ct(e,ta(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ta(n){return new Ga({color:0,emissive:16777215,emissiveIntensity:n})}var hM=4.5;function gs(n,e){if(e<=n[0][0])return[n[0][1],n[0][2]];for(let i=0;i<n.length-1;i++){let s=n[i],r=n[i+1];if(e<=r[0]){let a=(e-s[0])/(r[0]-s[0]||1);return[s[1]+(r[1]-s[1])*a,s[2]+(r[2]-s[2])*a]}}let t=n[n.length-1];return[t[1],t[2]]}function tr(n,e,t,i,s,r){let a=gs(n,e);for(;n.length&&n[n.length-1][0]>e;)n.pop();(!n.length||n[n.length-1][0]<e)&&n.push([e,a[0],a[1]]);let o=i-a[0],l=s-a[1],c=Math.hypot(o,l),h=Math.max(t,e+.05);r||(h=Math.max(h,e+c/hM));let u=h-e;if(c>1.1&&u>.45){let d=Math.min(.32,u*.28),f=d/2/(u-d);n.push([e+d,a[0]+o*f,a[1]+l*f],[h-d,i-o*f,s-l*f])}return n.push([h,i,s]),h}var uM=new xt,af=new xt;function Im(n,e,t){if(!n.soft){let i=n.bones,s=(r,a)=>r.filter(Boolean).map(o=>({o,max:a,out:o.quaternion.clone(),aim:o.quaternion.clone(),off:new xt,t:9}));n.soft=[...s([i.pelvis,...i.spine,i.neck,i.head,...i.clav],14),...s([...i.ua,...i.la,...i.ha],24),...s([...i.th,...i.ca,...i.ft],26)],t=!0}for(let i of n.soft){let s=i.o.quaternion;if(t?i.t=9:i.aim.angleTo(s)>i.max*e+.03&&(i.off.copy(s).invert().premultiply(i.out),i.t=0),i.aim.copy(s),i.t<.45){i.t+=e;let r=i.t/.055,a=(1+r)*Math.exp(-r);af.copy(uM).slerp(i.off,a),s.premultiply(af)}i.out.copy(s)}}var fM={srvJump:7,srvFloat:.15,att:7.5,tip:.6,set:-.9,rec:1.6,dig:2.2,blk:3,roll:2.4},dM=new F(0,1,0);function Pm(n,e,t,i){let s=fM[e]||0;if(!s||!(t[0]||t[2]))return;let r=new F().crossVectors(dM,new F(t[0],0,t[2])).normalize();n.quaternion.premultiply(af.setFromAxisAngle(r,s*Math.PI*2*i))}function of(n,e,t,i,s){let r=Math.hypot(i[0],i[2]),a=s?.12:Math.min(.5,7/(r+1e-6)),o=t[0],l=t[2],c=i[0]*a,h=i[2]*a,u=(f,p,x)=>Math.max(p,Math.min(x,f)),d=s?.12:.35+Math.min(.9,r*.045);for(let[f,p]of[[.62,d],[.42,d*.38],[.3,d*.12],[1.6,0]]){let x=u(o+c*f,-4.2,22.2),g=u(l+h*f,-2,11.9);n.push([e,e+f,[o,.11,l],[x,.11,g],p,"","roll"]),e+=f,o=x,l=g,c*=.62,h*=.62}}var Ti=.85,Lm=.42,Nm=.54,Dm=new F(0,1,0),lf=new F(1,1,1),Um={small:{x:[-10.6,28.6],z:[-12.3,21.3],roof:10.4,wall:"#69737f",low:"#8a6a48",beam:"#8d6b45",deck:"#565d66",fans:.68,screen:[3.9,1.95,9,7.2,-12]},mid:{x:[-17.6,35.6],z:[-18.2,27.2],roof:15.4,wall:"#232b39",low:"#1a212d",beam:"#2a323e",deck:"#141922",fans:.64,screen:[7.2,3.6,9,10.2,-17.9]},big:{x:[-26,44],z:[-27,36],roof:23,wall:"#12161f",low:"#12161f",beam:"#252c38",deck:"#0b0e14",fans:.58,screen:null}},pM=(n,e,t,i,s,r)=>new Ln(n,e,t).translate(i,s,r);function cf(n,e,t,i){let s=document.createElement("canvas");s.width=n,s.height=e;let r=new zs(s);return r.colorSpace=Ft,r.anisotropy=8,i&&(r.wrapS=r.wrapT=Hn),t(s.getContext("2d"),n,e,r),r}var hf=(n,e,t,i,s=900)=>{do n.font=`${s} ${i}px system-ui,Arial`;while(n.measureText(e).width>t&&(i-=2)>14)},Lc=[["#0b3d91","#ffffff"],["#b91c1c","#ffffff"],["#065f46","#d1fae5"],["#f2c200","#111827"],["#4c1d95","#f5d0fe"],["#0f172a","#7dd3fc"],["#e7e5e4","#1f2937"],["#9a3412","#ffedd5"]];function mM(n){let e=(n||[]).filter(Boolean).slice(0,6),t=[];for(let i=0;i<8;i++)if(i%4===0)t.push(["#05070d","GOLDEN SET","#f5c518"]);else{let s=i-1-Math.floor(i/4),r=e.length?e[s%e.length]:"";t.push([...Lc[s%Lc.length].slice(0,1),r.toUpperCase(),Lc[s%Lc.length][1]])}return t}function Fm(n,e){let t=Um[n.kind]||Um.mid,i=new An,s=[],r=[],a=new Map,o=[],l=[],c=X=>(l.push(X),X),h=(X,ee)=>c(new Rt(Object.assign({color:new Ce(X),roughness:.9},ee))),u=(X,...ee)=>(a.has(X)||a.set(X,[]),a.get(X).push(pM(...ee))),d=new Ce(n.color||"#1e6fd9"),f={step:h("#262d3a",{roughness:.95}),edge:h("#3a4252"),wall:h(t.wall),low:h(t.low,{roughness:.7}),beam:h(t.beam,{roughness:.6}),deck:h(t.deck),rail:h("#8b95a5",{transparent:!0,opacity:.18,roughness:.1}),lamp:c(new nn({color:16774876})),dark:h("#0b0f17"),stripe:h("#"+d.getHexString(),{roughness:.75}),frame:h("#0a0d14")};f.lamp.color.multiplyScalar(1.4);let p=(X,ee,te,D,O,V,j,fe,de,Re,Ge)=>{let Ke=new xt().setFromAxisAngle(Dm,Re);for(let Ne=0;Ne<fe;Ne++){let ke=de+.25+Lm*Ne,Te=X+O*Ti*Ne,rt=ee+V*Ti*Ne,It=Ge?Lm+.25:ke;u(f.step,Math.abs(te)*j+Math.abs(O)*Ti,It,Math.abs(D)*j+Math.abs(V)*Ti,Te,ke-It/2,rt),u(f.edge,Math.abs(te)*j+Math.abs(O)*.06,.04,Math.abs(D)*j+Math.abs(V)*.06,Te-O*Ti*.47,ke+.01,rt-V*Ti*.47);let Pt=Math.floor(j/Nm);for(let H=0;H<Pt;H++){if(H%15===7)continue;let Tt=(H-(Pt-1)/2)*Nm,yt=Te+te*Tt,At=rt+D*Tt;r.push([yt,ke,At,Ke,(Math.floor(H/15)+Ne)%5]),s.push([yt,ke,At,Ge?.72:1-.018*Ne,-O,-V])}}u(f.rail,Math.abs(te)*j+.03,.9,Math.abs(D)*j+.03,X-O*Ti*.55,de+.7,ee-V*Ti*.55)},x=n.kind==="small"?8:n.kind==="big"?13:14,g=n.kind==="small"?36:47;p(9,-4.75,1,0,0,-1,g,x,0,0,0),p(9,13.75,1,0,0,1,g,x,0,Math.PI,0),n.kind!=="small"&&(p(-6,4.5,0,1,-1,0,17,10,0,Math.PI/2,0),p(24,4.5,0,1,1,0,17,10,0,-Math.PI/2,0));let m=c(cf(2048,128,X=>{mM(n.ads).forEach(([ee,te,D],O)=>{X.fillStyle=ee,X.fillRect(O*256,0,256,128),X.fillStyle=D,X.textAlign="center",X.textBaseline="middle",hf(X,te,226,44),X.fillText(te,O*256+128,67)})},!0)),S=(X,ee,te,D,O,V,j,fe)=>{let de=c(new nn({map:c(m.clone())}));de.map.needsUpdate=!0,de.map.repeat.set(j,1),de.color.setScalar(fe);let Re=new ct(c(new Nn(X,ee)),de);Re.position.set(te,D,O),Re.rotation.y=V,i.add(Re),o.push(Re)};for(let[X,ee,te,D,O]of[[24,9,-3.24,0,3],[24,9,12.24,Math.PI,3],[12,-4.54,4.5,Math.PI/2,1.5],[12,22.54,4.5,-Math.PI/2,1.5]]){S(X,.87,ee,.48,te,D,O,1.1);let V=Math.sin(D),j=Math.cos(D);u(f.frame,Math.abs(j)*(X+.2)+Math.abs(V)*.12,.95,Math.abs(V)*(X+.2)+Math.abs(j)*.12,ee-V*.07,.47,te-j*.07)}let[w,y]=t.x,[v,M]=t.z,_=(w+y)/2,b=(v+M)/2,T=y-w,E=M-v,N=t.roof,L=n.kind==="small"?3.2:4;for(let[X,ee,te,D]of[[T,.3,_,v-.15],[T,.3,_,M+.15],[.3,E,w-.15,b],[.3,E,y+.15,b]])u(f.low,X,L,ee,te,L/2,D),u(f.wall,X,N-L,ee,te,(N+L)/2,D),u(f.stripe,X+(ee>1?.04:0),.35,ee+(ee>1?0:.04),te,N-1.5,D);if(u(f.deck,T,.3,E,_,N+.15,b),n.kind==="small"){for(let ee=w+2.4;ee<y;ee+=4.9)u(f.beam,.34,.9,E,ee,N-.45,b);let X=c(new nn({color:1846085}));for(let ee=w+3;ee<y-2;ee+=4.9)for(let te of[v+.04,M-.04])u(X,3.5,1.5,.06,ee+1.85,N-2.75,te),u(f.frame,.07,1.5,.1,ee+1.85,N-2.75,te);for(let ee of[w+.03,y-.03])u(f.frame,.08,2.3,2,ee,1.15,-2.2),u(f.frame,.08,2.3,2,ee,1.15,11.2);for(let ee=-1;ee<=19;ee+=5)for(let te of[.5,8.5])u(f.lamp,1.5,.1,.5,ee,N-1.05,te)}else{for(let X=w+3;X<y;X+=4.2)u(f.beam,.25,.25,E,X,N-.8,b),u(f.beam,.12,.12,E,X,N-1.6,b);for(let X of[-3,4.5,12])u(f.beam,T,.14,.14,_,N-1.6,X);for(let X=-1;X<=19;X+=4)for(let ee of[-3,12])u(f.lamp,1.2,.16,.7,X,N-1.75,ee)}if(n.kind==="big"){let X=x*Ti+1.6,ee=10*Ti+1.6,te=7.3;for(let[D,O]of[[-1,-4.75-X],[1,13.75+X]])p(9,O,1,0,0,D,58,9,te,D<0?0:Math.PI,1),u(f.dark,58,1.1,.3,9,te-.3,O-D*.62),S(58,.8,9,te-.3,O-D*.79,D<0?0:Math.PI,7,.75),u(f.dark,58,7,.3,9,3.4,O+D*1.4);for(let[D,O]of[[-1,-6-ee],[1,24+ee]])p(O,4.5,0,1,D,0,40,9,te,D<0?Math.PI/2:-Math.PI/2,1),u(f.dark,.3,1.1,40,O-D*.62,te-.3,4.5),S(40,.8,O-D*.79,te-.3,4.5,D<0?Math.PI/2:-Math.PI/2,5,.75),u(f.dark,.3,7,40,O+D*1.4,3.4,4.5);u(f.frame,5.4,3,5.4,9,15.4,4.5),u(f.beam,.2,5,.2,9,19,4.5);for(let[D,O,V]of[[0,2.72,0],[0,-2.72,Math.PI],[2.72,0,Math.PI/2],[-2.72,0,-Math.PI/2]]){let j=new ct(c(new Nn(5.2,2.6)),e);j.position.set(9+D,15.4,4.5+O),j.rotation.y=V,i.add(j)}}else{let[X,ee,te,D,O]=t.screen;for(let[V,j,fe,de]of n.kind==="mid"?[[te,D,O,0]]:[[te,D,O,0],[y-.2,6.2,4.5,-Math.PI/2]]){let Re=new ct(c(new Nn(X,ee)),e);Re.position.set(V,j,fe),Re.rotation.y=de,i.add(Re);let Ge=Math.abs(Math.sin(de))>.5;u(f.frame,Ge?.2:X+.4,ee+.4,Ge?X+.4:.2,V+(Ge?.12:0),j,fe-(Ge?0:.12))}}let I=c(cf(256,512,(X,ee,te,D)=>{let O=V=>{X.fillStyle="#"+d.getHexString(),X.fillRect(0,0,ee,te),X.fillStyle=n.color2||"#ffffff",X.fillRect(0,te-74,ee,16),X.fillRect(0,te-48,ee,8),V&&V.naturalWidth&&X.drawImage(V,34,110,188,188*V.naturalHeight/V.naturalWidth),X.fillStyle=n.color2||"#ffffff",X.textAlign="center",hf(X,n.short||"",210,62),X.fillText(n.short||"",ee/2,80),D.needsUpdate=!0};if(O(),n.crest){let V=new Image;V.onload=()=>O(V),V.src=n.crest}})),C=c(new Rt({map:I,roughness:.9,side:Zt})),P=c(new Nn(n.kind==="small"?1.5:2.2,n.kind==="small"?3:4.4)),B=n.kind==="small"?5.4:n.kind==="mid"?9.6:17.6,z=[];for(let X of n.kind==="small"?[2,16]:[-9,-4.5,0,18,22.5,27])z.push([X,v+.1,0],[X,M-.1,Math.PI]);for(let X of n.kind==="small"?[2,7]:[-3,1,8,12])z.push([w+.1,X,Math.PI/2],...n.kind==="small"?[]:[[y-.1,X,-Math.PI/2]]);let ie=new ci(P,C,z.length),Z=new Xe;z.forEach(([X,ee,te],D)=>ie.setMatrixAt(D,Z.compose(new F(X,B,ee),new xt().setFromAxisAngle(Dm,te),lf))),i.add(ie),l.push(ie);let Q=(X,ee)=>{if(!X)return;let te=c(cf(1024,160,(O,V,j)=>{O.fillStyle="#ffffff",O.textAlign="center",O.textBaseline="middle",hf(O,X,V-30,120),O.fillText(X,V/2,j/2+6)})),D=new ct(c(new Nn(6.4,1)),c(new Rt({map:te,transparent:!0,roughness:.7,opacity:.85,polygonOffset:!0,polygonOffsetFactor:-2})));D.rotation.x=-Math.PI/2,D.position.set(ee,.009,10.55),D.receiveShadow=!0,i.add(D)};Q((n.sponsor||"").toUpperCase(),4.5),Q("GOLDEN SET",13.5);for(let[X,ee]of a){let te=new ct(c(bm(ee)),X);te.receiveShadow=X!==f.rail,i.add(te),ee.forEach(D=>D.dispose())}let Y=[2042167,2568772,2042167].map(X=>new Ce(X)),q=[Y[0],d.clone().lerp(Y[0],.35),Y[1],d.clone().lerp(Y[0],.6),Y[2]],ue=c(new Rt({roughness:.6})),W=new ci(c(new Ln(.46,.08,.4)),ue,r.length),se=new ci(c(new Ln(.46,.3,.05)),ue,r.length);return r.forEach(([X,ee,te,D,O],V)=>{W.setMatrixAt(V,Z.compose(new F(X,ee+.42,te),D,lf));let j=new F(0,.19,-.2).applyQuaternion(D);se.setMatrixAt(V,Z.compose(new F(X+j.x,ee+.42+j.y,te+j.z),D,lf)),W.setColorAt(V,q[O]),se.setColorAt(V,q[O])}),W.receiveShadow=se.receiveShadow=!0,i.add(W,se),l.push(W,se),{root:i,seats:s,scroll:o,fans:t.fans,kind:n.kind,lamps:f.lamp,dispose(){i.removeFromParent(),l.forEach(X=>X.dispose&&X.dispose())}}}var Om=(n,e,t)=>Math.max(e,Math.min(t,n)),gM=n=>n*n*(3-2*n);function Bm(n){let e=null,t=null,i=null;if(n.traverse(f=>{f.isMesh&&f.name==="body"&&(i=f),!(!f.isMesh||!/short/.test(f.name))&&(/_ext/.test(f.name)?t=f:e=f)}),!e||!t||t.geometry.userData.fit)return;t.geometry.userData.fit=!0;let s=e.geometry.attributes.position,r=t.geometry.attributes.position.clone(),a=9,o=9,l=-9;for(let f=0;f<s.count;f++)a=Math.min(a,s.getY(f));for(let f=0;f<r.count;f++)o=Math.min(o,r.getY(f)),l=Math.max(l,r.getY(f));for(let f of[-1,1]){let p=(b,T)=>{let E=9,N=-9,L=9,I=-9;for(let C=0;C<r.count;C++){let P=r.getX(C)*f,B=r.getY(C),z=r.getZ(C);P<=0||B<b||B>T||(E=Math.min(E,P),N=Math.max(N,P),L=Math.min(L,z),I=Math.max(I,z))}return[(E+N)/2*f,(L+I)/2]},x=p(o-1,o+.035),g=p(l-.035,l+1),m=b=>{let T=Om((b-o)/(l-o),0,1);return[x[0]+(g[0]-x[0])*T,x[1]+(g[1]-x[1])*T]},S=(b,T)=>{let E=(b.geometry.userData.full||b.geometry.index).array,N=[];for(let L=0;L<E.length;L+=3){let I=[E[L],E[L+1],E[L+2]].map(C=>[T.getX(C),T.getY(C),T.getZ(C)]);Math.max(...I.map(C=>C[0]*f))<-.01||N.push([I,Math.min(I[0][1],I[1][1],I[2][1]),Math.max(I[0][1],I[1][1],I[2][1])])}return(L,I)=>{let[C,P]=m(I),B=Math.cos(L),z=Math.sin(L),ie=0;for(let[Z,Q,Y]of N){if(I<Q||I>Y)continue;let q=[];for(let O=0;O<3;O++){let V=Z[O],j=Z[(O+1)%3],fe=j[1]-V[1];if((V[1]-I)*(j[1]-I)>0||Math.abs(fe)<1e-7)continue;let de=(I-V[1])/fe;q.push([V[0]+(j[0]-V[0])*de-C,V[2]+(j[2]-V[2])*de-P])}if(q.length<2)continue;let[ue,W]=[q[0],q[1]],se=W[0]-ue[0],X=W[1]-ue[1],ee=B*X-z*se;if(Math.abs(ee)<1e-9)continue;let te=(ue[0]*X-ue[1]*se)/ee,D=(ue[0]*z-ue[1]*B)/ee;D>-.02&&D<1.02&&te>ie&&(ie=te)}return ie}},w=t.geometry.attributes.position,y=S(e,s),v=S(t,w),M=i?S(i,i.geometry.attributes.position):()=>0,_=a+.028;for(let b=0;b<r.count;b++){let T=w.getX(b),E=w.getY(b),N=w.getZ(b);if(T*f<=0)continue;let[L,I]=m(E),C=Math.atan2(N-I,T-L),P=Math.hypot(T-L,N-I),B=y(C,Math.max(E,a+.012));if(!B)continue;let z=Math.max(v(C,E),P),ie=gM(Om((_-E)/Math.max(.05,(_-o)*.72),0,1)),Z=M(C,E),Q=Math.max(B-.003,Z&&Z<B+.012?Z+.002:0),Y=Q+(z-Q)*ie,q=Math.max(.02,P-(z-Y));r.setX(b,L+(T-L)/(P||1)*q),r.setZ(b,I+(N-I)/(P||1)*q)}}t.geometry.setAttribute("position",r);let c=t.geometry,h=c.index;c.setIndex(c.userData.full||h),c.computeVertexNormals(),c.setIndex(h);let u=c.attributes.normal,d=new Map;for(let f=0;f<r.count;f++){let p=t.geometry.attributes.position,x=[p.getX(f),p.getY(f),p.getZ(f)].map(m=>Math.round(m*5e3)).join(),g=d.get(x)||d.set(x,[0,0,0,[]]).get(x);g[0]+=u.getX(f),g[1]+=u.getY(f),g[2]+=u.getZ(f),g[3].push(f)}for(let[f,p,x,g]of d.values()){let m=Math.hypot(f,p,x)||1;for(let S of g)u.setXYZ(S,f/m,p/m,x/m)}u.needsUpdate=!0}function km(n){n.traverse(e=>{if(!e.isMesh||!/t_shirt/.test(e.name)||e.geometry.userData.seams)return;let t=e.geometry,i=t.attributes.position,s=(t.userData.full||t.index).array;t.userData.seams=!0;let r=Array.from({length:i.count},(f,p)=>p),a=f=>{for(;r[f]!==f;)r[f]=r[r[f]],f=r[f];return f},o=f=>[i.getX(f),i.getY(f),i.getZ(f)],l=new Map;for(let f=0;f<s.length;f+=3){let[p,x,g]=[s[f],s[f+1],s[f+2]],[m,S,w]=[o(p),o(x),o(g)],y=S.map((b,T)=>b-m[T]),v=w.map((b,T)=>b-m[T]),M=[y[1]*v[2]-y[2]*v[1],y[2]*v[0]-y[0]*v[2],y[0]*v[1]-y[1]*v[0]],_=Math.hypot(...M)||1;r[a(p)]=a(x),r[a(x)]=a(g);for(let[b,T]of[[p,x],[x,g],[g,p]]){let E=Math.min(b,T)*65536+Math.max(b,T);l.set(E,[...l.get(E)||[],M.map(N=>N/_)])}}let c=new Set;for(let[f,p]of l)(p.length===1||p.length===2&&p[0][0]*p[1][0]+p[0][1]*p[1][1]+p[0][2]*p[1][2]<.5)&&c.add(Math.floor(f/65536)).add(f%65536);let h=[...c],u=new Map(h.map(f=>[f,a(f)])),d=new Map(h.map(f=>[f,o(f)]));for(let f of h){let p=d.get(f),x=.012,g=-1;for(let w of h){if(u.get(w)>=u.get(f))continue;let y=d.get(w),v=Math.hypot(y[0]-p[0],y[1]-p[1],y[2]-p[2]);v<x&&(x=v,g=w)}if(g<0)continue;let m=d.get(g),S=x>1e-5?1+.002/x:1;i.setXYZ(f,p[0]+(m[0]-p[0])*S,p[1]+(m[1]-p[1])*S,p[2]+(m[2]-p[2])*S);for(let w of["skinIndex","skinWeight"]){let y=t.attributes[w];for(let v=0;v<y.itemSize;v++)y.array[f*y.itemSize+v]=y.array[g*y.itemSize+v]}}})}var Gm=`
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`;function Hm(n,e,t,i,s,r){return n.userData.u=t,n.customProgramCacheKey=()=>e,n.onBeforeCompile=a=>{Object.assign(a.uniforms,t),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBind=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBind;`+Gm+i).replace("#include <color_fragment>",`#include <color_fragment>
`+s),r&&(a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+r))},n}var uf=new Map;function Wm(n,e){if(uf.has(e))return uf.get(e);let t=x=>n.getObjectByName(x).geometry.attributes.position,i=(x,g)=>{let m=[9,9,9],S=[-9,-9,-9];for(let w=0;w<x.count;w++){let y=[x.getX(w),x.getY(w),x.getZ(w)];if(!(g&&!g(y)))for(let v=0;v<3;v++)m[v]=Math.min(m[v],y[v]),S[v]=Math.max(S[v],y[v])}return[m,S]},[s,r]=i(t("eyes"),x=>x[0]>0),[a,o]=i(t("teeth")),l=t("body"),c=i(l)[1][1],h=[(s[0]+r[0])/2,(s[1]+r[1])/2,r[2]],u=(a[1]+o[1])/2-.004,d=i(l,x=>Math.abs(x[1]-u)<.012&&Math.abs(x[0])<.012)[1][2],f=i(l,x=>x[1]>c-.12)[0][2],p={top:c,eye:h,my:u,mz:d,mid:(f+h[2])/2-.004};return uf.set(e,p),p}var xM=`
uniform vec3 uSkin,uHairC,uEye;uniform vec4 uHead;uniform vec2 uMouth;uniform float uBeard,uScalp,uSeed,uLine,uRoot;
float hairLine(vec3 p){float zr=p.z-uHead.y;float d=mix(uLine,.150,smoothstep(.052,.012,zr));d=mix(d,.196,smoothstep(-.012,-.05,zr));
 float ear=smoothstep(.066,.074,abs(p.x))*smoothstep(-.035,-.022,zr)*(1.-smoothstep(.016,.03,zr));return mix(d,.104,ear);}`,_M=`{
 vec3 p=vBind;float ax=abs(p.x);float up=p.y-uEye.y;float fr=smoothstep(-.03,.03,p.z-uHead.y);
 float lum=dot(uSkin,vec3(.3,.6,.1));float pale=smoothstep(.12,.55,lum);
 vec3 c=uSkin*(.955+.09*vn(p*34.+uSeed))*(.975+.05*vn(p*300.));
 c=mix(c,c*vec3(1.1,.86,.82),.35*vn(p*7.+uSeed*3.)*pale);
 float cheek=exp(-(pow((ax-.05)/.021,2.)+pow((up+.045)/.024,2.)))*fr;
 float nose=exp(-(pow(ax/.017,2.)+pow((up+.05)/.017,2.)))*smoothstep(uMouth.y-.012,uMouth.y+.008,p.z);
 float ear=smoothstep(.071,.082,ax)*(1.-smoothstep(.028,.05,abs(up+.012)));
 float kn=smoothstep(.5,.9,vn(p*vec3(60.,18.,60.)))*0.;
 c=mix(c,c*vec3(1.1,.74,.70),clamp(cheek*.45+nose*.5+ear*.5+kn,0.,1.)*(.35+.65*pale));
 float orb=exp(-(pow((ax-uEye.x)/.021,2.)+pow((up+.001)/.0135,2.)))*fr;c*=mix(vec3(1.),vec3(.80,.71,.70),orb*.75);
 float under=exp(-(pow((ax-uEye.x)/.017,2.)+pow((up+.021)/.006,2.)))*fr;c*=1.-.10*under;
 // usta
 float my=p.y-uMouth.x;float bow=.0022*cos(ax*150.);float lh=my>0.?.0072+bow:.0088;float lx=ax/.0265;
 float lip=(1.-smoothstep(.72,1.05,lx*lx+pow(my/lh,2.)))*smoothstep(uMouth.y-.034,uMouth.y-.016,p.z);
 c=mix(c,mix(c*vec3(1.02,.66,.64),vec3(.36,.10,.10),.22),lip*.72);
 c*=1.-.45*(1.-smoothstep(.0004,.0019,abs(my+.0004)))*(1.-smoothstep(.022,.029,ax))*smoothstep(uMouth.y-.04,uMouth.y-.02,p.z);
 // zarost
 if(uBeard>.5&&up<.01&&up>-.2){float n=vn(p*vec3(620.,260.,620.)),m2=vn(p*70.);
  float t=clamp((ax-.026)/.046,0.,1.);float edge=uMouth.x+.007+t*t*.062+(m2-.5)*.006;
  float jaw=(1.-smoothstep(edge-.007,edge+.004,p.y))*smoothstep(uMouth.x-.088,uMouth.x-.066,p.y+(m2-.5)*.012)*smoothstep(-.012,.012,p.z-uHead.y+.028-ax*.0);
  float mu=(1.-smoothstep(.030,.037,ax))*smoothstep(uMouth.x+.0035,uMouth.x+.007,p.y)*(1.-smoothstep(uMouth.x+.020,uMouth.x+.0265,p.y+ax*.12))*fr;
  float go=(1.-smoothstep(.020,.028,ax))*(1.-smoothstep(uMouth.x-.009,uMouth.x-.005,p.y))*smoothstep(uMouth.x-.07,uMouth.x-.05,p.y)*fr;
  float side=(1.-smoothstep(.0265,.033,ax))*smoothstep(.024,.027,ax)*(1.-step(uMouth.x+.012,p.y))*smoothstep(uMouth.x-.04,uMouth.x-.02,p.y)*fr;
  float a=0.,k=.0;
  if(uBeard<1.5){a=max(jaw,mu);k=.34;}else if(uBeard<2.5){a=max(jaw,mu);k=.80;}else if(uBeard<3.5){a=go;k=.86;}
  else if(uBeard<4.5){a=mu;k=.9;}else if(uBeard<5.5){a=max(jaw,mu);k=.93;}else{a=max(max(go,mu),side);k=.88;}
  a*=1.-lip;float dens=uBeard<1.5?mix(.35,1.25,step(.52,n)):mix(.72,1.1,n);
  c=mix(c,uHairC*(.55+.95*n)*(.8+.45*m2)+c*(uBeard<1.5?.12:.05),clamp(a*k*dens,0.,.95));}
 // sk\xF3ra g\u0142owy i nasada w\u0142os\xF3w
 {float d=uHead.x-p.y;float hl=hairLine(p)+(vn(p*150.)-.5)*.012;float a=1.-smoothstep(hl-.014,hl+.004,d);float n=vn(p*vec3(520.,300.,520.));
  c=mix(c,uHairC*uRoot*(.7+.6*n),clamp(a*uScalp*(uScalp>.6?mix(.75,1.15,n):1.),0.,.95));
  // \u0142ysina odbija \u015Bwiat\u0142o, a pod sk\xF3r\u0105 wida\u0107 cie\u0144 odrastaj\u0105cych w\u0142os\xF3w
  c*=1.-.1*a*step(uScalp,.45);}
 diffuseColor.rgb=c;}`,yM="{float up=vBind.y-uEye.y;float t=smoothstep(.02,.05,up)*step(up,.12)+.6*exp(-(pow(vBind.x/.012,2.)+pow((up+.045)/.03,2.)));roughnessFactor=mix(.60,.44,clamp(t,0.,1.)*step(-.2,up));}";function vM(n){let e=new Ce(n),t=Math.max(0,Math.min(1,(e.r*.3+e.g*.6+e.b*.1-.2)/.4));return e.setRGB(e.r*(1-.1*t),e.g*(1-.23*t),e.b*(1-.32*t))}function Xm(n){if(n.style>1)return 1;let e=new Ce(n.hair),t=e.r*.3+e.g*.6+e.b*.1;return n.style===1?1-.5*Math.min(1,t/.3):.75}function qm(n,e,t){let i={uSkin:{value:vM(n.skin)},uHairC:{value:new Ce(n.hair)},uEye:{value:new F(...e.eye)},uHead:{value:{x:e.top,y:e.mid,z:0,w:0,isVector4:!0}},uMouth:{value:{x:e.my,y:e.mz,isVector2:!0}},uBeard:{value:n.beard||0},uScalp:{value:MM[n.style]??.55},uSeed:{value:t%97/7},uLine:{value:Ym[n.style]??.055},uRoot:{value:Xm(n)}};return Hm(new Rt({color:16777215,roughness:.6}),"gsSkin",i,xM,_M,yM)}var MM=[.34,.95,.6,.55,.6,.7,.8,.85,.85,.5,.5,.72,.8,.55],Ym=[.055,.056,.052,.05,.048,.05,.05,.05,.05,.05,.06,.05,.05,.05],SM={2:3,3:0,4:2,10:1,13:0},bM="uniform vec3 uHairC;uniform vec4 uHead;uniform float uCurl;",wM=`{
 vec3 q=vec3(vBind.x,uHead.x-vBind.y,vBind.z-uHead.y);float a=atan(q.x,q.z+.02);
 float s=vn(vec3(a*30.,length(q.xz)*40.,q.y*12.)),f=vn(vec3(a*95.,q.y*22.,length(q.xz)*110.)),g=vn(vec3(a*230.,q.y*40.,length(q.xz)*240.));
 float k=uCurl>.5?vn(vBind*150.)*.45+vn(vBind*300.)*.55:s*.4+f*.35+g*.25;
 k=uCurl>.5?k*.62+.24:clamp((k-.5)*1.7+.5,0.,1.);
 diffuseColor.rgb=uHairC*(.34+1.15*k);
 diffuseColor.rgb*=mix(.72,1.08,smoothstep(.16,.02,q.y));}`,TM="roughnessFactor=uCurl>.5?.9:.62;";function zm(n,e,t){let i={uHairC:{value:new Ce(n.hair).multiplyScalar(n.style===1?Xm(n)*1.25:1)},uHead:{value:{x:e.top,y:e.mid,z:0,w:0,isVector4:!0}},uCurl:{value:t?1:0}};return Hm(new Rt({color:16777215,roughness:.62,side:Zt}),"gsHair",i,bM,wM,TM)}function Vm(n,e,t){let i=n.geometry,s=i.attributes.position,r=i.attributes.normal,a=(i.userData.full||i.index).array,o=new Float32Array(s.count);for(let x=0;x<s.count;x++)o[x]=e(s.getX(x),s.getY(x),s.getZ(x));let l=new Map,c=[],h=x=>l.has(x)?l.get(x):(l.set(x,l.size),l.size-1);for(let x=0;x<a.length;x+=3)(o[a[x]]>0||o[a[x+1]]>0||o[a[x+2]]>0)&&c.push(h(a[x]),h(a[x+1]),h(a[x+2]));if(!c.length)return null;let u=new Ot,d=[...l.keys()],f=[];for(let x of d){let g=o[x]>0?o[x]:-.004;f.push(s.getX(x)+r.getX(x)*g,s.getY(x)+r.getY(x)*g,s.getZ(x)+r.getZ(x)*g)}u.setAttribute("position",new Mt(f,3));for(let x of["skinIndex","skinWeight"]){let g=i.attributes[x],m=new g.array.constructor(d.length*4);d.forEach((S,w)=>m.set(g.array.subarray(S*4,S*4+4),w*4)),u.setAttribute(x,new wt(m,4,g.normalized))}u.setIndex(c),u.computeVertexNormals();let p=new ki(u,t);return p.bind(n.skeleton,n.bindMatrix),p.frustumCulled=!1,p.castShadow=!1,p.receiveShadow=!0,p}var un=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)},Nc=(n,e,t,i)=>Math.sin(n*i+1.3)*Math.sin(e*i*1.1+.4)*Math.sin(t*i*.93+2.1);function AM(n,e,t,i,s){let r=n.top-i,a=s-n.mid,o=Math.abs(t),l=e+(.15-e)*un(.052,.012,a);l+=(.196-l)*un(-.012,-.05,a);let c=un(.066,.074,o)*un(-.035,-.022,a)*(1-un(.016,.03,a));return l+=(.104-l)*c,1-un(l-.022,l+.002,r)}function Km(n,e,t,i){let s=[],r=t.style??2,a=SM[r],o=zm(t,i,!1);for(let d=0;d<4;d++){let f=n.getObjectByName("hair_"+d);f&&(f.visible=d===a,f.material=o)}let l=Ym[r]??.05,c=(d,f,p)=>AM(i,l,d,f,p),h=null,u=!1;if(r===1&&(h=(d,f,p)=>c(d,f,p)*(.0032+.0012*un(.1,.01,i.top-f)),u=!0),r===5&&(h=(d,f,p)=>c(d,f,p)*(.017+.009*un(.12,.02,i.top-f)+.006*Nc(d,f,p,190)),u=!0),r===6&&(h=(d,f,p)=>c(d,f,p)*(.046+.018*un(.14,0,i.top-f)+.004*Nc(d,f,p,230)),u=!0),r===7&&(h=(d,f,p)=>c(d,f,p)*(.012+.012*Math.max(0,Nc(d,f,p,260))+.008*un(.1,.01,i.top-f)),u=!0),r===8&&(h=(d,f,p)=>c(d,f,p)*(.004+.006*Math.abs(Math.sin(d*210)))),r===9&&(h=(d,f,p)=>Math.max(c(d,f,p),un(-.005,-.03,p-i.mid)*(1-un(.22,.27,i.top-f)))*(.016+.005*Math.sin(d*160))),r===11&&(h=(d,f,p)=>c(d,f,p)*(.001+.03*(1-un(.014,.026,Math.abs(d))))),r===12&&(h=(d,f,p)=>c(d,f,p)*(.006+.034*(1-un(.012,.03,Math.hypot(d,p-i.mid+.045,(i.top-f-.012)*.6))))),h){let d=Vm(e,h,u?zm(t,i,!0):o);d&&(d.userData.hair=!0,n.add(d),s.push(d))}if(t.beard===5||t.beard===2){let d=t.beard===5,f=Vm(e,(p,x,g)=>{let m=Math.abs(p),S=Math.max(0,Math.min(1,(m-.026)/.046)),w=i.my-.002+S*S*.055;if(x>w||x<i.my-.082||g<i.mid-.012)return 0;let y=1-un(.018,.03,Math.hypot(m*.75,(x-i.my)*1.6));return un(w,w-.02,x)*un(i.my-.082,i.my-.06,x)*(1-y)*un(i.mid-.012,i.mid+.012,g)*(d?.0085:.0035)*(1+.35*Nc(p,x,g,330))},o);f&&(n.add(f),s.push(f))}return s}function Zm(n,e){let t=new Rt({map:n,roughness:.74}),i={uTrim:{value:new Ce(e)}};return t.userData.u=i,t.customProgramCacheKey=()=>"gsShirt",t.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float aEdge;varying float vEdge;varying vec3 vBind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEdge=aEdge;vBind=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying float vEdge;varying vec3 vBind;uniform vec3 uTrim;`+Gm).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=mix(uTrim,diffuseColor.rgb,smoothstep(.0125,.0145,vEdge));diffuseColor.rgb*=.93+.10*vn(vBind*vec3(14.,9.,14.))+.03*vn(vBind*520.);`)},t}var EM={fistUp:n=>n>0?[[.5,.1,.35],[.1,.98,-.05]]:[[.1,-.9,.35],[.6,-.5,.1]],fistDn:n=>n>0?[[.35,-.55,.45],[.55,.75,-.15]]:[[.05,-.92,.3],[.55,-.6,.05]],roar:n=>[[-.1,-.72,.62],[.8,.2,-.5]],roar2:n=>[[-.25,-.6,.72],[.7,.42,-.45]],wide:n=>[[.1,.2,.97],[.15,.5,.85]],point:n=>n>0?[[.86,.22,.25],[.95,.28,.02]]:[[.05,-.95,.25],[.35,-.85,.05]],headHands:n=>[[.25,.62,.72],[-.3,.3,-.9]],hips:n=>[[-.3,-.7,.64],[.3,-.5,-.8]]},ff=Object.fromEntries(Object.entries(EM).map(([n,e])=>[n,t=>e(t).map(([i,s,r])=>[i,s,r*t])])),jm={fist:{lean:.14,c:.26,wd:.12,neck:.1},roar:{lean:-.06,c:.3,wd:.25,neck:.2},wide:{lean:-.08,c:.12,wd:.15,neck:.15},point:{lean:.05,c:.12,wd:.1,neck:0},headHands:{lean:.05,c:.08,wd:.1,neck:-.35},headDown:{lean:.12,c:.06,wd:.02,neck:-.75}},RM={kill:["fist","roar","wide"],block:["roar","fist"],ace:["fist","wide","roar"],other:["fist","clap"]},CM=["cheer","clap","fist","wide","point"],IM=["hips","headDown","clap","stand"],PM=["hips","headDown","headHands"],Jm=new Map;function Dc(n,e,t){let i=t%n.length;return n[i]===Jm.get(e)&&(i=(i+1)%n.length),Jm.set(e,n[i]),n[i]}var $m=(n,e,t)=>Math.max(e,Math.min(t,n));function Qm({t:n,type:e,winner:t,hero:i,long:s,emo:r,players:a,planOf:o,hash:l,runTo:c}){let h=e==="kill"||e==="blockout"?"kill":e==="block"?"block":e==="ace"?"ace":"other",d=a.filter(w=>w.team===t).find(w=>w.key===i),f=t===0?1:-1,p=9-f*4.4,x=d?[$m(d.x-f*.5,f>0?1.5:10.4,f>0?7.6:16.5),$m(d.z,1.4,7.6)]:[p,4.5],g=s&&r>1,m=1.3,S=(w,y,v)=>{if(!(r<3))for(let M=0,_=v;M<4;M++,_+=.62+(y>>>M)%5*.05)w.jump.push([_,_+.42,.22+(y>>>M+3)%4*.04])};for(let w of a){let y=o(w.key),v=l(w.key+":"+Math.round(n*1e3)),M=.05+v%100/280;if(w.team!==t){let b=w.key===i?Dc(["headHands","hips","headDown"],w.key,v):Dc(r>1?PM:IM,w.key,v>>>3);y.pose.push([n+.12+M,n+9,b]);continue}if(w===d){let b=Dc(RM[h],w.key,v);s&&y.face.unshift([n+.12,n+9,{pt:[p-f*2,d.z>4.5?d.z-1.5:d.z+1.5]}]),y.pose.push([n+.04,n+m+.35,b],[n+m+.35,n+9,g?"five":"clap"]),v%3&&h!=="other"&&y.jump.push([n+.2,n+.62,.34]),g&&c(y.mv,n+.15,n+1,x[0],x[1]),S(y,v,n+m+.9);continue}let _=Dc(CM,w.key,v);if(g){let b=w.x-x[0],T=w.z-x[1],E=Math.hypot(b,T)||1,N=.85+v%7*.03,L=Math.max(0,Math.min(E-N,3.6)),I=n+m-.25+M*.7,C=c(y.mv,I,I+.8,w.x-b/E*L,w.z-T/E*L);y.face.unshift([n+M,n+9,{pt:x}]),y.pose.push([n+M,Math.max(I+.5,C-.1),_],[Math.max(I+.5,C-.1),n+9,v%2?"five":"clap"]),v%4===0&&y.jump.push([n+M+.15,n+M+.55,.26]),S(y,v,C+.1)}else s&&y.face.unshift([n+M,n+9,{pt:x}]),y.pose.push([n+M,n+9,_]),v%3===0&&y.jump.push([n+M+.12,n+M+.5,.24])}}var Uc=(n,e,t)=>Math.max(e,Math.min(t,n)),bn={tv:!1,mode:"auto",nums:"on"},Zi={main(n,e){let t=Uc(n[0],1,17)-9,i=Uc(1.78/(e||1.78),1,1.35);return{key:"main",pos:[9+t*.24,7.7,19.4],at:[9+t*.36,.85,4.3],fov:.68*i}},end(n,e){let t=n===0?-1:1,i=Uc(e,0,9)-4.5;return{key:"end"+n,pos:[9+t*17.6,5.4,4.5+i*.42],at:[9+t*1.2,.9,4.5+i*.12],fov:.72}},net(n,e){let t=n===0?-1:1;return{key:"net"+n,pos:[9+t*3.6,3.2,11.7],at:[9+t*.2,2.3,Uc(e,1.4,5.5)],fov:.62}},block(n,e){let t=n===0?-1:1,i=e<4.5;return{key:"block"+n+i,pos:[9+t*4.3,2.8,i?e-2.6:e+2.6],at:[8.95,2.6,e],fov:.62}},floor(n,e){let t=n[0]-e[0],i=n[2]-e[2],s=Math.hypot(t,i)||1;return t/=s,i/=s,{key:"floor",pos:[n[0]+t*2.6+i*1.1,1.25,n[2]+i*2.6-t*1.1],at:[n[0],.35,n[2]],fov:.72}}};function e0(n,e,t){let i=null,s=n[0].h,r=(a,o,l,c,h)=>{let u=((a.x-o.x)*l+(a.z-o.z)*c)/h;return u>.04&&u<1.3?Math.abs((a.x-o.x)*c-(a.z-o.z)*l):9};for(let a=0;a<360;a+=15){let o=Math.cos(a*Math.PI/180),l=Math.sin(a*Math.PI/180);for(let c of[2.9,3.6]){let h=s.x+o*c,u=s.z+l*c;if((h-9)*(s.x-9)<0||Math.abs(h-9)<.45||u<-1.3||u>12||h<-4.2||h>22.2)continue;let d=n.map(S=>Math.min(9,...S.others.map(w=>r(w,S.h,o,l,c)))),f=Math.min(9,...n.flatMap(S=>S.others.map(w=>Math.hypot(w.x-S.h.x-o*c,w.z-S.h.z-l*c)))),p=d[0],x=Math.min(...d.slice(1)),g=o*Math.cos(t)-l*Math.sin(t),m=Math.min(p,.8)*2.4+Math.min(x,.7)*2.2+Math.min(f,1.7)*2+g*1.9+Math.abs(l)*.6;p>=.4&&x>=.3&&f>=.9&&(!i||m>i.score)&&(i={score:m,c:o,s:l,r:c})}}return i&&{key:"hero"+e,c:i.c,s:i.s,r:i.r}}function t0(n,e,t){let i=n.r-Math.min(.3,t*.14);return{key:n.key,pos:[e.x+n.c*i,1.8,e.z+n.s*i],at:[e.x,1.5+(e.y||0)*.4,e.z],fov:.62}}var n0=[1.1,2,3,4.7],df=.5;function i0(n,e,t){let i=[["bench","loser","fans","coach"],["bench","fans","coach","team"]][e?1:0];return n?n===1?[[df,99,"hero"]]:n===2?[[df,1.75,"hero"],[1.75,99,i[t%i.length]]]:[[df,1.7,"hero"],[1.7,3.2,"team"],[3.2,99,["fans","loser","bench"][t%3]]]:[]}function s0(n,e){let t=e.side===0?-1:1,i=9+t*4.5,s=n+e.tag,r=(a,o,l,c,h)=>e.acts.every(u=>{let d=l-a,f=c-o,p=d*d+f*f,x=((u.x-a)*d+(u.z-o)*f)/p;return x<.02||x>1||Math.hypot(u.x-a-d*x,u.z-o-f*x)>h});if(n==="team")return{key:s,kind:n,c:e.at,a:t<0?1.95:1.2,da:t<0?-.16:.16,r:4.4};if(n==="bench"){for(let a of[2.4,-2.4,.4])if(r(i+a,1.1,i,-2.4,.75))return{key:s,kind:n,pos:[i+a,1.75,1.1],at:[i-a*.15,1.05,-2.55],drift:-a*.12,fov:.74};return null}if(n==="coach"){let a=9+t*7;for(let o of[-1.1,1.1,0])if(r(a-t*1.2+o,1.3,a,-1.85,.6))return{key:s,kind:n,pos:[a-t*1.2+o,1.65,1.3],at:[a,1.35,-1.85],drift:0,fov:.5};return null}if(n==="fans"){let a=e.side===e.hs?1:-1,o=e.side===e.hs?9+t*3.5:9+(e.hs===0?1:-1)*(e.small?13.5:16.5);return{key:s,kind:n,pos:[o-a*2.2,3.7,2.6],at:[o+a*.8,3.05,-8.5],drift:.24*a,fov:.6}}return null}function r0(n,e){if(n.kind==="team"){let t=n.a+n.da*e;return{key:n.key,pos:[n.c[0]+Math.cos(t)*n.r,1.35,Math.min(11.7,n.c[1]+Math.sin(t)*n.r)],at:[n.c[0],1.25,n.c[1]],fov:.7}}return{key:n.key,pos:[n.pos[0]+n.drift*e,n.pos[1],n.pos[2]],at:[n.at[0]+n.drift*e*.6,n.at[1],n.at[2]],fov:n.fov}}var LM=[[/^thigh_/,/^calf_/,.13],[/^calf_/,/^foot_/,.1],[/^clavicle_/,null,.07],[/^upperarm_/,/^lowerarm_/,.17],[/^lowerarm_/,/^hand_/,.09],[/^pelvis$/,null,.075],[/^spine_01$/,null,.085],[/^spine_02$/,null,.09],[/^spine_03$/,null,.085],[/^neck_01$/,null,.08]],pf=new Map,a0=(n,e)=>new F().setFromMatrixPosition(new Xe().copy(n.boneInverses[e]).invert()),o0=n=>Math.round(Math.max(-1,Math.min(1,n||0))*2)/2;function l0(n,e,t){let i=n.geometry;if(!t||!i.attributes.skinIndex)return i;let s=e+"|"+n.name+"|"+t;if(pf.has(s))return pf.get(s);let r=n.skeleton,a=r.bones.map((x,g)=>{let m=LM.find(([M])=>M.test(x.name));if(!m)return null;let S=a0(r,g),w=x.name.slice(-2),y=m[1]?r.bones.findIndex(M=>m[1].test(M.name)&&M.name.endsWith(w)):-1,v=y>=0?a0(r,y).sub(S).normalize():new F(0,1,0);return{a:y<0&&!/^clavicle|^neck/.test(x.name)?S.setX(0):S,d:v,k:m[2]*(t<0?.85:1)*t}}),o=i.attributes.position,l=i.attributes.skinIndex,c=i.attributes.skinWeight,h=new Float32Array(o.count*3),u=new F,d=new F,f=new F;for(let x=0;x<o.count;x++){u.fromBufferAttribute(o,x),f.set(0,0,0);for(let g=0;g<4;g++){let m=c.getComponent(x,g),S=m>.001&&a[l.getComponent(x,g)];if(!S)continue;d.copy(u).sub(S.a),d.addScaledVector(S.d,-d.dot(S.d));let w=d.length();w>.22&&d.multiplyScalar(.22/w),f.addScaledVector(d,m*S.k)}h[x*3]=u.x+f.x,h[x*3+1]=u.y+f.y,h[x*3+2]=u.z+f.z}let p=i.clone();for(let x in i.attributes)x!=="position"&&p.setAttribute(x,i.attributes[x]);return p.setIndex(i.index),p.userData=i.userData,p.setAttribute("position",new wt(h,3)),pf.set(s,p),p}var c0=n=>Math.max(.9,Math.min(1.08,Math.pow(1.93/n,.7)));var na={low:{px0:700,px1:230,pr:1,shadow:1024,fps:60},mid:{px0:420,px1:130,pr:1.5,shadow:2048},high:{px0:300,px1:80,pr:2,shadow:4096}},fo=null;async function u0(n){try{let e=await fetch(n);if(!e.ok)throw new Error("lod "+e.status);let t=await e.arrayBuffer(),i=new DataView(t).getUint32(0,!0);fo={head:JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),idx:new Uint16Array(t,4+i)}}catch(e){console.warn("lod",e)}}var f0=(n,e)=>fo&&fo.head[n]&&fo.head[n].m[e],d0=([n,e])=>fo.idx.subarray(n,n+e);function p0(n,e){n.traverse(t=>{if(!t.isMesh)return;let i=t.geometry;if(i.userData.full)return;i.userData.full=i.index;let s=f0(e,t.name);s&&mf(i,s.map(d0))})}function mf(n,e){let t=e.reduce((a,o)=>a+o.length,0),i=new(n.attributes.position.count>65535?Uint32Array:Uint16Array)(t),s=[],r=0;for(let a of e)i.set(a,r),s.push([r,a.length]),r+=a.length;n.setIndex(new wt(i,1)),n.userData.lod=s}var m0=(n,e)=>{let t=f0(n,e);return t&&t.map(d0)};function h0(n,e){let t=n.userData.lod;if(t){let i=t[Math.min(e,t.length-1)];n.setDrawRange(i[0],i[1])}}function gf(n,e){n.onBeforeRender=(t,i,s,r)=>h0(r,e.lod||0),n.onBeforeShadow=(t,i,s,r,a)=>h0(a,2)}function xf(n,e,t,i,s,r,a){let o=Math.hypot(e.position.x-s,e.position.y-r,e.position.z-a)||1,l=n.height*t/(2*o*Math.tan(e.fov*Math.PI/360)),c=n.lod??1,h=u=>c<=u?.9:1.1;if(n.lod=l>i.px0*h(0)?0:l>i.px1*h(1)?1:2,n.parts)for(let[u,d]of n.parts){let f=n.lod<=d;u.visible!==f&&(u.visible=f)}}var Pe=(n,e,t)=>n+(e-n)*t,Be=(n,e,t)=>Math.max(e,Math.min(t,n)),mt=n=>n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2,wo=7,Ei=()=>(wo=wo*16807%2147483647)/2147483647,hr=document.createElement("canvas");hr.className="m3dgl";var es=document.createElement("canvas");es.className="m3dov";var Ve=es.getContext("2d");hr.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block";es.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none";var Dt=new yc({canvas:hr,antialias:!0}),ys=na.high,Gf=()=>Math.min(ys.pr,devicePixelRatio||1);Dt.setPixelRatio(Gf());Dt.shadowMap.enabled=!0;Dt.shadowMap.type=qs;Dt.outputColorSpace=Ft;Dt.toneMapping=Ja;Dt.toneMappingExposure=1;var kt=new Bi;kt.background=new Ce(329485);kt.fog=new Pa(329485,40,90);var U0=new Jr(Dt);kt.environment=U0.fromScene(new Pc,.04).texture;kt.environmentIntensity=.35;var an=new Qt(38,16/9,.1,220),di=0,vs=0;function NM(){let n=hr.parentElement;if(!n)return;let e=n.clientWidth||800,t=n.clientHeight||450;if(e===di&&t===vs)return;di=e,vs=t,Dt.setSize(e,t,!1);let i=Gf();es.width=e*i,es.height=t*i,an.aspect=e/t,an.updateProjectionMatrix()}var F0=new Hs(13621503,2760728,.55);kt.add(F0);var kn=new ds(16774114,2.4);kn.position.set(14,30,12);kn.target.position.set(9,0,4.5);kn.castShadow=!0;kn.shadow.mapSize.set(2048,2048);Object.assign(kn.shadow.camera,{left:-15,right:15,top:11,bottom:-11,near:5,far:70});kn.shadow.bias=-3e-4;kn.shadow.normalBias=.02;kt.add(kn,kn.target);for(let[n,e]of[[3,-3],[15,-3],[3,12],[15,12]]){let t=new Ws(16773590,38,40,.6,.8,1.6);t.position.set(n,14,e),t.target.position.set(Pe(n,9,.5),0,4.5),kt.add(t,t.target)}function ur(n,e,t,i){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new zs(s);return r.colorSpace=Ft,r.anisotropy=8,i&&(r.wrapS=r.wrapT=Hn),r.userData.canvas=s,r}var bs=(n,e={})=>new Rt(Object.assign({color:n,roughness:.8},e));function gn(n,e,t,i,s,r,a,o=kt){let l=new ct(new Ln(n,e,t),i);return l.position.set(s,r,a),l.castShadow=!1,l.receiveShadow=!0,o.add(l),l}var Hf=ur(512,512,(n,e,t)=>{n.fillStyle="#808080",n.fillRect(0,0,e,t);for(let i=0;i<9e3;i++){let s=110+Math.random()*40;n.fillStyle=`rgb(${s},${s},${s})`,n.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*2,1)}},!0);Hf.repeat.set(12,6);Hf.colorSpace=fi;var DM=ur(1024,1024,(n,e,t)=>{let i=O0(11),s=36,r=t/s;for(let a=0;a<s;a++){let o=-i()*420;for(;o<e;){let l=190+i()*260,c=224+i()*31;n.fillStyle=`rgb(${c},${c-3},${c-7})`,n.fillRect(o,a*r,l,r),n.fillStyle="rgba(60,40,20,.05)";for(let h=0;h<5;h++)n.fillRect(o,a*r+i()*r,l,1);n.fillStyle="rgba(40,25,10,.28)",n.fillRect(o,a*r,1.5,r),o+=l}n.fillStyle="rgba(40,25,10,.2)",n.fillRect(0,a*r,e,1.2)}},!0),UM=ur(1024,1024,(n,e,t)=>{let i=O0(5);n.fillStyle="#f6f6f6",n.fillRect(0,0,e,t);for(let s=0;s<70;s++){let r=i()*e,a=i()*t,o=60+i()*170,l=n.createRadialGradient(r,a,0,r,a,o),c=s%2?"255,255,255":"205,205,205";l.addColorStop(0,`rgba(${c},.16)`),l.addColorStop(1,`rgba(${c},0)`),n.fillStyle=l,n.fillRect(r-o,a-o,2*o,2*o)}for(let s=0;s<26;s++){n.strokeStyle="rgba(70,70,70,.09)",n.lineWidth=1.5+i()*2.5,n.beginPath();let r=i()*e,a=i()*t;n.moveTo(r,a),n.quadraticCurveTo(r+i()*50-25,a+i()*50-25,r+i()*90-45,a+i()*90-45),n.stroke()}},!0);function O0(n){return()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var FM=bs(1185830,{roughness:.9});gn(90,.1,70,FM,9,-.05,4.5);var B0=(n,e,t)=>{let i=[DM,UM].map(r=>{let a=r.clone();return a.repeat.set(e/4,t/4),a.needsUpdate=!0,a}),s=new pn({color:n,roughness:.4,metalness:0,roughnessMap:Hf,specularIntensity:.3,map:i[1]});return s.userData.maps=i,s},Wf=B0(2055326,26,17),gA=gn(26,.004,17,Wf,9,.002,4.5),Xf=B0(13594419,18,9);gn(18,.004,9,Xf,9,.006,4.5);var OM=new Rt({color:16777215,roughness:.5});for(let[n,e,t,i]of[[0,4.5,.05,9.05],[18,4.5,.05,9.05],[9,0,18.05,.05],[9,9,18.05,.05],[9,4.5,.05,9],[6,4.5,.05,9],[12,4.5,.05,9]])gn(t,.004,i,OM,n,.01,e);var xA=new Xe,_A=new xt,yA=new F(1,1,1),Fc=new F,Cn=null;function BM(n){Cn&&Cn.tick(n)}var Pf=ur(512,256,()=>{}),kM=new nn({map:Pf}),on=null,g0="";function k0(n){let e=JSON.stringify(n);if(on&&e===g0)return;g0=e,on&&on.dispose(),on=Fm(n,kM),on.cfg=n,kt.add(on.root);let[t,i]=n.floor||["#1f5c9e","#cf6f33"];Wf.color.set(t),Xf.color.set(i),zM(n.kind),kt.background.set(n.kind==="small"?"#2a3038":"#05070d"),kt.fog.color.copy(kt.background),F0.intensity=n.kind==="small"?.85:n.kind==="big"?.45:.55,Cn&&Cn.fill()}var _f=null;function zM(n){let e=new Bi;e.background=kt.background,e.add(new Hs(14674165,3159615,.9)),e.add(on.root);let t=on.lamps,i=t.color.clone();t.color.multiplyScalar(5);let s=_f;_f=U0.fromScene(e,.012,.1,120,{size:256,position:new F(9,1.6,4.5)}),t.color.copy(i),kt.add(on.root),s&&s.dispose();for(let r of[Wf,Xf])r.envMap=_f.texture,r.envMapIntensity=n==="small"?3.2:5.5,r.map=r.userData.maps[n==="small"?0:1],r.needsUpdate=!0}var x0="";function Lf(n){let e=JSON.stringify(n);if(e===x0)return;x0=e;let t=Pf.userData.canvas.getContext("2d");t.fillStyle="#04060b",t.fillRect(0,0,512,256),t.strokeStyle="#ffb020",t.lineWidth=6,t.strokeRect(6,6,500,244),t.font="900 46px system-ui,Arial",t.textAlign="center",t.textBaseline="middle",t.fillStyle=n.c0||"#38bdf8",t.fillText(n.n0||"",110,70,170),t.fillStyle=n.c1||"#facc15",t.fillText(n.n1||"",402,70,170),t.fillStyle="#fff",t.font="900 96px system-ui,Arial",t.fillText((n.p0??0)+" : "+(n.p1??0),256,150),t.font="700 28px system-ui,Arial",t.fillStyle="#94a3b8",t.fillText("SET "+(n.set||1)+"   "+(n.s0??0)+":"+(n.s1??0),256,222),Pf.needsUpdate=!0}var z0=ur(1024,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.strokeStyle="#0d0d0d",n.lineWidth=2.2;for(let i=0;i<=e;i+=13)n.beginPath(),n.moveTo(i,0),n.lineTo(i,t),n.stroke();for(let i=0;i<=t;i+=13)n.beginPath(),n.moveTo(0,i),n.lineTo(e,i),n.stroke()},!0);z0.repeat.set(1.94,1);var VM=new Rt({map:z0,transparent:!0,alphaTest:.3,side:Zt,roughness:.9}),eh=new ct(new Nn(9.9,.95),VM);eh.position.set(9,1.905,4.5);eh.rotation.y=Math.PI/2;eh.castShadow=!0;kt.add(eh);var V0=bs(16119285,{roughness:.6});gn(.03,.07,9.95,V0,9,2.4,4.5);gn(.03,.05,9.95,V0,9,1.44,4.5);for(let n of[0,9])for(let e=0;e<18;e++){let t=gn(.02,.1,.02,bs(e%2?16777215:15680580),9,1.5+e*.1,n);t.castShadow=!0}var GM=bs(12633808,{metalness:.6,roughness:.35});for(let n of[-1,10]){let e=new ct(new za(.06,.06,2.6,16),GM);e.position.set(9,1.3,n),e.castShadow=!0,kt.add(e)}{let n=bs(3884894,{metalness:.4,roughness:.5}),e=bs(5661306);for(let[t,i]of[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]])gn(.05,1.38,.05,n,9+t,.69,-1.62+i);gn(.75,.06,.75,e,9,1.38,-1.62),gn(.75,.04,.04,n,9,2.15,-1.27),gn(.04,.8,.04,n,8.64,1.78,-1.27),gn(.04,.8,.04,n,9.36,1.78,-1.27);for(let t=0;t<4;t++)gn(.6,.04,.2,e,9,.3+t*.3,-2.05-t*0);gn(.04,1.4,.04,n,8.7,.7,-2.12),gn(.04,1.4,.04,n,9.3,.7,-2.12)}for(let n of[4.5,13.5])gn(4,.44,.45,bs(2831429),n,.22,-2.6),gn(4,.6,.08,bs(2831429),n,.5,-2.85);var HM=ur(512,256,(n,e,t)=>{let i=["#f5c518","#1d4ed8","#f8fafc"];for(let s=0;s<6;s++){n.fillStyle=i[s%3],n.beginPath(),n.moveTo(0,s*t/6);for(let r=0;r<=e;r+=8)n.lineTo(r,s*t/6+Math.sin(r/e*Math.PI*4)*14);n.lineTo(e,t),n.lineTo(0,t),n.fill()}}),$t=new ct(new Va(.105,32,20),new Rt({map:HM,roughness:.45}));$t.castShadow=!0;kt.add($t);var Ao=24,G0=.2,ua=new Ot;ua.setAttribute("position",new Mt(new Float32Array(Ao*6),3));ua.setAttribute("color",new Mt(new Float32Array(Ao*8),4));{let n=[];for(let e=0;e<Ao-1;e++)n.push(e*2,e*2+1,e*2+2,e*2+1,e*2+3,e*2+2);ua.setIndex(n)}var Yc=new ct(ua,new nn({vertexColors:!0,transparent:!0,depthWrite:!1,side:Zt,toneMapped:!1}));Yc.frustumCulled=!1;kt.add(Yc);var Ji=new F,_0=new F;function WM(){let n=ua.attributes.position,e=ua.attributes.color,t=ni.length,i=an.position.distanceTo($t.position),s=.075*$t.scale.x;for(let r=0;r<Ao;r++){let a=ni[Math.min(r,t-1)],o=ni[Math.min(r+1,t-1)],l=o===a&&t>1?ni[t-2]:a;Ji.set(o.p[0]-l.p[0],o.p[1]-l.p[1],o.p[2]-l.p[2]);let c=Ji.length()/Math.max(1e-4,o.t-l.t);_0.set(an.position.x-a.p[0],an.position.y-a.p[1],an.position.z-a.p[2]),Ji.cross(_0).normalize();let h=Be(1-(Wt-a.t)/G0,0,1),u=s*(.25+.75*h);n.setXYZ(r*2,a.p[0]+Ji.x*u,a.p[1]+Ji.y*u,a.p[2]+Ji.z*u),n.setXYZ(r*2+1,a.p[0]-Ji.x*u,a.p[1]-Ji.y*u,a.p[2]-Ji.z*u);let d=h*h*Be((c-4)/14,0,1)*.55*Be((i-4)/8,0,1);e.setXYZW(r*2,1,.96,.8,d),e.setXYZW(r*2+1,1,.96,.8,d)}n.needsUpdate=!0,e.needsUpdate=!0}var ni=[],XM=new Rc,Nf="./";function yf(n){return new Promise((e,t)=>XM.load(Nf+n,e,void 0,t))}var fa=[1841431,2957078,4862498,7031342,9268040,13148517],ia=new F;function Oc(n){let e=n.geometry.attributes.position,t=e.count,i=new Float32Array(t*3);n.skeleton.update();for(let s=0;s<t;s++)ia.fromBufferAttribute(e,s),n.applyBoneTransform(s,ia),ia.applyMatrix4(n.matrixWorld),i[s*3]=ia.x,i[s*3+1]=ia.y,i[s*3+2]=ia.z;return i}function vf(n,e,t,i,s,r){let a=n.geometry,o=a.userData.full?a.userData.full.array:a.index?a.index.array:null,l=a.attributes.position,c=a.attributes.normal,h=a.attributes.skinIndex,u=a.attributes.skinWeight,d=o?o.length/3:l.count/3,f=[],p=[],x=[],g=[],m=(y,v)=>o?o[y*3+v]:y*3+v;for(let y=0;y<d;y++){let v=m(y,0),M=m(y,1),_=m(y,2),b=(e[v*3]+e[M*3]+e[_*3])/3,T=(e[v*3+1]+e[M*3+1]+e[_*3+1])/3,E=(e[v*3+2]+e[M*3+2]+e[_*3+2])/3;if(r){let C=[e[v*3+1],e[M*3+1],e[_*3+1]];if(Math.max(...C)<=r.lo||Math.min(...C)>=r.hi)continue}let N=t(b,T,E);if(N===!1||N==null)continue;let L=[v,M,_].map(C=>({y:e[C*3+1],q:new F().fromBufferAttribute(l,C),n:new F().fromBufferAttribute(c,C),v:C}));if(r){let C=(P,B,z)=>{let ie=[];for(let Z=0;Z<P.length;Z++){let Q=P[Z],Y=P[(Z+1)%P.length],q=B(Q.y),ue=B(Y.y);if(q&&ie.push(Q),q!==ue){let W=(z-Q.y)/(Y.y-Q.y);ie.push({y:z,q:Q.q.clone().lerp(Y.q,W),n:Q.n.clone().lerp(Y.n,W),v:W<.5?Q.v:Y.v})}}return ie};L=C(L,P=>P>=r.lo,r.lo),L.length>=3&&(L=C(L,P=>P<=r.hi,r.hi))}if(L.length<3)continue;let I=typeof N=="number"?N:i;for(let C=1;C+1<L.length;C++)for(let P of[L[0],L[C],L[C+1]]){let B=P.n.clone().normalize(),z=P.v;f.push(P.q.x+B.x*I,P.q.y+B.y*I,P.q.z+B.z*I),p.push(B.x,B.y,B.z),x.push(h.getX(z),h.getY(z),h.getZ(z),h.getW(z)),g.push(u.getX(z),u.getY(z),u.getZ(z),u.getW(z))}}let S=new Ot;S.setAttribute("position",new Mt(f,3)),S.setAttribute("normal",new Mt(p,3)),S.setAttribute("skinIndex",new Os(x,4)),S.setAttribute("skinWeight",new Mt(g,4));let w=new ki(S,s);return w.bind(n.skeleton,n.bindMatrix),w.castShadow=!1,w.frustumCulled=!1,w}var Df=[],oa=[],yo={},Bc={};function qM(n,e){if(Bc[n])return Bc[n];let t=0;if(e.traverse(l=>{l.userData&&l.userData.legDy&&(t=l.userData.legDy)}),!t)return Bc[n]=oa;let i=e.getObjectByName("pelvis");e.updateMatrixWorld(!0);let s=new xt,r=new F,a=new F;i.parent.matrixWorld.decompose(a,s,r);let o=new F(0,1,0).applyQuaternion(s.invert()).multiplyScalar(t/r.y);return Bc[n]=oa.map(l=>{let c=l.clone();for(let h of c.tracks)if(/pelvis\.position$/.test(h.name)){let u=h.values;for(let d=0;d<u.length;d+=3)u[d]+=o.x,u[d+1]+=o.y,u[d+2]+=o.z}return c})}var Mf=new Map;function YM(n,e){if(Mf.has(e))return Mf.get(e);let t=n.geometry,i=t.attributes.position.array,s=i.length/3,r=(t.userData.full||t.index).array,a=Array.from({length:s},(m,S)=>S),o=m=>{for(;a[m]!==m;)a[m]=a[a[m]],m=a[m];return m},l=m=>[i[m*3],i[m*3+1],i[m*3+2]],c=(m,S)=>Math.hypot(m[0]-S[0],m[1]-S[1],m[2]-S[2]),h=new Map,u=1e9;for(let m=0;m<r.length;m+=3){let[S,w,y]=[r[m],r[m+1],r[m+2]],[v,M,_]=[l(S),l(w),l(y)],b=M.map((L,I)=>L-v[I]),T=_.map((L,I)=>L-v[I]),E=[b[1]*T[2]-b[2]*T[1],b[2]*T[0]-b[0]*T[2],b[0]*T[1]-b[1]*T[0]],N=Math.hypot(...E)||1;a[o(S)]=o(w),a[o(w)]=o(y),u=Math.min(u,v[1],M[1],_[1]);for(let[L,I]of[[S,w],[w,y],[y,S]]){let C=Math.min(L,I)*65536+Math.max(L,I);h.set(C,[...h.get(C)||[],E.map(P=>P/N)])}}let d=[];for(let[m,S]of h)S.length===2&&S[0][0]*S[1][0]+S[0][1]*S[1][1]+S[0][2]*S[1][2]<.5&&d.push([Math.floor(m/65536),m%65536]);let f=[...new Set(d.flat())],p=new Set(f.filter(m=>{let S=l(m);return S[1]>u+.36&&(S[1]>u+.45||Math.abs(S[0])>.1)&&!f.some(w=>o(w)!==o(m)&&c(l(w),S)<.012)})),x=d.filter(([m,S])=>p.has(m)||p.has(S)).map(([m,S])=>[l(m),l(S)]),g=new Float32Array(s);for(let m=0;m<s;m++){let S=l(m),w=9;for(let[y,v]of x){let M=v.map((b,T)=>b-y[T]),_=Math.max(0,Math.min(1,M.reduce((b,T,E)=>b+T*(S[E]-y[E]),0)/(M.reduce((b,T)=>b+T*T,0)||1)));w=Math.min(w,c(S,y.map((b,T)=>b+M[T]*_)))}g[m]=w}return Mf.set(e,g),g}function KM(n,e,t){let i=n.geometry,s=m0(e,n.name)||[(i.userData.full||i.index).array],r=i.attributes.position.count,a=new Map,o=f=>t[f*2]>=.5?f:(a.has(f)||a.set(f,r+a.size),a.get(f)),l=s.map(f=>{let p=Array.from(f);for(let x=0;x<p.length;x+=3){let g=[t[p[x]*2],t[p[x+1]*2],t[p[x+2]*2]];if(Math.max(...g)-Math.min(...g)>.5)for(let m=0;m<3;m++)p[x+m]=o(p[x+m])}return p}),c=YM(n,e),h=new Ot,u=[...Array(r).keys(),...a.keys()];for(let f of["position","normal","skinIndex","skinWeight"]){let p=i.attributes[f],x=new p.array.constructor(u.length*p.itemSize);u.forEach((g,m)=>{for(let S=0;S<p.itemSize;S++)x[m*p.itemSize+S]=p.array[g*p.itemSize+S]}),h.setAttribute(f,new wt(x,p.itemSize,p.normalized))}let d=new Float32Array(u.length*2);return u.forEach((f,p)=>{d[p*2]=t[f*2]+(p>=r?1:0),d[p*2+1]=t[f*2+1]}),h.setAttribute("uv",new wt(d,2)),h.setAttribute("aEdge",new wt(Float32Array.from(u,f=>c[f]),1)),mf(h,l),h}function ZM(n){let e=qn(n.key+"look")>>>0,t=[0,1,1,2,2,3,3,4,6,8][e%10],i=t>=6?[0,1][(e>>>4)%2]:[0,1,1,2,3,4,5,6][(e>>>4)%8];return{tone:t,skin:JM[t],hair:$M[i],style:[2,2,3,4,10,3,13,4][(e>>>8)%8],beard:[0,0,0,1,1,2,5][(e>>>12)%7]}}var JM=["#f6dcc6","#efcdb0","#e6bd99","#dcac84","#c9966b","#b47d55","#9a6443","#7d4e33","#5f3a26","#47291b"],$M=["#16110e","#2b1d15","#43301f","#5e4129","#7f5a37","#a8804e","#cfa96a"];function H0(n,e){let t=n?n.tone:2,i=t>=6?[1,1,3]:t>=4?[3,5,2]:[0,2,4,5,3];return i[e%i.length]}async function qf(n){let e=Df[n.body],t=Ec(e.scene);n.look=n.look||ZM(n);let i=Wm(e.scene,n.body);n.parts=[],n.skel=null;let s=new An;s.add(t),kt.add(s);let r=n.kit,a=n.role==="L";t.traverse(v=>{if(!v.isMesh)return;let M=v.name;v.isSkinnedMesh&&/^body$|t_shirt|short|jeans/.test(M)&&(v.geometry=l0(v,n.body,o0(n.build))),v.castShadow=/^body$|t_shirt|short|jeans|shoes|^hair/.test(M),v.receiveShadow=!0,v.frustumCulled=!1,gf(v,n),v.isSkinnedMesh&&(n.skel=n.skel||v.skeleton,v.skeleton=n.skel),/^teeth$|^tongue$/.test(M)?v.visible=!1:M==="eyelashes"?n.parts.push([v,0]):/^eyes$|^brows$/.test(M)&&n.parts.push([v,1]),/t_shirt/.test(M)||(/short|jeans/.test(M)?v.material=new Rt({color:r.shorts,roughness:.75}):/shoes/.test(M)?(v.material=v.material.clone(),v.material.color=new Ce(n.pants&&n.kit&&n.kit.pattern==="ref"?724242:n.team?3159100:15922424)):M==="body"?v.material=qm(n.look,i,qn(n.key)):M==="eyes"?(v.material=v.material.clone(),v.material.emissive=new Ce(16777215),v.material.emissiveMap=v.material.map,v.material.emissiveIntensity=.16,v.material.roughness=.25):M==="brows"&&(v.material=v.material.clone(),v.material.color=new Ce(n.look.hair).multiplyScalar(.7)))}),t.updateMatrixWorld(!0);let o=t.getObjectByName("body"),l=Oc(o),c=o.matrixWorld.clone(),h=-1e9,u=1e9;for(let v=1;v<l.length;v+=3)h=Math.max(h,l[v]),u=Math.min(u,l[v]);t.traverse(v=>{if(v.isSkinnedMesh&&/shoes/.test(v.name)){let M=Oc(v);for(let _=1;_<M.length;_+=3)u=Math.min(u,M[_])}});let d=n.height/(h-u);t.scale.setScalar(d),t.position.y=-u*d,t.updateMatrixWorld(!0);for(let v of Km(t,o,n.look,i))v.castShadow=!!v.userData.hair,gf(v,n);let f=t.getObjectByName("spine_03"),p=new F;f.getWorldPosition(p),t.traverse(v=>{if(!v.isSkinnedMesh||!/t_shirt/.test(v.name))return;let M=Oc(v),_=M.length/3,b=1e9,T=-1e9,E=0,N=0;for(let q=0;q<_;q++){let ue=M[q*3+1];b=Math.min(b,ue),T=Math.max(T,ue);let W=Math.hypot(M[q*3]-p.x,M[q*3+2]-p.z);Math.abs(ue-p.y)<.06*d&&W<.25*d&&(E+=W,N++)}let L=2*Math.PI*(N?E/N:.15*d),I=T-b,C=new Float32Array(_*2);for(let q=0;q<_;q++){let ue=Math.atan2(M[q*3]-p.x,-(M[q*3+2]-p.z));C[q*2]=.5-ue/(2*Math.PI),C[q*2+1]=(M[q*3+1]-b)/I}v.geometry=KM(v,n.body,C);let P=r.sharp&&ys!==na.low?2048:1024,B=P/2,z=P/L/(B/I),ie="#"+new Ce(a?r.lib:r.jersey).getHexString(),Z=(a?r.libNum||r.libInk:r.num||r.ink)||"#ffffff",Q=q=>(1-(q-b)/I)*B,Y=ur(P,B,q=>{q.fillStyle=ie,q.fillRect(0,0,P,B);let ue=(a?r.libPattern:r.pattern)||"plain",W=(a?r.libTrim:r.trim)||Z,se=B/I,X=Q(p.y),ee=(O,V,j,fe)=>{for(let de of[0,P,-P])q.fillRect(O*P+de,V,j,fe)};if(q.fillStyle=W,ue==="v")for(let O=0;O<14;O++)ee(O/14+1/28-.012,0,.024*P,B);else if(ue==="h")ee(0,X-.055*d*se,P,.11*d*se);else if(ue==="hoops")for(let O=0;O<4;O++)ee(0,X+(.02+O*.11)*d*se,P,.05*d*se);else if(ue==="half")ee(0,0,P/2,B);else if(ue==="side")for(let O of[.25,.75])ee(O-.035,0,.07*P,B);else if(ue==="ref"){for(let O of[.25,.75])ee(O-.008,0,.016*P,B);q.fillRect(0,0,P,.05*d*se),q.fillStyle=ie,q.fillRect(0,.05*d*se-Math.max(2,.006*d*se),P,Math.max(2,.006*d*se)),q.fillStyle=W;for(let O of[0,P]){let V=.075*P+O,j=Q(p.y-.1*d),fe=.05*d*se*z,de=.065*d*se;q.beginPath(),q.moveTo(V-fe/2,j-de/2),q.lineTo(V+fe/2,j-de/2),q.lineTo(V+fe/2,j+de*.1),q.lineTo(V,j+de/2),q.lineTo(V-fe/2,j+de*.1),q.closePath(),q.fill(),q.strokeStyle="#e5c34a",q.lineWidth=Math.max(1.5,.004*d*se),q.stroke(),q.fillStyle="#e5c34a",q.beginPath(),q.arc(V,j-de*.02,fe*.18,0,Math.PI*2),q.fill(),q.fillStyle=W}}else if(ue==="sash")for(let O of[0])for(let V of[0,P,-P]){q.beginPath();let j=O*P+V;q.moveTo(j-.12*P,0),q.lineTo(j-.05*P,0),q.lineTo(j+.13*P,B),q.lineTo(j+.06*P,B),q.closePath(),q.fill()}let te=Z;if(String(n.num)!==""&&!["plain","side","ref"].includes(ue)){let O=(V,j,fe,de)=>{let Re=de*d*se*z,Ge=Q(p.y+j*d),Ke=Q(p.y+fe*d)-Ge,Ne=.035*d*se;q.fillStyle=ie;for(let ke of[0,1,-1]){let Te=(V+ke)*P-Re/2;q.beginPath(),q.roundRect(Te,Ge,Re,Ke,[Ne*z,Ne*z,Ne*z,Ne*z].map(rt=>Math.min(rt,Ke/2))),q.fill()}};ue!=="sash"&&O(.5,.092,-.25,.3),(ue==="v"||ue==="hoops")&&O(0,.022,-.158,.24)}let D=(O,V,j,fe,de,Re,Ge)=>{let Ke=fe*d*(B/I),Ne=Re*d*(B/I);for(let ke of[0,1,-1])q.save(),q.translate((V+ke)*P,Q(j)),q.scale(z,1),q.font=de+" "+Ke+'px "Barlow Condensed",system-ui,Arial',q.textAlign="center",q.textBaseline="middle",ue!=="plain"&&ue!=="side"&&ue!=="ref"&&(q.lineWidth=Ke*(V===0?.3:.14),q.strokeStyle=ie,q.lineJoin="round",q.strokeText(O,0,0,Ne)),q.fillStyle=Ge||te,q.fillText(O,0,0,Ne),q.restore()};String(n.num)!==""&&(D(n.name.toUpperCase(),.5,p.y+.048*d,.062,700,.27),D(String(n.num),.5,p.y-.085*d,.2,800,.3),D(String(n.num),0,p.y-.095*d,.1,800,.2),r.sponsor&&(D(r.sponsor.toUpperCase(),0,p.y-.012*d,.05,700,.25),D(r.sponsor.toUpperCase(),.5,p.y-.215*d,.04,700,.24)))});if(r.crest&&String(n.num)!==""){let q=new Image;q.onload=()=>{let ue=Y.userData.canvas.getContext("2d"),W=.07*d*(B/I),se=W*1.06*z;for(let X of[0,1])ue.drawImage(q,(.078+X)*P-se/2,Q(p.y+.062*d)-W/2,se,W);Y.needsUpdate=!0},q.src=r.crest}Y.wrapS=Hn,Y.anisotropy=8,v.material=Zm(Y,(a?r.libTrim:r.trim)||Z)}),t.updateMatrixWorld(!0);let x=v=>(v-t.position.y)/d;{let v=null,M=null;if(t.traverse(_=>{_.isSkinnedMesh&&/short|jeans/.test(_.name)&&(/_ext/.test(_.name)?M=_:v=_)}),M&&(M.visible=!n.pants),v&&(!M||n.pants)){let _=Oc(v),b=1e9;for(let L=1;L<_.length;L+=3)b=Math.min(b,_[L]);let T=x(b),E=T-.15;if(n.pants){let L=new F;t.getObjectByName("foot_l").getWorldPosition(L),E=x(L.y)+.07}let N=vf(o,l,(L,I,C)=>Math.abs(L)<.32?.016:!1,.016,v.material,{lo:E,hi:T+.05,M:c});t.add(N)}}if(n.collar){let v=new F;t.getObjectByName("neck_01").getWorldPosition(v);let M=v.x/d,_=x(v.y),b=v.z/d,T=new Rt({color:n.collar,roughness:.7,side:Zt});t.add(vf(o,l,(E,N,L)=>Math.hypot(E-M,L-b)<.11?.02:!1,.02,T,{lo:_-.03,hi:_+.035,M:c}))}let g=new Rt({color:1316380,roughness:.65}),m=["l","r"].map(v=>t.getObjectByName("kneepad_"+v));if(m[0]&&m[1])for(let v of m)v.visible=!n.pants,v.material=g;else if(!n.pants)for(let v of["l","r"]){let M=new F;t.getObjectByName("calf_"+v).getWorldPosition(M);let _=M.x/d,b=x(M.y),T=vf(o,l,(E,N,L)=>Math.abs(E-_)<.14?.018:!1,.018,g,{lo:b-.1,hi:b+.085,M:c});t.add(T)}t.updateMatrixWorld(!0);{let v=1e9;n.footD=[];for(let _ of["l","r"]){let b=new F,T=new F;t.getObjectByName("foot_"+_).getWorldPosition(b),t.getObjectByName("ball_"+_).getWorldPosition(T),v=Math.min(v,b.y);let E=T.sub(b).normalize();n.footD.push([E.z,E.y,-E.x])}n.footY=v;let M=_=>{let b=new F;return t.getObjectByName(_).getWorldPosition(b),b};n.Lt=M("thigh_l").distanceTo(M("calf_l")),n.Ls=M("calf_l").distanceTo(M("foot_l")),n.hipW=Math.abs(M("thigh_l").x-M("thigh_r").x)/2,n.pelvisH=M("pelvis").y,n.armL=M("upperarm_l").distanceTo(M("lowerarm_l"))+M("lowerarm_l").distanceTo(M("hand_l")),n.shW=M("upperarm_l").distanceTo(M("upperarm_r"))/2,n.Lu=M("upperarm_l").distanceTo(M("lowerarm_l")),n.Lf=M("lowerarm_l").distanceTo(M("hand_l"))}n.fingers=[];for(let v of["thumb","index","middle","ring","pinky"])for(let M of["01","02","03"])for(let _ of["l","r"]){let b=t.getObjectByName(v+"_"+M+"_"+_);b&&n.fingers.push([b,b.quaternion.clone(),v==="thumb"])}let S=new Za(t),w={};for(let v of qM(n.body,t)){let M=S.clipAction(v);M.play(),M.enabled=!0,M.setEffectiveWeight(0),w[v.name]=M}let y=v=>t.getObjectByName(v);Object.assign(n,{wrap:s,root:t,mixer:S,acts:w,w:{},bones:{ua:[y("upperarm_l"),y("upperarm_r")],la:[y("lowerarm_l"),y("lowerarm_r")],ha:[y("hand_l"),y("hand_r")],sp2:y("spine_02"),sp3:y("spine_03"),spine:[y("spine_01"),y("spine_02"),y("spine_03")],neck:y("neck_01"),head:y("Head"),pelvis:y("pelvis"),fing:[y("middle_01_l"),y("middle_01_r")],thumb:[y("thumb_01_l"),y("thumb_01_r")],clav:[y("clavicle_l"),y("clavicle_r")],th:[y("thigh_l"),y("thigh_r")],ca:[y("calf_l"),y("calf_r")],ft:[y("foot_l"),y("foot_r")],ball:[y("ball_l"),y("ball_r")]},armW:0,armPose:null,ik:{},lt:null,vx:0,vz:0,loco:0,k:d}),n.bones.head.scale.setScalar(c0(n.height))}var Gt={set:n=>[[.36,.8,.42*n],[.42,.66,-.62*n]],setRel:n=>[[.42,.88,.2*n],[.5,.86,.05*n]],block:n=>[[.34,.94,.08*n],[.45,.89,.02*n]],bready:n=>[[.55,-.15,.45*n],[.3,.94,-.08*n]],swingup:n=>[[.62,.78,.08*n],[.6,.8,.05*n]],runback:n=>[[-.72,-.66,.18*n],[-.8,-.55,.15*n]],cock:n=>n>0?[[-.42,.72,.55],[-.82,.2,-.5]]:[[.55,.83,-.12],[.6,.8,-.05]],load:n=>n>0?[[-.42,.72,.55],[-.82,.2,-.5]]:[[.55,.83,-.12],[.6,.8,-.05]],hit:n=>n>0?[[.3,.95,.1],[.45,.89,.05]]:[[.55,-.1,-.45],[.75,.2,-.6]],follow:n=>n>0?[[.55,-.62,-.3],[.35,-.85,-.42]]:[[.25,-.9,-.25],[.75,-.25,.4]],tipload:n=>n>0?[[.25,.96,.12],[.35,.75,-.1]]:[[.5,.86,-.12],[.55,.83,-.05]],tip:n=>n>0?[[.3,.95,.1],[.4,.92,.02]]:[[.5,.5,-.3],[.6,.6,-.2]],dig:n=>[[.62,-.72,.28*n],[.86,-.42,-.3*n]],digD:n=>[[.62,-.72,.28*n],[.86,-.42,-.3*n]],digS:n=>[[.62,-.72,.28*n],[.86,-.42,-.3*n]],lunge:n=>[[.78,-.55,.22*n],[.95,-.22,-.12*n]],defready:n=>[[.22,-.52,.82*n],[.62,-.3,.72*n]],deff:n=>[[.4,-.87,.3*n],[.72,-.6,.1*n]],ready:n=>[[.45,-.82,.35*n],[.85,.1,.15*n]],tossR:n=>n>0?[[.45,.88,.12],[.4,.91,.05]]:[[.1,-.98,-.15],[.3,-.9,0]],toss:n=>n>0?[[-.35,.42,.84],[-.15,.97,-.2]]:[[.45,.88,-.1],[.4,.91,0]],cheer:n=>[[.12,.96,.25*n],[.08,.98,.15*n]],five:n=>n>0?[[.6,.76,.25],[.52,.85,-.08]]:[[.05,-.98,.18*n],[.3,-.94,.1*n]],fiveUp:n=>n>0?[[.12,.6,.79],[-.25,.96,.1]]:[[.05,-.98,.18*n],[.3,-.94,.1*n]],...ff,huddle:n=>[[.38,.1,.92*n],[.5,-.15,.85*n]],handsIn:n=>[[.82,-.3,.2*n],[.9,.05,-.42*n]],handsUp:n=>[[.12,.96,.25*n],[.08,.98,.15*n]],clapO:n=>[[.4,-.6,.7*n],[.85,.3,.42*n]],clapC:n=>[[.45,-.62,.64*n],[.6,.42,-.68*n]],setLoad:n=>[[.3,.52,.5*n],[.36,.68,-.64*n]],rise:n=>[[.55,-.83,.15*n],[.3,-.95,.05*n]],dive:n=>[[.9,.35,.15*n],[.95,.25,.05*n]],shakeR:n=>n>0?[[.3,-.3,.9],[.42,-.05,.9]]:[[.05,-.98,-.15],[.2,-.97,-.1]],jholds:n=>[[.6,-.75,.25*n],[.75,.45,-.45*n]],jtoss:n=>n>0?[[.62,.78,.12],[.6,.8,.02]]:[[-.25,-.92,-.12*n],[-.2,-.95,0]],holdball:n=>n>0?[[.25,.55,.8],[.15,.95,-.25]]:[[.45,-.85,.1*n],[.95,.2,-.2*n]],floattoss:n=>n>0?[[-.3,.4,.87],[-.62,.72,-.3]]:[[.45,.88,-.1],[.4,.91,0]],floathit:n=>n>0?[[.45,.88,.05],[.55,.83,0]]:[[.3,-.9,-.2*n],[.4,-.9,0]],floatfol:n=>n>0?[[.75,-.4,0],[.85,-.3,0]]:[[.2,-.95,.15*n],[.3,-.94,.1*n]],dive2:n=>[[.9,.35,.15*n],[.95,.25,.05*n]]},Je=new F,Jt=new F,cr=new F,y0=new F,Kc=new xt,Zc=new xt,la=new xt;function ht(n,e,t,i){if(i<=.001)return;n.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!1,!1),n.getWorldPosition(Je),e.getWorldPosition(Jt),cr.subVectors(Jt,Je).normalize(),y0.copy(t).normalize(),Kc.setFromUnitVectors(cr,y0),n.getWorldQuaternion(Zc);let s=Kc.multiply(Zc);n.parent.getWorldQuaternion(la),la.invert();let r=la.multiply(s);n.quaternion.slerp(r,i),n.updateMatrixWorld(!0)}var po=new F,v0=new F,kc=new F,nr=new F,M0=new F;function ca(n,e,t,i,s){lr(n.bones.th[e],n.bones.ca[e],n.bones.ft[e],n.Lt,n.Ls,t,i,s)}function lr(n,e,t,i,s,r,a,o){n.getWorldPosition(po),nr.subVectors(r,po);let l=nr.length();l=Be(l,Math.abs(i-s)+.001,(i+s)*.999),nr.normalize();let c=(i*i-s*s+l*l)/(2*l),h=Math.sqrt(Math.max(0,i*i-c*c));M0.copy(a).addScaledVector(nr,-a.dot(nr)).normalize(),kc.copy(po).addScaledVector(nr,c).addScaledVector(M0,h),v0.copy(po).addScaledVector(nr,l),ht(n,e,cr.subVectors(kc,po).clone(),o),e.getWorldPosition(kc),ht(e,t,cr.subVectors(v0,kc).clone(),o)}function Wc(n,e,t,i,s){if(s<=.001)return;n.getWorldPosition(Je),t.getWorldPosition(Jt);let r=Jt.sub(Je);r.addScaledVector(e,-r.dot(e));let a=i.clone().addScaledVector(e,-i.dot(e));if(r.lengthSq()<1e-8||a.lengthSq()<1e-8)return;r.normalize(),a.normalize();let o=Math.atan2(e.dot(new F().crossVectors(r,a)),r.dot(a));On(n,e,o*s)}function On(n,e,t){if(Math.abs(t)<1e-4)return;n.getWorldQuaternion(Zc),Kc.setFromAxisAngle(e,t);let i=Kc.multiply(Zc);n.parent.getWorldQuaternion(la),la.invert(),n.quaternion.copy(la.multiply(i)),n.updateMatrixWorld(!0)}var Qe=(n,e)=>{let t=n.face,i=Math.cos(t),s=-Math.sin(t),r=Math.sin(t),a=Math.cos(t);return new F(e[0]*i+e[2]*r,e[1],e[0]*s+e[2]*a)},Ct=new F(0,1,0);function jM(n,e,t){return Ff(n,e,t)}var Jc={deff:{lean:.72,c:.95,wd:.38,st:.04,aL:[.55,.2,.9],aR:[.55,.2,.9],kick:0,fc:.45,sp:.2,wr:.3},defready:{lean:.42,c:.62,wd:.2,aL:[.55,.95,.45,-.4],aR:[.55,.95,.45,-.4],kick:0,fc:.3,sp:.35,wr:.2},lunge:{lean:.72,c:.88,wd:.22,st:.6,aL:[1,-.14,.04],aR:[1,-.14,.04],kick:0,fc:.12,sp:0,wr:-1.2},digS:{lean:.5,c:.7,wd:.3,st:.2,aL:[1,-.14,.04],aR:[1,-.14,.04],kick:0,fc:.12,sp:0,wr:-1.2},dive2:{lean:.12,c:.05,bp:1.32,dr:.74,aL:[2.95,.22,.08],aR:[2.95,.22,.08],kick:.1,fc:.1,sp:.25,wr:2.6},rise:{lean:.35,c:.85,bp:.55,dr:.28,aL:[1.25,.35,.35],aR:[1.25,.35,.35],kick:0,fc:.2,sp:.3,wr:.6},tipload:{lean:-.15,c:.08,aL:[2.6,.15,.3],aR:[2.85,.12,.75,.2],kick:.35,fc:.3,sp:.45,wr:2.9,tw:-.25},tip:{lean:.05,c:.1,aL:[2.2,.2,.4],aR:[3.05,.08,.05,.1],kick:.3,fc:.15,sp:.5,wr:3.2,tw:.1},jholds:{lean:.05,c:.1,aL:[1.05,.05,1.15,.6],aR:[1.05,.05,1.15,.6],kick:0,fc:.55,sp:.3,wr:1.3},jtoss:{lean:.02,c:.15,aL:[.5,.2,.6],aR:[2.45,.15,.2],kick:0,fc:.1,sp:.25,wr:2.9},holdball:{lean:.05,c:.1,aL:[1.05,.05,1.15,.6],aR:[1.05,.05,1.15,.6],kick:0,fc:.55,sp:.3,wr:1.3},floattoss:{lean:-.05,c:.12,st:.2,aL:[2.3,.1,.25],aR:[2.2,.85,1.95,.35],kick:0,fc:.15,sp:.3,wr:2.7,tw:-.45},floathit:{lean:.12,c:.1,st:.42,aL:[1,.25,.9],aR:[2.65,.1,.04],kick:0,fc:.05,sp:.15,wr:3.1,tw:.15},floatfol:{lean:.18,c:.12,st:.42,aL:[.8,.25,.9],aR:[2.25,.1,.06],kick:0,fc:.1,sp:.15,wr:3,tw:.12},swingup:{lean:-.1,c:.05,aL:[2.8,.2,.3],aR:[2.95,.2,.3],kick:.1,fc:.2,sp:.2,wr:2.6},cock:{lean:-.32,c:.1,aL:[2.75,.12,.15],aR:[2.3,.9,2,.4],kick:.45,fc:.25,sp:.2,wr:2.6,tw:-.62},follow:{lean:.55,c:.3,aL:[.9,-.1,1.4],aR:[.7,-.35,.35],kick:.25,fc:.3,sp:.1,wr:1.2,tw:.5},tossR:{lean:-.05,c:.18,aL:[.5,.2,.6],aR:[2.45,.15,.2],kick:0,fc:.1,sp:.25,wr:2.9},bready:{lean:.12,c:.32,aL:[1.75,.25,1.75],aR:[1.75,.25,1.75],kick:0,fc:.15,sp:.3,wr:2.4},setRel:{lean:-.1,c:.06,aL:[2.8,.25,.35,.45],aR:[2.8,.25,.35,.45],kick:0,fc:.15,sp:.45,wr:2.7},walk:{lean:.03,c:.05,aL:[0,0,0],aR:[0,0,0],kick:0,fc:.45,sp:0,wr:0},shakeR:{lean:.05,c:.06,aL:[0,0,0],aR:[0,0,0],kick:0,fc:.45,sp:0,wr:0},stand:{lean:.05,c:.08,aL:[.1,.12,.25],aR:[.1,.12,.25],kick:0,fc:.45,sp:.05,wr:0},ready:{lean:.38,c:.42,aL:[.55,.2,.9],aR:[.55,.2,.9],kick:0,fc:.55,sp:.1,wr:.3},digD:{st:.08,lean:.5,c:.9,wd:.38,aL:[1.05,-.12,.05],aR:[1.05,-.12,.05],kick:0,fc:.12,sp:0,wr:-1.2},dig:{st:.3,lean:.5,c:.66,aL:[1.05,-.12,.05],aR:[1.05,-.12,.05],kick:0,fc:.12,sp:0,wr:-1.2},dive:{st:.8,lean:1,c:.55,aL:[1.6,.3,.05],aR:[1.6,.3,.05],kick:.6,fc:.1,sp:.05,wr:-1.2},set:{lean:-.08,c:.22,aL:[2.68,.44,1.5,.9],aR:[2.68,.44,1.5,.9],kick:0,fc:.65,sp:.55,wr:2.3},block:{lean:-.04,c:.05,aL:[3,.06,.08],aR:[3,.06,.08],kick:0,fc:.05,sp:.45,wr:3.1},load:{lean:-.25,c:.35,aL:[2.5,.2,.4],aR:[3.6,.25,1.5],kick:.5,fc:.2,sp:.2,wr:2.6,tw:-.55},hit:{lean:.12,c:.12,aL:[1.6,.2,.6],aR:[2.95,.15,.05],kick:.35,fc:.15,sp:.15,wr:3.1,tw:.3},runback:{lean:.45,c:.45,aL:[-.9,.15,.3],aR:[-.9,.15,.3],kick:0,fc:.45,sp:.05,wr:0},toss:{lean:-.12,c:.2,aL:[2.9,.15,.1],aR:[3.5,.3,1.3],kick:0,fc:.25,sp:.2,wr:2.9,tw:-.4},cheer:{lean:-.1,c:.1,aL:[2.9,.7,.2],aR:[2.9,.7,.2],kick:0,fc:1.55,sp:0,wr:1.5}};Object.assign(Jc,{five:{lean:.05,c:.12},fiveUp:{lean:0,c:.16},hips:{lean:.16,c:.04},huddle:{lean:.45,c:.32,wd:.1},handsIn:{lean:.55,c:.38,wd:.1},handsUp:{lean:-.08,c:.1},clap:{lean:.12,c:.12,wd:.1}});Object.assign(Jc,jm);var QM=n=>Jc[n]||Jc.ready;function eS(n,e,t){let i=t.tuck||0,s=(t.st||0)*(e<0?1:-.55),r=n+(e>0?(t.kick||0)*.6:(t.kick||0)*.2)+i*.55+s+(t.sh||0)*e,a=Math.max(.05,2*n+i+(s>0?s*.9:0)),o=.06+(t.wd||0)*.6;return[[Math.sin(r),-Math.cos(r),o*e],[Math.sin(r-a),-Math.cos(r-a),.03*e]]}var S0=new xt,b0=new xt,tS=new F(1,0,0),w0=new F;function nS(n,e,t){let i=e.clone().normalize();{let x=Qe(n,[1,0,0]),g=Qe(n,[0,0,1]),m=i.dot(x),S=i.dot(g),w=i.y,y=Be(S,-.05,.05);i.copy(x).multiplyScalar(Math.max(.3,m)).addScaledVector(g,y).addScaledVector(Ct,w).normalize()}let s=new F,r=new F;n.bones.ua[0].getWorldPosition(s),n.bones.ua[1].getWorldPosition(r);let a=r.clone().sub(s).normalize(),o=new F(i.x,0,i.z).normalize();for(let x=0;x<2;x++){let g=x?1:-1;ht(n.bones.clav[x],n.bones.ua[x],a.clone().multiplyScalar(g).addScaledVector(o,.55).addScaledVector(Ct,.05).normalize(),t*.9)}n.bones.ua[0].getWorldPosition(s),n.bones.ua[1].getWorldPosition(r);let l=s.clone().add(r).multiplyScalar(.5),c=s.distanceTo(r)/2,h=n.Lu+n.Lf;i.addScaledVector(a,-i.dot(a)*.9).normalize();let u=new F().crossVectors(a,i).normalize(),d=(.985*h)**2,f=1e9;for(let x of[s,r]){let g=i.dot(x.clone().sub(l)),m=g*g-(c*c-d);m>0&&(f=Math.min(f,g+Math.sqrt(m)))}f>1e8&&(f=Math.sqrt(Math.max(.01,d-c*c)));let p=l.clone().addScaledVector(i,f);for(let x=0;x<2;x++){let g=x?1:-1,m=p.clone().addScaledVector(a,.022*g).addScaledVector(u,x?.01:-.01);lr(n.bones.ua[x],n.bones.la[x],n.bones.ha[x],n.Lu,n.Lf,m,u.clone().negate().addScaledVector(a,.25*g).normalize(),t);let S=i.clone().multiplyScalar(.9).addScaledVector(u,-.25).addScaledVector(a,-.22*g).normalize();ht(n.bones.ha[x],n.bones.fing[x],S,t),n.bones.ha[x].getWorldPosition(Je),n.bones.fing[x].getWorldPosition(Jt);let w=Jt.clone().sub(Je).normalize();Wc(n.bones.ha[x],w,n.bones.thumb[x],u.clone().addScaledVector(i,.5).addScaledVector(a,-.2*g).normalize(),t)}}var Fn=(n,e,t)=>n.map((i,s)=>i.map((r,a)=>Pe(r,e[s][a],t))),Sf=n=>1.15+.08*n;function iS(n,e,t,i,s,r){let a=jM(n,e,t),o=0,l=null,c=0;if(e&&e.jump)for(let[D,O,V]of e.jump){let j=V<.2?.12:.28;if(t>=D-j&&t<D&&(l="pre",c=(t-(D-j))/j),t>=D&&t<=O){let fe=(t-D)/(O-D);o=V*4*fe*(1-fe),l="air",c=fe}t>O&&t<O+(V<.2?.15:.35)&&(l="land",c=(t-O)/(V<.2?.15:.35))}for(let[D,O]of Ss)n.team===O&&!l&&t<Ht&&t>D-.2&&t<D-.02&&(o=Math.max(o,.07*Math.sin((t-(D-.2))/.18*Math.PI)));let h=e&&e.dive&&e.dive.find(D=>t>=D[0]&&t<D[1]),u=0,d=null;if(h){let D=t-h[0],O=Math.max(.35,h[1]-h[0]-.62),V=1.36;if(D<.3)u=V*mt(D/.3),d="fall";else if(D<.62)u=V,d="slide";else{let j=Be((D-.62)/O,0,1);u=V*(1-mt(Be(j*1.15,0,1))),d="rise"}a=d==="rise"?"rise":"dive"}n.th=Pe(n.th||0,u,Math.min(1,i*20)),!h&&n.th<.01&&(n.th=0);let f=n.th>.02,p=Math.hypot(n.vx,n.vz),x=Math.cos(n.face),g=-Math.sin(n.face),m=n.vx*x+n.vz*g,S=a==="walk"||a==="shakeR",w=f?0:Be(S?(p-.15)/.45:(p-.7)/2.2,0,1);if(!S&&p>.3&&p<3.4){let D=1-Math.min(1,Math.abs(m)/p);w*=1-.85*D*Be((3.4-p)/.8,0,1)}let y={},v=(D,O)=>{y[D]=(y[D]||0)+O},M=e&&e.acl&&e.acl.find(D=>yo[D[1]]&&t>=D[0]&&t<(D[2]??D[0])+yo[D[1]].duration)||null;if(M&&ut[M[1]]&&o<=0&&t-(M[2]??M[0])>ut[M[1]].t+.3&&(M[3]||Math.hypot(n.vx,n.vz)>1)&&(M[3]=1,M=null),M)v(M[1],1);else if(l==="air"&&(a==="cheer"||a==="handsUp"))v("NinjaJump_Idle_Loop",1);else if(l||f)v("Idle_Loop",1);else{if(w>.02){let D=S?1:Math.pow(Be(p/(Sf(p)*6.4),.2,1),.85);v(S?"Walk_Loop":"Jog_Fwd_Loop",w*D),v("Idle_Loop",w*(1-D))}v(a==="cheer"?"Yes":"Idle_Loop",1-w)}for(let D of new Set([...Object.keys(n.w),...Object.keys(y)])){let O=n.w[D]||0,V=y[D]||0,j=Pe(O,V,Math.min(1,i*(M?40:12)));j<.002&&V===0?delete n.w[D]:n.w[D]=j}n.loco=(n.loco||0)+i*(S?p/1.42:Sf(p))*(m<-.3?-1:1),n.gait={ok:!f&&!l&&!M&&!S&&!h,cad:Sf(p)};let _=yo;for(let D in n.acts){let O=n.acts[D],V=n.w[D]||0;if(O.setEffectiveWeight(V),V<=0)continue;let j=_[D].duration,fe;/^VB_/.test(D)?fe=M&&M[1]===D?Be(t-(M[2]??M[0]),0,j-.001):j-.001:D==="Jog_Fwd_Loop"||D==="Sprint_Loop"||D==="Walk_Loop"?fe=(n.loco%1+1)%1*j:D==="NinjaJump_Idle_Loop"?fe=.3+c*.6:D==="Yes"?fe=(r*.9+n.num*.3)%j:fe=(r*.6+n.num*.37)%j,O.time=fe}n.mixer.update(0);{let D={block:1,bready:.95,set:.62,setRel:1,five:1,fiveUp:1,handsIn:1,handsUp:1,cheer:.95,dive:.95,rise:1,huddle:.95,clap:1,hit:.95,cock:.95,tip:1,tipload:1,swingup:.9,dig:.25,digS:.25};if(!(M&&(n.w[M[1]]||0)>.6)){let O=D[a]??.82;n.fo=Pe(n.fo??O,O,Math.min(1,i*12));for(let[V,j]of n.fingers)V.quaternion.slerp(j,n.fo)}}if(n.wrap.position.set(n.x,0,n.z),n.wrap.rotation.set(0,Math.PI/2+n.face,0),n.wrap.updateMatrixWorld(!0),M&&(n.w[M[1]]||0)>.6){n.pf=[null,null],n.stp=[null,null],n.y=o,n.wrap.position.y=o,n.wrap.updateMatrixWorld(!0);let D=0,O=(V,j)=>{V.getWorldPosition(Je),D=Math.max(D,j-Je.y)};for(let V=0;V<2;V++)O(n.bones.ball[V],.035),O(n.bones.ft[V],n.footY-.01);if(D>5e-4&&(n.wrap.position.y+=D,n.wrap.updateMatrixWorld(!0)),o<=0&&D<=5e-4){let V=9;for(let j=0;j<2;j++)n.bones.ball[j].getWorldPosition(Je),V=Math.min(V,Je.y-.035);V>.002&&(n.wrap.position.y-=Math.min(V,.06),n.wrap.updateMatrixWorld(!0))}/Pass|Dig|Set/.test(M[1])&&(vm(n,i,n.cfE!==M,Qe(n,[1,0,0]),ca),n.cfE=M),(M[1]==="VB_Pass"||M[1]==="VB_Dig")&&_m(n,lr),DS(n,M[1],t-(M[2]??M[0]));return}let b=QM(a),T=b.c,E=b.lean,N={wd:b.wd,st:b.st,kick:0,tuck:0},L=0,I=0;if(a==="set"&&e&&e.pose){let D=e.pose.find(O=>O[2]==="set"&&t>=O[0]&&t<O[1]);D&&(L=Be((t-(D[1]-.38))/.38,0,1),T=Pe(.3,.56,mt(L)),E=Pe(.02,.08,L),N.st=.8,N.wd=.15)}if(a==="setRel"&&e&&e.pose){let D=e.pose.find(O=>O[2]==="setRel"&&t>=O[0]&&t<O[1]);D&&(I=Be((t-D[0])/.18,0,1),T=Pe(.56,0,mt(I)),E=e.bset&&t<e.bset[1]?-.06-.34*mt(I):Pe(.08,.14,mt(I)),N.st=.8,N.wd=.15,l||(o+=.07*Math.sin(I*Math.PI*.5)*Be(1-(t-D[0]-.3)/.2,0,1)))}if(l==="pre"?(T=e.jump.some(D=>D[2]<.2&&t<D[0])?.35:.72,E=T>.5?.42:.15):l==="air"?(N.kick=b.kick||0,N.tuck=a==="block"||a==="bready"?.05:a==="cheer"||a==="handsUp"||a==="five"?.25:.45,T=Math.min(T,.12)):l==="land"&&(T=Pe(.62,T,c),E=Pe(.3,E,c)),a==="dig"||a==="digS"||a==="digD"){let D=(zn.find(V=>V[2]===n.key&&Math.abs(V[0]-t)<.8)||[t+1])[0],O=t-D;a==="digD"?(T=O<0?.9:Pe(.9,.5,mt(Be((O-.1)/.45,0,1))),E=O<0?.5:Pe(.5,.3,mt(Be((O-.1)/.45,0,1))),N.wd=.38,N.st=.08):(T=O<0?.62:Pe(.62,.14,mt(Be(O/.36,0,1))),E=O<0?.32:Pe(.32,.12,mt(Be(O/.36,0,1))),N.wd=.3,N.st=0)}if(a==="dive"){let D=h?t-h[0]:1;T=D<.3?Pe(.78,.12,mt(D/.3)):.12,E=0}a==="rise"&&(T=.85,E=.5);let C=!l&&a!=="dive"?w*(a==="digD"||a==="deff"?.3:1):0;n._mv=w,n._c=T,E=Pe(E,.18,C),n.c=Pe(n.c??T,T,Math.min(1,i*(l||L||I?18:10))),n.torL=Pe(n.torL||0,E,Math.min(1,i*10)),n.legW=Pe(n.legW||0,a==="dive"||l==="air"&&(a==="cheer"||a==="handsUp")?0:1-C,Math.min(1,i*14));for(let D of["wd","st","kick","tuck"])n["o_"+D]=Pe(n["o_"+D]||0,N[D]||0,Math.min(1,i*14));n.torS=Pe(n.torS||0,b.tw||0,Math.min(1,i*12));let P=d==="fall";if(n.th>0||P){S0.setFromAxisAngle(Ct,Math.PI/2+n.face),b0.setFromAxisAngle(tS,n.th),n.wrap.quaternion.copy(S0).multiply(b0);let D=n.th/1.36,O=Pe(n.pelvisH*.62,.17,Math.pow(D,1.1));Fc.set(0,n.pelvisH,0).applyQuaternion(n.wrap.quaternion),n.wrap.position.set(n.x-Fc.x,O-Fc.y,n.z-Fc.z),n.wrap.updateMatrixWorld(!0)}let B=Qe(n,[0,0,1]);On(n.bones.pelvis,B,-n.torL);for(let D of n.bones.spine)On(D,Ct,n.torS/3);let z=a;l==="pre"&&!e.jump.some(D=>D[2]<.2&&t<D[0]+.01)&&(z="runback"),l==="pre"&&(a==="five"||a==="fiveUp")&&(z="fiveUp");let ie=Gt[z];if(z==="huddle"||z==="handsIn"){let D=9;for(let O of Bt)O!==n&&O.team===n.team&&O.wrap.visible&&(D=Math.min(D,Math.hypot(O.x-n.x,O.z-n.z)));(D>1.3||p>.6)&&(ie=null)}a==="set"&&(ie=D=>Fn(Gt.set(D),Gt.setLoad(D),L)),a==="setRel"&&(ie=D=>Fn(Gt.setLoad(D),Gt.setRel(D),I));{let D={swingup:["runback",.1],cock:["swingup",.1],tipload:["swingup",.1],hit:["cock",.05],tip:["tipload",.06],follow:["hit",.16]}[z];if(D&&e&&e.pose){let O=e.pose.find(V=>V[2]===z&&t>=V[0]&&t<V[1]);if(O&&t-O[0]<D[1]){let V=mt((t-O[0])/D[1]),j=Gt[D[0]],fe=Gt[z];ie=de=>Fn(j(de),fe(de),V)}}}if(a==="jtoss"&&e&&e.pose){let D=e.pose.find(O=>O[2]==="jtoss"&&t>=O[0]&&t<O[1]);if(D){let O=mt(Be((t-D[0])/.17,0,1));ie=V=>Fn(Gt.jholds(V),Gt.jtoss(V),O)}}if(a==="floattoss"||a==="floathit"||a==="floatfol"){let D=e.pose.find(O=>O[2]===a&&t>=O[0]&&t<O[1]);if(D){let O=t-D[0];if(a==="floattoss"){let V=mt(Be(O/.28,0,1));ie=j=>Fn(Gt.holdball(j),Gt.floattoss(j),V)}else if(a==="floathit"){let V=mt(Be(O/.15,0,1));ie=j=>Fn(Gt.floattoss(j),Gt.floathit(j),V)}else{let V=mt(Be(O/.25,0,1));ie=j=>Fn(Gt.floathit(j),Gt.floatfol(j),V)}}}if(a==="fist"){let D=.5+.5*Math.sin(t*11);ie=O=>Fn(Gt.fistDn(O),Gt.fistUp(O),D)}else if(a==="roar"){let D=.5+.5*Math.sin(t*7);ie=O=>Fn(Gt.roar(O),Gt.roar2(O),D)}if(a==="clap"){let D=.5+.5*Math.sin(t*13);ie=O=>Fn(Gt.clapO(O),Gt.clapC(O),D)}let Z=["ready","defready","stand","bready","deff"].includes(z),Q=a==="dive"?1:ie?Z?1-w:1:0;if(n.armW=Pe(n.armW,Q,Math.min(1,i*(["hit","follow","block","swingup","runback","five","fiveUp","dive"].includes(z)?22:12))),ie&&a!=="dive"&&(n.armFn=ie),a==="dive"){w0.set(0,1,0).applyQuaternion(n.wrap.quaternion);let D=Qe(n,[1,0,0]),O=h?t-h[0]:1,V=new F(s.p[0],s.p[1],s.p[2]),j=h&&h[3]?h[3]:0,fe=D.clone();fe.y=0,fe.normalize();let de=Ct.clone().negate(),Re=fe.clone().addScaledVector(de,.12);n.bones.head.getWorldPosition(Je),O<.45&&V.distanceTo(Je)<1.8&&(Re=V.clone().sub(Je),Re.y=0,Re.normalize(),Re.y=-.18,Re.normalize());for(let[Te,rt]of[[0,-1],[1,1]]){let It,Pt;j&&rt!==j?(It=de.clone().multiplyScalar(d==="fall"?.35:.8).addScaledVector(fe,.75).addScaledVector(B,.18*rt).normalize(),Pt=fe.clone().multiplyScalar(.85).addScaledVector(de,.2).addScaledVector(B,-.35*rt).normalize()):(It=Re.clone().addScaledVector(B,(j?.04:.07)*rt).normalize(),Pt=Re.clone().addScaledVector(B,(j?0:-.04)*rt).normalize()),ht(n.bones.ua[Te],n.bones.la[Te],It,n.armW),ht(n.bones.la[Te],n.bones.ha[Te],Pt,n.armW),ht(n.bones.ha[Te],n.bones.fing[Te],Pt.clone().addScaledVector(Ct,-.12).normalize(),n.armW),n.bones.ha[Te].getWorldPosition(Je),n.bones.fing[Te].getWorldPosition(Jt),Wc(n.bones.ha[Te],Jt.clone().sub(Je).normalize(),n.bones.thumb[Te],B.clone().multiplyScalar(-rt).addScaledVector(Ct,.3).normalize(),n.armW)}let Ge=w0.clone().negate(),Ke=h&&O<.32?1-mt(O/.32):0,Ne=D.clone();Ne.y=0,Ne.normalize();let ke=Ct.clone().negate();for(let Te=0;Te<2;Te++){let rt=Te?1:-1,It=Ge.clone().addScaledVector(B,.12*rt).normalize(),Pt=Ge.clone().addScaledVector(Ct,.22).addScaledVector(B,.06*rt).normalize();if(Ke>0){let Tt=Te===0?Ne.clone().multiplyScalar(.95).addScaledVector(ke,.3):Ne.clone().multiplyScalar(-.3).addScaledVector(ke,.9),yt=Te===0?ke.clone().addScaledVector(Ne,-.12):Ne.clone().multiplyScalar(-.9).addScaledVector(ke,.3);It.lerp(Tt.addScaledVector(B,.1*rt).normalize(),Ke).normalize(),Pt.lerp(yt.normalize(),Ke).normalize()}if(h&&O>.16&&d!=="rise"){let Tt=mt(Be((O-.16)/.16,0,1));It.lerp(Ne.clone().multiplyScalar(-.95).addScaledVector(ke,.22).addScaledVector(B,.1*rt).normalize(),Tt).normalize()}if(h&&O>.22){let Tt=mt(Be((O-.22)/.2,0,1))*(d==="rise"?0:1);Pt.lerp(Ge.clone().multiplyScalar(.45).addScaledVector(Ct,Te===0?.9:.6).normalize(),Tt).normalize(),It.addScaledVector(B,.08*rt*Tt).normalize()}ht(n.bones.th[Te],n.bones.ca[Te],It,1),ht(n.bones.ca[Te],n.bones.ft[Te],Pt,1),ht(n.bones.ft[Te],n.bones.ball[Te],Ge.clone().addScaledVector(Ct,-.25).normalize(),1);let H=h&&O<.34?1-mt(Be((O-.14)/.2,0,1)):0;if(H>0){n.bones.th[Te].getWorldPosition(Je);let Tt=Je.clone().addScaledVector(Ne,Te===0?.3:-.6).addScaledVector(B,.06*rt);Tt.y=.15,ca(n,Te,Tt,Ne.clone().addScaledVector(Ct,Te===0?.3:-.5).normalize(),H),ht(n.bones.ft[Te],n.bones.ball[Te],Ne.clone().multiplyScalar(Te===0?1:.3).addScaledVector(ke,Te===0?.25:.9).normalize(),H)}}}else if(a==="rise"&&n.armW>.01){let D=Qe(n,[1,0,0]);for(let O=0;O<2;O++){let V=O?1:-1;n.bones.ua[O].getWorldPosition(Je);let j=new F(Je.x,.06,Je.z).addScaledVector(D,.12).addScaledVector(B,.12*V);lr(n.bones.ua[O],n.bones.la[O],n.bones.ha[O],n.Lu,n.Lf,j,B.clone().multiplyScalar(V).addScaledVector(Ct,-.3).negate().multiplyScalar(-1),n.armW)}}else if((a==="dig"||a==="digS"||a==="digD")&&n.armW>.01){let D=(zn.find(fe=>fe[2]===n.key&&Math.abs(fe[0]-t)<.8)||[t+1])[0],O=t-D,V;if(O<-.2)V=[.9,-.44];else if(O<0){let fe=mt((O+.2)/.2);V=[Pe(.9,.89,fe),Pe(-.44,-.46,fe)]}else{let fe=mt(Be(O/.34,0,1));V=a==="digD"?[Pe(.89,.95,fe),Pe(-.46,-.3,fe)]:[Pe(.89,1,fe),Pe(-.46,-.06,fe)]}let j=Qe(n,[V[0],V[1],0]);if(O>-.35&&O<.06){let fe=new F;n.bones.ua[0].getWorldPosition(fe),n.bones.ua[1].getWorldPosition(Jt);let de=fe.add(Jt).multiplyScalar(.5),Re=new F(s.p[0],s.p[1]-.13,s.p[2]).sub(de),Ge=Math.hypot(Re.x,Re.z);Re.y>-.75*Ge&&(Re.y=-.75*Ge),Re.normalize();let Ke=Be((O+.35)/.2,0,1)*Be((.06-O)/.06,0,1);j=j.clone().lerp(Re,Ke).normalize()}nS(n,j,n.armW)}else if(n.armW>.01&&n.armFn)for(let[D,O]of[[0,-1],[1,1]]){let[V,j]=n.armFn(O);ht(n.bones.ua[D],n.bones.la[D],Qe(n,V),n.armW),ht(n.bones.la[D],n.bones.ha[D],Qe(n,j),n.armW)}let Y=0;if(n.bk=Pe(n.bk||0,Y,Math.min(1,i*14)),n.bk>.02)for(let[D,O]of[[0,-1],[1,1]])ht(n.bones.ha[D],n.bones.fing[D],Qe(n,[-.3,.72,-.62*O]),n.bk*.9);if(a==="block"&&n.armW>.01){let D=Qe(n,[1,0,0]),O=new F,V=new F;n.bones.ua[0].getWorldPosition(O),n.bones.ua[1].getWorldPosition(V);let j=O.clone().add(V).multiplyScalar(.5),fe=n.Lu+n.Lf;for(let de=0;de<2;de++){let Re=de?1:-1,Ge=j.clone().addScaledVector(Ct,fe*.8).addScaledVector(D,fe*.55).addScaledVector(B,.13*Re);lr(n.bones.ua[de],n.bones.la[de],n.bones.ha[de],n.Lu,n.Lf,Ge,B.clone().multiplyScalar(Re).addScaledVector(D,-.5),n.armW),n.bones.la[de].getWorldPosition(Je),n.bones.ha[de].getWorldPosition(Jt);let Ke=Jt.clone().sub(Je).normalize();ht(n.bones.ha[de],n.bones.fing[de],Ke.clone().addScaledVector(D,.5).addScaledVector(B,.22*Re).normalize(),n.armW),n.bones.ha[de].getWorldPosition(Je),n.bones.fing[de].getWorldPosition(Jt);let Ne=Jt.clone().sub(Je).normalize();Wc(n.bones.ha[de],Ne,n.bones.thumb[de],B.clone().multiplyScalar(-Re),n.armW)}}if(a==="set"||a==="setRel"){let D=Qe(n,[1,0,0]);n.bones.head.getWorldPosition(Je);let O=e&&e.pose&&e.pose.find(ke=>ke[2]===a&&t>=ke[0]&&t<ke[1]),V=a==="set"&&O?Be((t-O[0])/.28,0,1):1,j=Je.clone().addScaledVector(Ct,.26).addScaledVector(D,.13),fe=new F(s.p[0],s.p[1],s.p[2]),de=fe.distanceTo(j);a==="set"&&de<.5&&j.lerp(fe,Be(1-de/.5,0,1)*.5);let Re=e&&e.bset&&t>=e.bset[0]&&t<e.bset[1],Ge=Ct.clone().multiplyScalar(Re?.85:.93).addScaledVector(D,Re?-.55:.37).normalize(),Ke=a==="setRel"?mt(I):0;if(a==="setRel"){n.bones.ua[0].getWorldPosition(Jt);let ke=new F;n.bones.ua[1].getWorldPosition(ke);let Te=Jt.add(ke).multiplyScalar(.5).addScaledVector(Ge,(n.Lu+n.Lf)*.97).addScaledVector(Ct,.06);j.lerp(Te,Ke)}else j.addScaledVector(Ct,-.05*L);let Ne=(a==="setRel"?1-Be((t-(O?O[0]:t)-.32)/.16,0,1):1)*mt(V);if(n.sk=Pe(n.sk||0,Ne,Math.min(1,i*18)),n.sk>.01){let ke=D.clone().negate();for(let Te=0;Te<2;Te++){let rt=Te?1:-1,It=j.clone().addScaledVector(B,(.085+.09*Ke)*rt).addScaledVector(Ct,-.075*(1-Ke)).addScaledVector(D,-.05*(1-Ke));lr(n.bones.ua[Te],n.bones.la[Te],n.bones.ha[Te],n.Lu,n.Lf,It,B.clone().multiplyScalar(rt).addScaledVector(D,.25).addScaledVector(Ct,.05).normalize(),n.sk);{let H=Ct.clone().multiplyScalar(.85).addScaledVector(B,-.22*rt).addScaledVector(D,.12).normalize(),Tt=Ge.clone().addScaledVector(Re?ke:D,.35).addScaledVector(B,-.08*rt).normalize();ht(n.bones.ha[Te],n.bones.fing[Te],H.lerp(Tt,Ke).normalize(),n.sk)}n.bones.ha[Te].getWorldPosition(Je),n.bones.fing[Te].getWorldPosition(Jt);let Pt=Jt.clone().sub(Je).normalize();Wc(n.bones.ha[Te],Pt,n.bones.thumb[Te],B.clone().multiplyScalar(-rt).addScaledVector(ke,.25*(1-Ke)).addScaledVector(Re?ke:D,.45*Ke).addScaledVector(Ct,.1).normalize(),n.sk)}}}else n.sk=Pe(n.sk||0,0,Math.min(1,i*12));let q=0;n.pf||(n.pf=[null,null]),n.stp||(n.stp=[null,null]);let ue=!!n._reset;if(n._reset=!1,n.legW>.01&&a!=="dive")if(l==="air"){n.pf=[null,null],n.stp=[null,null];for(let[D,O]of[[0,-1],[1,1]]){let[V,j]=eS(n.c,O,{wd:n.o_wd,st:0,kick:n.o_kick,tuck:n.o_tuck});ht(n.bones.th[D],n.bones.ca[D],Qe(n,V),n.legW),ht(n.bones.ca[D],n.bones.ft[D],Qe(n,j),n.legW);let fe=n.footD[D];ht(n.bones.ft[D],n.bones.ball[D],Qe(n,[fe[0]*.6,fe[1]-.5,fe[2]]),n.legW)}}else{q=(n.Lt+n.Ls)*(1-Math.cos(n.c))*n.legW,n.th>0||P?n.wrap.position.y-=0:(n.wrap.position.y=-q,n.wrap.updateMatrixWorld(!0));let D=n.legW<.6||n.th>.3;for(let[O,V]of[[0,-1],[1,1]]){let j=(n.o_st||0)*(V<0?.32:-.12),fe=Qe(n,[.04+j-Math.sin(n.th||0)*.62,0,V*(n.hipW*1.25+(n.o_wd||0)*.3+n.c*.12)]),de=new F(n.x+fe.x,n.footY,n.z+fe.z),Re=de.clone();Re.x+=n.vx*.12,Re.z+=n.vz*.12,(!n.pf[O]||D||ue)&&(n.pf[O]=de.clone(),n.stp[O]=null);let Ge=n.pf[O];if(n.stp[O]){let ke=n.stp[O];ke.u+=i/ke.d,ke.to.copy(Re);let Te=mt(Be(ke.u,0,1));Ge=ke.from.clone().lerp(ke.to,Te),Ge.y+=Math.sin(Math.PI*Be(ke.u,0,1))*ke.h,ke.u>=1&&(n.pf[O]=ke.to.clone(),n.pf[O].y=n.footY,n.stp[O]=null,Ge=n.pf[O])}else{let ke=Math.hypot(n.pf[O].x-de.x,n.pf[O].z-de.z),Te=n.stp[1-O];(ke>.17&&!Te||ke>.5)&&(n.stp[O]={from:n.pf[O].clone(),to:Re.clone(),u:0,d:Be(.2-p*.02,.13,.2),h:.05+Math.min(.06,ke*.12)})}let Ke=Qe(n,[1,0,V*(a==="dig"||a==="digS"?.5:.25)]);ca(n,O,Ge,Ke,n.legW);let Ne=n.footD[O];ht(n.bones.ft[O],n.bones.ball[O],Qe(n,[Ne[0],Ne[1],Ne[2]+V*.15]),n.legW)}}else n.pf=[null,null],n.stp=[null,null];n.y=o,n.th<=0&&!P&&(n.wrap.position.y=-q+o,n.wrap.updateMatrixWorld(!0));{let D=0,O=(V,j)=>{V.getWorldPosition(Je),j-Je.y>D&&(D=j-Je.y,n._nb=V.name)};for(let V=0;V<2;V++)O(n.bones.ball[V],.035),O(n.bones.ft[V],n.footY-.01),O(n.bones.ca[V],.075),O(n.bones.ha[V],a==="dive"||a==="rise"?0:.045);O(n.bones.head,.14),O(n.bones.pelvis,.13),n._need=D,D>5e-4&&(n.wrap.position.y+=D,n.wrap.updateMatrixWorld(!0))}let W=n.lookAt||s.p,se=n.bones.head;se.getWorldPosition(Je),cr.set(W[0]-Je.x,W[1]-Je.y,W[2]-Je.z);let X=(Math.atan2(-cr.z,cr.x)-n.face+Math.PI*3)%(Math.PI*2)-Math.PI;X=Be(X,-1,1),n.lookY=Pe(n.lookY||0,X,Math.min(1,i*8)),On(se,Ct,n.lookY*.6);let ee=n.torL*.6;a==="hips"&&(ee-=.45),b.neck&&(ee+=b.neck),(a==="set"||a==="setRel")&&(ee+=.3),(a==="dig"||a==="digS"||a==="digD")&&(ee+=.2),n.th>0&&(ee+=n.th*.55);let te=n.bones.neck;On(te,B,ee)}var ir=[0,.07,.14,.21,.28,.36,.44,.53,.63,.75],zc=new Map;function sS(n,e){for(let[a,o]of zc)(n-o.t>.35||n<o.t-.01)&&zc.delete(a);let i=Bt.filter(a=>a.wrap.visible&&ft[a.key]).map(a=>{let o=ft[a.key],l=(o.pose||[]).find(x=>n>=x[0]-.15&&n<x[1]),c=zn.some(x=>x[2]===a.key&&x[0]-n>-.2&&x[0]-n<.65),h=c||(o.dive||[]).some(x=>n>x[0]-.3&&n<x[1])||l&&/block|swingup|hit|follow|five|huddle|hands/.test(l[2]),u=!!l&&/block|five|huddle|hands/.test(l[2]),d=ir.map(x=>Yf(o.mv,n+x)),f=a.team===0?1:-1,p=Math.max(0,Math.min(...d.map(x=>(9-x[0])*f))-.6);return{o:a,busy:h,lock:c,tight:u,at:d,net:f,room:p,x:0,z:0}}),s=i.flatMap((a,o)=>i.slice(o+1).map(l=>[a,l]));for(let a=0;a<5;a++)for(let[o,l]of s){let c=l.x-o.x,h=l.z-o.z;if(o.o.team!==l.o.team||o.tight&&l.tight||o.lock&&l.lock)continue;let u=9,d=0;ir.forEach((I,C)=>{let P=Math.hypot(l.at[C][0]-o.at[C][0]+c,l.at[C][1]-o.at[C][1]+h);P<u&&(u=P,d=C)});let f=Math.max(0,d-1),p=Math.min(ir.length-1,d+1),x=l.at[d][0]-o.at[d][0]+c,g=l.at[d][1]-o.at[d][1]+h,m=(l.at[p][0]-o.at[p][0]-l.at[f][0]+o.at[f][0])/(ir[p]-ir[f]),S=(l.at[p][1]-o.at[p][1]-l.at[f][1]+o.at[f][1])/(ir[p]-ir[f]),w=Math.hypot(m,S),y=.6+Be(w/14,0,.35),v=x/(u||1),M=g/(u||1),_=zc.get(o.o.key+"|"+l.o.key);if(w>1.5){let I=(x*m+g*S)/w;if(u>y+Math.abs(I)&&!(_&&u<1.4))continue;v=-S/w,M=m/w,_&&v*_.x+M*_.z<0&&([v,M]=[-v,-M]),u=x*v+g*M;let C=(x-c)*v+(g-h)*M;(_?C<-.22:u<0)&&([v,M,u]=[-v,-M,-u])}else u<.05&&([v,M]=_?[_.x,_.z]:[0,1]);if(u>y)continue;zc.set(o.o.key+"|"+l.o.key,{x:v,z:M,t:n});let b=(y-u)*.8,T=o.lock?0:l.lock?1:o.busy===l.busy?.5:o.busy?0:1,E=b*Math.abs(v),N=Math.max(0,o.room-o.x*o.net),L=Math.max(0,l.room-l.x*l.net);!l.lock&&-v*o.net>0&&E*T>N?T=N/E:!o.lock&&v*l.net>0&&E*(1-T)>L&&(T=1-L/E),o.x-=v*b*T,o.z-=M*b*T,l.x+=v*b*(1-T),l.z+=M*b*(1-T)}let r=1-Math.exp(-e*13);for(let{o:a,x:o,z:l,net:c,room:h}of i)o*c>h&&(o=c*h),a.ax=Pe(a.ax||0,Be(o,-1.5,1.5),r),a.az=Pe(a.az||0,Be(l,-1.5,1.5),r)}var T0=.3,A0=2.43,xs=new F,E0=new F;function rS(n){let e=n.team===0?1:-1;if(!((9-n.x)*e>1.4)){n.wrap.updateMatrixWorld(!0);for(let t of[0,1])for(let i=0;i<2;i++){let s=0;for(let o of[n.bones.la[t],n.bones.ha[t],n.bones.fing[t]]){o.getWorldPosition(xs);let l=Be((xs.y-A0-.03)/.28,0,1)*.75-.07*(xs.y<A0+.05?1:0),c=o===n.bones.fing[t]?.05:0;s=Math.max(s,(xs.x-9)*e+c-l)}if(s<.004)break;n.bones.la[t].getWorldPosition(E0),n.bones.ua[t].getWorldPosition(Jt);let r=E0.clone().sub(Jt);r.x-=e*.25,r.y-=.1,n.bones.ha[t].getWorldPosition(xs);let a=n.bones.fing[t].getWorldPosition(new F).sub(xs);xs.x-=e*s,lr(n.bones.ua[t],n.bones.la[t],n.bones.ha[t],n.Lu,n.Lf,xs,r.normalize(),1),a.x*e>0&&(a.x*=i?0:.35),ht(n.bones.ha[t],n.bones.fing[t],a.normalize(),1),n.wrap.updateMatrixWorld(!0)}}}var aS={legIK:(...n)=>ca(...n),aimBone:(...n)=>ht(...n),fromFacing:(...n)=>Qe(...n)};function W0(n,e,t,i,s=Bt,r=ft){let a=s===Bt&&r===ft&&!da;a&&sS(n,e);for(let o of s){let l=r[o.key],c=l?Yf(l.mv,n):[o.x,o.z];l&&a&&(c=[c[0]+(o.ax||0),c[1]+(o.az||0)]),(o.lt==null||n<o.lt-1e-4||n-o.lt>.4||e<=0)&&(o.x=c[0],o.z=c[1],o.vx=0,o.vz=0,o.w={},o._reset=!0,o.th=0),o.lt=n;let h=Math.max(1,Math.ceil(e/.008)),u=e/h,d=11.5;for(let T=0;T<h;T++){let E=d*d*(c[0]-o.x)-2*d*o.vx,N=d*d*(c[1]-o.z)-2*d*o.vz;o.vx+=E*u,o.vz+=N*u;let L=Math.hypot(o.vx,o.vz);L>7.1&&(o.vx*=7.1/L,o.vz*=7.1/L),o.x+=o.vx*u,o.z+=o.vz*u}if(!re||!re.greet){let T=o.team===0?1:-1;l&&a&&(9-o.x)*T<T0&&(o.x=9-T*T0,o.vx*T>0&&(o.vx=0))}let f=t.p[0]-o.x,p=t.p[2]-o.z,x=Math.atan2(-p,f),g=o.team?Math.PI:0,m=(x-g+Math.PI*3)%(Math.PI*2)-Math.PI,S=Be(m,-1.25,1.25),w=g+S,y=Math.hypot(o.vx,o.vz);if(y>1.2){let T=(Math.atan2(-o.vz,o.vx)-w+Math.PI*3)%(Math.PI*2)-Math.PI;Math.abs(T)<2.3&&(w+=T*Be((y-1.2)/2,0,.85))}let v=l&&l.face&&l.face.find(T=>n>=T[0]&&n<T[1]);if(o.lookAt=null,v){let T=v[2].key?oS(v[2].key):null,E=T?T.x:v[2].pt[0],N=T?T.z:v[2].pt[1];w=Math.atan2(-(N-o.z),E-o.x),o.lookAt=[E,T?1.5:1.1,N]}let M=l&&l.dive&&l.dive.find(T=>n>=T[0]&&n<T[1]);M?((o.diveA==null||o.diveT!==M[0])&&(o.diveT=M[0],o.diveA=Math.atan2(-(M[2][1]-o.z),M[2][0]-o.x)),w=o.diveA):o.diveA=null;let _=(w-o.face+Math.PI*3)%(Math.PI*2)-Math.PI;o.face+=_*Math.min(1,e*(M?14:v?7:6));let b=o._reset;iS(o,l,n,e,t,i),Im(o,e,b||!o.wrap.visible),b?o.run=null:Mm(o,e,o.gait,aS),a&&!(re&&re.greet)&&rS(o)}}function Yf(n,e){if(e<=n[0][0])return[n[0][1],n[0][2]];for(let i=0;i<n.length-1;i++){let s=n[i],r=n[i+1];if(e<=r[0]){let a=(e-s[0])/(r[0]-s[0]||1);return[Pe(s[1],r[1],a),Pe(s[2],r[2],a)]}}let t=n[n.length-1];return[t[1],t[2]]}var go=[],Uf=[],Bt=[],ft={},pt=[],zn=[],Ss=[],Ht=1e9,X0=0,$c=null,ts=0,qt=new Map,oS=n=>qt.get(n);function Ff(n,e,t){let i=t<Ht?n.idlePose||"ready":"stand";if(e&&e.pose){for(let[s,r,a]of e.pose)if(t>=s&&t<r){i=a;break}}return i}var Kf=n=>(n=Math.imul(n^n>>>16,73244475),n=Math.imul(n^n>>>16,73244475),(n^n>>>16)>>>0),qn=n=>{let e=2166136261;for(let t of String(n))e=Math.imul(e^t.charCodeAt(0),16777619);return e>>>0},lS=n=>{let e=new Ce(n);return .299*e.r+.587*e.g+.114*e.b},bf=Promise.resolve();function mo(n){return bf=bf.then(()=>cS(n)).catch(e=>console.error(e)),bf}function q0(n){kt.remove(n.wrap),n.wrap.traverse(e=>{e.isMesh&&(e.geometry.userData.full||e.geometry.dispose(),e.material.map&&e.material.map.userData.canvas&&e.material.map.dispose(),e.material.dispose())}),n.skel&&n.skel.boneTexture&&n.skel.boneTexture.dispose()}async function cS(n){for(let t of n){let i=qt.get(t.id),s=JSON.stringify([t.kit,t.look,t.build]);if(i&&i.kitKey!==s&&(q0(i),qt.delete(t.id),i=null),!i){let r=qn(t.id);wo=r%2147483646+1,i={key:t.id,team:t.i,role:t.role,num:t.num,name:t.last||"",body:H0(t.look,r),look:t.look||null,height:Be(t.h||1.95,1.7,2.15),build:t.build||0,hairC:fa[Math.floor(Ei()*fa.length)],hs:Math.floor(Ei()*4),stub:Ei()<.45,x:t.x,y:0,z:t.y,face:t.i?Math.PI:0,kit:t.kit,kitKey:s};let a=t.kit;i.kit={jersey:a.jersey,shorts:a.shorts,lib:a.lib,num:a.ink,libNum:a.libInk,pattern:a.pattern,trim:a.trim,libPattern:a.libPattern,libTrim:a.libTrim,crest:a.crest,sponsor:a.sponsor,sharp:1},await qf(i),qt.set(t.id,i)}i.team=t.i,i.role=t.role}let e=new Set(n.map(t=>t.id));Bt=[...qt.values()].filter(t=>e.has(t.key));for(let t of qt.values())t.wrap.visible=e.has(t.key)}var re=null,R0=2.43+.105+.07;function hS(n,e,t,i){if(i==="net"||(n[0]-9)*(e[0]-9)>=0)return t;let s=(9-n[0])/(e[0]-n[0]),r=4*s*(1-s),a=n[1]+(e[1]-n[1])*s+t*r;return a>=R0||r<.12?t:t+(R0-a)/r}function uS(n){ft={},pt=[],zn=[],Ss=[],go=[],Uf=[];let e=T=>ft[T]||(ft[T]={mv:[],pose:[],jump:[],face:[],dive:[]}),t=[],i=null,s=null,r={};for(let T of n.pre){r[T.id]=[T.x,T.y];let E=qt.get(T.id),N=E&&!n.snap&&E.lt!=null?Math.hypot(E.x-T.x,E.z-T.y):0,L=e(T.id).mv;N>.03&&N<4?(L.push([0,E.x,E.z]),tr(L,0,.25,T.x,T.y)):L.push([0,T.x,T.y])}let a={},o=(T,E,N,L,I,C)=>{r[T]&&(a[T]>E&&(E=a[T],N=Math.max(N,E+.12)),tr(e(T).mv,E,N,L,I,C),r[T]=[L,I])},l=(T,E,N,L,I,C)=>{let P=e(T).mv;for(;P.length>1&&P[P.length-1][0]>.26;)P.pop();let B=Math.max(.26,P[P.length-1][0]+.01);for(;B<C;B+=.08)P.push([B,N+I*Qs(E,B+ho),L]);r[T]=[P[P.length-1][1],L]},c=(T,E)=>gs(e(T).mv,E),h=T=>qt.get(T),u=T=>n.pre.find(E=>E.id===T),d=(T,E)=>{let N=E[0]-T[0],L=E[1]-T[1],I=Math.hypot(N,L)||1;return[N/I,L/I]},f=.4,p=[9,1.4,4.5],x=n.srv&&u(n.srv);if(x){let T=h(x.id),E=e(x.id),N=x.i===0?1:-1,L=x.x,I=x.y,C=T?T.height:1.95;if(n.jump){let P=ut.VB_JumpServe;f=P.t,l(x.id,"VB_JumpServe",L,I,N,f+.45),(E.acl||(E.acl=[])).push([0,"VB_JumpServe",0]),E.pose.push([0,P.toss,"jholds"],[P.toss,f-.62,"jtoss"],[f-.62,f-.42,"runback"],[f-.42,f-.25,"swingup"],[f-.25,f-.03,"cock"],[f-.03,f+.1,"hit"],[f+.1,f+.5,"follow"]),E.jump.push([f+Ki.from,f+Ki.to,.78]),a[x.id]=f+Ki.to+.05;let B=[L+N*C*.325,C*.927,I];p=[L+N*(Qs("VB_JumpServe",f)+C*P.fwd),C*P.up+.776,I+N*C*P.right],pt.push([0,P.toss,B,B,0,"Zagrywka"],[P.toss,f,B,p,2.3,"Zagrywka"])}else{let P=ut.VB_FloatServe;f=P.t,l(x.id,"VB_FloatServe",L,I,N,f+.6),(E.acl||(E.acl=[])).push([0,"VB_FloatServe",0]),E.pose.push([0,P.toss,"holdball"],[P.toss,f-.16,"floattoss"],[f-.16,f+.32,"floathit"],[f+.32,f+.75,"floatfol"]);let B=[L+N*C*.237,C*.944,I+N*C*.115];p=[L+N*(Qs("VB_FloatServe",f)+C*P.fwd),C*P.up,I+N*C*P.right],pt.push([0,P.toss,B,B,0,"Zagrywka"],[P.toss,f,B,p,.55,"Zagrywka"])}Ss.push([f+.15,1-x.i]);for(let P of n.pre){if(P.i!==x.i||P.id===x.id)continue;let B=Math.abs(P.x-9)<3.6;e(P.id).face.push([0,f+.35,{pt:[9,P.y]}]),e(P.id).pose.push([0,f+.35,B?"bready":"ready"])}}let g=[{t:0,ph:"Zagrywka"}],m=f,S=p,w=n.steps,y=0;for(let T=0;T<w.length;T++){let E=w[T],N=Math.max(.18,E.dur/1e3),L=m,I=m+N,C=E.k,P=E.id,B=P&&h(P),z=[E.to.x,Math.max(.11,E.to.h),E.to.y],ie={};for(let Y in r)ie[Y]=r[Y].slice();let Z=(S[0]-9)*(E.to.x-9)<0||C==="att"||C==="free",Q=w[T+1]&&["blk","dig"].includes(w[T+1].k)?w[T+1].id:null;for(let Y of E.moves){let q=Y.id===P;if(q&&(C==="rec"||C==="dig"||C==="mix"||C==="att"||C==="ace"&&E.touch)){r[Y.id]=[Y.x,Y.y];continue}let ue=Y.j?I-.2:q&&C==="set"?I-.3:I;Z&&!Y.j&&!q&&(ue=Math.min(ue,L+Math.max(.3,(I-L)*.45)));let W=Y.id===i&&s==="dig"?Math.min(L+.3,ue-.12):L;o(Y.id,W,Math.max(W+.12,ue),Y.x,Y.y,q&&C==="set"||Y.id===Q)}if(B&&(C==="rec"||C==="dig"||C==="mix"||C==="ace"&&E.touch)){let Y=r[P],q=[E.to.x,E.to.y],ue=Math.hypot(Y[0]-ie[P][0],Y[1]-ie[P][1]),W=C==="dig"&&ue>1.05,se=d(q,[S[0],S[2]]),X=C==="rec"&&!n.jump&&!W&&(Math.abs(q[0]-9)<4.2||Math.floor(I*1e3+q[0]*31+q[1]*17)%4===0),ee=B.height||1.9,D=W?1.05:(X?ut.VB_Set:C==="rec"&&!X&&!W?ut.VB_Pass:C==="dig"?ut.VB_Dig:{fwd:.33}).fwd*ee;{let V=C==="dig"?Math.max(y+.05,L-.32):L+.06,j=I-(W?.28:C==="dig"?.12:.22);o(P,V,Math.max(V+.12,j),q[0]-se[0]*D,q[1]-se[1]*D,!0)}let O=C==="dig";if(z=[q[0],W?.38:(X?ut.VB_Set:O?ut.VB_Dig:ut.VB_Pass).up*ee,q[1]],X){let V=w[T+1]?[w[T+1].to.x,w[T+1].to.y]:[9,4.5];(e(P).acl||(e(P).acl=[])).push([Math.max(L,I-ut.VB_Set.t),"VB_Set",I-ut.VB_Set.t]),e(P).pose.push([Math.max(L,I-.55),I,"set"],[I,I+.32,"setRel"]),go.push([I,P]),e(P).face.push([L,I+.3,{pt:V}])}else W?(e(P).dive.push([I-.3,I+.95,[q[0],q[1]]]),e(P).pose.push([I-.3,I+.95,"dive"])):(C==="rec"?(e(P).acl||(e(P).acl=[])).push([Math.max(L,I-ut.VB_Pass.t),"VB_Pass",I-ut.VB_Pass.t]):O&&(e(P).acl||(e(P).acl=[])).push([Math.max(L,I-ut.VB_Dig.t),"VB_Dig",I-ut.VB_Dig.t]),e(P).pose.push([Math.max(L,I-.75),I+.5,O?"digD":"dig"]),e(P).face.push([L,I+.1,{pt:[S[0],S[2]]}]));!X&&!W&&Uf.push([I,P]),E.touch&&zn.push([I,String(E.touch.n),P])}else if(B&&C==="ace")e(P).pose.push([Math.max(L,I-.5),I+.3,"dig"]);else if(B&&C==="set"){let Y=r[P],q=w[T+1]?[w[T+1].to.x,w[T+1].to.y]:[9,4.5],ue=d(Y,q),W=B.team===0?-1:1;if((q[1]-Y[1])*W<-1.2&&Math.abs(q[0]-9)<3.4){let se=[0,W];{let X=B.height||1.95;z=[Y[0]+se[0]*X*ut.VB_SetB.fwd,X*ut.VB_SetB.up,Y[1]+se[1]*X*ut.VB_SetB.fwd]}e(P).bset=[Math.max(L,I-.6),I+.4],(e(P).acl||(e(P).acl=[])).push([Math.max(L,I-ut.VB_SetB.t),"VB_SetB",I-ut.VB_SetB.t]),e(P).pose.push([Math.max(L,I-.55),I,"set"],[I,I+.34,"setRel"]),go.push([I,P]),e(P).face.push([Math.max(L,I-.6),I+.35,{pt:[Y[0],Y[1]+W*20]}])}else{{let se=B.height||1.95;z=[Y[0]+ue[0]*se*ut.VB_Set.fwd,se*ut.VB_Set.up,Y[1]+ue[1]*se*ut.VB_Set.fwd]}(e(P).acl||(e(P).acl=[])).push([Math.max(L,I-ut.VB_Set.t),"VB_Set",I-ut.VB_Set.t]),e(P).pose.push([Math.max(L,I-.55),I,"set"],[I,I+.32,"setRel"]),go.push([I,P]),e(P).face.push([Math.max(L,I-.6),I+.3,{pt:q}])}E.touch&&zn.push([I,String(E.touch.n),P])}else if(B&&(C==="att"||C==="free")){let Y=r[P],q=B.team===0?1:-1,ue=E.s||{};for(let W in r){let se=h(W);se&&se.team!==B.team&&Math.abs(r[W][0]-9)>3&&t.push([Math.max(0,L-.2),I+.2,W])}if(C==="att"&&!(ue.d==="tip"&&!1)){let W=Y.slice(),se=W[1]<2.6?-1:W[1]>6.4?1:0,X=-Qs("VB_Attack",0),ee=Be(W[0]-q*X,-.5,18.5),te=Be(W[1]+se*.8,-.9,9.9),D=e(P),O=I-xm,V=Math.max(0,Math.min(L-.15,y+.15,O-.2)),j=c(P,V),fe=(O-V)*4.6,de=Math.hypot(ee-j[0],te-j[1]);de>fe&&(ee=Pe(j[0],ee,fe/de),te=Pe(j[1],te,fe/de)),tr(D.mv,V,O-.02,ee,te,!0);for(let Re=O;Re<I-ho;Re+=.08){let Ge=Qs("VB_Attack",Re-O+ho)/Qs("VB_Attack",0);D.mv.push([Re,W[0]+(ee-W[0])*Ge,W[1]+(te-W[1])*Ge])}D.mv.push([I-ho,W[0],W[1]]),r[P]=W,D.face=(D.face||[]).concat([[V,I+.1,{pt:[9,W[1]]}]]),D.pose.some(Re=>Re[0]<=O&&Re[1]>V)||D.pose.push([V,Math.max(V+.05,O),"ready"])}if(C==="free")z=[Y[0]+q*.25,(B.height||1.95)+.1,Y[1]],e(P).pose.push([Math.max(L,I-.45),I,"set"],[I,I+.3,"setRel"]);else{let W=ue.d==="tip",se=W?"VB_Tip":"VB_Attack",X=ut[se],ee=B.height||1.95;z=[Y[0]+q*ee*X.fwd,ee*X.up+Ki.h*.995,Y[1]+q*ee*X.right],e(P).jump.push([I+Ki.from,I+Ki.to,Ki.h]),a[P]=I+Ki.to+.05,(e(P).acl||(e(P).acl=[])).push([I-X.t,se,I-X.t]),e(P).pose.push([Math.max(L,I-.75),I-.42,"runback"],[I-.42,I-.25,"swingup"],[I-.25,I-.03,W?"tipload":"cock"],[I-.03,I+.1,W?"tip":"hit"],[I+.1,I+.5,"follow"]);for(let te of E.moves){if(te.id===P||!te.j)continue;let D=h(te.id);if(D)if(D.team!==B.team){if(Math.abs(te.x-9)>1.3){e(te.id).pose.push([I-.3,I+.5,"deff"]);continue}e(te.id).jump.push([I-.12,I+.5,.6]),e(te.id).pose.push([L,I-.12,"bready"],[I-.12,I+.55,"block"]),e(te.id).face.push([L,I+.65,{pt:[D.team===0?40:-22,te.y]}])}else e(te.id).pose.push([I-.25,I+.6,"defready"])}Ss.push([I,1-B.team])}E.touch&&zn.push([I,String(E.touch.n),P])}else if(B&&C==="blk"){let Y=e(P);Y.face.push([L,I+.35,{pt:[B.team===0?40:-22,r[P][1]]}]);let q=Y.pose.find(ue=>ue[2]==="block"&&ue[1]>=L-.05);q?q[1]=Math.max(q[1],I+.3):Y.pose.push([L,I+.3,"block"]),z=[r[P][0]+(B.team===0?.3:-.3),Math.max(2.7,z[1]),r[P][1]],zn.push([I,"B",P])}else if(C==="floor"){let Y=d([S[0],S[2]],[z[0],z[2]]),q=z[0]<9?0:1,ue=I-.32,W=Math.max(0,L-.3),se=null;for(let X of E.moves){let ee=h(X.id);if(!ee||X.id===P||ee.team!==q)continue;let te=e(X.id),D=c(X.id,W),O=[D[0]-z[0],D[1]-z[2]],V=[-Y[1],Y[0]],j=Math.sign(O[0]*V[0]+O[1]*V[1])||1,fe=[V[0]*j+Y[0]*.75,V[1]*j+Y[1]*.75],de=Math.hypot(fe[0],fe[1]);for(let[Re,Ge]of[[[Y[0],Y[1]],0],[[fe[0]/de,fe[1]/de],.5]]){let Ke=z[0]+Re[0]*1.05,Ne=z[2]+Re[1]*1.05;if(Ke<-1.5||Ke>19.5||Ne<-1.5||Ne>10.5)continue;let ke=Math.hypot(Ke-D[0],Ne-D[1]);ke<=(ue-W)*5+.25&&(!se||ke+Ge<se.d)&&(se={id:X.id,d:ke+Ge,Sx:Ke,Sz:Ne,p0:D})}}if(se){let X=e(se.id);tr(X.mv,W,ue,se.Sx,se.Sz,!0),r[se.id]=[se.Sx,se.Sz],X.pose.push([W,ue,"lunge"]);let ee=Math.floor(I*997+z[0]*13)%3;X.dive.push([ue,I+1,[z[0],z[2]],ee===0?0:ee===1?1:-1]),X.pose.push([ue,I+1,"dive"])}}pt.push([L,I,S,z,hS(S,z,E.peak||0,C),E.ph||"",T===0?n.spin===2?"srvJump":"srvFloat":s==="att"&&w[T-1].s&&w[T-1].s.d==="tip"?"tip":s]),g.push({t:L,ph:E.ph||""}),S=z,y=L,m=I,i=P,s=C}for(let[T,E,N]of t)e(N).pose.push([T,E,"deff"]);let v=m,M=S[1]>.3&&s!=="whistle"?Be(Math.sqrt(2*S[1]/9.81),.3,.75):0,_=v+M;Ht=_,X0=v,$c={serve:f,starts:g.slice(1).map(T=>T.t),last:v,point:_};{let T=pt[pt.length-1],E=T[1]-T[0]||1,N=[(T[3][0]-T[2][0])/E,0,(T[3][2]-T[2][2])/E],L=w.some(I=>I.k==="net");if(S[1]>.3){let I=M||.5,C=[S[0]+N[0]*.1,.11,S[2]+N[2]*.1];pt.push([v,v+I,S,C,S[1]/4,"","roll"]),of(pt,v+I,C,N,!0)}else of(pt,_,S,N,L)}let b=bn.tv&&bn.mode==="auto"&&n.emo||(n.short?0:1);return Zf=b,Qm({t:_,type:n.sig&&n.sig.type,winner:n.winner,hero:ig(n),long:b>0,emo:b,players:n.pre.map(T=>{let E=c(T.id,_);return{key:T.id,team:T.i,x:E[0],z:E[1]}}),planOf:e,hash:T=>Kf(qn(T)),runTo:tr}),ts=_+n0[b],g}var Ut=0,Ai=null,Of=!0,ar="",fS=0,To=0,jc="",Bn=null,$i=0,Wt=0,Xc=!1,vo=[9,10.5,25],wf=[9,.6,4.5],Tf=.66,Y0=new Xe().elements,rr={},Mo=[9,1.3,4.5],th=null,dS=!1;function pS(n,e){e=e?1:0;let t=qt.get(n);if(!t||!t.wrap.visible)return null;let i=new F,s=new F;return t.bones.ha[e].getWorldPosition(i),t.bones.fing[e].getWorldPosition(s),i.add(s).multiplyScalar(.5).addScaledVector(Ct,.1),[i.x,i.y,i.z]}function mS(n){let e=qt.get(n);if(!e||!e.wrap.visible)return null;let t=new F,i=new F;e.bones.ha[0].getWorldPosition(t),e.bones.ha[1].getWorldPosition(i);let s=t.add(i).multiplyScalar(.5).addScaledVector(Qe(e,[1,0,0]),.07);return s.y+=.03,[s.x,s.y,s.z]}var Bf=null,da=!1,Qc="POWT\xD3RKA";function K0(n){n.shown!=null&&n.onShot&&(n.shown=null,n.onShot(null))}var gS=0,Zf=0;function xS(n,e){let t=(ft[n.key].face||[]).find(s=>e>=s[0]&&e<s[1]);if(!t||!t[2]||!t[2].pt)return n.face;let i=gs(ft[n.key].mv,e);return Math.atan2(-(t[2].pt[1]-i[1]),t[2].pt[0]-i[0])}function _S(n,e){let t=(h,u)=>{let d=gs(ft[h.key].mv,u);return{x:d[0],z:d[1],key:h.key}},i=Ht+re.story[e][0],s=re.winner;if(n==="hero"||n==="loser"){let h=qt.get(re.hero);if(n==="loser"){let g=pt[pt.length-1][3];h=Bt.filter(S=>S.team===1-s&&S.key!==re.hero).sort((S,w)=>Math.hypot(S.x-g[0],S.z-g[2])-Math.hypot(w.x-g[0],w.z-g[2]))[0]}if(!h)return null;let u=Ri.filter(g=>g.mode==="stand"),d=Bt.filter(g=>g!==h),f=[{h,others:d.concat(u)}],p=Math.min(re.story[e][1],ts-Ht)-re.story[e][0];for(let g=.4;g<p+.1;g+=.4)f.push({h:t(h,i+g),others:d.map(m=>t(m,i+g)).concat(u)});let x=e0(f,h.key+re.id,xS(h,i+.5));return x&&{...x,id:h.key}}let r=qt.get(re.hero),o=Bt.filter(h=>h.team===s).map(h=>t(h,i+.4)),l=r&&r.team===s?t(r,i+.4):null,c=l?[l.x,l.z]:[o.reduce((h,u)=>h+u.x,0)/o.length,o.reduce((h,u)=>h+u.z,0)/o.length];return s0(n,{side:s,at:c,acts:Bt,hs:on&&on.cfg.homeSide||0,small:!!on&&on.cfg.kind==="small",tag:"-"+re.id})}var Vc=new Set,C0="";function yS(n){if(n!==C0){C0=n;for(let e of Vc)Bt.includes(e)&&(e.wrap.visible=!0);Vc.clear()}if(/^(hero|team|bench|coach|fans)/.test(n))for(let e of Bt)!Vc.has(e)&&e.wrap.visible&&Math.hypot(e.x-vo[0],e.z-vo[2])<1.15&&(e.wrap.visible=!1,Vc.add(e))}function vS(n){let e=(i,s,r,a)=>({key:i,pos:s,at:r,fov:a});if(Bf)return e("override",...Bf);if(da&&!re)return e("huddle",[9,5.2,10.5],[9,.7,-.9],.66);if(re&&re.sub){let i=re.subTeam===0?7:11;return e("sub",[i,5.2,11.5],[i,.7,.2],.62)}if(re&&re.greet){let i=mt(Be((Ut-1.6)/2,0,1));return e("greet",[9+Math.sin(Ut*.12)*2,Pe(6.2,4.2,i),Pe(19.5,13.2,i)],[9,.9,4.4],.66)}if(re&&re.replay)return re.replay.cam;let t=Zi.main(n,an.aspect);if(!bn.tv||bn.mode==="main")return t;if(bn.mode==="end")return Zi.end(0,4.5);if(bn.mode==="net")return{...Zi.net(0,3.2),key:"net",pos:[8.2,3.7,14.4],at:[9+Be(n[0]-9,-5,5)*.45,1.5,3.4],fov:.72};if(re){if(re.srvId&&re.endCam&&Ut<re.tServe+.24){let r=qt.get(re.srvId);return Zi.end(re.srvTeam,r?r.z:4.5)}let i=Ut-Ht,s=i>0?re.story.findIndex(r=>i>=r[0]&&i<r[1]):-1;for(s>=0&&re.sel[s]===void 0&&(re.sel[s]=_S(re.story[s][2],s)||null);s>=0;s--){let r=re.sel[s];if(r){let a=i-re.story[s][0];return r.kind?r0(r,a):t0(r,qt.get(r.id),a)}}}return t}function Af(n,e,t,i,s){Ve.beginPath(),Ve.moveTo(n+s,e),Ve.arcTo(n+t,e,n+t,e+i,s),Ve.arcTo(n+t,e+i,n,e+i,s),Ve.arcTo(n,e+i,n,e,s),Ve.arcTo(n,e,n+t,e,s),Ve.closePath()}function MS(n){Ve.clearRect(0,0,es.width,es.height);let e=es.width/(di||1);Ve.save(),Ve.scale(e,e);let t=r=>{let a=Y0,o=a[0]*r[0]+a[4]*r[1]+a[8]*r[2]+a[12],l=a[1]*r[0]+a[5]*r[1]+a[9]*r[2]+a[13],c=a[3]*r[0]+a[7]*r[1]+a[11]*r[2]+a[15];return c<.1?null:[(o/c*.5+.5)*di,(1-(l/c*.5+.5))*vs,c]},i=!/^(hero|floor|block|override|sub|team|bench|coach|fans)/.test(ar)&&!(re&&re.replay),s=t([$t.position.x,$t.position.y,$t.position.z]);for(let r of bn.nums==="off"||!i?[]:Bt){let a=t([r.x,r.y+2.3,r.z]);if(!a)continue;let o=Math.max(7,Math.min(bn.tv?10:12,190/a[2]))*(bn.tv?vs/1080+.25:1);if(re&&s&&Math.hypot(s[0]-a[0],s[1]-a[1])<o*2.4)continue;let l=rr[r.key],c=r.role==="L"?r.kit.lib:r.kit.jersey;Ve.globalAlpha=.92,Ve.fillStyle=c,Ve.strokeStyle="#ffffffd0",Ve.lineWidth=1.4,Ve.beginPath(),Ve.arc(a[0],a[1],o,0,7),Ve.fill(),Ve.stroke(),Ve.fillStyle=lS(c)>.6?"#111":"#fff",Ve.font=`800 ${o*1.05}px system-ui`,Ve.textAlign="center",Ve.textBaseline="middle",Ve.fillText(r.num??"",a[0],a[1]+o*.05),l&&(Ve.fillStyle="#fde047",Ve.beginPath(),Ve.arc(a[0]+o*1.35,a[1]-o*.9,o*.72,0,7),Ve.fill(),Ve.fillStyle="#111",Ve.font=`900 ${o*.9}px system-ui`,Ve.fillText(l.n,a[0]+o*1.35,a[1]-o*.85)),Ve.globalAlpha=1}if(re&&n>Ht&&re.label&&!re.replay){let r=Be((n-Ht)/.2,0,1);Ve.globalAlpha=r;let a=Math.min(360,di-40),o=(di-a)/2,l=8;Af(o,l,a,46,10),Ve.fillStyle="#05070deb",Ve.fill(),Ve.fillStyle=re.wcol||"#ffb020",Af(o,l,8,46,4),Ve.fill(),Ve.textAlign="center",Ve.fillStyle="#ffb020",Ve.font="900 20px system-ui",Ve.fillText(re.label,o+a/2+4,l+24,a-24),Ve.globalAlpha=1}if(re&&re.replay){let r=bn.tv?vs/1080:.62;Ve.fillStyle="#f5c518",Ve.font=`800 ${Math.round(30*r)}px Barlow Condensed,system-ui`,Ve.textAlign="center",Ve.textBaseline="middle";let a=Ve.measureText(Qc).width+36*r;Af(di/2-a/2,22*r,a,46*r,4*r),Ve.fill(),Ve.fillStyle="#14100a",Ve.fillText(Qc,di/2,46*r)}Ve.globalAlpha=bn.tv?0:.55,Ve.fillStyle="#94a3b8",Ve.font="600 9px system-ui",Ve.textAlign="right",Ve.textBaseline="bottom",Ve.fillText("Postacie: MakeHuman (CC0) \xB7 animacje: Quaternius (CC0) \xB7 odcienie sk\xF3ry: Monk Skin Tone Scale (CC BY 4.0)",di-6,vs-4),Ve.globalAlpha=1,Ve.restore()}var kf=!1,fn=null;function Z0(n){if(!fn||fn.level==="low"||n<=0||n>4e3||document.hidden||(fn.n++,fn.sum+=Math.min(n,1e3),fn.sum<3e3))return;let e=fn.sum/fn.n>1e3/32;if(fn.bad=e?(fn.bad||0)+1:0,fn.n=fn.sum=0,fn.bad>1){let t=fn.level==="high"?"mid":"low",{onDrop:i}=fn;nh.quality("auto",t,i),i&&i(t)}}function qc(n,e){if(!hr.isConnected){Xc=!1;return}if(kf&&!e)return;Ai!=null&&!e&&Z0(n-Ai),NM();let t=Ai==null?0:Be((n-Ai)/1e3,0,.05);Ai=n,Wt=n/1e3;let i=0,s;if(Bn&&(Bn.left-=t,Bn.left<=0||Bn.left<Bn.max&&LS())){let h=Bn;Bn=null,tg(h.n)}if(re&&!re.replay&&re.wantReplay&&Ut>=ts&&ng(),re){re.paused&&re.paused()||(Ut+=t*(re.replay?re.replay.rate:1)),i=Ut;let h="";for(let d of re.marks)i>=d.t&&(h=d.ph);h!==re.lastPh&&!re.replay&&(re.lastPh=h,re.onPh&&re.onPh(h));let u=re.replay?re.replay.to:ts;if(s=i<ts?J0(i):{p:pt.length?pt[pt.length-1][3]:Mo},i>=u&&!(re.wantReplay&&!re.replay)){let d=re;re=null,Mo=s.p.slice(),eg(),d.replay&&d.onReplay&&d.onReplay(!1),K0(d),d.done&&setTimeout(d.done,0)}}else i=0,To+=t,s={p:Mo};ha=re&&re.winner!=null&&i>Ht+.1?re.winner:-1,W0(re?i:To,re&&re.replay?t*re.replay.rate:t,s,Wt);{let h=re?re.srvId&&i<re.holdEnd?re.srvId:null:th;if(h){let u=re&&!re.jump?pS(h):mS(h);u&&(s={p:u})}}if(re)for(let[h,u]of go){let d=i-h;if(d>-.03&&d<.03){let f=qt.get(u);if(!f)continue;let p=new F,x=new F;f.bones.ha[0].getWorldPosition(p),f.bones.ha[1].getWorldPosition(x);let g=Qe(f,[1,0,0]),m=f.root.scale.x,S=p.add(x).multiplyScalar(.5).addScaledVector(g,.041*m);S.y+=.228*m;let w=d<0?mt((d+.03)/.03):1-mt(d/.03);s={p:[Pe(s.p[0],S.x,w),Pe(s.p[1],S.y,w),Pe(s.p[2],S.z,w)]}}}if(re)for(let[h,u]of Uf){let d=Math.abs(i-h),f=d<.045?qt.get(u):null;if(f){let p=ym(f),x=1-mt(d/.045);s={p:s.p.map((g,m)=>Pe(g,p[m],x))}}}for(let h of Ri)j0(h,t,s.p);if(BM(Wt),on)for(let h of on.scroll)h.material.map.offset.x=Wt*.045;for(let[h,u,d]of zn)re&&i>=h&&i<h+1?rr[d]={n:u,t:h}:rr[d]&&rr[d].t===h&&delete rr[d];if(!re)for(let h in rr)delete rr[h];_o&&(s={p:s.p.map((h,u)=>h+(_o.p[u]-h)*_o.w)}),_o=null,$t.position.set(s.p[0],s.p[1],s.p[2]);{let h=re&&pt.find(u=>i>=u[0]&&i<u[1]);h&&Pm($t,h[6],[h[3][0]-h[2][0],0,h[3][2]-h[2][2]],t*(re.replay?re.replay.rate:1))}for(ni.push({p:s.p.slice(),t:Wt});ni.length>Ao||ni.length&&Wt-ni[0].t>G0;)ni.shift();re||(ni.length=0),Yc.visible=ni.length>2;let r=vS(s.p),[a,o,l]=[r.pos,r.at,r.fov],c=Of||r.key!==ar?1:Math.min(1,t*2.4);if(Of=!1,ar=r.key,Cn&&(Cn.U.uNear.value=/^main/.test(ar)||!bn.tv?1:0),re&&re.onShot){let h=/^hero/.test(ar)&&re.sel[0]&&ar===re.sel[0].key?re.hero:null;h!==re.shown&&(re.shown=h,re.onShot(h))}for(let h=0;h<3;h++)vo[h]=Pe(vo[h],a[h],c),wf[h]=Pe(wf[h],o[h],c);if(yS(r.key),Tf=Pe(Tf,l,c),an.position.set(...vo),an.lookAt(...wf),an.fov=Tf*180/Math.PI,an.updateProjectionMatrix(),an.updateMatrixWorld(),$t.scale.setScalar(Pe(1,1.4,Be((an.position.distanceTo($t.position)-7)/9,0,1))),Yc.visible&&WM(),Y0=new Xe().multiplyMatrices(an.projectionMatrix,an.matrixWorldInverse).elements,e!=="nr"){for(let h of Bt)xf(h,an,vs,ys,h.x,1,h.z);for(let h of Ri)xf(h,an,vs,ys,h.wrap.position.x,1,h.wrap.position.z);Dt.render(kt,an),MS(i)}kf||requestAnimationFrame(qc)}function J0(n){for(let t of pt)if(n<=t[1]&&n>=t[0]){let i=(n-t[0])/(t[1]-t[0]||1);return{p:[Pe(t[2][0],t[3][0],i),Pe(t[2][1],t[3][1],i)+t[4]*4*i*(1-i),Pe(t[2][2],t[3][2],i)]}}if(!pt.length)return{p:Mo};let e=n<pt[0][0]?pt[0]:pt[pt.length-1];return{p:(n<pt[0][0]?e[2]:e[3]).slice()}}var Ms=new Map,xo=new Set,Ri=[],I0={jersey:"#facc15",shorts:"#111827",lib:"#facc15",num:"#facc15",libNum:"#facc15",pattern:"ref",trim:"#111827"};async function Gc(n,e){let t=Ms.get(n),i=JSON.stringify([e.kit,e.look,e.build])+e.num+"v3"+(e.seed||"");if(t&&t.kk!==i&&(q0(t),Ms.delete(n),t=null),!t){let s=qn(n+(e.seed||""));wo=s%2147483646+1,t={key:n,team:e.team||0,role:e.role||"X",num:e.num??"",name:e.name||"",body:H0(e.look,s),look:e.look||null,height:e.h||1.9,build:e.build!=null?e.build:(s>>>9)%5/2.5-.8,hairC:fa[Math.floor(Ei()*fa.length)],hs:Math.floor(Ei()*4),stub:Ei()<.5,x:0,y:0,z:0,face:0,kit:e.kit,kk:i,pants:!!e.pants,collar:e.collar||null},await qf(t),Ms.set(n,t)}return Object.assign(t,{mode:e.mode,ex:e.x,ez:e.z,ey:e.y||0,rot:e.rot}),t}var Ef=Promise.resolve();function P0(n){return Ef=Ef.then(()=>SS(n)).catch(e=>console.error(e)),Ef}async function SS(n){let e=[],t=String(n&&n.refSeed||""),i=r=>1.72+qn(r+t)%21/100;e.push(await Gc("ref1",{kit:I0,pants:1,num:"",h:i("r1"),mode:"stand",x:9,z:-1.62,y:1.41,rot:0,seed:t})),e.push(await Gc("ref2",{kit:I0,pants:1,num:"",h:i("r2"),mode:"stand",x:9,z:11.6,rot:Math.PI,seed:t}));for(let r of n&&n.teams||[]){let a=r.i===0?4.5:13.5,o=r.res.length;for(let l=0;l<o;l++){let c=r.res[l],h=a+(l-(o-1)/2)*.56;e.push(await Gc("b"+c.id,{team:r.i,role:c.role,kit:r.kit,num:c.num,name:c.last,look:c.look,h:c.h,build:c.build,mode:"sit",x:h,z:-2.52,rot:0}))}e.push(await Gc("coach"+r.i,{team:r.i,kit:r.coachKit,look:r.coachLook,pants:1,num:"",h:1.83,mode:"coach",x:r.i===0?2:16,z:-1.85,rot:r.i===0?.6:-.6}))}let s=new Set(e);for(let r of Ms.values())r.wrap.visible=s.has(r)&&!xo.has(r.key);Ri=e}var or=new F,$0=[[4.5,-.9],[13.5,-.9]];function zf(n){for(let e of Ri){if(e.mode==="stand"){e.hud=null;continue}if(!n){e.hud=null;continue}let t=$0[e.team],i=Ri.filter(a=>a.team===e.team&&a.mode!=="stand"),s=i.indexOf(e),r=Math.PI*(1.15+.7*s/Math.max(1,i.length-1));e.hud=[t[0]+Math.cos(r)*1.1,t[1]+Math.sin(r)*.55,t[0],t[1]]}}var bS=[[.05,-.99,.12],[.12,-.98,.1]],sr=n=>bS.map(e=>[e[0],e[1],e[2]*n]),_s={allow:(n,e)=>t=>{if(t!==n)return sr(t);let i=mt(Be((e-.35)/.5,0,1));return Fn([[.12,.04,.99*n],[.2,.1,.97*n]],[[.62,.02,.6*n],[.5,.22,-.84*n]],i)},whistle:()=>n=>n>0?[[.62,-.16,.46],[.2,.66,-.74]]:sr(n),serve:n=>e=>e===n?[[.12,.05,.99*n],[.18,.08,.98*n]]:sr(e),in:(n,e)=>t=>t===n?[[.4,-.42-.16*Math.min(1,e*3),.72*n],[.42,-.62,.62*n]]:sr(t),out:()=>n=>[[.28,-.93,.22*n],[.1,.99,.05*n]],touch:(n,e)=>t=>t>0?[[.42,-.35,.52],[.2,.97,-.12]]:[[.55,-.2+.12*Math.sin(e*14),-.35],[.42,.45+.3*Math.sin(e*14),.78]],net:n=>e=>e===n?[[.72,.2,.55*n],[.8,.25,.45*n]]:sr(e),two:n=>e=>e===n?[[.35,.2,.8*n],[.12,.99,.08*n]]:sr(e),att:(n,e)=>t=>{if(t!==n)return sr(t);let i=mt(Be((e-.25)/.35,0,1));return Fn([[.35,.3,.7*n],[.25,.95,.1*n]],[[.5,.05,.6*n],[.95,-.3,.05*n]],i)},subst:()=>{let n=Wt*9;return e=>[[.55,-.35,.3*e],[.4+Math.cos(n+(e>0?0:Math.PI))*.35,.5+Math.sin(n+(e>0?0:Math.PI))*.35,-.75*e]]}},sa=null,aa=null;function wS(n){let e=n.type;return e==="serr"?n.how==="net"?"net":"out":e==="attErr"?"out":e==="blockout"?"touch":e==="netTouch"?"net":e==="setErr"?"two":e==="f3m"?"att":"in"}function TS(n){let e=n.key==="ref1";if(re&&re.sub)return n.key==="ref2"&&Ut>.2&&Ut<1.6?_s.subst():null;let t=a=>(a===0?1:-1)*(e?1:-1);if(aa){let a=(Wt-aa.t)/aa.dur;if(a>=0&&a<1.25)return sa=null,e?a<.24?_s.whistle():_s.allow(t(aa.team),(a-.24)/.66):null;aa=null}if(re&&re.srvId&&Ut<re.tServe)return sa=null,null;if(re&&re.sig&&Ut>Ht&&(sa={at:Wt-(Ut-Ht),call:wS(re.sig),win:re.winner}),!sa||re&&Ut<=Ht)return null;let i=Wt-sa.at,{call:s,win:r}=sa;return e?i<.1||i>2.5?null:i<.42?_s.whistle():i<1.2?_s.serve(t(r)):_s[s](t(1-r),i-1.2):i<.35||i>2.4?null:["net","att","two"].includes(s)&&i<1.3?_s[s](t(1-r),i-.35):i>1.1?_s.serve(t(r)):null}function AS(n,e,t){let i=0;n.sx==null&&(n.sx=n.key==="ref2"?1.35:0),n.key==="ref2"?(re&&re.srvId&&!re.replay&&(n.wantL=re.srvTeam===0),i=n.wantL===!1?-1.35:1.35):i=Be((t[0]-9)*.012,-.07,.07),n.sv=Pe(n.sv||0,Be((i-(n.sx||0))*4,-1.25,1.25),Math.min(1,e*6)),n.sx=(n.sx||0)+n.sv*e}function ES(n,e,t,i){let s=Math.cos(n.face),r=-Math.sin(n.face),a=Math.sin(n.face),o=Math.cos(n.face);n.steps=n.steps||[null,null];let l=n.steps.some(c=>c&&c.k<1);for(let[c,h]of[[0,-1],[1,1]]){let u=n.steps[c],d=n.key==="ref1"?.13:.19,f=t+a*h*d+s*.03*h,p=i+o*h*d+r*.03*h;(!u||Math.hypot(u.x-f,u.z-p)>1.2)&&(u=n.steps[c]={x:f,z:p,k:1});let x=Math.hypot(f-u.x,p-u.z);if(u.k>=1&&!l&&x>.13){let m=n.key==="ref2"?(n.sv||0)*.27:0;Object.assign(u,{k:0,ax:u.x,az:u.z,bx:f+m,bz:p}),l=!0}let g=0;if(u.k<1){u.k=Math.min(1,u.k+e/.21);let m=mt(u.k);u.x=Pe(u.ax,u.bx,m),u.z=Pe(u.az,u.bz,m),g=Math.sin(u.k*Math.PI)*.07}or.set(u.x,n.ey+n.footY+g,u.z),ca(n,c,or,Qe(n,[1,.1,.12*h]),1),ht(n.bones.ft[c],n.bones.ball[c],Qe(n,[n.footD[c][0],n.footD[c][1],n.footD[c][2]+.18*h]),1)}}function RS(n,e,t){let i=TS(n);if(n.gw=Pe(n.gw||0,i?1:0,Math.min(1,e*7)),i&&(n.gNow=n.gNow&&n.gw>.05?[-1,1].map((s,r)=>Fn(n.gNow[r],i(s),Math.min(1,e*11))):[i(-1),i(1)]),n.gw>.01&&n.gNow){if(i&&n.fingers)for(let[s,r]of n.fingers)s.quaternion.slerp(r,n.gw);for(let s of[0,1]){let[r,a]=n.gNow[s];ht(n.bones.ua[s],n.bones.la[s],Qe(n,r),n.gw),ht(n.bones.la[s],n.bones.ha[s],Qe(n,a),n.gw),i&&ht(n.bones.ha[s],n.bones.fing[s],Qe(n,a),n.gw*.8)}}}var ha=-1,L0=[{lean:.1,far:.98,wide:.1,arm:()=>[[.3,-.94,.12],[.92,-.38,-.05]]},{lean:.52,far:.9,wide:.17,arm:()=>[[.62,-.76,.2],[.72,-.42,-.55]]},{lean:.02,far:1.12,wide:.08,arm:n=>[[.3,-.93,.2],[.5,n>0?.12:.02,-.86]]},{lean:-.16,far:1.4,wide:.13,arm:()=>[[-.34,-.9,.28],[-.12,-.99,.06]]},{lean:.34,far:.95,wide:.15,arm:n=>n>0?[[.52,-.85,.05],[.5,.74,-.44]]:[[.5,-.85,.1],[.55,-.3,-.78]]},{lean:.22,far:1.05,wide:.2,arm:n=>n>0?[[.42,-.88,.2],[.85,-.5,.1]]:[[.55,-.8,.15],[.8,-.45,-.35]]}];function CS(n,e){let t=qn(n.key),i=14+t%19,s=Math.floor((Wt+t%97)/i),r=L0[Kf(t+s*7919)%L0.length],a=Math.min(1,e*1.8),o=[r.arm(-1),r.arm(1)];if(!n.sit)return n.sit={lean:r.lean,far:r.far,wide:r.wide,arms:o.map(c=>c.map(h=>h.slice()))},n.sit;let l=n.sit;l.lean=Pe(l.lean,r.lean,a),l.far=Pe(l.far,r.far,a),l.wide=Pe(l.wide,r.wide,a);for(let c=0;c<2;c++)for(let h=0;h<2;h++)for(let u=0;u<3;u++)l.arms[c][h][u]=Pe(l.arms[c][h][u],o[c][h][u],a);return l}function N0(n,e,t){return n==="clap"?Fn(Gt.clapO(e),Gt.clapC(e),.5+.5*Math.sin(Wt*13+qn(t)%7)):ff[n](e)}function j0(n,e,t){let i=n.mode==="stand"||ha<0?0:ha===n.team?1:n.team<2?-1:0;if(i!==n.mood){n.mood=i,n.moodT=Wt;let y=Kf(qn(n.key+":"+Math.round(Wt*10)));n.moodD=n.team===99?0:y%100/260,i>0?n.joy=n.team===99?"up":n.mode==="sit"&&re&&re.setEnd?["up","fistDn","fistUp","up"][(y>>>7)%4]:n.mode==="coach"?["clap","fistDn","clap","fold"][(y>>>7)%4]:["up","clap","fistUp","sitClap","clap","fistDn"][(y>>>7)%6]:i<0&&(n.sad=n.mode==="coach"?["headHands","hips","clap",""][(y>>>7)%4]:["headHands","","clap","",""][(y>>>7)%5])}let s=Wt-(n.moodT||0)>=(n.moodD||0),r=i>0&&s;n.cw=Pe(n.cw||0,r&&n.joy!=="sitClap"&&n.joy!=="fold"?1:0,Math.min(1,e*(r?7:4))),n.aw=Pe(n.aw||0,s&&(i>0&&n.joy==="sitClap"||i<0&&n.sad)?1:0,Math.min(1,e*5));let a=n.cw,o=n.mode==="coach"&&a<.5&&(n.aw||0)<.4?"Idle_FoldArms_Loop":"Idle_Loop";for(let y in n.acts){let v=n.acts[y],M=y===o;v.setEffectiveWeight(M?1:0),M&&(v.time=(Wt*.6+qn(n.key)%7)%yo[y].duration)}n.mixer.update(0),n.face=n.rot-Math.PI/2;let l=n.mode==="coach"||n.joy==="clap"?0:a*Math.max(0,Math.sin(Wt*9+qn(n.key)%5))*.14,c=n.hud,h=c?Pe(n.ex,c[0],n.hw||0):n.ex,u=c?Pe(n.ez,c[1],n.hw||0):n.ez;n.hw=Pe(n.hw||0,c?1:0,Math.min(1,e*2));let d=n.rot;(n.hw||0)>.3&&c&&(d=Math.atan2(c[2]-h,c[3]-u),n.face=d-Math.PI/2),n.out=Pe(n.out||0,r&&re&&re.setEnd?1.5:0,Math.min(1,e*2.2));let f=n.mode==="sit"&&n.team!==99?(.9+n.out)*a*(1-(n.hw||0)):0,p=n.mode==="stand"&&n.team!==99;p&&(AS(n,e,t),h+=n.sx),n.wrap.position.set(h+Math.cos(n.face)*f,n.ey-(p?n.key==="ref1"?.012:.05:0),u-Math.sin(n.face)*f),n.wrap.rotation.set(0,d,0),n.wrap.updateMatrixWorld(!0),p&&ES(n,e,h,u);let x=n.mode==="sit"?(1-a)*(1-(n.hw||0)):0;if(x>.01){let y=Math.min(1,x*16),v=n.bones.ft.map(E=>E.getWorldPosition(new F));n.bones.pelvis.getWorldPosition(Je),n.wrap.position.y+=(.44+.1-Je.y)*x,n.wrap.updateMatrixWorld(!0);let M=Qe(n,[1,0,0]),_=Qe(n,[0,0,1]),b=CS(n,e);On(n.bones.pelvis,_,-.12*x);let T=(b.lean+.012*Math.sin(Wt*1.4+qn(n.key)%6))*x;On(n.bones.spine[0],_,-T*.55),On(n.bones.spine[1],_,-T*.45);for(let[E,N]of[[0,-1],[1,1]]){n.bones.th[E].getWorldPosition(Je),or.copy(Je).addScaledVector(M,n.Lt*b.far).addScaledVector(_,b.wide*N*(N>0?1:.92)),or.y=n.footY,or.lerpVectors(v[E],or,x),ca(n,E,or,M.clone().addScaledVector(Ct,.3),y);let L=n.footD[E];ht(n.bones.ft[E],n.bones.ball[E],Qe(n,L),y);let[I,C]=b.arms[E];ht(n.bones.ua[E],n.bones.la[E],Qe(n,[I[0],I[1],I[2]*N]),x),ht(n.bones.la[E],n.bones.ha[E],Qe(n,[C[0],C[1],C[2]*N]),x),ht(n.bones.ha[E],n.bones.fing[E],Qe(n,[C[0],C[1]-.25,C[2]*N]),x*.7)}}if((n.hw||0)>.05&&n.mode!=="stand"){let y=n.hw;for(let[v,M]of[[0,-1],[1,1]])ht(n.bones.ua[v],n.bones.la[v],Qe(n,[.38,.1,.92*M]),y),ht(n.bones.la[v],n.bones.ha[v],Qe(n,[.5,-.15,.85*M]),y);On(n.bones.pelvis,Qe(n,[0,0,1]),-.3*y)}if(a>.01){n.wrap.position.y+=l,n.wrap.updateMatrixWorld(!0);for(let[y,v]of[[0,-1],[1,1]]){let M=Math.sin(Wt*9+y)*.15,[_,b]=!n.joy||n.joy==="up"?[[.15+M,.95,.3*v],[.1,.98,.12*v]]:N0(n.joy,v,n.key);ht(n.bones.ua[y],n.bones.la[y],Qe(n,_),a),ht(n.bones.la[y],n.bones.ha[y],Qe(n,b),a)}}if((n.aw||0)>.01){let y=n.mood<0||n.joy!=="sitClap",v=y?n.sad:"clap";if(v){y&&v!=="clap"&&On(n.bones.neck||n.bones.head,Qe(n,[0,0,1]),-.3*n.aw);for(let[M,_]of[[0,-1],[1,1]]){let[b,T]=N0(v,_,n.key);ht(n.bones.ua[M],n.bones.la[M],Qe(n,b),n.aw),ht(n.bones.la[M],n.bones.ha[M],Qe(n,T),n.aw)}}}let g=n.bones.head;g.getWorldPosition(Je);let m=Math.hypot(t[0]-Je.x,t[2]-Je.z)+.6,S=Be(Math.atan2(t[1]-Je.y,m),-.75,.8);n.lookP=Pe(n.lookP||0,n.team===99||(n.hw||0)>.3?0:S,Math.min(1,e*5)),p&&(On(n.bones.spine[1],Ct,(n.lookY||0)*.22),On(n.bones.spine[1],Qe(n,[0,0,1]),Math.min(0,n.lookP)*.28-(n.key==="ref1"?.03:.1)),RS(n,e,t)),On(g,Qe(n,[0,0,1]),n.lookP*.55);let w=(Math.atan2(-(t[2]-Je.z),t[0]-Je.x)-n.face+Math.PI*3)%(Math.PI*2)-Math.PI;w=Be(w,-1.1,1.1),n.lookY=Pe(n.lookY||0,(n.hw||0)>.3?0:w,Math.min(1,e*6)),On(g,Ct,n.lookY*.7)}var ji=128,Qi=256,pi=9,So=4,Vf=12,Q0=3;async function IS(){let n=new Bi;n.add(new Hs(14673663,4208172,1.6));let e=new ds(16773856,2.2);e.position.set(.6,3,4),n.add(e);let t=new Xi(-.62,.62,2.48,0,.1,20);t.position.set(0,0,6),t.lookAt(0,0,0);let i=new Mn(ji*pi,Qi*So),s=new Mn(ji*pi,Qi*So),r=new nn({color:16777215}),a=new nn({color:0}),o=Dt.getRenderTarget(),l=new Ce;Dt.getClearColor(l);let c=Dt.getClearAlpha(),h=Dt.toneMapping;Dt.toneMapping=$n;for(let M of[i,s])Dt.setRenderTarget(M),Dt.setClearColor(0,0),Dt.clear();let u=["#ffffff"];for(let M=0;M<Vf;M++){let _="fan"+M;wo=qn(_)%2147483646+1;let b={key:_,team:99,role:"X",num:"",name:"",body:M%6,height:1.62+Ei()*.3,hairC:fa[Math.floor(Ei()*fa.length)],hs:Math.floor(Ei()*4),stub:Ei()<.5,x:0,y:0,z:0,face:0,kit:{jersey:"#ffffff",shorts:["#1f2937","#334155","#1e3a8a","#3f3f46"][M%4],lib:"#fff",num:"#fff",libNum:"#fff"},pants:1};await qf(b),kt.remove(b.wrap),n.add(b.wrap),Object.assign(b,{ex:0,ez:0,ey:0,rot:0});for(let T of[1,2,0]){b.mode=T===1?"stand":"sit",ha=T===2?99:-1,b.cw=T===2?1:0,b.hw=0,b.lookY=0,j0(b,1,[0,1.3,30]);let E=M*Q0+T,N=E%pi*ji,L=Math.floor(E/pi)*Qi;for(let[I,C]of[[i,!1],[s,!0]]){let P=[];C&&b.root.traverse(B=>{B.isMesh&&(P.push([B,B.material]),B.material=/t_shirt/.test(B.name)?r:a)}),I.viewport.set(N,L,ji,Qi),I.scissor.set(N,L,ji,Qi),I.scissorTest=!0,Dt.setRenderTarget(I),Dt.render(n,t),I.scissorTest=!1;for(let[B,z]of P)B.material=z}}n.remove(b.wrap)}ha=-1,Dt.setRenderTarget(o),Dt.setClearColor(l,c),Dt.toneMapping=h,on||k0({kind:"mid"});let d=null,f=[0,.44,.5,.64,2.48],p=new Nn(1,1,1,f.length-1);p.translate(0,.5,0);{let M=p.attributes.position,_=p.attributes.uv;for(let b=0;b<M.count;b++){let T=f.length-1-Math.floor(b/2);M.setY(b,f[T]/2.48),_.setY(b,f[T]/2.48)}}let x=["#d6d3d1","#9ca3af","#4b5563","#1f2937","#7f1d1d","#9f4a3c","#1e3a5f","#3b5b7a","#5b6b47","#8b6f4e","#b8a58a","#e7e5e4","#6b2d3a","#2f3e46","#a3a3a3","#57534e"],g=new Ce,m=()=>{let{seats:M,cfg:_}=on,b=M.length,T=new Float32Array(b*3),E=new Float32Array(b*4),N=new Float32Array(b*4),L=new Float32Array(b*2),I=_.homeSide||0,C=I===0?1:-1;M.forEach(([B,z,ie,Z,Q,Y],q)=>{T.set([B,z,ie],q*3),L.set([Q||0,Y||0],q*2);let ue=_.neutral?B>9==(I===0):ie<0&&(B-9)*C>(_.kind==="small"?11:13.5),W=ue?1-I:I,se=Math.floor(Math.random()*Vf),X=Math.random()<(ue?.7:.5)?W:2;g.set(x[Math.floor(Math.random()*x.length)]),E.set([se,X,Math.random(),W],q*4),N.set([g.r,g.g,g.b,Z],q*4)});let P=new Ya;return P.index=p.index.clone(),P.setAttribute("position",p.attributes.position.clone()),P.setAttribute("uv",p.attributes.uv.clone()),P.setAttribute("aPos",new Pn(T,3)),P.setAttribute("aInfo",new Pn(E,4)),P.setAttribute("aTint",new Pn(N,4)),P.setAttribute("aDir",new Pn(L,2)),P.instanceCount=b,S.uBright.value=on.fans,d&&(d.geometry.dispose(),d.geometry=P),P},S={uC:{value:i.texture},uM:{value:s.texture},uTime:{value:0},uCheer:{value:new je},uFill:{value:.92},uNear:{value:1},uHome:{value:new Ce("#1e6fd9")},uAway:{value:new Ce("#f2c200")},uBright:{value:.92}},w=new Jn({uniforms:S,vertexShader:`
  attribute vec3 aPos;attribute vec2 aDir;attribute vec4 aInfo;attribute vec4 aTint;uniform float uTime;uniform vec2 uCheer;uniform float uFill;uniform float uNear;
  varying vec2 vUv;varying vec4 vTint;varying float vG;
  void main(){float r=aInfo.z;float side=aInfo.w;float ch=side<0.5?uCheer.x:uCheer.y;
   if(r>uFill){gl_Position=vec4(2.0,2.0,2.0,1.0);return;}
   float pose=0.0;if(fract(r*7.13)<0.1)pose=1.0;if(fract(r*13.7)<ch)pose=2.0;
   if(uNear>0.5&&aPos.z>13.0&&aPos.z<17.2)pose=0.0;// pierwsze rz\u0119dy pod kamer\u0105 g\u0142\xF3wn\u0105 siedz\u0105: podniesione r\u0119ce wystawa\u0142y u do\u0142u obrazu
   float hop=pose>1.5?abs(sin(uTime*9.0+r*40.0))*0.13:sin(uTime*1.7+r*30.0)*0.008;
   float f=aInfo.x*3.0+pose;vec2 cell=vec2(mod(f,${pi}.0),floor(f/${pi}.0));
   vUv=(cell+uv*vec2(0.98,0.985)+0.01)/vec2(${pi}.0,${So}.0);vG=aInfo.y;vTint=aTint;
   vec3 right=normalize(vec3(viewMatrix[0][0],0.0,viewMatrix[2][0]));float sc=0.98+fract(r*91.0)*0.08;
   // siedz\u0105cy: 0 m nad siedziskiem, 0,3 m do przodu przy kolanach, stopy troch\u0119 dalej; stoj\u0105cy: na stopniu przed krzes\u0142em
   float hm=position.y*2.48;float fw=pose<0.5?(hm>0.6?0.0:(hm>0.47?0.27:(hm>0.2?0.30:0.36))):0.31;
   vec3 wp=aPos+vec3(0.0,hop,0.0)+vec3(aDir.x,0.0,aDir.y)*fw+right*(position.x*1.24*sc)+vec3(0.0,position.y*2.48*(pose<0.5?1.0:sc),0.0);
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.0);}`,fragmentShader:`uniform sampler2D uC;uniform sampler2D uM;uniform vec3 uHome;uniform vec3 uAway;uniform float uBright;varying vec2 vUv;varying vec4 vTint;varying float vG;
  void main(){vec4 c=texture2D(uC,vUv);if(c.a<0.5)discard;float m=texture2D(uM,vUv).r;vec3 t=vG<0.5?uHome*0.85:(vG<1.5?uAway*0.85:vTint.rgb);
   vec3 col=mix(c.rgb,c.rgb*t,m)*uBright*vTint.a;gl_FragColor=vec4(col,1.0);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});d=new ct(m(),w),d.frustumCulled=!1,kt.add(d);let y=[0,0],v=null;Cn={U:S,mesh:d,rtC:i,fill:m,setForce(M){v=M},tick(M){S.uTime.value=M;let _=ha;for(let b of[0,1]){let T=v?v[b]:_===b?[.4,.55,.85,1][Zf]:re&&re.greet?.25:.03;y[b]=Pe(y[b],T,.06)}S.uCheer.value.set(y[0],y[1])}}}var Rf=null,Cf=null,ra=2.6,If=.8,Hc=.6;function PS(n){ft={},pt=[],zn=[],Ss=[],Ht=0;let e=0;for(let t of[0,1]){let i=n.filter(p=>p.i===t),s=t===0?1:-1,r=t===0?8.42:9.58,a=t===0?4.5+ra:4.5-ra,o=t===0?4.5-ra:4.5+ra,l=t===0?-1:1,c=Math.abs(o-a)/If,h=n.filter(p=>p.i!==t).length,u=3.2+(i.length-1)*Hc+.5+c,d=[t===0?5.2:12.8,4.5],f=u+2.2;i.forEach((p,x)=>{let g={mv:[],pose:[],face:[],jump:[],dive:[]};ft[p.id]=g;let m=t===0?2.2:15.8,S=1.5+x*(6/Math.max(1,i.length-1)),w=r-s*(.75*x+.6),y=3.2+x*Hc,v=y+.5+c,M=y+.5+ra/If-x*Hc/2-.35,_=y+.5+ra/If+(h-1-x)*Hc/2+.3,b=x/i.length*Math.PI*2,T=d[0]+Math.cos(b)*.62,E=d[1]+Math.sin(b)*.62;g.mv.push([0,m,S],[1.8,m,S],[y-.2,w,a],[y+.5,r,a],[v,r,o],[Math.max(v+1.6,f-.4),T,E],[f+3,T,E],[f+4.8,p.x,p.y]),e=Math.max(e,f+5.4),g.pose.push([0,1.8,"stand"],[1.8,M,"walk"],[M,_,"shakeR"],[_,f-.3,"walk"],[f-.3,f+2,"huddle"],[f+2,f+2.6,"handsIn"],[f+2.6,f+3,"handsUp"],[f+3,f+5,"walk"]),g.jump.push([f+2.62,f+2.95,.18]),g.face.push([0,1.8,{pt:[9,S]}],[1.8,y-.2,{pt:[w,a]}],[y-.2,y+.5,{pt:[r,a]}],[y+.5,v,{pt:[r,o+l*50]}],[v,f+3,{pt:d}],[f+3,f+4.8,{pt:[p.x,p.y]}],[f+4.8,1e9,{pt:[9,p.y]}])})}ts=e}var bo=null;function D0(n){let e=JSON.stringify([n.pre.map(s=>[s.id,s.i,+s.x.toFixed(2),+s.y.toFixed(2)]),n.srv,!!n.huddle]);if(e===jc&&ft.idle)return;jc=e,ft={},Object.defineProperty(ft,"idle",{value:!0,enumerable:!1}),pt=[],zn=[],Ss=[],Ht=1e9,To=0,da=!!n.huddle,zf(da);let t=n.pre.find(s=>s.id===n.srv);for(let s of n.pre){let r={mv:[],face:[],pose:[],jump:[],dive:[]};ft[s.id]=r;let a=qt.get(s.id),o=[s.x,s.y];if(a){if(n.huddle){a.idlePose="huddle";let h=$0[s.i],u=n.pre.filter(p=>p.i===s.i),d=u.indexOf(s),f=Math.PI*(.15+.7*d/Math.max(1,u.length-1));o=[h[0]+Math.cos(f)*.95,h[1]+Math.sin(f)*.75],r.face.push([-1,1e9,{pt:h}])}else if(n.srv===s.id)a.idlePose="holdball",r.face.push([-1,1e9,{pt:[9,s.y]}]);else if(t&&s.i===t.i){let h=Math.abs(s.x-9)<3.6;a.idlePose=h?"bready":"ready",r.face.push([-1,1e9,{pt:[9,s.y]}])}else a.idlePose="ready";let l=Math.hypot(a.x-o[0],a.z-o[1]),c=(a.x-9)*(o[0]-9)>0&&a.team===s.i;if(a.lt!=null&&c&&l>.05){let h=Be(l/1.45,1.5,5.4);r.mv.push([0,a.x,a.z]);let u=l<.5?.35:l/h;tr(r.mv,0,u,o[0],o[1],!0),l>.6&&h<2.6&&n.srv!==s.id?(r.pose.push([0,u-.1,"walk"]),r.face.unshift([-1,u-.25,{pt:o}])):l>.6&&r.face.unshift([-1,u-.3,{pt:o}]),a.lt=0}else a.lt=null}r.mv.length||r.mv.push([0,o[0],o[1]])}let i=t;Mo=i?[i.x+(i.i===0?.4:-.4),1.15,i.y]:[9,1.3,4.5],th=i&&!n.huddle?i.id:null,dS=!!n.jump}function eg(){ft={},jc="",To=0,pt=[],zn=[],Ss=[],Ht=1e9,th=null;for(let n of Bt)ft[n.key]={mv:[[0,n.x,n.z]],pose:[[0,1e9,"stand"]],face:[],jump:[],dive:[]},n.lt!=null&&(n.lt=0)}function LS(){return Bt.every(n=>{let e=ft[n.key];if(!e||!e.mv.length)return!0;let t=e.mv[e.mv.length-1];return Math.hypot(n.x-t[1],n.z-t[2])<.22})}function tg(n){for(let t of Bt)t.idlePose=null;let e=uS(n);n.sb&&!n.snap&&Lf(n.sb),Ut=0;for(let t of Bt)t.lt=n.snap?null:0;th=null,jc="",bo=n,re={srvId:n.srv,jump:!!n.jump,holdEnd:n.jump?ut.VB_JumpServe.toss:ut.VB_FloatServe.toss,done:n.done,onPh:n.onPh,onReplay:n.onReplay,paused:n.paused,label:n.label,wcol:n.wcol,marks:e,lastPh:null,winner:n.winner,sig:n.sig||null,id:++fS,srvTeam:(n.pre.find(t=>t.id===n.srv)||{}).i||0,tServe:$c?$c.serve:.4,setEnd:!!n.setEnd,endCam:!!n.srv&&(n.spin===2||!!n.big),hero:ig(n),wantReplay:!!n.replay,story:bn.tv&&bn.mode==="auto"?i0(Zf,/err|f3m|net/i.test(n.sig&&n.sig.type||""),gS++):[],sel:[],onShot:n.onShot,shown:null}}function ng(n){let e=bo,t=e.sig&&e.sig.type,i=re.tServe,s=e.steps.map(p=>({S:p,t0:i,t1:i+=Math.max(.18,p.dur/1e3)})),r=[...s].reverse().find(p=>p.S.k==="att"),a=[...s].reverse().find(p=>p.S.k==="blk"),o=p=>(e.pre.find(x=>x.id===p)||{}).i,l=pt.filter(p=>p[1]<=X0+1e-6).pop()||pt[pt.length-1],c,h=Ht+.4,u=n||(t==="block"?"block":t==="ace"?"end":"net"),d;u==="block"&&a&&r?(c=r.t1-.75,h=Math.min(Ht+.1,a.t1+.55),d=Zi.block(o(a.S.id),gs(ft[a.S.id].mv,a.t1)[1])):u==="floor"?(c=l[0]-.12,d=Zi.floor(l[3],l[2]),h=Ht+.3):u==="end"||!r?(c=Math.max(.5,re.tServe-.55),d=Zi.end(re.srvTeam,gs(ft[re.srvId].mv,re.tServe)[1]),h=Ht+.35):(c=r.t1-.8,d=Zi.net(o(r.S.id),gs(ft[r.S.id].mv,r.t1)[1]));let f=Be((h-c)/3.6,.28,.5);re.replay={cam:{...d,key:"rep"+d.key},to:h,rate:f};for(let p of Bt)p.lt=null;for(let p=0;p<=24;p++){let x=Math.max(0,c-.4+p/60);W0(x,p?1/60:0,J0(x),Wt)}Ut=Math.max(0,c),ni.length=0,re.onReplay&&re.onReplay(!0)}function ig(n){let e=n.sig&&n.sig.type,t=(i,s)=>{for(let r=n.steps.length-1;r>=0;r--){let a=n.steps[r],o=a.id&&n.pre.find(l=>l.id===a.id);if(i.includes(a.k)&&o&&(s==null||o.i===s))return a.id}return null};return e==="ace"||e==="serr"?n.srv:e==="block"?t(["blk"],n.winner):e==="attErr"||e==="f3m"?t(["att"],1-n.winner):t(["att","blk"],n.winner)}var nh={init(n){return Rf||(Nf=n||"./",Rf=(async()=>{oa=(await yf("anims.glb")).animations;try{let e=await yf("vbanim.glb");for(let t of e.animations)/^VB_/.test(t.name)&&(t.tracks=t.tracks.filter(i=>!/^(skeleton|root)\./.test(i.name)),oa.push(t))}catch(e){console.warn("vbanim",e)}for(let e of oa)yo[e.name]=e;[Df]=await Promise.all([Promise.all([0,1,2,3,4,5].map(e=>yf("b"+e+".glb"))),u0(Nf+"lod.bin")]),Df.forEach((e,t)=>(p0(e.scene,t),Bm(e.scene),km(e.scene))),await P0(null),await IS()})(),Rf)},mount(n){hr.parentElement!==n&&(n.appendChild(hr),n.appendChild(es),di=0),Xc||(Xc=!0,Ai=null,requestAnimationFrame(qc))},async idle(n){Cf=n,!(re||Bn||(await mo(n.pre),re||Bn))&&(D0(n),n.sb&&Lf(n.sb))},async play(n){let e=++$i;da=!1,zf(!1),$t.visible=!0,await mo(n.pre),e===$i&&(n.snap||D0(n),Bn={n,left:n.snap?0:1.9,max:1.85})},async again(n,e,t){if(!bo||re||Bn){t&&t();return}let i=$i;await mo(bo.pre),i===$i&&(tg({...bo,snap:!0,done:t,onPh:null,onReplay:e,label:null}),ng(n))},skip(){return re&&re.replay?(Ut=Math.max(Ut,re.replay.to),!0):!1},busy(){return!!(re||Bn)},view(n){Object.assign(bn,n),Qc=n.word||Qc},quality(n,e,t){fn=n==="auto"?{level:na[e]?e:"high",n:0,sum:0,onDrop:t}:null,ys=na[fn?fn.level:n]||na.high,Dt.setPixelRatio(Gf()),kn.shadow.mapSize.x!==ys.shadow&&(kn.shadow.mapSize.set(ys.shadow,ys.shadow),kn.shadow.map&&(kn.shadow.map.dispose(),kn.shadow.map=null)),di=0},internals(){return{hall:on,autoQ:fn,watchSpeed:Z0,waiting:Bn,idleT:To,camKey:ar,ball:$t,renderer:Dt,camera:an,scene:kt,actors:Bt,staff:Ri,plan:ft,flight:pt,rally:re,tRally:Ut,tPoint:Ht,tEnd:ts,actorById:qt}},atlasImg(){let n=Cn.rtC,e=ji*pi,t=Qi*So,i=new Uint8Array(e*t*4);return Dt.readRenderTargetPixels(n,0,0,e,t,i),Array.from(i)},atlasCov(){let n=Cn.rtC,e=ji*pi,t=Qi*So,i=new Uint8Array(e*t*4);Dt.readRenderTargetPixels(n,0,0,e,t,i);let s=[];for(let r=0;r<Vf*Q0;r++){let a=r%pi*ji,o=Math.floor(r/pi)*Qi,l=0;for(let c=0;c<Qi;c+=2)for(let h=0;h<ji;h+=2)i[((o+c)*e+a+h)*4+3]>127&&l++;s.push(l)}return s},hall:k0,crowd(n){if(!Cn)return;n.force!==void 0&&Cn.setForce(n.force),n.fill!=null&&(Cn.U.uFill.value=n.fill);let e=n.homeSide||0;Cn.hs=e,n.c0&&n.c1&&(Cn.U.uHome.value.set(e===0?n.c0:n.c1),Cn.U.uAway.value.set(e===0?n.c1:n.c0))},async sub(n){da=!1,zf(!1);{let o=Ms.get("b"+n.inP.id);n.bench=n.bench||(o?[o.ex,-2.1]:[n.i===0?4.5:13.5,-2.1])}xo.add("b"+n.inP.id),xo.add("b"+n.out);{let o=Ms.get("b"+n.out);o&&(o.wrap.visible=!1)}let e=n.pre.filter(o=>o.id!==n.inP.id).concat([Object.assign({},n.inP,{x:n.bench[0],y:n.bench[1]})]),t=$i;if(await mo(e),t!==$i){xo.clear();return}for(let o of Bt)o.idlePose=null,o.lt=null;let i=Ms.get("b"+n.inP.id);i&&(i.wrap.visible=!1),ft={},pt=[],zn=[],Ss=[],Ht=0;let s=n.i===0?7.4:10.6,r=n.pre.find(o=>o.id===n.out);for(let o of n.pre)o.id!==n.out&&(ft[o.id]={mv:[[0,o.x,o.y]],pose:[[0,9,"stand"]],face:[[0,9,{pt:[s,0]}]],jump:[],dive:[]});ft[n.inP.id]={mv:[[0,n.bench[0],n.bench[1]],[.3,n.bench[0],n.bench[1]],[1.6,s,-.62],[2.7,s,-.62],[3,s,-.3],[4.8,r.x,r.y]],pose:[[0,2.45,"walk"],[2.45,2.62,"fiveUp"],[2.62,2.85,"five"],[2.85,5.2,"walk"]],face:[[0,1.6,{pt:[s,-.62]}],[1.6,3,{key:n.out}],[3,4.8,{pt:[r.x,r.y]}],[4.8,9,{pt:[9,r.y]}]],jump:[],dive:[]},ft[n.out]={mv:[[0,r.x,r.y],[.5,r.x,r.y],[2.3,s,.05],[2.9,s,.05],[4.8,n.bench[0],n.bench[1]+.35]],pose:[[0,2.3,"walk"],[2.3,2.45,"fiveUp"],[2.45,2.85,"five"],[2.85,5.2,"walk"]],face:[[0,2.3,{pt:[s,.05]}],[2.3,2.9,{key:n.inP.id}],[2.9,4.8,{pt:[n.bench[0],n.bench[1]]}],[4.8,9,{pt:[n.bench[0],5]}]],jump:[],dive:[]},ts=5.6,Ut=0,$t.visible=!1;let a=qt.get(n.out);re={done:()=>{$t.visible=!0,Ht=1e9,a&&(a.wrap.visible=!1),xo.clear();for(let o of["b"+n.inP.id,"b"+n.out]){let l=Ms.get(o);l&&(l.wrap.visible=Ri.includes(l))}for(let o in ft){let l=ft[o],c=Yf(l.mv,ts),h=(l.face||[]).slice(-1)[0];ft[o]={mv:[[0,c[0],c[1]]],face:h?[[-1,1e9,h[2]]]:[],pose:[],jump:[],dive:[]}}n.done&&n.done()},onPh:null,paused:()=>!1,label:null,marks:[],lastPh:null,sub:!0,subTeam:n.i}},async greet(n){let e=$i;if(await mo(n.pre),e===$i){for(let t of Bt)t.idlePose=null,t.lt=null;PS(n.pre),n.sb&&Lf(n.sb),Ut=0,$t.visible=!1,re={done:()=>{$t.visible=!0,Ht=1e9,Cf&&nh.idle(Cf),n.done&&n.done()},onPh:null,paused:()=>!1,label:null,marks:[],lastPh:null,greet:!0}}},async bench(n){oa.length&&await P0(n)},setInfo(n){let e=qt.get(n),t=i=>{let s=new F;return i.getWorldPosition(s),s.toArray().map(r=>+r.toFixed(3))};return{ball:$t.position.toArray().map(i=>+i.toFixed(3)),head:t(e.bones.head),hl:t(e.bones.ha[0]),hr:t(e.bones.ha[1]),fl:t(e.bones.fing[0]),sk:e.sk}},diveInfo(){let n=[];for(let e of Bt){let t=ft[e.key];if(!t||!t.dive||!t.dive.length)continue;let i=t.dive[t.dive.length-1],s=new F(0,0,1).applyQuaternion(e.wrap.quaternion),r=new F;e.bones.head.getWorldPosition(r),n.push({k:e.key,x:+e.x.toFixed(2),z:+e.z.toFixed(2),tgt:i[2].map(a=>+a.toFixed(2)),win:[i[0],i[1]].map(a=>+a.toFixed(2)),th:+(e.th||0).toFixed(2),fwd:[+s.x.toFixed(2),+s.y.toFixed(2),+s.z.toFixed(2)],head:r.toArray().map(a=>+a.toFixed(2)),face:+e.face.toFixed(2),diveA:e.diveA,need:e._need,nb:e._nb,wy:e.wrap.position.y})}return{t:Ut,ball:$t.position.toArray().map(e=>+e.toFixed(2)),d:n}},refInfo(){return Ri.filter(n=>n.mode==="stand").map(n=>{let e=new F;return n.bones.head.getWorldPosition(e),[n.key,n.wrap.visible,n.wrap.position.toArray(),e.toArray(),n.gw]})},tcheck(){let n=[],e=t=>{let i=new F;return t.getWorldPosition(i),i};for(let t of[...Bt,...Ri]){let i=Qe(t,[0,0,1]),s=0;for(let r=0;r<2;r++){let a=e(t.bones.la[r]).sub(e(t.bones.ua[r])).normalize();Math.abs(a.y)<.3&&Math.abs(a.dot(i))>.8&&s++}s===2&&n.push([t.key,Ff(t,ft[t.key],Ut),t.mode||"",+Ut.toFixed(2)])}return n},allow(n,e){aa={t:Wt,dur:e||1,team:n}},timeline(){return $c},clock(){return re&&!re.replay?Ut:null},debugCam(n){Bf=n,Of=!0},debugInfo(n){let e=qt.get(n),t=i=>{let s=new F;return i.getWorldPosition(s),[s.x,s.y,s.z].map(r=>+r.toFixed(3))};return{vn:Ut,sc:ft[n],pn:e?Ff(e,ft[n],Ut):null,T:pt.length?pt[1]&&pt[1][1]:0,touch:zn,pl:Bt.map(i=>[i.key,i.x,i.z,i.face]),b:e?{h:e.height,w:e.w,Lu:e.Lu,Lf:e.Lf,armW:e.armW,mv:e._mv,c:e._c,head:t(e.bones.head),ua:e.bones.ua.map(t),la:e.bones.la.map(t),ha:e.bones.ha.map(t),mi:e.bones.fing.map(t),ft:e.bones.ball.map(t),ix:["index_01_l","index_01_r"].map(i=>t(e.root.getObjectByName(i))),pk:["pinky_01_l","pinky_01_r"].map(i=>t(e.root.getObjectByName(i))),ball:t($t)}:null}},manual(n){kf=!!n,n||(Xc=!0,Ai=null,requestAnimationFrame(qc))},tick(n,e){Ai=Ai??0,qc(Ai+n,e?"nr":!0)},stop(){if($i++,Bn=null,re){let n=re;re=null,eg(),K0(n),n.done&&n.done()}}},NS={VB_Attack:ut.VB_Attack.t,VB_JumpServe:ut.VB_JumpServe.t,VB_FloatServe:ut.VB_FloatServe.t};function DS(n,e,t){let i=NS[e];if(i==null)return;let s=t-i;if(s<-.38||s>.3)return;let r=s<-.25?(s+.38)/.13:s>.18?1-(s-.18)/.12:1;if(r<=0)return;let a=()=>new F,o=n.bones.ua[1],l=n.bones.la[1],c=n.bones.ha[1],h=n.bones.fing[1],u=n._ix||(n._ix=n.root.getObjectByName("index_01_r")),d=n._pk||(n._pk=n.root.getObjectByName("pinky_01_r"));if(!u||!d)return;let p=a().set(Math.cos(n.face),0,-Math.sin(n.face)).clone().multiplyScalar(.95).add(a().set(0,-.2,0)).normalize(),x=y=>y.getWorldPosition(a()),g=()=>{let y=x(c),M=x(h).clone().sub(y);return x(u).sub(x(d)).cross(M).normalize()},m=(y,v,M)=>{let _=y.parent.getWorldQuaternion(c.quaternion.clone()),b=c.quaternion.clone().setFromAxisAngle(v,M);y.quaternion.copy(_.clone().invert().multiply(b).multiply(_).multiply(y.quaternion)),y.updateMatrixWorld(!0)},S=y=>{let v=g(),M=v.clone().sub(y.clone().multiplyScalar(v.dot(y))),_=p.clone().sub(y.clone().multiplyScalar(p.dot(y)));return M.lengthSq()<1e-6||_.lengthSq()<1e-6?0:(M.normalize(),_.normalize(),Math.atan2(y.dot(M.clone().cross(_)),M.dot(_)))},w=x(c).sub(x(o)).normalize();if(m(o,w,S(w)*.45*r),w=x(c).sub(x(l)).normalize(),m(l,w,S(w)*.7*r),w=x(h).sub(x(c)).normalize(),m(c,w,S(w)*r),Math.abs(s)<.07){let y=x(c);_o={p:y.clone().add(x(h).sub(y).multiplyScalar(.75)).add(g().multiplyScalar(.125)).toArray(),w:1-Math.abs(s)/.07}}}var _o=null;window.M3D=nh;var vA=nh;export{vA as default};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
