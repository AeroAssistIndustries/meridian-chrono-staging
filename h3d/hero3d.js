var $h=0,sc=1,Jh=2;var Hr=1,Kh=2,Us=3,Li=0,Gt=1,Wt=2,Ki=0,Vs=1,qn=2,rc=3,ac=4,jh=5;var ji=100,eu=101,tu=102,nu=103,iu=104,su=200,ru=201,au=202,ou=203,oc=204,lc=205,lu=206,cu=207,hu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,Ra=0,Ca=1,La=2,bs=3,Ia=4,Pa=5,Na=6,Da=7,cc=0,xu=1,_u=2,Yn=0,hc=1,uc=2,dc=3,es=4,fc=5,pc=6,mc=7;var gc=300,ui=301,Ii=302,Ur=303,Vr=304,yi=1e3,Mn=1001,Ts=1002,wt=1003,co=1004;var xc=1005;var zt=1006,Mu=1007;var ts=1008;var rn=1009,_c=1010,Mc=1011,Fs=1012,ho=1013,In=1014,nn=1015,Pn=1016,uo=1017,fo=1018,ns=1020,yc=35902,vc=35899,Sc=1021,bc=1022,Nn=1023,zn=1026,$n=1027,po=1028,mo=1029,Pi=1030,go=1031;var xo=1033,Fr=33776,Or=33777,Br=33778,zr=33779,_o=35840,Mo=35841,yo=35842,vo=35843,So=36196,bo=37492,To=37496,Eo=37488,wo=37489,kr=37490,Qo=37491,Ao=37808,Ro=37809,Co=37810,Lo=37811,Io=37812,Po=37813,No=37814,Do=37815,Ho=37816,Uo=37817,Vo=37818,Fo=37819,Oo=37820,Bo=37821,zo=36492,ko=36494,Go=36495,Wo=36283,Zo=36284,Gr=36285,Xo=36286;var or=2300,Ha=2301,Qa=2302,Wl=2303,Zl=2400,Xl=2401,ql=2402;var yu=3200;var qo=0,vu=1,di="",Lt="srgb",lr="srgb-linear",cr="linear",pt="srgb";var Aa=7680;var Su=519,bu=512,Tu=513,Eu=514,Tc=515,wu=516,Qu=517,Ec=518,wc=519,Au=35044;var Qc="300 es",yn=2e3,Es=2001;function Od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Bd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bd.Float16Array=Float16Array);function zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){let i=hr("canvas");return i.style.display="block",i}var dh={},ws=null;function Ac(...i){let e="THREE."+i.shift();ws?ws("log",e,...i):console.log(e,...i)}function Cu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=Cu(i);let e="THREE."+i.shift();if(ws)ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Cu(i);let e="THREE."+i.shift();if(ws)ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vn(...i){let e=i.join(" ");e in dh||(dh[e]=!0,Xe(...i))}function Lu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Iu={[Ra]:Ra,[La]:Na,[Ia]:Ia,[bs]:Pa,[Ca]:Ca,[Na]:La,[Da]:Da,[Pa]:bs},kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _l=Math.PI/180,Ua=180/Math.PI;function Os(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function kd(i,e){return(i%e+e)%e}function Ml(i,e,t){return(1-t)*i+t*e}function Yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],f=r[a+3];if(d!==f||l!==u||c!==p||h!==x){let g=l*u+c*p+h*x+d*f;g<0&&(u=-u,p=-p,x=-x,f=-f,g=-g);let m=1-o;if(g<.9995){let T=Math.acos(g),R=Math.sin(T);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R,l=l*m+u*o,c=c*m+p*o,h=h*m+x*o,d=d*m+f*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+x*o,d=d*m+f*o;let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*d+l*p-c*u,e[t+1]=l*x+h*u+c*d-o*p,e[t+2]=c*x+h*p+o*u-l*d,e[t+3]=h*x-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"YXZ":this._x=u*h*d+c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"ZXY":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d-u*p*x;break;case"ZYX":this._x=u*h*d-c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d+u*p*x;break;case"YZX":this._x=u*h*d+c*p*x,this._y=c*p*d+u*h*x,this._z=c*h*x-u*p*d,this._w=c*h*d-u*p*x;break;case"XZY":this._x=u*h*d-c*p*x,this._y=c*p*d-u*h*x,this._z=c*h*x+u*p*d,this._w=c*h*d+u*p*x;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new Y,fh=new Gn,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],x=n[8],f=s[0],g=s[3],m=s[6],T=s[1],R=s[4],y=s[7],C=s[2],Q=s[5],_=s[8];return r[0]=a*f+o*T+l*C,r[3]=a*g+o*R+l*Q,r[6]=a*m+o*y+l*_,r[1]=c*f+h*T+d*C,r[4]=c*g+h*R+d*Q,r[7]=c*m+h*y+d*_,r[2]=u*f+p*T+x*C,r[5]=u*g+p*R+x*Q,r[8]=u*m+p*y+x*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,x=t*d+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/x;return e[0]=d*f,e[1]=(s*c-h*n)*f,e[2]=(o*n-s*a)*f,e[3]=u*f,e[4]=(h*t-s*l)*f,e[5]=(s*r-o*t)*f,e[6]=p*f,e[7]=(n*l-c*t)*f,e[8]=(a*t-n*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vl.makeScale(e,t)),this}rotate(e){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vl=new ke,ph=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pt&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:cr,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),i}var ct=Zd();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,Va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=hr("canvas")),ls.width=e.width,ls.height=e.height;let s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xd=0,Qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var qd=0,bl=new Y,en=class i extends kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=zt,a=ts,o=Nn,l=rn,c=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Os(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Ts:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Ts:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=gc;en.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],x=l[9],f=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-f)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+f)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,y=(p+1)/2,C=(m+1)/2,Q=(h+u)/4,_=(d+f)/4,E=(x+g)/4;return R>y&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=Q/n,r=_/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=Q/s,r=E/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=_/r,s=E/r),this.set(n,s,r,t),this}let T=Math.sqrt((g-x)*(g-x)+(d-f)*(d-f)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(g-x)/T,this.y=(d-f)/T,this.z=(u-h)/T,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fa=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ht=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,p,x,f,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,p,x,f,g)}set(e,t,n,s,r,a,o,l,c,h,d,u,p,x,f,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=x,m[11]=f,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,x=o*h,f=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+x*c,t[5]=u-f*c,t[9]=-o*l,t[2]=f-u*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,x=c*h,f=c*d;t[0]=u+f*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=f+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,x=c*h,f=c*d;t[0]=u-f*o,t[4]=-a*d,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=f-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,x=o*h,f=o*d;t[0]=l*h,t[4]=x*c-p,t[8]=u*c+f,t[1]=l*d,t[5]=f*c+u,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,x=o*l,f=o*c;t[0]=l*h,t[4]=f-u*d,t[8]=x*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+x,t[10]=u-f*d}else if(e.order==="XZY"){let u=a*l,p=a*c,x=o*l,f=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+f,t[5]=a*h,t[9]=p*d-x,t[2]=x*d-p,t[6]=o*h,t[10]=f*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yd,e,$d)}lookAt(e,t,n){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),gi.crossVectors(n,on),gi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),gi.crossVectors(n,on)),gi.normalize(),jr.crossVectors(on,gi),s[0]=gi.x,s[4]=jr.x,s[8]=on.x,s[1]=gi.y,s[5]=jr.y,s[9]=on.y,s[2]=gi.z,s[6]=jr.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],x=n[2],f=n[6],g=n[10],m=n[14],T=n[3],R=n[7],y=n[11],C=n[15],Q=s[0],_=s[4],E=s[8],F=s[12],U=s[1],X=s[5],te=s[9],V=s[13],j=s[2],ee=s[6],ce=s[10],ie=s[14],re=s[3],z=s[7],Z=s[11],de=s[15];return r[0]=a*Q+o*U+l*j+c*re,r[4]=a*_+o*X+l*ee+c*z,r[8]=a*E+o*te+l*ce+c*Z,r[12]=a*F+o*V+l*ie+c*de,r[1]=h*Q+d*U+u*j+p*re,r[5]=h*_+d*X+u*ee+p*z,r[9]=h*E+d*te+u*ce+p*Z,r[13]=h*F+d*V+u*ie+p*de,r[2]=x*Q+f*U+g*j+m*re,r[6]=x*_+f*X+g*ee+m*z,r[10]=x*E+f*te+g*ce+m*Z,r[14]=x*F+f*V+g*ie+m*de,r[3]=T*Q+R*U+y*j+C*re,r[7]=T*_+R*X+y*ee+C*z,r[11]=T*E+R*te+y*ce+C*Z,r[15]=T*F+R*V+y*ie+C*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],x=e[3],f=e[7],g=e[11],m=e[15],T=l*p-c*u,R=o*p-c*d,y=o*u-l*d,C=a*p-c*h,Q=a*u-l*h,_=a*d-o*h;return t*(f*T-g*R+m*y)-n*(x*T-g*C+m*Q)+s*(x*R-f*C+m*_)-r*(x*y-f*Q+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],x=e[12],f=e[13],g=e[14],m=e[15],T=t*o-n*a,R=t*l-s*a,y=t*c-r*a,C=n*l-s*o,Q=n*c-r*o,_=s*c-r*l,E=h*f-d*x,F=h*g-u*x,U=h*m-p*x,X=d*g-u*f,te=d*m-p*f,V=u*m-p*g,j=T*V-R*te+y*X+C*U-Q*F+_*E;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ee=1/j;return e[0]=(o*V-l*te+c*X)*ee,e[1]=(s*te-n*V-r*X)*ee,e[2]=(f*_-g*Q+m*C)*ee,e[3]=(u*Q-d*_-p*C)*ee,e[4]=(l*U-a*V-c*F)*ee,e[5]=(t*V-s*U+r*F)*ee,e[6]=(g*y-x*_-m*R)*ee,e[7]=(h*_-u*y+p*R)*ee,e[8]=(a*te-o*U+c*E)*ee,e[9]=(n*U-t*te-r*E)*ee,e[10]=(x*Q-f*y+m*T)*ee,e[11]=(d*y-h*Q-p*T)*ee,e[12]=(o*F-a*X-l*E)*ee,e[13]=(t*X-n*F+s*E)*ee,e[14]=(f*R-x*C-g*T)*ee,e[15]=(h*C-d*R+u*T)*ee,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,x=r*d,f=a*h,g=a*d,m=o*d,T=l*c,R=l*h,y=l*d,C=n.x,Q=n.y,_=n.z;return s[0]=(1-(f+m))*C,s[1]=(p+y)*C,s[2]=(x-R)*C,s[3]=0,s[4]=(p-y)*Q,s[5]=(1-(u+m))*Q,s[6]=(g+T)*Q,s[7]=0,s[8]=(x+R)*_,s[9]=(g-T)*_,s[10]=(1-(u+f))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);let c=1/a,h=1/o,d=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,t.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=yn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),x,f;if(l)x=r/(a-r),f=a*r/(a-r);else if(o===yn)x=-(a+r)/(a-r),f=-2*a*r/(a-r);else if(o===Es)x=-a/(a-r),f=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=yn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),x,f;if(l)x=1/(a-r),f=a/(a-r);else if(o===yn)x=-2/(a-r),f=-(a+r)/(a-r);else if(o===Es)x=-1/(a-r),f=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cs=new Y,wn=new ht,Yd=new Y(0,0,0),$d=new Y(1,1,1),gi=new Y,jr=new Y,on=new Y,gh=new ht,xh=new Gn,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xh.setFromEuler(this),this.setFromQuaternion(xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jd=0,_h=new Y,hs=new Gn,ti=new ht,ea=new Y,Ks=new Y,Kd=new Y,jd=new Gn,Mh=new Y(1,0,0),yh=new Y(0,1,0),vh=new Y(0,0,1),Sh={type:"added"},ef={type:"removed"},us={type:"childadded",child:null},Tl={type:"childremoved",child:null},El=!0,wl=!0,dn=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new li,n=new Gn,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new ke}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=El,this.matrixWorldAutoUpdate=wl,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(Mh,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mh,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ks,ea,this.up):ti.lookAt(ea,Ks,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ti),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sh),us.child=e,this.dispatchEvent(us),us.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sh),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,Kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wl=e}};dn.DEFAULT_UP=new Y(0,1,0);var Dt=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},tf={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let f of e.hand.values()){let g=t.getJointPose(f,n),m=this._getHandJoint(c,f);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},ki={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=kd(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ql(a,r,e+1/3),this.g=Ql(a,r,e),this.b=Ql(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=Pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ct.workingToColorSpace(Yt.copy(this),e),Math.round(rt(Yt.r*255,0,255))*65536+Math.round(rt(Yt.g*255,0,255))*256+Math.round(rt(Yt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,s=Yt.g,r=Yt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=Lt){ct.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,s=Yt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(ki),Qn.s===0&&(Qn.h=ki.h),ki.s===0&&(ki.h=Qn.h);let n=Ml(Qn.h,ki.h,t),s=Ml(Qn.s,ki.s,t),r=Ml(Qn.l,ki.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new qe;qe.NAMES=Pu;var ci=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},An=new Y,ni=new Y,Al=new Y,ii=new Y,ds=new Y,fs=new Y,bh=new Y,Rl=new Y,Cl=new Y,Ll=new Y,Il=new gt,Pl=new gt,Nl=new gt,dr=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),ni.subVectors(n,t),Al.subVectors(e,t);let a=An.dot(An),o=An.dot(ni),l=An.dot(Al),c=ni.dot(ni),h=ni.dot(Al),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Il.setScalar(0),Pl.setScalar(0),Nl.setScalar(0),Il.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Il,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Nl,r.z),a}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),ni.subVectors(e,t),An.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),An.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),fs.subVectors(r,n),Rl.subVectors(e,n);let l=ds.dot(Rl),c=fs.dot(Rl);if(l<=0&&c<=0)return t.copy(n);Cl.subVectors(e,s);let h=ds.dot(Cl),d=fs.dot(Cl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ds,a);Ll.subVectors(e,r);let p=ds.dot(Ll),x=fs.dot(Ll);if(x>=0&&p<=x)return t.copy(r);let f=p*c-l*x;if(f<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(fs,o);let g=h*x-p*d;if(g<=0&&d-h>=0&&p-x>=0)return bh.subVectors(r,s),o=(d-h)/(d-h+(p-x)),t.copy(s).addScaledVector(bh,o);let m=1/(g+f+u);return a=f*m,o=u*m,t.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(js),na.subVectors(this.max,js),ps.subVectors(e.a,js),ms.subVectors(e.b,js),gs.subVectors(e.c,js),!Dl(nf,ps,ms,gs,na)))return!1;xi.subVectors(ms,ps),_i.subVectors(gs,ms),Gi.subVectors(ps,gs);let t=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Gi.z,Gi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Gi.z,0,-Gi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Gi.y,Gi.x,0];return Dl(t,ps,ms,gs,na)?(ia.crossVectors(xi,_i),t=[ia.x,ia.y,ia.z],Dl(t,ps,ms,gs,na)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Rn=new Y,ta=new Wn,ps=new Y,ms=new Y,gs=new Y,xi=new Y,_i=new Y,Gi=new Y,js=new Y,na=new Y,ia=new Y,Wi=new Y,nf=[1,0,0,0,1,0,0,0,1];function Dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Wi.fromArray(i,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=e.dot(Wi),c=t.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ct=new Y,sa=new _e,sf=0,hn=class extends kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Au,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?Rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wd(e,this.array)}};var Cs=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ls=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},rf=new Wn,er=new Y,Hl=new Y,vi=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Hl)),this.expandByPoint(er.copy(e.center).sub(Hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},af=0,_n=new ht,Ul=new dn,xs=new Y,ln=new Wn,tr=new Wn,On=new Y,ra=new Y,aa=new Y,bt=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Od(e)?Ls:Cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,ln.min),aa.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(ra.addVectors(ln.min,tr.min),aa.addVectors(ln.max,tr.max),ln.expandByPoint(ra),ln.expandByPoint(aa)):(ln.expandByPoint(tr.min),ln.expandByPoint(tr.max))}ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)On.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(On));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)On.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(e,c),On.add(xs)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new Y,l[F]=new Y;let h=new Y,d=new Y,u=new Y,p=new _e,x=new _e,f=new _e,g=new Y,m=new Y;function T(F,U,X){c[F]=c[U]=c[X]=1,h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,U),u.fromBufferAttribute(n,X),p.fromBufferAttribute(r,F),x.fromBufferAttribute(r,U),f.fromBufferAttribute(r,X),d.sub(h),u.sub(h),x.sub(p),f.sub(p);let te=1/(x.x*f.y-f.x*x.y);isFinite(te)&&(g.copy(d).multiplyScalar(f.y).addScaledVector(u,-x.y).multiplyScalar(te),m.copy(u).multiplyScalar(x.x).addScaledVector(d,-f.x).multiplyScalar(te),o[F].add(g),o[U].add(g),o[X].add(g),l[F].add(m),l[U].add(m),l[X].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let F=0,U=R.length;F<U;++F){let X=R[F],te=X.start,V=X.count;for(let j=te,ee=Math.min(e.count,te+V);j<ee;j+=3)T(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let y=new Y,C=new Y,Q=new Y,_=new Y;function E(F){Q.fromBufferAttribute(s,F),_.copy(Q);let U=o[F];y.copy(U),y.sub(Q.multiplyScalar(Q.dot(U))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),C.crossVectors(_,U);let te=C.dot(l[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,te)}for(let F=0,U=n.count;F<U;++F)c[F]&&E(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,d=new Y;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),f=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let f=0,g=l.length;f<g;f++){o.isInterleavedBufferAttribute?p=l[f]*o.data.stride+o.offset:p=l[f]*h;for(let m=0;m<h;m++)u[x++]=c[p++]}return new hn(u,h,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vl=new Y,of=new Y,lf=new ke,Cn=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vl.subVectors(n,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lf.getNormalMatrix(e),s=this.coplanarPoint(Vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cf=0,Si=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Vs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=lc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ri=new Y,Fl=new Y,oa=new Y,la=new Y,fr=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fl.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),la.copy(this.origin).sub(Fl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oa),o=la.dot(this.direction),l=-la.dot(oa),c=la.lengthSq(),h=Math.abs(1-a*a),d,u,p,x;if(h>0)if(d=a*l-o,u=a*o-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let f=1/h;d*=f,u*=f,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fl).addScaledVector(oa,u),p}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,x=t.x-a.x,f=t.y-a.y,g=t.z-a.z,m=n.x-a.x,T=n.y-a.y,R=n.z-a.z,y=Math.abs(l),C=Math.abs(c),Q=Math.abs(h),_,E,F,U,X,te,V,j,ee,ce,ie,re;if(y>=C&&y>=Q?(F=l,te=d,ee=x,re=m,l>=0?(_=c,E=h,U=u,X=p,V=f,j=g,ce=T,ie=R):(_=h,E=c,U=p,X=u,V=g,j=f,ce=R,ie=T)):C>=Q?(F=c,te=u,ee=f,re=T,c>=0?(_=h,E=l,U=p,X=d,V=g,j=x,ce=R,ie=m):(_=l,E=h,U=d,X=p,V=x,j=g,ce=m,ie=R)):(F=h,te=p,ee=g,re=R,h>=0?(_=l,E=c,U=d,X=u,V=x,j=f,ce=m,ie=T):(_=c,E=l,U=u,X=d,V=f,j=x,ce=T,ie=m)),F===0)return null;let z=_/F,Z=E/F,de=1/F,ve=U-z*te,se=X-Z*te,H=V-z*ee,J=j-Z*ee,ne=ce-z*re,fe=ie-Z*re,S=ne*J-fe*H,v=ve*fe-se*ne,M=H*se-J*ve;if(s){if(S<0||v<0||M<0)return null}else if((S<0||v<0||M<0)&&(S>0||v>0||M>0))return null;let b=S+v+M;if(b===0)return null;let N=de*(S*te+v*ee+M*re);return(b>0?N<0:N>0)?null:this.at(N/b,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Th=new ht,Zi=new fr,ca=new vi,Eh=new Y,ha=new Y,ua=new Y,da=new Y,wh=new Y,Qh=new Y,Ah=new Y,fa=new _e,pa=new _e,ma=new _e,Ol=new gt,ga=new gt,Rh=new Y,xa=new Y,xt=class extends dn{constructor(e=new bt,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ga.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Ol.fromBufferAttribute(a[c],t),o?ga.addScaledVector(Ol,d):ga.addScaledVector(Ol.sub(n),d))}n.add(ga)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(ca.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(ca,Eh)===null||Zi.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(Th.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Th),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,f=u.length;x<f;x++){let g=u[x],m=a[g.materialIndex],T=Math.max(g.start,p.start),R=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=T,C=R;y<C;y+=3){let Q=o.getX(y),_=o.getX(y+1),E=o.getX(y+2);s=_a(this,m,e,n,c,h,d,Q,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),f=Math.min(o.count,p.start+p.count);for(let g=x,m=f;g<m;g+=3){let T=o.getX(g),R=o.getX(g+1),y=o.getX(g+2);s=_a(this,a,e,n,c,h,d,T,R,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,f=u.length;x<f;x++){let g=u[x],m=a[g.materialIndex],T=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=T,C=R;y<C;y+=3){let Q=y,_=y+1,E=y+2;s=_a(this,m,e,n,c,h,d,Q,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),f=Math.min(l.count,p.start+p.count);for(let g=x,m=f;g<m;g+=3){let T=g,R=g+1,y=g+2;s=_a(this,a,e,n,c,h,d,T,R,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function hf(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Li,o),l===null)return null;xa.copy(o),xa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:i}}function _a(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ha),i.getVertexAttribute("position",l,ua),i.getVertexAttribute("position",c,da);let h=hf(i,e,t,n,ha,ua,da,Rh);if(h){let d=new Y;dr.getBarycoord(Rh,ha,ua,da,d),s&&(i.getVertexAttribute("uv",o,fa),i.getVertexAttribute("uv",l,pa),i.getVertexAttribute("uv",c,ma),h.uv=new _e().addScaledVector(fa,d.x).addScaledVector(pa,d.y).addScaledVector(ma,d.z)),r&&(i.getVertexAttribute("uv1",o,fa),i.getVertexAttribute("uv1",l,pa),i.getVertexAttribute("uv1",c,ma),h.uv1=new _e().addScaledVector(fa,d.x).addScaledVector(pa,d.y).addScaledVector(ma,d.z)),a&&(i.getVertexAttribute("normal",o,wh),i.getVertexAttribute("normal",l,Qh),i.getVertexAttribute("normal",c,Ah),h.normal=new Y().addScaledVector(wh,d.x).addScaledVector(Qh,d.y).addScaledVector(Ah,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};dr.getNormal(ha,ua,da,u.normal),h.face=u,h.barycoord=d}return h}var pr=class extends en{constructor(e=null,t=1,n=1,s,r,a,o,l,c=wt,h=wt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new ht,Ch=new ht,Ma=[],Lh=new Wn,uf=new ht,nr=new xt,ir=new vi,mr=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,uf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),Lh.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(Lh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),ir.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Ch.multiplyMatrices(n,_s),nr.matrixWorld=Ch,nr.raycast(e,Ma);for(let a=0,o=Ma.length;a<o;a++){let l=Ma[a];l.instanceId=r,l.object=this,t.push(l)}Ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,po,nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xi=new vi,df=new _e(.5,.5),ya=new Y,bi=class{constructor(e=new Cn,t=new Cn,n=new Cn,s=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],p=r[7],x=r[8],f=r[9],g=r[10],m=r[11],T=r[12],R=r[13],y=r[14],C=r[15];if(s[0].setComponents(c-a,p-h,m-x,C-T).normalize(),s[1].setComponents(c+a,p+h,m+x,C+T).normalize(),s[2].setComponents(c+o,p+d,m+f,C+R).normalize(),s[3].setComponents(c-o,p-d,m-f,C-R).normalize(),n)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,p-u,m-g,C-y).normalize();else if(s[4].setComponents(c-l,p-u,m-g,C-y).normalize(),t===yn)s[5].setComponents(c+l,p+u,m+g,C+y).normalize();else if(t===Es)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=df.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ih=new ht,Ba=class i{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Ih,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var gr=class extends en{constructor(e=[],t=ui,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zn=class extends en{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends en{constructor(e,t,n=In,s,r,a,o=wt,l=wt,c,h=zn,d=1){if(h!==zn&&h!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xr=class extends hi{constructor(e,t=In,n=ui,s,r,a=wt,o=wt,l,c=zn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_r=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fn=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function x(f,g,m,T,R,y,C,Q,_,E,F){let U=y/_,X=C/E,te=y/2,V=C/2,j=Q/2,ee=_+1,ce=E+1,ie=0,re=0,z=new Y;for(let Z=0;Z<ce;Z++){let de=Z*X-V;for(let ve=0;ve<ee;ve++){let se=ve*U-te;z[f]=se*T,z[g]=de*R,z[m]=j,c.push(z.x,z.y,z.z),z[f]=0,z[g]=0,z[m]=Q>0?1:-1,h.push(z.x,z.y,z.z),d.push(ve/_),d.push(1-Z/E),ie+=1}}for(let Z=0;Z<E;Z++)for(let de=0;de<_;de++){let ve=u+de+ee*Z,se=u+de+ee*(Z+1),H=u+(de+1)+ee*(Z+1),J=u+(de+1)+ee*Z;l.push(ve,se,J),l.push(se,H,J),re+=6}o.addGroup(p,re,F),p+=re,u+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mr=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new Y,h=new _e;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qi=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],x=0,f=[],g=n/2,m=0;T(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function T(){let y=new Y,C=new Y,Q=0,_=(t-e)/n;for(let E=0;E<=r;E++){let F=[],U=E/r,X=U*(t-e)+e;for(let te=0;te<=s;te++){let V=te/s,j=V*l+o,ee=Math.sin(j),ce=Math.cos(j);C.x=X*ee,C.y=-U*n+g,C.z=X*ce,d.push(C.x,C.y,C.z),y.set(ee,_,ce).normalize(),u.push(y.x,y.y,y.z),p.push(V,1-U),F.push(x++)}f.push(F)}for(let E=0;E<s;E++)for(let F=0;F<r;F++){let U=f[F][E],X=f[F+1][E],te=f[F+1][E+1],V=f[F][E+1];(e>0||F!==0)&&(h.push(U,X,V),Q+=3),(t>0||F!==r-1)&&(h.push(X,te,V),Q+=3)}c.addGroup(m,Q,0),m+=Q}function R(y){let C=x,Q=new _e,_=new Y,E=0,F=y===!0?e:t,U=y===!0?1:-1;for(let te=1;te<=s;te++)d.push(0,g*U,0),u.push(0,U,0),p.push(.5,.5),x++;let X=x;for(let te=0;te<=s;te++){let j=te/s*l+o,ee=Math.cos(j),ce=Math.sin(j);_.x=F*ce,_.y=g*U,_.z=F*ee,d.push(_.x,_.y,_.z),u.push(0,U,0),Q.x=ee*.5+.5,Q.y=ce*.5*U+.5,p.push(Q.x,Q.y),x++}for(let te=0;te<s;te++){let V=C+te,j=X+te;y===!0?h.push(j,j+1,V):h.push(j+1,j,V),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new _e:new Y);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,s=[],r=[],a=[],o=new Y,l=new ht;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(rt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(rt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ps=class extends pn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new _e){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},za=class extends Ps{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ph=new Y,Nh=new Y,Bl=new Cc,zl=new Cc,kl=new Cc,Ns=class extends pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nh.subVectors(s[0],s[1]).add(s[0]),c=Nh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ph),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);f<1e-4&&(f=1),x<1e-4&&(x=f),g<1e-4&&(g=f),Bl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,x,f,g),zl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,x,f,g),kl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,x,f,g)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),zl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),kl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Bl.calc(l),zl.calc(l),kl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ff(i,e){let t=1-i;return t*t*e}function pf(i,e){return 2*(1-i)*i*e}function mf(i,e){return i*i*e}function rr(i,e,t,n){return ff(i,e)+pf(i,t)+mf(i,n)}function gf(i,e){let t=1-i;return t*t*t*e}function xf(i,e){let t=1-i;return 3*t*t*i*e}function _f(i,e){return 3*(1-i)*i*i*e}function Mf(i,e){return i*i*i*e}function ar(i,e,t,n,s){return gf(i,e)+xf(i,t)+_f(i,n)+Mf(i,s)}var yr=class extends pn{constructor(e=new _e,t=new _e,n=new _e,s=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends pn{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y),ar(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vr=class extends pn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends pn{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sr=class extends pn{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends pn{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y),rr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Dh(o,l.x,c.x,h.x,d.x),Dh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _e().fromArray(s))}return this}},Wa=Object.freeze({__proto__:null,ArcCurve:za,CatmullRomCurve3:Ns,CubicBezierCurve:yr,CubicBezierCurve3:ka,EllipseCurve:Ps,LineCurve:vr,LineCurve3:Ga,QuadraticBezierCurve:Sr,QuadraticBezierCurve3:br,SplineCurve:Tr}),Za=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},kt=class extends Za{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new vr(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Sr(this.currentPoint.clone(),new _e(e,t),new _e(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new yr(this.currentPoint.clone(),new _e(e,t),new _e(n,s),new _e(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Tr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ps(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ht=class extends kt{constructor(e){super(e),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new kt().fromJSON(s))}return this}};function yf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Ef(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let u=t;u<s;u+=t){let p=i[u],x=i[u+1];p<o&&(o=p),x<l&&(l=x),p>h&&(h=p),x>d&&(d=x)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Er(r,a,t,o,l,c,0),a}function Nu(i,e,t,n,s){let r;if(s===Hf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Hh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Hh(a/n|0,i[a],i[a+1],r);return r&&Ds(r,r.next)&&(Qr(r),r=r.next),r}function Yi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ds(t,t.next)||Et(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Er(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Cf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sf(i,n,s,r):vf(i)){e.push(l.i,i.i,c.i),Qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=bf(Yi(i),e),Er(i,e,t,n,s,r,2)):a===2&&Tf(i,e,t,n,s,r):Er(Yi(i),e,t,n,s,r,1);break}}}function vf(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=u&&x.y>=d&&x.y<=p&&sr(s,o,r,l,a,c,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Sf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Et(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),x=Math.min(h,d,u),f=Math.max(o,l,c),g=Math.max(h,d,u),m=Yl(p,x,e,t,n),T=Yl(f,g,e,t,n),R=i.prevZ,y=i.nextZ;for(;R&&R.z>=m&&y&&y.z<=T;){if(R.x>=p&&R.x<=f&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&sr(o,h,l,d,c,u,R.x,R.y)&&Et(R.prev,R,R.next)>=0||(R=R.prevZ,y.x>=p&&y.x<=f&&y.y>=x&&y.y<=g&&y!==s&&y!==a&&sr(o,h,l,d,c,u,y.x,y.y)&&Et(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;R&&R.z>=m;){if(R.x>=p&&R.x<=f&&R.y>=x&&R.y<=g&&R!==s&&R!==a&&sr(o,h,l,d,c,u,R.x,R.y)&&Et(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;y&&y.z<=T;){if(y.x>=p&&y.x<=f&&y.y>=x&&y.y<=g&&y!==s&&y!==a&&sr(o,h,l,d,c,u,y.x,y.y)&&Et(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function bf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ds(n,s)&&Hu(n,t,t.next,s)&&wr(n,s)&&wr(s,n)&&(e.push(n.i,t.i,s.i),Qr(t),Qr(t.next),t=i=s),t=t.next}while(t!==i);return Yi(t)}function Tf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pf(a,o)){let l=Uu(a,o);a=Yi(a,a.next),l=Yi(l,l.next),Er(a,e,t,n,s,r,0),Er(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ef(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Nu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(If(c))}s.sort(wf);for(let r=0;r<s.length;r++)t=Qf(s[r],t);return t}function wf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qf(i,e){let t=Af(i,e);if(!t)return e;let n=Uu(t,i);return Yi(n,n.next),Yi(t,t.next)}function Af(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ds(i,t))return t;do{if(Ds(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Du(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);wr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Rf(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Rf(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function Cf(i,e,t,n){let s=i;do s.z===0&&(s.z=Yl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lf(s)}function Lf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Yl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function If(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Du(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function sr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Du(i,e,t,n,s,r,a,o)}function Pf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Nf(i,e)&&(wr(i,e)&&wr(e,i)&&Df(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||Ds(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ds(i,e){return i.x===e.x&&i.y===e.y}function Hu(i,e,t,n){let s=Sa(Et(i,e,t)),r=Sa(Et(i,e,n)),a=Sa(Et(t,n,i)),o=Sa(Et(t,n,e));return!!(s!==r&&a!==o||s===0&&va(i,t,e)||r===0&&va(i,n,e)||a===0&&va(t,i,n)||o===0&&va(t,e,n))}function va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sa(i){return i>0?1:i<0?-1:0}function Nf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Hu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wr(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function Df(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Uu(i,e){let t=$l(i.i,i.x,i.y),n=$l(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Hh(i,e,t,n){let s=$l(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Jl=class{static triangulate(e,t,n=2){return yf(e,t,n)}},cn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Uh(e),Vh(n,e);let a=e.length;t.forEach(Uh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Vh(n,t[l]);let o=Jl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ti=class i extends bt{constructor(e=new Ht([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,f=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Uf,R,y=!1,C,Q,_,E;if(m){R=m.getSpacedPoints(h),y=!0,u=!1;let I=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(h,I),Q=new Y,_=new Y,E=new Y}u||(g=0,p=0,x=0,f=0);let F=o.extractPoints(c),U=F.shape,X=F.holes;!cn.isClockWise(U)&&(U=U.reverse());for(let I=0,P=X.length;I<P;I++){let L=X[I];cn.isClockWise(L)&&(X[I]=L.reverse())}function V(I){let L=10000000000000001e-36,G=I[0];for(let K=1;K<=I.length;K++){let he=K%I.length,pe=I[he],q=pe.x-G.x,W=pe.y-G.y,ye=q*q+W*W,k=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(G.x),Math.abs(G.y)),tt=L*k*k;if(ye<=tt){I.splice(he,1),K--;continue}G=pe}}V(U),X.forEach(V);let j=X.length,ee=U;for(let I=0;I<j;I++){let P=X[I];U=U.concat(P)}function ce(I,P,L){return P||Ze("ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(P,L)}let ie=U.length;function re(I,P,L){let G,K,he,pe=I.x-P.x,q=I.y-P.y,W=L.x-I.x,ye=L.y-I.y,k=pe*pe+q*q,tt=pe*ye-q*W;if(Math.abs(tt)>Number.EPSILON){let je=Math.sqrt(k),at=Math.sqrt(W*W+ye*ye),be=P.x-q/je,dt=P.y+pe/je,Ge=L.x-ye/at,Ye=L.y+W/at,D=((Ge-be)*ye-(Ye-dt)*W)/(pe*ye-q*W);G=be+pe*D-I.x,K=dt+q*D-I.y;let w=G*G+K*K;if(w<=2)return new _e(G,K);he=Math.sqrt(w/2)}else{let je=!1;pe>Number.EPSILON?W>Number.EPSILON&&(je=!0):pe<-Number.EPSILON?W<-Number.EPSILON&&(je=!0):Math.sign(q)===Math.sign(ye)&&(je=!0),je?(G=-q,K=pe,he=Math.sqrt(k)):(G=pe,K=q,he=Math.sqrt(k/2))}return new _e(G/he,K/he)}let z=[];for(let I=0,P=ee.length,L=P-1,G=I+1;I<P;I++,L++,G++)L===P&&(L=0),G===P&&(G=0),z[I]=re(ee[I],ee[L],ee[G]);let Z=[],de,ve=z.concat();for(let I=0,P=j;I<P;I++){let L=X[I];de=[];for(let G=0,K=L.length,he=K-1,pe=G+1;G<K;G++,he++,pe++)he===K&&(he=0),pe===K&&(pe=0),de[G]=re(L[G],L[he],L[pe]);Z.push(de),ve=ve.concat(de)}let se;if(g===0)se=cn.triangulateShape(ee,X);else{let I=[],P=[];for(let L=0;L<g;L++){let G=L/g,K=p*Math.cos(G*Math.PI/2),he=x*Math.sin(G*Math.PI/2)+f;for(let pe=0,q=ee.length;pe<q;pe++){let W=ce(ee[pe],z[pe],he);v(W.x,W.y,-K),G===0&&I.push(W)}for(let pe=0,q=j;pe<q;pe++){let W=X[pe];de=Z[pe];let ye=[];for(let k=0,tt=W.length;k<tt;k++){let je=ce(W[k],de[k],he);v(je.x,je.y,-K),G===0&&ye.push(je)}G===0&&P.push(ye)}}se=cn.triangulateShape(I,P)}let H=se.length,J=x+f;for(let I=0;I<ie;I++){let P=u?ce(U[I],ve[I],J):U[I];y?(_.copy(C.normals[0]).multiplyScalar(P.x),Q.copy(C.binormals[0]).multiplyScalar(P.y),E.copy(R[0]).add(_).add(Q),v(E.x,E.y,E.z)):v(P.x,P.y,0)}for(let I=1;I<=h;I++)for(let P=0;P<ie;P++){let L=u?ce(U[P],ve[P],J):U[P];y?(_.copy(C.normals[I]).multiplyScalar(L.x),Q.copy(C.binormals[I]).multiplyScalar(L.y),E.copy(R[I]).add(_).add(Q),v(E.x,E.y,E.z)):v(L.x,L.y,d/h*I)}for(let I=g-1;I>=0;I--){let P=I/g,L=p*Math.cos(P*Math.PI/2),G=x*Math.sin(P*Math.PI/2)+f;for(let K=0,he=ee.length;K<he;K++){let pe=ce(ee[K],z[K],G);v(pe.x,pe.y,d+L)}for(let K=0,he=X.length;K<he;K++){let pe=X[K];de=Z[K];for(let q=0,W=pe.length;q<W;q++){let ye=ce(pe[q],de[q],G);y?v(ye.x,ye.y+R[h-1].y,R[h-1].x+L):v(ye.x,ye.y,d+L)}}}ne(),fe();function ne(){let I=s.length/3;if(u){let P=0,L=ie*P;for(let G=0;G<H;G++){let K=se[G];M(K[2]+L,K[1]+L,K[0]+L)}P=h+g*2,L=ie*P;for(let G=0;G<H;G++){let K=se[G];M(K[0]+L,K[1]+L,K[2]+L)}}else{for(let P=0;P<H;P++){let L=se[P];M(L[2],L[1],L[0])}for(let P=0;P<H;P++){let L=se[P];M(L[0]+ie*h,L[1]+ie*h,L[2]+ie*h)}}n.addGroup(I,s.length/3-I,0)}function fe(){let I=s.length/3,P=0;S(ee,P),P+=ee.length;for(let L=0,G=X.length;L<G;L++){let K=X[L];S(K,P),P+=K.length}n.addGroup(I,s.length/3-I,1)}function S(I,P){let L=I.length;for(;--L>=0;){let G=L,K=L-1;K<0&&(K=I.length-1);for(let he=0,pe=h+g*2;he<pe;he++){let q=ie*he,W=ie*(he+1),ye=P+G+q,k=P+K+q,tt=P+K+W,je=P+G+W;b(ye,k,tt,je)}}}function v(I,P,L){l.push(I),l.push(P),l.push(L)}function M(I,P,L){N(I),N(P),N(L);let G=s.length/3,K=T.generateTopUV(n,s,G-3,G-2,G-1);B(K[0]),B(K[1]),B(K[2])}function b(I,P,L,G){N(I),N(P),N(G),N(P),N(L),N(G);let K=s.length/3,he=T.generateSideWallUV(n,s,K-6,K-3,K-2,K-1);B(he[0]),B(he[1]),B(he[3]),B(he[1]),B(he[2]),B(he[3])}function N(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function B(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wa[s.type]().fromJSON(s)),new i(n,e.options)}},Uf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new _e(r,a),new _e(o,l),new _e(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],x=e[s*3+2],f=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new _e(a,1-l),new _e(c,1-d),new _e(u,1-x),new _e(f,1-m)]:[new _e(o,1-l),new _e(h,1-d),new _e(p,1-x),new _e(g,1-m)]}};function Vf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tn=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],x=[],f=[],g=[];for(let m=0;m<h;m++){let T=m*u-a;for(let R=0;R<c;R++){let y=R*d-r;x.push(y,-T,0),f.push(0,0,1),g.push(R/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let R=T+c*m,y=T+c*(m+1),C=T+1+c*(m+1),Q=T+1+c*m;p.push(R,y,Q),p.push(y,C,Q)}this.setIndex(p),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ar=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new Y,x=new _e;for(let f=0;f<=s;f++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}d+=u}for(let f=0;f<s;f++){let g=f*(n+1);for(let m=0;m<n;m++){let T=m+g,R=T,y=T+n+1,C=T+n+2,Q=T+1;o.push(R,y,Q),o.push(y,C,Q)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Rr=class i extends bt{constructor(e=new Ht([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function c(h){let d=s.length/3,u=h.extractPoints(t),p=u.shape,x=u.holes;cn.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=x.length;g<m;g++){let T=x[g];cn.isClockWise(T)===!0&&(x[g]=T.reverse())}let f=cn.triangulateShape(p,x);for(let g=0,m=x.length;g<m;g++){let T=x[g];p=p.concat(T)}for(let g=0,m=p.length;g<m;g++){let T=p[g];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let g=0,m=f.length;g<m;g++){let T=f[g],R=T[0]+d,y=T[1]+d,C=T[2]+d;n.push(R,y,C),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ff(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Ff(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ei=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new Y,u=new Y,p=[],x=[],f=[],g=[];for(let m=0;m<=n;m++){let T=[],R=m/n,y=a+R*o,C=e*Math.cos(y),Q=Math.sqrt(e*e-C*C),_=0;m===0&&a===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let F=E/t,U=s+F*r;d.x=-Q*Math.cos(U),d.y=C,d.z=Q*Math.sin(U),x.push(d.x,d.y,d.z),u.copy(d).normalize(),f.push(u.x,u.y,u.z),g.push(F+_,1-R),T.push(c++)}h.push(T)}for(let m=0;m<n;m++)for(let T=0;T<t;T++){let R=h[m][T+1],y=h[m][T],C=h[m+1][T],Q=h[m+1][T+1];(m!==0||a>0)&&p.push(R,y,Q),(m!==n-1||l<Math.PI)&&p.push(y,C,Q)}this.setIndex(p),this.setAttribute("position",new Ke(x,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cr=class i extends bt{constructor(e=new br(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Y,l=new Y,c=new _e,h=new Y,d=[],u=[],p=[],x=[];f(),this.setIndex(x),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function f(){for(let R=0;R<t;R++)g(R);g(r===!1?t:0),T(),m()}function g(R){h=e.getPointAt(R/t,h);let y=a.normals[R],C=a.binormals[R];for(let Q=0;Q<=s;Q++){let _=Q/s*Math.PI*2,E=Math.sin(_),F=-Math.cos(_);l.x=F*y.x+E*C.x,l.y=F*y.y+E*C.y,l.z=F*y.z+E*C.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let R=1;R<=t;R++)for(let y=1;y<=s;y++){let C=(s+1)*(R-1)+(y-1),Q=(s+1)*R+(y-1),_=(s+1)*R+y,E=(s+1)*(R-1)+y;x.push(C,Q,E),x.push(Q,_,E)}}function T(){for(let R=0;R<=t;R++)for(let y=0;y<=s;y++)c.x=R/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fh(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let s in n)e[s]=n[s]}return e}function Fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Of(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Vu={clone:is,merge:Jt},Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=Of(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new _e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xa=class extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$i=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wi=class extends $i{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qa=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ya=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends Qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xl:r=e,o=2*t-n;break;case ql:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xl:a=e,l=2*n-t;break;case ql:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),f=x*x,g=f*x,m=-u*g+2*u*f-u*x,T=(1+u)*g+(-1.5-2*u)*f+(-.5+u)*x+1,R=(-1-p)*g+(1.5+p)*f+.5*x,y=p*g-p*f;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+T*a[c+C]+R*a[l+C]+y*a[d+C];return r}},Ja=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ka=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ja=class extends Qi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-t)/(s-t),f=1-x;for(let g=0;g!==o;++g)r[g]=a[c+g]*f+a[l+g]*x;return r}let u=o*2,p=e-1;for(let x=0;x!==o;++x){let f=a[c+x],g=a[l+x],m=p*u+x*2,T=d[m],R=d[m+1],y=e*u+x*2,C=h[y],Q=h[y+1],_=Gf(n,t,T,C,s);r[x]=Fu(_,f,R,Q,g)}return r}};function Fu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function kf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Gf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Fu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=kf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ba(e.settings)&&(n.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break;case Wl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ba(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ba(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&zd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,p=d+n;for(let x=0;x!==n;++x){let f=t[d+x];if(f!==t[u+x]||f!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ha;var Ai=class extends mn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=or;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="color";var to=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};to.prototype.ValueTypeName="number";var no=class extends Qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=or;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="vector";var Kl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var so=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ou=new so,Ji=class{constructor(e){this.manager=e!==void 0?e:Ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var ai={},jl=class extends Error{constructor(e,t){super(e),this.response=t}},Ir=class extends Ji{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Kl.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ai[e]!==void 0){ai[e].push({onLoad:t,onProgress:n,onError:s});return}ai[e]=[],ai[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ai[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,x=p!==0,f=0,g=new ReadableStream({start(m){T();function T(){d.read().then(({done:R,value:y})=>{if(R)m.close();else{f+=y.byteLength;let C=new ProgressEvent("progress",{lengthComputable:x,loaded:f,total:p});for(let Q=0,_=h.length;Q<_;Q++){let E=h[Q];E.onProgress&&E.onProgress(C)}m.enqueue(y),T()}},R=>{m.error(R)})}}});return new Response(g)}else throw new jl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(x=>p.decode(x))}}}).then(c=>{Kl.add(`file:${e}`,c);let h=ai[e];delete ai[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ai[e];if(h===void 0)throw this.manager.itemError(e),c;delete ai[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ro=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Gl=new ht,kh=new Y,Gh=new Y,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Gl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Es||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ta=new Y,Ea=new Gn,Bn=new Y,Pr=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Ea,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ta,Ea,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new Y,Wh=new _e,Zh=new _e,Ot=class extends Pr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Wh,Zh),t.subVectors(Zh,Wh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_l*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ec=class extends ao{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0}},Nr=class extends ro{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ec}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},oo=class extends Pr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ys=-90,vs=1,Hs=class extends dn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(ys,vs,e,t);s.layers=this.layers,this.add(s);let r=new Ot(ys,vs,e,t);r.layers=this.layers,this.add(r);let a=new Ot(ys,vs,e,t);a.layers=this.layers,this.add(a);let o=new Ot(ys,vs,e,t);o.layers=this.layers,this.add(o);let l=new Ot(ys,vs,e,t);l.layers=this.layers,this.add(l);let c=new Ot(ys,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let f=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=f,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},lo=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ic="\\[\\]\\.:\\/",Wf=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",Zf="[^"+Ic.replace("\\.","")+"]",Xf=/((?:WC+[\/:])*)/.source.replace("WC",Pc),qf=/(WCOD+)?/.source.replace("WCOD",Zf),Yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),$f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),Jf=new RegExp("^"+Xf+qf+Yf+$f+"$"),Kf=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],tc=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wf,"")}static parseTrackName(e){let t=Jf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(n)||wa.includes(t.objectIndex)||wa.includes(s)||wa.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=tc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u3=new Float32Array(1);var Xh=new ht,Dr=class{constructor(e,t,n=0,s=1/0){this.ray=new fr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new As,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xh),this}intersectObject(e,t=!0,n=[]){return nc(e,this,n,t),n.sort(qh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nc(e[s],this,n,t);return n.sort(qh),n}};function qh(i,e){return i.distance-e.distance}function nc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)nc(r[a],e,t,!0)}}var ic=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Yh=new _e,Ci=class{constructor(e=new _e(1/0,1/0),t=new _e(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Ln=class{constructor(){this.type="ShapePath",this.color=new qe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new kt,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,d=c.length;for(let u=0,p=d-1;u<d;p=u++){let x=c[u],f=c[p];x.y>l.y!=f.y>l.y&&l.x<(f.x-x.x)*(l.y-x.y)/(f.y-x.y)+x.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new _e);if(e(h,l))return h;let d=h.y,u=[],p=l.length;for(let x=0;x<p;x++){let f=l[x],g=l[(x+1)%p];if(f.y>d!=g.y>d){let m=f.x+(d-f.y)*(g.x-f.x)/(g.y-f.y);u.push(m)}}return u.length>1&&(u.sort((x,f)=>x-f),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Xe('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=cn.area(c);if(h===0)continue;let d=new Ci;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:t(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ht;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new kt;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Nc(i,e,t,n){let s=jf(n);switch(t){case Sc:return i*e;case po:return i*e/s.components*s.byteLength;case mo:return i*e/s.components*s.byteLength;case Pi:return i*e*2/s.components*s.byteLength;case go:return i*e*2/s.components*s.byteLength;case bc:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case xo:return i*e*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:case vo:return Math.max(i,16)*Math.max(e,8)/4;case _o:case yo:return Math.max(i,8)*Math.max(e,8)/2;case So:case bo:case Eo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case kr:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zo:case ko:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gr:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jf(i){switch(i){case rn:case _c:return{byteLength:1,components:1};case Fs:case Mc:case Pn:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case In:case ho:case nn:return{byteLength:4,components:1};case yc:case vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ld(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function o0(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let f=u[p],g=u[x];g.start<=f.start+f.count+1?f.count=Math.max(f.count,g.start+g.count-f.start):(++p,u[p]=g)}u.length=p+1;for(let x=0,f=u.length;x<f;x++){let g=u[x];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j0=`#ifdef USE_ANISOTROPY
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
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`uniform sampler2D dfgLUT;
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
}`,ap=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Op=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform float backgroundBlurriness;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,w1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,L1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,P1=`#define TOON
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
}`,N1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,H1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,V1=`uniform vec3 color;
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
}`,F1=`uniform float rotation;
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
}`,O1=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:d0,alphatest_pars_fragment:f0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:_0,beginnormal_vertex:M0,bsdfs:y0,iridescence_fragment:v0,bumpmap_pars_fragment:S0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:w0,color_fragment:Q0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:L0,defaultnormal_vertex:I0,displacementmap_pars_vertex:P0,displacementmap_vertex:N0,emissivemap_fragment:D0,emissivemap_pars_fragment:H0,colorspace_fragment:U0,colorspace_pars_fragment:V0,envmap_fragment:F0,envmap_common_pars_fragment:O0,envmap_pars_fragment:B0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:j0,envmap_vertex:k0,fog_vertex:G0,fog_pars_vertex:W0,fog_fragment:Z0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:J0,lights_pars_begin:K0,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:ap,lights_fragment_maps:op,lights_fragment_end:lp,lightprobes_pars_fragment:cp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:Mp,morphinstance_vertex:yp,morphcolor_vertex:vp,morphnormal_vertex:Sp,morphtarget_pars_vertex:bp,morphtarget_vertex:Tp,normal_fragment_begin:Ep,normal_fragment_maps:wp,normal_pars_fragment:Qp,normal_pars_vertex:Ap,normal_vertex:Rp,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Pp,iridescence_pars_fragment:Np,opaque_fragment:Dp,packing:Hp,premultiplied_alpha_fragment:Up,project_vertex:Vp,dithering_fragment:Fp,dithering_pars_fragment:Op,roughnessmap_fragment:Bp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:kp,shadowmap_pars_vertex:Gp,shadowmap_vertex:Wp,shadowmask_pars_fragment:Zp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Yp,skinnormal_vertex:$p,specularmap_fragment:Jp,specularmap_pars_fragment:Kp,tonemapping_fragment:jp,tonemapping_pars_fragment:e1,transmission_fragment:t1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:a1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:d1,depth_vert:f1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:x1,equirect_frag:_1,linedashed_vert:M1,linedashed_frag:y1,meshbasic_vert:v1,meshbasic_frag:S1,meshlambert_vert:b1,meshlambert_frag:T1,meshmatcap_vert:E1,meshmatcap_frag:w1,meshnormal_vert:Q1,meshnormal_frag:A1,meshphong_vert:R1,meshphong_frag:C1,meshphysical_vert:L1,meshphysical_frag:I1,meshtoon_vert:P1,meshtoon_frag:N1,points_vert:D1,points_frag:H1,shadow_vert:U1,shadow_frag:V1,sprite_vert:F1,sprite_frag:O1},Xr=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Ki});r.uniforms.tEquirect.value=t;let a=new xt(s,r),o=t.minFilter;return t.minFilter===ts&&(t.minFilter=zt),new Hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ko=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new xt(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ui||e.mapping===Ii?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jo(i,e,t){return new Xr(i,{minFilter:ts,generateMipmaps:e,type:Pn,colorSpace:lr,depthBuffer:t})}function Gs(i,e,t){return new Xn({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Gt,blending:Ki,depthTest:!1,depthWrite:!1})}function Bu(i){return Gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zu(i){return Gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var B1=256,ku=256,z1=512,Uc=class{constructor(e){this._cubeMapGenerator=new Ko(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yo(6/r),16),B1),o=Math.min(2*a,ku),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jo(a,!1,!1),n.texture.minFilter=zt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=k1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ui||e.mapping===Ii?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yo(s),ku),z1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function k1(){return Gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Kn={basic:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Jt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Jt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Jt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Jt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Jt([De.points,De.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Jt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Jt([De.common,De.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Jt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Jt([De.sprite,De.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Jt([De.common,De.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Jt([De.lights,De.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Kn.physical={uniforms:Jt([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var $o={r:0,b:0,g:0},G1=new ht,cd=new ke;cd.set(-1,0,0,0,1,0,0,0,1);function W1(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,x=null;function f(C){let Q=C.isScene===!0?C.background:null;if(Q&&Q.isTexture){let _=Q.mapping;(_===ui||_===Ii||_===Ur||_===Vr)&&C.backgroundBlurriness>0&&Q.isPMREMTexture===!1?Q=g(C):Q=e.get(Q)}return Q}function g(C){let Q=C.background,_=p.get(C);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(C,_));let E=C.backgroundBlurriness;if(_.texture!==Q||_.version!==Q.pmremVersion||_.blurriness!==E){let F=Q.image;if(!(F&&(Q.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;x===null&&(x=new Uc(i)),_.renderTarget=x.fromTexture(Q,E,_.renderTarget),_.texture!==Q&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),Q.addEventListener("dispose",_.onTextureDispose),_.texture=Q),_.version=Q.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function m(C){let Q=!1,_=f(C);_===null?R(a,o):_&&_.isColor&&(R(_,1),Q=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||Q)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(C,Q){let _=f(Q);_&&_.isCubeTexture?(c===void 0&&(c=new xt(new fn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:is(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=Q.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=Q.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Q.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cd),c.material.toneMapped=ct.getTransfer(_.colorSpace)!==pt,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new xt(new tn(2,2),new Xn({name:"BackgroundMaterial",uniforms:is(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=Q.backgroundIntensity,l.material.toneMapped=ct.getTransfer(_.colorSpace)!==pt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,Q){C.getRGB($o,Lc(i)),t.buffers.color.setClear($o.r,$o.g,$o.b,Q,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,Q=1){a.set(C),o=Q,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,R(a,o)},render:m,addToRenderList:T,dispose:y}}function Z1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(X,te,V,j,ee){let ce=!1,ie=d(X,j,V,te);r!==ie&&(r=ie,c(r.object)),ce=p(X,j,V,ee),ce&&x(X,j,V,ee),ee!==null&&e.update(ee,i.ELEMENT_ARRAY_BUFFER),(ce||a)&&(a=!1,y(X,te,V,j),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function l(){return i.createVertexArray()}function c(X){return i.bindVertexArray(X)}function h(X){return i.deleteVertexArray(X)}function d(X,te,V,j){let ee=j.wireframe===!0,ce=n[te.id];ce===void 0&&(ce={},n[te.id]=ce);let ie=X.isInstancedMesh===!0?X.id:0,re=ce[ie];re===void 0&&(re={},ce[ie]=re);let z=re[V.id];z===void 0&&(z={},re[V.id]=z);let Z=z[ee];return Z===void 0&&(Z=u(l()),z[ee]=Z),Z}function u(X){let te=[],V=[],j=[];for(let ee=0;ee<t;ee++)te[ee]=0,V[ee]=0,j[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:V,attributeDivisors:j,object:X,attributes:{},index:null}}function p(X,te,V,j){let ee=r.attributes,ce=te.attributes,ie=0,re=V.getAttributes();for(let z in re)if(re[z].location>=0){let de=ee[z],ve=ce[z];if(ve===void 0&&(z==="instanceMatrix"&&X.instanceMatrix&&(ve=X.instanceMatrix),z==="instanceColor"&&X.instanceColor&&(ve=X.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;ie++}return r.attributesNum!==ie||r.index!==j}function x(X,te,V,j){let ee={},ce=te.attributes,ie=0,re=V.getAttributes();for(let z in re)if(re[z].location>=0){let de=ce[z];de===void 0&&(z==="instanceMatrix"&&X.instanceMatrix&&(de=X.instanceMatrix),z==="instanceColor"&&X.instanceColor&&(de=X.instanceColor));let ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),ee[z]=ve,ie++}r.attributes=ee,r.attributesNum=ie,r.index=j}function f(){let X=r.newAttributes;for(let te=0,V=X.length;te<V;te++)X[te]=0}function g(X){m(X,0)}function m(X,te){let V=r.newAttributes,j=r.enabledAttributes,ee=r.attributeDivisors;V[X]=1,j[X]===0&&(i.enableVertexAttribArray(X),j[X]=1),ee[X]!==te&&(i.vertexAttribDivisor(X,te),ee[X]=te)}function T(){let X=r.newAttributes,te=r.enabledAttributes;for(let V=0,j=te.length;V<j;V++)te[V]!==X[V]&&(i.disableVertexAttribArray(V),te[V]=0)}function R(X,te,V,j,ee,ce,ie){ie===!0?i.vertexAttribIPointer(X,te,V,ee,ce):i.vertexAttribPointer(X,te,V,j,ee,ce)}function y(X,te,V,j){f();let ee=j.attributes,ce=V.getAttributes(),ie=te.defaultAttributeValues;for(let re in ce){let z=ce[re];if(z.location>=0){let Z=ee[re];if(Z===void 0&&(re==="instanceMatrix"&&X.instanceMatrix&&(Z=X.instanceMatrix),re==="instanceColor"&&X.instanceColor&&(Z=X.instanceColor)),Z!==void 0){let de=Z.normalized,ve=Z.itemSize,se=e.get(Z);if(se===void 0)continue;let H=se.buffer,J=se.type,ne=se.bytesPerElement,fe=J===i.INT||J===i.UNSIGNED_INT||Z.gpuType===ho;if(Z.isInterleavedBufferAttribute){let S=Z.data,v=S.isInterleavedBuffer===!0?S.stride:S.itemSize,M=Z.offset;if(S.isInstancedInterleavedBuffer||S.isInstancedBufferAttribute){for(let b=0;b<z.locationSize;b++)m(z.location+b,S.meshPerAttribute);X.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=S.meshPerAttribute*S.count)}else for(let b=0;b<z.locationSize;b++)g(z.location+b);i.bindBuffer(i.ARRAY_BUFFER,H);for(let b=0;b<z.locationSize;b++)R(z.location+b,ve/z.locationSize,J,de,v*ne,(M+ve/z.locationSize*b)*ne,fe)}else{if(Z.isInstancedBufferAttribute){for(let S=0;S<z.locationSize;S++)m(z.location+S,Z.meshPerAttribute);X.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let S=0;S<z.locationSize;S++)g(z.location+S);i.bindBuffer(i.ARRAY_BUFFER,H);for(let S=0;S<z.locationSize;S++)R(z.location+S,ve/z.locationSize,J,de,ve*ne,ve/z.locationSize*S*ne,fe)}}else if(ie!==void 0){let de=ie[re];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(z.location,de);break;case 3:i.vertexAttrib3fv(z.location,de);break;case 4:i.vertexAttrib4fv(z.location,de);break;default:i.vertexAttrib1fv(z.location,de)}}}}T()}function C(){F();for(let X in n){let te=n[X];for(let V in te){let j=te[V];for(let ee in j){let ce=j[ee];for(let ie in ce)h(ce[ie].object),delete ce[ie];delete j[ee]}}delete n[X]}}function Q(X){if(n[X.id]===void 0)return;let te=n[X.id];for(let V in te){let j=te[V];for(let ee in j){let ce=j[ee];for(let ie in ce)h(ce[ie].object),delete ce[ie];delete j[ee]}}delete n[X.id]}function _(X){for(let te in n){let V=n[te];for(let j in V){let ee=V[j];if(ee[X.id]===void 0)continue;let ce=ee[X.id];for(let ie in ce)h(ce[ie].object),delete ce[ie];delete ee[X.id]}}}function E(X){for(let te in n){let V=n[te],j=X.isInstancedMesh===!0?X.id:0,ee=V[j];if(ee!==void 0){for(let ce in ee){let ie=ee[ce];for(let re in ie)h(ie[re].object),delete ie[re];delete ee[ce]}delete V[j],Object.keys(V).length===0&&delete n[te]}}}function F(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:U,dispose:C,releaseStatesOfGeometry:Q,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:f,enableAttribute:g,disableUnusedAttributes:T}}function X1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function q1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Nn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==rn&&_!==nn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),Q=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:f,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:y,maxSamples:C,samples:Q}}function Y1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Cn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let x=d.clippingPlanes,f=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let T=r?0:n,R=T*4,y=m.clippingState||null;l.value=y,y=h(x,u,R,p);for(let C=0;C!==R;++C)y[C]=t[C];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,x){let f=d!==null?d.length:0,g=null;if(f!==0){if(g=l.value,x!==!0||g===null){let m=p+f*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,y=p;R!==f;++R,y+=4)a.copy(d[R]).applyMatrix4(T,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}}var Gu=256,$1=3,J1=20,hd=256,ud=16,K1=3,j1=new Y,e2=new qe,zs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ko(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=j1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,f=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,f===null&&(e.background=l.getClearColor(e2));let g=new Hs(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,e.background=f,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gu,Yo(e))}_fromTexture(e,t){e.mapping===ui||e.mapping===Ii?this._setSize(e.image.length===0?Gu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jo(e,!1,!1),n=Math.log2(e)-$1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t2(),this._integrationMaterial=n2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ud);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-K1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function t2(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function n2(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ud}},`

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
	`)}function i2(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J1}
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
	`)}function s2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ur||p===Vr)if(e.has(u)){let x=e.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let f=new Xr(x.height);return f.fromEquirectangularTexture(i,u),e.set(u,f),u.addEventListener("dispose",c),o(f.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===Ur||p===Vr,f=p===ui||p===Ii;if(x||f){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new zs(i)),g=x?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let T=u.image;return x&&T&&T.height>0||f&&T&&l(T)?(n===null&&(n=new zs(i)),g=x?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===Ur?u.mapping=ui:p===Vr&&(u.mapping=Ii),u}function l(u){let p=0,x=6;for(let f=0;f<x;f++)u[f]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function r2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vn("WebGLRenderer: "+n+" extension not supported."),s}}}function a2(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let f=r.get(x);f&&(e.remove(f),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,f){return s[f.id]!==void 0||(f.addEventListener("dispose",o),s[f.id]=new WeakRef(f),a.register(f,f.id,f),t.memory.geometries++),f}function h(x){let f=x.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER)}function d(x){let f=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let T=f!==null?f.count:g.count-1,R=g.count>=65535?Ls:Cs,y=new R(Math.ceil(T/3)*6,1),C=y.array;if(f!==null){let _=f.array;m=f.version;for(let E=0,F=0;E<T;E+=3){let U=_[E+0],X=_[E+1],te=_[E+2];C[F++]=U,C[F++]=X,C[F++]=X,C[F++]=te,C[F++]=te,C[F++]=U}}else{m=g.version;for(let _=0,E=0;_<T;_+=3){let F=_+0,U=_+1,X=_+2;C[E++]=F,C[E++]=U,C[E++]=U,C[E++]=X,C[E++]=X,C[E++]=F}}y.version=m;let Q=r.get(x);Q&&e.remove(Q),r.set(x,y)}function u(x){let f=r.get(x);if(f){let g=x.index;g!==null&&f.version<g.version&&d(x)}else d(x);return r.get(x)}function p(){for(let x in s){let f=s[x].deref();f!==void 0&&l(f)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function o2(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let f=0;for(let g=0;g<p;g++)f+=u[g];t.update(f,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function l2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function c2(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),f===!0&&(R=3);let y=o.attributes.position.count*R,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let Q=new Float32Array(y*C*4*d),_=new ur(Q,y,C,d);_.type=nn,_.needsUpdate=!0;let E=R*4;for(let U=0;U<d;U++){let X=g[U],te=m[U],V=T[U],j=y*C*4*U;for(let ee=0;ee<X.count;ee++){let ce=ee*E;p===!0&&(s.fromBufferAttribute(X,ee),Q[j+ce+0]=s.x,Q[j+ce+1]=s.y,Q[j+ce+2]=s.z,Q[j+ce+3]=0),x===!0&&(s.fromBufferAttribute(te,ee),Q[j+ce+4]=s.x,Q[j+ce+5]=s.y,Q[j+ce+6]=s.z,Q[j+ce+7]=0),f===!0&&(s.fromBufferAttribute(V,ee),Q[j+ce+8]=s.x,Q[j+ce+9]=s.y,Q[j+ce+10]=s.z,Q[j+ce+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new _e(y,C)},n.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let f=0;f<c.length;f++)p+=c[f];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function h2(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var u2={[hc]:"LINEAR_TONE_MAPPING",[uc]:"REINHARD_TONE_MAPPING",[dc]:"CINEON_TONE_MAPPING",[es]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};function d2(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new bt;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let d=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new xt(h,d),p=new oo(-1,1,1,-1,0,1),x=null,f=null,g=!1,m,T=null,R=[],y=!1,C=performance.now();this.setSize=function(Q,_){a.setSize(Q,_),o!==null&&o.setSize(Q,_),l!==null&&l.setSize(Q,_);for(let E=0;E<R.length;E++){let F=R[E];F.setSize&&F.setSize(Q,_)}},this.setEffects=function(Q){R=Q,y=R.length>0&&R[0].isRenderPass===!0;let _=a.width,E=a.height;R.length>0&&o===null&&(o=new un(_,E,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new un(_,E,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&R.some(U=>U.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new hi(_,E),r===!0&&(c.format=$n,c.type=ns)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let U=0;U<R.length;U++){let X=R[U];X.setSize&&X.setSize(_,E),F&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(Q,_){if(g||Q.toneMapping===Yn&&R.length===0)return!1;if(T=_,_!==null){let E=_.width,F=_.height;(a.width!==E||a.height!==F)&&this.setSize(E,F)}return y===!1&&Q.setRenderTarget(a),m=Q.toneMapping,Q.toneMapping=Yn,!0},this.hasRenderPass=function(){return y},this.end=function(Q){Q.toneMapping=m,g=!0;let _=performance.now(),E=(_-C)/1e3;C=_;let F=a,U=o;for(let X=0;X<R.length;X++){let te=R[X];te.enabled!==!1&&(te.render(Q,U,F,E),te.needsSwap!==!1&&(F=U,U=U===o?l:o))}if(x!==Q.outputColorSpace||f!==Q.toneMapping){x=Q.outputColorSpace,f=Q.toneMapping,d.defines={},ct.getTransfer(x)===pt&&(d.defines.SRGB_TRANSFER="");let X=u2[f];X&&(d.defines[X]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,Q.setRenderTarget(T),Q.render(u,p),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var dd=new en,fd=new hi(1,1),pd=new xr(1),md=new ur,gd=new Oa,xd=new gr,Wu=[],Zu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function Ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function el(i,e){let t=Zu[e];t===void 0&&(t=new Int32Array(e),Zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function p2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function m2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function g2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function x2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ut(t,n))return;Yu.set(n),i.uniformMatrix2fv(this.addr,!1,Yu),Vt(t,n)}}function _2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ut(t,n))return;qu.set(n),i.uniformMatrix3fv(this.addr,!1,qu),Vt(t,n)}}function M2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ut(t,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),Vt(t,n)}}function y2(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function S2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function b2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function T2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function E2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function w2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function tl(i){return i.version===0&&(i.compareFunction=wc,i.needsUpdate=!0),i}function A2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=tl(fd):r=dd,t.setTexture2D(e||r,s)}function R2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gd,s)}function C2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=tl(pd):r=xd,t.setTextureCube(e||r,s)}function L2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||md,s)}function I2(i){switch(i){case 5126:return f2;case 35664:return p2;case 35665:return m2;case 35666:return g2;case 35674:return x2;case 35675:return _2;case 35676:return M2;case 5124:case 35670:return y2;case 35667:case 35671:return v2;case 35668:case 35672:return S2;case 35669:case 35673:return b2;case 5125:return T2;case 36294:return E2;case 36295:return w2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return A2;case 35679:case 36299:case 36307:return R2;case 35680:case 36300:case 36308:case 36293:return C2;case 36289:case 36303:case 36311:case 36292:return L2}}function P2(i,e){i.uniform1fv(this.addr,e)}function N2(i,e){let t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function D2(i,e){let t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function H2(i,e){let t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function U2(i,e){let t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V2(i,e){let t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function F2(i,e){let t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function O2(i,e){i.uniform1iv(this.addr,e)}function B2(i,e){i.uniform2iv(this.addr,e)}function z2(i,e){i.uniform3iv(this.addr,e)}function k2(i,e){i.uniform4iv(this.addr,e)}function G2(i,e){i.uniform1uiv(this.addr,e)}function W2(i,e){i.uniform2uiv(this.addr,e)}function Z2(i,e){i.uniform3uiv(this.addr,e)}function X2(i,e){i.uniform4uiv(this.addr,e)}function q2(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=tl(fd):a=dd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Y2(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gd,r[a])}function $2(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=tl(pd):a=xd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function J2(i,e,t){let n=this.cache,s=e.length,r=el(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||md,r[a])}function K2(i){switch(i){case 5126:return P2;case 35664:return N2;case 35665:return D2;case 35666:return H2;case 35674:return U2;case 35675:return V2;case 35676:return F2;case 5124:case 35670:return O2;case 35667:case 35671:return B2;case 35668:case 35672:return z2;case 35669:case 35673:return k2;case 5125:return G2;case 36294:return W2;case 36295:return Z2;case 36296:return X2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return Y2;case 35680:case 36300:case 36308:case 36293:return $2;case 36289:case 36303:case 36311:case 36292:return J2}}var Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I2(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K2(t.type)}},Oc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function j2(i,e,t){let n=i.name,s=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),a=Dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$u(t,c===void 0?new Vc(o,i,e):new Fc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Oc(o),$u(t,d)),t=d}}}var Bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);j2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ju(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var em=37297,tm=0;function nm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ku=new ke;function im(i){ct._getMatrix(Ku,ct.workingColorSpace,i);let e=`mat3( ${Ku.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case cr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nm(i.getShaderSource(e),o)}else return r}function sm(i,e){let t=im(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rm={[hc]:"Linear",[uc]:"Reinhard",[dc]:"Cineon",[es]:"ACESFilmic",[pc]:"AgX",[mc]:"Neutral",[fc]:"Custom"};function am(i,e){let t=rm[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jo=new Y;function om(){ct.getLuminanceCoefficients(Jo);let i=Jo.x.toFixed(4),e=Jo.y.toFixed(4),t=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function cm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zr(i){return i!==""}function ed(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function td(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var um=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(i){return i.replace(um,dm)}function dm(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bc(t)}var fm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nd(i){return i.replace(fm,pm)}function pm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function id(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var mm={[Hr]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function gm(i){return mm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xm={[Ii]:"ENVMAP_MODE_REFRACTION"};function _m(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mm={[cc]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function ym(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mm[i.combine]||"ENVMAP_BLENDING_NONE"}function vm(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=gm(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_m(t),d=ym(t),u=lm(t),p=cm(r),x=s.createProgram(),f,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Zr).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Zr).join(`
`),g.length>0&&(g+=`
`)):(f=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),g=[id(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?st.tonemapping_pars_fragment:"",t.toneMapping!==Yn?am("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,sm("linearToOutputTexel",t.outputColorSpace),om(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),a=Bc(a),a=ed(a,t),a=td(a,t),o=Bc(o),o=ed(o,t),o=td(o,t),a=nd(a),o=nd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,f=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=m+f+a,R=m+g+o,y=Ju(s,s.VERTEX_SHADER,T),C=Ju(s,s.FRAGMENT_SHADER,R);s.attachShader(x,y),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function Q(U){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(x)||"",te=s.getShaderInfoLog(y)||"",V=s.getShaderInfoLog(C)||"",j=X.trim(),ee=te.trim(),ce=V.trim(),ie=!0,re=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,C);else{let z=ju(s,y,"vertex"),Z=ju(s,C,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+j+`
`+z+`
`+Z)}else j!==""?Xe("WebGLProgram: Program Info Log:",j):(ee===""||ce==="")&&(re=!1);re&&(U.diagnostics={runnable:ie,programLog:j,vertexShader:{log:ee,prefix:f},fragmentShader:{log:ce,prefix:g}})}s.deleteShader(y),s.deleteShader(C),_=new Bs(s,x),E=hm(s,x)}let _;this.getUniforms=function(){return _===void 0&&Q(this),_};let E;this.getAttributes=function(){return E===void 0&&Q(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,em)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=C,this}var Sm=0,zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kc(e),t.set(e,n)),n}},kc=class{constructor(e){this.id=Sm++,this.code=e,this.usedTimes=0}};function bm(i){return i===Pi||i===kr||i===Gr}function Tm(i,e,t,n,s,r){let a=new As,o=new zc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,E,F,U,X,te){let V=U.fog,j=X.geometry,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,ce=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,ie=e.get(_.envMap||ee,ce),re=u[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let Z=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,de=Z!==void 0?Z.length:0,ve=0;j.morphAttributes.position!==void 0&&(ve=1),j.morphAttributes.normal!==void 0&&(ve=2),j.morphAttributes.color!==void 0&&(ve=3);let se,H,J,ne;if(re){let Ne=Kn[re];se=Ne.vertexShader,H=Ne.fragmentShader}else{se=_.vertexShader,H=_.fragmentShader;let Ne=o.getVertexShaderStage(_),it=o.getFragmentShaderStage(_);o.update(_,Ne,it),J=Ne.id,ne=it.id}let fe=i.getRenderTarget(),S=i.state.buffers.depth.getReversed(),v=X.isInstancedMesh===!0,M=X.isBatchedMesh===!0,b=!!_.map,N=!!_.matcap,B=!!ie,I=B&&ie.isPMREMTexture===!0,P=!!_.aoMap,L=!!_.lightMap,G=!!_.bumpMap&&_.wireframe===!1,K=!!_.normalMap,he=!!_.displacementMap,pe=!!_.emissiveMap,q=!!_.metalnessMap,W=!!_.roughnessMap,ye=_.anisotropy>0,k=_.clearcoat>0,tt=_.diffuseRoughness>0,je=_.dispersion>0,at=_.retroreflectivity>0,be=_.iridescence>0,dt=_.sheen>0,Ge=_.transmission>0,Ye=ye&&!!_.anisotropyMap,D=k&&!!_.clearcoatMap,w=k&&!!_.clearcoatNormalMap,ae=k&&!!_.clearcoatRoughnessMap,Se=tt&&!!_.diffuseRoughnessMap,Me=be&&!!_.iridescenceMap,Qe=be&&!!_.iridescenceThicknessMap,Ae=dt&&!!_.sheenColorMap,ge=dt&&!!_.sheenRoughnessMap,xe=!!_.specularMap,Re=!!_.specularColorMap,Ue=!!_.specularIntensityMap,O=Ge&&!!_.transmissionMap,me=Ge&&!!_.thicknessMap,Te=!!_.gradientMap,we=!!_.alphaMap,Ie=_.alphaTest>0,Pe=!!_.alphaHash,$e=!!_.extensions,Ee=Yn;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let nt=I?ie.isCompressedCubeTexture?ie.image[0].mipmaps:ie.mipmaps:null,ze={shaderID:re,shaderType:_.type,shaderName:_.name,vertexShader:se,fragmentShader:H,defines:_.defines,customVertexShaderID:J,customFragmentShaderID:ne,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:M,batchingColor:M&&X._colorsTexture!==null,instancing:v,instancingColor:v&&X.instanceColor!==null,instancingMorph:v&&X.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:b,matcap:N,envMap:B,envMapMode:B&&ie.mapping,envMapPMREM:I,envMapMaxLod:I?nt.length-1:null,envMapSize:I?nt[0].width:null,aoMap:P,lightMap:L,bumpMap:G,normalMap:K,displacementMap:he,emissiveMap:pe,normalMapObjectSpace:K&&_.normalMapType===vu,normalMapTangentSpace:K&&_.normalMapType===qo,packedNormalMap:K&&_.normalMapType===qo&&bm(_.normalMap.format),metalnessMap:q,roughnessMap:W,anisotropy:ye,anisotropyMap:Ye,clearcoat:k,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:ae,diffuseRoughness:tt,diffuseRoughnessMap:Se,dispersion:je,retroreflection:at,iridescence:be,iridescenceMap:Me,iridescenceThicknessMap:Qe,sheen:dt,sheenColorMap:Ae,sheenRoughnessMap:ge,specularMap:xe,specularColorMap:Re,specularIntensityMap:Ue,transmission:Ge,transmissionMap:O,thicknessMap:me,gradientMap:Te,opaque:_.transparent===!1&&_.blending===Vs&&_.alphaToCoverage===!1,alphaMap:we,alphaTest:Ie,alphaHash:Pe,combine:_.combine,mapUv:b&&p(_.map.channel),aoMapUv:P&&p(_.aoMap.channel),lightMapUv:L&&p(_.lightMap.channel),bumpMapUv:G&&p(_.bumpMap.channel),normalMapUv:K&&p(_.normalMap.channel),displacementMapUv:he&&p(_.displacementMap.channel),emissiveMapUv:pe&&p(_.emissiveMap.channel),metalnessMapUv:q&&p(_.metalnessMap.channel),roughnessMapUv:W&&p(_.roughnessMap.channel),anisotropyMapUv:Ye&&p(_.anisotropyMap.channel),clearcoatMapUv:D&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:Me&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ge&&p(_.sheenRoughnessMap.channel),specularMapUv:xe&&p(_.specularMap.channel),specularColorMapUv:Re&&p(_.specularColorMap.channel),specularIntensityMapUv:Ue&&p(_.specularIntensityMap.channel),transmissionMapUv:O&&p(_.transmissionMap.channel),thicknessMapUv:me&&p(_.thicknessMap.channel),alphaMapUv:we&&p(_.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(K||ye),vertexNormals:!!j.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!j.attributes.uv&&(b||we),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||j.attributes.normal===void 0&&K===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:S,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ve,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:te.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:b&&_.map.isVideoTexture===!0&&ct.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:pe&&_.emissiveMap.isVideoTexture===!0&&ct.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Wt,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$e&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&_.extensions.multiDraw===!0||M)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function f(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)E.push(F),E.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function T(_){let E=u[_.type],F;if(E){let U=Kn[E];F=Vu.clone(U.uniforms)}else F=_.uniforms;return F}function R(_,E){let F=h.get(E);return F!==void 0?++F.usedTimes:(F=new vm(i,E,_,s),c.push(F),h.set(E,F)),F}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function Q(){o.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:T,acquireProgram:R,releaseProgram:y,releaseShaderCache:C,programs:c,dispose:Q}}function Em(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,f,g,m){let T=i[e];return T===void 0?(T={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:f,renderOrder:u.renderOrder,z:g,group:m},i[e]=T):(T.id=u.id,T.object=u,T.geometry=p,T.material=x,T.materialVariant=a(u),T.groupOrder=f,T.renderOrder=u.renderOrder,T.z=g,T.group=m),e++,T}function l(u,p,x,f,g,m,T){T.reversedDepth===!0&&(g=-g);let R=o(u,p,x,f,g,m);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function c(u,p,x,f,g,m){let T=o(u,p,x,f,g,m);x.transmission>0?n.unshift(T):x.transparent===!0?s.unshift(T):t.unshift(T)}function h(u,p){t.length>1&&t.sort(u||wm),n.length>1&&n.sort(p||sd),s.length>1&&s.sort(p||sd)}function d(){for(let u=e,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Qm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new rd,i.set(n,[a])):s>=r.length?(a=new rd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Am(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new qe};break;case"SpotLight":t={position:new Y,direction:new Y,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function Rm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cm=0;function Lm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Im(i){let e=new Am,t=Rm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new ht,a=new ht;function o(c){let h=0,d=0,u=0,p=0,x=0,f=0,g=0,m=0,T=0,R=0,y=0,C=0,Q=0,_=0,E=0,F=0;c.sort(Lm);for(let X=0,te=c.length;X<te;X++){let V=c[X],j=V.color,ee=V.intensity,ce=V.distance,ie=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Pi?ie=V.shadow.map.texture:ie=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=j.r*ee,d+=j.g*ee,u+=j.b*ee;else if(V.isSunLight){let re=e.get(V);if(re.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let z=V.shadow,Z=t.get(V);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[x]=Z,n.sunShadowMap[x]=ie;let de=z.getViewportCount();for(let ve=0;ve<de;ve++)n.sunShadowMatrix[f+ve]=z.getMatrix(ve),n.sunShadowCascade[f+ve]=z._cascadeData[ve];f+=de,x++}n.sun[p]=re,p++}else if(V.isDirectionalLight){let re=e.get(V);if(re.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let z=V.shadow,Z=t.get(V);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=ie,n.directionalShadowMatrix[g]=V.shadow.matrix,C++}n.directional[g]=re,g++}else if(V.isSpotLight){let re=e.get(V);re.position.setFromMatrixPosition(V.matrixWorld),re.color.copy(j).multiplyScalar(ee),re.distance=ce,re.coneCos=Math.cos(V.angle),re.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),re.decay=V.decay,n.spot[T]=re;let z=V.shadow;if(V.map&&(n.spotLightMap[E]=V.map,E++,z.updateMatrices(V),V.castShadow&&F++),n.spotLightMatrix[T]=z.matrix,V.castShadow){let Z=t.get(V);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,n.spotShadow[T]=Z,n.spotShadowMap[T]=ie,_++}T++}else if(V.isRectAreaLight){let re=e.get(V);re.color.copy(j).multiplyScalar(ee),re.halfWidth.set(V.width*.5,0,0),re.halfHeight.set(0,V.height*.5,0),n.rectArea[R]=re,R++}else if(V.isPointLight){let re=e.get(V);if(re.color.copy(V.color).multiplyScalar(V.intensity),re.distance=V.distance,re.decay=V.decay,V.castShadow){let z=V.shadow,Z=t.get(V);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=ie,n.pointShadowMatrix[m]=V.shadow.matrix,Q++}n.point[m]=re,m++}else if(V.isHemisphereLight){let re=e.get(V);re.skyColor.copy(V.color).multiplyScalar(ee),re.groundColor.copy(V.groundColor).multiplyScalar(ee),n.hemi[y]=re,y++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let U=n.hash;(U.sunLength!==p||U.directionalLength!==g||U.pointLength!==m||U.spotLength!==T||U.rectAreaLength!==R||U.hemiLength!==y||U.numSunShadows!==x||U.numDirectionalShadows!==C||U.numPointShadows!==Q||U.numSpotShadows!==_||U.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=g,n.spot.length=T,n.rectArea.length=R,n.point.length=m,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=Q,n.pointShadowMap.length=Q,n.pointShadowMatrix.length=Q,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-F,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=F,U.sunLength=p,U.directionalLength=g,U.pointLength=m,U.spotLength=T,U.rectAreaLength=R,U.hemiLength=y,U.numSunShadows=x,U.numDirectionalShadows=C,U.numPointShadows=Q,U.numSpotShadows=_,U.numSpotMaps=E,n.version=Cm++)}function l(c,h){let d=0,u=0,p=0,x=0,f=0,g=0,m=h.matrixWorldInverse;for(let T=0,R=c.length;T<R;T++){let y=c[T];if(y.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(y.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(y.isRectAreaLight){let C=n.rectArea[f];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),f++}else if(y.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ad(i){let e=new Im(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Pm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ad(i),e.set(s,[o])):r>=a.length?(o=new ad(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Nm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dm=`uniform sampler2D shadow_pass;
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
}`,Hm=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Um=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],od=new ht,Wr=new Y,Hc=new Y;function Vm(i,e,t){let n=new bi,s=new _e,r=new _e,a=new gt,o=new qa,l=new Ya,c={},h=t.maxTextureSize,d={[Li]:Gt,[Gt]:Li,[Wt]:Wt},u=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Nm,fragmentShader:Dm}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new bt;x.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let f=new xt(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let m=this.type;this.render=function(Q,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||Q.length===0)return;this.type===Kh&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let F=i.getRenderTarget(),U=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),te=i.state;te.setBlending(Ki),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let V=m!==this.type;V&&_.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(ee=>ee.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,ee=Q.length;j<ee;j++){let ce=Q[j],ie=ce.shadow;if(ie===void 0){Xe("WebGLShadowMap:",ce,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let re=ie.getFrameExtents();s.multiply(re),r.copy(ie.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,ie.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,ie.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(ie.camera._reversedDepth=z,ie.map===null||V===!0){if(ie.map!==null&&(ie.map.depthTexture!==null&&(ie.map.depthTexture.dispose(),ie.map.depthTexture=null),ie.map.dispose()),this.type===Us){if(ce.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ie.map=new un(s.x,s.y,{format:Pi,type:Pn,minFilter:zt,magFilter:zt,generateMipmaps:!1}),ie.map.texture.name=ce.name+".shadowMap",ie.map.depthTexture=new hi(s.x,s.y,nn),ie.map.depthTexture.name=ce.name+".shadowMapDepth",ie.map.depthTexture.format=zn,ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=wt,ie.map.depthTexture.magFilter=wt}else ce.isPointLight?(ie.map=new Xr(s.x),ie.map.depthTexture=new xr(s.x,In)):(ie.map=new un(s.x,s.y),ie.map.depthTexture=new hi(s.x,s.y,In)),ie.map.depthTexture.name=ce.name+".shadowMap",ie.map.depthTexture.format=zn,this.type===Hr?(ie.map.depthTexture.compareFunction=z?Ec:Tc,ie.map.depthTexture.minFilter=zt,ie.map.depthTexture.magFilter=zt):(ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=wt,ie.map.depthTexture.magFilter=wt);ie.camera.updateProjectionMatrix()}ie.map.isWebGLCubeRenderTarget!==!0&&(ie.map.width!==s.x||ie.map.height!==s.y)&&ie.map.setSize(s.x,s.y);let Z=ie.map.isWebGLCubeRenderTarget?6:ie.getViewportCount();ce.isPointLight!==!0&&ie.updateMatrices(ce,E);let de=(ie.camera.layers.mask&4294967294)!==0?ie.camera.layers:E.layers;for(let ve=0;ve<Z;ve++){let se=ie.getCamera(ve);if(ce.isPointLight){let H=ie.camera,J=ie.matrix,ne=ce.distance||H.far;ne!==H.far&&(H.far=ne,H.updateProjectionMatrix()),Wr.setFromMatrixPosition(ce.matrixWorld),H.position.copy(Wr),Hc.copy(H.position),Hc.add(Hm[ve]),H.up.copy(Um[ve]),H.lookAt(Hc),H.updateMatrixWorld(),J.makeTranslation(-Wr.x,-Wr.y,-Wr.z),od.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ie._frustum.setFromProjectionMatrix(od,H.coordinateSystem,H.reversedDepth)}if(ie.map.isWebGLCubeRenderTarget)i.setRenderTarget(ie.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(ie.map),i.clear());let H=ie.getViewport(ve);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),te.viewport(a)}n=ie.getFrustum(ve),y(_,E,se,ce,de,this.type)}ie.isPointLightShadow!==!0&&this.type===Us&&T(ie,E),ie.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(F,U,X)};function T(Q,_){let E=e.update(f);u.defines.VSM_SAMPLES!==Q.blurSamples&&(u.defines.VSM_SAMPLES=Q.blurSamples,p.defines.VSM_SAMPLES=Q.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),Q.mapPass===null?Q.mapPass=new un(s.x,s.y,{format:Pi,type:Pn}):(Q.mapPass.width!==Q.map.width||Q.mapPass.height!==Q.map.height)&&Q.mapPass.setSize(Q.map.width,Q.map.height),u.uniforms.shadow_pass.value=Q.map.depthTexture,u.uniforms.resolution.value.set(Q.map.width,Q.map.height),u.uniforms.radius.value=Q.radius,i.setRenderTarget(Q.mapPass),i.clear(),i.renderBufferDirect(_,null,E,u,f,null),p.uniforms.shadow_pass.value=Q.mapPass.texture,p.uniforms.resolution.value.set(Q.map.width,Q.map.height),p.uniforms.radius.value=Q.radius,i.setRenderTarget(Q.map),i.clear(),i.renderBufferDirect(_,null,E,p,f,null)}function R(Q,_,E,F){let U=null,X=E.isPointLight===!0?Q.customDistanceMaterial:Q.customDepthMaterial;if(X!==void 0)U=X;else if(U=E.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let te=U.uuid,V=_.uuid,j=c[te];j===void 0&&(j={},c[te]=j);let ee=j[V];ee===void 0&&(ee=U.clone(),j[V]=ee,_.addEventListener("dispose",C)),U=ee}if(U.visible=_.visible,U.wireframe=_.wireframe,F===Us?U.side=_.shadowSide!==null?_.shadowSide:_.side:U.side=_.shadowSide!==null?_.shadowSide:d[_.side],U.alphaMap=_.alphaMap,U.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,U.map=_.map,U.clipShadows=_.clipShadows,U.clippingPlanes=_.clippingPlanes,U.clipIntersection=_.clipIntersection,U.displacementMap=_.displacementMap,U.displacementScale=_.displacementScale,U.displacementBias=_.displacementBias,U.wireframeLinewidth=_.wireframeLinewidth,U.linewidth=_.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let te=i.properties.get(U);te.light=E}return U}function y(Q,_,E,F,U,X){if(Q.visible===!1)return;if(Q.layers.test(U)&&(Q.isMesh||Q.isLine||Q.isPoints)&&(Q.castShadow||Q.receiveShadow&&X===Us)&&(!Q.frustumCulled||Q.intersectsFrustum(n))){Q.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,Q.matrixWorld);let j=e.update(Q),ee=Q.material;if(Array.isArray(ee)){let ce=j.groups;for(let ie=0,re=ce.length;ie<re;ie++){let z=ce[ie],Z=ee[z.materialIndex];if(Z&&Z.visible){let de=R(Q,Z,F,X);Q.onBeforeShadow(i,Q,_,E,j,de,z),i.renderBufferDirect(E,null,j,de,Q,z),Q.onAfterShadow(i,Q,_,E,j,de,z)}}}else if(ee.visible){let ce=R(Q,ee,F,X);Q.onBeforeShadow(i,Q,_,E,j,ce,null),i.renderBufferDirect(E,null,j,ce,Q,null),Q.onAfterShadow(i,Q,_,E,j,ce,null)}}let V=Q.children;for(let j=0,ee=V.length;j<ee;j++)y(V[j],_,E,F,U,X)}function C(Q){Q.target.removeEventListener("dispose",C);for(let E in c){let F=c[E],U=Q.target.uuid;U in F&&(F[U].dispose(),delete F[U])}}}function Fm(i,e){function t(){let O=!1,me=new gt,Te=null,we=new gt(0,0,0,0);return{setMask:function(Ie){Te!==Ie&&!O&&(i.colorMask(Ie,Ie,Ie,Ie),Te=Ie)},setLocked:function(Ie){O=Ie},setClear:function(Ie,Pe,$e,Ee,nt){nt===!0&&(Ie*=Ee,Pe*=Ee,$e*=Ee),me.set(Ie,Pe,$e,Ee),we.equals(me)===!1&&(i.clearColor(Ie,Pe,$e,Ee),we.copy(me))},reset:function(){O=!1,Te=null,we.set(-1,0,0,0)}}}function n(){let O=!1,me=!1,Te=null,we=null,Ie=null;return{setReversed:function(Pe){if(me!==Pe){let $e=e.get("EXT_clip_control");Pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),me=Pe;let Ee=Ie;Ie=null,this.setClear(Ee)}},getReversed:function(){return me},setTest:function(Pe){Pe?S(i.DEPTH_TEST):v(i.DEPTH_TEST)},setMask:function(Pe){Te!==Pe&&!O&&(i.depthMask(Pe),Te=Pe)},setFunc:function(Pe){if(me&&(Pe=Iu[Pe]),we!==Pe){switch(Pe){case Ra:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Pe}},setLocked:function(Pe){O=Pe},setClear:function(Pe){Ie!==Pe&&(Ie=Pe,me&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){O=!1,Te=null,we=null,Ie=null,me=!1}}}function s(){let O=!1,me=null,Te=null,we=null,Ie=null,Pe=null,$e=null,Ee=null,nt=null;return{setTest:function(ze){O||(ze?S(i.STENCIL_TEST):v(i.STENCIL_TEST))},setMask:function(ze){me!==ze&&!O&&(i.stencilMask(ze),me=ze)},setFunc:function(ze,Ne,it){(Te!==ze||we!==Ne||Ie!==it)&&(i.stencilFunc(ze,Ne,it),Te=ze,we=Ne,Ie=it)},setOp:function(ze,Ne,it){(Pe!==ze||$e!==Ne||Ee!==it)&&(i.stencilOp(ze,Ne,it),Pe=ze,$e=Ne,Ee=it)},setLocked:function(ze){O=ze},setClear:function(ze){nt!==ze&&(i.clearStencil(ze),nt=ze)},reset:function(){O=!1,me=null,Te=null,we=null,Ie=null,Pe=null,$e=null,Ee=null,nt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,x=[],f=null,g=!1,m=null,T=null,R=null,y=null,C=null,Q=null,_=null,E=new qe(0,0,0),F=0,U=!1,X=null,te=null,V=null,j=null,ee=null,ce=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,re=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(z)[1]),ie=re>=1):z.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),ie=re>=2);let Z=null,de={},ve=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),H=new gt().fromArray(ve),J=new gt().fromArray(se);function ne(O,me,Te,we){let Ie=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(O,Pe),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<Te;$e++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(me+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Pe}let fe={};fe[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),S(i.DEPTH_TEST),a.setFunc(bs),K(!1),he(sc),S(i.CULL_FACE),L(Ki);function S(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function v(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function M(O,me){return O===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===me&&u[i.READ_FRAMEBUFFER]===me?!1:(i.bindFramebuffer(i.FRAMEBUFFER,me),u[i.DRAW_FRAMEBUFFER]=me,u[i.READ_FRAMEBUFFER]=me,!0):u[O]===me?!1:(i.bindFramebuffer(O,me),u[O]=me,!0)}function b(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),u[O]||null}function N(O,me){let Te=x,we=!1;if(O){Te=p.get(me),Te===void 0&&(Te=[],p.set(me,Te));let Ie=O.textures;if(Te.length!==Ie.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,$e=Ie.length;Pe<$e;Pe++)Te[Pe]=i.COLOR_ATTACHMENT0+Pe;Te.length=Ie.length,we=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,we=!0);we&&i.drawBuffers(Te)}function B(O){return f!==O?(i.useProgram(O),f=O,!0):!1}let I={[ji]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};I[nu]=i.MIN,I[iu]=i.MAX;let P={[su]:i.ZERO,[ru]:i.ONE,[au]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[lu]:i.DST_ALPHA,[ou]:i.ONE_MINUS_SRC_COLOR,[lc]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[cu]:i.ONE_MINUS_DST_ALPHA,[fu]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function L(O,me,Te,we,Ie,Pe,$e,Ee,nt,ze){if(O===Ki){g===!0&&(v(i.BLEND),g=!1);return}if(g===!1&&(S(i.BLEND),g=!0),O!==jh){if(O!==m||ze!==U){if((T!==ji||C!==ji)&&(i.blendEquation(i.FUNC_ADD),T=ji,C=ji),ze)switch(O){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qn:i.blendFunc(i.ONE,i.ONE);break;case rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",O);break}else switch(O){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rc:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",O);break}R=null,y=null,Q=null,_=null,E.set(0,0,0),F=0,m=O,U=ze}return}Ie=Ie||me,Pe=Pe||Te,$e=$e||we,(me!==T||Ie!==C)&&(i.blendEquationSeparate(I[me],I[Ie]),T=me,C=Ie),(Te!==R||we!==y||Pe!==Q||$e!==_)&&(i.blendFuncSeparate(P[Te],P[we],P[Pe],P[$e]),R=Te,y=we,Q=Pe,_=$e),(Ee.equals(E)===!1||nt!==F)&&(i.blendColor(Ee.r,Ee.g,Ee.b,nt),E.copy(Ee),F=nt),m=O,U=!1}function G(O,me){O.side===Wt?v(i.CULL_FACE):S(i.CULL_FACE);let Te=O.side===Gt;me&&(Te=!Te),K(Te),O.blending===Vs&&O.transparent===!1?L(Ki):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let we=O.stencilWrite;o.setTest(we),we&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),q(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?S(i.SAMPLE_ALPHA_TO_COVERAGE):v(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(O){X!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),X=O)}function he(O){O!==$h?(S(i.CULL_FACE),O!==te&&(O===sc?i.cullFace(i.BACK):O===Jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):v(i.CULL_FACE),te=O}function pe(O){O!==V&&(ie&&i.lineWidth(O),V=O)}function q(O,me,Te){O?(S(i.POLYGON_OFFSET_FILL),(j!==me||ee!==Te)&&(j=me,ee=Te,a.getReversed()&&(me=-me,Te=-Te),i.polygonOffset(me,Te))):v(i.POLYGON_OFFSET_FILL)}function W(O){O?S(i.SCISSOR_TEST):v(i.SCISSOR_TEST)}function ye(O){O===void 0&&(O=i.TEXTURE0+ce-1),Z!==O&&(i.activeTexture(O),Z=O)}function k(O,me,Te){Te===void 0&&(Z===null?Te=i.TEXTURE0+ce-1:Te=Z);let we=de[Te];we===void 0&&(we={type:void 0,texture:void 0},de[Te]=we),(we.type!==O||we.texture!==me)&&(Z!==Te&&(i.activeTexture(Te),Z=Te),i.bindTexture(O,me||fe[O]),we.type=O,we.texture=me)}function tt(){let O=de[Z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function be(){try{i.texSubImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function dt(){try{i.texSubImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function Ye(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function D(){try{i.texStorage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function ae(){try{i.texImage2D(...arguments)}catch(O){Ze("WebGLState:",O)}}function Se(){try{i.texImage3D(...arguments)}catch(O){Ze("WebGLState:",O)}}function Me(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function Qe(O,me){d[O]!==me&&(i.pixelStorei(O,me),d[O]=me)}function Ae(O){H.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),H.copy(O))}function ge(O){J.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function xe(O,me){let Te=c.get(me);Te===void 0&&(Te=new WeakMap,c.set(me,Te));let we=Te.get(O);we===void 0&&(we=i.getUniformBlockIndex(me,O.name),i.uniformBlockBinding(me,we,we),Te.set(O,we))}function Re(O,me,Te){let Ie=c.get(me).get(O);l[Ie]!==Te&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,Te),l[Ie]=Te)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,de={},u={},l={},p=new WeakMap,x=[],f=null,g=!1,m=null,T=null,R=null,y=null,C=null,Q=null,_=null,E=new qe(0,0,0),F=0,U=!1,X=null,te=null,V=null,j=null,ee=null,H.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:S,disable:v,bindFramebuffer:M,getBoundFramebuffer:b,drawBuffers:N,useProgram:B,setBlending:L,setMaterial:G,setFlipSided:K,setCullFace:he,setLineWidth:pe,setPolygonOffset:q,setScissorTest:W,activeTexture:ye,bindTexture:k,unbindTexture:tt,compressedTexImage2D:je,compressedTexImage3D:at,texImage2D:ae,texImage3D:Se,pixelStorei:Qe,getParameter:Me,updateUBOMapping:xe,uniformBlockBinding:Re,texStorage2D:D,texStorage3D:w,texSubImage2D:be,texSubImage3D:dt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ye,scissor:Ae,viewport:ge,reset:Ue}}function Om(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,d=new Set,u,p=new WeakMap,x=new Set,f=new FinalizationRegistry(D=>x.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return g?new OffscreenCanvas(D,w):hr("canvas")}function T(D,w,ae){let Se=1,Me=Ye(D);if((Me.width>ae||Me.height>ae)&&(Se=ae/Math.max(Me.width,Me.height)),Se<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Qe=Math.floor(Se*Me.width),Ae=Math.floor(Se*Me.height);u===void 0&&(u=m(Qe,Ae));let ge=w?m(Qe,Ae):u;return ge.width=Qe,ge.height=Ae,ge.getContext("2d").drawImage(D,0,0,Qe,Ae),Xe("WebGLRenderer: Texture has been resized from ("+Me.width+"x"+Me.height+") to ("+Qe+"x"+Ae+")."),ge}else return"data"in D&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Me.width+"x"+Me.height+")."),D;return D}function R(D){return D.type===nn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function y(D){i.generateMipmap(D)}function C(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function Q(D,w,ae,Se,Me,Qe=!1){if(D!==null){if(i[D]!==void 0)return i[D];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ae;Se&&(Ae=e.get("EXT_texture_norm16"),Ae||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=w;if(w===i.RED&&(ae===i.FLOAT&&(ge=i.R32F),ae===i.HALF_FLOAT&&(ge=i.R16F),ae===i.UNSIGNED_BYTE&&(ge=i.R8),ae===i.UNSIGNED_SHORT&&Ae&&(ge=Ae.R16_EXT),ae===i.SHORT&&Ae&&(ge=Ae.R16_SNORM_EXT)),w===i.RED_INTEGER&&(ae===i.UNSIGNED_BYTE&&(ge=i.R8UI),ae===i.UNSIGNED_SHORT&&(ge=i.R16UI),ae===i.UNSIGNED_INT&&(ge=i.R32UI),ae===i.BYTE&&(ge=i.R8I),ae===i.SHORT&&(ge=i.R16I),ae===i.INT&&(ge=i.R32I)),w===i.RG&&(ae===i.FLOAT&&(ge=i.RG32F),ae===i.HALF_FLOAT&&(ge=i.RG16F),ae===i.UNSIGNED_BYTE&&(ge=i.RG8),ae===i.UNSIGNED_SHORT&&Ae&&(ge=Ae.RG16_EXT),ae===i.SHORT&&Ae&&(ge=Ae.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(ae===i.UNSIGNED_BYTE&&(ge=i.RG8UI),ae===i.UNSIGNED_SHORT&&(ge=i.RG16UI),ae===i.UNSIGNED_INT&&(ge=i.RG32UI),ae===i.BYTE&&(ge=i.RG8I),ae===i.SHORT&&(ge=i.RG16I),ae===i.INT&&(ge=i.RG32I)),w===i.RGB_INTEGER&&(ae===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),ae===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),ae===i.UNSIGNED_INT&&(ge=i.RGB32UI),ae===i.BYTE&&(ge=i.RGB8I),ae===i.SHORT&&(ge=i.RGB16I),ae===i.INT&&(ge=i.RGB32I)),w===i.RGBA_INTEGER&&(ae===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),ae===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),ae===i.UNSIGNED_INT&&(ge=i.RGBA32UI),ae===i.BYTE&&(ge=i.RGBA8I),ae===i.SHORT&&(ge=i.RGBA16I),ae===i.INT&&(ge=i.RGBA32I)),w===i.RGB&&(ae===i.UNSIGNED_SHORT&&Ae&&(ge=Ae.RGB16_EXT),ae===i.SHORT&&Ae&&(ge=Ae.RGB16_SNORM_EXT),ae===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),ae===i.UNSIGNED_INT_10F_11F_11F_REV&&(ge=i.R11F_G11F_B10F)),w===i.RGBA){let xe=Qe?cr:ct.getTransfer(Me);ae===i.FLOAT&&(ge=i.RGBA32F),ae===i.HALF_FLOAT&&(ge=i.RGBA16F),ae===i.UNSIGNED_BYTE&&(ge=xe===pt?i.SRGB8_ALPHA8:i.RGBA8),ae===i.UNSIGNED_SHORT&&Ae&&(ge=Ae.RGBA16_EXT),ae===i.SHORT&&Ae&&(ge=Ae.RGBA16_SNORM_EXT),ae===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),ae===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function _(D,w){let ae;return D?w===null||w===In||w===ns?ae=i.DEPTH24_STENCIL8:w===nn?ae=i.DEPTH32F_STENCIL8:w===Fs&&(ae=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===In||w===ns?ae=i.DEPTH_COMPONENT24:w===nn?ae=i.DEPTH_COMPONENT32F:w===Fs&&(ae=i.DEPTH_COMPONENT16),ae}function E(D,w){return R(D)===!0||D.isFramebufferTexture&&D.minFilter!==wt&&D.minFilter!==zt?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function F(D){let w=new WeakRef(D);n.get(D).__ref=w,x.add(w),f.register(D,w,w)}function U(D){let w=n.get(D).__ref;w!==void 0&&(x.delete(w),f.unregister(w))}function X(D){V(D.target)}function te(D){j(D.target)}function V(D){D.removeEventListener("dispose",X),U(D),ce(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function j(D){D.removeEventListener("dispose",te),U(D),re(D)}function ee(){for(let D of x){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?j(w):V(w))}x.clear(),d.clear()}function ce(D){let w=n.get(D);if(w.__webglInit===void 0)return;let ae=D.source,Se=p.get(ae);if(Se){let Me=Se[w.__cacheKey];Me.usedTimes--,Me.usedTimes===0&&ie(D),Object.keys(Se).length===0&&p.delete(ae)}n.remove(D)}function ie(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let ae=D.source,Se=p.get(ae);delete Se[w.__cacheKey],a.memory.textures--}function re(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ae=D.depthTexture;if(ae&&ae.renderTarget===D&&V(ae),D.isWebGLCubeRenderTarget)for(let Me=0;Me<6;Me++){if(Array.isArray(w.__webglFramebuffer[Me]))for(let Qe=0;Qe<w.__webglFramebuffer[Me].length;Qe++)i.deleteFramebuffer(w.__webglFramebuffer[Me][Qe]);else i.deleteFramebuffer(w.__webglFramebuffer[Me]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Me])}else{if(Array.isArray(w.__webglFramebuffer))for(let Me=0;Me<w.__webglFramebuffer.length;Me++)i.deleteFramebuffer(w.__webglFramebuffer[Me]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Me=0;Me<w.__webglColorRenderbuffer.length;Me++)w.__webglColorRenderbuffer[Me]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Me]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Se=D.textures;for(let Me=0,Qe=Se.length;Me<Qe;Me++){let Ae=n.get(Se[Me]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(Se[Me])}n.remove(D)}let z=0;function Z(){z=0}function de(){return z}function ve(D){z=D}function se(){let D=z;return D>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,D}function H(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function J(D,w){let ae=n.get(D);if(D.isVideoTexture&&dt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ae.__version!==D.version){let Se=D.image;if(Se===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{L(ae,D,w);return}}else D.isExternalTexture&&(ae.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture,i.TEXTURE0+w)}function ne(D,w){let ae=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ae.__version!==D.version){L(ae,D,w);return}else D.isExternalTexture&&(ae.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ae.__webglTexture,i.TEXTURE0+w)}function fe(D,w){let ae=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ae.__version!==D.version){L(ae,D,w);return}t.bindTexture(i.TEXTURE_3D,ae.__webglTexture,i.TEXTURE0+w)}function S(D,w){let ae=n.get(D);if(D.version>0&&ae.__version!==D.version){G(ae,D,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture,i.TEXTURE0+w)}let v={[yi]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[Ts]:i.MIRRORED_REPEAT},M={[wt]:i.NEAREST,[co]:i.NEAREST_MIPMAP_NEAREST,[xc]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[Mu]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},b={[bu]:i.NEVER,[wc]:i.ALWAYS,[Tu]:i.LESS,[Tc]:i.LEQUAL,[Eu]:i.EQUAL,[Ec]:i.GEQUAL,[wu]:i.GREATER,[Qu]:i.NOTEQUAL};function N(D,w){let ae=w.magFilter,Se=w.minFilter;if(w.type===nn&&w.format!==zn&&w.format!==$n&&e.has("OES_texture_float_linear")===!1&&((ae!==wt||Se!==wt&&Se!==co)&&vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ae=wt,Se=Se!==wt&&Se!==zt&&w.mipmaps.length>0?co:wt),i.texParameteri(D,i.TEXTURE_WRAP_S,v[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,v[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,v[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,M[ae]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,M[Se]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,b[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===wt||w.minFilter!==xc&&w.minFilter!==ts||w.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function B(D,w){let ae=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",X),F(w));let Se=w.source,Me=p.get(Se);Me===void 0&&(Me={},p.set(Se,Me));let Qe=H(w);if(Qe!==D.__cacheKey){Me[Qe]===void 0&&(Me[Qe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ae=!0),Me[Qe].usedTimes++;let Ae=Me[D.__cacheKey];Ae!==void 0&&(Me[D.__cacheKey].usedTimes--,Ae.usedTimes===0&&ie(w)),D.__cacheKey=Qe,D.__webglTexture=Me[Qe].texture}return ae}function I(D,w,ae){return Math.floor(Math.floor(D/ae)/w)}function P(D,w,ae,Se){let Qe=D.updateRanges;if(Qe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ae,Se,w.data);else{Qe.sort((Ue,O)=>Ue.start-O.start);let Ae=0;for(let Ue=1;Ue<Qe.length;Ue++){let O=Qe[Ae],me=Qe[Ue],Te=O.start+O.count,we=I(me.start,w.width,4),Ie=I(O.start,w.width,4);me.start<=Te+1&&we===Ie&&I(me.start+me.count-1,w.width,4)===we?O.count=Math.max(O.count,me.start+me.count-O.start):(++Ae,Qe[Ae]=me)}Qe.length=Ae+1;let ge=t.getParameter(i.UNPACK_ROW_LENGTH),xe=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ue=0,O=Qe.length;Ue<O;Ue++){let me=Qe[Ue],Te=Math.floor(me.start/4),we=Math.ceil(me.count/4),Ie=Te%w.width,Pe=Math.floor(Te/w.width),$e=we,Ee=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,Ie,Pe,$e,Ee,ae,Se,w.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ge),t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function L(D,w,ae){let Se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Se=i.TEXTURE_3D);let Me=B(D,w),Qe=w.source;t.bindTexture(Se,D.__webglTexture,i.TEXTURE0+ae);let Ae=n.get(Qe);if(Qe.version!==Ae.__version||Me===!0){if(t.activeTexture(i.TEXTURE0+ae),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Ee=ct.getPrimaries(ct.workingColorSpace),nt=w.colorSpace===di?null:ct.getPrimaries(w.colorSpace),ze=w.colorSpace===di||Ee===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let xe=T(w.image,!1,s.maxTextureSize);xe=Ge(w,xe);let Re=r.convert(w.format,w.colorSpace),Ue=r.convert(w.type),O=Q(w.internalFormat,Re,Ue,w.normalized,w.colorSpace,w.isVideoTexture);N(Se,w);let me,Te=w.mipmaps,we=w.isVideoTexture!==!0,Ie=Ae.__version===void 0||Me===!0,Pe=Qe.dataReady,$e=E(w,xe);if(w.isDepthTexture)O=_(w.format===$n,w.type),Ie&&(we?t.texStorage2D(i.TEXTURE_2D,1,O,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,O,xe.width,xe.height,0,Re,Ue,null));else if(w.isDataTexture)if(Te.length>0){we&&Ie&&t.texStorage2D(i.TEXTURE_2D,$e,O,Te[0].width,Te[0].height);for(let Ee=0,nt=Te.length;Ee<nt;Ee++)me=Te[Ee],we?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,me.width,me.height,Re,Ue,me.data):t.texImage2D(i.TEXTURE_2D,Ee,O,me.width,me.height,0,Re,Ue,me.data);w.generateMipmaps=!1}else we?(Ie&&t.texStorage2D(i.TEXTURE_2D,$e,O,xe.width,xe.height),Pe&&P(w,xe,Re,Ue)):t.texImage2D(i.TEXTURE_2D,0,O,xe.width,xe.height,0,Re,Ue,xe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){we&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,O,Te[0].width,Te[0].height,xe.depth);for(let Ee=0,nt=Te.length;Ee<nt;Ee++)if(me=Te[Ee],w.format!==Nn)if(Re!==null)if(we){if(Pe)if(w.layerUpdates.size>0){let ze=Nc(me.width,me.height,w.format,w.type);for(let Ne of w.layerUpdates){let it=me.data.subarray(Ne*ze/me.data.BYTES_PER_ELEMENT,(Ne+1)*ze/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,Ne,me.width,me.height,1,Re,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,me.width,me.height,xe.depth,Re,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,O,me.width,me.height,xe.depth,0,me.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,me.width,me.height,xe.depth,Re,Ue,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,O,me.width,me.height,xe.depth,0,Re,Ue,me.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{we&&Ie&&t.texStorage2D(i.TEXTURE_2D,$e,O,Te[0].width,Te[0].height);for(let Ee=0,nt=Te.length;Ee<nt;Ee++)me=Te[Ee],w.format!==Nn?Re!==null?we?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,me.width,me.height,Re,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,O,me.width,me.height,0,me.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,me.width,me.height,Re,Ue,me.data):t.texImage2D(i.TEXTURE_2D,Ee,O,me.width,me.height,0,Re,Ue,me.data)}else if(w.isDataArrayTexture)if(we){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,O,xe.width,xe.height,xe.depth),Pe)if(w.layerUpdates.size>0){let Ee=Nc(xe.width,xe.height,w.format,w.type);for(let nt of w.layerUpdates){let ze=xe.data.subarray(nt*Ee/xe.data.BYTES_PER_ELEMENT,(nt+1)*Ee/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,xe.width,xe.height,1,Re,Ue,ze)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Re,Ue,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,xe.width,xe.height,xe.depth,0,Re,Ue,xe.data);else if(w.isData3DTexture)we?(Ie&&t.texStorage3D(i.TEXTURE_3D,$e,O,xe.width,xe.height,xe.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Re,Ue,xe.data)):t.texImage3D(i.TEXTURE_3D,0,O,xe.width,xe.height,xe.depth,0,Re,Ue,xe.data);else if(w.isFramebufferTexture){if(Ie)if(we)t.texStorage2D(i.TEXTURE_2D,$e,O,xe.width,xe.height);else{let Ee=xe.width,nt=xe.height;for(let ze=0;ze<$e;ze++)t.texImage2D(i.TEXTURE_2D,ze,O,Ee,nt,0,Re,Ue,null),Ee>>=1,nt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ee=i.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),xe.hasAttribute("drawable")||xe.setAttribute("drawable",""),xe.parentNode!==Ee){Ee.appendChild(xe),d.add(w),Ee.onpaint=it=>{let Rt=it.changedElements;for(let Tn of d)Rt.includes(Tn.image)&&(Tn.needsUpdate=!0)},Ee.requestPaint();return}let nt;try{nt=Ee.getElementImageDefaultSize(xe)}catch(it){if(it.name!=="InvalidStateError")throw it;Ee.requestPaint();return}let ze=Math.ceil(nt.width),Ne=Math.ceil(nt.height);if(ze===0||Ne===0)return;(Ie||D.__width!==ze||D.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ze,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=ze,D.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,xe,{width:ze,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(we&&Ie){let Ee=Ye(Te[0]);t.texStorage2D(i.TEXTURE_2D,$e,O,Ee.width,Ee.height)}for(let Ee=0,nt=Te.length;Ee<nt;Ee++)me=Te[Ee],we?Pe&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Re,Ue,me):t.texImage2D(i.TEXTURE_2D,Ee,O,Re,Ue,me);w.generateMipmaps=!1}else if(we){if(Ie){let Ee=Ye(xe);t.texStorage2D(i.TEXTURE_2D,$e,O,Ee.width,Ee.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ue,xe)}else t.texImage2D(i.TEXTURE_2D,0,O,Re,Ue,xe);R(w)&&w.mipmapsAutoUpdate===!0&&y(Se),Ae.__version=Qe.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function G(D,w,ae){if(w.image.length!==6)return;let Se=B(D,w),Me=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ae);let Qe=n.get(Me);if(Me.version!==Qe.__version||Se===!0){t.activeTexture(i.TEXTURE0+ae);let Ae=ct.getPrimaries(ct.workingColorSpace),ge=w.colorSpace===di?null:ct.getPrimaries(w.colorSpace),xe=w.colorSpace===di||Ae===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Re=w.isCompressedTexture||w.image[0].isCompressedTexture,Ue=w.image[0]&&w.image[0].isDataTexture,O=[];for(let Ne=0;Ne<6;Ne++)!Re&&!Ue?O[Ne]=T(w.image[Ne],!0,s.maxCubemapSize):O[Ne]=Ue?w.image[Ne].image:w.image[Ne],O[Ne]=Ge(w,O[Ne]);let me=O[0],Te=r.convert(w.format,w.colorSpace),we=r.convert(w.type),Ie=Q(w.internalFormat,Te,we,w.normalized,w.colorSpace),Pe=w.isVideoTexture!==!0,$e=Qe.__version===void 0||Se===!0,Ee=Me.dataReady,nt=E(w,me);N(i.TEXTURE_CUBE_MAP,w);let ze;if(w.isDepthTexture){if(Ie=_(w.format===$n,w.type),$e)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ie,me.width,me.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ie,me.width,me.height,0,Te,we,null)}else if(Re){Pe&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ie,me.width,me.height);for(let Ne=0;Ne<6;Ne++){ze=O[Ne].mipmaps;for(let it=0;it<ze.length;it++){let Rt=ze[it];w.format!==Nn?Te!==null?Pe?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it,0,0,Rt.width,Rt.height,Te,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it,Ie,Rt.width,Rt.height,0,Rt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it,0,0,Rt.width,Rt.height,Te,we,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it,Ie,Rt.width,Rt.height,0,Te,we,Rt.data)}}}else{if(ze=w.mipmaps,Pe&&$e){ze.length>0&&nt++;let Ne=Ye(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ie,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Ue){Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,O[Ne].width,O[Ne].height,Te,we,O[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ie,O[Ne].width,O[Ne].height,0,Te,we,O[Ne].data);for(let it=0;it<ze.length;it++){let Tn=ze[it].image[Ne].image;Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it+1,0,0,Tn.width,Tn.height,Te,we,Tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it+1,Ie,Tn.width,Tn.height,0,Te,we,Tn.data)}}else{Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Te,we,O[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Ie,Te,we,O[Ne]);for(let it=0;it<ze.length;it++){let Rt=ze[it];Pe?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it+1,0,0,Te,we,Rt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,it+1,Ie,Te,we,Rt.image[Ne])}}}R(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Qe.__version=Me.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function K(D,w,ae,Se,Me,Qe){let Ae=r.convert(ae.format,ae.colorSpace),ge=r.convert(ae.type),xe=Q(ae.internalFormat,Ae,ge,ae.normalized,ae.colorSpace),Re=n.get(w),Ue=n.get(ae);if(Ue.__renderTarget=w,!Re.__hasExternalTextures){let O=Math.max(1,w.width>>Qe),me=Math.max(1,w.height>>Qe);Me===i.TEXTURE_3D||Me===i.TEXTURE_2D_ARRAY?t.texImage3D(Me,Qe,xe,O,me,w.depth,0,Ae,ge,null):t.texImage2D(Me,Qe,xe,O,me,0,Ae,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),be(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,Me,Ue.__webglTexture,0,at(w)):(Me===i.TEXTURE_2D||Me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,Me,Ue.__webglTexture,Qe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(D,w,ae){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let Se=w.depthTexture,Me=Se&&Se.isDepthTexture?Se.type:null,Qe=_(w.stencilBuffer,Me),Ae=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(w),Qe,w.width,w.height):ae?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(w),Qe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Qe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,D)}else{let Se=w.textures;for(let Me=0;Me<Se.length;Me++){let Qe=Se[Me],Ae=r.convert(Qe.format,Qe.colorSpace),ge=r.convert(Qe.type),xe=Q(Qe.internalFormat,Ae,ge,Qe.normalized,Qe.colorSpace);be(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(w),xe,w.width,w.height):ae?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(w),xe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(D,w,ae){let Se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Me=n.get(w.depthTexture);Me.__renderTarget=w;let Qe=Se?w.depthTexture.image[0]:w.depthTexture.image;(!Me.__webglTexture||Qe.width!==w.width||Qe.height!==w.height)&&(Qe.width=w.width,Qe.height=w.height,w.depthTexture.needsUpdate=!0),Se?S(w.depthTexture,0):J(w.depthTexture,0);let Ae=Me.__webglTexture,ge=at(w),xe=Se?i.TEXTURE_CUBE_MAP_POSITIVE_X+ae:i.TEXTURE_2D,Re=w.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===zn)be(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,xe,Ae,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Re,xe,Ae,0);else if(w.depthTexture.format===$n)be(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,xe,Ae,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Re,xe,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function q(D){let w=n.get(D),ae=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let Se=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Se){let Me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Se.removeEventListener("dispose",Me)};Se.addEventListener("dispose",Me),w.__depthDisposeCallback=Me}w.__boundDepthTexture=Se}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(ae)for(let Se=0;Se<6;Se++)pe(w.__webglFramebuffer[Se],D,Se);else D.texture.mipmaps.length>0?pe(w.__webglFramebuffer[0],D,0):pe(w.__webglFramebuffer,D,0);else if(ae){w.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Se]),w.__webglDepthbuffer[Se]===void 0)w.__webglDepthbuffer[Se]=i.createRenderbuffer(),he(w.__webglDepthbuffer[Se],D,!1);else{let Me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qe=w.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,Qe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,Qe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),he(w.__webglDepthbuffer,D,!1);else{let Me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Qe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,Qe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(D,w,ae){let Se=n.get(D);w!==void 0&&K(Se.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ae!==void 0&&q(D)}function ye(D){let w=D.texture,ae=n.get(D),Se=n.get(w);D.addEventListener("dispose",te),F(D);let Me=D.textures,Qe=D.isWebGLCubeRenderTarget===!0,Ae=Me.length>1;if(Ae||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=w.version,a.memory.textures++),Qe){ae.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps.length>0){ae.__webglFramebuffer[ge]=[];for(let xe=0;xe<w.mipmaps.length;xe++)ae.__webglFramebuffer[ge][xe]=i.createFramebuffer()}else ae.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(w.mipmaps.length>0){ae.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)ae.__webglFramebuffer[ge]=i.createFramebuffer()}else ae.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ge=0,xe=Me.length;ge<xe;ge++){let Re=n.get(Me[ge]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&be(D)===!1){ae.__webglMultisampledFramebuffer=i.createFramebuffer(),ae.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let ge=0;ge<Me.length;ge++){let xe=Me[ge];ae.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ae.__webglColorRenderbuffer[ge]);let Re=r.convert(xe.format,xe.colorSpace),Ue=r.convert(xe.type),O=Q(xe.internalFormat,Re,Ue,xe.normalized,xe.colorSpace,D.isXRRenderTarget===!0),me=at(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,O,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ae.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ae.__webglDepthRenderbuffer=i.createRenderbuffer(),he(ae.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Qe){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),N(i.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)K(ae.__webglFramebuffer[ge][xe],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,xe);else K(ae.__webglFramebuffer[ge],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);R(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ge=0,xe=Me.length;ge<xe;ge++){let Re=Me[ge],Ue=n.get(Re),O=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(O=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ue.__webglTexture),N(O,Re),K(ae.__webglFramebuffer,D,Re,i.COLOR_ATTACHMENT0+ge,O,0),R(Re)&&y(O)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ge=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Se.__webglTexture),N(ge,w),w.mipmaps.length>0)for(let xe=0;xe<w.mipmaps.length;xe++)K(ae.__webglFramebuffer[xe],D,w,i.COLOR_ATTACHMENT0,ge,xe);else K(ae.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,ge,0);R(w)?y(ge):w.mipmaps.length>0&&i.texParameteri(ge,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&q(D)}function k(D){let w=D.textures;for(let ae=0,Se=w.length;ae<Se;ae++){let Me=w[ae];if(R(Me)&&Me.mipmapsAutoUpdate===!0){let Qe=C(D),Ae=n.get(Me).__webglTexture;t.bindTexture(Qe,Ae),y(Qe),t.unbindTexture()}}}let tt=[];function je(D){if(D.samples>0){if(be(D)===!1){let w=D.textures,ae=D.width,Se=D.height,Me=i.COLOR_BUFFER_BIT,Qe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(D),ge=w.length>1;if(ge)for(let Re=0;Re<w.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Me|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Me|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);let Ue=n.get(w[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,ae,Se,0,0,ae,Se,Me,i.NEAREST),l===!0&&(tt.length=0,tt.push(i.COLOR_ATTACHMENT0+Re),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&tt.push(Qe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Re=0;Re<w.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);let Ue=n.get(w[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function at(D){return Math.min(s.maxSamples,D.samples)}function be(D){let w=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dt(D){let w=a.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function Ge(D,w){let ae=D.colorSpace,Se=D.format,Me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ae!==lr&&ae!==di&&(ct.getTransfer(ae)===pt?(Se!==Nn||Me!==rn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",ae)),w}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=Z,this.getTextureUnits=de,this.setTextureUnits=ve,this.setTexture2D=J,this.setTexture2DArray=ne,this.setTexture3D=fe,this.setTextureCube=S,this.rebindTextures=W,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=K,this.useMultisampledRTT=be,this.dispose=ee}function Bm(i,e){function t(n,s=di){let r,a=ct.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_c)return i.BYTE;if(n===Mc)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===ho)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Sc)return i.ALPHA;if(n===bc)return i.RGB;if(n===Nn)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===po)return i.RED;if(n===mo)return i.RED_INTEGER;if(n===Pi)return i.RG;if(n===go)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===zr)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===Mo||n===yo||n===vo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===bo||n===To||n===Eo||n===wo||n===kr||n===Qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===bo)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Ro||n===Co||n===Lo||n===Io||n===Po||n===No||n===Do||n===Ho||n===Uo||n===Vo||n===Fo||n===Oo||n===Bo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===ko||n===Go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Zo||n===Gr||n===Xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,km=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xn({vertexShader:zm,fragmentShader:km,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends kn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,x=null,f=typeof XRWebGLBinding<"u",g=new Gc,m={},T=t.getContextAttributes(),R=null,y=null,C=[],Q=[],_=new _e,E=null,F=null,U=new Ot;U.viewport=new gt;let X=new Ot;X.viewport=new gt;let te=[U,X],V=new lo,j=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let J=C[H];return J===void 0&&(J=new Rs,C[H]=J),J.getTargetRaySpace()},this.getControllerGrip=function(H){let J=C[H];return J===void 0&&(J=new Rs,C[H]=J),J.getGripSpace()},this.getHand=function(H){let J=C[H];return J===void 0&&(J=new Rs,C[H]=J),J.getHandSpace()};function ce(H){let J=Q.indexOf(H.inputSource);if(J===-1)return;let ne=C[J];ne!==void 0&&(ne.update(H.inputSource,H.frame,c||a),ne.dispatchEvent({type:H.type,data:H.inputSource}))}function ie(){s.removeEventListener("select",ce),s.removeEventListener("selectstart",ce),s.removeEventListener("selectend",ce),s.removeEventListener("squeeze",ce),s.removeEventListener("squeezestart",ce),s.removeEventListener("squeezeend",ce),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",re);for(let H=0;H<C.length;H++){let J=Q[H];J!==null&&(Q[H]=null,C[H].disconnect(J))}j=null,ee=null,g.reset();for(let H in m)delete m[H];if(e.setRenderTarget(R),p=null,u=null,d=null,s=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),F!==null){let H=F.camera;H.fov=F.fov,H.zoom=F.zoom,H.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&f&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",ce),s.addEventListener("selectstart",ce),s.addEventListener("selectend",ce),s.addEventListener("squeeze",ce),s.addEventListener("squeezestart",ce),s.addEventListener("squeezeend",ce),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",re),T.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,fe=null,S=null;T.depth&&(S=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=T.stencil?$n:zn,fe=T.stencil?ns:In);let v={colorFormat:t.RGBA8,depthFormat:S,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(v),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new un(u.textureWidth,u.textureHeight,{format:Nn,type:rn,depthTexture:new hi(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ne={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new un(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(H){for(let J=0;J<H.removed.length;J++){let ne=H.removed[J],fe=Q.indexOf(ne);fe>=0&&(Q[fe]=null,C[fe].disconnect(ne))}for(let J=0;J<H.added.length;J++){let ne=H.added[J],fe=Q.indexOf(ne);if(fe===-1){for(let v=0;v<C.length;v++)if(v>=Q.length){Q.push(ne),fe=v;break}else if(Q[v]===null){Q[v]=ne,fe=v;break}if(fe===-1)break}let S=C[fe];S&&S.connect(ne)}}function z(H,J){J===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(J.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let J=H.near,ne=H.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),V.near=X.near=U.near=J,V.far=X.far=U.far=ne,(j!==V.near||ee!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),j=V.near,ee=V.far),V.layers.mask=H.layers.mask|6,U.layers.mask=V.layers.mask&-5,X.layers.mask=V.layers.mask&-3;let fe=H.parent,S=V.cameras;z(V,fe);for(let v=0;v<S.length;v++)z(S[v],fe);V.projectionMatrix.copy(U.projectionMatrix),V.projectionMatrixInverse.copy(U.projectionMatrixInverse),F===null&&H.isPerspectiveCamera&&(F={camera:H,fov:H.fov,zoom:H.zoom}),Z(H,V,fe)};function Z(H,J,ne){ne===null?H.matrix.copy(J.matrixWorld):(H.matrix.copy(ne.matrixWorld),H.matrix.invert(),H.matrix.multiply(J.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(J.projectionMatrix),H.projectionMatrixInverse.copy(J.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ua*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(H){return m[H]};let de=null;function ve(H,J){if(h=J.getViewerPose(c||a),x=J,h!==null){let ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let fe=!1;ne.length!==V.cameras.length&&(V.cameras.length=0,fe=!0);for(let b=0;b<ne.length;b++){let N=ne[b],B=null;if(p!==null)B=p.getViewport(N);else{let P=d.getViewSubImage(u,N);B=P.viewport,b===0&&(e.setRenderTargetTextures(y,P.colorTexture,P.depthStencilTexture),e.setRenderTarget(y))}let I=te[b];I===void 0&&(I=new Ot,I.layers.enable(b),I.viewport=new gt,te[b]=I),I.matrix.fromArray(N.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(N.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(B.x,B.y,B.width,B.height),b===0&&(V.matrix.copy(I.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),fe===!0&&V.cameras.push(I)}let S=s.enabledFeatures;if(S&&S.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){d=n.getBinding();let b=d.getDepthInformation(ne[0]);b&&b.isValid&&b.texture&&g.init(b,s.renderState)}if(S&&S.includes("camera-access")&&f){e.state.unbindTexture(),d=n.getBinding();for(let b=0;b<ne.length;b++){let N=ne[b].camera;if(N){let B=m[N];B||(B=new _r,m[N]=B);let I=d.getCameraImage(N);B.sourceTexture=I}}}}for(let ne=0;ne<C.length;ne++){let fe=Q[ne],S=C[ne];fe!==null&&S!==void 0&&S.update(fe,J,c||a)}de&&de(H,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}let se=new ld;se.setAnimationLoop(ve),this.setAnimationLoop=function(H){de=H},this.dispose=function(){}}},Gm=new ht,_d=new ke;_d.set(-1,0,0,0,1,0,0,0,1);function Wm(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Lc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,T,R,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),f(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,T,R):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Gt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Gt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let T=e.get(m),R=T.envMap,y=T.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(y)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_d),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,T,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,T){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function f(g,m){let T=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zm(i,e,t,n){let s={},r={};function a(T,R){let y=R.program;n.uniformBlockBinding(T,y,s[T.id])}function o(T,R){let y=s[T.id];y===void 0&&(x(T),y=l(T),s[T.id]=y,T.addEventListener("dispose",g));let C=R.program;n.updateUBOMapping(T,C);let Q=e.render.frame;r[T.id]!==Q&&(c(T),r[T.id]=Q)}function l(T){let R=i.createBuffer(),y=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,y,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(T){let R=s[T.id],y=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let Q=0,_=y.length;Q<_;Q++){let E=y[Q];if(Array.isArray(E))for(let F=0,U=E.length;F<U;F++)h(E[F],Q,F,C);else h(E,Q,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,R,y,C){if(u(T,R,y,C)===!0){let Q=T.__offset,_=T.value;if(Array.isArray(_)){let E=0;for(let F=0;F<_.length;F++){let U=_[F],X=f(U,!0);d(U,T.__data,E),E+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,Q,T.__data)}}function d(T,R,y){typeof T=="number"||typeof T=="boolean"?R[y]=T:T.isMatrix3?(R[y]=T.elements[0],R[y+1]=T.elements[1],R[y+2]=T.elements[2],R[y+3]=0,R[y+4]=T.elements[3],R[y+5]=T.elements[4],R[y+6]=T.elements[5],R[y+7]=0,R[y+8]=T.elements[6],R[y+9]=T.elements[7],R[y+10]=T.elements[8],R[y+11]=0):ArrayBuffer.isView(T)?R.set(T.subarray(0,R.length-y),y):T.toArray(R,y)}function u(T,R,y,C){let Q=T.value,_=R+"_"+y;if(Array.isArray(Q)){C[_]===void 0&&(C[_]=[]);let E=C[_],F=!1;for(let U=0;U<Q.length;U++)p(Q[U],E,U)===!0&&(F=!0);return F}return p(Q,C,_)}function p(T,R,y){if(R[y]===void 0)return typeof T=="number"||typeof T=="boolean"?R[y]=T:ArrayBuffer.isView(T)?R[y]=T.slice():R[y]=T.clone(),!0;{let C=R[y];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return R[y]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(C.equals(T)===!1)return C.copy(T),!0}}return!1}function x(T){let R=T.uniforms,y=0,C=16;for(let _=0,E=R.length;_<E;_++){let F=Array.isArray(R[_])?R[_]:[R[_]];for(let U=0,X=F.length;U<X;U++){let te=F[U],V=Array.isArray(te.value)?te.value:[te.value],j=Array.isArray(R[_])||Array.isArray(te.value),ee=y;for(let ie=0,re=V.length;ie<re;ie++){let z=V[ie],Z=f(z,j),de=y%C,ve=de%Z.boundary,se=de+ve;y+=ve,se!==0&&C-se<Z.storage&&(y+=C-se),ie===0&&(ee=y),y+=Z.storage}let ce=te.type==="int"?Int32Array:te.type==="uint"?Uint32Array:Float32Array;te.__data=new ce((y-ee)/Float32Array.BYTES_PER_ELEMENT),te.__offset=ee}}let Q=y%C;return Q>0&&(y+=C-Q),T.__size=y,T.__cache={},this}function f(T,R){let y={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(y.boundary=4,y.storage=4):T.isVector2?(y.boundary=8,y.storage=8):T.isVector3||T.isColor?(y.boundary=16,y.storage=12):T.isVector4?(y.boundary=16,y.storage=16):T.isMatrix3?(y.boundary=16,y.storage=48):T.isMatrix4?(y.boundary=16,y.storage=64):T.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(y.boundary=16,y.storage=T.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",T),R===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(T){let R=T.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:m}}var Xm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function qm(){return Jn===null&&(Jn=new pr(Xm,16,16,Pi,Pn),Jn.name="DFG_LUT",Jn.minFilter=zt,Jn.magFilter=zt,Jn.wrapS=Mn,Jn.wrapT=Mn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var ks=class{constructor(e={}){let{canvas:t=Ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=rn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let f=p,g=new Set([xo,go,mo]),m=new Set([rn,In,Fs,ns,uo,fo]),T=new Uint32Array(4),R=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,Q=null,_=[],E=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,X=!1,te=null,V=null,j=null,ee=null;this._outputColorSpace=Lt;let ce=0,ie=0,re=null,z=-1,Z=null,de=new gt,ve=new gt,se=null,H=new qe(0),J=0,ne=t.width,fe=t.height,S=1,v=null,M=null,b=new gt(0,0,ne,fe),N=new gt(0,0,ne,fe),B=!1,I=new bi,P=new Ba,L=!1,G=!1,K=new ht,he=new Y,pe=new gt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function ye(){return re===null?S:1}let k=n;function tt(A,$){return t.getContext(A,$)}let je,at,be,dt,Ge,Ye,D,w,ae,Se,Me,Qe,Ae,ge,xe,Re,Ue,O,me,Te,we,Ie,Pe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),k===null){let $="webgl2";if(k=tt($,A),k===null)throw tt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(A){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ze("WebGLRenderer: "+A.message),A}function $e(){je=new r2(k),je.init(),we=new Bm(k,je),at=new q1(k,je,e,we),be=new Fm(k,je),at.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),V=k.createFramebuffer(),j=k.createFramebuffer(),ee=k.createFramebuffer(),dt=new l2(k),Ge=new Em,Ye=new Om(k,je,be,Ge,at,we,dt),D=new s2(U),w=new o0(k),Ie=new Z1(k,w),ae=new a2(k,w,dt,Ie),Se=new h2(k,ae,w,Ie,dt),O=new c2(k,at,Ye),xe=new Y1(Ge),Me=new Tm(U,D,je,at,Ie,xe),Qe=new Wm(U,Ge),Ae=new Qm,ge=new Pm(je),Ue=new W1(U,D,be,Se,x,l),Re=new Vm(U,Se,at),Pe=new Zm(k,dt,at,be),me=new X1(k,je,dt),Te=new o2(k,je,dt),dt.programs=Me.programs,U.capabilities=at,U.extensions=je,U.properties=Ge,U.renderLists=Ae,U.shadowMap=Re,U.state=be,U.info=dt}f!==rn&&(F=new d2(f,t.width,t.height,o,s,r));let Ee=new Wc(U,k);this.xr=Ee,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return S},this.setPixelRatio=function(A){A===void 0||A===S||(S=A,this.setSize(ne,fe,!1))},this.getSize=function(A){return A.set(ne,fe)},this.setSize=function(A,$,ue=!0){if(Ee.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=A,fe=$,t.width=Math.floor(A*S),t.height=Math.floor($*S),ue===!0&&(t.style.width=A+"px",t.style.height=$+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(ne*S,fe*S).floor()},this.setDrawingBufferSize=function(A,$,ue){ne=A,fe=$,S=ue,t.width=Math.floor(A*ue),t.height=Math.floor($*ue),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,A,$)},this.setEffects=function(A){if(f===rn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let $=0;$<A.length;$++)if(A[$].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(de)},this.getViewport=function(A){return A.copy(b)},this.setViewport=function(A,$,ue,oe){A.isVector4?b.set(A.x,A.y,A.z,A.w):b.set(A,$,ue,oe),be.viewport(de.copy(b).multiplyScalar(ye()).round())},this.getScissor=function(A){return A.copy(N)},this.setScissor=function(A,$,ue,oe){A.isVector4?N.set(A.x,A.y,A.z,A.w):N.set(A,$,ue,oe),be.scissor(ve.copy(N).multiplyScalar(ye()).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(A){be.setScissorTest(B=A)},this.setOpaqueSort=function(A){v=A},this.setTransparentSort=function(A){M=A},this.getClearColor=function(A){return A.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,ue=!0){let oe=0;if(A){let le=!1;if(re!==null){let Ce=re.texture.format;le=g.has(Ce)}if(le){let Ce=re.texture.type,Ve=m.has(Ce),Le=Ue.getClearColor(),He=Ue.getClearAlpha(),We=Le.r,Je=Le.g,lt=Le.b;Ve?(T[0]=We,T[1]=Je,T[2]=lt,T[3]=He,k.clearBufferuiv(k.COLOR,0,T)):(R[0]=We,R[1]=Je,R[2]=lt,R[3]=He,k.clearBufferiv(k.COLOR,0,R))}else oe|=k.COLOR_BUFFER_BIT}$&&(oe|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(oe|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&k.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),te=A},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),F!==null&&F.dispose(),Ue.dispose(),Ae.dispose(),ge.dispose(),Ye.dispose(),Ge.dispose(),D.dispose(),Se.dispose(),ae.dispose(),Ie.dispose(),Pe.dispose(),Me.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",nh),Ee.removeEventListener("sessionend",ih),Oi.stop()};function nt(A){A.preventDefault(),Ac("WebGLRenderer: Context Lost."),X=!0}function ze(){Ac("WebGLRenderer: Context Restored."),X=!1;let A=dt.autoReset,$=Re.enabled,ue=Re.autoUpdate,oe=Re.needsUpdate,le=Re.type;$e(),dt.autoReset=A,Re.enabled=$,Re.autoUpdate=ue,Re.needsUpdate=oe,Re.type=le}function Ne(A){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function it(A){let $=A.target;$.removeEventListener("dispose",it),Rt($)}function Rt(A){Tn(A),Ge.remove(A)}function Tn(A){let $=Ge.get(A).programs;$!==void 0&&($.forEach(function(ue){Me.releaseProgram(ue)}),(A.isShaderMaterial||A.isNodeMaterial)&&Me.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,ue,oe,le,Ce){$===null&&($=q);let Ve=le.isMesh&&le.matrixWorld.determinantAffine()<0,Le=Ud(A,$,ue,oe,le);be.setMaterial(oe,Ve);let He=ue.index,We=1;if(oe.wireframe===!0){if(He=ae.getWireframeAttribute(ue),He===void 0)return;We=2}let Je=ue.drawRange,lt=ue.attributes.position,Be=Je.start*We,ot=(Je.start+Je.count)*We;Ce!==null&&(Be=Math.max(Be,Ce.start*We),ot=Math.min(ot,(Ce.start+Ce.count)*We)),He!==null?(Be=Math.max(Be,0),ot=Math.min(ot,He.count)):lt!=null&&(Be=Math.max(Be,0),ot=Math.min(ot,lt.count));let At=ot-Be;if(At<0||At===1/0)return;Ie.setup(le,oe,Le,ue,He);let yt,mt=me;if(He!==null&&(yt=w.get(He),mt=Te,mt.setIndex(yt)),le.isMesh)oe.wireframe===!0?(be.setLineWidth(oe.wireframeLinewidth*ye()),mt.setMode(k.LINES)):mt.setMode(k.TRIANGLES);else if(le.isLine){let Zt=oe.linewidth;Zt===void 0&&(Zt=1),be.setLineWidth(Zt*ye()),le.isLineSegments?mt.setMode(k.LINES):le.isLineLoop?mt.setMode(k.LINE_LOOP):mt.setMode(k.LINE_STRIP)}else le.isPoints?mt.setMode(k.POINTS):le.isSprite&&mt.setMode(k.TRIANGLES);if(le.isBatchedMesh)if(je.get("WEBGL_multi_draw"))mt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Zt=le._multiDrawStarts,Fe=le._multiDrawCounts,jt=le._multiDrawCount,ft=He?w.get(He).bytesPerElement:1,Bi=Ge.get(oe).currentProgram.getUniforms();for(let Xt=0;Xt<jt;Xt++)Bi.setValue(k,"_gl_DrawID",Xt),mt.render(Zt[Xt]/ft,Fe[Xt])}else if(le.isInstancedMesh)mt.renderInstances(Be,At,le.count);else if(ue.isInstancedBufferGeometry){let Zt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Fe=Math.min(ue.instanceCount,Zt);mt.renderInstances(Be,At,Fe)}else mt.render(Be,At)};function th(A,$,ue,oe){te!==null&&A.isNodeMaterial&&te.setObject(oe,A),L===!0&&xe.setState(A,ue,!1),A.transparent===!0&&A.side===Wt&&A.forceSinglePass===!1?(A.side=Gt,A.needsUpdate=!0,Js(A,$,oe),A.side=Li,A.needsUpdate=!0,Js(A,$,oe),A.side=Wt):Js(A,$,oe)}this.compile=function(A,$,ue=null){ue===null&&(ue=A),te!==null&&te.renderStart(A,$,ue),Q=ge.get(ue),Q.init($),E.push(Q),ue.traverseVisible(function(le){le.isLight&&le.layers.test($.layers)&&(Q.pushLight(le),le.castShadow&&Q.pushShadow(le))}),A!==ue&&A.traverseVisible(function(le){le.isLight&&le.layers.test($.layers)&&(Q.pushLight(le),le.castShadow&&Q.pushShadow(le))}),Q.setupLights(),te!==null&&te.updateLights(Q.state.lightsArray),G=this.localClippingEnabled,L=xe.init(this.clippingPlanes,G),L===!0&&xe.setGlobalState(this.clippingPlanes,$),te!==null&&Re.render(Q.state.shadowsArray,ue,$);let oe=new Set;return A.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Ce=le.material;if(Ce)if(Array.isArray(Ce))for(let Ve=0;Ve<Ce.length;Ve++){let Le=Ce[Ve];th(Le,ue,$,le),oe.add(Le)}else th(Ce,ue,$,le),oe.add(Ce)}),Q=E.pop(),te!==null&&te.renderEnd(),oe},this.compileAsync=function(A,$,ue=null){let oe=this.compile(A,$,ue);return new Promise(le=>{function Ce(){if(oe.forEach(function(Ve){let He=Ge.get(Ve).currentProgram;(He===void 0||He.isReady())&&oe.delete(Ve)}),oe.size===0){le(A);return}setTimeout(Ce,10)}je.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let gl=null;function Dd(A){gl&&gl(A)}function nh(){Oi.stop()}function ih(){Oi.start()}let Oi=new ld;Oi.setAnimationLoop(Dd),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(A){gl=A,Ee.setAnimationLoop(A),A===null?Oi.stop():Oi.start()},Ee.addEventListener("sessionstart",nh),Ee.addEventListener("sessionend",ih),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;te!==null&&te.renderStart(A,$);let ue=Ee.enabled===!0&&Ee.isPresenting===!0,oe=F!==null&&(re===null||ue)&&F.begin(U,re);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera($),$=Ee.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,$,re),Q=ge.get(A,E.length),Q.init($),Q.state.textureUnits=Ye.getTextureUnits(),E.push(Q),K.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?P.setFromArrayCamera($):I.setFromProjectionMatrix(K,yn,$.reversedDepth),G=this.localClippingEnabled,L=xe.init(this.clippingPlanes,G),C=Ae.get(A,_.length),C.init(),_.push(C),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Ve=U.xr.getDepthSensingMesh();Ve!==null&&xl(Ve,$,-1/0,U.sortObjects)}xl(A,$,0,U.sortObjects),C.finish(),te!==null&&te.updateLights(Q.state.lightsArray),U.sortObjects===!0&&C.sort(v,M),W=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,W&&Ue.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),L===!0&&xe.beginShadows();let le=Q.state.shadowsArray;if(Re.render(le,A,$),L===!0&&xe.endShadows(),(oe&&F.hasRenderPass())===!1){let Ve=C.opaque,Le=C.transmissive;if(Q.setupLights(),$.isArrayCamera){let He=$.cameras;if(Le.length>0)for(let We=0,Je=He.length;We<Je;We++){let lt=He[We];rh(Ve,Le,A,lt)}W&&Ue.render(A);for(let We=0,Je=He.length;We<Je;We++){let lt=He[We];sh(C,A,lt,lt.viewport)}}else Le.length>0&&rh(Ve,Le,A,$),W&&Ue.render(A),sh(C,A,$)}re!==null&&ie===0&&(Ye.updateMultisampleRenderTarget(re),Ye.updateRenderTargetMipmap(re)),oe&&F.end(U),A.isScene===!0&&A.onAfterRender(U,A,$),Ie.resetDefaultState(),z=-1,Z=null,E.pop(),E.length>0?(Q=E[E.length-1],Ye.setTextureUnits(Q.state.textureUnits),L===!0&&xe.setGlobalState(U.clippingPlanes,Q.state.camera)):Q=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,te!==null&&te.renderEnd()};function xl(A,$,ue,oe){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ue=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)Q.pushLight(A),A.castShadow&&Q.pushShadow(A);else if(A.isSprite){let Ve=$.isArrayCamera?P:I;if(!A.frustumCulled||A.intersectsFrustum(Ve)){oe&&pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(K);let Le=Se.update(A),He=A.material;He.visible&&C.push(A,Le,He,ue,pe.z,null,$)}}else if(A.isMesh||A.isLine||A.isPoints){let Ve=$.isArrayCamera?P:I;if(!A.frustumCulled||A.intersectsFrustum(Ve)){let Le=Se.update(A),He=A.material;if(oe&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),pe.copy(A.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),pe.copy(Le.boundingSphere.center)),pe.applyMatrix4(A.matrixWorld).applyMatrix4(K)),Array.isArray(He)){let We=Le.groups;for(let Je=0,lt=We.length;Je<lt;Je++){let Be=We[Je],ot=He[Be.materialIndex];ot&&ot.visible&&C.push(A,Le,ot,ue,pe.z,Be,$)}}else He.visible&&C.push(A,Le,He,ue,pe.z,null,$)}}}let Ce=A.children;for(let Ve=0,Le=Ce.length;Ve<Le;Ve++)xl(Ce[Ve],$,ue,oe)}function sh(A,$,ue,oe){let{opaque:le,transmissive:Ce,transparent:Ve}=A;Q.setupLightsView(ue),L===!0&&xe.setGlobalState(U.clippingPlanes,ue),oe&&be.viewport(de.copy(oe)),le.length>0&&Jr(le,$,ue),Ce.length>0&&Jr(Ce,$,ue),Ve.length>0&&Jr(Ve,$,ue),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function rh(A,$,ue,oe){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(Q.state.transmissionRenderTarget[oe.id]===void 0){let Be=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");Q.state.transmissionRenderTarget[oe.id]=new un(1,1,{generateMipmaps:!0,type:Be?Pn:rn,minFilter:ts,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ce=Q.state.transmissionRenderTarget[oe.id],Ve=oe.viewport||de;Ce.setSize(Ve.z*U.transmissionResolutionScale,Ve.w*U.transmissionResolutionScale);let Le=U.getRenderTarget(),He=U.getActiveCubeFace(),We=U.getActiveMipmapLevel();U.setRenderTarget(Ce),U.getClearColor(H),J=U.getClearAlpha(),J<1&&U.setClearColor(16777215,.5),U.clear(),W&&Ue.render(ue);let Je=U.toneMapping;U.toneMapping=Yn;let lt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),Q.setupLightsView(oe),L===!0&&xe.setGlobalState(U.clippingPlanes,oe),Jr(A,ue,oe),Ye.updateMultisampleRenderTarget(Ce),Ye.updateRenderTargetMipmap(Ce),je.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ot=0,At=$.length;ot<At;ot++){let yt=$[ot],{object:mt,geometry:Zt,material:Fe,group:jt}=yt;if(Fe.side===Wt&&mt.layers.test(oe.layers)){let ft=Fe.side;Fe.side=Gt,Fe.needsUpdate=!0,ah(mt,ue,oe,Zt,Fe,jt),Fe.side=ft,Fe.needsUpdate=!0,Be=!0}}Be===!0&&(Ye.updateMultisampleRenderTarget(Ce),Ye.updateRenderTargetMipmap(Ce))}U.setRenderTarget(Le,He,We),U.setClearColor(H,J),lt!==void 0&&(oe.viewport=lt),U.toneMapping=Je}function Jr(A,$,ue){let oe=$.isScene===!0?$.overrideMaterial:null;for(let le=0,Ce=A.length;le<Ce;le++){let Ve=A[le],{object:Le,geometry:He,group:We}=Ve,Je=Ve.material;Je.allowOverride===!0&&oe!==null&&(Je=oe),Le.layers.test(ue.layers)&&ah(Le,$,ue,He,Je,We)}}function ah(A,$,ue,oe,le,Ce){te!==null&&le.isNodeMaterial&&te.setObject(A,le),A.onBeforeRender(U,$,ue,oe,le,Ce),A.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),le.onBeforeRender(U,$,ue,oe,A,Ce),le.transparent===!0&&le.side===Wt&&le.forceSinglePass===!1?(le.side=Gt,le.needsUpdate=!0,U.renderBufferDirect(ue,$,oe,le,A,Ce),le.side=Li,le.needsUpdate=!0,U.renderBufferDirect(ue,$,oe,le,A,Ce),le.side=Wt):U.renderBufferDirect(ue,$,oe,le,A,Ce),A.onAfterRender(U,$,ue,oe,le,Ce)}function oh(A){let $=0;for(let ue of A)ue.texture!==null&&$++;return $}function Js(A,$,ue){$.isScene!==!0&&($=q);let oe=Ge.get(A),le=Q.state.lights,Ce=Q.state.shadowsArray,Ve=le.state.version,Le=Me.getParameters(A,le.state,Ce,$,ue,Q.state.lightProbeGridArray),He=Me.getProgramCacheKey(Le),We=oe.programs;oe.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?$.environment:null,oe.fog=$.fog;let Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;oe.envMap=D.get(A.envMap||oe.environment,Je),oe.envMapRotation=oe.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",it),We=new Map,oe.programs=We,oe.programVariants=new Map);let lt=We.get(He);if(lt!==void 0){if(oe.currentProgram===lt&&oe.lightsStateVersion===Ve)return ch(A,Le),lt}else Le.uniforms=Me.getUniforms(A),te!==null&&A.isNodeMaterial&&te.build(A,ue,Le),A.onBeforeCompile(Le,U),lt=Me.acquireProgram(Le,He),We.set(He,lt),oe.uniforms=Le.uniforms;let Be=oe.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=xe.uniform),ch(A,Le),oe.needsLights=Fd(A),oe.lightsStateVersion=Ve,oe.needsLights&&(Be.ambientLightColor.value=le.state.ambient,Be.sunLights.value=le.state.sun,Be.sunLightShadows.value=le.state.sunShadow,Be.directionalLights.value=le.state.directional,Be.directionalLightShadows.value=le.state.directionalShadow,Be.spotLights.value=le.state.spot,Be.spotLightShadows.value=le.state.spotShadow,Be.rectAreaLights.value=le.state.rectArea,Be.ltc_1.value=le.state.rectAreaLTC1,Be.ltc_2.value=le.state.rectAreaLTC2,Be.pointLights.value=le.state.point,Be.pointLightShadows.value=le.state.pointShadow,Be.hemisphereLights.value=le.state.hemi,Be.sunShadowMatrix.value=le.state.sunShadowMatrix,Be.sunShadowCascade.value=le.state.sunShadowCascade,Be.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Be.spotLightMatrix.value=le.state.spotLightMatrix,Be.spotLightMap.value=le.state.spotLightMap,Be.pointShadowMatrix.value=le.state.pointShadowMatrix),oe.numLightProbeGrids=oh(Q.state.lightProbeGridArray),oe.currentProgram=lt,oe.uniformsList=null,lt}function Hd(A,$,ue,oe,le){let Ce=Ge.get(A),Ve=Ce.currentProgram.id+","+oe+","+le,Le=Ce.programVariants.get(Ve);return Le===void 0?(Le=Js(A,$,ue),Ce.programVariants.set(Ve,Le)):(Ce.currentProgram=Le,Ce.uniformsList=null,Ce.outputColorSpace=oe,Ce.toneMapping=le),Le}function lh(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=Bs.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function ch(A,$){let ue=Ge.get(A);ue.outputColorSpace=$.outputColorSpace,ue.batching=$.batching,ue.batchingColor=$.batchingColor,ue.instancing=$.instancing,ue.instancingColor=$.instancingColor,ue.instancingMorph=$.instancingMorph,ue.skinning=$.skinning,ue.morphTargets=$.morphTargets,ue.morphNormals=$.morphNormals,ue.morphColors=$.morphColors,ue.morphTargetsCount=$.morphTargetsCount,ue.numClippingPlanes=$.numClippingPlanes,ue.numIntersection=$.numClipIntersection,ue.vertexAlphas=$.vertexAlphas,ue.vertexTangents=$.vertexTangents,ue.toneMapping=$.toneMapping}function Ud(A,$,ue,oe,le){$.isScene!==!0&&($=q),Ye.resetTextureUnits();let Ce=$.fog,Ve=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?$.environment:null,Le=re===null?U.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ct.workingColorSpace,He=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,We=D.get(oe.envMap||Ve,He),Je=oe.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,lt=!!ue.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Be=!!ue.morphAttributes.position,ot=!!ue.morphAttributes.normal,At=!!ue.morphAttributes.color,yt=Yn;oe.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(yt=U.toneMapping);let mt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Zt=mt!==void 0?mt.length:0,Fe=Ge.get(oe),jt=Q.state.lights;if(L===!0&&(G===!0||A!==Z)){let vt=A===Z&&oe.id===z;xe.setState(oe,A,vt)}let ft=!1,Bi=!1;oe.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==jt.state.version||le.isBatchedMesh&&Fe.batching===!1||!le.isBatchedMesh&&Fe.batching===!0||le.isBatchedMesh&&Fe.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Fe.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Fe.instancing===!1||!le.isInstancedMesh&&Fe.instancing===!0||le.isSkinnedMesh&&Fe.skinning===!1||!le.isSkinnedMesh&&Fe.skinning===!0||le.isInstancedMesh&&Fe.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Fe.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Fe.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Fe.instancingMorph===!1&&le.morphTexture!==null||Fe.envMap!==We||oe.fog===!0&&Fe.fog!==Ce||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==xe.numPlanes||Fe.numIntersection!==xe.numIntersection)||Fe.vertexAlphas!==Je||Fe.vertexTangents!==lt||Fe.morphTargets!==Be||Fe.morphNormals!==ot||Fe.morphColors!==At||Fe.morphTargetsCount!==Zt||Fe.numLightProbeGrids!==oh(Q.state.lightProbeGridArray)?ft=!0:(Fe.outputColorSpace!==Le||Fe.toneMapping!==yt)&&(Bi=!0):(ft=!0,Fe.__version=oe.version);let Xt=Fe.currentProgram;(ft===!0||Bi===!0)&&(Xt=Bi===!0?Hd(oe,$,le,Le,yt):Js(oe,$,le),te&&oe.isNodeMaterial&&te.onUpdateProgram(oe,Xt,Fe));let Kr=!1,mi=!1,zi=!1,ut=Xt.getUniforms(),Ft=Fe.uniforms;if(be.useProgram(Xt.program)&&(Kr=!0,mi=!0,zi=!0),oe.id!==z&&(z=oe.id,mi=!0),Kr||Z!==A){be.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ut.setValue(k,"projectionMatrix",A.projectionMatrix),ut.setValue(k,"viewMatrix",A.matrixWorldInverse);let Nt=ut.map.cameraPosition;Nt!==void 0&&Nt.setValue(k,he.setFromMatrixPosition(A.matrixWorld)),at.logarithmicDepthBuffer&&ut.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&ut.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,mi=!0,zi=!0)}if(Fe.needsLights&&(jt.state.sunShadowMap.length>0&&ut.setValue(k,"sunShadowMap",jt.state.sunShadowMap,Ye),jt.state.directionalShadowMap.length>0&&ut.setValue(k,"directionalShadowMap",jt.state.directionalShadowMap,Ye),jt.state.spotShadowMap.length>0&&ut.setValue(k,"spotShadowMap",jt.state.spotShadowMap,Ye),jt.state.pointShadowMap.length>0&&ut.setValue(k,"pointShadowMap",jt.state.pointShadowMap,Ye)),le.isSkinnedMesh){ut.setOptional(k,le,"bindMatrix"),ut.setOptional(k,le,"bindMatrixInverse");let vt=le.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),ut.setValue(k,"boneTexture",vt.boneTexture,Ye))}le.isBatchedMesh&&(ut.setOptional(k,le,"batchingTexture"),ut.setValue(k,"batchingTexture",le._matricesTexture,Ye),ut.setOptional(k,le,"batchingIdTexture"),ut.setValue(k,"batchingIdTexture",le._indirectTexture,Ye),ut.setOptional(k,le,"batchingColorTexture"),le._colorsTexture!==null&&ut.setValue(k,"batchingColorTexture",le._colorsTexture,Ye));let En=ue.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&O.update(le,ue,Xt),(mi||Fe.receiveShadow!==le.receiveShadow)&&(Fe.receiveShadow=le.receiveShadow,ut.setValue(k,"receiveShadow",le.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&$.environment!==null&&(Ft.envMapIntensity.value=$.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=qm()),mi){if(ut.setValue(k,"toneMappingExposure",U.toneMappingExposure),Fe.needsLights&&Vd(Ft,zi),Ce&&oe.fog===!0&&Qe.refreshFogUniforms(Ft,Ce),Qe.refreshMaterialUniforms(Ft,oe,S,fe,Q.state.transmissionRenderTarget[A.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let vt=y,Nt=0;for(let Fn of Q.state.lightProbeGridArray)Fn.texture!==null&&(vt.textures[Nt]=Fn.texture,vt.min[Nt]=Fn.boundingBox.min,vt.max[Nt]=Fn.boundingBox.max,vt.resolution[Nt]=Fn.resolution,vt.intensity[Nt]=Fn.intensity,Nt++);for(let Fn in vt)vt[Fn].length=Nt;Ft.probesSH.value=vt.textures,Ft.probesMin.value=vt.min,Ft.probesMax.value=vt.max,Ft.probesResolution.value=vt.resolution,Ft.probesIntensity.value=vt.intensity}Bs.upload(k,lh(Fe),Ft,Ye)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Bs.upload(k,lh(Fe),Ft,Ye),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&ut.setValue(k,"center",le.center),ut.setValue(k,"modelViewMatrix",le.modelViewMatrix),ut.setValue(k,"normalMatrix",le.normalMatrix),ut.setValue(k,"modelMatrix",le.matrixWorld),oe.uniformsGroups!==void 0){let vt=oe.uniformsGroups;for(let Nt=0,Fn=vt.length;Nt<Fn;Nt++){let uh=vt[Nt];Pe.update(uh,Xt),Pe.bind(uh,Xt)}}return Xt}function Vd(A,$){A.ambientLightColor.needsUpdate=$,A.sunLights.needsUpdate=$,A.sunLightShadows.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function Fd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(A,$,ue){let oe=Ge.get(A);oe.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=$,Ge.get(A.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ue,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let ue=Ge.get(A);ue.__webglFramebuffer=$,ue.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,ue=0){re=A,ce=$,ie=ue;let oe=null,le=!1,Ce=!1;if(A){let Le=Ge.get(A);if(Le.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(k.FRAMEBUFFER,Le.__webglFramebuffer),de.copy(A.viewport),ve.copy(A.scissor),se=A.scissorTest,be.viewport(de),be.scissor(ve),be.setScissorTest(se),z=-1;return}else if(Le.__webglFramebuffer===void 0)Ye.setupRenderTarget(A);else if(Le.__hasExternalTextures)Ye.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Je=A.depthTexture;if(Le.__boundDepthTexture!==Je){if(Je!==null&&Ge.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(A)}}let He=A.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ce=!0);let We=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[$])?oe=We[$][ue]:oe=We[$],le=!0):A.samples>0&&Ye.useMultisampledRTT(A)===!1?oe=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?oe=We[ue]:oe=We,de.copy(A.viewport),ve.copy(A.scissor),se=A.scissorTest}else de.copy(b).multiplyScalar(S).round(),ve.copy(N).multiplyScalar(S).round(),se=B;if(ue!==0&&(oe=V),be.bindFramebuffer(k.FRAMEBUFFER,oe)&&be.drawBuffers(A,oe),be.viewport(de),be.scissor(ve),be.setScissorTest(se),le){let Le=Ge.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,Le.__webglTexture,ue)}else if(Ce){let Le=$;for(let He=0;He<A.textures.length;He++){let We=Ge.get(A.textures[He]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+He,We.__webglTexture,ue,Le)}}else if(A!==null&&ue!==0){let Le=Ge.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Le.__webglTexture,ue)}z=-1};function hh(A){let $=Ge.get(A);return($.__readFormat!==A.format||$.__readType!==A.type)&&($.__readFormat=A.format,$.__readType=A.type,$.__formatReadable=at.textureFormatReadable(A.format),$.__typeReadable=at.textureTypeReadable(A.type)),$}this.readRenderTargetPixels=function(A,$,ue,oe,le,Ce,Ve,Le=0){if(!(A&&A.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(He=He[Ve]),Array.isArray(He)&&(He=He[0]),He){let We=be.getBoundFramebuffer(k.READ_FRAMEBUFFER);be.bindFramebuffer(k.READ_FRAMEBUFFER,He);try{let Je=A.textures[Le],lt=Je.format,Be=Je.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Le);let ot=hh(Je);if(ot.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-oe&&ue>=0&&ue<=A.height-le&&k.readPixels($,ue,oe,le,we.convert(lt),we.convert(Be),Ce)}finally{be.bindFramebuffer(k.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,$,ue,oe,le,Ce,Ve,Le=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(He=He[Ve]),Array.isArray(He)&&(He=He[0]),He)if($>=0&&$<=A.width-oe&&ue>=0&&ue<=A.height-le){let We=be.getBoundFramebuffer(k.READ_FRAMEBUFFER);be.bindFramebuffer(k.READ_FRAMEBUFFER,He);let Je=A.textures[Le],lt=Je.format,Be=Je.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Le);let ot=hh(Je);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,At),k.bufferData(k.PIXEL_PACK_BUFFER,Ce.byteLength,k.STREAM_READ),k.readPixels($,ue,oe,le,we.convert(lt),we.convert(Be),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(k.READ_FRAMEBUFFER,We);let yt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Lu(k,yt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,At),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ce),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(At),k.deleteSync(yt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,ue=0){let oe=Math.pow(2,-ue),le=Math.floor(A.image.width*oe),Ce=Math.floor(A.image.height*oe),Ve=$!==null?$.x:0,Le=$!==null?$.y:0;Ye.setTexture2D(A,0),be.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ue,0,0,Ve,Le,le,Ce),be.unbindTexture()},this.copyTextureToTexture=function(A,$,ue=null,oe=null,le=0,Ce=0){let Ve,Le,He,We,Je,lt,Be,ot,At,yt=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(ue!==null)Ve=ue.max.x-ue.min.x,Le=ue.max.y-ue.min.y,He=ue.isBox3?ue.max.z-ue.min.z:1,We=ue.min.x,Je=ue.min.y,lt=ue.isBox3?ue.min.z:0;else{let ut=Math.pow(2,-le);Ve=Math.floor(A.width*ut),Le=Math.floor(A.height*ut),A.isDataArrayTexture?He=yt.depth:A.isData3DTexture?He=Math.floor(yt.depth*ut):He=1,We=0,Je=0,lt=0}oe!==null?(Be=oe.x,ot=oe.y,At=oe.z):(Be=0,ot=0,At=0);let mt=we.convert($.format),Zt=we.convert($.type),Fe;$.isData3DTexture?(Ye.setTexture3D($,0),Fe=k.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ye.setTexture2DArray($,0),Fe=k.TEXTURE_2D_ARRAY):(Ye.setTexture2D($,0),Fe=k.TEXTURE_2D),be.activeTexture(k.TEXTURE0),be.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),be.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),be.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment);let jt=be.getParameter(k.UNPACK_ROW_LENGTH),ft=be.getParameter(k.UNPACK_IMAGE_HEIGHT),Bi=be.getParameter(k.UNPACK_SKIP_PIXELS),Xt=be.getParameter(k.UNPACK_SKIP_ROWS),Kr=be.getParameter(k.UNPACK_SKIP_IMAGES);be.pixelStorei(k.UNPACK_ROW_LENGTH,yt.width),be.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yt.height),be.pixelStorei(k.UNPACK_SKIP_PIXELS,We),be.pixelStorei(k.UNPACK_SKIP_ROWS,Je),be.pixelStorei(k.UNPACK_SKIP_IMAGES,lt);let mi=A.isDataArrayTexture||A.isData3DTexture,zi=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let ut=Ge.get(A),Ft=Ge.get($),En=Ge.get(ut.__renderTarget),vt=Ge.get(Ft.__renderTarget);be.bindFramebuffer(k.READ_FRAMEBUFFER,En.__webglFramebuffer),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Nt=0;Nt<He;Nt++)mi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,le,lt+Nt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ge.get($).__webglTexture,Ce,At+Nt)),k.blitFramebuffer(We,Je,We+Ve,Je+Le,Be,ot,Be+Ve,ot+Le,k.DEPTH_BUFFER_BIT,k.NEAREST);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(le!==0||A.isRenderTargetTexture||Ge.has(A)){let ut=Ge.get(A),Ft=Ge.get($);be.bindFramebuffer(k.READ_FRAMEBUFFER,j),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,ee);for(let En=0;En<He;En++)mi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ut.__webglTexture,le,lt+En):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,le),zi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.__webglTexture,Ce,At+En):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ft.__webglTexture,Ce),le!==0?k.blitFramebuffer(We,Je,We+Ve,Je+Le,Be,ot,Be+Ve,ot+Le,k.COLOR_BUFFER_BIT,k.NEAREST):zi?k.copyTexSubImage3D(Fe,Ce,Be,ot,At+En,We,Je,Ve,Le):k.copyTexSubImage2D(Fe,Ce,Be,ot,We,Je,Ve,Le);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else zi?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Fe,Ce,Be,ot,At,Ve,Le,He,mt,Zt,yt.data):$.isCompressedArrayTexture?k.compressedTexSubImage3D(Fe,Ce,Be,ot,At,yt.width,yt.height,He,mt,yt.data):k.texSubImage3D(Fe,Ce,Be,ot,At,Ve,Le,He,mt,Zt,yt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ce,Be,ot,Ve,Le,mt,Zt,yt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ce,Be,ot,yt.width,yt.height,mt,yt.data):k.texSubImage2D(k.TEXTURE_2D,Ce,Be,ot,Ve,Le,mt,Zt,yt);be.pixelStorei(k.UNPACK_ROW_LENGTH,jt),be.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ft),be.pixelStorei(k.UNPACK_SKIP_PIXELS,Bi),be.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),be.pixelStorei(k.UNPACK_SKIP_IMAGES,Kr),Ce===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&k.generateMipmap(Fe),be.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&Ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ye.setTextureCube(A,0):A.isData3DTexture?Ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ye.setTexture2DArray(A,0):Ye.setTexture2D(A,0),be.unbindTexture()},this.resetState=function(){ce=0,ie=0,re=null,be.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var It=Math.PI*2;function ss(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function nl(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function Ni(i,e={}){let t=new Zn(i);return e.color&&(t.colorSpace=Lt),e.repeat&&(t.wrapS=t.wrapT=yi,t.repeat.set(e.repeat[0],e.repeat[1])),t.anisotropy=e.aniso||8,t.needsUpdate=!0,t}function Dn(i,e,t,n,s,r,a=1.12,o=!1){i.save();let l=/^(\d+) (.*)$/.exec(r);i.font=l?`${l[1]} ${s}px ${l[2]}`:`${s}px ${r}`,i.textAlign="center",i.textBaseline="middle";let c=[...e].map(u=>i.measureText(u).width*a),h=c.reduce((u,p)=>u+p,0),d=n-(o?-1:1)*h/t/2;[...e].forEach((u,p)=>{let x=c[p]/t;d+=(o?-1:1)*x/2,i.save(),i.rotate(o?d-Math.PI:d),i.translate(0,o?t:-t),i.fillText(u,0,0),i.restore(),d+=(o?-1:1)*x/2}),i.restore()}var Di='"Cinzel","Trajan Pro",Georgia,"Times New Roman",serif',Hi='Archivo,"Helvetica Neue",Arial,sans-serif';function Md(){let i={},e=navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<820?1024:2048,t=(a,o)=>Object.defineProperty(i,a,{configurable:!0,enumerable:!0,get(){let l=o();return Object.defineProperty(i,a,{value:l}),l}}),n=(a,o,l,c,h,d,u)=>{a.save(),a.font=h.replace("SIZE",c+"px"),a.fillStyle=u,a.textBaseline="middle",a.textAlign="left";let p=[...o].map(f=>a.measureText(f).width+d*c),x=-(p.reduce((f,g)=>f+g,0)-d*c)/2;[...o].forEach((f,g)=>{a.fillText(f,x,l),x+=p[g]}),a.restore()};{let[a,o]=ss(512,512),l=nl(11);o.fillStyle="#808080",o.fillRect(0,0,512,512);for(let c=0;c<2600;c++){let h=l()*512,d=l()*512,u=60+l()*380,p=l();o.fillStyle=`rgba(${p>.5?"255,255,255":"0,0,0"},${.05+l()*.12})`,o.fillRect(d,h,u,.6+l()*1.2),d+u>512&&o.fillRect(d-512,h,u,1)}i.brushed=Ni(a,{repeat:[3,7]})}{let[a,o]=ss(256,256),l=nl(5);for(let c=0;c<4;c++){let h=o.createLinearGradient(c*64,0,c*64+64,0);h.addColorStop(0,"#5c5c5c"),h.addColorStop(.45,"#f2f2f2"),h.addColorStop(.55,"#ffffff"),h.addColorStop(1,"#6a6a6a"),o.fillStyle=h,o.fillRect(c*64,0,64,256)}for(let c=0;c<1500;c++)o.fillStyle=`rgba(0,0,0,${l()*.08})`,o.fillRect(l()*256,l()*256,1,8+l()*30);i.stripes=Ni(a,{repeat:[1.6,1.6],color:!0}),i.stripes.rotation=.5,i.stripes2=Ni(a,{repeat:[1.9,1.9],color:!0}),i.stripes2.rotation=-.35}{let[a,o]=ss(256,256);o.fillStyle="#9a9a9a",o.fillRect(0,0,256,256);for(let l=-1;l<9;l++)for(let c=-1;c<9;c++){let h=c*32+(l%2?16:0),d=l*28,u=o.createRadialGradient(h-5,d-5,1,h,d,22);u.addColorStop(0,"#ffffff"),u.addColorStop(.55,"#b8b8b8"),u.addColorStop(.9,"#6e6e6e"),u.addColorStop(1,"#9a9a9a"),o.fillStyle=u,o.beginPath(),o.arc(h,d,21,0,It),o.fill()}i.perlage=Ni(a,{repeat:[3.2,3.6],color:!0})}{let[a,o]=ss(256,256),l=nl(3);o.fillStyle="#808080",o.fillRect(0,0,256,256);for(let c=0;c<5e3;c++){let h=l();o.fillStyle=`rgba(${h>.5?"255,255,255":"0,0,0"},${l()*.22})`,o.beginPath(),o.arc(l()*256,l()*256,.6+l()*2.2,0,It),o.fill()}i.grain=Ni(a,{repeat:[5,5]})}let s=(a,o)=>{let[l,c]=ss(a,a);return c.translate(a/2,a/2),o(c,a/2),Ni(l,{color:!0,aniso:16})};t("bezel",()=>s(e,(a,o)=>{let l=o/1.1,c="#e9cf95";a.fillStyle=c,a.strokeStyle=c;let h=[[400,9],[300,12],[240,15],[200,18],[180,20],[160,22.5],[140,25.7],[130,27.7],[120,30],[110,32.7],[100,36],[90,40],[85,42.35],[80,45],[75,48],[70,51.4],[65,55.4],[60,60]];h.forEach(([d,u])=>{Dn(a,String(d),1.036*l,u/60*It,.058*l,`600 ${Hi}`,1.05)}),Dn(a,"TACHYMETRE",1.036*l,3.6/60*It,.046*l,Hi,1.25);for(let d=7;d<=60;d+=.5){let u=d/60*It,p=h.some(x=>Math.abs(x[1]-d)<.2);!p&&d%1||(a.save(),a.rotate(u),a.fillRect(-(p?.006:.003)*l,-1.082*l,(p?.012:.006)*l,(p?.02:.012)*l),a.restore())}})),t("chapter",()=>s(e,(a,o)=>{a.fillStyle="#f4f1ea";for(let l=0;l<300;l++){let c=l/300*It,h=l%25===0;if(!(l%5===0)&&l%5!==0){a.save(),a.rotate(c),a.globalAlpha=.55,a.fillRect(-.0012*o,-.948*o,.0024*o,.014*o),a.restore();continue}a.save(),a.rotate(c),a.globalAlpha=1,a.fillRect(-(h?.005:.0028)*o,-.948*o,(h?.01:.0056)*o,(h?.05:.034)*o),a.restore()}a.fillStyle="#e9cf95";for(let l=1;l<=12;l++)Dn(a,String(l*5).padStart(2,"0"),.884*o,l/12*It,.026*o,`600 ${Hi}`,1.1)}));let r=(a,o)=>s(512,(l,c)=>{let h=c/.27;l.fillStyle="#f4f1ea";for(let d=0;d<60;d++){let u=d/60*It,p=d%5===0;l.save(),l.rotate(u),l.globalAlpha=p?1:.6,l.fillRect(-(p?.0035:.0016)*h,-.246*h,(p?.007:.0032)*h,(p?.03:.018)*h),l.restore()}l.fillStyle="#e9cf95",a.forEach(([d,u])=>{l.save(),l.rotate(u),l.translate(0,-.193*h),l.rotate(-u),l.font=`600 ${.04*h}px ${Hi}`,l.textAlign="center",l.textBaseline="middle",l.fillText(d,0,0),l.restore()})});return t("subMin",()=>r([["10",It/3],["20",It*2/3],["30",0]])),t("subSec",()=>r([["20",It/3],["40",It*2/3],["60",0]])),t("barrel",()=>s(1024,(a,o)=>{let l=o/.36;a.fillStyle="#e9cf95",Dn(a,"MERIDIAN",.262*l,0,.062*l,`600 ${Di}`,1.22),Dn(a,"CHRONO GROUP",.262*l,Math.PI,.034*l,`500 ${Di}`,1.3,!0),a.beginPath(),a.arc(.262*l,0,.008*l,0,It),a.arc(-.262*l,0,.008*l,0,It),a.fill()})),t("caseback",()=>s(e,(a,o)=>{let l=o/1.06;a.fillStyle="rgba(12,12,14,.82)",Dn(a,"MERIDIAN CHRONO GROUP",.905*l,0,.058*l,`600 ${Di}`,1.25),Dn(a,"FLYING TOURBILLON  \xB7  CHRONOGRAPH  \xB7  CONCEPT 01",.905*l,Math.PI,.04*l,`500 ${Hi}`,1.3,!0)})),t("rotor",()=>s(1024,(a,o)=>{let l=o/.9;a.fillStyle="rgba(40,24,4,.8)",Dn(a,"MERIDIAN  \xB7  CONCEPT 01  \xB7  AUTOMATIC",.81*l,0,.04*l,`600 ${Di}`,1.3)})),t("sun",()=>{let[a,o]=ss(1024,1024),l=nl(7);o.fillStyle="#8c8c8c",o.fillRect(0,0,1024,1024),o.translate(512,512);for(let c=0;c<1440;c++){let h=c/1440*It,d=l();o.fillStyle=d>.5?`rgba(255,255,255,${(d-.5)*.55})`:`rgba(0,0,0,${(.5-d)*.65})`,o.beginPath(),o.moveTo(0,0),o.arc(0,0,740,h,h+It/1440*1.8),o.closePath(),o.fill()}for(let c=0;c<360;c++){let h=c/360*It,d=Math.pow(Math.abs(Math.cos(h-.6)),4),u=Math.pow(Math.abs(Math.sin(h-.6)),4);o.fillStyle=`rgba(255,255,255,${d*.3})`,o.beginPath(),o.moveTo(0,0),o.arc(0,0,740,h,h+It/360*1.3),o.closePath(),o.fill(),o.fillStyle=`rgba(0,0,0,${u*.34})`,o.beginPath(),o.moveTo(0,0),o.arc(0,0,740,h,h+It/360*1.3),o.closePath(),o.fill()}return Ni(a,{color:!0,aniso:16})}),t("dialPrint",()=>s(e,(a,o)=>{let l=o/.94;for(let c=0;c<60;c++){let h=c%5===0;a.save(),a.rotate(c/60*It),a.fillStyle="#f4f1ea",a.globalAlpha=h?1:.7,a.fillRect(-(h?.006:.0028)*l,-.925*l,(h?.012:.0056)*l,(h?.05:.032)*l),a.restore()}n(a,"MERIDIAN",-.3*l,.092*l,`600 SIZE ${Di}`,.16,"#f4f1ea"),n(a,"CHRONO GROUP",-.215*l,.034*l,`500 SIZE ${Di}`,.34,"#e9cf95"),a.fillStyle="#e9cf95",a.fillRect(-.09*l,.295*l,.18*l,.003*l),n(a,"AUTOMATIC",.345*l,.04*l,`600 SIZE ${Hi}`,.3,"#f4f1ea")})),t("date",()=>{let[a,o]=ss(256,176);return o.fillStyle="#f4f1ea",o.fillRect(0,0,256,176),o.fillStyle="#0b0b0d",o.font=`700 128px ${Hi}`,o.textAlign="center",o.textBaseline="middle",o.fillText(String(new Date().getDate()),128,96),Ni(a,{color:!0})}),t("casebackC",()=>s(e,(a,o)=>{let l=o/1.06;a.fillStyle="rgba(12,12,14,.82)",Dn(a,"MERIDIAN CHRONO GROUP",.905*l,0,.058*l,`600 ${Di}`,1.25),Dn(a,"AUTOMATIC  \xB7  SAPPHIRE CRYSTAL  \xB7  CLASSIC 01",.905*l,Math.PI,.04*l,`500 ${Hi}`,1.3,!0)})),t("rotorC",()=>s(1024,(a,o)=>{let l=o/.9;a.fillStyle="rgba(40,24,4,.8)",Dn(a,"MERIDIAN  \xB7  CHRONO GROUP  \xB7  AUTOMATIC",.81*l,0,.04*l,`600 ${Di}`,1.3)})),i}function il(i,e={}){let t=new ci,n=new xt(new fn(40,24,40),new $t({color:new qe(.05,.05,.056),side:Gt}));t.add(n);let s=(o,l,c,h,d)=>{let u=new xt(new tn(o,l),new $t({color:new qe(h[0]*d,h[1]*d,h[2]*d),side:Wt}));return u.position.set(...c),u.lookAt(0,0,0),t.add(u),u};s(15,9,[0,11,5],[1,.98,.95],8.5),s(2.6,16,[-14,2,7],[1,.86,.66],15),s(2.6,16,[14,3,4],[.78,.88,1],13),s(1.1,13,[-9,1,14],[1,.95,.86],12),s(1.1,13,[10,2,13],[.9,.95,1],10),s(20,9,[0,3,19],[1,.97,.93],1.3),s(12,1.2,[0,-3,17],[1,.95,.88],6),s(9,6,[9,7,-13],[1,.82,.6],6),s(9,6,[-10,6,-13],[.75,.85,1],5),s(14,9,[0,1,-19],[.9,.93,1],1.4),s(18,10,[0,-11,3],[.6,.6,.66],1.2),e.noSparkle||(s(1.2,1.2,[5,6,13],[1,1,1],60),s(1,1,[-7,8,9],[1,.95,.85],55),s(.8,.8,[2,9,-10],[1,.9,.75],50),s(.8,.8,[-11,-2,10],[.9,.95,1],40));let r=new zs(i),a=r.fromScene(t,.012);return r.dispose(),t.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}),a.texture}function sl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new bt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(d.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(d.morphAttributes[x]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let x=0;x<p.count;++x)d.push(p.getX(x)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=yd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let f=0;f<a[h].length;++f)p.push(a[h][f][u]);let x=yd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function yd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?nn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new hn(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=h.count;u<p;u++)for(let x=0;x<t;x++){let f=h.getComponent(u,x);o.setComponent(u+d,x,f)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var Ym=new Float64Array(1),gg=new Int32Array(Ym.buffer);var _t=Math.PI*2,Zc=(i,e)=>new _e(i,e);function Qt(i,e={}){let t=e.segs||128,n=!!e.smooth,s=e.a0||0,r=e.a1===void 0?_t:e.a1,a=[],o=[],l=[],c=[],h=i.length-1,d=[];for(let g=0;g<h;g++){let m=i[g+1][0]-i[g][0],T=i[g+1][1]-i[g][1],R=Math.hypot(m,T)||1e-6;d.push([T/R,-m/R,R])}let u=g=>{let m=d[Math.max(0,g-1)],T=d[Math.min(h-1,g)],R=m[0]+T[0],y=m[1]+T[1],C=Math.hypot(R,y)||1;return[R/C,y/C]},p=0,x=0;for(let g=0;g<h;g++){let m=i[g],T=i[g+1],R=n?u(g):d[g],y=n?u(g+1):d[g],C=d[g][2];for(let Q=0;Q<=t;Q++){let _=s+(r-s)*Q/t,E=Math.cos(_),F=Math.sin(_);if(a.push(m[0]*E,m[0]*F,m[1],T[0]*E,T[0]*F,T[1]),o.push(R[0]*E,R[0]*F,R[1],y[0]*E,y[0]*F,y[1]),l.push(Q/t,x,Q/t,x+C),Q<t){let U=p+Q*2;c.push(U,U+2,U+1,U+2,U+3,U+1)}}p+=(t+1)*2,x+=C}let f=new bt;return f.setAttribute("position",new Ke(a,3)),f.setAttribute("normal",new Ke(o,3)),f.setAttribute("uv",new Ke(l,2)),f.setIndex(c),f}function Xc(i,e,t,n,s=0,r=s){return i<=0?[[0,t],[e-s,t],[e,t+s],[e,n-s],[e-s,n],[0,n]]:[[i+r,t],[e-s,t],[e,t+s],[e,n-s],[e-s,n],[i+r,n],[i,n-r],[i,t+r],[i+r,t]]}var Mt=(i,e,t,n,s=0,r={})=>Qt(Xc(i,e,t,n,s,r.chIn===void 0?s:r.chIn),r);function jn(i,e,t,n,s,r={}){let a=r.segs||128,o=!!r.back,l=r.cx||0,c=r.cy||0,h=[],d=[],u=[],p=[],x=t-i,f=n-e,g=Math.hypot(x,f)||1,m=-f/g,T=x/g;o&&(m=-m,T=-T);for(let y=0;y<=a;y++){let C=_t*y/a,Q=Math.cos(C),_=Math.sin(C);for(let[E,F]of[[i,e],[t,n]])h.push(l+E*Q,c+E*_,F),d.push(m*Q,m*_,T),u.push(((o?-1:1)*E*Q/s+1)/2,(E*_/s+1)/2);if(y<a){let E=y*2;o?p.push(E,E+2,E+1,E+2,E+3,E+1):p.push(E,E+1,E+2,E+2,E+1,E+3)}}let R=new bt;return R.setAttribute("position",new Ke(h,3)),R.setAttribute("normal",new Ke(d,3)),R.setAttribute("uv",new Ke(u,2)),R.setIndex(p),R}function Oe(i,e,t={}){let n=Math.min(t.bevel||0,e*.45),s=new Ti(i,{depth:Math.max(e-2*n,1e-4),bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:t.bs||2,curveSegments:t.curve||20});return s.translate(0,0,(t.z||0)+n),s}function et(i,e,t){let n=new kt;return n.absarc(i,e,t,0,_t,!0),n}function Sn(i,e,t,n=[]){let s=new Ht;return s.absarc(i,e,t,0,_t,!1),n.forEach(r=>s.holes.push(r)),s}function rl(i,e,t,n,s=kt,r=0,a=0){let o=new s;return o.absarc(r,a,e,t,n,!1),o.absarc(r,a,i,n,t,!0),o.closePath(),o}function $m(i,e,t,n=0){let s=[];for(let r=0;r<t;r++){let a=n+r/t*_t,o=_t/t;s.push([i,a],[i,a+o*.26],[e,a+o*.4],[e,a+o*.7],[i,a+o*.84])}return s.map(([r,a])=>Zc(r*Math.cos(a),r*Math.sin(a)))}function an(i,e,t,n=[]){let s=new Ht($m(i,e,t));return n.forEach(r=>s.holes.push(r)),s}function Zs(i,e,t,n,s=0){let r=Math.asin(Math.min(.9,n/2/i)),a=Math.asin(Math.min(.9,n/2/e)),o=[];for(let l=0;l<t;l++){let c=s+l/t*_t,h=s+(l+1)/t*_t,d=new kt;d.absarc(0,0,e,c+a,h-a,!1),d.absarc(0,0,i,h-r,c+r,!0),d.closePath(),o.push(d)}return o}function qc(i,e,t,n=5,s=.22,r=.82,a=.12){return an(i,e,t,[...Zs(i*s,i*r,n,i*a),et(0,0,i*.07)])}function sn(i,e,t,n,s,r=[]){let a=Math.atan2(n-e,t-i),o=new Ht;return o.absarc(t,n,s/2,a-Math.PI/2,a+Math.PI/2,!1),o.absarc(i,e,s/2,a+Math.PI/2,a+Math.PI*1.5,!1),o.closePath(),r.forEach(l=>o.holes.push(l)),o}function Pt(i,e=[]){let t=new Ht(i.map(n=>Zc(n[0],n[1])));return e.forEach(n=>t.holes.push(new kt(n.map(s=>Zc(s[0],s[1]))))),t}function Yr(i,e,t,n,s=0,r=260){let a=[];for(let o=0;o<=r;o++){let l=o/r,c=l*t*_t,h=i+(e-i)*l;a.push(new Y(h*Math.cos(c),h*Math.sin(c),s))}return new Cr(new Ns(a),r,n,5,!1)}var Tt=(i,e,t)=>new qe().setRGB(i,e,t),al={steel:{name:"Steel",p:[.82,.83,.86],b:[.7,.71,.74],a:[1,.74,.32],rough:.045},gold:{name:"Yellow gold",p:[1,.73,.29],b:[.95,.68,.27],a:[1,.74,.32],rough:.05},rose:{name:"Rose gold",p:[.98,.6,.46],b:[.93,.56,.43],a:[.98,.6,.46],rough:.05},black:{name:"Black",p:[.035,.035,.04],b:[.03,.03,.034],a:[1,.74,.32],rough:.09}},ol={black:{name:"Black",c:[.012,.012,.014],s:[.035,.035,.04]},blue:{name:"Blue",c:[.008,.03,.115],s:[.018,.065,.26]},green:{name:"Green",c:[.006,.055,.03],s:[.012,.11,.058]},burgundy:{name:"Burgundy",c:[.09,.006,.015],s:[.2,.012,.03]}};function Yc(i,e="concept"){let t=H=>new $i(H),n=H=>new wi(H),s={caseP:t({color:Tt(.84,.85,.88),metalness:1,roughness:.045}),caseB:t({color:Tt(.74,.75,.78),metalness:1,roughness:.44,roughnessMap:i.brushed,bumpMap:i.brushed,bumpScale:.25}),accent:t({color:Tt(1,.74,.32),metalness:1,roughness:.07}),steel:t({color:Tt(.88,.89,.91),metalness:1,roughness:.05}),gold:t({color:Tt(1,.72,.3),metalness:1,roughness:.09}),goldB:t({color:Tt(.98,.69,.28),metalness:1,roughness:.4,roughnessMap:i.brushed}),bridge:t({color:Tt(.42,.43,.46),metalness:1,roughness:.15,map:i.stripes}),bridgeBack:t({color:Tt(.7,.71,.74),metalness:1,roughness:.13,map:i.stripes2}),plate:t({color:Tt(.115,.12,.135),metalness:1,roughness:.2,map:i.perlage}),blue:t({color:Tt(.03,.1,.55),metalness:1,roughness:.1}),ruby:n({color:Tt(.72,.02,.08),metalness:0,roughness:.05,clearcoat:1,emissive:Tt(.3,0,.03)}),dial:n({color:Tt(.012,.012,.014),metalness:.4,roughness:.22,clearcoat:1,clearcoatRoughness:.03}),sun:n({color:Tt(.035,.035,.04),metalness:.82,roughness:.3,map:i.sun,clearcoat:1,clearcoatRoughness:.05}),ceramic:n({color:Tt(.012,.012,.014),metalness:.2,roughness:.06,clearcoat:1,clearcoatRoughness:.015}),lume:t({color:Tt(.92,.93,.86),metalness:0,roughness:.55,emissive:Tt(.1,.12,.09)}),red:t({color:Tt(.72,.04,.03),metalness:.2,roughness:.35}),dark:t({color:Tt(.01,.01,.012),metalness:.5,roughness:.5}),strap:n({color:Tt(.008,.008,.009),metalness:0,roughness:.62,bumpMap:i.grain,bumpScale:1,clearcoat:.12,clearcoatRoughness:.35,specularIntensity:.4,transparent:!0}),stitch:t({color:Tt(.55,.5,.4),metalness:0,roughness:.8,transparent:!0}),glass:n({color:0,metalness:0,roughness:0,transparent:!0,blending:qn,depthWrite:!1,envMapIntensity:.95,emissive:Tt(.004,.006,.01)}),glassEdge:n({color:0,metalness:0,roughness:.15,transparent:!0,blending:qn,depthWrite:!1,envMapIntensity:3,emissive:Tt(.03,.04,.05),side:Wt})},r=[],a=H=>{let J=new $t({map:H,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return r.push(J),J},o=new Dt,l=[],c={},h=0;function d(H,J,ne,fe,S,v,M=1,b=[0,0]){let N=new Dt;o.add(N);let B={id:H,name:J,short:ne,desc:fe,g:N,z1:S,d:v,R:M,anchor:b,off:new Y,lift:0};return l.push(B),c[H]=B,N}function u(H,J,ne,fe=0,S=0,v=0,M=!1){let b=new xt(J,ne);return b.position.set(fe,S,v),H.add(b),M||h++,b}function p(H,J=0,ne=0,fe=0){let S=new Dt;return S.position.set(J,ne,fe),H.add(S),S}let x={},f={};function g(H,J,ne,fe,S,v=s.blue,M=!1,b=0){let N=J.toFixed(3);x[N]=x[N]||Mt(0,J,0,J*.55,J*.18,{segs:20}),f[N]=f[N]||new fn(J*1.7,J*.24,J*.2);let B=p(H,ne,fe,S);return B.rotation.set(M?Math.PI:0,0,b),u(B,x[N],v),u(B,f[N],s.dark,0,0,J*.55,!0),B}let m=Mt(.022,.04,0,.014,.004,{segs:24}),T=new Ei(.024,16,10).scale(1,1,.5);function R(H,J,ne,fe,S=!1,v=1){let M=p(H,J,ne,fe);return M.scale.setScalar(v),S&&(M.rotation.x=Math.PI),u(M,m,s.gold),u(M,T,s.ruby,0,0,.008),M}let y=H=>[Math.sin(H),Math.cos(H)],C={};function Q(H,J,ne,fe){let S=d("case","Case","Case",fe,H,J,1.15);u(S,Qt([[1.125,-.385],[1.125,.045]],{segs:160}),s.caseB),u(S,Qt([[.945,-.46],[1.05,-.46],[1.125,-.385]],{segs:160}),s.caseP,0,0,0,!0),u(S,Qt([[1.125,.045],[1.09,.12],[.945,.12],[.945,-.46]],{segs:160}),s.caseP,0,0,0,!0);let v=[[.8,.09],[1.05,.07],[1.28,-.05],[1.46,-.27],[1.53,-.42],[1.46,-.5],[1.22,-.44],[.8,-.44]],M=new ht().makeBasis(new Y(0,1,0),new Y(0,0,1),new Y(1,0,0));for(let N of[1,-1]){let B=Oe(Pt(v.map(I=>[N*I[0],I[1]])),.26,{bevel:.03,bs:3});B.applyMatrix4(M);for(let I of[1,-1])u(S,B,s.caseP,I*.71-.13,0,0),g(S,.045,I*.842,N*1.36,-.36,s.caseP,!1,.4).rotation.set(0,I*Math.PI/2,.5);u(S,new qi(.03,.03,1.2,16).rotateZ(Math.PI/2),s.steel,0,N*1.36,-.36)}let b=p(S,1.125,0,-.17);b.rotation.y=Math.PI/2,c.case.crown=b,u(b,Mt(0,.07,-.02,.06,.005,{segs:32}),s.caseP),u(b,Oe(an(.15,.168,32),.16,{z:.05,bevel:.014}),s.caseP),u(b,Mt(0,.13,.21,.235,.02,{segs:40}),s.caseP,0,0,0,!0),u(b,Mt(.07,.1,.234,.24,0,{segs:40}),s.accent,0,0,0,!0),c.case.push=[];for(let N of ne?[.56,-.56]:[]){let B=p(S,1.115*Math.cos(N),1.115*Math.sin(N),-.17);B.rotation.set(0,Math.PI/2,N,"ZYX"),B.userData.a=N,c.case.push.push(B),u(B,Mt(0,.088,0,.045,.01,{segs:32}),s.caseP),u(B,Mt(0,.052,.045,.1,0,{segs:24}),s.steel,0,0,0,!0),u(B,Mt(0,.082,.1,.165,.016,{segs:32}),s.caseP)}}function _(H,J){let ne=d("crystal","Sapphire crystal","Crystal","Domed sapphire, the second-hardest transparent material after diamond, so it shrugs off daily scratches.",H,J,1),fe=u(ne,Qt([[.955,.236],[.9,.262],[.75,.288],[.5,.305],[.25,.312],[0,.314]],{segs:96,smooth:!0}),s.glass);fe.renderOrder=10,u(ne,Qt([[.953,.16],[.953,.236]],{segs:96}),s.glassEdge,0,0,0,!0).renderOrder=10}function E(H,J,ne){let fe=d("rotor","Winding rotor","Rotor","A weighted half-disc that swings as your wrist moves and winds the mainspring, so the watch never needs a battery.",H,J,.9),S=p(fe);C.rotor=S;let v=rl(.12,.75,0,Math.PI,Ht);[[.1,Math.PI/3-.05],[Math.PI/3+.05,_t/3-.05],[_t/3+.05,Math.PI-.1]].forEach(([M,b])=>v.holes.push(rl(.22,.64,M,b))),u(S,Oe(v,.022,{z:-.4,bevel:.005}),s.goldB),u(S,Oe(rl(.745,.885,0,Math.PI,Ht),.078,{z:-.428,bevel:.012,curve:48}),s.gold),u(S,jn(.75,-.4285,.88,-.4285,.9,{back:!0,segs:96}),a(ne),0,0,0,!0).renderOrder=2,u(S,Mt(0,.135,-.43,-.375,.01,{segs:40}),s.steel),u(S,Mt(.05,.1,-.434,-.43,0,{segs:32}),s.dark,0,0,0,!0),g(S,.04,0,0,-.432,s.blue,!0)}function F(H,J,ne,fe){let S=d("back","Sapphire case back","Case back",fe,H,J,1.1);u(S,Qt(Xc(.76,1.05,-.56,-.46,.012),{segs:160}),s.caseB),u(S,jn(.77,-.5612,1.04,-.5612,1.06,{back:!0,segs:160}),a(ne),0,0,0,!0).renderOrder=2;for(let v=0;v<8;v++){let M=v/8*_t+.39;g(S,.028,.995*Math.cos(M),.995*Math.sin(M),-.556,s.caseP,!0,M)}u(S,Qt([[0,-.5],[.76,-.5]],{segs:96}),s.glass).renderOrder=10}function U(){let H=d("strap","Strap","Strap","Fitted between the lugs on quick-release spring bars.",0,.1,1.2);c.strap.halves=[];let J=new ht().makeBasis(new Y(0,1,0),new Y(0,0,1),new Y(1,0,0));for(let ne of[1,-1]){let fe=[],S=[];for(let P=0;P<=26;P++){let L=P/26*1.15;fe.push([ne*(1.2+1.75*Math.sin(L)),-1.87+1.75*Math.cos(L)]),S.push([ne*(1.2+1.62*Math.sin(L)),-1.87+1.62*Math.cos(L)])}let M=Oe(Pt([...fe,...S.reverse()]),1.14,{bevel:.025,bs:3});M.applyMatrix4(J);let b=p(H);u(b,M,s.strap,-.57,0,0),c.strap.halves.push([b,ne]);let N=20,B=new mr(new fn(.014,.05,.01),s.stitch,N*2),I=new dn;for(let P=0;P<N;P++)for(let L of[1,-1]){let G=.07+P/N*1.05;I.position.set(L*.5,ne*(1.2+1.752*Math.sin(G)),-1.87+1.752*Math.cos(G)),I.rotation.set(-ne*G,0,0),I.updateMatrix(),B.setMatrixAt(P*2+(L>0?0:1),I.matrix)}b.add(B)}}function X(){Q(0,1,!0,"Carries the movement and seals it. Brushed flanks, polished bevels, screw-down crown and two chronograph pushers.");{let v=d("bezel","Tachymeter bezel","Bezel","A polished ring with a ceramic-style insert. The scale turns the chronograph into a speed gauge.",3.45,.12,1.15);u(v,Qt([[.955,.12],[1.1,.12],[1.118,.14],[1.118,.185],[1.095,.212],[.985,.262],[.955,.262],[.955,.12]],{segs:200}),s.caseP),u(v,jn(.992,.2603,1.088,.2167,1.1,{segs:200}),s.ceramic);let M=u(v,jn(.992,.2618,1.088,.2182,1.1,{segs:200}),a(i.bezel),0,0,0,!0);M.renderOrder=2}{let v=d("dial","Dial ring and counters","Dial","No solid dial. A floating minute ring, applied markers and two counters leave the movement on show.",2.6,.4,1);u(v,Qt([[.865,.035],[.955,.035],[.955,.125],[.865,.07],[.865,.035]],{segs:200}),s.dial),u(v,jn(.868,.0725,.953,.1245,1,{segs:200}),a(i.chapter),0,0,0,!0).renderOrder=2;for(let M=0;M<12;M++){let b=M/12*_t,N=M%6===0?.8:M%3===0?.775:.66,B=M%3===0?.06:.045,I=p(v);I.rotation.z=-b,u(I,Oe(Pt([[-B/2,N],[B/2,N],[B/2,.87],[-B/2,.87]]),.04,{z:.06,bevel:.008}),s.accent),u(I,Oe(Pt([[-B/2+.012,N+.012],[B/2-.012,N+.012],[B/2-.012,.855],[-B/2+.012,.855]]),.004,{z:.1}),s.lume,0,0,0,!0)}for(let M of[1,-1]){let b=p(v,M*.5,0,0);u(b,Mt(.168,.252,.05,.066,.004,{segs:64}),s.dial),u(b,jn(.17,.0668,.25,.0668,.27,{segs:64}),a(M>0?i.subMin:i.subSec),0,0,0,!0).renderOrder=2,u(b,Mt(.252,.267,.046,.074,.005,{segs:64}),s.accent)}}{let v=d("hands","Hands","Hands","Open-worked hour and minute hands with luminous tips, a central chronograph seconds hand and two counter hands.",3,.26,.9),M=(N,B,I,P)=>{let L=p(v,0,0,N);return u(L,Oe(Pt(B,[I]),.014,{bevel:.004}),s.accent),u(L,Oe(Pt(P),.004,{z:.014}),s.lume,0,0,0,!0),L};C.h=M(.128,[[-.035,-.12],[.035,-.12],[.052,.3],[0,.5],[-.052,.3]],[[-.017,.03],[.017,.03],[.028,.275],[-.028,.275]],[[-.03,.3],[.03,.3],[0,.455]]),C.m=M(.146,[[-.028,-.14],[.028,-.14],[.042,.52],[0,.8],[-.042,.52]],[[-.013,.03],[.013,.03],[.023,.495],[-.023,.495]],[[-.024,.52],[.024,.52],[0,.75]]),C.s=p(v,0,0,.165),u(C.s,Oe(Pt([[-.007,-.17],[.007,-.17],[.0045,.62],[-.0045,.62]]),.008,{}),s.accent),u(C.s,Oe(Pt([[-.0045,.62],[.0045,.62],[.003,.87],[-.003,.87]]),.008,{}),s.red,0,0,0,!0),u(C.s,Oe(Sn(0,-.2,.036,[et(0,-.2,.02)]),.008,{}),s.accent,0,0,0,!0),u(v,Mt(0,.042,.12,.182,.008,{segs:32}),s.accent);let b=N=>{let B=p(v,N*.5,0,.078);return u(B,Oe(Pt([[-.012,-.045],[.012,-.045],[.003,.2],[-.003,.2]]),.007,{}),N>0?s.accent:s.red),u(B,Mt(0,.022,0,.014,.004,{segs:20}),s.accent,0,0,0,!0),B};C.min=b(1),C.sec=b(-1)}let H=[0,.47],J=[0,-.47],ne=[-.37,-.16],fe=[.37,-.16],S=[.63,.5];{let v=d("bridges","Bridges and chronograph works","Bridges","Anthracite bridges hold every pivot in a ruby jewel. The blued column wheel is the switch that starts, stops and resets the chronograph.",2.05,.55,.95),M=.002,b=.043,N={z:M,bevel:.009,bs:2};for(let[L,G]of[[0,.86],[-.66,.3],[.4,.16]])u(v,Oe(sn(H[0],H[1],L,G,.07),b,N),s.bridge);u(v,Oe(Sn(H[0],H[1],.105,[et(H[0],H[1],.03)]),b+.004,N),s.bridge);let B=[[-.78,-.16],ne,[0,0],fe,[.78,-.16]];for(let L=0;L<4;L++)u(v,Oe(sn(B[L][0],B[L][1],B[L+1][0],B[L+1][1],.075),b,N),s.bridge);for(let L of[ne,fe,[0,0]])u(v,Oe(Sn(L[0],L[1],.085,[et(L[0],L[1],.028)]),b+.004,N),s.bridge,0,0,0,!0);for(let L of[H,[0,0],ne,fe])R(v,L[0],L[1],M+b-.004);for(let[L,G]of[[0,.86],[-.66,.3],[.4,.16],[-.78,-.16],[.78,-.16]])g(v,.034,L,G,M+b-.012,s.blue,!1,L*3+G);let I=p(v,S[0],S[1],M+.01);C.col=I,u(I,Oe(an(.078,.094,18),.012,{}),s.blue),u(I,Oe(an(.05,.084,7,[et(0,0,.02)]),.05,{z:.012,bevel:.004}),s.blue),g(I,.018,0,0,.055,s.steel);let P={z:M+b+.004,bevel:.006};u(v,Oe(sn(.88,.42,.715,.525,.05),.018,P),s.steel),u(v,Oe(sn(.585,.43,.25,.1,.042),.018,P),s.steel),u(v,Oe(sn(.86,-.4,.5,-.24,.046),.018,P),s.steel),u(v,Oe(sn(.5,-.24,.075,-.035,.036),.018,P),s.steel),u(v,Oe(Sn(0,0,.06,[et(0,0,.03)]),.016,{z:M+b+.006,bevel:.004}),s.steel);for(let[L,G]of[[.88,.42],[.25,.1],[.86,-.4],[.5,-.24]])g(v,.02,L,G,M+b+.016,s.blue,!1,L*5)}{let v=d("train","Gear train and mainspring barrel","Gear train","The coiled mainspring in the barrel stores the energy. Gold wheels step it down and carry it to the tourbillon.",1.3,.75,.95),M=p(v,H[0],H[1],0);C.barrel=M,u(M,Oe(an(.33,.352,72,[et(0,0,.04)]),.028,{z:-.1,bevel:.003}),s.goldB),u(M,Qt([[.04,-.072],[.315,-.072],[.315,-.012]],{segs:96}),s.goldB,0,0,0,!0),u(M,Qt([[.04,-.066],[.31,-.066]].reverse(),{segs:64}),s.dark,0,0,0,!0),u(M,Yr(.05,.19,5.5,.0075,-.036),s.blue),u(M,Oe(Sn(0,0,.315,[...Zs(.07,.2,6,.03),et(0,0,.035)]),.012,{z:-.012,bevel:.003}),s.dial),u(M,jn(.205,6e-4,.312,6e-4,.36,{segs:96}),a(i.barrel),0,0,0,!0).renderOrder=2;let b=(N,B,I,P,L,G,K)=>{let he=p(v,B[0],B[1],G);return u(he,Oe(qc(I,I*1.065,P,L),.02,{bevel:.003}),K),u(he,Oe(an(I*.13,I*.2,10),.05,{z:-.015}),s.steel,0,0,0,!0),C[N]=he,he};b("w1",[0,0],.3,84,5,-.075,s.gold),b("w2",ne,.2,64,4,-.048,s.goldB),b("w3",fe,.2,64,5,-.048,s.goldB),b("w4",[-.6,.22],.115,40,4,-.03,s.gold),b("w5",[.6,.2],.1,36,4,-.03,s.gold),b("w6",[.2,-.3],.09,30,3,-.02,s.gold),b("w7",[-.21,-.3],.075,26,3,-.02,s.goldB)}{let v=d("tourb","Flying tourbillon","Tourbillon","The beating heart. The balance and escapement ride in a cage that keeps turning, so gravity never pulls on them from one side for long.",1.62,.65,.4,J),M=p(v,J[0],J[1],0);u(M,Oe(an(.262,.276,90,[...Zs(.2,.245,3,.05),et(0,0,.03)]),.012,{z:-.098}),s.steel);let b=p(M);C.cage=b,u(b,Oe(Sn(0,0,.285,[...Zs(.05,.255,3,.034)]),.014,{z:-.07,bevel:.004}),s.steel);for(let P=0;P<3;P++){let L=P/3*_t+.5;u(b,Mt(0,.015,-.07,.05,0,{segs:12}),s.steel,.268*Math.cos(L),.268*Math.sin(L),0),u(b,Oe(sn(0,0,.268*Math.cos(L),.268*Math.sin(L),.03),.013,{z:.048,bevel:.005}),s.steel)}u(b,Mt(0,.045,.044,.066,.006,{segs:24}),s.steel),R(b,0,0,.062,!1,.8),u(b,Oe(Pt([[.268*Math.cos(.5)-0,.268*Math.sin(.5)],[.3,.19],[.33,.135]]),.008,{z:.05}),s.blue);let N=p(b);C.bal=N,u(N,Mt(.17,.202,-.014,.012,.005,{segs:72}),s.gold);for(let P of[0,Math.PI/2])u(N,Oe(sn(-.172*Math.cos(P),-.172*Math.sin(P),.172*Math.cos(P),.172*Math.sin(P),.022),.012,{z:-.007,bevel:.003}),s.gold,0,0,0,P>0);let B=new Ei(.014,10,8);for(let P=0;P<4;P++){let L=P/4*_t+.785;u(N,B,s.gold,.205*Math.cos(L),.205*Math.sin(L),0)}u(N,Yr(.022,.125,8.5,.0027,.024),s.blue);let I=p(b,.19*Math.cos(3.6),.19*Math.sin(3.6),-.04);C.esc=I,u(I,Oe(an(.04,.06,15,[et(0,0,.012)]),.008,{}),s.gold),u(b,Oe(sn(.105*Math.cos(3.6),.105*Math.sin(3.6),.03*Math.cos(3.6),.03*Math.sin(3.6),.014),.007,{z:-.036}),s.steel),u(b,new fn(.012,.02,.012),s.ruby,.125*Math.cos(3.45),.125*Math.sin(3.45),-.03),u(b,new fn(.012,.02,.012),s.ruby,.125*Math.cos(3.75),.125*Math.sin(3.75),-.03)}{let v=d("plate","Mainplate","Mainplate","The foundation everything is built on, cut open so light passes through and finished with circular graining.",.7,.9,.98),M=[et(J[0],J[1],.335),et(H[0],H[1],.27),et(-.52,0,.2),et(.52,0,.2),et(-.42,-.63,.085),et(.42,-.63,.085),et(-.58,.5,.07),et(.58,.5,.07),et(0,0,.09)];u(v,Oe(Sn(0,0,.9,M),.06,{z:-.17,bevel:.009,curve:40}),s.plate),u(v,Mt(.9,.938,-.17,-.105,.006,{segs:160}),s.gold);for(let b=0;b<6;b++){let N=b/6*_t+.26;g(v,.03,.8*Math.cos(N),.8*Math.sin(N),-.112,s.blue,!1,N)}for(let[b,N]of[[-.6,.22],[.6,.2],[.2,-.3],[-.21,-.3]])R(v,b,N,-.114,!1,.8)}{let v=d("backb","Back bridges","Back bridges","Seen through the case back: Geneva-striped bridges, gold chatons and blued screws, with a polished steel bridge carrying the tourbillon.",-.8,.45,.95),M=new Ht;M.absarc(0,0,.88,-.35,Math.PI+.35,!1),M.lineTo(-.36,-.13),M.lineTo(.36,-.13),M.closePath(),[et(-.5,.28,.13),et(.5,.28,.13),et(H[0],H[1],.16),et(-.2,-.02,.05),et(.2,-.02,.05)].forEach(b=>M.holes.push(b)),u(v,Oe(M,.055,{z:-.3,bevel:.01,curve:48}),s.bridgeBack);for(let b of[ne,fe,[-.6,.22],[.6,.2],[0,.18]])R(v,b[0],b[1],-.298,!0,1.1);for(let b=0;b<7;b++){let N=-.2+b/6*(Math.PI+.4);g(v,.034,.78*Math.cos(N),.78*Math.sin(N),-.29,s.blue,!0,N*2)}u(v,Oe(sn(-.47,J[1],.47,J[1],.085,[et(0,J[1],.022)]),.045,{z:-.3,bevel:.012}),s.steel),R(v,0,J[1],-.298,!0,1.1),g(v,.03,-.47,J[1],-.292,s.blue,!0,.5),g(v,.03,.47,J[1],-.292,s.blue,!0,1.4),u(v,Mt(.06,.13,-.335,-.3,.006,{segs:40}),s.steel)}_(3.9,0),E(-1.4,.2,i.rotor),F(-1.95,0,i.caseback,"Eight screws and a second sapphire window, so the rotor and bridges can be seen from behind."),U()}function te(){Q(1.5,1,!1,"Brushed flanks, mirror-polished bevels and a screw-down crown. It carries the movement and keeps water and dust out.");{let M=d("bezel","Polished bezel","Bezel","A mirror-polished ring that locks the crystal in place and frames the dial.",3.55,.12,1.15);u(M,Qt([[.955,.12],[1.1,.12],[1.118,.14],[1.118,.178]],{segs:200}),s.caseP),u(M,Qt([[1.118,.178],[1.108,.208],[1.08,.236],[1.04,.254],[.99,.262]],{segs:200,smooth:!0}),s.caseP,0,0,0,!0),u(M,Qt([[.99,.262],[.955,.262],[.955,.12]],{segs:200}),s.caseP,0,0,0,!0),u(M,Mt(1.085,1.122,.146,.172,.004,{segs:200}),s.accent)}{let M=d("dial","Sunburst dial","Dial","Brushed outward from the centre so it catches light like a sunburst, with applied markers and a date at three.",2.45,.4,1);u(M,Mt(0,.945,.03,.058,.004,{segs:128}),s.dial),u(M,jn(1e-4,.0584,.94,.0584,.94,{segs:128}),s.sun,0,0,0,!0),u(M,jn(1e-4,.0592,.94,.0592,.94,{segs:128}),a(i.dialPrint),0,0,0,!0).renderOrder=2;for(let I=0;I<12;I++){if(I===3)continue;let P=p(M);P.rotation.z=-I/12*_t;for(let L of I===0?[-.036,.036]:[0]){let G=I%3===0?.058:.046;u(P,Oe(Pt([[L-G/2,.63],[L+G/2,.63],[L+G/2,.86],[L-G/2,.86]]),.042,{z:.058,bevel:.013,bs:1}),s.accent),u(P,Oe(Pt([[L-.007,.66],[L+.007,.66],[L+.007,.83],[L-.007,.83]]),.003,{z:.1}),s.lume,0,0,0,!0)}}u(M,Oe(Pt([[.585,-.085],[.815,-.085],[.815,.085],[.585,.085]],[[[.605,-.065],[.795,-.065],[.795,.065],[.605,.065]]]),.022,{z:.058,bevel:.006}),s.accent),u(M,new tn(.19,.13),new $i({map:i.date,roughness:.55,metalness:0}),.7,0,.0605,!0);let b=.0042,N=[[183.5,41.5],[179,25],[188.5,32.5],[194,20],[200,30.5],[206,20],[211.5,32.5],[221,25],[216.5,41.5]].map(([I,P])=>[(I-200)*b,(31-P)*b]),B=p(M,0,.5,.058);u(B,Oe(Pt(N),.02,{bevel:.005}),s.accent),u(B,Oe(Pt([[-17*b,-13*b],[17*b,-13*b],[17*b,-18*b],[-17*b,-18*b]]),.02,{bevel:.004}),s.accent,0,0,0,!0),u(B,new Ei(2.4*b,12,8),s.accent,0,13.5*b,.012,!0)}{let M=d("hands","Hands","Hands","Faceted dauphine hands for the hours and minutes, and a blued seconds hand that sweeps round without ticking.",3,.26,.9),b=(N,B,I,P)=>{let L=p(M,0,0,N);return u(L,Oe(Pt([[0,-P],[I,0],[0,B],[-I,0]]),.018,{bevel:.0085,bs:1}),s.accent),u(L,Oe(Pt([[-.011,.1],[.011,.1],[0,B*.78]]),.003,{z:.018}),s.lume,0,0,0,!0),L};C.h=b(.122,.5,.052,.13),C.m=b(.143,.82,.042,.16),C.sec=p(M,0,0,.165),u(C.sec,Oe(Pt([[-.0065,-.26],[.0065,-.26],[.003,.87],[-.003,.87]]),.008,{}),s.blue),u(C.sec,Oe(Sn(0,-.2,.04,[et(0,-.2,.022)]),.008,{}),s.blue,0,0,0,!0),u(M,Mt(0,.045,.115,.182,.01,{segs:32}),s.accent)}let H=[-.38,.3],J=[0,0],ne=[.34,.14],fe=[.4,-.26],S=[.12,-.5],v=[-.34,-.38];{let M=d("plate","Mainplate","Mainplate","The base of the movement. Every wheel and bridge is located on it by steel pins and ruby jewels.",0,.9,.98);u(M,Oe(Sn(0,0,.9,[et(v[0],v[1],.2),et(.62,.5,.07),et(-.62,-.02,.06),et(.1,.66,.06)]),.06,{z:-.14,bevel:.009,curve:40}),s.plate),u(M,Mt(.9,.938,-.14,-.075,.006,{segs:160}),s.gold),u(M,Mt(.7,.81,-.082,-.07,.003,{segs:120}),s.goldB);for(let b=0;b<5;b++){let N=b/5*_t+.5;g(M,.03,.6*Math.cos(N),.6*Math.sin(N),-.082,s.blue,!1,N)}for(let b of[J,ne,fe,H])R(M,b[0],b[1],-.084,!1,.9)}{let M=d("train","Gear train and balance","Gear train","The mainspring barrel drives four wheels down to the escapement, where the balance wheel swings back and forth to keep the time.",-.6,.75,.95),b=p(M,H[0],H[1],0);C.barrel=b,u(b,Oe(an(.3,.32,70,[et(0,0,.04)]),.03,{z:-.215,bevel:.003}),s.goldB),u(b,Mt(.04,.285,-.235,-.185,.006,{segs:80}),s.goldB),u(b,Oe(Sn(0,0,.285,[...Zs(.06,.19,5,.03),et(0,0,.035)]),.012,{z:-.248,bevel:.003}),s.gold),u(b,Yr(.05,.18,5,.007,-.225),s.blue);let N=(L,G,K,he,pe,q,W)=>{let ye=p(M,G[0],G[1],q);u(ye,Oe(qc(K,K*1.065,he,pe),.02,{bevel:.003}),W),u(ye,Oe(an(K*.14,K*.22,10),.05,{z:-.02}),s.steel,0,0,0,!0),C[L]=ye};N("w1",J,.24,72,5,-.215,s.gold),N("w2",ne,.19,60,5,-.19,s.goldB),N("w3",fe,.15,50,4,-.215,s.gold);let B=p(M,S[0],S[1],-.2);C.esc=B,u(B,Oe(an(.055,.085,15,[et(0,0,.015)]),.01,{}),s.steel),u(M,Oe(sn(S[0]-.09,S[1]+.03,v[0]+.2,v[1]-.03,.02),.008,{z:-.2}),s.steel);let I=p(M,v[0],v[1],-.2);C.bal=I,u(I,Mt(.215,.25,-.016,.014,.005,{segs:80}),s.gold);for(let L of[0,Math.PI/2])u(I,Oe(sn(-.218*Math.cos(L),-.218*Math.sin(L),.218*Math.cos(L),.218*Math.sin(L),.024),.012,{z:-.007,bevel:.003}),s.gold,0,0,0,L>0);let P=new Ei(.015,10,8);for(let L=0;L<8;L++){let G=L/8*_t+.39;u(I,P,s.gold,.254*Math.cos(G),.254*Math.sin(G),0)}u(M,Yr(.025,.15,7,.0026,-.232).translate(v[0],v[1],0),s.blue)}{let M=d("bridges","Bridges","Bridges","Rhodium-finished bridges, striped by hand, hold each wheel in a ruby jewel. Blued screws fasten them down.",-1.2,.5,.95),b=new Ht;b.absarc(0,0,.88,-.82,Math.PI+.3,!1),b.lineTo(-.16,-.02),b.lineTo(.06,-.2),b.closePath(),[et(.1,.62,.075),et(.62,.2,.06),et(-.66,-.02,.05),et(.5,.5,.045)].forEach(N=>b.holes.push(N)),u(M,Oe(b,.055,{z:-.3,bevel:.011,curve:48}),s.bridgeBack),u(M,Oe(an(.2,.214,60,[et(0,0,.03)]),.016,{z:-.322,bevel:.003}),s.steel,H[0],H[1],0),g(M,.045,H[0],H[1],-.324,s.blue,!0,.6),u(M,Oe(an(.11,.122,34,[et(0,0,.025)]),.016,{z:-.322,bevel:.003}),s.steel,-.02,.7,0),g(M,.03,-.02,.7,-.324,s.blue,!0,1.2);for(let N of[J,ne,fe])R(M,N[0],N[1],-.298,!0,1.15);for(let N of[-.6,.1,.85,1.6,2.35,3.2])g(M,.034,.79*Math.cos(N),.79*Math.sin(N),-.29,s.blue,!0,N*2);u(M,Oe(sn(-.78,-.46,v[0],v[1],.13,[et(v[0],v[1],.024)]),.05,{z:-.3,bevel:.012}),s.bridgeBack),u(M,Oe(Sn(v[0],v[1],.1,[et(v[0],v[1],.024)]),.054,{z:-.302,bevel:.012}),s.bridgeBack,0,0,0,!0),R(M,v[0],v[1],-.3,!0,1.2),g(M,.034,-.74,-.45,-.292,s.blue,!0,.4),u(M,Oe(Pt([[v[0]-.012,v[1]],[v[0]+.012,v[1]],[v[0]+.2,v[1]-.16],[v[0]+.18,v[1]-.18]]),.008,{z:-.312}),s.blue),u(M,Oe(sn(0,-.66,.34,-.5,.1,[et(S[0],S[1]-.02,.02)]),.045,{z:-.3,bevel:.01}),s.bridgeBack),R(M,S[0],S[1]-.02,-.298,!0,.9),g(M,.028,.31,-.51,-.292,s.blue,!0,2)}_(4.1,0),E(-1.9,.2,i.rotorC),F(-2.5,0,i.casebackC,"Eight screws and a sapphire window, so the rotor and the striped bridges can be seen from behind."),U()}(e==="classic"?te:X)(),(function(){let J=new Set(l.map(ne=>ne.g));Object.values(C).forEach(ne=>J.add(ne)),c.case.crown&&J.add(c.case.crown),(c.case.push||[]).forEach(ne=>J.add(ne)),(c.strap.halves||[]).forEach(ne=>J.add(ne[0])),o.updateMatrixWorld(!0);for(let ne of J){let fe=new ht().copy(ne.matrixWorld).invert(),S=new Map,v=b=>{for(let N of b.children)if(!(J.has(N)||N.isInstancedMesh)){if(N.isMesh){let B=N.material.uuid+"|"+N.renderOrder;S.has(B)||S.set(B,[]),S.get(B).push(N)}v(N)}};v(ne);for(let b of S.values()){if(b.length<2)continue;let N=b.map(P=>{let L=P.geometry.index?P.geometry.toNonIndexed():P.geometry.clone();for(let G of Object.keys(L.attributes))G!=="position"&&G!=="normal"&&G!=="uv"&&L.deleteAttribute(G);return L.applyMatrix4(new ht().multiplyMatrices(fe,P.matrixWorld)),L}),B=sl(N,!1);if(!B)continue;let I=new xt(B,b[0].material);I.renderOrder=b[0].renderOrder,ne.add(I);for(let P of b)P.parent.remove(P);N.forEach(P=>P.dispose())}let M=b=>{for(let N of[...b.children])J.has(N)||(M(N),!N.isMesh&&!N.isInstancedMesh&&N.children.length===0&&b.remove(N))};M(ne)}})();let V=H=>(H=Math.max(0,Math.min(1,H)),H*H*(3-2*H)),j=0;function ee(H){let ne=1e9,fe=-1e9;for(let M of l){let b=V(H*1.7-M.d*.7);M.k=b,M.g.position.set(0,M.lift*.42,M.z1*b),M.id!=="strap"&&(ne=Math.min(ne,M.z1*b),fe=Math.max(fe,M.z1*b))}let S=V(H*1.6-.5);c.case.crown.position.x=1.125+.32*S;for(let M of c.case.push){let b=M.userData.a,N=1.115+.28*S;M.position.set(N*Math.cos(b),N*Math.sin(b),-.17)}let v=1-V(H*2.4);s.strap.opacity=s.stitch.opacity=v,c.strap.g.visible=v>.01;for(let[M,b]of c.strap.halves)M.position.set(0,b*.5*(1-v),-.2*(1-v));return j=(ne+fe)/2,o.position.z=-j,fe-ne}let ce=performance.now();function ie(H,J,ne=0){let fe=(H-ce)/1e3,S=J||new Date,v=S.getSeconds()+S.getMilliseconds()/1e3,M=S.getMinutes()+v/60,b=S.getHours()%12+M/60,N=(B,I)=>{C[B]&&(C[B].rotation.z=I)};N("h",-b/12*_t),N("m",-M/60*_t),N("sec",-v/60*_t),N("s",-(fe%60/60)*_t),N("min",-(fe/60%30)/30*_t),N("cage",-fe*_t/24),N("bal",Math.sin(fe*_t*2.5)*1.7),N("esc",fe*2.6),N("barrel",fe*.02),N("w1",-fe*.05),N("w2",fe*.16),N("w3",fe*.16),N("w4",-fe*.4),N("w5",-fe*.45),N("w6",-fe*.6),N("w7",fe*.7),C.rotor.rotation.z=ne}function re(H,J,ne){H.color.lerp(Tt(J[0],J[1],J[2]),ne)}let z={c:al.steel,d:ol.black};function Z(H){al[H]&&(z.c=al[H])}function de(H){ol[H]&&(z.d=ol[H])}function ve(H=1){re(s.caseP,z.c.p,H),re(s.caseB,z.c.b,H),re(s.accent,z.c.a,H),s.caseP.roughness+=(z.c.rough-s.caseP.roughness)*H,re(s.dial,z.d.c,H),re(s.ceramic,z.d.c,H),re(s.sun,z.d.s,H)}function se(H){let J=1-H;r.forEach(ne=>ne.color.setScalar(.05+.95*H)),s.lume.emissive.setRGB(.1-J*.04,.12+J*.72,.09+J*.42),s.lume.emissiveIntensity=1+J*.7,s.ruby.emissiveIntensity=H,s.stitch.emissive.setRGB(0,0,0)}return ee(0),ie(ce),{root:o,parts:l,byId:c,M:s,model:e,count:()=>h,setExplode:ee,tick:ie,setCase:Z,setDial:de,blend:ve,light:se,zc:()=>j}}var $r=Lt,ll=class i extends Ji{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,n,s){let r=this,a=new Ir(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this;function n(S,v){if(S.nodeType!==1||(v=f(S,v),v.display==="none"))return;S.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let M=C(S),b=!1,N=null;switch(S.nodeName){case"path":S.hasAttribute("d")&&(N=s(S));break;case"rect":N=l(S);break;case"polygon":N=c(S);break;case"polyline":N=h(S);break;case"circle":N=d(S);break;case"ellipse":N=u(S);break;case"line":N=p(S);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":b=!0;break;case"use":let P=(S.getAttributeNS("http://www.w3.org/1999/xlink","href")||S.getAttribute("href")||"").substring(1),L=S.viewportElement.getElementById(P);L?n(L,v):console.warn("SVGLoader: 'use node' references non-existent node id: "+P);break;default:}if(N){vd.test(v.fill)&&(v.fill=v.color),vd.test(v.stroke)&&(v.stroke=v.color),v.fill!==void 0&&v.fill!=="none"&&!v.fill.startsWith("url")&&N.color.setStyle(v.fill,$r),E(N,J),ee.push(N);let I=Object.assign({},v);I.strokeWidth=v.strokeWidth*V(J),N.userData={node:S,style:I,transform:J.clone(),gradients:ie}}let B=S.childNodes;for(let I=0;I<B.length;I++){let P=B[I];b||P.nodeName!=="symbol"&&n(P,v)}M&&(re.pop(),re.length>0?J.copy(re[re.length-1]):J.identity())}function s(S){let v=new Ln,M=new _e,b=new _e,N=new _e,B=!1,I=S.getAttribute("d");if(I===""||I==="none")return null;let P=I.match(/[a-df-z][^a-df-z]*/ig);for(let L=0,G=P.length;L<G;L++){let K=P[L],he=K.charAt(0),pe=K.slice(1).trim();B===!0&&(he!=="M"&&he!=="m"&&he!=="Z"&&he!=="z"&&v.moveTo(N.x,N.y),B=!1);let q;switch(he){case"M":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=2)M.x=q[W+0],M.y=q[W+1],b.x=M.x,b.y=M.y,W===0?v.moveTo(M.x,M.y):v.lineTo(M.x,M.y),W===0&&N.copy(M);break;case"H":q=m(pe);for(let W=0,ye=q.length;W<ye;W++)M.x=q[W],b.x=M.x,b.y=M.y,v.lineTo(M.x,M.y);break;case"V":q=m(pe);for(let W=0,ye=q.length;W<ye;W++)M.y=q[W],b.x=M.x,b.y=M.y,v.lineTo(M.x,M.y);break;case"L":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=2)M.x=q[W+0],M.y=q[W+1],b.x=M.x,b.y=M.y,v.lineTo(M.x,M.y);break;case"C":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=6)v.bezierCurveTo(q[W+0],q[W+1],q[W+2],q[W+3],q[W+4],q[W+5]),b.x=q[W+2],b.y=q[W+3],M.x=q[W+4],M.y=q[W+5];break;case"S":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=4)v.bezierCurveTo(g(M.x,b.x),g(M.y,b.y),q[W+0],q[W+1],q[W+2],q[W+3]),b.x=q[W+0],b.y=q[W+1],M.x=q[W+2],M.y=q[W+3];break;case"Q":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=4)v.quadraticCurveTo(q[W+0],q[W+1],q[W+2],q[W+3]),b.x=q[W+0],b.y=q[W+1],M.x=q[W+2],M.y=q[W+3];break;case"T":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=2){let k=g(M.x,b.x),tt=g(M.y,b.y);v.quadraticCurveTo(k,tt,q[W+0],q[W+1]),b.x=k,b.y=tt,M.x=q[W+0],M.y=q[W+1]}break;case"A":q=m(pe,[3,4],7);for(let W=0,ye=q.length;W<ye;W+=7){if(q[W+5]==M.x&&q[W+6]==M.y)continue;let k=M.clone();M.x=q[W+5],M.y=q[W+6],b.x=M.x,b.y=M.y,a(v,q[W],q[W+1],q[W+2],q[W+3],q[W+4],k,M)}break;case"m":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=2)M.x+=q[W+0],M.y+=q[W+1],b.x=M.x,b.y=M.y,W===0?v.moveTo(M.x,M.y):v.lineTo(M.x,M.y),W===0&&N.copy(M);break;case"h":q=m(pe);for(let W=0,ye=q.length;W<ye;W++)M.x+=q[W],b.x=M.x,b.y=M.y,v.lineTo(M.x,M.y);break;case"v":q=m(pe);for(let W=0,ye=q.length;W<ye;W++)M.y+=q[W],b.x=M.x,b.y=M.y,v.lineTo(M.x,M.y);break;case"l":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=2)M.x+=q[W+0],M.y+=q[W+1],b.x=M.x,b.y=M.y,v.lineTo(M.x,M.y);break;case"c":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=6)v.bezierCurveTo(M.x+q[W+0],M.y+q[W+1],M.x+q[W+2],M.y+q[W+3],M.x+q[W+4],M.y+q[W+5]),b.x=M.x+q[W+2],b.y=M.y+q[W+3],M.x+=q[W+4],M.y+=q[W+5];break;case"s":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=4)v.bezierCurveTo(g(M.x,b.x),g(M.y,b.y),M.x+q[W+0],M.y+q[W+1],M.x+q[W+2],M.y+q[W+3]),b.x=M.x+q[W+0],b.y=M.y+q[W+1],M.x+=q[W+2],M.y+=q[W+3];break;case"q":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=4)v.quadraticCurveTo(M.x+q[W+0],M.y+q[W+1],M.x+q[W+2],M.y+q[W+3]),b.x=M.x+q[W+0],b.y=M.y+q[W+1],M.x+=q[W+2],M.y+=q[W+3];break;case"t":q=m(pe);for(let W=0,ye=q.length;W<ye;W+=2){let k=g(M.x,b.x),tt=g(M.y,b.y);v.quadraticCurveTo(k,tt,M.x+q[W+0],M.y+q[W+1]),b.x=k,b.y=tt,M.x=M.x+q[W+0],M.y=M.y+q[W+1]}break;case"a":q=m(pe,[3,4],7);for(let W=0,ye=q.length;W<ye;W+=7){if(q[W+5]==0&&q[W+6]==0)continue;let k=M.clone();M.x+=q[W+5],M.y+=q[W+6],b.x=M.x,b.y=M.y,a(v,q[W],q[W+1],q[W+2],q[W+3],q[W+4],k,M)}break;case"Z":case"z":v.currentPath.autoClose=!0,v.currentPath.curves.length>0&&(M.copy(N),v.currentPath.currentPoint.copy(M),B=!0);break;default:console.warn(K)}}return v}function r(S){if(!(!S.sheet||!S.sheet.cssRules||!S.sheet.cssRules.length))for(let v=0;v<S.sheet.cssRules.length;v++){let M=S.sheet.cssRules[v];if(M.type!==1)continue;let b=M.selectorText.split(/,/gm).filter(Boolean).map(B=>B.trim()),N={};for(let B=0;B<M.style.length;B++){let I=M.style[B];N[I]=M.style.getPropertyValue(I)}for(let B=0;B<b.length;B++)ce.set(b[B],Object.assign(ce.get(b[B])||{},N))}}function a(S,v,M,b,N,B,I,P){if(v==0||M==0){S.lineTo(P.x,P.y);return}b=b*Math.PI/180,v=Math.abs(v),M=Math.abs(M);let L=(I.x-P.x)/2,G=(I.y-P.y)/2,K=Math.cos(b)*L+Math.sin(b)*G,he=-Math.sin(b)*L+Math.cos(b)*G,pe=v*v,q=M*M,W=K*K,ye=he*he,k=W/pe+ye/q;if(k>1){let ae=Math.sqrt(k);v=ae*v,M=ae*M,pe=v*v,q=M*M}let tt=pe*ye+q*W,je=(pe*q-tt)/tt,at=Math.sqrt(Math.max(0,je));N===B&&(at=-at);let be=at*v*he/M,dt=-at*M*K/v,Ge=Math.cos(b)*be-Math.sin(b)*dt+(I.x+P.x)/2,Ye=Math.sin(b)*be+Math.cos(b)*dt+(I.y+P.y)/2,D=o(1,0,(K-be)/v,(he-dt)/M),w=o((K-be)/v,(he-dt)/M,(-K-be)/v,(-he-dt)/M)%(Math.PI*2);S.currentPath.absellipse(Ge,Ye,v,M,D,D+w,B===0,b)}function o(S,v,M,b){let N=S*M+v*b,B=Math.sqrt(S*S+v*v)*Math.sqrt(M*M+b*b),I=Math.acos(Math.max(-1,Math.min(1,N/B)));return S*b-v*M<0&&(I=-I),I}function l(S){let v=y(S.getAttribute("x")||0),M=y(S.getAttribute("y")||0),b=y(S.getAttribute("width")),N=y(S.getAttribute("height")),B=Math.min(y(S.getAttribute("rx")||S.getAttribute("ry")||0),b/2),I=Math.min(y(S.getAttribute("ry")||S.getAttribute("rx")||0),N/2);if(b<=0||N<=0)return null;let P=1-.551915024494,L=new Ln;return L.moveTo(v+B,M),L.lineTo(v+b-B,M),(B!==0||I!==0)&&L.bezierCurveTo(v+b-B*P,M,v+b,M+I*P,v+b,M+I),L.lineTo(v+b,M+N-I),(B!==0||I!==0)&&L.bezierCurveTo(v+b,M+N-I*P,v+b-B*P,M+N,v+b-B,M+N),L.lineTo(v+B,M+N),(B!==0||I!==0)&&L.bezierCurveTo(v+B*P,M+N,v,M+N-I*P,v,M+N-I),L.lineTo(v,M+I),(B!==0||I!==0)&&L.bezierCurveTo(v,M+I*P,v+B*P,M,v+B,M),L}function c(S){function v(B,I,P){let L=y(I),G=y(P);N===0?b.moveTo(L,G):b.lineTo(L,G),N++}let M=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,b=new Ln,N=0;return S.getAttribute("points").replace(M,v),b.currentPath.autoClose=!0,b}function h(S){function v(B,I,P){let L=y(I),G=y(P);N===0?b.moveTo(L,G):b.lineTo(L,G),N++}let M=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,b=new Ln,N=0;return S.getAttribute("points").replace(M,v),b.currentPath.autoClose=!1,b}function d(S){let v=y(S.getAttribute("cx")||0),M=y(S.getAttribute("cy")||0),b=y(S.getAttribute("r")||0);if(b===0)return null;let N=new kt;N.absarc(v,M,b,0,Math.PI*2);let B=new Ln;return B.subPaths.push(N),B}function u(S){let v=y(S.getAttribute("cx")||0),M=y(S.getAttribute("cy")||0),b=y(S.getAttribute("rx")||0),N=y(S.getAttribute("ry")||0);if(b===0||N===0)return null;let B=new kt;B.absellipse(v,M,b,N,0,Math.PI*2);let I=new Ln;return I.subPaths.push(B),I}function p(S){let v=y(S.getAttribute("x1")||0),M=y(S.getAttribute("y1")||0),b=y(S.getAttribute("x2")||0),N=y(S.getAttribute("y2")||0),B=new Ln;return B.moveTo(v,M),B.lineTo(b,N),B.currentPath.autoClose=!1,B}function x(S){let v="http://www.w3.org/1999/xlink",M=S.querySelectorAll("linearGradient, radialGradient"),b=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],N=new Map;for(let I of M){let P=I.getAttribute("id");if(!P)continue;let L={type:I.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},G=I.getAttributeNS(v,"href")||I.getAttribute("href")||"";G.startsWith("#")&&(L.href=G.substring(1));for(let he of b)I.hasAttribute(he)&&(L.attrs[he]=I.getAttribute(he));let K=I.querySelectorAll("stop");if(K.length>0){L.stops=[];for(let he of K){let pe=he.getAttribute("stop-color");!pe&&he.style&&(pe=he.style["stop-color"]),pe||(pe="#000");let q=he.getAttribute("stop-opacity");(q===null||q==="")&&he.style&&(q=he.style["stop-opacity"]),q=q===null||q===""||q===void 0?1:Math.max(0,Math.min(1,parseFloat(q)));let W=he.getAttribute("offset")||"0",ye=Math.max(0,Math.min(1,parseFloat(W)/(W.trim().endsWith("%")?100:1)));L.stops.push({offset:ye,color:pe,opacity:q})}}N.set(P,L)}function B(I,P){let L=N.get(I);if(!L||P.has(I))return L;if(P.add(I),L.href&&N.has(L.href)){let G=B(L.href,P);if(G){L.stops||(L.stops=G.stops);for(let K in G.attrs)K in L.attrs||(L.attrs[K]=G.attrs[K])}}return L}for(let I of N.keys())B(I,new Set);for(let[I,P]of N){let he=function(pe){return typeof pe!="string"?0:pe.endsWith("%")?parseFloat(pe)/100:y(pe)},L=P.attrs,G=L.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",K={type:P.type,gradientUnits:G,spreadMethod:L.spreadMethod==="reflect"||L.spreadMethod==="repeat"?L.spreadMethod:"pad",gradientTransform:null,stops:(P.stops||[]).slice().sort((pe,q)=>pe.offset-q.offset)};if(L.gradientTransform&&(K.gradientTransform=new ke,_(L.gradientTransform,K.gradientTransform)),P.type==="linearGradient")K.x1=L.x1!==void 0?he(L.x1):0,K.y1=L.y1!==void 0?he(L.y1):0,K.x2=L.x2!==void 0?he(L.x2):G==="objectBoundingBox"?1:0,K.y2=L.y2!==void 0?he(L.y2):0;else{let pe=G==="objectBoundingBox"?.5:0,q=G==="objectBoundingBox"?.5:0;K.cx=L.cx!==void 0?he(L.cx):pe,K.cy=L.cy!==void 0?he(L.cy):pe,K.r=L.r!==void 0?he(L.r):q,K.fx=L.fx!==void 0?he(L.fx):K.cx,K.fy=L.fy!==void 0?he(L.fy):K.cy}ie[I]=K}}function f(S,v){v=Object.assign({},v);let M={};if(S.hasAttribute("class")){let I=S.getAttribute("class").split(/\s/).filter(Boolean).map(P=>P.trim());for(let P=0;P<I.length;P++)M=Object.assign(M,ce.get("."+I[P]))}S.hasAttribute("id")&&(M=Object.assign(M,ce.get("#"+S.getAttribute("id"))));function b(I,P,L){L===void 0&&(L=function(K){return K}),S.hasAttribute(I)&&(v[P]=L(S.getAttribute(I))),M[I]&&(v[P]=L(M[I])),S.style&&S.style[I]!==""&&(v[P]=L(S.style[I]))}function N(I){return Math.max(0,Math.min(1,y(I)))}function B(I){return Math.max(0,y(I))}return b("color","color"),b("fill","fill"),b("fill-opacity","fillOpacity",N),b("fill-rule","fillRule"),b("opacity","opacity",N),b("stroke","stroke"),b("stroke-opacity","strokeOpacity",N),b("stroke-width","strokeWidth",B),b("stroke-linejoin","strokeLineJoin"),b("stroke-linecap","strokeLineCap"),b("stroke-miterlimit","strokeMiterLimit",B),b("visibility","visibility"),b("display","display"),v}function g(S,v){return S-(v-S)}function m(S,v,M){if(typeof S!="string")throw new TypeError("Invalid input: "+typeof S);let b={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},N=0,B=1,I=2,P=3,L=N,G=!0,K="",he="",pe=[];function q(tt,je,at){let be=new SyntaxError('Unexpected character "'+tt+'" at index '+je+".");throw be.partial=at,be}function W(){K!==""&&(he===""?pe.push(Number(K)):pe.push(Number(K)*Math.pow(10,Number(he)))),K="",he=""}let ye,k=S.length;for(let tt=0;tt<k;tt++){if(ye=S[tt],Array.isArray(v)&&v.includes(pe.length%M)&&b.FLAGS.test(ye)){L=B,K=ye,W();continue}if(L===N){if(b.WHITESPACE.test(ye))continue;if(b.DIGIT.test(ye)||b.SIGN.test(ye)){L=B,K=ye;continue}if(b.POINT.test(ye)){L=I,K=ye;continue}b.COMMA.test(ye)&&(G&&q(ye,tt,pe),G=!0)}if(L===B){if(b.DIGIT.test(ye)){K+=ye;continue}if(b.POINT.test(ye)){K+=ye,L=I;continue}if(b.EXP.test(ye)){L=P;continue}b.SIGN.test(ye)&&K.length===1&&b.SIGN.test(K[0])&&q(ye,tt,pe)}if(L===I){if(b.DIGIT.test(ye)){K+=ye;continue}if(b.EXP.test(ye)){L=P;continue}b.POINT.test(ye)&&K[K.length-1]==="."&&q(ye,tt,pe)}if(L===P){if(b.DIGIT.test(ye)){he+=ye;continue}if(b.SIGN.test(ye)){if(he===""){he+=ye;continue}he.length===1&&b.SIGN.test(he)&&q(ye,tt,pe)}}b.WHITESPACE.test(ye)?(W(),L=N,G=!1):b.COMMA.test(ye)?(W(),L=N,G=!0):b.SIGN.test(ye)?(W(),L=B,K=ye):b.POINT.test(ye)?(W(),L=I,K=ye):q(ye,tt,pe)}return W(),pe}let T=["mm","cm","in","pt","pc","px"],R={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function y(S){let v="px";if(typeof S=="string"||S instanceof String)for(let b=0,N=T.length;b<N;b++){let B=T[b];if(S.endsWith(B)){v=B,S=S.substring(0,S.length-B.length);break}}let M;return v==="px"&&t.defaultUnit!=="px"?M=R.in[t.defaultUnit]/t.defaultDPI:(M=R[v][t.defaultUnit],M<0&&(M=R[v].in*t.defaultDPI)),M*parseFloat(S)}function C(S){if(!(S.hasAttribute("transform")||S.nodeName==="use"&&(S.hasAttribute("x")||S.hasAttribute("y"))))return null;let v=Q(S);return re.length>0&&v.premultiply(re[re.length-1]),J.copy(v),re.push(v),v}function Q(S){let v=new ke;if(S.nodeName==="use"&&(S.hasAttribute("x")||S.hasAttribute("y"))){let M=y(S.getAttribute("x")||0),b=y(S.getAttribute("y")||0);v.makeTranslation(M,b)}return S.hasAttribute("transform")&&_(S.getAttribute("transform"),v),v}function _(S,v){let M=z,b=S.split(")");for(let N=b.length-1;N>=0;N--){let B=b[N].trim();if(B==="")continue;let I=B.indexOf("("),P=B.length;if(I>0&&I<P){let L=B.slice(N>0&&B[0]===","?1:0,I).trim(),G=m(B.slice(I+1));switch(M.identity(),L){case"translate":if(G.length>=1){let K=G[0],he=0;G.length>=2&&(he=G[1]),M.makeTranslation(K,he)}break;case"rotate":if(G.length>=1){let K=0,he=0,pe=0;K=G[0]*Math.PI/180,G.length>=3&&(he=G[1],pe=G[2]),Z.makeTranslation(-he,-pe),de.makeRotation(K),ve.multiplyMatrices(de,Z),Z.makeTranslation(he,pe),M.multiplyMatrices(Z,ve)}break;case"scale":if(G.length>=1){let K=G[0],he=K;G.length>=2&&(he=G[1]),M.makeScale(K,he)}break;case"skewX":G.length===1&&M.set(1,Math.tan(G[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":G.length===1&&M.set(1,0,0,Math.tan(G[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":G.length===6&&M.set(G[0],G[2],G[4],G[1],G[3],G[5],0,0,1);break}v.premultiply(M)}}return v}function E(S,v){function M(I){H.set(I.x,I.y,1).applyMatrix3(v),I.set(H.x,H.y)}function b(I){let P=I.xRadius,L=I.yRadius,G=Math.cos(I.aRotation),K=Math.sin(I.aRotation),he=new Y(P*G,P*K,0),pe=new Y(-L*K,L*G,0),q=he.applyMatrix3(v),W=pe.applyMatrix3(v),ye=z.set(q.x,W.x,0,q.y,W.y,0,0,0,1),k=Z.copy(ye).invert(),at=de.copy(k).transpose().multiply(k).elements,be=j(at[0],at[1],at[4]),dt=Math.sqrt(be.rt1),Ge=Math.sqrt(be.rt2);if(I.xRadius=1/dt,I.yRadius=1/Ge,I.aRotation=Math.atan2(be.sn,be.cs),!((I.aEndAngle-I.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let D=Z.set(dt,0,0,0,Ge,0,0,0,1),w=de.set(be.cs,be.sn,0,-be.sn,be.cs,0,0,0,1),ae=D.multiply(w).multiply(ye),Se=Me=>{let{x:Qe,y:Ae}=new Y(Math.cos(Me),Math.sin(Me),0).applyMatrix3(ae);return Math.atan2(Ae,Qe)};I.aStartAngle=Se(I.aStartAngle),I.aEndAngle=Se(I.aEndAngle),F(v)&&(I.aClockwise=!I.aClockwise)}}function N(I){let P=X(v),L=te(v);I.xRadius*=P,I.yRadius*=L;let G=P>Number.EPSILON?Math.atan2(v.elements[1],v.elements[0]):Math.atan2(-v.elements[3],v.elements[4]);I.aRotation+=G,F(v)&&(I.aStartAngle*=-1,I.aEndAngle*=-1,I.aClockwise=!I.aClockwise)}let B=S.subPaths;for(let I=0,P=B.length;I<P;I++){let G=B[I].curves;for(let K=0;K<G.length;K++){let he=G[K];he.isLineCurve?(M(he.v1),M(he.v2)):he.isCubicBezierCurve?(M(he.v0),M(he.v1),M(he.v2),M(he.v3)):he.isQuadraticBezierCurve?(M(he.v0),M(he.v1),M(he.v2)):he.isEllipseCurve&&(se.set(he.aX,he.aY),M(se),he.aX=se.x,he.aY=se.y,U(v)?b(he):N(he))}}}function F(S){let v=S.elements;return v[0]*v[4]-v[1]*v[3]<0}function U(S){let v=S.elements,M=v[0]*v[3]+v[1]*v[4];if(M===0)return!1;let b=X(S),N=te(S);return Math.abs(M/(b*N))>Number.EPSILON}function X(S){let v=S.elements;return Math.sqrt(v[0]*v[0]+v[1]*v[1])}function te(S){let v=S.elements;return Math.sqrt(v[3]*v[3]+v[4]*v[4])}function V(S){let v=S.elements,M=v[0]*v[4]-v[1]*v[3];return Math.sqrt(Math.abs(M))}function j(S,v,M){let b,N,B,I,P,L=S+M,G=S-M,K=Math.sqrt(G*G+4*v*v);return L>0?(b=.5*(L+K),P=1/b,N=S*P*M-v*P*v):L<0?N=.5*(L-K):(b=.5*K,N=-.5*K),G>0?B=G+K:B=G-K,Math.abs(B)>2*Math.abs(v)?(P=-2*v/B,I=1/Math.sqrt(1+P*P),B=P*I):Math.abs(v)===0?(B=1,I=0):(P=-.5*B/v,B=1/Math.sqrt(1+P*P),I=P*B),G>0&&(P=B,B=-I,I=P),{rt1:b,rt2:N,cs:B,sn:I}}let ee=[],ce=new Map,ie=Object.create(null),re=[],z=new ke,Z=new ke,de=new ke,ve=new ke,se=new _e,H=new Y,J=new ke,ne=new DOMParser().parseFromString(e,"image/svg+xml");return x(ne),ne.querySelectorAll("style").forEach(r),n(ne.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:ee,gradients:ie,xml:ne.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let n=e.color,s=null,r=Sd.exec(t.fill);if(r){let o=e.userData.gradients&&e.userData.gradients[r[1]];s=Jm(o,e)}let a=new $t({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:Wt,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(Sd.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new $t({color:new qe().setStyle(t.stroke,$r),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:Wt,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,n,s,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,t,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(e,t,n,s,r,a,o)===0)return null;let l=new bt;return l.setAttribute("position",new Ke(r,3)),l.setAttribute("normal",new Ke(a,3)),l.setAttribute("uv",new Ke(o,2)),l}static pointsToStrokeWithBuffers(e,t,n,s,r,a,o,l){let c=new _e,h=new _e,d=new _e,u=new _e,p=new _e,x=new _e,f=new _e,g=new _e,m=new _e,T=new _e,R=new _e,y=new _e,C=new _e,Q=new _e,_=new _e,E=new _e,F=new _e;n=n!==void 0?n:12,s=s!==void 0?s:.001,l=l!==void 0?l:0,e=I(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<s)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new _e(e[0].x+s,e[0].y)]);let X=e.length;if(X<2)return 0;let te=e[0].equals(e[X-1]),V,j=e[0],ee,ce=t.strokeWidth/2,ie=1/(X-1),re=0,z,Z,de,ve,se=!1,H=0,J=l*3,ne=l*2;fe(e[0],e[1],c).multiplyScalar(ce),g.copy(e[0]).sub(c),m.copy(e[0]).add(c),T.copy(g),R.copy(m);for(let P=1;P<X;P++){V=e[P],P===X-1?te?ee=e[1]:ee=void 0:ee=e[P+1];let L=c;if(fe(j,V,L),d.copy(L).multiplyScalar(ce),y.copy(V).sub(d),C.copy(V).add(d),z=re+ie,Z=!1,ee!==void 0){fe(V,ee,h),d.copy(h).multiplyScalar(ce),Q.copy(V).sub(d),_.copy(V).add(d),de=!0,d.subVectors(ee,j),L.dot(d)<0&&(de=!1),P===1&&(se=de),d.subVectors(ee,V),d.normalize();let G=Math.abs(L.dot(d));if(G>Number.EPSILON){let K=ce/G;d.multiplyScalar(-K),u.subVectors(V,j),p.copy(u).setLength(K).add(d),E.copy(p).negate();let he=p.length(),pe=u.length();u.divideScalar(pe),x.subVectors(ee,V);let q=x.length();if(x.divideScalar(q),-u.dot(E)<pe&&x.dot(E)<q&&(Z=!0),F.copy(p).add(V),E.add(V),Z){let W=de?m:g,ye=(F.x-W.x)*(E.y-W.y)-(F.y-W.y)*(E.x-W.x);(de&&ye<0||!de&&ye>0)&&E.copy(W)}switch(ve=!1,Z?de?(_.copy(E),C.copy(E)):(Q.copy(E),y.copy(E)):M(),t.strokeLineJoin){case"bevel":b(de,Z,z);break;case"round":N(de,Z),de?v(V,y,Q,z,0):v(V,_,C,z,1);break;default:let W=ce*t.strokeMiterLimit/he;if(W<1)if(t.strokeLineJoin!=="miter-clip"){b(de,Z,z);break}else N(de,Z),de?(x.subVectors(F,y).multiplyScalar(W).add(y),f.subVectors(F,Q).multiplyScalar(W).add(Q),S(y,z,0),S(x,z,0),S(V,z,.5),S(V,z,.5),S(x,z,0),S(f,z,0),S(V,z,.5),S(f,z,0),S(Q,z,0)):(x.subVectors(F,C).multiplyScalar(W).add(C),f.subVectors(F,_).multiplyScalar(W).add(_),S(C,z,1),S(V,z,.5),S(x,z,1),S(V,z,.5),S(f,z,1),S(x,z,1),S(V,z,.5),S(_,z,1),S(f,z,1));else Z?(de?(S(m,re,1),S(g,re,0),S(F,z,0),S(m,re,1),S(F,z,0),S(E,z,1)):(S(m,re,1),S(g,re,0),S(F,z,1),S(g,re,0),S(E,z,0),S(F,z,1)),de?Q.copy(F):_.copy(F)):de?(S(y,z,0),S(F,z,0),S(V,z,.5),S(V,z,.5),S(F,z,0),S(Q,z,0)):(S(C,z,1),S(V,z,.5),S(F,z,1),S(V,z,.5),S(_,z,1),S(F,z,1)),ve=!0;break}}else M()}else M();!te&&P===X-1&&B(e[0],T,R,de,!0,re),re=z,j=V,g.copy(Q),m.copy(_)}if(!te)B(V,y,C,de,!1,z);else if(Z&&r){let P=F,L=E;se!==de&&(P=E,L=F),de?(ve||se)&&(L.toArray(r,0),L.toArray(r,9),ve&&P.toArray(r,3)):(ve||!se)&&(L.toArray(r,3),L.toArray(r,9),ve&&P.toArray(r,0))}if(r){let P=[new _e,new _e,new _e],L=l*3;for(let G=L;G<J;G+=9)P[0].set(r[G],r[G+1]),P[1].set(r[G+3],r[G+4]),P[2].set(r[G+6],r[G+7]),cn.area(P)<0&&(r[G+3]=P[0].x,r[G+4]=P[0].y)}return H;function fe(P,L,G){return G.subVectors(L,P),G.set(-G.y,G.x).normalize()}function S(P,L,G){r&&(r[J]=P.x,r[J+1]=P.y,r[J+2]=0,a&&(a[J]=0,a[J+1]=0,a[J+2]=1),J+=3,o&&(o[ne]=L,o[ne+1]=G,ne+=2)),H+=3}function v(P,L,G,K,he){c.copy(L).sub(P).normalize(),h.copy(G).sub(P).normalize();let pe=Math.PI,q=c.dot(h);Math.abs(q)<1&&(pe=Math.abs(Math.acos(q))),pe/=n,d.copy(L);for(let W=0,ye=n-1;W<ye;W++)u.copy(d).rotateAround(P,pe),S(d,K,he),S(u,K,he),S(P,K,.5),d.copy(u);S(d,K,he),S(G,K,he),S(P,K,.5)}function M(){S(m,re,1),S(g,re,0),S(y,z,0),S(m,re,1),S(y,z,0),S(C,z,1)}function b(P,L,G){L?P?(S(m,re,1),S(g,re,0),S(y,z,0),S(m,re,1),S(y,z,0),S(E,z,1),S(y,G,0),S(Q,G,0),S(E,G,.5)):(S(m,re,1),S(g,re,0),S(C,z,1),S(g,re,0),S(E,z,0),S(C,z,1),S(C,G,1),S(E,G,0),S(_,G,1)):P?(S(y,G,0),S(Q,G,0),S(V,G,.5)):(S(C,G,1),S(V,G,.5),S(_,G,1))}function N(P,L){L&&(P?(S(m,re,1),S(g,re,0),S(y,z,0),S(m,re,1),S(y,z,0),S(E,z,1),S(y,re,0),S(V,z,.5),S(E,z,1),S(V,z,.5),S(Q,re,0),S(E,z,1)):(S(m,re,1),S(g,re,0),S(C,z,1),S(g,re,0),S(E,z,0),S(C,z,1),S(C,re,1),S(E,z,0),S(V,z,.5),S(V,z,.5),S(E,z,0),S(_,re,1)))}function B(P,L,G,K,he,pe){switch(t.strokeLineCap){case"round":he?v(P,G,L,pe,.5):v(P,L,G,pe,.5);break;case"square":if(he)c.subVectors(L,P),h.set(c.y,-c.x),d.addVectors(c,h).add(P),u.subVectors(h,c).add(P),K?(d.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(d.toArray(r,3),o[7]===1?u.toArray(r,9):d.toArray(r,9),u.toArray(r,0));else{c.subVectors(G,P),h.set(c.y,-c.x),d.addVectors(c,h).add(P),u.subVectors(h,c).add(P);let q=r.length;K?(d.toArray(r,q-3),u.toArray(r,q-6),u.toArray(r,q-12)):(u.toArray(r,q-6),d.toArray(r,q-3),u.toArray(r,q-12))}break;default:break}}function I(P){let L=!1;for(let K=1,he=P.length-1;K<he;K++)if(P[K].distanceTo(P[K+1])<s){L=!0;break}if(!L)return P;let G=[];G.push(P[0]);for(let K=1,he=P.length-1;K<he;K++)P[K].distanceTo(P[K+1])>=s&&G.push(P[K]);return G.push(P[P.length-1]),G}}},vd=/^\s*currentcolor\s*$/i,Sd=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function Jm(i,e,t=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=e.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=Km(e,n),r===null))return null;function a(d,u,p){p.set(d,u,1),i.gradientTransform&&p.applyMatrix3(i.gradientTransform),s&&p.set(r.minX+p.x*r.width,r.minY+p.y*r.height,1),n&&p.applyMatrix3(n)}let o=document.createElement("canvas"),l;if(i.type==="linearGradient"){o.width=t,o.height=1;let d=o.getContext("2d"),u=d.createLinearGradient(0,0,t,0);bd(u,i.stops),d.fillStyle=u,d.fillRect(0,0,t,1);let p=new Y,x=new Y;a(i.x1,i.y1,p),a(i.x2,i.y2,x);let f=x.x-p.x,g=x.y-p.y,m=f*f+g*g||1e-20,T=f/m,R=g/m,y=-(T*p.x+R*p.y);l=new ke().set(T,R,y,0,0,.5,0,0,1)}else{let{cx:d,cy:u,fx:p,fy:x,r:f}=i;if(f<=0)return null;o.width=t,o.height=t;let g=o.getContext("2d"),m=d-f,T=u-f,R=2*f,y=t/R;g.setTransform(y,0,0,y,-m*y,-T*y);let C=g.createRadialGradient(p,x,0,d,u,f);bd(C,i.stops),g.fillStyle=C,g.fillRect(m,T,R,R);let Q=n?n.clone():new ke;if(s&&Q.multiply(new ke().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&Q.multiply(i.gradientTransform),Q.determinant()===0)return null;l=new ke().set(1/R,0,-m/R,0,1/R,-T/R,0,0,1).multiply(Q.invert())}let c=new Zn(o);c.colorSpace=$r,c.flipY=!1,c.matrixAutoUpdate=!1,c.matrix=l;let h=i.spreadMethod==="reflect"?Ts:i.spreadMethod==="repeat"?yi:Mn;return c.wrapS=h,c.wrapT=h,i.type!=="linearGradient"&&(c.generateMipmaps=!1,c.minFilter=zt),c}function Km(i,e){let t=e?e.clone().invert():null,n=new _e,s=new Ci;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),t&&n.applyMatrix3(t),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function bd(i,e){let t=new qe;for(let n of e){let s=n.color;if(n.opacity<1){t.setStyle(n.color,$r);let r=/rgb\(([^)]+)\)/.exec(t.getStyle($r));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var cl={ar:{u:1e3,g:{" ":[196,""],"#":[600,"M62 -12 98 166H23V266H120L148 397H69V498H169L212 698H317L274 498H392L435 698H540L497 498H577V397H477L449 266H533V166H428L390 -12H285L323 166H203L167 -12ZM225 266H344L372 397H252Z"],"&":[764,"M347 -12Q258 -12 193 12Q128 37 93 81Q58 125 58 186Q58 255 95 296Q132 337 190 353V357Q140 378 108 413Q75 448 75 508Q75 568 109 610Q143 653 206 676Q269 698 354 698Q437 698 499 675Q561 651 595 609Q629 566 629 510V485H495L495 501Q495 531 479 550Q462 570 432 580Q401 590 356 590Q323 590 297 583Q270 576 253 564Q235 551 226 533Q217 514 217 491Q217 462 232 441Q247 421 272 411Q296 401 325 401H400V296H322Q291 296 263 288Q234 279 217 259Q201 238 201 200Q201 165 218 143Q235 120 268 108Q301 97 349 97Q400 97 433 109Q465 122 480 146Q495 170 495 202V401H731V296H630V206Q630 140 599 91Q568 42 505 15Q442 -12 347 -12Z"],"'":[253,"M84 405 61 539V686H197V539L168 405Z"],"(":[364,"M234 -158Q151 -65 107 51Q62 167 62 290Q62 413 107 529Q151 645 234 736H322Q284 675 253 601Q222 526 205 447Q188 367 188 290Q188 214 205 133Q222 53 253 -22Q284 -96 322 -158Z"],")":[364,"M130 736Q213 643 258 527Q302 411 302 288Q302 165 258 50Q213 -66 130 -158H42Q81 -97 111 -23Q142 52 159 132Q176 211 176 288Q176 365 159 445Q142 525 111 600Q81 675 42 736Z"],"+":[641,"M268 0V204H79V310H268V515H373V310H563V204H373V0Z"],",":[307,"M75 -169V-111Q100 -107 117 -92Q134 -76 143 -52Q152 -28 152 0H81V143H226V14Q226 -47 205 -85Q184 -123 150 -143Q115 -163 75 -169Z"],"-":[333,"M40 210V332H293V210Z"],".":[307,"M81 0V143H226V0Z"],"/":[300,"M0 -49 205 735H300L95 -49Z"],0:[595,"M298 -12Q236 -12 189 6Q142 25 111 66Q79 108 64 176Q48 244 48 343Q48 443 64 511Q79 578 111 620Q142 662 189 680Q236 698 298 698Q361 698 407 680Q453 662 485 620Q516 578 531 511Q547 443 547 343Q547 244 531 176Q516 108 485 66Q453 25 407 6Q361 -12 298 -12ZM298 96Q342 96 365 119Q388 143 397 191Q406 239 406 311V373Q406 446 397 495Q388 543 365 567Q342 591 298 591Q254 591 231 567Q207 543 198 496Q189 448 189 375V313Q189 240 198 192Q207 143 231 119Q254 96 298 96Z"],1:[596,"M100 0V112H264V517H99V601Q132 604 176 617Q219 629 263 648Q307 666 342 687H404V112H557V0Z"],2:[596,"M51 0V36Q51 81 67 118Q83 155 111 186Q139 217 173 245Q207 273 243 299Q284 330 321 360Q357 390 380 424Q403 459 403 501Q403 521 393 541Q383 561 362 575Q340 588 304 588Q267 588 243 576Q219 563 206 540Q194 518 194 485V449H60Q59 454 58 463Q57 472 57 485Q57 558 91 605Q124 652 182 675Q239 698 312 698Q378 698 423 680Q467 661 494 631Q521 600 532 565Q544 529 544 496Q544 449 527 410Q510 371 481 337Q452 303 412 272Q372 240 327 209Q304 193 283 178Q263 163 248 149Q234 136 226 123H549V0Z"],3:[596,"M300 -12Q216 -12 159 14Q102 40 73 86Q44 132 44 192V209H179V190Q179 146 209 121Q238 96 294 96Q348 96 378 121Q408 146 408 198Q408 237 392 258Q376 279 351 288Q325 297 295 297H234V402H294Q322 402 344 412Q367 423 380 444Q394 465 394 498Q394 529 381 550Q369 570 347 580Q324 590 295 590Q266 590 242 580Q219 570 206 550Q193 530 193 500V485H60V510Q60 566 90 609Q119 651 173 675Q227 698 298 698Q369 698 422 676Q476 654 505 612Q535 569 535 511Q535 472 521 442Q506 412 482 392Q458 371 427 357V353Q481 337 515 294Q550 252 550 185Q549 125 519 81Q488 37 432 12Q376 -12 300 -12Z"],4:[597,"M338 0V150H29V261Q68 323 102 392Q136 461 165 538Q195 615 215 698H358Q347 650 327 597Q308 544 283 492Q258 440 233 395Q207 349 184 314Q161 279 145 261H338V427Q348 446 359 468Q369 491 379 515Q389 538 397 561Q406 584 411 604H475V261H563V150H475V0Z"],5:[595,"M299 -12Q221 -12 164 16Q106 43 75 94Q44 145 44 215H181Q181 180 195 152Q208 125 234 111Q260 96 295 96Q329 96 354 111Q378 126 392 154Q406 183 406 225Q406 264 393 291Q379 317 354 331Q330 344 297 344Q271 344 251 336Q232 327 218 315Q204 303 194 289L69 305L97 686H509V563H213L202 408Q213 416 231 425Q249 434 275 442Q302 449 337 449Q397 449 445 424Q492 399 520 349Q548 300 548 224Q548 151 517 98Q487 45 432 16Q376 -12 299 -12Z"],6:[596,"M311 -12Q248 -12 200 6Q151 24 117 63Q83 102 66 166Q49 231 49 324Q49 429 66 501Q83 573 115 616Q148 660 196 679Q244 698 307 698Q383 698 434 670Q484 642 509 594Q533 545 533 481H398Q398 516 388 540Q378 565 357 578Q336 591 304 591Q257 591 232 566Q208 542 200 495Q191 448 190 381Q200 391 220 405Q241 419 272 429Q303 440 339 440Q410 440 458 411Q507 383 531 333Q555 283 555 217Q555 146 524 95Q492 43 438 16Q383 -12 311 -12ZM306 96Q343 96 367 111Q391 127 403 154Q415 182 415 216Q415 252 403 279Q391 306 367 321Q343 337 306 337Q270 337 246 322Q221 306 209 279Q197 252 197 216Q197 181 209 154Q221 126 245 111Q270 96 306 96Z"],7:[596,"M149 0Q149 81 169 159Q188 237 222 309Q256 381 298 445Q341 510 386 562H46V686H555V604Q520 562 484 513Q448 464 416 409Q383 355 357 296Q331 238 316 177Q301 115 301 53V0Z"],8:[596,"M298 -12Q211 -12 154 14Q98 40 71 86Q43 131 43 188Q43 246 71 286Q98 327 154 351Q106 380 85 418Q63 457 63 505Q63 561 90 604Q117 648 170 673Q223 698 298 698Q372 698 425 673Q477 648 505 604Q533 561 533 505Q533 457 511 418Q488 379 441 351Q498 327 525 286Q552 246 552 188Q552 131 524 86Q497 40 440 14Q384 -12 298 -12ZM298 95Q351 95 380 122Q410 149 410 196Q410 245 380 272Q350 298 298 298Q245 298 215 272Q185 245 185 196Q185 149 215 122Q244 95 298 95ZM298 403Q343 403 371 427Q399 451 399 497Q399 543 371 567Q344 592 298 592Q251 592 224 567Q197 543 197 497Q197 451 224 427Q251 403 298 403Z"],9:[595,"M289 -12Q213 -12 162 16Q112 44 87 93Q62 142 62 206H198Q198 171 208 146Q218 121 239 108Q260 96 292 96Q339 96 363 120Q387 145 395 192Q404 240 405 306Q396 296 375 282Q355 268 324 257Q294 247 257 247Q186 247 138 275Q90 303 65 354Q41 405 41 469Q41 541 72 592Q103 643 158 671Q213 698 284 698Q347 698 396 681Q445 663 478 624Q512 585 530 520Q547 456 547 363Q547 258 530 186Q513 114 480 70Q448 27 400 7Q351 -12 289 -12ZM289 349Q326 349 350 365Q375 380 387 407Q398 435 398 470Q398 506 387 533Q375 560 350 575Q326 591 289 591Q253 591 229 575Q205 559 193 532Q181 505 181 470Q181 434 193 407Q205 380 229 365Q253 349 289 349Z"],":":[335,"M95 383V526H240V383ZM95 0V143H240V0Z"],"@":[1001,"M473 -154Q341 -154 245 -110Q148 -67 97 25Q45 118 45 262Q45 382 82 465Q119 548 185 600Q250 652 335 675Q419 699 514 699Q609 699 690 677Q770 656 829 611Q889 565 922 494Q956 422 956 321Q956 253 941 202Q926 152 902 118Q878 83 847 62Q816 41 783 32Q750 22 720 22Q678 22 653 34Q627 47 615 62Q603 76 600 84H595Q579 65 558 51Q538 36 510 29Q482 21 444 21Q423 21 397 27Q371 33 348 47Q325 61 310 88Q295 115 295 157Q295 205 316 237Q337 269 377 288Q416 308 469 316Q523 324 587 324V361Q587 380 581 397Q575 413 560 422Q544 431 513 431Q482 431 464 423Q446 415 440 403Q434 391 434 380V366H320Q319 371 319 376Q319 380 319 386Q319 427 343 458Q367 488 411 504Q455 521 512 521Q578 521 620 503Q662 486 683 452Q704 418 704 370V150Q704 127 716 118Q727 109 746 109Q776 109 803 129Q831 148 849 195Q867 241 867 322Q867 428 822 493Q776 559 697 590Q618 621 513 621Q396 621 311 581Q225 542 179 462Q133 383 133 261Q133 93 216 9Q300 -76 475 -76Q503 -76 539 -71Q576 -67 610 -60Q645 -53 666 -44V-126Q642 -134 606 -141Q571 -147 535 -150Q499 -154 473 -154ZM481 111Q509 111 529 119Q549 128 562 143Q575 157 581 179Q587 200 587 226V242Q539 242 500 237Q461 231 437 215Q414 198 414 167Q414 150 421 138Q428 125 443 118Q458 111 481 111Z"],A:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424Z"],B:[722,"M76 0V686H468Q522 686 566 665Q609 644 634 606Q659 568 659 517Q659 476 644 444Q629 412 603 391Q578 370 546 360V356Q584 348 613 326Q643 304 661 269Q678 235 678 188Q678 126 650 84Q621 42 574 21Q527 0 469 0ZM225 122H440Q477 122 500 143Q524 164 524 208Q524 234 514 253Q504 272 484 282Q464 293 433 293H225ZM225 409H423Q450 409 468 419Q487 430 496 447Q506 465 506 488Q506 527 484 547Q463 567 428 567H225Z"],C:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12Z"],D:[739,"M76 0V686H356Q463 686 538 649Q613 612 654 537Q694 461 694 343Q694 226 654 150Q613 74 538 37Q463 0 356 0ZM225 123H355Q400 123 435 136Q470 149 493 175Q516 200 528 239Q540 277 540 328V358Q540 409 528 448Q516 486 493 512Q470 537 435 551Q400 564 355 564H225Z"],E:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0Z"],F:[622,"M76 0V686H582V564H225V394H544V273H225V0Z"],G:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12Z"],H:[754,"M76 0V686H225V414H529V686H678V0H529V288H225V0Z"],I:[301,"M76 0V686H225V0Z"],J:[603,"M282 -12Q203 -12 148 12Q92 35 62 82Q33 129 33 201V232H179V201Q179 155 205 133Q230 110 281 110Q330 110 355 142Q380 175 380 236V686H530V236Q530 153 501 97Q472 42 416 15Q361 -12 282 -12Z"],K:[725,"M76 0V686H225V374L517 686H701L439 407L706 0H528L336 304L225 204V0Z"],L:[591,"M76 0V686H225V127H571V0Z"],M:[872,"M76 0V686H303L401 335Q407 316 413 290Q419 264 426 239Q432 213 436 193H444Q446 210 451 234Q456 257 462 284Q468 311 475 336L573 686H796V0H649V325Q649 370 650 415Q650 461 652 495Q653 529 653 539H645Q643 528 635 498Q628 469 620 436Q611 403 604 379L497 0H367L259 378Q253 399 246 427Q238 456 232 486Q225 517 219 539H211Q212 512 213 475Q214 437 215 398Q216 358 216 325V0Z"],N:[754,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0Z"],O:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110Z"],P:[681,"M76 0V686H433Q507 686 556 659Q606 631 631 582Q657 532 657 464Q657 396 630 345Q604 295 553 267Q502 239 428 239H225V0ZM225 361H408Q455 361 480 388Q506 415 506 463Q506 496 495 518Q484 540 462 552Q441 564 408 564H225Z"],Q:[793,"M532 -130 420 -10Q413 -11 405 -11Q397 -12 390 -12Q283 -12 205 28Q128 67 86 146Q45 225 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 218 702 138Q656 58 572 20L726 -130ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110Z"],R:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225Z"],S:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12Z"],T:[641,"M245 0V561H25V686H616V561H395V0Z"],U:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12Z"],V:[694,"M260 0 12 686H173L321 248Q325 237 330 222Q335 206 340 191Q345 176 348 164H354Q358 175 362 189Q367 204 371 219Q376 234 380 247L528 686H683L434 0Z"],W:[964,"M189 0 9 686H167L267 277Q270 268 273 251Q276 233 279 214Q282 195 284 180H289Q291 191 293 205Q294 219 297 232Q299 246 302 258Q304 270 305 277L398 686H576L671 277Q674 267 677 250Q680 233 683 214Q686 195 688 180H693Q695 191 698 204Q700 217 703 231Q705 244 708 256Q711 268 713 277L812 686H955L774 0H604L503 422Q500 436 496 454Q493 473 490 491Q487 509 485 523H481Q479 509 477 490Q474 471 471 453Q467 435 464 422L364 0Z"],X:[706,"M9 0 256 361 33 686H215L357 469H362L503 686H674L450 361L697 0H515L350 254H345L181 0Z"],Y:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0Z"],Z:[653,"M28 0V64L384 564H53V686H609V622L253 123H617V0Z"],\u00AA:[398,"M141 330Q118 330 93 338Q68 346 50 367Q32 389 32 429Q32 465 48 490Q63 514 91 527Q119 541 158 546Q197 552 244 552V582Q244 596 239 607Q235 618 224 625Q213 632 192 632Q171 632 159 626Q146 620 141 611Q136 603 136 593V583H48Q47 585 47 590Q47 595 47 598Q47 644 86 671Q126 698 191 698Q237 698 269 685Q300 673 317 648Q333 623 333 588V424Q333 411 341 405Q348 399 355 399H377V342Q371 339 357 335Q344 332 324 332Q299 332 279 343Q260 354 252 376H248Q230 355 205 343Q180 330 141 330ZM171 396Q193 396 210 407Q226 417 235 434Q244 452 244 474V494Q210 495 183 490Q156 485 140 472Q124 460 124 438Q124 425 130 416Q135 406 145 401Q156 396 171 396Z"],"\xB2":[371,"M51 440V465Q51 495 65 518Q79 541 102 559Q125 578 149 596Q181 620 207 643Q233 666 233 694Q233 709 222 721Q212 734 187 734Q170 734 159 728Q148 723 142 712Q136 702 136 686V668H56Q55 672 54 679Q53 685 53 692Q53 729 71 753Q90 777 121 789Q152 801 192 801Q239 801 266 784Q293 767 305 742Q317 717 317 693Q317 667 308 646Q298 625 283 608Q267 592 248 577Q229 563 210 550Q197 541 184 532Q171 523 160 513H319V440Z"],"\xB3":[371,"M185 428Q118 428 82 458Q47 488 47 538V546H129V536Q129 516 142 505Q156 494 182 494Q199 494 211 499Q223 505 229 515Q235 525 235 541Q235 558 228 568Q221 577 209 581Q197 585 183 585H150V651H183Q196 651 206 655Q216 659 222 669Q228 679 228 693Q228 707 222 717Q217 726 207 731Q197 735 183 735Q170 735 159 731Q148 726 142 717Q136 708 136 695V686H55V700Q55 730 72 753Q88 776 117 788Q146 801 184 801Q223 801 252 789Q281 776 297 754Q313 731 313 700Q313 672 298 653Q283 634 259 623V619Q288 609 304 587Q321 565 321 533Q320 502 304 478Q287 454 257 441Q227 428 185 428Z"],"\xB7":[333,"M96 280V420H237V280Z"],"\xB9":[371,"M61 440V512H151V698H64V751Q83 753 107 759Q130 765 154 774Q178 784 196 794H236V512H318V440Z"],\u00BA:[393,"M197 330Q143 330 105 350Q67 370 47 411Q28 452 28 515Q28 578 47 618Q67 659 105 678Q143 698 197 698Q252 698 290 678Q327 659 347 618Q366 578 366 515Q366 452 347 411Q327 370 290 350Q252 330 197 330ZM197 399Q243 399 259 429Q274 460 274 507V520Q274 570 258 599Q241 628 197 628Q153 628 137 599Q120 570 120 521V507Q120 461 136 430Q152 399 197 399Z"],\u00C0:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM437 739H323L204 868L205 872H353Z"],\u00C1:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM297 739 380 872H528L530 868L410 739Z"],\u00C2:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM183 739 295 872H430L542 739H422L334 841L391 840L302 739Z"],\u00C3:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM183 753Q183 786 195 814Q206 842 229 859Q252 876 287 876Q315 876 339 867Q363 858 386 849Q409 840 433 840Q448 840 458 848Q467 856 470 876H541Q541 844 529 816Q518 788 495 770Q472 753 437 753Q410 753 386 762Q361 771 338 781Q316 790 292 790Q277 790 268 781Q258 772 255 753Z"],\u00C4:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM200 755V872H318V755ZM407 755V872H525V755Z"],\u00C5:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM362 729Q316 729 285 757Q255 786 255 830Q255 874 285 903Q316 931 362 931Q409 931 440 903Q470 874 470 830Q470 786 440 757Q409 729 362 729ZM362 788Q382 788 394 800Q407 811 407 830Q407 848 394 860Q382 872 362 872Q343 872 330 860Q318 848 318 829Q318 811 330 799Q343 788 362 788Z"],\u00C6:[1004,"M-4 0 322 686H945V564H549L590 411H898V290H622L666 123H951V0H548L513 136H211L150 0ZM263 255H483L417 511Q416 517 414 523Q413 529 411 535Q410 541 408 546Q407 552 405 558H400Q398 552 395 546Q392 541 390 535Q388 529 385 523Q382 517 380 511Z"],\u00C7:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12ZM381 -188Q354 -188 325 -186Q295 -183 273 -179V-128H368Q388 -128 399 -123Q410 -119 410 -104Q410 -92 402 -86Q394 -80 370 -80H327L342 17H424L417 -33Q441 -34 463 -42Q484 -50 497 -65Q510 -80 510 -105Q510 -130 497 -147Q484 -163 465 -172Q445 -181 423 -185Q400 -188 381 -188Z"],\u00C8:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM427 739H314L194 868L195 872H344Z"],\u00C9:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM287 739 371 872H519L520 868L401 739Z"],\u00CA:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM173 739 285 872H421L532 739H412L325 841L381 840L293 739Z"],\u00CB:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM190 755V872H309V755ZM397 755V872H515V755Z"],\u00CC:[301,"M76 0V686H225V0ZM225 739H111L-8 868L-7 872H142Z"],\u00CD:[301,"M76 0V686H225V0ZM85 739 168 872H317L318 868L199 739Z"],\u00CE:[301,"M76 0V686H225V0ZM-29 739 83 872H219L330 739H210L122 841L179 840L90 739Z"],\u00CF:[301,"M76 0V686H225V0ZM-12 755V872H106V755ZM195 755V872H313V755Z"],\u00D0:[739,"M0 294V402H378V294ZM76 0V686H356Q463 686 538 649Q613 612 654 537Q694 461 694 343Q694 226 654 150Q613 74 538 37Q463 0 356 0ZM225 123H355Q400 123 435 136Q470 149 493 175Q516 200 528 239Q540 277 540 328V358Q540 409 528 448Q516 486 493 512Q470 537 435 551Q400 564 355 564H225Z"],\u00D1:[754,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0ZM198 753Q198 786 209 814Q221 842 244 859Q267 876 302 876Q329 876 353 867Q377 858 401 849Q424 840 448 840Q463 840 472 848Q482 856 484 876H555Q555 844 544 816Q533 788 510 770Q487 753 451 753Q425 753 400 762Q376 771 353 781Q330 790 306 790Q292 790 282 781Q272 772 270 753Z"],\u00D2:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM471 739H357L238 868L239 872H387Z"],\u00D3:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM331 739 414 872H563L564 868L444 739Z"],\u00D4:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM217 739 329 872H465L576 739H456L368 841L425 840L336 739Z"],\u00D5:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM217 753Q217 786 229 814Q240 842 263 859Q287 876 321 876Q349 876 373 867Q397 858 420 849Q443 840 467 840Q482 840 492 848Q501 856 504 876H575Q575 844 563 816Q552 788 529 770Q506 753 471 753Q444 753 420 762Q395 771 372 781Q350 790 326 790Q311 790 302 781Q292 772 289 753Z"],\u00D6:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM234 755V872H352V755ZM441 755V872H559V755Z"],\u00D8:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM49 -46 639 733H743L153 -46Z"],\u00D9:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM449 739H335L215 868L217 872H365Z"],\u00DA:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM308 739 392 872H540L541 868L422 739Z"],\u00DB:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM194 739 307 872H442L554 739H434L346 841L402 840L314 739Z"],\u00DC:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 755V872H330V755ZM418 755V872H537V755Z"],\u00DD:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM286 739 369 872H518L519 868L400 739Z"],\u00DE:[697,"M79 0V686H229V578H421Q494 578 544 550Q593 523 619 473Q645 423 645 356Q645 287 618 237Q592 186 541 158Q490 131 415 131H229V0ZM229 252H396Q443 252 468 280Q494 307 494 356Q494 387 483 410Q472 432 450 444Q429 456 396 456H229Z"],\u0102:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM362 738Q305 738 269 758Q233 779 217 810Q200 841 200 872H285Q287 862 295 850Q303 838 320 830Q337 822 362 822Q388 822 405 830Q422 838 431 850Q440 862 441 872H525Q525 841 508 810Q491 779 456 758Q420 738 362 738Z"],\u0152:[1202,"M388 -12Q279 -12 202 27Q125 66 85 145Q45 224 45 343Q45 464 85 542Q125 621 202 660Q279 698 388 698Q451 698 503 684Q556 670 595 641V686H1143V564H744V411H1097V290H744V123H1149V0H595V45Q556 17 503 2Q451 -12 388 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110Z"],\u02BC:[133,"M0 549V603Q34 603 49 622Q65 640 65 668H5V792H133V694Q133 642 116 610Q99 578 69 563Q39 549 0 549Z"],"\u02C6":[349,"M0 591 112 723H238L349 591H234L147 693L203 692L114 591Z"],"\u2019":[280,"M67 380V436Q91 440 107 455Q124 471 132 496Q141 520 141 548H73V686H212V561Q212 502 192 464Q171 426 138 406Q105 386 67 380Z"],\u0100:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM208 755V841H516V755Z"],\u0104:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM624 -188Q598 -188 573 -180Q548 -171 531 -150Q515 -129 515 -94Q515 -57 531 -32Q548 -7 567 12H651V8Q640 -2 628 -22Q617 -41 617 -62Q617 -83 629 -99Q641 -115 667 -115H711V-174Q692 -181 668 -185Q643 -188 624 -188Z"],\u0106:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12ZM317 739 400 872H549L550 868L431 739Z"],\u0108:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12ZM203 739 315 872H451L562 739H442L354 841L411 840L322 739Z"],\u010A:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12ZM320 755V879H447V755Z"],\u010C:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12ZM203 872H322L411 771L354 770L442 872H562L451 739H315Z"],\u010E:[739,"M76 0V686H356Q463 686 538 649Q613 612 654 537Q694 461 694 343Q694 226 654 150Q613 74 538 37Q463 0 356 0ZM225 123H355Q400 123 435 136Q470 149 493 175Q516 200 528 239Q540 277 540 328V358Q540 409 528 448Q516 486 493 512Q470 537 435 551Q400 564 355 564H225ZM187 872H307L395 771L339 770L426 872H546L435 739H299Z"],\u0110:[739,"M0 294V402H378V294ZM76 0V686H356Q463 686 538 649Q613 612 654 537Q694 461 694 343Q694 226 654 150Q613 74 538 37Q463 0 356 0ZM225 123H355Q400 123 435 136Q470 149 493 175Q516 200 528 239Q540 277 540 328V358Q540 409 528 448Q516 486 493 512Q470 537 435 551Q400 564 355 564H225Z"],\u0112:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM199 755V841H506V755Z"],\u0114:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM353 738Q296 738 260 758Q224 779 207 810Q191 841 191 872H275Q277 862 286 850Q294 838 311 830Q327 822 353 822Q379 822 396 830Q413 838 422 850Q431 862 432 872H516Q516 841 499 810Q482 779 446 758Q411 738 353 738Z"],\u0116:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM290 755V879H417V755Z"],\u0118:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM544 -188Q518 -188 492 -180Q467 -171 451 -150Q434 -129 434 -94Q434 -57 451 -32Q467 -7 487 12H571V8Q559 -2 548 -22Q536 -41 536 -62Q536 -83 548 -99Q560 -115 587 -115H630V-174Q611 -181 587 -185Q563 -188 544 -188Z"],\u011A:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM173 872H293L381 771L325 770L412 872H532L421 739H285Z"],\u011C:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12ZM220 739 332 872H468L579 739H460L372 841L428 840L340 739Z"],\u011E:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12ZM400 738Q343 738 307 758Q271 779 254 810Q238 841 238 872H322Q324 862 333 850Q341 838 358 830Q374 822 400 822Q426 822 443 830Q460 838 469 850Q478 862 479 872H563Q563 841 546 810Q529 779 493 758Q458 738 400 738Z"],\u0120:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12ZM337 755V879H464V755Z"],\u0122:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12ZM330 -314V-260Q364 -260 379 -242Q395 -223 395 -196H336V-71H463V-169Q463 -222 446 -254Q429 -286 399 -300Q369 -314 330 -314Z"],\u0124:[754,"M76 0V686H225V414H529V686H678V0H529V288H225V0ZM197 739 309 872H445L556 739H436L349 841L405 840L317 739Z"],\u0126:[754,"M76 0V686H225V414H529V686H678V0H529V288H225V0ZM9 514V617H744V514Z"],\u0128:[301,"M76 0V686H225V0ZM-28 753Q-28 786 -17 814Q-6 842 17 859Q41 876 76 876Q103 876 127 867Q151 858 174 849Q197 840 221 840Q236 840 246 848Q255 856 258 876H329Q329 844 318 816Q306 788 283 770Q260 753 225 753Q198 753 174 762Q149 771 127 781Q104 790 80 790Q66 790 56 781Q46 772 43 753Z"],\u012A:[301,"M76 0V686H225V0ZM-4 755V841H304V755Z"],\u012C:[301,"M76 0V686H225V0ZM151 738Q93 738 57 758Q22 779 5 810Q-12 841 -12 872H73Q75 862 83 850Q91 838 108 830Q125 822 151 822Q176 822 194 830Q211 838 220 850Q228 862 230 872H314Q314 841 297 810Q280 779 244 758Q208 738 151 738Z"],\u012E:[301,"M76 0V686H225V0ZM142 -188Q116 -188 90 -180Q65 -171 49 -150Q32 -129 32 -94Q32 -57 49 -32Q65 -7 85 12H169V8Q157 -2 146 -22Q134 -41 134 -62Q134 -83 146 -99Q158 -115 185 -115H228V-174Q209 -181 185 -185Q161 -188 142 -188Z"],\u0130:[301,"M76 0V686H225V0ZM88 755V879H214V755Z"],\u0132:[904,"M76 0V686H225V0ZM583 -12Q504 -12 448 12Q393 35 363 82Q334 129 334 201V232H480V201Q480 155 505 133Q531 110 582 110Q631 110 656 142Q681 175 681 236V686H831V236Q831 153 802 97Q773 42 717 15Q662 -12 583 -12Z"],\u0134:[603,"M282 -12Q203 -12 148 12Q92 35 62 82Q33 129 33 201V232H179V201Q179 155 205 133Q230 110 281 110Q330 110 355 142Q380 175 380 236V686H530V236Q530 153 501 97Q472 42 416 15Q361 -12 282 -12ZM276 739 388 872H524L635 739H515L427 841L484 840L395 739Z"],\u0136:[725,"M76 0V686H225V374L517 686H701L439 407L706 0H528L336 304L225 204V0ZM303 -314V-260Q337 -260 352 -242Q368 -223 368 -196H309V-71H436V-169Q436 -222 419 -254Q402 -286 372 -300Q342 -314 303 -314Z"],\u0138:[570,"M64 0V526H203V307L387 526H550L370 320L559 0H400L279 222L203 148V0Z"],\u0139:[591,"M76 0V686H225V127H571V0ZM85 739 168 872H317L318 868L198 739Z"],\u013B:[591,"M76 0V686H225V127H571V0ZM256 -314V-260Q289 -260 305 -242Q320 -223 320 -196H262V-71H389V-169Q389 -222 372 -254Q354 -286 324 -300Q294 -314 256 -314Z"],\u013D:[591,"M76 0V686H225V127H571V0ZM384 555V723H509L475 555Z"],\u013F:[591,"M76 0V686H225V127H571V0ZM376 319V436H509V319Z"],\u0141:[591,"M76 0V686H225V127H571V0ZM0 182V278L369 518V421Z"],\u0143:[754,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0ZM311 739 395 872H543L544 868L425 739Z"],\u0145:[754,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0ZM307 -314V-260Q340 -260 356 -242Q371 -223 371 -196H313V-71H440V-169Q440 -222 423 -254Q405 -286 375 -300Q345 -314 307 -314Z"],\u0147:[754,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0ZM197 872H317L405 771L349 770L437 872H556L445 739H309Z"],\u014A:[754,"M537 -188Q522 -188 504 -186Q486 -183 469 -180Q452 -176 440 -172V-80H490Q514 -80 525 -68Q537 -56 537 -32V5L259 379Q249 392 238 409Q228 426 223 434L218 433Q218 420 218 407Q218 393 218 379V0H76V686H214L490 316Q495 309 504 297Q512 285 520 274Q528 262 531 255L536 255Q536 271 536 286Q536 301 536 316V686H678V-43Q678 -72 671 -99Q664 -125 647 -145Q630 -165 603 -176Q576 -188 537 -188Z"],\u014C:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM242 755V841H550V755Z"],\u014E:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM396 738Q339 738 303 758Q267 779 251 810Q234 841 234 872H319Q321 862 329 850Q337 838 354 830Q371 822 396 822Q422 822 439 830Q457 838 465 850Q474 862 475 872H560Q560 841 543 810Q525 779 490 758Q454 738 396 738Z"],\u0150:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM435 739 509 872H654L655 868L544 739ZM241 739 315 872H459L461 868L350 739Z"],\u0154:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225ZM297 739 381 872H529L530 868L411 739Z"],\u0156:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225ZM297 -314V-260Q330 -260 346 -242Q361 -223 361 -196H303V-71H430V-169Q430 -222 413 -254Q395 -286 365 -300Q335 -314 297 -314Z"],\u0158:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225ZM183 872H303L391 771L335 770L423 872H543L431 739H295Z"],\u015A:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM276 739 359 872H508L509 868L390 739Z"],\u015C:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM162 739 274 872H410L521 739H401L313 841L370 840L281 739Z"],\u015E:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM339 -188Q312 -188 283 -186Q253 -183 231 -179V-128H326Q345 -128 357 -123Q368 -119 368 -104Q368 -92 360 -86Q351 -80 328 -80H285L300 17H382L375 -33Q399 -34 421 -42Q442 -50 455 -65Q468 -80 468 -105Q468 -130 455 -147Q442 -163 422 -172Q403 -181 380 -185Q358 -188 339 -188Z"],\u0160:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM162 872H281L370 771L313 770L401 872H521L410 739H274Z"],\u0162:[641,"M245 0V561H25V686H616V561H395V0ZM319 -188Q292 -188 263 -186Q233 -183 211 -179V-128H306Q325 -128 337 -123Q348 -119 348 -104Q348 -92 340 -86Q331 -80 308 -80H265L280 17H362L355 -33Q379 -34 401 -42Q422 -50 435 -65Q448 -80 448 -105Q448 -130 435 -147Q422 -163 403 -172Q383 -181 361 -185Q338 -188 319 -188Z"],\u0164:[641,"M245 0V561H25V686H616V561H395V0ZM141 872H261L349 771L293 770L380 872H500L389 739H253Z"],\u0166:[641,"M245 0V561H25V686H616V561H395V0ZM143 274V370H499V274Z"],\u0168:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM195 753Q195 786 206 814Q218 842 241 859Q264 876 299 876Q327 876 351 867Q375 858 398 849Q421 840 445 840Q460 840 469 848Q479 856 482 876H552Q552 844 541 816Q530 788 507 770Q484 753 448 753Q422 753 397 762Q373 771 350 781Q327 790 304 790Q289 790 279 781Q269 772 267 753Z"],\u016A:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM220 755V841H527V755Z"],\u016C:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM374 738Q317 738 281 758Q245 779 229 810Q212 841 212 872H296Q298 862 307 850Q315 838 332 830Q349 822 374 822Q400 822 417 830Q434 838 443 850Q452 862 453 872H537Q537 841 520 810Q503 779 468 758Q432 738 374 738Z"],\u016E:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM374 729Q327 729 297 757Q267 786 267 830Q267 874 297 903Q327 931 374 931Q421 931 451 903Q482 874 482 830Q482 786 451 757Q421 729 374 729ZM374 788Q394 788 406 800Q419 811 419 830Q419 848 406 860Q394 872 374 872Q355 872 342 860Q329 848 329 829Q329 811 342 799Q355 788 374 788Z"],\u0170:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM413 739 487 872H631L633 868L522 739ZM219 739 293 872H437L438 868L328 739Z"],\u0172:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM482 -188Q455 -188 430 -180Q405 -171 389 -150Q372 -129 372 -94Q372 -57 389 -32Q405 -7 425 12H509V8Q497 -2 486 -22Q474 -41 474 -62Q474 -83 486 -99Q498 -115 525 -115H568V-174Q549 -181 525 -185Q501 -188 482 -188Z"],\u0174:[964,"M189 0 9 686H167L267 277Q270 268 273 251Q276 233 279 214Q282 195 284 180H289Q291 191 293 205Q294 219 297 232Q299 246 302 258Q304 270 305 277L398 686H576L671 277Q674 267 677 250Q680 233 683 214Q686 195 688 180H693Q695 191 698 204Q700 217 703 231Q705 244 708 256Q711 268 713 277L812 686H955L774 0H604L503 422Q500 436 496 454Q493 473 490 491Q487 509 485 523H481Q479 509 477 490Q474 471 471 453Q467 435 464 422L364 0ZM304 739 416 872H552L663 739H543L456 841L512 840L424 739Z"],\u0176:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM172 739 284 872H420L531 739H411L323 841L380 840L291 739Z"],\u0178:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM189 755V872H307V755ZM396 755V872H514V755Z"],\u0179:[653,"M28 0V64L384 564H53V686H609V622L253 123H617V0ZM261 739 345 872H493L495 868L375 739Z"],\u017B:[653,"M28 0V64L384 564H53V686H609V622L253 123H617V0ZM264 755V879H391V755Z"],\u017D:[653,"M28 0V64L384 564H53V686H609V622L253 123H617V0ZM147 872H267L355 771L299 770L387 872H507L395 739H260Z"],\u018F:[773,"M385 -12Q304 -12 241 8Q178 29 134 71Q90 113 68 178Q45 242 45 330V379H574Q571 450 549 495Q527 540 484 563Q441 585 375 585Q337 585 305 577Q272 569 248 552Q224 535 211 510Q197 484 197 448H45Q46 512 72 559Q97 606 142 637Q187 668 247 683Q308 698 381 698Q495 698 572 660Q649 621 688 542Q728 463 728 340Q728 221 690 142Q651 64 576 26Q500 -12 385 -12ZM389 107Q446 107 484 125Q523 143 545 181Q567 218 571 275H198Q198 231 212 199Q226 167 251 146Q276 126 311 116Q346 107 389 107Z"],\u019D:[754,"M75 -188Q60 -188 42 -186Q24 -183 8 -180Q-9 -176 -21 -172V-80H28Q52 -80 64 -68Q76 -56 76 -32V686H214L490 316Q495 309 504 297Q512 285 520 274Q528 262 531 255L536 256Q536 271 536 286Q536 301 536 316V686H678V0H541L259 379Q249 392 238 409Q228 426 223 434L218 433Q218 420 218 406Q218 393 218 379V-43Q218 -72 210 -99Q202 -125 185 -145Q168 -165 141 -176Q114 -188 75 -188Z"],\u01A0:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM604 554V623Q659 623 692 642Q724 662 726 697H660V829H814V737Q814 680 789 639Q763 598 717 576Q670 554 604 554Z"],\u01AF:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM594 617V686Q649 686 681 706Q714 725 715 760H649V892H803V800Q803 744 778 702Q753 661 706 639Q659 617 594 617Z"],\u01C4:[1382,"M76 0V686H356Q463 686 538 649Q613 612 654 537Q694 461 694 343Q694 226 654 150Q613 74 538 37Q463 0 356 0ZM225 123H355Q400 123 435 136Q470 149 493 175Q516 200 528 239Q540 277 540 328V358Q540 409 528 448Q516 486 493 512Q470 537 435 551Q400 564 355 564H225ZM757 0V64L1113 564H782V686H1338V622L982 123H1346V0ZM876 872H996L1084 771L1028 770L1116 872H1235L1124 739H988Z"],\u01C7:[1174,"M76 0V686H225V127H571V0ZM853 -12Q774 -12 719 12Q663 35 634 82Q604 129 604 201V232H750V201Q750 155 776 133Q801 110 852 110Q901 110 926 142Q951 175 951 236V686H1101V236Q1101 153 1072 97Q1043 42 987 15Q932 -12 853 -12Z"],\u01CA:[1357,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0ZM1036 -12Q957 -12 902 12Q846 35 816 82Q787 129 787 201V232H933V201Q933 155 959 133Q984 110 1035 110Q1084 110 1109 142Q1134 175 1134 236V686H1284V236Q1284 153 1255 97Q1226 42 1170 15Q1115 -12 1036 -12Z"],\u01CD:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM183 872H302L391 771L334 770L422 872H542L430 739H295Z"],\u01CF:[301,"M76 0V686H225V0ZM-29 872H90L179 771L122 770L210 872H330L219 739H83Z"],\u01D1:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM217 872H336L425 771L368 770L456 872H576L465 739H329Z"],\u01D3:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM194 872H314L402 771L346 770L434 872H554L442 739H307Z"],\u01D5:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 755V872H330V755ZM418 755V872H537V755ZM220 930V1017H527V930Z"],\u01D7:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 755V872H330V755ZM418 755V872H537V755ZM308 915 392 1047H540L541 1044L422 915Z"],\u01D9:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 755V872H330V755ZM418 755V872H537V755ZM194 1047H314L402 947L346 946L434 1047H554L442 915H307Z"],\u01DB:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 755V872H330V755ZM418 755V872H537V755ZM449 915H335L215 1044L217 1047H365Z"],\u01E6:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12ZM220 872H340L428 771L372 770L460 872H579L468 739H332Z"],\u01EA:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM510 -188Q483 -188 458 -180Q433 -171 417 -150Q400 -129 400 -94Q400 -57 417 -32Q433 -7 453 12H537V8Q525 -2 514 -22Q502 -41 502 -62Q502 -83 514 -99Q526 -115 553 -115H596V-174Q577 -181 553 -185Q528 -188 510 -188Z"],\u01FA:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM362 729Q316 729 285 757Q255 786 255 830Q255 874 285 903Q316 931 362 931Q409 931 440 903Q470 874 470 830Q470 786 440 757Q409 729 362 729ZM362 788Q382 788 394 800Q407 811 407 830Q407 848 394 860Q382 872 362 872Q343 872 330 860Q318 848 318 829Q318 811 330 799Q343 788 362 788ZM297 963 380 1095H528L530 1092L410 963Z"],\u01FC:[1004,"M-4 0 322 686H945V564H549L590 411H898V290H622L666 123H951V0H548L513 136H211L150 0ZM263 255H483L417 511Q416 517 414 523Q413 529 411 535Q410 541 408 546Q407 552 405 558H400Q398 552 395 546Q392 541 390 535Q388 529 385 523Q382 517 380 511ZM425 739 508 872H657L658 868L539 739Z"],\u01FE:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM49 -46 639 733H743L153 -46ZM331 739 414 872H563L564 868L444 739Z"],\u0200:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM421 739 310 868 312 872H456L530 739ZM227 739 116 868 117 872H262L336 739Z"],\u0202:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM200 738Q200 770 217 800Q234 831 270 851Q307 872 363 872Q421 872 457 851Q492 831 509 800Q525 770 525 738H441Q439 749 431 760Q422 771 406 779Q389 787 363 787Q338 787 321 779Q303 771 294 760Q286 749 284 738Z"],\u0204:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM412 739 301 868 302 872H446L521 739ZM218 739 107 868 108 872H252L327 739Z"],\u0206:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM191 738Q191 770 208 800Q225 831 261 851Q297 872 354 872Q412 872 447 851Q483 831 500 800Q516 770 516 738H432Q430 749 421 760Q413 771 396 779Q380 787 354 787Q328 787 311 779Q294 771 285 760Q276 749 275 738Z"],\u0208:[301,"M76 0V686H225V0ZM209 739 99 868 100 872H244L318 739ZM15 739 -96 868 -94 872H50L124 739Z"],\u020A:[301,"M76 0V686H225V0ZM-12 738Q-12 770 6 800Q23 831 59 851Q95 872 152 872Q210 872 245 851Q281 831 297 800Q314 770 314 738H229Q227 749 219 760Q210 771 194 779Q177 787 152 787Q126 787 109 779Q91 771 83 760Q74 749 73 738Z"],\u020C:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM455 739 345 868 346 872H490L564 739ZM261 739 150 868 152 872H296L370 739Z"],\u020E:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM234 738Q234 770 251 800Q268 831 305 851Q341 872 397 872Q455 872 491 851Q526 831 543 800Q560 770 560 738H475Q473 749 465 760Q457 771 440 779Q423 787 397 787Q372 787 355 779Q337 771 328 760Q320 749 318 738Z"],\u0210:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225ZM422 739 311 868 312 872H457L531 739ZM228 739 117 868 118 872H262L337 739Z"],\u0212:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225ZM201 738Q201 770 218 800Q235 831 271 851Q307 872 364 872Q422 872 458 851Q493 831 510 800Q526 770 526 738H442Q440 749 432 760Q423 771 407 779Q390 787 364 787Q339 787 321 779Q304 771 295 760Q286 749 285 738Z"],\u0214:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM433 739 322 868 323 872H468L542 739ZM239 739 128 868 129 872H273L348 739Z"],\u0216:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 738Q212 770 229 800Q246 831 282 851Q318 872 375 872Q433 872 469 851Q504 831 521 800Q537 770 537 738H453Q451 749 443 760Q434 771 418 779Q401 787 375 787Q350 787 332 779Q315 771 306 760Q297 749 296 738Z"],\u0218:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM271 -314V-260Q305 -260 320 -242Q336 -223 336 -196H277V-71H404V-169Q404 -222 387 -254Q370 -286 340 -300Q310 -314 271 -314Z"],\u021A:[641,"M245 0V561H25V686H616V561H395V0ZM251 -314V-260Q285 -260 300 -242Q316 -223 316 -196H257V-71H384V-169Q384 -222 367 -254Q350 -286 320 -300Q290 -314 251 -314Z"],\u022A:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM234 755V872H352V755ZM441 755V872H559V755ZM242 930V1017H550V930Z"],\u022C:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM217 753Q217 786 229 814Q240 842 263 859Q287 876 321 876Q349 876 373 867Q397 858 420 849Q443 840 467 840Q482 840 492 848Q501 856 504 876H575Q575 844 563 816Q552 788 529 770Q506 753 471 753Q444 753 420 762Q395 771 372 781Q350 790 326 790Q311 790 302 781Q292 772 289 753ZM242 923V1009H550V923Z"],\u0230:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM333 755V879H460V755ZM243 930V1017H550V930Z"],\u0232:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM197 755V841H505V755Z"],"\u0237":[264,"M61 -188Q47 -188 29 -186Q12 -184 -5 -180Q-22 -177 -33 -172V-81H17Q40 -81 52 -68Q64 -56 64 -32V526H203V-43Q203 -83 190 -116Q176 -149 146 -168Q115 -188 61 -188Z"],"\u02B9":[220,"M0 526 74 723H219L220 720L109 526Z"],"\u02BA":[409,"M0 526 74 723H219L220 720L109 526ZM189 526 263 723H407L409 720L298 526Z"],"\u02C7":[349,"M0 723H114L203 623L147 622L234 723H349L238 591H112Z"],"\u02C9":[478,"M0 585V686H478V585Z"],\u1E24:[754,"M76 0V686H225V414H529V686H678V0H529V288H225V0ZM313 -196V-76H440V-196Z"],\u1E62:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM277 -196V-76H404V-196Z"],\u1E6C:[641,"M245 0V561H25V686H616V561H395V0ZM257 -196V-76H384V-196Z"],\u1E80:[964,"M189 0 9 686H167L267 277Q270 268 273 251Q276 233 279 214Q282 195 284 180H289Q291 191 293 205Q294 219 297 232Q299 246 302 258Q304 270 305 277L398 686H576L671 277Q674 267 677 250Q680 233 683 214Q686 195 688 180H693Q695 191 698 204Q700 217 703 231Q705 244 708 256Q711 268 713 277L812 686H955L774 0H604L503 422Q500 436 496 454Q493 473 490 491Q487 509 485 523H481Q479 509 477 490Q474 471 471 453Q467 435 464 422L364 0ZM558 739H445L325 868L327 872H475Z"],\u1E82:[964,"M189 0 9 686H167L267 277Q270 268 273 251Q276 233 279 214Q282 195 284 180H289Q291 191 293 205Q294 219 297 232Q299 246 302 258Q304 270 305 277L398 686H576L671 277Q674 267 677 250Q680 233 683 214Q686 195 688 180H693Q695 191 698 204Q700 217 703 231Q705 244 708 256Q711 268 713 277L812 686H955L774 0H604L503 422Q500 436 496 454Q493 473 490 491Q487 509 485 523H481Q479 509 477 490Q474 471 471 453Q467 435 464 422L364 0ZM418 739 502 872H650L651 868L532 739Z"],\u1E84:[964,"M189 0 9 686H167L267 277Q270 268 273 251Q276 233 279 214Q282 195 284 180H289Q291 191 293 205Q294 219 297 232Q299 246 302 258Q304 270 305 277L398 686H576L671 277Q674 267 677 250Q680 233 683 214Q686 195 688 180H693Q695 191 698 204Q700 217 703 231Q705 244 708 256Q711 268 713 277L812 686H955L774 0H604L503 422Q500 436 496 454Q493 473 490 491Q487 509 485 523H481Q479 509 477 490Q474 471 471 453Q467 435 464 422L364 0ZM321 755V872H440V755ZM528 755V872H647V755Z"],"\u1E9E":[820,"M79 0V400Q79 497 120 564Q161 631 239 665Q317 698 427 698Q492 698 548 685Q603 672 644 647Q685 621 708 585Q731 548 731 502Q731 465 718 435Q706 405 685 384Q665 362 641 352V347Q698 332 731 291Q763 250 763 188Q763 135 737 92Q711 49 662 25Q614 0 545 0H313V122H520Q549 122 569 134Q589 145 600 163Q610 181 610 202Q610 226 598 242Q585 259 562 269Q538 279 504 279H313V398H494Q534 398 556 424Q578 451 578 485Q578 530 542 554Q506 579 431 579Q362 579 317 558Q272 538 250 497Q228 456 228 393V0Z"],\u1EF2:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM426 739H312L193 868L194 872H343Z"],\u1EF4:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM288 -196V-76H415V-196Z"],\u1EF6:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM319 739V795H331Q348 795 355 799Q362 803 362 813Q362 824 353 828Q345 831 329 831H270V876Q282 879 296 880Q311 882 326 883Q341 884 353 884Q370 884 389 881Q409 878 426 872Q443 865 454 853Q466 841 466 822Q466 803 454 790Q443 778 425 772Q407 766 386 764V739Z"],\u1EF8:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM173 753Q173 786 184 814Q195 842 218 859Q242 876 277 876Q304 876 328 867Q352 858 375 849Q398 840 422 840Q437 840 447 848Q456 856 459 876H530Q530 844 519 816Q507 788 484 770Q462 753 426 753Q399 753 375 762Q350 771 328 781Q305 790 281 790Q267 790 257 781Q247 772 244 753Z"],\u2113:[487,"M287 -12Q226 -12 186 11Q146 34 127 74Q108 114 107 166L56 129V219L106 259V499Q106 586 129 638Q153 690 192 713Q231 735 276 735Q323 735 354 716Q386 696 402 660Q418 624 418 575Q418 525 394 471Q369 417 325 362Q281 308 224 253L225 198Q225 139 249 113Q272 87 307 87Q335 87 361 99Q387 110 409 129V23Q381 5 351 -4Q321 -12 287 -12ZM224 362Q255 398 279 435Q303 472 316 508Q330 545 330 578Q330 612 319 632Q309 651 285 651Q270 651 256 637Q242 624 233 592Q224 560 224 505Z"]}},ar6:{u:1e3,g:{" ":[200,""],"-":[333,"M40 214V326H293V214Z"],".":[300,"M86 0V128H213V0Z"],0:[575,"M288 -12Q232 -12 188 4Q144 21 113 61Q82 101 66 170Q50 238 50 343Q50 448 66 516Q82 585 113 625Q144 665 188 682Q232 698 288 698Q344 698 388 682Q431 665 462 625Q493 585 509 516Q525 448 525 343Q525 238 509 170Q493 101 462 61Q431 21 388 4Q344 -12 288 -12ZM288 88Q335 88 358 114Q382 139 390 190Q399 240 399 315V367Q399 444 390 496Q382 547 358 572Q335 598 288 598Q242 598 218 572Q193 547 184 496Q176 446 176 370V318Q176 242 184 190Q193 139 218 114Q242 88 288 88Z"],1:[576,"M98 0V100H263V532H97V607Q127 610 168 622Q208 633 250 650Q292 667 326 686H386V100H538V0Z"],2:[576,"M51 0V33Q51 78 67 115Q83 152 110 182Q137 213 170 240Q204 268 238 293Q280 324 317 356Q354 387 377 424Q400 460 400 505Q400 526 390 547Q380 568 358 582Q335 596 297 596Q259 596 234 584Q209 571 196 548Q184 525 184 491V450H62Q61 455 60 465Q59 475 59 490Q59 564 92 610Q126 655 182 676Q237 698 302 698Q370 698 414 678Q457 658 482 627Q506 596 516 561Q525 526 525 497Q525 449 508 410Q492 370 463 336Q434 301 394 270Q355 238 310 206Q287 190 265 174Q243 158 226 142Q210 126 201 110H529V0Z"],3:[576,"M290 -12Q211 -12 156 14Q101 39 72 86Q44 132 44 194V209H168V191Q168 141 199 114Q230 88 286 88Q339 88 371 113Q403 138 403 193Q403 236 386 258Q368 281 340 290Q311 299 278 299H221V399H281Q311 399 336 410Q360 421 374 444Q389 467 389 502Q389 536 376 557Q363 578 340 588Q317 598 288 598Q257 598 233 588Q209 577 196 556Q183 534 183 501V485H59V510Q59 567 88 610Q117 652 168 675Q220 698 286 698Q354 698 406 676Q457 655 486 613Q515 571 515 510Q515 470 500 440Q486 411 461 391Q436 371 405 356V352Q458 336 494 294Q529 252 529 184Q529 123 498 79Q468 35 414 12Q360 -12 290 -12Z"],4:[577,"M333 0V153H31V253Q71 319 105 389Q139 459 167 536Q195 613 215 698H343Q330 645 310 589Q290 533 266 480Q242 427 218 382Q194 336 174 302Q153 269 141 253H333V426Q342 445 351 466Q360 488 368 510Q377 533 384 554Q391 576 397 596H455V253H540V153H455V0Z"],5:[575,"M287 -12Q215 -12 160 15Q106 42 76 92Q46 143 46 213H172Q172 175 186 146Q200 118 226 103Q252 88 287 88Q321 88 346 103Q371 118 386 148Q400 179 400 224Q400 266 386 294Q372 321 347 334Q322 348 290 348Q266 348 246 340Q226 332 211 320Q196 307 185 291L69 306L97 686H491V575H203L192 406Q206 416 224 425Q242 434 266 440Q291 446 323 446Q380 446 426 422Q472 398 499 349Q526 300 526 224Q526 149 497 96Q468 43 414 16Q361 -12 287 -12Z"],6:[576,"M303 -12Q244 -12 198 5Q151 22 118 60Q85 99 68 164Q51 228 51 323Q51 430 68 502Q84 574 116 617Q147 660 193 679Q239 698 298 698Q373 698 420 670Q467 641 489 593Q511 545 511 484H387Q387 520 378 546Q368 571 347 584Q326 598 293 598Q244 598 219 572Q194 545 186 496Q177 447 176 379Q182 387 202 402Q221 416 253 428Q285 440 326 440Q398 440 444 410Q490 381 512 330Q534 279 534 214Q534 145 504 94Q474 43 422 16Q370 -12 303 -12ZM297 88Q335 88 360 105Q384 122 396 151Q408 180 408 215Q408 252 396 280Q384 309 360 326Q335 342 297 342Q259 342 234 326Q209 309 197 280Q185 252 185 214Q185 179 197 150Q209 121 234 104Q259 88 297 88Z"],7:[576,"M147 0Q147 84 168 164Q188 245 223 319Q258 393 301 458Q344 523 389 575H46V686H536V606Q502 565 466 516Q430 467 396 412Q363 357 336 298Q310 239 294 176Q279 114 279 51V0Z"],8:[576,"M288 -12Q202 -12 148 15Q94 42 69 88Q44 133 44 188Q44 244 70 286Q97 329 155 352Q108 377 85 418Q62 458 62 507Q62 560 87 603Q112 646 162 672Q213 698 288 698Q363 698 413 672Q463 646 488 603Q514 560 514 507Q514 458 490 418Q467 377 420 352Q479 329 505 286Q531 244 531 188Q531 133 506 88Q481 42 428 15Q374 -12 288 -12ZM288 87Q345 87 375 116Q405 144 405 194Q405 245 375 273Q345 301 288 301Q231 301 200 273Q170 245 170 194Q170 144 200 116Q231 87 288 87ZM288 400Q336 400 364 426Q391 451 391 499Q391 546 364 572Q336 599 288 599Q239 599 212 572Q185 546 185 499Q185 451 212 426Q239 400 288 400Z"],9:[575,"M278 -12Q203 -12 156 16Q109 45 87 94Q65 142 65 202H189Q189 166 198 140Q208 115 229 102Q250 88 283 88Q332 88 356 114Q381 141 390 190Q398 240 399 307Q394 300 374 285Q355 270 324 258Q292 246 251 246Q179 246 133 276Q87 305 64 356Q42 408 42 472Q42 542 72 592Q102 643 154 670Q206 698 272 698Q331 698 378 681Q425 664 458 626Q491 587 508 522Q525 458 525 363Q525 257 508 184Q492 112 460 69Q429 26 383 7Q337 -12 278 -12ZM279 344Q317 344 342 360Q367 377 379 406Q391 435 391 472Q391 508 379 536Q367 565 342 582Q317 598 279 598Q241 598 216 581Q192 564 180 536Q168 507 168 471Q168 434 180 406Q192 377 216 360Q241 344 279 344Z"],A:[709,"M5 0 272 686H436L704 0H563L508 146H194L139 0ZM235 256H466L397 442Q393 452 388 468Q382 483 376 502Q370 520 364 539Q358 558 353 573H348Q342 553 334 527Q325 501 317 478Q309 455 304 442Z"],B:[706,"M76 0V686H450Q505 686 548 665Q592 644 617 606Q642 568 642 517Q642 478 627 446Q612 414 586 392Q561 371 529 360V356Q567 348 597 326Q627 303 644 268Q661 234 661 189Q661 125 632 83Q604 41 556 20Q509 0 450 0ZM206 111H433Q474 111 500 134Q527 156 527 204Q527 232 516 253Q505 274 482 286Q460 297 425 297H206ZM206 406H416Q446 406 466 417Q487 428 498 447Q508 466 508 489Q508 533 484 554Q461 575 423 575H206Z"],C:[721,"M378 -12Q273 -12 198 25Q124 62 84 140Q45 219 45 343Q45 524 133 611Q221 698 378 698Q463 698 532 669Q600 640 640 582Q681 523 681 433H548Q548 483 526 518Q505 552 467 570Q429 588 380 588Q312 588 267 562Q222 535 200 483Q179 431 179 354V332Q179 254 200 202Q222 150 266 124Q311 98 380 98Q432 98 471 116Q510 133 532 168Q553 202 553 252H681Q681 162 641 104Q601 45 532 16Q464 -12 378 -12Z"],D:[728,"M76 0V686H351Q455 686 529 649Q603 612 643 536Q683 461 683 343Q683 226 643 150Q603 74 529 37Q455 0 351 0ZM206 111H351Q399 111 436 125Q473 139 498 166Q523 194 536 236Q549 277 549 332V353Q549 409 536 450Q523 492 498 520Q473 547 436 561Q399 575 351 575H206Z"],E:[672,"M76 0V686H611V575H206V406H567V295H206V111H617V0Z"],F:[609,"M76 0V686H569V575H206V391H533V280H206V0Z"],G:[794,"M388 -12Q229 -12 141 74Q53 159 53 343Q53 464 94 542Q136 621 214 660Q293 698 403 698Q469 698 527 683Q585 668 630 638Q674 607 699 561Q724 515 724 452H590Q590 485 576 510Q561 536 536 554Q510 571 477 580Q444 588 407 588Q352 588 310 574Q269 559 242 530Q214 500 200 456Q187 412 187 353V332Q187 251 210 199Q233 147 280 122Q326 98 395 98Q454 98 498 116Q543 134 568 168Q594 203 594 253V260H375V368H724V0H631L620 76Q590 46 556 26Q522 7 481 -2Q440 -12 388 -12Z"],H:[732,"M76 0V686H206V407H526V686H656V0H526V295H206V0Z"],I:[282,"M76 0V686H206V0Z"],J:[585,"M275 -12Q199 -12 146 11Q92 34 64 78Q36 123 36 190V228H165V190Q165 145 192 122Q220 98 275 98Q328 98 355 134Q382 170 382 235V686H513V235Q513 153 485 98Q457 43 404 16Q351 -12 275 -12Z"],K:[695,"M76 0V686H206V368L510 686H669L403 408L674 0H520L315 317L206 221V0Z"],L:[570,"M76 0V686H206V113H550V0Z"],M:[844,"M76 0V686H281L389 304Q395 284 401 259Q407 234 412 211Q418 188 421 171H429Q431 186 435 208Q439 230 444 256Q450 281 457 305L565 686H768V0H638V347Q638 393 639 439Q640 485 642 518Q643 551 643 557H635Q633 548 625 518Q617 488 608 453Q599 418 592 393L479 0H359L246 392Q240 413 232 442Q225 472 218 503Q210 534 204 557H196Q197 530 198 492Q199 455 200 416Q201 378 201 347V0Z"],N:[732,"M76 0V686H200L493 281Q498 275 505 264Q512 254 518 244Q524 234 526 228H531Q531 242 531 255Q531 268 531 281V686H656V0H533L239 408Q231 420 220 438Q210 455 206 462H201Q201 449 201 436Q201 422 201 408V0Z"],O:[782,"M391 -12Q284 -12 206 26Q128 65 86 144Q45 223 45 343Q45 464 86 542Q128 621 206 660Q284 698 391 698Q499 698 576 660Q654 621 696 542Q737 464 737 343Q737 223 696 144Q654 65 576 26Q499 -12 391 -12ZM391 98Q443 98 482 113Q522 128 549 158Q576 187 590 230Q604 274 604 331V353Q604 411 590 455Q576 499 549 528Q522 558 482 573Q443 588 391 588Q339 588 300 573Q260 558 233 528Q206 499 192 455Q179 411 179 353V331Q179 274 192 230Q206 187 233 158Q260 128 300 113Q339 98 391 98Z"],P:[670,"M76 0V686H420Q496 686 546 659Q595 632 620 583Q645 534 645 466Q645 399 619 349Q593 299 542 272Q490 244 413 244H206V0ZM206 355H409Q459 355 486 384Q514 414 514 466Q514 501 502 525Q490 549 467 562Q444 575 409 575H206Z"],Q:[782,"M538 -130 424 -11Q416 -12 408 -12Q399 -12 391 -12Q284 -12 206 26Q128 65 86 144Q45 223 45 343Q45 464 86 542Q128 621 206 660Q284 698 391 698Q499 698 576 660Q654 621 696 542Q737 464 737 343Q737 216 690 136Q644 55 559 18L712 -130ZM391 98Q443 98 482 113Q522 128 549 158Q576 187 590 230Q604 274 604 331V353Q604 411 590 455Q576 499 549 528Q522 558 482 573Q443 588 391 588Q339 588 300 573Q260 558 233 528Q206 499 192 455Q179 411 179 353V331Q179 274 192 230Q206 187 233 158Q260 128 300 113Q339 98 391 98Z"],R:[717,"M76 0V686H437Q513 686 563 660Q613 634 638 586Q663 538 663 473Q663 406 633 354Q603 303 545 277L687 0H545L419 255H206V0ZM206 364H427Q477 364 504 393Q531 422 531 473Q531 506 519 528Q507 551 484 563Q461 575 427 575H206Z"],S:[667,"M332 -12Q275 -12 223 0Q171 13 131 40Q91 66 68 106Q45 145 45 199Q45 205 46 211Q46 217 46 220H177Q177 218 176 212Q176 207 176 203Q176 170 195 146Q214 123 250 110Q286 98 335 98Q368 98 394 102Q419 106 438 114Q456 121 468 132Q480 142 486 155Q491 168 491 183Q491 212 473 231Q455 250 424 263Q394 276 356 286Q317 297 276 308Q236 319 198 334Q159 350 128 372Q98 394 80 428Q62 461 62 508Q62 556 82 592Q103 628 140 652Q178 675 228 686Q278 698 337 698Q392 698 440 686Q489 675 526 650Q563 626 584 588Q605 551 605 499V487H476V497Q476 526 458 546Q441 566 410 577Q378 588 336 588Q291 588 259 580Q227 571 210 554Q193 538 193 514Q193 489 211 472Q229 455 260 443Q290 431 328 421Q367 411 408 400Q448 388 486 373Q525 358 556 336Q586 313 604 280Q622 247 622 201Q622 124 584 77Q547 30 482 9Q416 -12 332 -12Z"],T:[619,"M244 0V574H25V686H594V574H374V0Z"],U:[724,"M361 -12Q271 -12 206 17Q141 46 106 106Q72 165 72 254V686H202V258Q202 179 244 138Q285 98 361 98Q437 98 480 138Q522 179 522 258V686H652V254Q652 165 617 106Q582 46 517 17Q452 -12 361 -12Z"],V:[671,"M260 0 10 686H151L314 214Q318 204 322 191Q326 178 330 166Q334 155 337 146H342Q345 154 348 165Q352 176 356 188Q360 201 364 213L526 686H661L411 0Z"],W:[954,"M196 0 10 686H148L259 245Q262 235 265 218Q268 200 271 181Q274 162 276 147H281Q283 159 284 173Q286 187 288 201Q291 215 293 226Q295 238 296 245L399 686H566L669 245Q672 235 675 218Q678 200 681 181Q684 162 686 147H691Q693 158 696 172Q698 185 700 198Q703 212 706 224Q709 236 711 245L822 686H944L757 0H608L497 450Q494 464 490 482Q487 501 484 520Q482 538 480 552H476Q475 537 472 518Q470 498 467 480Q464 462 461 450L351 0Z"],X:[686,"M11 0 258 360 34 686H193L345 457H350L502 686H651L427 361L675 0H517L341 265H335L161 0Z"],Y:[677,"M274 0V279L10 686H160L341 396H346L525 686H667L404 279V0Z"],Z:[634,"M29 0V62L395 575H55V686H588V623L222 111H597V0Z"],"\xB7":[333,"M103 293V421H230V293Z"]}},cz:{u:1e3,g:{" ":[250,""],"&":[753,"M353 714Q391 714 427 706Q463 698 494 682Q524 667 541 643L511 510H502Q502 556 487 593Q473 631 444 654Q415 676 370 676Q318 676 284 641Q250 605 250 551Q250 491 293 438Q336 385 416 314Q438 296 464 272Q491 248 520 223Q549 198 575 176Q622 136 662 101Q703 66 739 42Q776 18 810 10L811 0Q778 -2 733 -3Q687 -4 636 9Q586 21 538 56Q508 79 477 104Q447 129 418 153Q390 177 366 197Q342 218 324 234Q266 285 221 332Q176 379 150 429Q124 479 124 538Q124 581 142 614Q160 647 192 669Q224 691 265 703Q306 714 353 714ZM669 340Q674 286 666 235Q658 184 637 140Q616 95 579 62Q542 28 488 9Q434 -10 362 -10Q312 -10 264 -2Q215 6 173 23Q130 40 97 67Q65 94 46 131Q28 169 28 219Q28 256 40 284Q51 313 71 335Q90 357 114 371Q137 386 161 396Q186 406 207 411L224 390Q212 380 200 365Q188 351 178 331Q168 312 162 287Q156 263 158 232Q159 183 178 145Q196 107 227 81Q258 55 299 42Q340 28 387 28Q440 28 479 50Q519 72 545 107Q571 142 583 184Q596 227 594 269Q592 310 575 345Q564 368 549 379Q533 391 512 391H497V401H719V391H705Q682 391 675 377Q667 363 669 340Z"],A:[715,"M356 718 672 6H524L309 558ZM141 73Q133 53 138 39Q143 25 155 18Q167 10 179 10H188V0H-22V10Q-22 10 -18 10Q-13 10 -13 10Q10 10 34 24Q59 39 75 73ZM356 718 361 613 112 3H44L302 596Q304 600 310 615Q317 631 325 651Q334 671 340 689Q346 708 347 718ZM473 250V212H172V250ZM498 73H642Q658 39 682 24Q707 10 730 10Q730 10 734 10Q738 10 738 10V0H451V10H460Q479 10 494 26Q509 43 498 73Z"],B:[645,"M157 700H307Q379 700 434 681Q488 663 518 625Q549 588 549 530Q549 486 532 454Q514 422 488 404Q461 386 430 381Q482 375 521 350Q561 325 583 285Q606 245 606 193Q606 132 573 88Q541 45 481 22Q421 0 340 0H238Q238 0 238 11Q239 21 239 32Q239 42 239 42H310Q357 42 392 60Q427 77 447 113Q466 149 466 203Q466 251 450 283Q434 316 407 335Q381 354 348 362Q315 370 281 370V379Q304 379 328 386Q352 392 372 408Q392 423 405 451Q417 478 417 520Q417 568 401 600Q385 631 355 646Q325 661 283 661H167Q167 662 164 671Q162 680 159 690Q157 700 157 700ZM247 700V0H125V700ZM128 73V0H48L48 10Q50 10 55 10Q60 10 61 10Q87 10 106 28Q124 47 125 73ZM128 627H125Q124 653 106 672Q87 690 61 690Q60 690 55 690Q50 690 48 690L48 700H128Z"],C:[773,"M718 292 720 125Q697 86 659 55Q621 23 567 5Q512 -14 439 -14Q323 -13 235 31Q147 75 98 156Q50 238 50 351Q50 462 98 544Q146 625 234 670Q322 714 443 714Q521 714 583 697Q645 679 688 655L696 494H687Q662 589 598 632Q535 676 450 676Q368 676 308 636Q249 597 216 524Q184 452 184 353Q184 254 215 180Q247 107 304 67Q362 26 439 24Q514 24 570 50Q625 75 661 134Q696 193 710 292Z"],D:[821,"M403 700Q517 700 601 657Q686 615 732 536Q778 457 778 350Q778 243 732 164Q686 86 601 43Q517 0 403 0H173L172 38Q191 38 219 38Q248 38 278 38Q309 38 336 38Q362 38 379 38Q395 38 395 38Q472 38 527 76Q583 115 614 185Q645 255 645 350Q645 445 614 515Q583 585 527 624Q471 662 395 662Q395 662 378 662Q360 662 333 662Q305 662 273 662Q241 662 212 662Q182 662 162 662V700ZM247 700V0H125V700ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q125 653 106 672Q87 690 61 690Q61 690 55 690Q49 690 49 690L48 700H128Z"],E:[613,"M247 700V0H125V700ZM512 39 529 0H244V39ZM474 364V326H244V364ZM521 700V661H244V700ZM582 190 532 0H345L381 39Q432 39 469 58Q506 76 531 110Q556 145 572 190ZM474 328V242H464V253Q464 284 443 305Q422 326 391 326V328ZM474 448V362H391V364Q422 365 443 386Q464 407 464 438V448ZM521 664V560H511V574Q511 612 487 637Q463 661 423 662V664ZM521 718V689L399 700Q421 700 445 703Q470 706 491 710Q512 714 521 718ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 106 672Q87 690 61 690Q61 690 55 690Q48 690 48 690L48 700H128Z"],F:[577,"M247 700V0H125V700ZM474 364V326H244V364ZM521 700V661H244V700ZM474 328V242H464V253Q464 284 443 305Q422 326 391 326V328ZM474 448V362H391V364Q422 365 443 386Q464 407 464 438V448ZM521 664V567H511V580Q511 616 488 638Q466 661 429 661V664ZM521 718V689L399 700Q421 700 445 703Q470 706 491 710Q512 714 521 718ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 106 672Q87 690 61 690Q61 690 55 690Q48 690 48 690L48 700H128ZM244 73H247Q248 47 266 28Q285 10 311 10Q311 10 317 10Q323 10 324 10V0H244Z"],G:[824,"M739 280V115Q716 85 671 55Q627 25 564 6Q501 -14 421 -14Q311 -13 227 31Q143 76 97 158Q50 239 50 351Q50 461 96 543Q142 625 227 669Q312 714 425 714Q480 714 530 706Q579 698 621 685Q662 671 691 655L699 494H690Q672 559 637 598Q601 638 552 657Q503 676 446 676Q363 676 305 636Q246 595 215 522Q184 448 184 347Q184 249 213 177Q243 104 298 64Q354 25 430 24Q470 24 506 35Q542 46 572 68Q601 89 618 119L619 280Q619 325 568 325H552V335H804V325H789Q737 325 739 280Z"],H:[845,"M721 700V0H599V700ZM247 700V0H125V700ZM608 367V329H237V367ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 105 672Q87 690 61 690Q61 690 54 690Q48 690 48 690V700H128ZM244 73H247Q248 47 266 28Q285 10 311 10Q311 10 317 10Q323 10 324 10V0H244ZM244 627V700H324V690Q323 690 317 690Q311 690 311 690Q285 690 266 672Q248 653 247 627ZM602 73V0H522V10Q523 10 529 10Q535 10 535 10Q561 10 580 28Q599 47 599 73ZM602 627H599Q599 653 580 672Q561 690 535 690Q535 690 529 690Q523 690 522 690V700H602ZM718 73H721Q722 47 740 28Q759 10 785 10Q785 10 791 10Q798 10 798 10V0H718ZM718 627V700H798V690Q798 690 791 690Q785 690 785 690Q759 690 740 672Q722 653 721 627Z"],I:[370,"M247 700V0H125V700ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 105 672Q87 690 61 690Q61 690 54 690Q48 690 48 690V700H128ZM244 73H247Q248 47 266 28Q285 10 311 10Q311 10 317 10Q323 10 324 10V0H244ZM244 627V700H324V690Q323 690 317 690Q311 690 311 690Q285 690 266 672Q248 653 247 627Z"],J:[364,"M249 700V20Q249 -31 229 -72Q210 -114 177 -144Q143 -173 100 -188Q57 -203 10 -200V-191Q49 -175 75 -142Q101 -108 114 -65Q127 -22 127 23V700ZM130 627H127Q126 653 107 672Q89 690 63 690Q63 690 56 690Q50 690 50 690V700H130ZM246 627V700H326V690Q326 690 319 690Q313 690 313 690Q287 690 268 672Q250 653 249 627Z"],K:[724,"M372 415 641 65Q663 38 687 25Q710 11 741 10V0H672Q661 0 638 1Q615 3 586 9Q558 16 529 31Q500 46 478 74Q475 79 459 99Q444 120 421 149Q398 179 374 211Q349 244 328 272Q306 300 292 318Q279 336 279 336ZM635 693 335 340 279 336 554 693ZM705 700V691H701Q668 691 639 678Q611 665 591 642L516 644Q528 661 520 676Q512 691 492 691H482V700H701ZM247 700V0H125V700ZM128 73V0H48V10Q49 10 55 10Q60 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 105 672Q87 690 61 690Q60 690 55 690Q49 690 48 690V700H128ZM244 73H247Q248 47 266 28Q285 10 311 10Q311 10 317 10Q323 10 324 10V0H244ZM244 627V700H324V690Q323 690 317 690Q311 690 311 690Q285 690 266 672Q248 653 247 627Z"],L:[598,"M247 700V0H125V700ZM512 39 529 0H244V39ZM582 190 532 0H345L381 39Q432 39 469 58Q506 76 531 110Q556 145 572 190ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 105 672Q87 690 61 690Q61 690 54 690Q48 690 48 690V700H128ZM244 627V700H324V690Q323 690 317 690Q311 690 311 690Q285 690 266 672Q248 653 247 627Z"],M:[946,"M767 714 775 619 493 90Q493 90 484 72Q475 55 466 30Q457 5 456 -18H446L415 61ZM110 73V0H-1V10Q0 10 7 10Q15 10 15 10Q42 10 63 26Q84 43 88 73ZM149 57Q149 56 149 55Q149 54 149 52Q149 36 160 22Q172 9 188 9H203V0H142V57ZM168 714H178L208 627L143 0H79ZM178 714 492 148 446 -18 154 519ZM776 714 868 0H735L683 508L767 714ZM837 73H859Q864 43 884 26Q905 10 932 10Q932 10 939 10Q947 10 948 10V0H837ZM729 57H736V0H675V9H690Q707 9 718 22Q729 36 729 52Q729 54 729 55Q729 56 729 57Z"],N:[857,"M114 715 733 103 744 -14 125 597ZM118 71V0H35V10Q35 10 44 10Q53 10 54 10Q79 10 97 28Q115 46 115 71ZM226 71Q226 46 244 28Q262 10 287 10Q288 10 297 10Q306 10 306 10V0H223V71ZM114 715 225 594 226 0H115V590Q115 644 110 680Q104 715 104 715ZM742 700V114Q742 78 745 49Q748 20 750 3Q753 -14 753 -14H744L633 111V700ZM822 700V690Q822 690 813 690Q804 690 804 690Q779 690 761 672Q743 655 742 629H739V700ZM552 700H635V629H633Q632 655 614 672Q597 690 571 690Q571 690 562 690Q553 690 552 690Z"],O:[865,"M438 714Q553 714 639 669Q726 625 773 543Q820 461 820 350Q820 239 773 157Q726 75 639 31Q553 -14 438 -14Q322 -14 236 31Q150 75 103 157Q56 239 56 350Q56 461 103 543Q150 625 236 669Q322 714 438 714ZM438 24Q513 24 569 64Q624 104 654 177Q685 250 685 350Q685 450 654 523Q624 596 569 636Q513 676 438 676Q363 676 307 636Q252 596 222 523Q191 450 191 350Q191 250 222 177Q252 104 307 64Q363 24 438 24Z"],P:[630,"M236 700H359Q438 700 489 676Q541 651 567 608Q593 565 594 508Q595 458 576 418Q558 378 526 351Q493 324 453 312Q412 299 368 304Q324 310 283 335V345Q283 345 297 344Q310 343 332 347Q354 350 378 360Q403 371 424 394Q445 418 456 457Q460 470 461 486Q463 502 462 517Q461 583 427 622Q393 662 331 662H246Q246 662 243 671Q241 681 238 690Q236 700 236 700ZM249 700V0H127V700ZM130 73V0H50V10Q51 10 57 10Q62 10 63 10Q89 10 107 28Q126 47 127 73ZM130 627H127Q127 653 108 672Q89 690 63 690Q62 690 57 690Q52 690 51 690L50 700H130ZM246 73H249Q250 47 268 28Q287 10 313 10Q313 10 319 10Q325 10 326 10V0H246Z"],Q:[867,"M426 -14 410 21Q455 18 496 12Q537 5 578 -5Q619 -16 663 -31Q708 -46 758 -66Q809 -85 870 -110Q934 -135 999 -147Q1065 -159 1127 -155Q1189 -152 1244 -132Q1299 -113 1342 -76L1347 -80Q1343 -118 1316 -154Q1289 -191 1242 -219Q1196 -247 1132 -259Q1069 -271 992 -259Q915 -248 826 -206Q774 -180 724 -150Q673 -119 623 -90Q573 -62 524 -41Q475 -20 426 -14ZM434 714Q549 714 635 669Q720 625 768 543Q815 461 815 350Q815 239 768 157Q720 75 634 31Q548 -14 434 -14Q318 -14 232 31Q147 75 99 157Q52 239 52 350Q52 461 99 543Q147 625 232 669Q318 714 434 714ZM434 24Q509 24 565 64Q620 104 651 177Q681 250 681 350Q681 450 651 523Q620 596 565 636Q509 676 434 676Q358 676 303 636Q247 596 216 523Q186 450 186 350Q186 250 217 177Q247 104 303 64Q359 24 434 24Z"],R:[724,"M236 700H369Q414 700 455 689Q495 678 526 655Q557 632 574 597Q592 561 592 512Q592 468 573 425Q554 382 517 354Q480 325 426 321Q453 312 478 287Q502 263 518 239Q519 238 531 220Q542 203 559 178Q576 153 595 128Q613 103 627 86Q649 60 667 44Q686 27 707 19Q728 10 755 10V0H672Q620 0 580 11Q539 22 509 44Q479 66 457 99Q451 108 440 127Q429 145 416 168Q403 191 391 212Q378 234 370 251Q361 268 358 275Q342 304 323 322Q304 340 282 342V352Q284 352 295 352Q306 351 320 352Q347 353 374 362Q402 371 424 395Q446 420 456 464Q458 473 460 487Q462 501 461 516Q458 586 425 622Q392 658 341 660Q322 661 301 661Q280 660 265 660Q249 660 246 660Q246 661 243 671Q241 681 238 690Q236 700 236 700ZM249 700V0H127V700ZM130 73V0H50V10Q51 10 57 10Q62 10 63 10Q89 10 107 28Q126 47 127 73ZM130 627H127Q126 653 107 672Q89 690 63 690Q62 690 57 690Q51 690 50 690V700H130ZM246 73H249Q249 47 268 28Q287 10 313 10Q314 10 319 10Q325 10 325 10V0H246Z"],S:[544,"M268 714Q287 714 313 712Q339 710 365 706Q392 703 413 700Q434 696 442 692L434 565H424Q424 616 388 646Q351 676 293 676Q235 676 201 646Q166 616 165 573Q163 548 180 524Q196 501 224 481L417 338Q458 311 477 272Q496 234 494 186Q491 94 427 40Q364 -14 255 -14Q218 -14 179 -7Q141 -1 109 13Q77 26 58 45Q52 65 53 94Q54 122 61 153Q68 183 78 204H87Q83 153 104 111Q125 70 166 46Q206 23 261 24Q323 26 360 59Q398 92 398 144Q398 174 382 198Q366 223 332 243L151 380Q105 410 86 452Q66 495 69 541Q72 589 96 629Q120 668 164 691Q207 714 268 714ZM443 704 442 683H338V704Z"],T:[650,"M387 697V0H265V697ZM635 701V663H16V701ZM635 666V561L625 562V575Q625 614 601 638Q577 662 538 663V666ZM635 719V690L513 701Q535 701 560 704Q584 707 605 711Q626 715 635 719ZM268 73V0H188V10Q188 10 194 10Q201 10 201 10Q227 10 245 28Q264 47 265 73ZM384 73H387Q388 47 406 28Q425 10 451 10Q451 10 457 10Q464 10 464 10V0H384ZM113 666V663Q74 662 50 638Q26 614 26 575V562L16 561V666ZM16 719Q26 715 46 711Q67 707 92 704Q117 701 138 701L16 690Z"],U:[809,"M233 700V260Q233 189 257 136Q282 83 327 54Q372 25 432 25Q496 25 542 52Q588 80 614 130Q639 179 639 247V700H702V251Q702 171 668 111Q634 52 571 19Q507 -14 420 -14Q322 -14 252 18Q183 51 147 110Q111 170 111 250V700ZM114 700V640H111Q111 662 95 676Q80 690 58 690Q58 690 50 690Q42 690 42 690V700ZM302 700V690Q302 690 294 690Q286 690 286 690Q264 690 248 676Q233 662 233 640H231V700ZM642 700V640H639Q639 662 624 676Q608 690 586 690Q586 690 578 690Q570 690 570 690V700ZM771 700V690Q771 690 763 690Q755 690 755 690Q733 690 718 676Q702 662 702 640H700V700Z"],V:[732,"M368 -18 44 694H191L415 142ZM368 -18 362 87 620 697H689L422 104Q420 100 413 85Q406 69 398 49Q390 29 384 11Q378 -8 377 -18ZM591 628Q603 658 588 674Q573 690 553 690H544V700H754V690Q754 690 750 690Q745 690 745 690Q723 690 698 676Q673 661 657 627ZM219 628 74 627Q58 661 34 676Q9 690 -14 690Q-14 690 -18 690Q-22 690 -22 690V700H265V690H256Q237 690 223 674Q208 658 219 628Z"],W:[975,"M46 694H181L350 194L304 -16ZM528 716 543 623 337 95Q337 95 331 78Q325 61 320 35Q314 10 313 -16H304L280 93L519 716ZM528 715 745 195 706 -16 471 546ZM922 694 734 95Q734 95 729 77Q724 59 719 34Q715 8 715 -16H706L683 83L857 694ZM838 628Q846 658 833 674Q820 690 800 690H791V700H997V690Q997 690 993 690Q989 690 989 690Q966 690 939 676Q912 661 901 628ZM205 628H70Q57 661 31 676Q5 690 -18 690Q-18 690 -22 690Q-26 690 -26 690V700H251V690H242Q223 690 209 674Q194 658 205 628Z"],X:[707,"M207 700 657 1H512L64 700ZM173 72Q164 58 168 44Q172 29 183 20Q195 10 208 10Q208 10 215 10Q221 10 221 10V0H-19V10H-5Q27 10 53 28Q79 46 96 69ZM302 365 342 326 126 1H48ZM467 72 613 68Q629 45 656 28Q683 10 714 10H728V0H420V10Q420 10 426 10Q432 10 432 10Q453 10 466 30Q480 50 467 72ZM300 700V690Q300 690 294 690Q288 690 288 690Q275 690 263 680Q252 671 248 656Q245 642 253 628L108 631Q92 654 66 672Q39 690 7 690H-7V700ZM633 700 393 345 355 386 555 700ZM701 700V690H687Q656 690 629 672Q603 654 586 631L509 628Q518 642 514 656Q510 671 499 680Q488 690 474 690Q474 690 468 690Q462 690 462 690L462 700Z"],Y:[689,"M192 699 394 329 285 308 49 699ZM402 322V0H280V322ZM569 699H641L393 302L347 312ZM528 628Q536 642 532 656Q528 671 517 680Q507 690 493 690Q493 690 487 690Q481 690 481 690V700H714V690H700Q669 690 641 672Q614 654 599 631ZM231 628 90 631Q76 654 49 672Q22 690 -10 690H-24V700H279V690Q279 690 272 690Q266 690 266 690Q244 690 232 670Q221 649 231 628ZM283 73V0H203V10Q203 10 209 10Q215 10 216 10Q242 10 261 28Q279 47 280 73ZM399 73H402Q402 47 421 28Q440 10 466 10Q466 10 472 10Q478 10 478 10V0H399Z"],Z:[658,"M597 714Q597 714 597 710Q597 705 597 705L185 0H50V9L434 663H64V701H491Q511 701 533 703Q556 705 573 708Q591 711 597 714ZM591 38 585 0H118V38ZM628 186 593 0H427L438 30L452 38Q515 38 557 79Q600 120 618 186ZM161 663Q122 662 98 638Q74 614 74 575V561H64V666H161ZM64 719Q74 715 94 711Q115 707 140 704Q165 701 186 701L64 690Z"],"\xB7":[202,"M101 289Q75 289 56 307Q38 326 38 352Q38 379 56 397Q75 415 101 415Q128 415 146 397Q164 379 164 352Q164 326 146 307Q128 289 101 289Z"]}}};var xn=Math.PI*2,Ld='"Cinzel","Trajan Pro",Georgia,"Times New Roman",serif',Fi='Archivo,"Helvetica Neue",Arial,sans-serif',ei=3.37,pi=2.125,jc=.07,pl=.135,qs=.014,jm=.012,gn=jc/2,Bt=2048,fi=1292,Hn=.7,Kt=.78,bn=.665,Ui=-1.5,$c=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),rs=(i,e)=>i?1-Math.exp(-i*e):1,Jc=i=>(i+ei/2)/ei*Bt,Xs=i=>(pi/2-i)/pi*fi,hl=i=>i/ei*Bt,Vi={club:{key:"club",name:"ChronoClub",word:"CHRONOCLUB",lines:["CHRONO","CLUB"],tier:"MEMBER",prefix:"CC",finish:"Brushed steel"},plus:{key:"plus",name:"Chrono Plus",word:"CHRONO PLUS",lines:["CHRONO","PLUS"],tier:"OWNER",prefix:"CP",finish:"Black lacquer and gold"}};function Kc(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d");return n.scale(i/Bt,e/fi),[t,n]}function e3(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function os(i,e){let t=new Zn(i);return e&&(t.colorSpace=Lt),t.anisotropy=8,t.needsUpdate=!0,t}function Vn(i,e,t,n,s,r="left",a=0){let o=[...e],l=o.map(u=>i.measureText(u).width),c=l.reduce((u,p)=>u+p,0)+s*(o.length-1),h=1;a&&c>a&&(h=a/c),i.save(),i.textAlign="left",i.translate(r==="right"?t-c*h:r==="center"?t-c*h/2:t,n),i.scale(h,1);let d=0;return o.forEach((u,p)=>{i.fillText(u,d,0),d+=l[p]+s}),i.restore(),c*h}var t3=(i,e,t,n)=>s=>{let r=s.createLinearGradient(i,e,t,n);return r.addColorStop(0,"#f3d58a"),r.addColorStop(.35,"#cfa24a"),r.addColorStop(.62,"#ecca78"),r.addColorStop(1,"#a67c2c"),r};function Td(i){let e=Math.round(i*fi/Bt),t=Math.max(512,i>>1),n=Math.round(t*fi/Bt),[s,r]=Kc(i,e),[a,o]=Kc(t,n),[l,c]=Kc(t,n);return{cC:s,cO:a,cB:l,gC:r,gO:o,gB:c,put:(d,u,p,x,f,g)=>{if(u!=null){r.save();let m=typeof u=="function"?u(r):u;r.fillStyle=m,r.strokeStyle=m,d(r,"c"),r.restore()}if(p!=null){o.save();let m=`rgb(0,${Math.round(p*255)},${Math.round(x*255)})`;o.fillStyle=m,o.strokeStyle=m,d(o,"o"),o.restore()}if(f!=null){c.save();let m=Math.round(f*255),T=`rgb(${m},${m},${m})`;c.fillStyle=T,c.strokeStyle=T,g&&(c.filter=`blur(${g}px)`),d(c,"b"),c.restore()}}}}function n3(i,e){let t=e3(e==="plus"?77:31);if(e==="club"){i.put(n=>n.fillRect(0,0,Bt,fi),n=>{let s=n.createLinearGradient(0,0,Bt,fi);return s.addColorStop(0,"#93979e"),s.addColorStop(.5,"#7f848b"),s.addColorStop(1,"#8c9097"),s},.44,1,.5);for(let n=0;n<2600;n++){let s=t()*fi,r=t()*Bt*.6-100,a=300+t()*1700,o=t(),l=.6+t()*1.6;i.gC.fillStyle=o>.5?`rgba(255,255,255,${.02+t()*.05})`:`rgba(20,24,30,${.02+t()*.05})`,i.gC.fillRect(r,s,a,l),i.gO.fillStyle=`rgba(0,${o>.5?60:130},255,${.1+t()*.16})`,i.gO.fillRect(r,s,a,l+.6),i.gB.fillStyle=`rgba(${o>.5?150:106},${o>.5?150:106},${o>.5?150:106},${.25+t()*.3})`,i.gB.fillRect(r,s,a,l)}}else{i.put(l=>l.fillRect(0,0,Bt,fi),l=>{let c=l.createLinearGradient(0,0,Bt,fi);return c.addColorStop(0,"#0b0b0d"),c.addColorStop(1,"#050506"),c},.62,0,.5);let n=26,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d");for(let l=0;l<n;l++)for(let c=0;c<n;c++){let h=1-Math.max(Math.abs(c-n/2+.5),Math.abs(l-n/2+.5))/(n/2),d=Math.round(104+60*h);r.fillStyle=`rgb(${d},${d},${d})`,r.fillRect(c,l,1,1)}i.gB.save(),i.gB.rotate(Math.PI/4),i.gB.fillStyle=i.gB.createPattern(s,"repeat"),i.gB.fillRect(-Bt,-Bt*2,Bt*4,Bt*4),i.gB.restore();let a=document.createElement("canvas");a.width=a.height=n;let o=a.getContext("2d");for(let l=0;l<n;l++)for(let c=0;c<n;c++){let h=1-Math.max(Math.abs(c-n/2+.5),Math.abs(l-n/2+.5))/(n/2);o.fillStyle=`rgba(255,255,255,${.035*h})`,o.fillRect(c,l,1,1)}i.gC.save(),i.gC.rotate(Math.PI/4),i.gC.fillStyle=i.gC.createPattern(a,"repeat"),i.gC.fillRect(-Bt,-Bt*2,Bt*4,Bt*4),i.gC.restore()}}function Ed(i,e,t,n){let s=i.gC;s.save(),s.filter=`blur(${t}px)`,s.globalAlpha=n,s.fillStyle=s.strokeStyle="#000",s.translate(3,5),e(s),s.restore()}function wd(i,e,t){n3(i,e);let n=e==="plus",s=n?.75:.42,r=Jc(t?-Hn:Hn),a=Xs(0);if(Ed(i,o=>{o.lineWidth=hl(.09),o.beginPath(),o.arc(r,a,hl(Kt+.005),0,xn),o.stroke()},16,s),!t)Ed(i,o=>{o.textBaseline="alphabetic",o.font=`600 ${hl(.215)}px ${Ld}`,Vi[e].lines.forEach((l,c)=>Vn(o,l,Jc(Ui),Xs(.03-c*.275),hl(.215*.06)))},7,s*.8);else{let o=n?t3(100,80,1900,1250):"#0c0d10";i.put(l=>{l.textBaseline="alphabetic",l.font=`500 37px ${Fi}`;let c=Jc(.2);Vn(l,"+1 (520) 728-4553",c,Xs(.26),3),Vn(l,"info@meridianchrono.com",c,Xs(.14),2),Vn(l,"meridianchrono.com/club",c,Xs(.02),2),l.font=`400 25px ${Fi}`,(n?["Issued to owners of a watch bought from","Meridian Chrono Group. Quote your number for","first call, Chrono Credit and care."]:["Free membership. Quote your number for","first look at new arrivals and your","first-purchase credit."]).forEach((h,d)=>l.fillText(h,c,Xs(-.17)+d*37))},o,n?.2:.5,n?1:.2,n?.62:.4,.4)}}function i3(i,e){let t=i==="plus",n=()=>{let m=document.createElement("canvas");m.width=m.height=e;let T=m.getContext("2d");return T.scale(e/1e3,e/1e3),[m,T]},[s,r]=n(),[a,o]=n(),[l,c]=n(),h=500,d=500,u=m=>[r,o,c].forEach((T,R)=>m(T,R));r.fillStyle=t?"#0d0d10":"#12284f",r.fillRect(0,0,1e3,1e3),o.fillStyle="rgb(0,92,255)",o.fillRect(0,0,1e3,1e3),c.fillStyle="rgb(128,128,128)",c.fillRect(0,0,1e3,1e3);let p=240;for(let m=0;m<p;m++){let T=m/p*xn,R=(m+1)/p*xn,y=m%2===0;u((C,Q)=>{C.fillStyle=Q===0?y?t?"rgba(255,240,205,.05)":"rgba(255,255,255,.07)":"rgba(0,0,0,.16)":Q===1?`rgb(0,${y?84:132},255)`:y?"rgb(162,162,162)":"rgb(94,94,94)",C.beginPath(),C.moveTo(h+Math.cos(T)*30,h+Math.sin(T)*30),C.lineTo(h+Math.cos(T)*d,h+Math.sin(T)*d),C.lineTo(h+Math.cos(R)*d,h+Math.sin(R)*d),C.lineTo(h+Math.cos(R)*30,h+Math.sin(R)*30),C.closePath(),C.fill()})}{let m=r.createRadialGradient(h,h,d*.55,h,h,d);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(.86,"rgba(0,0,0,.12)"),m.addColorStop(1,"rgba(0,0,0,.6)"),r.fillStyle=m,r.fillRect(0,0,1e3,1e3)}let x=t?"#e7c983":"#e9ebef",f=m=>{r.save(),r.fillStyle=r.strokeStyle=x,m(r),r.restore(),o.save(),o.fillStyle=o.strokeStyle=t?"rgb(0,60,255)":"rgb(0,150,40)",m(o),o.restore(),c.save(),c.fillStyle=c.strokeStyle="rgb(150,150,150)",m(c),c.restore()};f(m=>{m.lineWidth=2.2,m.beginPath(),m.arc(h,h,d*.945,0,xn),m.stroke();for(let T=0;T<60;T++){if(T%5===0)continue;let R=T/60*xn;m.lineWidth=2.4,m.beginPath(),m.moveTo(h+Math.cos(R)*d*.9,h+Math.sin(R)*d*.9),m.lineTo(h+Math.cos(R)*d*.945,h+Math.sin(R)*d*.945),m.stroke()}}),f(m=>{m.textAlign="center",m.textBaseline="middle",m.font=`600 44px ${Ld}`,Vn(m,"MERIDIAN",h,h-188,7,"center"),m.font=`600 17px ${Fi}`,Vn(m,"CHRONO GROUP",h,h-150,7,"center"),m.font=`600 19px ${Fi}`,Vn(m,Vi[i].word,h,h+196,8,"center"),m.font=`500 14px ${Fi}`,Vn(m,Vi[i].tier,h,h+226,7,"center")});let g=os(a);return new wi({map:os(s,!0),roughnessMap:g,metalnessMap:g,bumpMap:os(l),bumpScale:1.5,roughness:1,metalness:1,envMapIntensity:t?.8:.72})}var s3=new ll,ul={},Id=i=>{let e=[];return s3.parse(`<svg xmlns="http://www.w3.org/2000/svg">${i}</svg>`).paths.forEach(t=>e.push(...t.toShapes())),e},r3=i=>{let e=i.index?i.toNonIndexed():i;return e.clearGroups(),e.attributes.uv||e.setAttribute("uv",new Ke(new Float32Array(e.attributes.position.count*2),2)),e},Un=i=>(i=i.filter(Boolean).map(r3),i.length?i.length===1?i[0]:sl(i,!1):null);function Ys(i,e,t,n){let s=new Ti(i,{depth:Math.max(e-t,1e-4),bevelEnabled:t>0,bevelThickness:t,bevelSize:t*.75,bevelOffset:-t*.75,bevelSegments:1,curveSegments:n});return s.translate(0,0,0),s}function Pd(i,e,t,n,s){let r=i+e+"|"+t+"|"+n+"|"+s;if(ul[r]!==void 0)return ul[r];let a=cl[i].g[e];return!a||!a[1]?ul[r]=null:ul[r]=Ys(Id(`<path d="${a[1]}"/>`),t,n,s)}var Qd=(i,e="ar")=>[...i].every(t=>t===" "||cl[e].g[t]);function Nd(i,e,t,n){let s=cl[e],r=(n.track||0)*s.u,a=[],o=0;for(let h of i){let d=s.g[h];if(!d){o+=s.u*.3+r;continue}a.push([h,o,d[0]]),o+=d[0]+r}let l=Math.max(0,o-r),c=t/s.u;return n.maxW&&l*c>n.maxW&&(c=n.maxW/l),{it:a,w:l,k:c,q:h=>Math.max(2,Math.round(h/c/2)*2)}}function as(i,e,t,n={}){let s=Nd(i,e,t,n),r=s.q(n.depth||.008),a=s.q(n.bevel===void 0?.0022:n.bevel),o=[];for(let[h,d]of s.it){let u=Pd(e,h,r,a,n.curve||4);u&&o.push(u.clone().translate(d,0,0))}let l=Un(o);if(!l)return null;l.scale(s.k,s.k,s.k);let c=s.w*s.k;return l.translate((n.x||0)-(n.align==="right"?c:n.align==="center"?c/2:0),n.y||0,n.z||0),l.userData.w=c,l}function Ad(i,e,t,n,s={}){let r=Nd(i,e,t,s),a=r.q(s.depth||.008),o=r.q(s.bevel===void 0?.002:s.bevel),l=[],c=r.w*r.k/n,h=!!s.bottom;for(let[u,p,x]of r.it){let f=Pd(e,u,a,o,s.curve||4);if(!f)continue;let g=-c/2+(p+x/2)*r.k/n,m=f.clone().translate(-x/2,0,0).scale(r.k,r.k,r.k);m.translate(0,h?-n:n,0).rotateZ(h?g:-g),l.push(m)}let d=Un(l);return d&&d.translate(s.x||0,s.y||0,s.z||0),d}var a3='<path d="M183 44h34v5h-34z"/><path d="M183.5 41.5L179 25l9.5 7.5L194 20l6 10.5L206 20l5.5 12.5L221 25l-4.5 16.5z"/><circle cx="200" cy="17.5" r="2.2"/>';function Rd(i,e,t,n,s=4){let r=Id(`<g transform="scale(1,-1)">${i}</g>`);if(!r.length)return null;let a=new Ci;r.forEach(c=>c.getPoints(4).forEach(h=>a.expandByPoint(h)));let o=e/(a.max.x-a.min.x),l=Ys(r,t/o,n/o,s);return l.translate(-(a.min.x+a.max.x)/2,-(a.min.y+a.max.y)/2,0).scale(o,o,o),l.userData.h=(a.max.y-a.min.y)*o,l}function ml(i,e,t,n=Ht){let s=new n,r=-i/2,a=-e/2;return s.moveTo(r+t,a),s.lineTo(r+i-t,a),s.absarc(r+i-t,a+t,t,-Math.PI/2,0,!1),s.lineTo(r+i,a+e-t),s.absarc(r+i-t,a+e-t,t,0,Math.PI/2,!1),s.lineTo(r+t,a+e),s.absarc(r+t,a+e-t,t,Math.PI/2,Math.PI,!1),s.lineTo(r,a+t),s.absarc(r+t,a+t,t,Math.PI,Math.PI*1.5,!1),s}function o3(){let i=qs+jm,e=new Rr(ml(ei-2*i,pi-2*i,pl-i),20),t=e.attributes.position,n=e.attributes.uv;for(let s=0;s<t.count;s++)n.setXY(s,(t.getX(s)+ei/2)/ei,(t.getY(s)+pi/2)/pi);return e}function l3(i,e,t,n,s,r){let a=[],o=[],l=(x,f,g)=>[x*Math.cos(f),x*Math.sin(f),g],c=new Y,h=new Y,d=new Y,u=(x,f,g)=>{h.set(f[0]-x[0],f[1]-x[1],f[2]-x[2]),d.set(g[0]-x[0],g[1]-x[1],g[2]-x[2]),c.crossVectors(h,d).normalize(),a.push(...x,...f,...g);for(let m=0;m<3;m++)o.push(c.x,c.y,c.z)};for(let x=0;x<i;x++){let f=x/i*xn,g=(x+.5)/i*xn,m=(x+1)/i*xn,T=l(e,f,t),R=l(e,g,t+r),y=l(e,m,t),C=l(n,f,s),Q=l(n,g,s+r*.55),_=l(n,m,s);u(T,R,Q),u(T,Q,C),u(R,y,_),u(R,_,Q)}let p=new bt;return p.setAttribute("position",new Ke(a,3)),p.setAttribute("normal",new Ke(o,3)),p}var dl=i=>new Ht(i.map(e=>new _e(e[0],e[1])));function Cd(i){let e=document.createElement("canvas");e.width=512,e.height=i?512:64;let t=e.getContext("2d");t.strokeStyle="#fff",t.lineCap="round";let n=(r,a,o)=>{t.save(),t.filter=`blur(${a}px)`,t.globalAlpha=o,t.lineWidth=r,t.beginPath(),i?t.arc(256,256,214,0,xn):(t.moveTo(40,32),t.lineTo(472,32)),t.stroke(),t.restore()};n(26,14,.5),n(10,6,.7),n(3,1.2,1);let s=new Zn(e);return s.colorSpace=Lt,s}var fl=null;async function c3(i,e,t,n){let s=i==="plus",r=new Dt,a=wi;fl=fl||{ring:Cd(!0),line:Cd(!1)};let o={color:15133165,metalness:1,roughness:.09},l={color:13936719,metalness:1,roughness:.13},c={edge:new a(s?l:o),trim:new a(s?l:o),relief:new a(s?Object.assign({},l,{roughness:.16,emissive:4863248,emissiveIntensity:.55}):{color:1052948,metalness:1,roughness:.24}),hand:new a(s?{color:14463578,metalness:1,roughness:.26,emissive:3811852,emissiveIntensity:.5}:{color:15922423,metalness:1,roughness:.3}),enamel:new a({color:657931,metalness:.7,roughness:.28}),second:new a({color:s?16050898:13936719,metalness:1,roughness:.16}),glass:new a({color:0,metalness:0,roughness:0,transparent:!0,blending:qn,depthWrite:!1,envMapIntensity:.17,emissive:new qe(.002,.003,.005)}),light:new $t({color:s?16768922:16774364,toneMapped:!1}),glowR:new $t({map:fl.ring,color:s?16761950:16771522,transparent:!0,blending:qn,depthWrite:!1,toneMapped:!1,opacity:s?.85:.5}),glowL:new $t({map:fl.line,color:s?16761950:16771522,transparent:!0,blending:qn,depthWrite:!1,toneMapped:!1,opacity:s?.9:.55}),dial:i3(i,e>=2048?1024:512)},h=M=>{let b=os(M.cO);return new a(Object.assign({map:os(M.cC,!0),roughnessMap:b,metalnessMap:b,roughness:1,metalness:1,bumpMap:os(M.cB),bumpScale:s?2.2:1.6,envMapIntensity:s?.8:.68},s?{clearcoat:.26,clearcoatRoughness:.12,specularIntensity:.3}:{anisotropy:.6,anisotropyRotation:0}))},d=Td(e);wd(d,i,!1);let u=Td(e);wd(u,i,!0),r.add(new xt(new Ti(ml(ei,pi,pl),{depth:jc-2*qs,bevelEnabled:!0,bevelThickness:qs,bevelSize:qs,bevelOffset:-qs,bevelSegments:4,curveSegments:20}).translate(0,0,-(jc-2*qs)/2),c.edge));let p=o3(),x=new Dt,f=new Dt;f.rotation.y=Math.PI,r.add(x,f);let g=new xt(p,h(d));g.position.z=gn+5e-4,x.add(g);let m=new xt(p,h(u));m.position.z=gn+5e-4,f.add(m);let T=(M,b,N,B=gn)=>{if(!b)return null;let I=new xt(b,N);return I.position.z=B,M.add(I),I},R=()=>{let M=ml(ei-.15,pi-.15,pl-.04);return M.holes.push(ml(ei-.178,pi-.178,pl-.054,kt)),Ys(M,.006,.002,16)},y=(M,b,N)=>{T(M,new Ar(N,N+.009,128).translate(b,0,0),c.light,gn+.0016);let B=N/214*256*2,I=T(M,new tn(B,B).translate(b,0,0),c.glowR,gn+.0012);I.renderOrder=4},C=(M,b,N,B)=>{T(M,new tn(N-b,.007).translate((b+N)/2,B,0),c.light,gn+.0016);let I=(N-b)/432*512,P=T(M,new tn(I,I/8).translate((b+N)/2,B,0),c.glowL,gn+.0012);P.renderOrder=4};T(x,new Mr(bn,96).translate(Hn,0,0),c.dial,gn+.006);let Q=[R()];s?Q.push(Qt([[Kt,0],[Kt,.026],[Kt-.012,.03]],{segs:144}),l3(72,Kt-.012,.03,Kt-.082,.05,.011),Qt([[Kt-.082,.05],[bn+.012,.05],[bn,.042],[bn,.004]],{segs:144})):Q.push(Qt([[Kt,0],[Kt,.02],[Kt-.01,.03],[Kt-.05,.046],[Kt-.062,.046],[Kt-.066,.04],[Kt-.074,.04],[Kt-.078,.05],[bn+.012,.05],[bn,.042],[bn,.004]],{segs:144}));let _=(M,b,N)=>{let B=Ys(dl([[-b/2,0],[b/2,0],[b/2,N],[-b/2,N]]),.016,.0045,2);return B.translate(0,bn*.9-N,.006).rotateZ(-M),B};for(let M=0;M<12;M++){let b=M/12*xn;M===0?Q.push(_(b,.03,.15).translate(-.024,0,0),_(b,.03,.15).translate(.024,0,0)):Q.push(_(b,M%3===0?.036:.028,M%3===0?.15:.12))}let E=s?4:2,F=Un(Q.slice(1,E)).translate(Hn,0,0),U=Un(Q.slice(E)).translate(Hn,0,0);T(x,Un([Q[0],F]),c.trim),T(x,U,c.hand);let X={},te=(M,b,N,B,I)=>{let P=new Dt;P.position.set(Hn,0,gn+B),P.add(new xt(Ys(b,N,N*.48,2),I)),x.add(P),X[M]=P};te("h",dl([[0,-.07],[.04,0],[0,.36],[-.04,0]]),.012,.024,c.hand),te("m",dl([[0,-.085],[.03,0],[0,.545],[-.03,0]]),.011,.033,c.hand);{let M=new Dt;M.position.set(Hn,0,gn+.043);let b=dl([[-.0045,-.15],[.0045,-.15],[.0028,.575],[-.0028,.575]]);M.add(new xt(Un([Ys(b,.004,.001,2),new qi(.022,.022,.004,24).rotateX(Math.PI/2).translate(0,-.105,.002)]),c.second)),x.add(M),X.s=M}T(x,Qt([[0,.012],[.022,.011],[.036,.006],[.04,0]],{segs:32,smooth:!0}).translate(Hn,0,0),c.trim,gn+.046);{let M=T(x,Qt([[bn,.043],[bn*.8,.051],[bn*.5,.056],[bn*.2,.058],[0,.0585]],{segs:96,smooth:!0}).translate(Hn,0,0),c.glass);M.renderOrder=10}y(x,Hn,Kt+.016);let V=[];if(t){let M=Rd(t,.66,.011,.003,3);M&&V.push(M.translate(Ui+.33,.8-M.userData.h/2,0))}Vi[i].lines.forEach((M,b)=>V.push(as(M,"cz",.215,{x:Ui,y:.03-b*.275,track:.06,depth:.013,bevel:.0035,curve:5}))),V.push(as(Vi[i].tier,"ar6",.052,{x:Ui+.2,y:-.43,track:.3,depth:.005,bevel:.0012,curve:2})),T(x,Un(V),c.relief),C(x,Ui,Ui+.15,-.41);let j=-Hn,ee=.74,ce=[R()],ie=[[ee,0],[ee,.022],[ee-.012,.03],[ee-.05,.03],[ee-.056,.024],[ee-.2,.024],[ee-.206,.016]];for(let M=ee-.206;M>.27;M-=.034)ie.push([M-.017,.009],[M-.034,.016]);ie.push([.24,.02],[.228,.026],[0,.026]),ce.push(Qt(ie,{segs:144}).translate(j,0,0)),T(f,Un(ce),c.trim);let re=[],z=[];{let M=Rd(a3,.3,.022,.005,4);M&&z.push(M.translate(j,.004,.026))}z.push(Ad("MERIDIAN CHRONO GROUP","cz",.083,ee-.168,{x:j,track:.16,depth:.009,bevel:.002,z:.024,curve:3})),z.push(Ad("AUTHENTICATED \xB7 SOURCED \xB7 BY APPOINTMENT","ar6",.042,ee-.128,{x:j,bottom:!0,track:.2,depth:.006,bevel:.0012,z:.024,curve:2})),re.push(as(Vi[i].word+"  \xB7  "+(s?"OWNERS":"MEMBERS"),"ar6",.05,{x:.2,y:.74,track:.28,depth:.005,bevel:.0012,curve:2})),re.push(as("MEMBER SERVICES","cz",.118,{x:.2,y:.48,track:.05,depth:.009,bevel:.0025,maxW:1.28,curve:4})),T(f,Un(re),c.relief),T(f,Un(z),s?c.enamel:c.relief),y(f,j,ee+.016),C(f,.2,.35,.665);let Z=M=>{let b=os(M,!0);return new a({map:b,emissiveMap:s?b:null,emissive:s?16777215:0,emissiveIntensity:s?.2:0,transparent:!0,metalness:s?1:.35,roughness:s?.2:.6,envMapIntensity:s?.8:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:!1})},de=document.createElement("canvas");de.width=1024,de.height=256;let ve=document.createElement("canvas");ve.width=1024,ve.height=256;let se=new xt(new tn(1.32,.33).translate(Ui+.66,-.74,0),Z(de));se.position.z=gn+.0014,x.add(se);let H=new xt(new tn(1.32,.33).translate(.2+.66,-.72,0),Z(ve));H.position.z=gn+.0014,f.add(H);let J=(M,b,N,B,I)=>{let P=M.getContext("2d");P.clearRect(0,0,1024,256);let L=P.createLinearGradient(0,0,1024,256);L.addColorStop(0,"#f3d58a"),L.addColorStop(.5,"#cfa24a"),L.addColorStop(1,"#ecca78"),P.fillStyle=s?L:"#101216",P.textBaseline="alphabetic",P.font=`700 78px ${Fi}`,Vn(P,N,0,96,8,"left",1010),P.font=`600 50px ${Fi}`;let G=Vn(P,B,0,196,8);P.font=`600 32px ${Fi}`,Vn(P,I,G+52,192,6)},ne=null,fe=null,S=M=>{let b=(M.name||"").toUpperCase().replace(/\s+/g," ").trim().slice(0,34)||"YOUR NAME",N=(M.nos&&M.nos[i]||M.no||Vi[i].prefix+" "+String(new Date().getFullYear()).slice(2)+" 000 000").toUpperCase().replace(/ +/g,"  "),B="SINCE "+(String(M.since||new Date().getFullYear()).replace(/[^0-9]/g,"").slice(0,4)||new Date().getFullYear());[ne,fe].forEach(L=>{L&&(L.parent.remove(L),L.geometry.dispose())}),ne=fe=null;let I=Qd(b,"ar")&&Qd(N,"ar6");if(se.visible=H.visible=!I,!I){J(de,M,b,N,B),J(ve,M,b,N,B),se.material.map.needsUpdate=H.material.map.needsUpdate=!0;return}let P=(L,G,K)=>{let he=as(b,"ar",.104*K,{x:L,y:G,track:.13,depth:.008,bevel:.002,maxW:1.3,curve:3}),pe=as(N,"ar6",.07*K,{x:L,y:G-.17*K,track:.16,depth:.006,bevel:.0016,curve:3}),q=as(B,"ar6",.043*K,{x:L+(pe?pe.userData.w:0)+.09*K,y:G-.168*K,track:.2,depth:.004,bevel:.001,curve:2});return Un([he,pe,q])};ne=T(x,P(Ui,-.66,1),c.relief),fe=T(f,P(.2,-.62,.78),c.relief)};S(n);let v=(M,b,N)=>{X.h.rotation.z=-(M%12+b/60)/12*xn,X.m.rotation.z=-(b+N/60)/60*xn,X.s.rotation.z=-N/60*xn};return v(10,9,36),{k:i,G:r,front:x,back:f,setPerson:S,time:v,art:M=>(M==="back"?u:d).cC}}async function h3(i,e={}){let t=i.querySelector("canvas"),n=new ks({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=es,n.toneMappingExposure=e.exposure||.92,document.fonts&&document.fonts.load&&await Promise.race([Promise.all([document.fonts.load("600 40px Cinzel"),document.fonts.load("600 40px Archivo"),document.fonts.load("500 40px Archivo"),document.fonts.load("400 40px Archivo")]).catch(()=>0),new Promise(Z=>setTimeout(Z,1500))]);let s=new ci;s.environment=il(n,{noSparkle:!0});let r=new Ot(22,1,.1,100),a=matchMedia("(max-width:760px)").matches&&matchMedia("(pointer:coarse)").matches,o=e.res||(a?1024:2048),l=matchMedia("(prefers-reduced-motion:reduce)").matches,c=Object.assign({name:"",no:"",since:""},e.person||{}),h=e.only?[e.only]:["club","plus"],d={};for(let Z of h)d[Z]=await c3(Z,o,e.logo,c),d[Z].G.visible=!1,s.add(d[Z].G),d[Z].s=null;let u=new Nr(16773590,0,0,2);u.position.set(0,0,3),s.add(u);let p=null,x=null;e.noGlow||(p=document.createElement("canvas"),p.className="h3-glow",p.setAttribute("aria-hidden","true"),t.after(p),x=p.getContext("2d"));let f={hot:0,over:!1,sel:h.includes(e.card)?e.card:h[0],pair:h.length>1&&e.pair!==!1,uy:0,uyT:0,up:0,upT:0,vy:0,drag:!1,hx:0,hy:0,px:0,py:0,w:1,h:1,seen:!0,t:0,intro:1,dist:12},g=Math.min(devicePixelRatio||1,e.maxDpr||2);function m(){if(f.lock)return;let Z=t.getBoundingClientRect(),de=Math.max(2,Math.round(Z.width)),ve=Math.max(2,Math.round(Z.height));de===f.w&&ve===f.h||(f.w=de,f.h=ve,n.setPixelRatio(g),n.setSize(de,ve,!1),r.aspect=de/ve,r.updateProjectionMatrix())}function T(Z){let de=r.aspect<1.15,ve=Z===f.sel;return f.pair?ve?de?{x:-.12,y:-.62,z:.5,rx:.12,ry:-.3,rz:-.06,a:1}:{x:-.62,y:-.2,z:.55,rx:.1,ry:-.36,rz:-.06,a:1}:de?{x:.2,y:.86,z:-1,rx:.16,ry:-.44,rz:.09,a:1}:{x:1.02,y:.46,z:-1.25,rx:.14,ry:-.46,rz:.1,a:1}:ve?{x:0,y:0,z:0,rx:.1,ry:-.34,rz:-.05,a:1}:{x:0,y:-4,z:-2,rx:.4,ry:-1.2,rz:0,a:0}}function R(Z){let de=Math.tan(r.fov*Math.PI/360),ve=de*r.aspect,se=0;for(let H of h){let J=T(H);J.a&&(se=Math.max(se,(Math.abs(J.x)+ei*.55)/ve+J.z,(Math.abs(J.y)+pi*.7)/de+J.z))}se*=e.pad||1.04,f.dist+=(se-f.dist)*rs(Z,5),r.position.set(0,0,f.dist),r.lookAt(0,0,0)}let y=performance.now(),C=new Y,Q=()=>{h.forEach(Z=>{d[Z].s=Object.assign({},T(Z))}),f.dist=0,R(0)};function _(Z,de){let ve=de?0:Math.min(.05,Math.max(0,(Z-y)/1e3));y=Math.max(y,Z),m(),d[h[0]].s||Q(),f.t+=ve,f.drag||(f.uy+=(f.uyT-f.uy)*rs(ve,6),f.up+=(0-f.up)*rs(ve,6)),f.px+=(f.hx-f.px)*rs(ve,5),f.py+=(f.hy-f.py)*rs(ve,5);let se=l||e.manual?0:$c(f.t/2.6),H=rs(ve,4.2);h.forEach((S,v)=>{let M=d[S],b=T(S),N=M.s,B=S===f.sel;for(let L of["x","y","z","rx","ry","rz","a"])N[L]+=(b[L]-N[L])*H;let I=v*1.9,P=se*Math.sin(f.t*.7+I)*.035;M.G.visible=N.a>.02,M.G.position.set(N.x,N.y+P-(1-$c(f.intro))*(1.2+v*.5),N.z),M.G.rotation.set(N.rx+se*.05*Math.sin(f.t*.43+I)+f.py*.08+(B?f.up:0),N.ry+se*(B?.2:.13)*Math.sin(f.t*.52+I)+f.px*.16+(B?f.uy:0)+(1-$c(f.intro))*(-1.1-v*.4),N.rz,"XYZ")});let J=!!(e.manual||f.lock),ne=new Date;h.forEach(S=>{let v=d[S];v.G.visible&&(v.G.updateMatrixWorld(),C.set(0,0,1).transformDirection(v.G.matrixWorld),v.front.visible=C.z>-.14,v.back.visible=C.z<.14,J?v.time(10,9,36):v.time(ne.getHours(),ne.getMinutes(),ne.getSeconds()+ne.getMilliseconds()/1e3))}),f.hot+=((f.over?1:0)-f.hot)*rs(ve,4),u.intensity=e.manual?0:1.1*f.hot,u.position.set(f.px*3.2,-f.py*2+.6,3.4);let fe=f.t;if(!l&&!e.manual?s.environmentRotation.set(se*.05*Math.sin(fe*.23),se*(.4*Math.sin(fe*.29)+.18*Math.sin(fe*.13)),0):s.environmentRotation.set(0,e.envYaw||0,0),R(ve),n.render(s,r),x){let S=Math.max(2,Math.round(f.w/5)),v=Math.max(2,Math.round(f.h/5));(p.width!==S||p.height!==v)&&(p.width=S,p.height=v),x.clearRect(0,0,S,v),x.drawImage(t,0,0,S,v)}}let E=0,F=!1,U=Z=>{E=requestAnimationFrame(U),!document.hidden&&f.seen&&_(Z)};function X(Z){Z&&!F&&!e.manual?(F=!0,y=performance.now(),E=requestAnimationFrame(U)):!Z&&F&&(F=!1,cancelAnimationFrame(E))}let te=()=>(Math.round(f.uyT/Math.PI)%2+2)%2?"back":"front",V=()=>{e.onChange&&e.onChange({card:f.sel,face:te()})},j=0,ee=0,ce=0,ie=null;t.addEventListener("pointerdown",Z=>{if(!Z.button){ie=Z.pointerId,j=Z.clientX,ee=Z.clientY,ce=0,f.drag=!0;try{t.setPointerCapture(ie)}catch{}}}),t.addEventListener("pointermove",Z=>{let de=t.getBoundingClientRect();if(Z.pointerType==="mouse"&&(f.over=!0,f.hx=((Z.clientX-de.left)/de.width-.5)*2,f.hy=((Z.clientY-de.top)/de.height-.5)*2),!f.drag||Z.pointerId!==ie)return;let ve=Z.clientX-j,se=Z.clientY-ee;j=Z.clientX,ee=Z.clientY,ce+=Math.abs(ve)+Math.abs(se),f.uy+=ve*.011,Z.pointerType!=="touch"&&(f.up=Math.max(-.5,Math.min(.5,f.up+se*.005)))});let re=Z=>{!f.drag||Z.pointerId!==void 0&&Z.pointerId!==ie||(f.drag=!1,ce<6&&Z.type==="pointerup"?f.uyT+=Math.PI:f.uyT=Math.round(f.uy/Math.PI)*Math.PI,V())};t.addEventListener("pointerup",re),t.addEventListener("pointercancel",re),t.addEventListener("lostpointercapture",re),t.addEventListener("pointerleave",()=>{f.hx=f.hy=0,f.over=!1}),"IntersectionObserver"in window&&new IntersectionObserver(Z=>{f.seen=Z[0].isIntersecting},{threshold:.02}).observe(t),"ResizeObserver"in window&&new ResizeObserver(()=>{e.manual||m()}).observe(t);let z={state:f,cards:h,get card(){return f.sel},get face(){return te()},select(Z){!d[Z]||Z===f.sel||(f.sel=Z,f.uy=f.uyT=0,f.up=0,V())},flip(Z){(Z===void 0||Z!==te())&&(f.uyT+=Math.PI),V()},pair(Z){f.pair=!!Z&&h.length>1},person(Z){Object.assign(c,Z),h.forEach(de=>d[de].setPerson(c))},set(Z){Object.assign(f,Z),Z.uy!==void 0&&(f.uyT=Z.uy)},render(Z){_(Z===void 0?performance.now():Z,!0)},settle(){Q(),f.uy=f.uyT},shot(Z={}){let de=f.w,ve=f.h,se=g,H=Z.bg,J=Z.w||2400,ne=Z.h||1600;n.setPixelRatio(1),n.setSize(J,ne,!1),r.aspect=J/ne,r.updateProjectionMatrix(),f.w=J,f.h=ne,f.lock=!0,H&&n.setClearColor(new qe(H),1);let fe={px:f.px,py:f.py,pair:f.pair};f.px=f.py=0,Z.single&&(f.pair=!1),z.settle();let S=e.manual;e.manual=!0,_(performance.now(),!0),e.manual=S;let v=t.toDataURL(Z.type||"image/png",Z.q);return n.setClearColor(0,0),Object.assign(f,fe),f.lock=!1,f.w=-1,m(),z.settle(),_(performance.now(),!0),v},art(Z,de){return d[Z]?d[Z].art(de).toDataURL("image/png"):""},info(){return{calls:n.info.render.calls,tris:n.info.render.triangles,geos:n.info.memory.geometries,tex:n.info.memory.textures}},stop(){X(!1)},start(){X(!0)}};return _(performance.now(),!0),X(!0),z}var eh=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),$s=[[0,0,.3],[4,0,.52],[9.5,1,.98],[13.5,1,1.1],[18,1,2.14],[21,1,2.26],[27,0,.3]];async function Ng(i,e={}){let t=i.querySelector("canvas"),n=i.querySelector(".h3-labels"),s=new ks({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});s.toneMapping=es,s.toneMappingExposure=e.exposure||1.12,document.fonts&&document.fonts.load&&await Promise.race([Promise.all([document.fonts.load("600 40px Cinzel"),document.fonts.load("600 40px Archivo")]).catch(()=>0),new Promise(se=>setTimeout(se,1200))]);let r=new ci;r.environment=il(s);let a=new Ot(24,1,.1,100),o=Md(),l={},c=l[e.model||"concept"]=Yc(o,e.model||"concept"),h=new Dt;h.add(c.root),r.add(h);let d=matchMedia("(prefers-reduced-motion:reduce)").matches,u=null,p=null;e.noGlow||(u=document.createElement("canvas"),u.className="h3-glow",u.setAttribute("aria-hidden","true"),t.after(u),p=u.getContext("2d"));let x=performance.now(),f={e:0,eT:0,yaw:.3,yawT:.3,pitch:.2,pitchT:.2,dist:9,auto:!d&&!e.manual&&e.auto!==!1,t:0,L:1,LT:1,hx:0,hy:0,px:0,py:0,kc:"steel",kd:"black",focus:null,vyaw:0,rot:Math.PI-.7,rv:0,w:1,h:1,lab:0,drag:!1,seen:!0},g=[];function m(){n.textContent="",g=c.parts.filter(se=>se.id!=="strap").map(se=>{let H=document.createElement("button");return H.type="button",H.className="h3-l",H.dataset.p=se.id,H.innerHTML="<span></span>",H.firstChild.textContent=se.short,H.setAttribute("aria-label",se.name),H.addEventListener("click",J=>{J.stopPropagation(),ve.focus(f.focus===se.id?null:se.id)}),n.appendChild(H),{p:se,b:H}}),R=-1}let T=new Y,R=-1;m();let y={n:0,ema:.016,lvl:0},C=Math.min(devicePixelRatio||1,e.maxDpr||2);function Q(){let se=t.getBoundingClientRect(),H=Math.max(2,Math.round(se.width)),J=Math.max(2,Math.round(se.height));H===f.w&&J===f.h||(f.w=H,f.h=J,s.setPixelRatio(C),s.setSize(H,J,!1),a.aspect=H/J,a.updateProjectionMatrix())}function _(se){let H=Math.tan(a.fov*Math.PI/360),J=1-Math.min(.3,2*(34*f.lab)/f.h),ne=H*a.aspect,fe=0;for(let S of c.parts){if(S.id==="strap")continue;T.set(0,0,0),S.g.localToWorld(T);let v=S.id==="case"?1.42:S.id==="tourb"?1:S.R;fe=Math.max(fe,(Math.abs(T.x)+v*(.55+.45*Math.abs(Math.cos(f.yaw))))/ne+T.z,(Math.abs(T.y)+v*1.34)/(H*J)+T.z)}fe*=1.04,f.dist+=(fe-f.dist)*(se?1-Math.exp(-se*4):1),a.position.set(0,0,f.dist),a.lookAt(0,0,0)}function E(){let se=eh((f.e-.72)/.2);if(f.lab=se,n.style.opacity=se,n.style.visibility=se>.02?"visible":"hidden",se<=.02)return;let H=f.h/2/Math.tan(a.fov*Math.PI/360),J=g.map(v=>{T.set(v.p.anchor[0],v.p.anchor[1],0),v.p.g.localToWorld(T);let M=f.dist-T.z;return T.project(a),{l:v,x:(T.x*.5+.5)*f.w,y:(-T.y*.5+.5)*f.h,r:(v.p.id==="case"?1:v.p.R)*H/M}}).sort((v,M)=>v.x-M.x),ne=1e9,fe=-1e9;J.forEach(v=>{ne=Math.min(ne,v.y-v.r),fe=Math.max(fe,v.y+v.r)}),ne=Math.max(44,ne-16),fe=Math.min(f.h-44,fe+16),R!==f.w&&(R=f.w,g.forEach(v=>{v.w=v.b.firstChild.offsetWidth||v.p.short.length*7.2+14}));let S={up:[-1e9,-1e9,-1e9],dn:[-1e9,-1e9,-1e9]};J.forEach((v,M)=>{let b=M%2===0,N=b?"up":"dn",B=v.l.w-8,I=v.x-B/2,P=S[N],L=P.findIndex(pe=>I>pe+3);L<0&&(L=P.indexOf(Math.min(...P))),P[L]=v.x+B/2;let G=b?ne-L*15:fe+L*15,K=b?v.y-v.r:v.y+v.r;v.l.b.className="h3-l "+N+(f.focus===v.l.p.id?" on":""),v.l.b.style.setProperty("--len",Math.max(6,Math.abs(K-G)-2).toFixed(0)+"px");let he=Math.max(B/2+6,Math.min(f.w-B/2-6,v.x));v.l.b.firstChild.style.marginLeft=(he-v.x).toFixed(1)+"px",v.l.b.style.transform=`translate(${v.x.toFixed(1)}px,${G.toFixed(1)}px)`})}let F=0;function U(se,H){let J=H?0:Math.max(0,(se-F)/1e3||0),ne=Math.min(.05,J);if(F=Math.max(F,se),Q(),y.run=J>.1?(y.run||0)+1:0,J>0&&J<.5&&(J<=.1||y.run>40)&&(y.n++,y.ema+=(J-y.ema)*.05,y.n>180&&y.ema>.042&&y.lvl<2&&(y.lvl++,y.n=0,y.lvl===1&&u?(u.remove(),u=p=null):(C=Math.max(Math.min(1,C),C*.7),f.w=-1,Q()))),f.auto&&!H){f.t=(f.t+ne)%$s[$s.length-1][0];let N=0;for(;N<$s.length-2&&f.t>$s[N+1][0];)N++;let B=$s[N],I=$s[N+1],P=eh((f.t-B[0])/(I[0]-B[0]));f.eT=B[1]+(I[1]-B[1])*P,f.yawT=B[2]+(I[2]-B[2])*P,f.pitchT=.2}let fe=ne?1-Math.exp(-ne*(f.auto?9:6)):1,S=f.yaw;f.drag||(f.auto||(f.yawT+=f.vyaw*ne,f.vyaw*=Math.exp(-ne*2.4)),f.yaw+=(f.yawT-f.yaw)*fe,f.pitch+=(f.pitchT-f.pitch)*fe),f.e+=(f.eT-f.e)*(ne?1-Math.exp(-ne*(f.auto?12:3.2)):1);let v=f.yaw-S;f.rv+=(-7*Math.sin(f.rot-Math.PI)-1.1*f.rv)*ne+v*5,f.rot+=f.rv*ne;for(let N of c.parts){let B=f.focus===N.id?1:0;N.lift+=(B-N.lift)*(ne?1-Math.exp(-ne*7):1)}let M=ne?1-Math.exp(-ne*5):1;f.px+=(f.hx-f.px)*M,f.py+=(f.hy-f.py)*M,f.L+=(f.LT-f.L)*(ne?1-Math.exp(-ne*3.5):1),r.environmentIntensity=.035+.965*f.L,c.light(f.L),u&&(u.style.opacity=f.L>.995?"":String(.42+.55*(1-f.L))),h.rotation.set(f.pitch+f.py*.07,f.yaw+f.px*.13,-.1*(1-f.e),"XYZ"),c.blend(ne?1-Math.exp(-ne*5):1),c.setExplode(f.e),c.tick(se,e.date,f.rot);let b=(se-x)/1e3;if(d||r.environmentRotation.set(.05*Math.sin(b*.23),.55*Math.sin(b*.31)+.25*Math.sin(b*.13),0),h.updateMatrixWorld(!0),_(ne),E(),s.render(r,a),p){let N=Math.max(2,Math.round(f.w/5)),B=Math.max(2,Math.round(f.h/5));(u.width!==N||u.height!==B)&&(u.width=N,u.height=B),p.clearRect(0,0,N,B),p.drawImage(t,0,0,N,B)}e.onState&&e.onState(f)}let X=0,te=!1,V=se=>{X=requestAnimationFrame(V),!document.hidden&&f.seen&&U(se)};function j(se){se&&!te&&!e.manual?(te=!0,F=performance.now(),X=requestAnimationFrame(V)):!se&&te&&(te=!1,cancelAnimationFrame(X))}let ee=0,ce=0,ie=0,re=null,z=new Dr,Z=new _e;t.addEventListener("pointerdown",se=>{if(!se.button){re=se.pointerId,ee=se.clientX,ce=se.clientY,ie=0,f.drag=!0,f.vyaw=0,f.auto&&(f.auto=!1);try{t.setPointerCapture(re)}catch{}}}),t.addEventListener("pointermove",se=>{if(!f.drag||se.pointerId!==re)return;let H=se.clientX-ee,J=se.clientY-ce;ee=se.clientX,ce=se.clientY,ie+=Math.abs(H)+Math.abs(J),ie>6&&(f.turned=!0),f.yaw+=H*.0085,f.yawT=f.yaw,f.vyaw=H*.0085*60*.5,se.pointerType!=="touch"&&(f.pitch=Math.max(-.7,Math.min(.9,f.pitch+J*.005)),f.pitchT=f.pitch)});let de=se=>{if(!(!f.drag||se.pointerId!==void 0&&se.pointerId!==re)&&(f.drag=!1,ie<6&&se.type==="pointerup")){let H=t.getBoundingClientRect();Z.set((se.clientX-H.left)/H.width*2-1,-((se.clientY-H.top)/H.height)*2+1),z.setFromCamera(Z,a);let J=z.intersectObject(h,!0).find(fe=>!fe.object.material.transparent),ne=null;if(J){let fe=J.object;for(;fe&&fe.parent!==c.root;)fe=fe.parent;let S=c.parts.find(v=>v.g===fe);S&&S.id!=="strap"&&(ne=S.id)}ve.focus(ne&&ne!==f.focus?ne:null,!0)}};t.addEventListener("pointermove",se=>{if(f.drag||se.pointerType!=="mouse")return;let H=t.getBoundingClientRect();f.hx=((se.clientX-H.left)/H.width-.5)*2,f.hy=((se.clientY-H.top)/H.height-.5)*2}),t.addEventListener("pointerleave",()=>{f.hx=f.hy=0}),t.addEventListener("pointerup",de),t.addEventListener("pointercancel",de),t.addEventListener("lostpointercapture",de),"IntersectionObserver"in window&&new IntersectionObserver(se=>{f.seen=se[0].isIntersecting},{threshold:.02}).observe(t),"ResizeObserver"in window&&new ResizeObserver(()=>{e.manual||Q()}).observe(t);let ve={get count(){return c.count()},get model(){return c.model},state:f,setModel(se){se!==c.model&&(h.remove(c.root),c=l[se]||(l[se]=Yc(o,se)),h.add(c.root),c.setCase(f.kc),c.setDial(f.kd),c.blend(1),f.focus=null,e.onFocus&&e.onFocus(null),m(),e.onModel&&e.onModel(se,c.count()))},lights(se){return f.LT=se===void 0?f.LT>.5?0:1:se?1:0,f.LT>.5},scrub(se,H){f.auto=!1,f.e=f.eT=Math.max(0,Math.min(1,se)),!f.turned&&H!==void 0&&(f.yawT=H,f.pitchT=.2,f.vyaw=0)},unturn(){f.turned=!1},explode(se){f.auto=!1,f.eT=Math.max(0,Math.min(1,se)),f.turned||(f.yawT=.42+.56*eh(f.eT),f.pitchT=.2,f.vyaw=0),se<.6&&f.focus&&ve.focus(null)},play(se){if(f.auto=se===void 0?!f.auto:!!se,f.auto){for(f.turned=!1,f.focus&&ve.focus(null),f.t=f.e>.5?21:0;f.yaw>Math.PI;)f.yaw-=2*Math.PI;for(;f.yaw<-Math.PI;)f.yaw+=2*Math.PI}},focus(se,H){f.focus=se,se&&(f.auto=!1,f.eT<.9&&(f.eT=1,f.turned||(f.yawT=.98,f.pitchT=.2,f.vyaw=0))),e.onFocus&&e.onFocus(se?c.byId[se]:null)},setCase(se){f.kc=se,c.setCase(se)},setDial(se){f.kd=se,c.setDial(se)},set(se){Object.assign(f,se),se.e!==void 0&&(f.eT=se.e),se.yaw!==void 0&&(f.yawT=se.yaw),se.pitch!==void 0&&(f.pitchT=se.pitch)},render(se){U(se===void 0?performance.now():se,!0)},info(){return{calls:s.info.render.calls,tris:s.info.render.triangles,geos:s.info.memory.geometries,tex:s.info.memory.textures}},shot(se="image/png",H){return U(performance.now(),!0),t.toDataURL(se,H)},stop(){j(!1)},start(){j(!0)}};return U(performance.now(),!0),j(!0),ve}export{Vi as CARDS,al as CASES,ol as DIALS,Ng as mount,h3 as mountCards};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
