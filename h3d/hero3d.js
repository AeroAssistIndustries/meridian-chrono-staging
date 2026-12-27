var Fu=0,Vc=1,Ou=2;var gs=1,Bu=2,rr=3,zi=0,Zt=1,Xt=2,xs=0,ar=1,Qn=2,Fc=3,Oc=4,zu=5;var _s=100,ku=101,Gu=102,Wu=103,Zu=104,Xu=200,qu=201,Yu=202,$u=203,Bc=204,zc=205,Ju=206,Ku=207,ju=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,oo=0,lo=1,co=2,Ws=3,ho=4,uo=5,fo=6,po=7,kc=0,ad=1,od=2,oi=0,Gc=1,Wc=2,Zc=3,Ei=4,Xc=5,qc=6,Yc=7;var $c=300,Ti=301,ki=302,la=303,ca=304,Fn=1e3,wn=1001,Zs=1002,Ct=1003,Fo=1004;var Jc=1005;var Gt=1006,ld=1007;var ys=1008;var pn=1009,Kc=1010,jc=1011,or=1012,Oo=1013,kn=1014,ln=1015,Gn=1016,Bo=1017,zo=1018,Ms=1020,eh=35902,th=35899,nh=1021,ih=1022,Wn=1023,ei=1026,li=1027,ko=1028,Go=1029,Gi=1030,Wo=1031;var Zo=1033,ha=33776,ua=33777,da=33778,fa=33779,Xo=35840,qo=35841,Yo=35842,$o=35843,Jo=36196,Ko=37492,jo=37496,el=37488,tl=37489,pa=37490,nl=37491,il=37808,sl=37809,rl=37810,al=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,xl=36492,_l=36494,yl=36495,Ml=36283,vl=36284,ma=36285,Sl=36286;var Lr=2300,mo=2301,ro=2302,wc=2303,Ec=2400,Tc=2401,Ac=2402;var cd=3200;var bl=0,hd=1,Ai="",At="srgb",Ir="srgb-linear",Pr="linear",yt="srgb";var ao=7680;var ud=519,dd=512,fd=513,pd=514,sh=515,md=516,gd=517,rh=518,ah=519,xd=35044;var oh="300 es",En=2e3,Xs=2001;function Gf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Wf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wf.Float16Array=Float16Array);function Zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=Hr("canvas");return i.style.display="block",i}var tu={},qs=null;function lh(...i){let e="THREE."+i.shift();qs?qs("log",e,...i):console.log(e,...i)}function yd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=yd(i);let e="THREE."+i.shift();if(qs)qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=yd(i);let e="THREE."+i.shift();if(qs)qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Tn(...i){let e=i.join(" ");e in tu||(tu[e]=!0,Ke(...i))}function Md(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vd={[oo]:oo,[co]:fo,[ho]:ho,[Ws]:uo,[lo]:lo,[fo]:co,[po]:po,[uo]:Ws},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jl=Math.PI/180,go=180/Math.PI;function lr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Xf(i,e){return(i%e+e)%e}function Kl(i,e,t){return(1-t)*i+t*e}function wl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Yf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ni=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],m=r[a+3];if(d!==m||c!==u||l!==f||h!==g){let x=c*u+l*f+h*g+d*m;x<0&&(u=-u,f=-f,g=-g,m=-m,x=-x);let p=1-o;if(x<.9995){let M=Math.acos(x),w=Math.sin(M);p=Math.sin(p*M)/w,o=Math.sin(o*M)/w,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+m*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+m*o;let M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new $,nu=new ni,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],m=s[0],x=s[3],p=s[6],M=s[1],w=s[4],v=s[7],E=s[2],_=s[5],y=s[8];return r[0]=a*m+o*M+c*E,r[3]=a*x+o*w+c*_,r[6]=a*p+o*v+c*y,r[1]=l*m+h*M+d*E,r[4]=l*x+h*w+d*_,r[7]=l*p+h*v+d*y,r[2]=u*m+f*M+g*E,r[5]=u*x+f*w+g*_,r[8]=u*p+f*v+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return e[0]=d*m,e[1]=(s*l-h*n)*m,e[2]=(o*n-s*a)*m,e[3]=u*m,e[4]=(h*t-s*c)*m,e[5]=(s*r-o*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ec.makeScale(e,t)),this}rotate(e){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ec.makeRotation(-e)),this}translate(e,t){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ec=new We,iu=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $f(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:iu,fromXYZ:su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var mt=$f();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cs===void 0&&(Cs=Hr("canvas")),Cs.width=e.width,Cs.height=e.height;let s=Cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jf=0,Ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tc(s[a].image)):r.push(tc(s[a]))}else r=tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Kf=0,nc=new $,an=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wn,s=wn,r=Gt,a=ys,o=Wn,c=pn,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=lr(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=$c;an.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],m=c[2],x=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-m)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+m)<.1&&Math.abs(g+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,v=(f+1)/2,E=(p+1)/2,_=(h+u)/4,y=(d+m)/4,b=(g+x)/4;return w>v&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=_/n,r=y/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=_/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=b/r),this.set(n,s,r,t),this}let M=Math.sqrt((x-g)*(x-g)+(d-m)*(d-m)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(d-m)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_o=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends _o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,g,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,m,x)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,m,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=m,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,m=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-m*l,t[9]=-o*c,t[2]=m-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,m=l*d;t[0]=u+m*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=m+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,m=l*d;t[0]=u-m*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=m-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,m=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+m,t[1]=c*d,t[5]=m*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,g=o*c,m=o*l;t[0]=c*h,t[4]=m-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-m*d}else if(e.order==="XZY"){let u=a*c,f=a*l,g=o*c,m=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+m,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=m*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,e0)}lookAt(e,t,n){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Li.crossVectors(n,mn),Li.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Li.crossVectors(n,mn)),Li.normalize(),La.crossVectors(mn,Li),s[0]=Li.x,s[4]=La.x,s[8]=mn.x,s[1]=Li.y,s[5]=La.y,s[9]=mn.y,s[2]=Li.z,s[6]=La.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],m=n[6],x=n[10],p=n[14],M=n[3],w=n[7],v=n[11],E=n[15],_=s[0],y=s[4],b=s[8],V=s[12],H=s[1],W=s[5],ee=s[9],B=s[13],j=s[2],ne=s[6],le=s[10],se=s[14],oe=s[3],Z=s[7],q=s[11],fe=s[15];return r[0]=a*_+o*H+c*j+l*oe,r[4]=a*y+o*W+c*ne+l*Z,r[8]=a*b+o*ee+c*le+l*q,r[12]=a*V+o*B+c*se+l*fe,r[1]=h*_+d*H+u*j+f*oe,r[5]=h*y+d*W+u*ne+f*Z,r[9]=h*b+d*ee+u*le+f*q,r[13]=h*V+d*B+u*se+f*fe,r[2]=g*_+m*H+x*j+p*oe,r[6]=g*y+m*W+x*ne+p*Z,r[10]=g*b+m*ee+x*le+p*q,r[14]=g*V+m*B+x*se+p*fe,r[3]=M*_+w*H+v*j+E*oe,r[7]=M*y+w*W+v*ne+E*Z,r[11]=M*b+w*ee+v*le+E*q,r[15]=M*V+w*B+v*se+E*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],m=e[7],x=e[11],p=e[15],M=c*f-l*u,w=o*f-l*d,v=o*u-c*d,E=a*f-l*h,_=a*u-c*h,y=a*d-o*h;return t*(m*M-x*w+p*v)-n*(g*M-x*E+p*_)+s*(g*w-m*E+p*y)-r*(g*v-m*_+x*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],m=e[13],x=e[14],p=e[15],M=t*o-n*a,w=t*c-s*a,v=t*l-r*a,E=n*c-s*o,_=n*l-r*o,y=s*l-r*c,b=h*m-d*g,V=h*x-u*g,H=h*p-f*g,W=d*x-u*m,ee=d*p-f*m,B=u*p-f*x,j=M*B-w*ee+v*W+E*H-_*V+y*b;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/j;return e[0]=(o*B-c*ee+l*W)*ne,e[1]=(s*ee-n*B-r*W)*ne,e[2]=(m*y-x*_+p*E)*ne,e[3]=(u*_-d*y-f*E)*ne,e[4]=(c*H-a*B-l*V)*ne,e[5]=(t*B-s*H+r*V)*ne,e[6]=(x*v-g*y-p*w)*ne,e[7]=(h*y-u*v+f*w)*ne,e[8]=(a*ee-o*H+l*b)*ne,e[9]=(n*H-t*ee-r*b)*ne,e[10]=(g*_-m*v+p*M)*ne,e[11]=(d*v-h*_-f*M)*ne,e[12]=(o*V-a*W-c*b)*ne,e[13]=(t*W-n*V+s*b)*ne,e[14]=(m*w-g*E-x*M)*ne,e[15]=(h*E-d*w+u*M)*ne,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,m=a*h,x=a*d,p=o*d,M=c*l,w=c*h,v=c*d,E=n.x,_=n.y,y=n.z;return s[0]=(1-(m+p))*E,s[1]=(f+v)*E,s[2]=(g-w)*E,s[3]=0,s[4]=(f-v)*_,s[5]=(1-(u+p))*_,s[6]=(x+M)*_,s[7]=0,s[8]=(g+w)*y,s[9]=(x-M)*y,s[10]=(1-(u+m))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ls.set(s[0],s[1],s[2]).length(),o=Ls.set(s[4],s[5],s[6]).length(),c=Ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let l=1/a,h=1/o,d=1/c;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,t.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=En,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,m;if(c)g=r/(a-r),m=a*r/(a-r);else if(o===En)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Xs)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=En,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,m;if(c)g=1/(a-r),m=a/(a-r);else if(o===En)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===Xs)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ls=new $,Hn=new gt,jf=new $(0,0,0),e0=new $(1,1,1),Li=new $,La=new $,mn=new $,ru=new gt,au=new ni,Si=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ru.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ru,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return au.setFromEuler(this),this.setFromQuaternion(au,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},t0=0,ou=new $,Is=new ni,mi=new gt,Ia=new $,Sr=new $,n0=new $,i0=new ni,lu=new $(1,0,0),cu=new $(0,1,0),hu=new $(0,0,1),uu={type:"added"},s0={type:"removed"},Ps={type:"childadded",child:null},ic={type:"childremoved",child:null},sc=!0,rc=!0,Vt=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new Si,n=new ni,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new We}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=sc,this.matrixWorldAutoUpdate=rc,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(lu,e)}rotateY(e){return this.rotateOnAxis(cu,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return ou.copy(e).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lu,e)}translateY(e){return this.translateOnAxis(cu,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ia.copy(e):Ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Sr,Ia,this.up):mi.lookAt(Ia,Sr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(mi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uu),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s0),ic.child=e,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uu),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,n0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,i0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rc=e}};Vt.DEFAULT_UP=new $(0,1,0);var St=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},r0={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let m of e.hand.values()){let x=t.getJointPose(m,n),p=this._getHandJoint(l,m);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},os={h:0,s:0,l:0};function ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Xf(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ac(a,r,e+1/3),this.g=ac(a,r,e),this.b=ac(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=At){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=Sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return mt.workingToColorSpace(jt.copy(this),e),Math.round(lt(jt.r*255,0,255))*65536+Math.round(lt(jt.g*255,0,255))*256+Math.round(lt(jt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=At){mt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(os),Nn.s===0&&(Nn.h=os.h),os.s===0&&(os.h=Nn.h);let n=Kl(Nn.h,os.h,t),s=Kl(Nn.s,os.s,t),r=Kl(Nn.l,os.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Ze;Ze.NAMES=Sd;var On=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new $,gi=new $,oc=new $,xi=new $,Hs=new $,Ns=new $,du=new $,lc=new $,cc=new $,hc=new $,uc=new bt,dc=new bt,fc=new bt,Dr=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Dn.subVectors(s,t),gi.subVectors(n,t),oc.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(gi),c=Dn.dot(oc),l=gi.dot(gi),h=gi.dot(oc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(o,xi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return uc.setScalar(0),dc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(e,t),dc.fromBufferAttribute(e,n),fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uc,r.x),a.addScaledVector(dc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(e,t,n,s){return Dn.subVectors(n,t),gi.subVectors(e,t),Dn.cross(gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Dn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Ns.subVectors(r,n),lc.subVectors(e,n);let c=Hs.dot(lc),l=Ns.dot(lc);if(c<=0&&l<=0)return t.copy(n);cc.subVectors(e,s);let h=Hs.dot(cc),d=Ns.dot(cc);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Hs,a);hc.subVectors(e,r);let f=Hs.dot(hc),g=Ns.dot(hc);if(g>=0&&f<=g)return t.copy(r);let m=f*l-c*g;if(m<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ns,o);let x=h*g-f*d;if(x<=0&&d-h>=0&&f-g>=0)return du.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(du,o);let p=1/(x+m+u);return a=m*p,o=u*p,t.copy(n).addScaledVector(Hs,a).addScaledVector(Ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ii=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(br),Ha.subVectors(this.max,br),Ds.subVectors(e.a,br),Us.subVectors(e.b,br),Vs.subVectors(e.c,br),!pc(a0,Ds,Us,Vs,Ha)))return!1;Ii.subVectors(Us,Ds),Pi.subVectors(Vs,Us),ls.subVectors(Ds,Vs);let t=[0,-Ii.z,Ii.y,0,-Pi.z,Pi.y,0,-ls.z,ls.y,Ii.z,0,-Ii.x,Pi.z,0,-Pi.x,ls.z,0,-ls.x,-Ii.y,Ii.x,0,-Pi.y,Pi.x,0,-ls.y,ls.x,0];return pc(t,Ds,Us,Vs,Ha)?(Na.crossVectors(Ii,Pi),t=[Na.x,Na.y,Na.z],pc(t,Ds,Us,Vs,Ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new $,new $,new $,new $,new $,new $,new $,new $],Un=new $,Pa=new ii,Ds=new $,Us=new $,Vs=new $,Ii=new $,Pi=new $,ls=new $,br=new $,Ha=new $,Na=new $,cs=new $,a0=[1,0,0,0,1,0,0,0,1];function pc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cs.fromArray(i,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=e.dot(cs),l=t.dot(cs),h=n.dot(cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ht=new $,Da=new ye,o0=0,un=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xd,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yf(e,this.array)}};var Ks=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var js=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},l0=new ii,wr=new $,mc=new $,Ni=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):l0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(mc)),this.expandByPoint(wr.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},c0=0,bn=new gt,gc=new Vt,Fs=new $,gn=new ii,Er=new ii,Kn=new $,Ua=new $,Va=new $,Mt=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gf(e)?js:Ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ua.addVectors(this.boundingBox.min,gn.min),Va.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(Va)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ua.addVectors(gn.min,Er.min),Va.addVectors(gn.max,Er.max),gn.expandByPoint(Ua),gn.expandByPoint(Va)):(gn.expandByPoint(Er.min),gn.expandByPoint(Er.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Kn.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(e,l),Kn.add(Fs)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let V=0;V<n.count;V++)o[V]=new $,c[V]=new $;let h=new $,d=new $,u=new $,f=new ye,g=new ye,m=new ye,x=new $,p=new $;function M(V,H,W){l[V]=l[H]=l[W]=1,h.fromBufferAttribute(n,V),d.fromBufferAttribute(n,H),u.fromBufferAttribute(n,W),f.fromBufferAttribute(r,V),g.fromBufferAttribute(r,H),m.fromBufferAttribute(r,W),d.sub(h),u.sub(h),g.sub(f),m.sub(f);let ee=1/(g.x*m.y-m.x*g.y);isFinite(ee)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(u,-g.y).multiplyScalar(ee),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(ee),o[V].add(x),o[H].add(x),o[W].add(x),c[V].add(p),c[H].add(p),c[W].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let V=0,H=w.length;V<H;++V){let W=w[V],ee=W.start,B=W.count;for(let j=ee,ne=Math.min(e.count,ee+B);j<ne;j+=3)M(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let v=new $,E=new $,_=new $,y=new $;function b(V){_.fromBufferAttribute(s,V),y.copy(_);let H=o[V];v.copy(H),v.sub(_.multiplyScalar(_.dot(H))).normalize(),v.lengthSq()===0&&(Math.abs(y.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(y,v).normalize()),E.crossVectors(y,H);let ee=E.dot(c[V])<0?-1:1;a.setXYZW(V,v.x,v.y,v.z,ee)}for(let V=0,H=n.count;V<H;++V)l[V]&&b(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,l=new $,h=new $,d=new $;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),m=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,x),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kn.fromBufferAttribute(e,t),Kn.normalize(),e.setXYZ(t,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?f=c[m]*o.data.stride+o.offset:f=c[m]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new un(u,h,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xc=new $,h0=new $,u0=new We,Vn=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xc.subVectors(n,t).cross(h0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u0.getNormalMatrix(e),s=this.coplanarPoint(xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},d0=0,Di=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=ar,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=zc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Vn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new $,_c=new $,Fa=new $,Oa=new $,Ur=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_c.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(_c);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fa),o=Oa.dot(this.direction),c=-Oa.dot(Fa),l=Oa.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let m=1/h;d*=m,u*=m,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_c).addScaledVector(Fa,u),f}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,m=t.y-a.y,x=t.z-a.z,p=n.x-a.x,M=n.y-a.y,w=n.z-a.z,v=Math.abs(c),E=Math.abs(l),_=Math.abs(h),y,b,V,H,W,ee,B,j,ne,le,se,oe;if(v>=E&&v>=_?(V=c,ee=d,ne=g,oe=p,c>=0?(y=l,b=h,H=u,W=f,B=m,j=x,le=M,se=w):(y=h,b=l,H=f,W=u,B=x,j=m,le=w,se=M)):E>=_?(V=l,ee=u,ne=m,oe=M,l>=0?(y=h,b=c,H=f,W=d,B=x,j=g,le=w,se=p):(y=c,b=h,H=d,W=f,B=g,j=x,le=p,se=w)):(V=h,ee=f,ne=x,oe=w,h>=0?(y=c,b=l,H=d,W=u,B=g,j=m,le=p,se=M):(y=l,b=c,H=u,W=d,B=m,j=g,le=M,se=p)),V===0)return null;let Z=y/V,q=b/V,fe=1/V,ve=H-Z*ee,ae=W-q*ee,te=B-Z*ne,Y=j-q*ne,re=le-Z*oe,de=se-q*oe,A=re*Y-de*te,R=ve*de-ae*re,S=te*ae-Y*ve;if(s){if(A<0||R<0||S<0)return null}else if((A<0||R<0||S<0)&&(A>0||R>0||S>0))return null;let T=A+R+S;if(T===0)return null;let P=fe*(A*ee+R*ne+S*oe);return(T>0?P<0:P>0)?null:this.at(P/T,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fu=new gt,hs=new Ur,Ba=new Ni,pu=new $,za=new $,ka=new $,Ga=new $,mu=new $,gu=new $,xu=new $,Wa=new ye,Za=new ye,Xa=new ye,yc=new bt,qa=new bt,_u=new $,Ya=new $,ft=class extends Vt{constructor(e=new Mt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){qa.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(yc.fromBufferAttribute(a[l],t),o?qa.addScaledVector(yc,d):qa.addScaledVector(yc.sub(n),d))}n.add(qa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Ba.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Ba,pu)===null||hs.origin.distanceToSquared(pu)>(e.far-e.near)**2))&&(fu.copy(r).invert(),hs.copy(e.ray).applyMatrix4(fu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=u.length;g<m;g++){let x=u[g],p=a[x.materialIndex],M=Math.max(x.start,f.start),w=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let v=M,E=w;v<E;v+=3){let _=o.getX(v),y=o.getX(v+1),b=o.getX(v+2);s=$a(this,p,e,n,l,h,d,_,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let x=g,p=m;x<p;x+=3){let M=o.getX(x),w=o.getX(x+1),v=o.getX(x+2);s=$a(this,a,e,n,l,h,d,M,w,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,m=u.length;g<m;g++){let x=u[g],p=a[x.materialIndex],M=Math.max(x.start,f.start),w=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let v=M,E=w;v<E;v+=3){let _=v,y=v+1,b=v+2;s=$a(this,p,e,n,l,h,d,_,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let x=g,p=m;x<p;x+=3){let M=x,w=x+1,v=x+2;s=$a(this,a,e,n,l,h,d,M,w,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function f0(i,e,t,n,s,r,a,o){let c;if(e.side===Zt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===zi,o),c===null)return null;Ya.copy(o),Ya.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ya);return l<t.near||l>t.far?null:{distance:l,point:Ya.clone(),object:i}}function $a(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,za),i.getVertexAttribute("position",c,ka),i.getVertexAttribute("position",l,Ga);let h=f0(i,e,t,n,za,ka,Ga,_u);if(h){let d=new $;Dr.getBarycoord(_u,za,ka,Ga,d),s&&(i.getVertexAttribute("uv",o,Wa),i.getVertexAttribute("uv",c,Za),i.getVertexAttribute("uv",l,Xa),h.uv=new ye().addScaledVector(Wa,d.x).addScaledVector(Za,d.y).addScaledVector(Xa,d.z)),r&&(i.getVertexAttribute("uv1",o,Wa),i.getVertexAttribute("uv1",c,Za),i.getVertexAttribute("uv1",l,Xa),h.uv1=new ye().addScaledVector(Wa,d.x).addScaledVector(Za,d.y).addScaledVector(Xa,d.z)),a&&(i.getVertexAttribute("normal",o,mu),i.getVertexAttribute("normal",c,gu),i.getVertexAttribute("normal",l,xu),h.normal=new $().addScaledVector(mu,d.x).addScaledVector(gu,d.y).addScaledVector(xu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new $,materialIndex:0};Dr.getNormal(za,ka,Ga,u.normal),h.face=u,h.barycoord=d}return h}var Vr=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ct,h=Ct,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Os=new gt,yu=new gt,Ja=[],Mu=new ii,p0=new gt,Tr=new ft,Ar=new Ni,bi=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Mu.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(Mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Ar.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Ar)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),e.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),yu.multiplyMatrices(n,Os),Tr.matrixWorld=yu,Tr.raycast(e,Ja);for(let a=0,o=Ja.length;a<o;a++){let c=Ja[a];c.instanceId=r,c.object=this,t.push(c)}Ja.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,ko,ln));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new Ni,m0=new ye(.5,.5),Ka=new $,Ui=class{constructor(e=new Vn,t=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],m=r[9],x=r[10],p=r[11],M=r[12],w=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,p-g,E-M).normalize(),s[1].setComponents(l+a,f+h,p+g,E+M).normalize(),s[2].setComponents(l+o,f+d,p+m,E+w).normalize(),s[3].setComponents(l-o,f-d,p-m,E-w).normalize(),n)s[4].setComponents(c,u,x,v).normalize(),s[5].setComponents(l-c,f-u,p-x,E-v).normalize();else if(s[4].setComponents(l-c,f-u,p-x,E-v).normalize(),t===En)s[5].setComponents(l+c,f+u,p+x,E+v).normalize();else if(t===Xs)s[5].setComponents(c,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=m0.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new gt,Mo=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fr=class extends an{constructor(e=[],t=Ti,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dn=class extends an{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends an{constructor(e,t,n=kn,s,r,a,o=Ct,c=Ct,l,h=ei,d=1){if(h!==ei&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Or=class extends wi{constructor(e,t=kn,n=Ti,s,r,a=Ct,o=Ct,c,l=ei){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Br=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},on=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2));function g(m,x,p,M,w,v,E,_,y,b,V){let H=v/y,W=E/b,ee=v/2,B=E/2,j=_/2,ne=y+1,le=b+1,se=0,oe=0,Z=new $;for(let q=0;q<le;q++){let fe=q*W-B;for(let ve=0;ve<ne;ve++){let ae=ve*H-ee;Z[m]=ae*M,Z[x]=fe*w,Z[p]=j,l.push(Z.x,Z.y,Z.z),Z[m]=0,Z[x]=0,Z[p]=_>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(ve/y),d.push(1-q/b),se+=1}}for(let q=0;q<b;q++)for(let fe=0;fe<y;fe++){let ve=u+fe+ne*q,ae=u+fe+ne*(q+1),te=u+(fe+1)+ne*(q+1),Y=u+(fe+1)+ne*q;c.push(ve,ae,Y),c.push(ae,te,Y),oe+=6}o.addGroup(f,oe,V),f+=oe,u+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},zr=class i extends Mt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,g=n*2+r,m=s+1,x=new $,p=new $;for(let M=0;M<=g;M++){let w=0,v=0,E=0,_=0;if(M<=n){let V=M/n,H=V*Math.PI/2;v=-h-e*Math.cos(H),E=e*Math.sin(H),_=-e*Math.cos(H),w=V*d}else if(M<=n+r){let V=(M-n)/r;v=-h+V*t,E=e,_=0,w=d+V*u}else{let V=(M-n-r)/n,H=V*Math.PI/2;v=h+e*Math.sin(H),E=e*Math.cos(H),_=e*Math.sin(H),w=d+u+V*d}let y=Math.max(0,Math.min(1,w/f)),b=0;M===0?b=-.5/s:M===g&&(b=.5/s);for(let V=0;V<=s;V++){let H=V/s,W=H*Math.PI*2,ee=Math.sin(W),B=Math.cos(W);p.x=-E*B,p.y=v,p.z=E*ee,o.push(p.x,p.y,p.z),x.set(-E*B,_,E*ee),x.normalize(),c.push(x.x,x.y,x.z),l.push(H+b,y)}if(M>0){let V=(M-1)*m;for(let H=0;H<s;H++){let W=V+H,ee=V+H+1,B=M*m+H,j=M*m+H+1;a.push(W,ee,B),a.push(ee,j,B)}}}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},kr=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new $,h=new ye;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},An=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,m=[],x=n/2,p=0;M(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2));function M(){let v=new $,E=new $,_=0,y=(t-e)/n;for(let b=0;b<=r;b++){let V=[],H=b/r,W=H*(t-e)+e;for(let ee=0;ee<=s;ee++){let B=ee/s,j=B*c+o,ne=Math.sin(j),le=Math.cos(j);E.x=W*ne,E.y=-H*n+x,E.z=W*le,d.push(E.x,E.y,E.z),v.set(ne,y,le).normalize(),u.push(v.x,v.y,v.z),f.push(B,1-H),V.push(g++)}m.push(V)}for(let b=0;b<s;b++)for(let V=0;V<r;V++){let H=m[V][b],W=m[V+1][b],ee=m[V+1][b+1],B=m[V][b+1];(e>0||V!==0)&&(h.push(H,W,B),_+=3),(t>0||V!==r-1)&&(h.push(W,ee,B),_+=3)}l.addGroup(p,_,0),p+=_}function w(v){let E=g,_=new ye,y=new $,b=0,V=v===!0?e:t,H=v===!0?1:-1;for(let ee=1;ee<=s;ee++)d.push(0,x*H,0),u.push(0,H,0),f.push(.5,.5),g++;let W=g;for(let ee=0;ee<=s;ee++){let j=ee/s*c+o,ne=Math.cos(j),le=Math.sin(j);y.x=V*le,y.y=x*H,y.z=V*ne,d.push(y.x,y.y,y.z),u.push(0,H,0),_.x=ne*.5+.5,_.y=le*.5*H+.5,f.push(_.x,_.y),g++}for(let ee=0;ee<s;ee++){let B=E+ee,j=W+ee;v===!0?h.push(j,j+1,B):h.push(j+1,j,B),b+=3}l.addGroup(p,b,v===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ye:new $);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new $,s=[],r=[],a=[],o=new $,c=new gt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new $)}r[0]=new $,a[0]=new $;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vo=class extends tr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Su=new $,bu=new $,Mc=new hh,vc=new hh,Sc=new hh,nr=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(bu.subVectors(s[0],s[1]).add(s[0]),l=bu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Su.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f);m<1e-4&&(m=1),g<1e-4&&(g=m),x<1e-4&&(x=m),Mc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,m,x),vc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,m,x),Sc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,m,x)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),vc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Sc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Mc.calc(c),vc.calc(c),Sc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function g0(i,e){let t=1-i;return t*t*e}function x0(i,e){return 2*(1-i)*i*e}function _0(i,e){return i*i*e}function Rr(i,e,t,n){return g0(i,e)+x0(i,t)+_0(i,n)}function y0(i,e){let t=1-i;return t*t*t*e}function M0(i,e){let t=1-i;return 3*t*t*i*e}function v0(i,e){return 3*(1-i)*i*i*e}function S0(i,e){return i*i*i*e}function Cr(i,e,t,n,s){return y0(i,e)+M0(i,t)+v0(i,n)+S0(i,s)}var Gr=class extends yn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cr(e,s.x,r.x,a.x,o.x),Cr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends yn{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cr(e,s.x,r.x,a.x,o.x),Cr(e,s.y,r.y,a.y,o.y),Cr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wr=class extends yn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends yn{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends yn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(e,s.x,r.x,a.x),Rr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xr=class extends yn{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(e,s.x,r.x,a.x),Rr(e,s.y,r.y,a.y),Rr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(wu(o,c.x,l.x,h.x,d.x),wu(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},wo=Object.freeze({__proto__:null,ArcCurve:vo,CatmullRomCurve3:nr,CubicBezierCurve:Gr,CubicBezierCurve3:So,EllipseCurve:tr,LineCurve:Wr,LineCurve3:bo,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Xr,SplineCurve:qr}),Eo=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new wo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ft=class extends Eo{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Wr(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zr(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Gr(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new tr(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lt=class extends Ft{constructor(e){super(e),this.uuid=lr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ft().fromJSON(s))}return this}};function b0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Q0(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Yr(r,a,t,o,c,l,0),a}function bd(i,e,t,n,s){let r;if(s===F0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Eu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Eu(a/n|0,i[a],i[a+1],r);return r&&ir(r,r.next)&&(Jr(r),r=r.next),r}function ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ir(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Yr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&P0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?E0(i,n,s,r):w0(i)){e.push(c.i,i.i,l.i),Jr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=T0(ds(i),e),Yr(i,e,t,n,s,r,2)):a===2&&A0(i,e,t,n,s,r):Yr(ds(i),e,t,n,s,r,1);break}}}function w0(i){let e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Qr(s,o,r,c,a,l,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function E0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),g=Math.min(h,d,u),m=Math.max(o,c,l),x=Math.max(h,d,u),p=Qc(f,g,e,t,n),M=Qc(m,x,e,t,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=p&&v&&v.z<=M;){if(w.x>=f&&w.x<=m&&w.y>=g&&w.y<=x&&w!==s&&w!==a&&Qr(o,h,c,d,l,u,w.x,w.y)&&Rt(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=m&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&Qr(o,h,c,d,l,u,v.x,v.y)&&Rt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=m&&w.y>=g&&w.y<=x&&w!==s&&w!==a&&Qr(o,h,c,d,l,u,w.x,w.y)&&Rt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=m&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&Qr(o,h,c,d,l,u,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function T0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ir(n,s)&&Ed(n,t,t.next,s)&&$r(n,s)&&$r(s,n)&&(e.push(n.i,t.i,s.i),Jr(t),Jr(t.next),t=i=s),t=t.next}while(t!==i);return ds(t)}function A0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&D0(a,o)){let c=Td(a,o);a=ds(a,a.next),c=ds(c,c.next),Yr(a,e,t,n,s,r,0),Yr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Q0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=bd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(N0(l))}s.sort(R0);for(let r=0;r<s.length;r++)t=C0(s[r],t);return t}function R0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function C0(i,e){let t=L0(i,e);if(!t)return e;let n=Td(t,i);return ds(n,n.next),ds(t,t.next)}function L0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ir(i,t))return t;do{if(ir(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&wd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);$r(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&I0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function I0(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function P0(i,e,t,n){let s=i;do s.z===0&&(s.z=Qc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,H0(s)}function H0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Qc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function N0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wd(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Qr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&wd(i,e,t,n,s,r,a,o)}function D0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!U0(i,e)&&($r(i,e)&&$r(e,i)&&V0(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||ir(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ir(i,e){return i.x===e.x&&i.y===e.y}function Ed(i,e,t,n){let s=eo(Rt(i,e,t)),r=eo(Rt(i,e,n)),a=eo(Rt(t,n,i)),o=eo(Rt(t,n,e));return!!(s!==r&&a!==o||s===0&&ja(i,t,e)||r===0&&ja(i,n,e)||a===0&&ja(t,i,n)||o===0&&ja(t,e,n))}function ja(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function eo(i){return i>0?1:i<0?-1:0}function U0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ed(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $r(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function V0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Td(i,e){let t=Rc(i.i,i.x,i.y),n=Rc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eu(i,e,t,n){let s=Rc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cc=class{static triangulate(e,t,n=2){return b0(e,t,n)}},xn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Tu(e),Au(n,e);let a=e.length;t.forEach(Tu);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Au(n,t[c]);let o=Cc.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Tu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Au(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var si=class i extends Mt{constructor(e=new Lt([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:O0,w,v=!1,E,_,y,b;if(p){w=p.getSpacedPoints(h),v=!0,u=!1;let I=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,I),_=new $,y=new $,b=new $}u||(x=0,f=0,g=0,m=0);let V=o.extractPoints(l),H=V.shape,W=V.holes;!xn.isClockWise(H)&&(H=H.reverse());for(let I=0,N=W.length;I<N;I++){let U=W[I];xn.isClockWise(U)&&(W[I]=U.reverse())}function B(I){let U=10000000000000001e-36,O=I[0];for(let L=1;L<=I.length;L++){let K=L%I.length,ie=I[K],z=ie.x-O.x,k=ie.y-O.y,ge=z*z+k*k,G=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(O.x),Math.abs(O.y)),qe=U*G*G;if(ge<=qe){I.splice(K,1),L--;continue}O=ie}}B(H),W.forEach(B);let j=W.length,ne=H;for(let I=0;I<j;I++){let N=W[I];H=H.concat(N)}function le(I,N,U){return N||Je("ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(N,U)}let se=H.length;function oe(I,N,U){let O,L,K,ie=I.x-N.x,z=I.y-N.y,k=U.x-I.x,ge=U.y-I.y,G=ie*ie+z*z,qe=ie*ge-z*k;if(Math.abs(qe)>Number.EPSILON){let et=Math.sqrt(G),Ye=Math.sqrt(k*k+ge*ge),be=N.x-z/et,dt=N.y+ie/et,Oe=U.x-ge/Ye,Ve=U.y+k/Ye,D=((Oe-be)*ge-(Ve-dt)*k)/(ie*ge-z*k);O=be+ie*D-I.x,L=dt+z*D-I.y;let Q=O*O+L*L;if(Q<=2)return new ye(O,L);K=Math.sqrt(Q/2)}else{let et=!1;ie>Number.EPSILON?k>Number.EPSILON&&(et=!0):ie<-Number.EPSILON?k<-Number.EPSILON&&(et=!0):Math.sign(z)===Math.sign(ge)&&(et=!0),et?(O=-z,L=ie,K=Math.sqrt(G)):(O=ie,L=z,K=Math.sqrt(G/2))}return new ye(O/K,L/K)}let Z=[];for(let I=0,N=ne.length,U=N-1,O=I+1;I<N;I++,U++,O++)U===N&&(U=0),O===N&&(O=0),Z[I]=oe(ne[I],ne[U],ne[O]);let q=[],fe,ve=Z.concat();for(let I=0,N=j;I<N;I++){let U=W[I];fe=[];for(let O=0,L=U.length,K=L-1,ie=O+1;O<L;O++,K++,ie++)K===L&&(K=0),ie===L&&(ie=0),fe[O]=oe(U[O],U[K],U[ie]);q.push(fe),ve=ve.concat(fe)}let ae;if(x===0)ae=xn.triangulateShape(ne,W);else{let I=[],N=[];for(let U=0;U<x;U++){let O=U/x,L=f*Math.cos(O*Math.PI/2),K=g*Math.sin(O*Math.PI/2)+m;for(let ie=0,z=ne.length;ie<z;ie++){let k=le(ne[ie],Z[ie],K);R(k.x,k.y,-L),O===0&&I.push(k)}for(let ie=0,z=j;ie<z;ie++){let k=W[ie];fe=q[ie];let ge=[];for(let G=0,qe=k.length;G<qe;G++){let et=le(k[G],fe[G],K);R(et.x,et.y,-L),O===0&&ge.push(et)}O===0&&N.push(ge)}}ae=xn.triangulateShape(I,N)}let te=ae.length,Y=g+m;for(let I=0;I<se;I++){let N=u?le(H[I],ve[I],Y):H[I];v?(y.copy(E.normals[0]).multiplyScalar(N.x),_.copy(E.binormals[0]).multiplyScalar(N.y),b.copy(w[0]).add(y).add(_),R(b.x,b.y,b.z)):R(N.x,N.y,0)}for(let I=1;I<=h;I++)for(let N=0;N<se;N++){let U=u?le(H[N],ve[N],Y):H[N];v?(y.copy(E.normals[I]).multiplyScalar(U.x),_.copy(E.binormals[I]).multiplyScalar(U.y),b.copy(w[I]).add(y).add(_),R(b.x,b.y,b.z)):R(U.x,U.y,d/h*I)}for(let I=x-1;I>=0;I--){let N=I/x,U=f*Math.cos(N*Math.PI/2),O=g*Math.sin(N*Math.PI/2)+m;for(let L=0,K=ne.length;L<K;L++){let ie=le(ne[L],Z[L],O);R(ie.x,ie.y,d+U)}for(let L=0,K=W.length;L<K;L++){let ie=W[L];fe=q[L];for(let z=0,k=ie.length;z<k;z++){let ge=le(ie[z],fe[z],O);v?R(ge.x,ge.y+w[h-1].y,w[h-1].x+U):R(ge.x,ge.y,d+U)}}}re(),de();function re(){let I=s.length/3;if(u){let N=0,U=se*N;for(let O=0;O<te;O++){let L=ae[O];S(L[2]+U,L[1]+U,L[0]+U)}N=h+x*2,U=se*N;for(let O=0;O<te;O++){let L=ae[O];S(L[0]+U,L[1]+U,L[2]+U)}}else{for(let N=0;N<te;N++){let U=ae[N];S(U[2],U[1],U[0])}for(let N=0;N<te;N++){let U=ae[N];S(U[0]+se*h,U[1]+se*h,U[2]+se*h)}}n.addGroup(I,s.length/3-I,0)}function de(){let I=s.length/3,N=0;A(ne,N),N+=ne.length;for(let U=0,O=W.length;U<O;U++){let L=W[U];A(L,N),N+=L.length}n.addGroup(I,s.length/3-I,1)}function A(I,N){let U=I.length;for(;--U>=0;){let O=U,L=U-1;L<0&&(L=I.length-1);for(let K=0,ie=h+x*2;K<ie;K++){let z=se*K,k=se*(K+1),ge=N+O+z,G=N+L+z,qe=N+L+k,et=N+O+k;T(ge,G,qe,et)}}}function R(I,N,U){c.push(I),c.push(N),c.push(U)}function S(I,N,U){P(I),P(N),P(U);let O=s.length/3,L=M.generateTopUV(n,s,O-3,O-2,O-1);F(L[0]),F(L[1]),F(L[2])}function T(I,N,U,O){P(I),P(N),P(O),P(N),P(U),P(O);let L=s.length/3,K=M.generateSideWallUV(n,s,L-6,L-3,L-2,L-1);F(K[0]),F(K[1]),F(K[3]),F(K[1]),F(K[2]),F(K[3])}function P(I){s.push(c[I*3+0]),s.push(c[I*3+1]),s.push(c[I*3+2])}function F(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return B0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new wo[s.type]().fromJSON(s)),new i(n,e.options)}},O0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ye(r,a),new ye(o,c),new ye(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],m=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ye(a,1-c),new ye(l,1-d),new ye(u,1-g),new ye(m,1-p)]:[new ye(o,1-c),new ye(h,1-d),new ye(f,1-g),new ye(x,1-p)]}};function B0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wt=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],m=[],x=[];for(let p=0;p<h;p++){let M=p*u-a;for(let w=0;w<l;w++){let v=w*d-r;g.push(v,-M,0),m.push(0,0,1),x.push(w/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){let w=M+l*p,v=M+l*(p+1),E=M+1+l*(p+1),_=M+1+l*p;f.push(w,v,_),f.push(v,E,_)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(m,3)),this.setAttribute("uv",new Xe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Kr=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,f=new $,g=new ye;for(let m=0;m<=s;m++){for(let x=0;x<=n;x++){let p=r+x/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let m=0;m<s;m++){let x=m*(n+1);for(let p=0;p<n;p++){let M=p+x,w=M,v=M+n+1,E=M+n+2,_=M+1;o.push(w,v,_),o.push(v,E,_)}}this.setIndex(o),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},fs=class i extends Mt{constructor(e=new Lt([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2));function l(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;xn.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,p=g.length;x<p;x++){let M=g[x];xn.isClockWise(M)===!0&&(g[x]=M.reverse())}let m=xn.triangulateShape(f,g);for(let x=0,p=g.length;x<p;x++){let M=g[x];f=f.concat(M)}for(let x=0,p=f.length;x<p;x++){let M=f[x];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let x=0,p=m.length;x<p;x++){let M=m[x],w=M[0]+d,v=M[1]+d,E=M[2]+d;n.push(w,v,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return z0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function z0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Bn=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new $,u=new $,f=[],g=[],m=[],x=[];for(let p=0;p<=n;p++){let M=[],w=p/n,v=a+w*o,E=e*Math.cos(v),_=Math.sqrt(e*e-E*E),y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let V=b/t,H=s+V*r;d.x=-_*Math.cos(H),d.y=E,d.z=_*Math.sin(H),g.push(d.x,d.y,d.z),u.copy(d).normalize(),m.push(u.x,u.y,u.z),x.push(V+y,1-w),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let w=h[p][M+1],v=h[p][M],E=h[p+1][M],_=h[p+1][M+1];(p!==0||a>0)&&f.push(w,v,_),(p!==n-1||c<Math.PI)&&f.push(v,E,_)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(m,3)),this.setAttribute("uv",new Xe(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jr=class i extends Mt{constructor(e=new Xr(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new $,c=new $,l=new ye,h=new $,d=[],u=[],f=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2));function m(){for(let w=0;w<t;w++)x(w);x(r===!1?t:0),M(),p()}function x(w){h=e.getPointAt(w/t,h);let v=a.normals[w],E=a.binormals[w];for(let _=0;_<=s;_++){let y=_/s*Math.PI*2,b=Math.sin(y),V=-Math.cos(y);c.x=V*v.x+b*E.x,c.y=V*v.y+b*E.y,c.z=V*v.z+b*E.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let w=1;w<=t;w++)for(let v=1;v<=s;v++){let E=(s+1)*(w-1)+(v-1),_=(s+1)*w+(v-1),y=(s+1)*w+v,b=(s+1)*(w-1)+v;g.push(E,_,b),g.push(_,y,b)}}function M(){for(let w=0;w<=t;w++)for(let v=0;v<=s;v++)l.x=w/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qu(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=vs(i[t]);for(let s in n)e[s]=n[s]}return e}function Qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function k0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Ad={clone:vs,merge:tn},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=k0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},To=class extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ai=class extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ao=class extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function to(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tc:r=e,o=2*t-n;break;case Ac:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tc:a=e,c=2*n-t;break;case Ac:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),m=g*g,x=m*g,p=-u*x+2*u*m-u*g,M=(1+u)*x+(-1.5-2*u)*m+(-.5+u)*g+1,w=(-1-f)*x+(1.5+f)*m+.5*g,v=f*x-f*m;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+M*a[l+E]+w*a[c+E]+v*a[d+E];return r}},Co=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Lo=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Io=class extends Vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),m=1-g;for(let x=0;x!==o;++x)r[x]=a[l+x]*m+a[c+x]*g;return r}let u=o*2,f=e-1;for(let g=0;g!==o;++g){let m=a[l+g],x=a[c+g],p=f*u+g*2,M=d[p],w=d[p+1],v=e*u+g*2,E=h[v],_=h[v+1],y=X0(n,t,M,E,s);r[g]=Qd(y,m,w,_,x)}return r}};function Qd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Z0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function X0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Qd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Z0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),to(e.settings)&&(n.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Io(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break;case wc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;to(this.settings)&&(Ru(this.settings.inTangents,e),Ru(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;to(this.settings)&&(Cu(this.settings.inTangents,e),Cu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Zf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let m=t[d+g];if(m!==t[u+g]||m!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,to(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Cu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=mo;var Fi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Lr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Po.prototype.ValueTypeName="color";var Ho=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Ho.prototype.ValueTypeName="number";var No=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ni.slerpFlat(r,0,a,l-o,a,l,c);return r}},ea=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Mn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Lr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Mn{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="vector";var Lc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Lu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Lu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Lu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Uo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new Uo,ps=class{constructor(e){this.manager=e!==void 0?e:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mi={},Ic=class extends Error{constructor(e,t){super(e),this.response=t}},ta=class extends ps{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Lc.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:n,onError:s});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Mi[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,m=0,x=new ReadableStream({start(p){M();function M(){d.read().then(({done:w,value:v})=>{if(w)p.close();else{m+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:m,total:f});for(let _=0,y=h.length;_<y;_++){let b=h[_];b.onProgress&&b.onProgress(E)}p.enqueue(v),M()}},w=>{p.error(w)})}}});return new Response(x)}else throw new Ic(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Lc.add(`file:${e}`,l);let h=Mi[e];delete Mi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Mi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Mi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var na=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var bc=new gt,Iu=new $,Pu=new $,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Iu),Pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},no=new $,io=new ni,jn=new $,sa=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,io,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(no,io,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new $,Hu=new ye,Nu=new ye,Nt=class extends sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(Jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Nu),t.subVectors(Nu,Hu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Pc=class extends ia{constructor(){super(new Nt(90,1,.5,500)),this.isPointLightShadow=!0}},ra=class extends na{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},aa=class extends sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hc=class extends ia{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zs=-90,ks=1,sr=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nt(zs,ks,e,t);s.layers=this.layers,this.add(s);let r=new Nt(zs,ks,e,t);r.layers=this.layers,this.add(r);let a=new Nt(zs,ks,e,t);a.layers=this.layers,this.add(a);let o=new Nt(zs,ks,e,t);o.layers=this.layers,this.add(o);let c=new Nt(zs,ks,e,t);c.layers=this.layers,this.add(c);let l=new Nt(zs,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vo=class extends Nt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",q0=new RegExp("["+dh+"]","g"),fh="[^"+dh+"]",Y0="[^"+dh.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",fh),J0=/(WCOD+)?/.source.replace("WCOD",Y0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),ep=new RegExp("^"+$0+J0+K0+j0+"$"),tp=["material","materials","bones","map"],so=["__proto__","constructor","prototype"],Nc=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q0,"")}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(so.includes(n)||so.includes(t.objectIndex)||so.includes(s)||so.includes(r)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Nc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B4=new Float32Array(1);var Du=new gt,ms=class{constructor(e,t,n=0,s=1/0){this.ray=new Ur(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Du.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Du),this}intersectObject(e,t=!0,n=[]){return Dc(e,this,n,t),n.sort(Uu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Dc(e[s],this,n,t);return n.sort(Uu),n}};function Uu(i,e){return i.distance-e.distance}function Dc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Dc(r[a],e,t,!0)}}var Uc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Vu=new ye,Bi=class{constructor(e=new ye(1/0,1/0),t=new ye(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vu).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var zn=class{constructor(){this.type="ShapePath",this.color=new Ze,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Ft,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(c,l){let h=!1,d=l.length;for(let u=0,f=d-1;u<d;f=u++){let g=l[u],m=l[f];g.y>c.y!=m.y>c.y&&c.x<(m.x-g.x)*(c.y-g.y)/(m.y-g.y)+g.x&&(h=!h)}return h}function t(c,l){let h=l.getCenter(new ye);if(e(h,c))return h;let d=h.y,u=[],f=c.length;for(let g=0;g<f;g++){let m=c[g],x=c[(g+1)%f];if(m.y>d!=x.y>d){let p=m.x+(d-m.y)*(x.x-m.x)/(x.y-m.y);u.push(p)}}return u.length>1&&(u.sort((g,m)=>g-m),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ke('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(c=>c!==0):(c=>(c&1)!==0),r=[];for(let c of this.subPaths){let l=c.getPoints();if(l.length<3)continue;let h=xn.area(l);if(h===0)continue;let d=new Bi;for(let u=0;u<l.length;u++)d.expandByPoint(l[u]);r.push({subPath:c,points:l,boundingBox:d,interiorPoint:t(l,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((c,l)=>l.absArea-c.absArea);for(let c=0;c<r.length;c++){let l=r[c],h=0;for(let d=c-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(l.boundingBox)&&e(l.interiorPoint,u.points)){l.container=u.exclude?u.container:u,h=u.winding,l.winding+=h;break}}s(l.winding)===s(h)&&(l.exclude=!0)}for(let c of r)c.exclude||(c.role=c.container===null||c.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let c of r){if(c.exclude||c.role!=="outer")continue;let l=new Lt;l.curves=c.subPath.curves,a.push(l),o.set(c,l)}for(let c of r){if(c.exclude||c.role!=="hole")continue;let l=o.get(c.container);if(!l)continue;let h=new Ft;h.curves=c.subPath.curves,l.holes.push(h)}return a}};function ph(i,e,t,n){let s=np(n);switch(t){case nh:return i*e;case ko:return i*e/s.components*s.byteLength;case Go:return i*e/s.components*s.byteLength;case Gi:return i*e*2/s.components*s.byteLength;case Wo:return i*e*2/s.components*s.byteLength;case ih:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case Zo:return i*e*4/s.components*s.byteLength;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:case $o:return Math.max(i,16)*Math.max(e,8)/4;case Xo:case Yo:return Math.max(i,8)*Math.max(e,8)/2;case Jo:case Ko:case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jo:case pa:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xl:case _l:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ml:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ma:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function np(i){switch(i){case pn:case Kc:return{byteLength:1,components:1};case or:case jc:case Gn:return{byteLength:2,components:1};case Bo:case zo:return{byteLength:2,components:4};case kn:case Oo:case ln:return{byteLength:4,components:1};case eh:case th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hp(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let m=u[f],x=u[g];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let g=0,m=u.length;g<m;g++){let x=u[g];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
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
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ep=`#ifdef USE_BUMPMAP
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Np=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n1=`#ifdef USE_ANISOTROPY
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
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o1=`PhysicalMaterial material;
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
#endif`,l1=`uniform sampler2D dfgLUT;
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
}`,c1=`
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M1=`#if defined( USE_POINTS_UV )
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
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w1=`#if defined( USE_MORPHCOLORS )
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
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,A1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,H1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y1=`float getShadowMask() {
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
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,e2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s2=`#ifdef USE_TRANSMISSION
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
#endif`,r2=`#ifdef USE_TRANSMISSION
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u2=`uniform sampler2D t2D;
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
}`,d2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f2=`uniform float backgroundBlurriness;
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
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g2=`#include <common>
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
}`,x2=`#if DEPTH_PACKING == 3200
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
}`,_2=`#define DISTANCE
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
}`,y2=`#define DISTANCE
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
}`,M2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S2=`uniform float scale;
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
}`,b2=`uniform vec3 diffuse;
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
}`,w2=`#include <common>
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
}`,E2=`uniform vec3 diffuse;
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
}`,T2=`#define LAMBERT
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
}`,A2=`#define LAMBERT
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
}`,Q2=`#define MATCAP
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
}`,R2=`#define MATCAP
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
}`,C2=`#define NORMAL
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
}`,L2=`#define NORMAL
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
}`,I2=`#define PHONG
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
}`,P2=`#define PHONG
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
}`,H2=`#define STANDARD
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
}`,N2=`#define STANDARD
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
}`,D2=`#define TOON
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
}`,U2=`#define TOON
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
}`,V2=`uniform float size;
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
}`,F2=`uniform vec3 diffuse;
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
}`,O2=`#include <common>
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
}`,B2=`uniform vec3 color;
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
}`,z2=`uniform float rotation;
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
}`,k2=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:up,alphahash_pars_fragment:dp,alphamap_fragment:fp,alphamap_pars_fragment:pp,alphatest_fragment:mp,alphatest_pars_fragment:gp,aomap_fragment:xp,aomap_pars_fragment:_p,batching_pars_vertex:yp,batching_vertex:Mp,begin_vertex:vp,beginnormal_vertex:Sp,bsdfs:bp,iridescence_fragment:wp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:Rp,color_fragment:Cp,color_pars_fragment:Lp,color_pars_vertex:Ip,color_vertex:Pp,common:Hp,defaultnormal_vertex:Np,displacementmap_pars_vertex:Dp,displacementmap_vertex:Up,emissivemap_fragment:Vp,emissivemap_pars_fragment:Fp,colorspace_fragment:Op,colorspace_pars_fragment:Bp,envmap_fragment:zp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Gp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:n1,envmap_vertex:Zp,fog_vertex:Xp,fog_pars_vertex:qp,fog_fragment:Yp,fog_pars_fragment:$p,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:Kp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:e1,lights_pars_begin:t1,lights_toon_fragment:i1,lights_toon_pars_fragment:s1,lights_phong_fragment:r1,lights_phong_pars_fragment:a1,lights_physical_fragment:o1,lights_physical_pars_fragment:l1,lights_fragment_begin:c1,lights_fragment_maps:h1,lights_fragment_end:u1,lightprobes_pars_fragment:d1,logdepthbuf_fragment:f1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:x1,map_pars_fragment:_1,map_particle_fragment:y1,map_particle_pars_fragment:M1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:S1,morphinstance_vertex:b1,morphcolor_vertex:w1,morphnormal_vertex:E1,morphtarget_pars_vertex:T1,morphtarget_vertex:A1,normal_fragment_begin:Q1,normal_fragment_maps:R1,normal_pars_fragment:C1,normal_pars_vertex:L1,normal_vertex:I1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:H1,clearcoat_normal_fragment_maps:N1,clearcoat_pars_fragment:D1,iridescence_pars_fragment:U1,opaque_fragment:V1,packing:F1,premultiplied_alpha_fragment:O1,project_vertex:B1,dithering_fragment:z1,dithering_pars_fragment:k1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:W1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:X1,shadowmap_vertex:q1,shadowmask_pars_fragment:Y1,skinbase_vertex:$1,skinning_pars_vertex:J1,skinning_vertex:K1,skinnormal_vertex:j1,specularmap_fragment:e2,specularmap_pars_fragment:t2,tonemapping_fragment:n2,tonemapping_pars_fragment:i2,transmission_fragment:s2,transmission_pars_fragment:r2,uv_pars_fragment:a2,uv_pars_vertex:o2,uv_vertex:l2,worldpos_vertex:c2,background_vert:h2,background_frag:u2,backgroundCube_vert:d2,backgroundCube_frag:f2,cube_vert:p2,cube_frag:m2,depth_vert:g2,depth_frag:x2,distance_vert:_2,distance_frag:y2,equirect_vert:M2,equirect_frag:v2,linedashed_vert:S2,linedashed_frag:b2,meshbasic_vert:w2,meshbasic_frag:E2,meshlambert_vert:T2,meshlambert_frag:A2,meshmatcap_vert:Q2,meshmatcap_frag:R2,meshnormal_vert:C2,meshnormal_frag:L2,meshphong_vert:I2,meshphong_frag:P2,meshphysical_vert:H2,meshphysical_frag:N2,meshtoon_vert:D2,meshtoon_frag:U2,points_vert:V2,points_frag:F2,shadow_vert:O2,shadow_frag:B2,sprite_vert:z2,sprite_frag:k2},_a=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new on(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:xs});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===ys&&(t.minFilter=Gt),new sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Al=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sr(1,10,null),this._boxMesh=new ft(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ti||e.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ql(i,e,t){return new _a(i,{minFilter:ys,generateMipmaps:e,type:Gn,colorSpace:Ir,depthBuffer:t})}function ur(i,e,t){return new ri({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Zt,blending:xs,depthTest:!1,depthWrite:!1})}function Cd(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ld(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var G2=256,Id=256,W2=512,xh=class{constructor(e){this._cubeMapGenerator=new Al(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wl(6/r),16),G2),o=Math.min(2*a,Id),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ql(a,!1,!1),n.texture.minFilter=Gt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Z2());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ti||e.mapping===ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wl(s),Id),W2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ql(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Z2(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},hi={basic:{uniforms:tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:tn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:tn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ze(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:tn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:tn([De.points,De.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:tn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:tn([De.common,De.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:tn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:tn([De.sprite,De.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:tn([De.common,De.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:tn([De.lights,De.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};hi.physical={uniforms:tn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var El={r:0,b:0,g:0},X2=new gt,Kd=new We;Kd.set(-1,0,0,0,1,0,0,0,1);function q2(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,g=null;function m(E){let _=E.isScene===!0?E.background:null;if(_&&_.isTexture){let y=_.mapping;(y===Ti||y===ki||y===la||y===ca)&&E.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=x(E):_=e.get(_)}return _}function x(E){let _=E.background,y=f.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(E,y));let b=E.backgroundBlurriness;if(y.texture!==_||y.version!==_.pmremVersion||y.blurriness!==b){let V=_.image;if(!(V&&(_.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;g===null&&(g=new xh(i)),y.renderTarget=g.fromTexture(_,b,y.renderTarget),y.texture!==_&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),_.addEventListener("dispose",y.onTextureDispose),y.texture=_),y.version=_.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function p(E){let _=!1,y=m(E);y===null?w(a,o):y&&y.isColor&&(w(y,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,_){let y=m(_);y&&y.isCubeTexture?(l===void 0&&(l=new ft(new on(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:vs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,V,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(X2.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Kd),l.material.toneMapped=mt.getTransfer(y.colorSpace)!==yt,(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ft(new Wt(2,2),new ri({name:"BackgroundMaterial",uniforms:vs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=mt.getTransfer(y.colorSpace)!==yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function w(E,_){E.getRGB(El,uh(i)),t.buffers.color.setClear(El.r,El.g,El.b,_,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,_=1){a.set(E),o=_,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:p,addToRenderList:M,dispose:v}}function Y2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(W,ee,B,j,ne){let le=!1,se=d(W,j,B,ee);r!==se&&(r=se,l(r.object)),le=f(W,j,B,ne),le&&g(W,j,B,ne),ne!==null&&e.update(ne,i.ELEMENT_ARRAY_BUFFER),(le||a)&&(a=!1,v(W,ee,B,j),ne!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function c(){return i.createVertexArray()}function l(W){return i.bindVertexArray(W)}function h(W){return i.deleteVertexArray(W)}function d(W,ee,B,j){let ne=j.wireframe===!0,le=n[ee.id];le===void 0&&(le={},n[ee.id]=le);let se=W.isInstancedMesh===!0?W.id:0,oe=le[se];oe===void 0&&(oe={},le[se]=oe);let Z=oe[B.id];Z===void 0&&(Z={},oe[B.id]=Z);let q=Z[ne];return q===void 0&&(q=u(c()),Z[ne]=q),q}function u(W){let ee=[],B=[],j=[];for(let ne=0;ne<t;ne++)ee[ne]=0,B[ne]=0,j[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:B,attributeDivisors:j,object:W,attributes:{},index:null}}function f(W,ee,B,j){let ne=r.attributes,le=ee.attributes,se=0,oe=B.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let fe=ne[Z],ve=le[Z];if(ve===void 0&&(Z==="instanceMatrix"&&W.instanceMatrix&&(ve=W.instanceMatrix),Z==="instanceColor"&&W.instanceColor&&(ve=W.instanceColor)),fe===void 0||fe.attribute!==ve||ve&&fe.data!==ve.data)return!0;se++}return r.attributesNum!==se||r.index!==j}function g(W,ee,B,j){let ne={},le=ee.attributes,se=0,oe=B.getAttributes();for(let Z in oe)if(oe[Z].location>=0){let fe=le[Z];fe===void 0&&(Z==="instanceMatrix"&&W.instanceMatrix&&(fe=W.instanceMatrix),Z==="instanceColor"&&W.instanceColor&&(fe=W.instanceColor));let ve={};ve.attribute=fe,fe&&fe.data&&(ve.data=fe.data),ne[Z]=ve,se++}r.attributes=ne,r.attributesNum=se,r.index=j}function m(){let W=r.newAttributes;for(let ee=0,B=W.length;ee<B;ee++)W[ee]=0}function x(W){p(W,0)}function p(W,ee){let B=r.newAttributes,j=r.enabledAttributes,ne=r.attributeDivisors;B[W]=1,j[W]===0&&(i.enableVertexAttribArray(W),j[W]=1),ne[W]!==ee&&(i.vertexAttribDivisor(W,ee),ne[W]=ee)}function M(){let W=r.newAttributes,ee=r.enabledAttributes;for(let B=0,j=ee.length;B<j;B++)ee[B]!==W[B]&&(i.disableVertexAttribArray(B),ee[B]=0)}function w(W,ee,B,j,ne,le,se){se===!0?i.vertexAttribIPointer(W,ee,B,ne,le):i.vertexAttribPointer(W,ee,B,j,ne,le)}function v(W,ee,B,j){m();let ne=j.attributes,le=B.getAttributes(),se=ee.defaultAttributeValues;for(let oe in le){let Z=le[oe];if(Z.location>=0){let q=ne[oe];if(q===void 0&&(oe==="instanceMatrix"&&W.instanceMatrix&&(q=W.instanceMatrix),oe==="instanceColor"&&W.instanceColor&&(q=W.instanceColor)),q!==void 0){let fe=q.normalized,ve=q.itemSize,ae=e.get(q);if(ae===void 0)continue;let te=ae.buffer,Y=ae.type,re=ae.bytesPerElement,de=Y===i.INT||Y===i.UNSIGNED_INT||q.gpuType===Oo;if(q.isInterleavedBufferAttribute){let A=q.data,R=A.isInterleavedBuffer===!0?A.stride:A.itemSize,S=q.offset;if(A.isInstancedInterleavedBuffer||A.isInstancedBufferAttribute){for(let T=0;T<Z.locationSize;T++)p(Z.location+T,A.meshPerAttribute);W.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let T=0;T<Z.locationSize;T++)x(Z.location+T);i.bindBuffer(i.ARRAY_BUFFER,te);for(let T=0;T<Z.locationSize;T++)w(Z.location+T,ve/Z.locationSize,Y,fe,R*re,(S+ve/Z.locationSize*T)*re,de)}else{if(q.isInstancedBufferAttribute){for(let A=0;A<Z.locationSize;A++)p(Z.location+A,q.meshPerAttribute);W.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let A=0;A<Z.locationSize;A++)x(Z.location+A);i.bindBuffer(i.ARRAY_BUFFER,te);for(let A=0;A<Z.locationSize;A++)w(Z.location+A,ve/Z.locationSize,Y,fe,ve*re,ve/Z.locationSize*A*re,de)}}else if(se!==void 0){let fe=se[oe];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(Z.location,fe);break;case 3:i.vertexAttrib3fv(Z.location,fe);break;case 4:i.vertexAttrib4fv(Z.location,fe);break;default:i.vertexAttrib1fv(Z.location,fe)}}}}M()}function E(){V();for(let W in n){let ee=n[W];for(let B in ee){let j=ee[B];for(let ne in j){let le=j[ne];for(let se in le)h(le[se].object),delete le[se];delete j[ne]}}delete n[W]}}function _(W){if(n[W.id]===void 0)return;let ee=n[W.id];for(let B in ee){let j=ee[B];for(let ne in j){let le=j[ne];for(let se in le)h(le[se].object),delete le[se];delete j[ne]}}delete n[W.id]}function y(W){for(let ee in n){let B=n[ee];for(let j in B){let ne=B[j];if(ne[W.id]===void 0)continue;let le=ne[W.id];for(let se in le)h(le[se].object),delete le[se];delete ne[W.id]}}}function b(W){for(let ee in n){let B=n[ee],j=W.isInstancedMesh===!0?W.id:0,ne=B[j];if(ne!==void 0){for(let le in ne){let se=ne[le];for(let oe in se)h(se[oe].object),delete se[oe];delete ne[le]}delete B[j],Object.keys(B).length===0&&delete n[ee]}}}function V(){H(),a=!0,r!==s&&(r=s,l(r.object))}function H(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:H,dispose:E,releaseStatesOfGeometry:_,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:m,enableAttribute:x,disableUnusedAttributes:M}}function $2(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function J2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Wn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==pn&&y!==ln&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:v,maxSamples:E,samples:_}}function K2(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Vn,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,m=d.clipIntersection,x=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{let M=r?0:n,w=M*4,v=p.clippingState||null;c.value=v,v=h(g,u,w,f);for(let E=0;E!==w;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let m=d!==null?d.length:0,x=null;if(m!==0){if(x=c.value,g!==!0||x===null){let p=f+m*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let w=0,v=f;w!==m;++w,v+=4)a.copy(d[w]).applyMatrix4(M,o),a.normal.toArray(x,v),x[v+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,x}}var Pd=256,j2=3,em=20,jd=256,ef=16,tm=3,nm=new $,im=new Ze,hr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Al(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=nm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,m=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(e.background=c.getClearColor(im));let x=new sr(n,s,h);return x.position.copy(o),x.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=m,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pd,wl(e))}_fromTexture(e,t){e.mapping===Ti||e.mapping===ki?this._setSize(e.image.length===0?Pd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ql(e,!1,!1),n=Math.log2(e)-j2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ql(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sm(),this._integrationMaterial=rm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ef);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=am());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function sm(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function rm(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function am(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${em}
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
	`)}function om(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===la||f===ca)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let m=new _a(g.height);return m.fromEquirectangularTexture(i,u),e.set(u,m),u.addEventListener("dispose",l),o(m.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===la||f===ca,m=f===Ti||f===ki;if(g||m){let x=t.get(u),p=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new hr(i)),x=g?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return g&&M&&M.height>0||m&&M&&c(M)?(n===null&&(n=new hr(i)),x=g?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,f){return f===la?u.mapping=Ti:f===ca&&(u.mapping=ki),u}function c(u){let f=0,g=6;for(let m=0;m<g;m++)u[m]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function lm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Tn("WebGLRenderer: "+n+" extension not supported."),s}}}function cm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let m=r.get(g);m&&(e.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function h(g){let m=g.attributes;for(let x in m)e.update(m[x],i.ARRAY_BUFFER)}function d(g){let m=g.index,x=g.attributes.position,p=0;if(x===void 0)return;let M=m!==null?m.count:x.count-1,w=x.count>=65535?js:Ks,v=new w(Math.ceil(M/3)*6,1),E=v.array;if(m!==null){let y=m.array;p=m.version;for(let b=0,V=0;b<M;b+=3){let H=y[b+0],W=y[b+1],ee=y[b+2];E[V++]=H,E[V++]=W,E[V++]=W,E[V++]=ee,E[V++]=ee,E[V++]=H}}else{p=x.version;for(let y=0,b=0;y<M;y+=3){let V=y+0,H=y+1,W=y+2;E[b++]=V,E[b++]=H,E[b++]=H,E[b++]=W,E[b++]=W,E[b++]=V}}v.version=p;let _=r.get(g);_&&e.remove(_),r.set(g,v)}function u(g){let m=r.get(g);if(m){let x=g.index;x!==null&&m.version<x.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let m=s[g].deref();m!==void 0&&c(m)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function hm(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];t.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function um(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dm(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let V=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),m===!0&&(w=3);let v=o.attributes.position.count*w,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let _=new Float32Array(v*E*4*d),y=new Nr(_,v,E,d);y.type=ln,y.needsUpdate=!0;let b=w*4;for(let H=0;H<d;H++){let W=x[H],ee=p[H],B=M[H],j=v*E*4*H;for(let ne=0;ne<W.count;ne++){let le=ne*b;f===!0&&(s.fromBufferAttribute(W,ne),_[j+le+0]=s.x,_[j+le+1]=s.y,_[j+le+2]=s.z,_[j+le+3]=0),g===!0&&(s.fromBufferAttribute(ee,ne),_[j+le+4]=s.x,_[j+le+5]=s.y,_[j+le+6]=s.z,_[j+le+7]=0),m===!0&&(s.fromBufferAttribute(B,ne),_[j+le+8]=s.x,_[j+le+9]=s.y,_[j+le+10]=s.z,_[j+le+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new ye(v,E)},n.set(o,u),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fm(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var pm={[Gc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[Ei]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[Xc]:"CUSTOM_TONE_MAPPING"};function mm(i,e,t,n,s,r){let a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Mt;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let d=new To({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ft(h,d),f=new aa(-1,1,1,-1,0,1),g=null,m=null,x=!1,p,M=null,w=[],v=!1,E=performance.now();this.setSize=function(_,y){a.setSize(_,y),o!==null&&o.setSize(_,y),c!==null&&c.setSize(_,y);for(let b=0;b<w.length;b++){let V=w[b];V.setSize&&V.setSize(_,y)}},this.setEffects=function(_){w=_,v=w.length>0&&w[0].isRenderPass===!0;let y=a.width,b=a.height;w.length>0&&o===null&&(o=new _n(y,b,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),c=new _n(y,b,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let V=s===!0&&w.some(H=>H.needsDepthTexture===!0);V!==(a.depthTexture!==null)&&(V===!0&&l===null&&(l=new wi(y,b),r===!0&&(l.format=li,l.type=Ms)),a.dispose(),a.depthTexture=V?l:null,a.resolveDepthBuffer=V,a.storeMultisampledDepthBuffer=V);for(let H=0;H<w.length;H++){let W=w[H];W.setSize&&W.setSize(y,b),V&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(l)}},this.begin=function(_,y){if(x||_.toneMapping===oi&&w.length===0)return!1;if(M=y,y!==null){let b=y.width,V=y.height;(a.width!==b||a.height!==V)&&this.setSize(b,V)}return v===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=oi,!0},this.hasRenderPass=function(){return v},this.end=function(_){_.toneMapping=p,x=!0;let y=performance.now(),b=(y-E)/1e3;E=y;let V=a,H=o;for(let W=0;W<w.length;W++){let ee=w[W];ee.enabled!==!1&&(ee.render(_,H,V,b),ee.needsSwap!==!1&&(V=H,H=H===o?c:o))}if(g!==_.outputColorSpace||m!==_.toneMapping){g=_.outputColorSpace,m=_.toneMapping,d.defines={},mt.getTransfer(g)===yt&&(d.defines.SRGB_TRANSFER="");let W=pm[m];W&&(d.defines[W]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=V.texture,_.setRenderTarget(M),_.render(u,f),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var tf=new an,nf=new wi(1,1),sf=new Or(1),rf=new Nr,af=new yo,of=new Fr,Hd=[],Nd=[],Dd=new Float32Array(16),Ud=new Float32Array(9),Vd=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hd[s];if(r===void 0&&(r=new Float32Array(s),Hd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rl(i,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Vd.set(n),i.uniformMatrix2fv(this.addr,!1,Vd),Bt(t,n)}}function vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),Bt(t,n)}}function Sm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;Dd.set(n),i.uniformMatrix4fv(this.addr,!1,Dd),Bt(t,n)}}function bm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function Am(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Cl(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function Lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cl(nf):r=tf,t.setTexture2D(e||r,s)}function Im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||af,s)}function Pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cl(sf):r=of,t.setTextureCube(e||r,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rf,s)}function Nm(i){switch(i){case 5126:return gm;case 35664:return xm;case 35665:return _m;case 35666:return ym;case 35674:return Mm;case 35675:return vm;case 35676:return Sm;case 5124:case 35670:return bm;case 35667:case 35671:return wm;case 35668:case 35672:return Em;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Qm;case 36295:return Rm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Pm;case 36289:case 36303:case 36311:case 36292:return Hm}}function Dm(i,e){i.uniform1fv(this.addr,e)}function Um(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vm(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Fm(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function Om(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Bm(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zm(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function km(i,e){i.uniform1iv(this.addr,e)}function Gm(i,e){i.uniform2iv(this.addr,e)}function Wm(i,e){i.uniform3iv(this.addr,e)}function Zm(i,e){i.uniform4iv(this.addr,e)}function Xm(i,e){i.uniform1uiv(this.addr,e)}function qm(i,e){i.uniform2uiv(this.addr,e)}function Ym(i,e){i.uniform3uiv(this.addr,e)}function $m(i,e){i.uniform4uiv(this.addr,e)}function Jm(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cl(nf):a=tf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Km(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||af,r[a])}function jm(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cl(sf):a=of;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function e3(i,e,t){let n=this.cache,s=e.length,r=Rl(t,s);Ot(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rf,r[a])}function t3(i){switch(i){case 5126:return Dm;case 35664:return Um;case 35665:return Vm;case 35666:return Fm;case 35674:return Om;case 35675:return Bm;case 35676:return zm;case 5124:case 35670:return km;case 35667:case 35671:return Gm;case 35668:case 35672:return Wm;case 35669:case 35673:return Zm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return e3}}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nm(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t3(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function Fd(i,e){i.seq.push(e),i.map[e.id]=e}function n3(i,e,t){let n=i.name,s=n.length;for(mh.lastIndex=0;;){let r=mh.exec(n),a=mh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Fd(t,l===void 0?new _h(o,i,e):new yh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Mh(o),Fd(t,d)),t=d}}}var cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);n3(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Od(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i3=37297,s3=0;function r3(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bd=new We;function a3(i){mt._getMatrix(Bd,mt.workingColorSpace,i);let e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+r3(i.getShaderSource(e),o)}else return r}function o3(i,e){let t=a3(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l3={[Gc]:"Linear",[Wc]:"Reinhard",[Zc]:"Cineon",[Ei]:"ACESFilmic",[qc]:"AgX",[Yc]:"Neutral",[Xc]:"Custom"};function c3(i,e){let t=l3[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tl=new $;function h3(){mt.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),e=Tl.y.toFixed(4),t=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function d3(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function f3(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xa(i){return i!==""}function kd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p3=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(p3,m3)}function m3(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return vh(t)}var g3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(i){return i.replace(g3,x3)}function x3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _3={[gs]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function y3(i){return _3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var M3={[ki]:"ENVMAP_MODE_REFRACTION"};function v3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":M3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S3={[kc]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function b3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":S3[i.combine]||"ENVMAP_BLENDING_NONE"}function w3(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=y3(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v3(t),d=b3(t),u=u3(t),f=d3(r),g=s.createProgram(),m,x,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xa).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xa).join(`
`),x.length>0&&(x+=`
`)):(m=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),x=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?ot.tonemapping_pars_fragment:"",t.toneMapping!==oi?c3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,o3("linearToOutputTexel",t.outputColorSpace),h3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=vh(a),a=kd(a,t),a=Gd(a,t),o=vh(o),o=kd(o,t),o=Gd(o,t),a=Wd(a),o=Wd(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=p+m+a,w=p+x+o,v=Od(s,s.VERTEX_SHADER,M),E=Od(s,s.FRAGMENT_SHADER,w);s.attachShader(g,v),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(H){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(g)||"",ee=s.getShaderInfoLog(v)||"",B=s.getShaderInfoLog(E)||"",j=W.trim(),ne=ee.trim(),le=B.trim(),se=!0,oe=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,E);else{let Z=zd(s,v,"vertex"),q=zd(s,E,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+j+`
`+Z+`
`+q)}else j!==""?Ke("WebGLProgram: Program Info Log:",j):(ne===""||le==="")&&(oe=!1);oe&&(H.diagnostics={runnable:se,programLog:j,vertexShader:{log:ne,prefix:m},fragmentShader:{log:le,prefix:x}})}s.deleteShader(v),s.deleteShader(E),y=new cr(s,g),b=f3(s,g)}let y;this.getUniforms=function(){return y===void 0&&_(this),y};let b;this.getAttributes=function(){return b===void 0&&_(this),b};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(g,i3)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var E3=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bh(e),t.set(e,n)),n}},bh=class{constructor(e){this.id=E3++,this.code=e,this.usedTimes=0}};function T3(i){return i===Gi||i===pa||i===ma}function A3(i,e,t,n,s,r){let a=new $s,o=new Sh,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,b,V,H,W,ee){let B=H.fog,j=W.geometry,ne=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?H.environment:null,le=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,se=e.get(y.envMap||ne,le),oe=u[y.type],Z=n.precision;y.precision!==null&&(Z=n.getMaxPrecision(y.precision),Z!==y.precision&&Ke("WebGLProgram.getParameters:",y.precision,"not supported, using",Z,"instead."));let q=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,fe=q!==void 0?q.length:0,ve=0;j.morphAttributes.position!==void 0&&(ve=1),j.morphAttributes.normal!==void 0&&(ve=2),j.morphAttributes.color!==void 0&&(ve=3);let ae,te,Y,re;if(oe){let Ne=hi[oe];ae=Ne.vertexShader,te=Ne.fragmentShader}else{ae=y.vertexShader,te=y.fragmentShader;let Ne=o.getVertexShaderStage(y),at=o.getFragmentShaderStage(y);o.update(y,Ne,at),Y=Ne.id,re=at.id}let de=i.getRenderTarget(),A=i.state.buffers.depth.getReversed(),R=W.isInstancedMesh===!0,S=W.isBatchedMesh===!0,T=!!y.map,P=!!y.matcap,F=!!se,I=F&&se.isPMREMTexture===!0,N=!!y.aoMap,U=!!y.lightMap,O=!!y.bumpMap&&y.wireframe===!1,L=!!y.normalMap,K=!!y.displacementMap,ie=!!y.emissiveMap,z=!!y.metalnessMap,k=!!y.roughnessMap,ge=y.anisotropy>0,G=y.clearcoat>0,qe=y.diffuseRoughness>0,et=y.dispersion>0,Ye=y.retroreflectivity>0,be=y.iridescence>0,dt=y.sheen>0,Oe=y.transmission>0,Ve=ge&&!!y.anisotropyMap,D=G&&!!y.clearcoatMap,Q=G&&!!y.clearcoatNormalMap,ce=G&&!!y.clearcoatRoughnessMap,we=qe&&!!y.diffuseRoughnessMap,Se=be&&!!y.iridescenceMap,Ae=be&&!!y.iridescenceThicknessMap,Me=dt&&!!y.sheenColorMap,pe=dt&&!!y.sheenRoughnessMap,xe=!!y.specularMap,Ce=!!y.specularColorMap,Fe=!!y.specularIntensityMap,X=Oe&&!!y.transmissionMap,_e=Oe&&!!y.thicknessMap,Ee=!!y.gradientMap,Qe=!!y.alphaMap,Pe=y.alphaTest>0,He=!!y.alphaHash,je=!!y.extensions,Te=oi;y.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Te=i.toneMapping);let rt=I?se.isCompressedCubeTexture?se.image[0].mipmaps:se.mipmaps:null,Ge={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:ae,fragmentShader:te,defines:y.defines,customVertexShaderID:Y,customFragmentShaderID:re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Z,batching:S,batchingColor:S&&W._colorsTexture!==null,instancing:R,instancingColor:R&&W.instanceColor!==null,instancingMorph:R&&W.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:T,matcap:P,envMap:F,envMapMode:F&&se.mapping,envMapPMREM:I,envMapMaxLod:I?rt.length-1:null,envMapSize:I?rt[0].width:null,aoMap:N,lightMap:U,bumpMap:O,normalMap:L,displacementMap:K,emissiveMap:ie,normalMapObjectSpace:L&&y.normalMapType===hd,normalMapTangentSpace:L&&y.normalMapType===bl,packedNormalMap:L&&y.normalMapType===bl&&T3(y.normalMap.format),metalnessMap:z,roughnessMap:k,anisotropy:ge,anisotropyMap:Ve,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:Q,clearcoatRoughnessMap:ce,diffuseRoughness:qe,diffuseRoughnessMap:we,dispersion:et,retroreflection:Ye,iridescence:be,iridescenceMap:Se,iridescenceThicknessMap:Ae,sheen:dt,sheenColorMap:Me,sheenRoughnessMap:pe,specularMap:xe,specularColorMap:Ce,specularIntensityMap:Fe,transmission:Oe,transmissionMap:X,thicknessMap:_e,gradientMap:Ee,opaque:y.transparent===!1&&y.blending===ar&&y.alphaToCoverage===!1,alphaMap:Qe,alphaTest:Pe,alphaHash:He,combine:y.combine,mapUv:T&&f(y.map.channel),aoMapUv:N&&f(y.aoMap.channel),lightMapUv:U&&f(y.lightMap.channel),bumpMapUv:O&&f(y.bumpMap.channel),normalMapUv:L&&f(y.normalMap.channel),displacementMapUv:K&&f(y.displacementMap.channel),emissiveMapUv:ie&&f(y.emissiveMap.channel),metalnessMapUv:z&&f(y.metalnessMap.channel),roughnessMapUv:k&&f(y.roughnessMap.channel),anisotropyMapUv:Ve&&f(y.anisotropyMap.channel),clearcoatMapUv:D&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:Q&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:pe&&f(y.sheenRoughnessMap.channel),specularMapUv:xe&&f(y.specularMap.channel),specularColorMapUv:Ce&&f(y.specularColorMap.channel),specularIntensityMapUv:Fe&&f(y.specularIntensityMap.channel),transmissionMapUv:X&&f(y.transmissionMap.channel),thicknessMapUv:_e&&f(y.thicknessMap.channel),alphaMapUv:Qe&&f(y.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(L||ge),vertexNormals:!!j.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!j.attributes.uv&&(T||Qe),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||j.attributes.normal===void 0&&L===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ve,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:ee.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:T&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===yt,decodeVideoTextureEmissive:ie&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xt,flipSided:y.side===Zt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:je&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&y.extensions.multiDraw===!0||S)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function m(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let V in y.defines)b.push(V),b.push(y.defines[V]);return y.isRawShaderMaterial===!1&&(x(b,y),p(b,y)),b.push(y.customProgramCacheKey),b.join()}function x(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function p(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let b=u[y.type],V;if(b){let H=hi[b];V=Ad.clone(H.uniforms)}else V=y.uniforms;return V}function w(y,b){let V=h.get(b);return V!==void 0?++V.usedTimes:(V=new w3(i,b,y,s),l.push(V),h.set(b,V)),V}function v(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function _(){o.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:w,releaseProgram:v,releaseShaderCache:E,programs:l,dispose:_}}function Q3(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function R3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Xd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,m,x,p){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},i[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=m,M.renderOrder=u.renderOrder,M.z=x,M.group=p),e++,M}function c(u,f,g,m,x,p,M){M.reversedDepth===!0&&(x=-x);let w=o(u,f,g,m,x,p);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):t.push(w)}function l(u,f,g,m,x,p){let M=o(u,f,g,m,x,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||R3),n.length>1&&n.sort(f||Xd),s.length>1&&s.sort(f||Xd)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function C3(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new qd,i.set(n,[a])):s>=r.length?(a=new qd,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function L3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new Ze};break;case"SpotLight":t={position:new $,direction:new $,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function I3(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P3=0;function H3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function N3(i){let e=new L3,t=I3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new gt,a=new gt;function o(l){let h=0,d=0,u=0,f=0,g=0,m=0,x=0,p=0,M=0,w=0,v=0,E=0,_=0,y=0,b=0,V=0;l.sort(H3);for(let W=0,ee=l.length;W<ee;W++){let B=l[W],j=B.color,ne=B.intensity,le=B.distance,se=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Gi?se=B.shadow.map.texture:se=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=j.r*ne,d+=j.g*ne,u+=j.b*ne;else if(B.isSunLight){let oe=e.get(B);if(oe.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,q=t.get(B);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=se;let fe=Z.getViewportCount();for(let ve=0;ve<fe;ve++)n.sunShadowMatrix[m+ve]=Z.getMatrix(ve),n.sunShadowCascade[m+ve]=Z._cascadeData[ve];m+=fe,g++}n.sun[f]=oe,f++}else if(B.isDirectionalLight){let oe=e.get(B);if(oe.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,q=t.get(B);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.directionalShadow[x]=q,n.directionalShadowMap[x]=se,n.directionalShadowMatrix[x]=B.shadow.matrix,E++}n.directional[x]=oe,x++}else if(B.isSpotLight){let oe=e.get(B);oe.position.setFromMatrixPosition(B.matrixWorld),oe.color.copy(j).multiplyScalar(ne),oe.distance=le,oe.coneCos=Math.cos(B.angle),oe.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),oe.decay=B.decay,n.spot[M]=oe;let Z=B.shadow;if(B.map&&(n.spotLightMap[b]=B.map,b++,Z.updateMatrices(B),B.castShadow&&V++),n.spotLightMatrix[M]=Z.matrix,B.castShadow){let q=t.get(B);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=se,y++}M++}else if(B.isRectAreaLight){let oe=e.get(B);oe.color.copy(j).multiplyScalar(ne),oe.halfWidth.set(B.width*.5,0,0),oe.halfHeight.set(0,B.height*.5,0),n.rectArea[w]=oe,w++}else if(B.isPointLight){let oe=e.get(B);if(oe.color.copy(B.color).multiplyScalar(B.intensity),oe.distance=B.distance,oe.decay=B.decay,B.castShadow){let Z=B.shadow,q=t.get(B);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,q.shadowCameraNear=Z.camera.near,q.shadowCameraFar=Z.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=se,n.pointShadowMatrix[p]=B.shadow.matrix,_++}n.point[p]=oe,p++}else if(B.isHemisphereLight){let oe=e.get(B);oe.skyColor.copy(B.color).multiplyScalar(ne),oe.groundColor.copy(B.groundColor).multiplyScalar(ne),n.hemi[v]=oe,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let H=n.hash;(H.sunLength!==f||H.directionalLength!==x||H.pointLength!==p||H.spotLength!==M||H.rectAreaLength!==w||H.hemiLength!==v||H.numSunShadows!==g||H.numDirectionalShadows!==E||H.numPointShadows!==_||H.numSpotShadows!==y||H.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=x,n.spot.length=M,n.rectArea.length=w,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-V,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=V,H.sunLength=f,H.directionalLength=x,H.pointLength=p,H.spotLength=M,H.rectAreaLength=w,H.hemiLength=v,H.numSunShadows=g,H.numDirectionalShadows=E,H.numPointShadows=_,H.numSpotShadows=y,H.numSpotMaps=b,n.version=P3++)}function c(l,h){let d=0,u=0,f=0,g=0,m=0,x=0,p=h.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){let v=l[M];if(v.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(v.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function Yd(i){let e=new N3(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function D3(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Yd(i),e.set(s,[o])):r>=a.length?(o=new Yd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var U3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V3=`uniform sampler2D shadow_pass;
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
}`,F3=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],O3=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],$d=new gt,ga=new $,gh=new $;function B3(i,e,t){let n=new Ui,s=new ye,r=new ye,a=new bt,o=new Ao,c=new Qo,l={},h=t.maxTextureSize,d={[zi]:Zt,[Zt]:zi,[Xt]:Xt},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:U3,fragmentShader:V3}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ft(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let p=this.type;this.render=function(_,y,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===Bu&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs);let V=i.getRenderTarget(),H=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(xs),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let B=p!==this.type;B&&y.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(ne=>ne.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,ne=_.length;j<ne;j++){let le=_[j],se=le.shadow;if(se===void 0){Ke("WebGLShadowMap:",le,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;s.copy(se.mapSize);let oe=se.getFrameExtents();s.multiply(oe),r.copy(se.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,se.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,se.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(se.camera._reversedDepth=Z,se.map===null||B===!0){if(se.map!==null&&(se.map.depthTexture!==null&&(se.map.depthTexture.dispose(),se.map.depthTexture=null),se.map.dispose()),this.type===rr){if(le.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}se.map=new _n(s.x,s.y,{format:Gi,type:Gn,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),se.map.texture.name=le.name+".shadowMap",se.map.depthTexture=new wi(s.x,s.y,ln),se.map.depthTexture.name=le.name+".shadowMapDepth",se.map.depthTexture.format=ei,se.map.depthTexture.compareFunction=null,se.map.depthTexture.minFilter=Ct,se.map.depthTexture.magFilter=Ct}else le.isPointLight?(se.map=new _a(s.x),se.map.depthTexture=new Or(s.x,kn)):(se.map=new _n(s.x,s.y),se.map.depthTexture=new wi(s.x,s.y,kn)),se.map.depthTexture.name=le.name+".shadowMap",se.map.depthTexture.format=ei,this.type===gs?(se.map.depthTexture.compareFunction=Z?rh:sh,se.map.depthTexture.minFilter=Gt,se.map.depthTexture.magFilter=Gt):(se.map.depthTexture.compareFunction=null,se.map.depthTexture.minFilter=Ct,se.map.depthTexture.magFilter=Ct);se.camera.updateProjectionMatrix()}se.map.isWebGLCubeRenderTarget!==!0&&(se.map.width!==s.x||se.map.height!==s.y)&&se.map.setSize(s.x,s.y);let q=se.map.isWebGLCubeRenderTarget?6:se.getViewportCount();le.isPointLight!==!0&&se.updateMatrices(le,b);let fe=(se.camera.layers.mask&4294967294)!==0?se.camera.layers:b.layers;for(let ve=0;ve<q;ve++){let ae=se.getCamera(ve);if(le.isPointLight){let te=se.camera,Y=se.matrix,re=le.distance||te.far;re!==te.far&&(te.far=re,te.updateProjectionMatrix()),ga.setFromMatrixPosition(le.matrixWorld),te.position.copy(ga),gh.copy(te.position),gh.add(F3[ve]),te.up.copy(O3[ve]),te.lookAt(gh),te.updateMatrixWorld(),Y.makeTranslation(-ga.x,-ga.y,-ga.z),$d.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),se._frustum.setFromProjectionMatrix($d,te.coordinateSystem,te.reversedDepth)}if(se.map.isWebGLCubeRenderTarget)i.setRenderTarget(se.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(se.map),i.clear());let te=se.getViewport(ve);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),ee.viewport(a)}n=se.getFrustum(ve),v(y,b,ae,le,fe,this.type)}se.isPointLightShadow!==!0&&this.type===rr&&M(se,b),se.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(V,H,W)};function M(_,y){let b=e.update(m);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new _n(s.x,s.y,{format:Gi,type:Gn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(y,null,b,u,m,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(y,null,b,f,m,null)}function w(_,y,b,V){let H=null,W=b.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(W!==void 0)H=W;else if(H=b.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let ee=H.uuid,B=y.uuid,j=l[ee];j===void 0&&(j={},l[ee]=j);let ne=j[B];ne===void 0&&(ne=H.clone(),j[B]=ne,y.addEventListener("dispose",E)),H=ne}if(H.visible=y.visible,H.wireframe=y.wireframe,V===rr?H.side=y.shadowSide!==null?y.shadowSide:y.side:H.side=y.shadowSide!==null?y.shadowSide:d[y.side],H.alphaMap=y.alphaMap,H.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,H.map=y.map,H.clipShadows=y.clipShadows,H.clippingPlanes=y.clippingPlanes,H.clipIntersection=y.clipIntersection,H.displacementMap=y.displacementMap,H.displacementScale=y.displacementScale,H.displacementBias=y.displacementBias,H.wireframeLinewidth=y.wireframeLinewidth,H.linewidth=y.linewidth,b.isPointLight===!0&&H.isMeshDistanceMaterial===!0){let ee=i.properties.get(H);ee.light=b}return H}function v(_,y,b,V,H,W){if(_.visible===!1)return;if(_.layers.test(H)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&W===rr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,_.matrixWorld);let j=e.update(_),ne=_.material;if(Array.isArray(ne)){let le=j.groups;for(let se=0,oe=le.length;se<oe;se++){let Z=le[se],q=ne[Z.materialIndex];if(q&&q.visible){let fe=w(_,q,V,W);_.onBeforeShadow(i,_,y,b,j,fe,Z),i.renderBufferDirect(b,null,j,fe,_,Z),_.onAfterShadow(i,_,y,b,j,fe,Z)}}}else if(ne.visible){let le=w(_,ne,V,W);_.onBeforeShadow(i,_,y,b,j,le,null),i.renderBufferDirect(b,null,j,le,_,null),_.onAfterShadow(i,_,y,b,j,le,null)}}let B=_.children;for(let j=0,ne=B.length;j<ne;j++)v(B[j],y,b,V,H,W)}function E(_){_.target.removeEventListener("dispose",E);for(let b in l){let V=l[b],H=_.target.uuid;H in V&&(V[H].dispose(),delete V[H])}}}function z3(i,e){function t(){let X=!1,_e=new bt,Ee=null,Qe=new bt(0,0,0,0);return{setMask:function(Pe){Ee!==Pe&&!X&&(i.colorMask(Pe,Pe,Pe,Pe),Ee=Pe)},setLocked:function(Pe){X=Pe},setClear:function(Pe,He,je,Te,rt){rt===!0&&(Pe*=Te,He*=Te,je*=Te),_e.set(Pe,He,je,Te),Qe.equals(_e)===!1&&(i.clearColor(Pe,He,je,Te),Qe.copy(_e))},reset:function(){X=!1,Ee=null,Qe.set(-1,0,0,0)}}}function n(){let X=!1,_e=!1,Ee=null,Qe=null,Pe=null;return{setReversed:function(He){if(_e!==He){let je=e.get("EXT_clip_control");He?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),_e=He;let Te=Pe;Pe=null,this.setClear(Te)}},getReversed:function(){return _e},setTest:function(He){He?A(i.DEPTH_TEST):R(i.DEPTH_TEST)},setMask:function(He){Ee!==He&&!X&&(i.depthMask(He),Ee=He)},setFunc:function(He){if(_e&&(He=vd[He]),Qe!==He){switch(He){case oo:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case co:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case ho:i.depthFunc(i.EQUAL);break;case uo:i.depthFunc(i.GEQUAL);break;case fo:i.depthFunc(i.GREATER);break;case po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Qe=He}},setLocked:function(He){X=He},setClear:function(He){Pe!==He&&(Pe=He,_e&&(He=1-He),i.clearDepth(He))},reset:function(){X=!1,Ee=null,Qe=null,Pe=null,_e=!1}}}function s(){let X=!1,_e=null,Ee=null,Qe=null,Pe=null,He=null,je=null,Te=null,rt=null;return{setTest:function(Ge){X||(Ge?A(i.STENCIL_TEST):R(i.STENCIL_TEST))},setMask:function(Ge){_e!==Ge&&!X&&(i.stencilMask(Ge),_e=Ge)},setFunc:function(Ge,Ne,at){(Ee!==Ge||Qe!==Ne||Pe!==at)&&(i.stencilFunc(Ge,Ne,at),Ee=Ge,Qe=Ne,Pe=at)},setOp:function(Ge,Ne,at){(He!==Ge||je!==Ne||Te!==at)&&(i.stencilOp(Ge,Ne,at),He=Ge,je=Ne,Te=at)},setLocked:function(Ge){X=Ge},setClear:function(Ge){rt!==Ge&&(i.clearStencil(Ge),rt=Ge)},reset:function(){X=!1,_e=null,Ee=null,Qe=null,Pe=null,He=null,je=null,Te=null,rt=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],m=null,x=!1,p=null,M=null,w=null,v=null,E=null,_=null,y=null,b=new Ze(0,0,0),V=0,H=!1,W=null,ee=null,B=null,j=null,ne=null,le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),se=!1,oe=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Z)[1]),se=oe>=1):Z.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),se=oe>=2);let q=null,fe={},ve=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),te=new bt().fromArray(ve),Y=new bt().fromArray(ae);function re(X,_e,Ee,Qe){let Pe=new Uint8Array(4),He=i.createTexture();i.bindTexture(X,He),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<Ee;je++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Qe,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(_e+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return He}let de={};de[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),A(i.DEPTH_TEST),a.setFunc(Ws),L(!1),K(Vc),A(i.CULL_FACE),U(xs);function A(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function R(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function S(X,_e){return X===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===_e&&u[i.READ_FRAMEBUFFER]===_e?!1:(i.bindFramebuffer(i.FRAMEBUFFER,_e),u[i.DRAW_FRAMEBUFFER]=_e,u[i.READ_FRAMEBUFFER]=_e,!0):u[X]===_e?!1:(i.bindFramebuffer(X,_e),u[X]=_e,!0)}function T(X){return X===i.FRAMEBUFFER&&(X=i.DRAW_FRAMEBUFFER),u[X]||null}function P(X,_e){let Ee=g,Qe=!1;if(X){Ee=f.get(_e),Ee===void 0&&(Ee=[],f.set(_e,Ee));let Pe=X.textures;if(Ee.length!==Pe.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let He=0,je=Pe.length;He<je;He++)Ee[He]=i.COLOR_ATTACHMENT0+He;Ee.length=Pe.length,Qe=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Qe=!0);Qe&&i.drawBuffers(Ee)}function F(X){return m!==X?(i.useProgram(X),m=X,!0):!1}let I={[_s]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};I[Wu]=i.MIN,I[Zu]=i.MAX;let N={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[ed]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[nd]:i.CONSTANT_COLOR,[id]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[rd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(X,_e,Ee,Qe,Pe,He,je,Te,rt,Ge){if(X===xs){x===!0&&(R(i.BLEND),x=!1);return}if(x===!1&&(A(i.BLEND),x=!0),X!==zu){if(X!==p||Ge!==H){if((M!==_s||E!==_s)&&(i.blendEquation(i.FUNC_ADD),M=_s,E=_s),Ge)switch(X){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",X);break}else switch(X){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oc:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",X);break}w=null,v=null,_=null,y=null,b.set(0,0,0),V=0,p=X,H=Ge}return}Pe=Pe||_e,He=He||Ee,je=je||Qe,(_e!==M||Pe!==E)&&(i.blendEquationSeparate(I[_e],I[Pe]),M=_e,E=Pe),(Ee!==w||Qe!==v||He!==_||je!==y)&&(i.blendFuncSeparate(N[Ee],N[Qe],N[He],N[je]),w=Ee,v=Qe,_=He,y=je),(Te.equals(b)===!1||rt!==V)&&(i.blendColor(Te.r,Te.g,Te.b,rt),b.copy(Te),V=rt),p=X,H=!1}function O(X,_e){X.side===Xt?R(i.CULL_FACE):A(i.CULL_FACE);let Ee=X.side===Zt;_e&&(Ee=!Ee),L(Ee),X.blending===ar&&X.transparent===!1?U(xs):U(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let Qe=X.stencilWrite;o.setTest(Qe),Qe&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),z(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?A(i.SAMPLE_ALPHA_TO_COVERAGE):R(i.SAMPLE_ALPHA_TO_COVERAGE)}function L(X){W!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),W=X)}function K(X){X!==Fu?(A(i.CULL_FACE),X!==ee&&(X===Vc?i.cullFace(i.BACK):X===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):R(i.CULL_FACE),ee=X}function ie(X){X!==B&&(se&&i.lineWidth(X),B=X)}function z(X,_e,Ee){X?(A(i.POLYGON_OFFSET_FILL),(j!==_e||ne!==Ee)&&(j=_e,ne=Ee,a.getReversed()&&(_e=-_e,Ee=-Ee),i.polygonOffset(_e,Ee))):R(i.POLYGON_OFFSET_FILL)}function k(X){X?A(i.SCISSOR_TEST):R(i.SCISSOR_TEST)}function ge(X){X===void 0&&(X=i.TEXTURE0+le-1),q!==X&&(i.activeTexture(X),q=X)}function G(X,_e,Ee){Ee===void 0&&(q===null?Ee=i.TEXTURE0+le-1:Ee=q);let Qe=fe[Ee];Qe===void 0&&(Qe={type:void 0,texture:void 0},fe[Ee]=Qe),(Qe.type!==X||Qe.texture!==_e)&&(q!==Ee&&(i.activeTexture(Ee),q=Ee),i.bindTexture(X,_e||de[X]),Qe.type=X,Qe.texture=_e)}function qe(){let X=fe[q];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(X){Je("WebGLState:",X)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(X){Je("WebGLState:",X)}}function be(){try{i.texSubImage2D(...arguments)}catch(X){Je("WebGLState:",X)}}function dt(){try{i.texSubImage3D(...arguments)}catch(X){Je("WebGLState:",X)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(X){Je("WebGLState:",X)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(X){Je("WebGLState:",X)}}function D(){try{i.texStorage2D(...arguments)}catch(X){Je("WebGLState:",X)}}function Q(){try{i.texStorage3D(...arguments)}catch(X){Je("WebGLState:",X)}}function ce(){try{i.texImage2D(...arguments)}catch(X){Je("WebGLState:",X)}}function we(){try{i.texImage3D(...arguments)}catch(X){Je("WebGLState:",X)}}function Se(X){return d[X]!==void 0?d[X]:i.getParameter(X)}function Ae(X,_e){d[X]!==_e&&(i.pixelStorei(X,_e),d[X]=_e)}function Me(X){te.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),te.copy(X))}function pe(X){Y.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Y.copy(X))}function xe(X,_e){let Ee=l.get(_e);Ee===void 0&&(Ee=new WeakMap,l.set(_e,Ee));let Qe=Ee.get(X);Qe===void 0&&(Qe=i.getUniformBlockIndex(_e,X.name),i.uniformBlockBinding(_e,Qe,Qe),Ee.set(X,Qe))}function Ce(X,_e,Ee){let Pe=l.get(_e).get(X);c[Pe]!==Ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,Ee),c[Pe]=Ee)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,fe={},u={},c={},f=new WeakMap,g=[],m=null,x=!1,p=null,M=null,w=null,v=null,E=null,_=null,y=null,b=new Ze(0,0,0),V=0,H=!1,W=null,ee=null,B=null,j=null,ne=null,te.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:A,disable:R,bindFramebuffer:S,getBoundFramebuffer:T,drawBuffers:P,useProgram:F,setBlending:U,setMaterial:O,setFlipSided:L,setCullFace:K,setLineWidth:ie,setPolygonOffset:z,setScissorTest:k,activeTexture:ge,bindTexture:G,unbindTexture:qe,compressedTexImage2D:et,compressedTexImage3D:Ye,texImage2D:ce,texImage3D:we,pixelStorei:Ae,getParameter:Se,updateUBOMapping:xe,uniformBlockBinding:Ce,texStorage2D:D,texStorage3D:Q,texSubImage2D:be,texSubImage3D:dt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ve,scissor:Me,viewport:pe,reset:Fe}}function k3(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,m=new FinalizationRegistry(D=>g.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,Q){return x?new OffscreenCanvas(D,Q):Hr("canvas")}function M(D,Q,ce){let we=1,Se=Ve(D);if((Se.width>ce||Se.height>ce)&&(we=ce/Math.max(Se.width,Se.height)),we<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ae=Math.floor(we*Se.width),Me=Math.floor(we*Se.height);u===void 0&&(u=p(Ae,Me));let pe=Q?p(Ae,Me):u;return pe.width=Ae,pe.height=Me,pe.getContext("2d").drawImage(D,0,0,Ae,Me),Ke("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+Ae+"x"+Me+")."),pe}else return"data"in D&&Ke("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),D;return D}function w(D){return D.type===ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(D,Q,ce,we,Se,Ae=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Me;we&&(Me=e.get("EXT_texture_norm16"),Me||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=Q;if(Q===i.RED&&(ce===i.FLOAT&&(pe=i.R32F),ce===i.HALF_FLOAT&&(pe=i.R16F),ce===i.UNSIGNED_BYTE&&(pe=i.R8),ce===i.UNSIGNED_SHORT&&Me&&(pe=Me.R16_EXT),ce===i.SHORT&&Me&&(pe=Me.R16_SNORM_EXT)),Q===i.RED_INTEGER&&(ce===i.UNSIGNED_BYTE&&(pe=i.R8UI),ce===i.UNSIGNED_SHORT&&(pe=i.R16UI),ce===i.UNSIGNED_INT&&(pe=i.R32UI),ce===i.BYTE&&(pe=i.R8I),ce===i.SHORT&&(pe=i.R16I),ce===i.INT&&(pe=i.R32I)),Q===i.RG&&(ce===i.FLOAT&&(pe=i.RG32F),ce===i.HALF_FLOAT&&(pe=i.RG16F),ce===i.UNSIGNED_BYTE&&(pe=i.RG8),ce===i.UNSIGNED_SHORT&&Me&&(pe=Me.RG16_EXT),ce===i.SHORT&&Me&&(pe=Me.RG16_SNORM_EXT)),Q===i.RG_INTEGER&&(ce===i.UNSIGNED_BYTE&&(pe=i.RG8UI),ce===i.UNSIGNED_SHORT&&(pe=i.RG16UI),ce===i.UNSIGNED_INT&&(pe=i.RG32UI),ce===i.BYTE&&(pe=i.RG8I),ce===i.SHORT&&(pe=i.RG16I),ce===i.INT&&(pe=i.RG32I)),Q===i.RGB_INTEGER&&(ce===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),ce===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),ce===i.UNSIGNED_INT&&(pe=i.RGB32UI),ce===i.BYTE&&(pe=i.RGB8I),ce===i.SHORT&&(pe=i.RGB16I),ce===i.INT&&(pe=i.RGB32I)),Q===i.RGBA_INTEGER&&(ce===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),ce===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),ce===i.UNSIGNED_INT&&(pe=i.RGBA32UI),ce===i.BYTE&&(pe=i.RGBA8I),ce===i.SHORT&&(pe=i.RGBA16I),ce===i.INT&&(pe=i.RGBA32I)),Q===i.RGB&&(ce===i.UNSIGNED_SHORT&&Me&&(pe=Me.RGB16_EXT),ce===i.SHORT&&Me&&(pe=Me.RGB16_SNORM_EXT),ce===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),ce===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),Q===i.RGBA){let xe=Ae?Pr:mt.getTransfer(Se);ce===i.FLOAT&&(pe=i.RGBA32F),ce===i.HALF_FLOAT&&(pe=i.RGBA16F),ce===i.UNSIGNED_BYTE&&(pe=xe===yt?i.SRGB8_ALPHA8:i.RGBA8),ce===i.UNSIGNED_SHORT&&Me&&(pe=Me.RGBA16_EXT),ce===i.SHORT&&Me&&(pe=Me.RGBA16_SNORM_EXT),ce===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),ce===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function y(D,Q){let ce;return D?Q===null||Q===kn||Q===Ms?ce=i.DEPTH24_STENCIL8:Q===ln?ce=i.DEPTH32F_STENCIL8:Q===or&&(ce=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):Q===null||Q===kn||Q===Ms?ce=i.DEPTH_COMPONENT24:Q===ln?ce=i.DEPTH_COMPONENT32F:Q===or&&(ce=i.DEPTH_COMPONENT16),ce}function b(D,Q){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ct&&D.minFilter!==Gt?Math.log2(Math.max(Q.width,Q.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?Q.mipmaps.length:1}function V(D){let Q=new WeakRef(D);n.get(D).__ref=Q,g.add(Q),m.register(D,Q,Q)}function H(D){let Q=n.get(D).__ref;Q!==void 0&&(g.delete(Q),m.unregister(Q))}function W(D){B(D.target)}function ee(D){j(D.target)}function B(D){D.removeEventListener("dispose",W),H(D),le(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function j(D){D.removeEventListener("dispose",ee),H(D),oe(D)}function ne(){for(let D of g){let Q=D.deref();Q!==void 0&&(Q.isRenderTarget===!0?j(Q):B(Q))}g.clear(),d.clear()}function le(D){let Q=n.get(D);if(Q.__webglInit===void 0)return;let ce=D.source,we=f.get(ce);if(we){let Se=we[Q.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&se(D),Object.keys(we).length===0&&f.delete(ce)}n.remove(D)}function se(D){let Q=n.get(D);i.deleteTexture(Q.__webglTexture);let ce=D.source,we=f.get(ce);delete we[Q.__cacheKey],a.memory.textures--}function oe(D){let Q=n.get(D);Q.__depthDisposeCallback&&Q.__depthDisposeCallback();let ce=D.depthTexture;if(ce&&ce.renderTarget===D&&B(ce),D.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(Q.__webglFramebuffer[Se]))for(let Ae=0;Ae<Q.__webglFramebuffer[Se].length;Ae++)i.deleteFramebuffer(Q.__webglFramebuffer[Se][Ae]);else i.deleteFramebuffer(Q.__webglFramebuffer[Se]);Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer[Se])}else{if(Array.isArray(Q.__webglFramebuffer))for(let Se=0;Se<Q.__webglFramebuffer.length;Se++)i.deleteFramebuffer(Q.__webglFramebuffer[Se]);else i.deleteFramebuffer(Q.__webglFramebuffer);if(Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer),Q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Q.__webglMultisampledFramebuffer),Q.__webglColorRenderbuffer)for(let Se=0;Se<Q.__webglColorRenderbuffer.length;Se++)Q.__webglColorRenderbuffer[Se]&&i.deleteRenderbuffer(Q.__webglColorRenderbuffer[Se]);Q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Q.__webglDepthRenderbuffer)}let we=D.textures;for(let Se=0,Ae=we.length;Se<Ae;Se++){let Me=n.get(we[Se]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(we[Se])}n.remove(D)}let Z=0;function q(){Z=0}function fe(){return Z}function ve(D){Z=D}function ae(){let D=Z;return D>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,D}function te(D){let Q=[];return Q.push(D.wrapS),Q.push(D.wrapT),Q.push(D.wrapR||0),Q.push(D.magFilter),Q.push(D.minFilter),Q.push(D.anisotropy),Q.push(D.internalFormat),Q.push(D.format),Q.push(D.type),Q.push(D.generateMipmaps),Q.push(D.mipmapsAutoUpdate),Q.push(D.premultiplyAlpha),Q.push(D.flipY),Q.push(D.unpackAlignment),Q.push(D.colorSpace),Q.join()}function Y(D,Q){let ce=n.get(D);if(D.isVideoTexture&&dt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ce.__version!==D.version){let we=D.image;if(we===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{U(ce,D,Q);return}}else D.isExternalTexture&&(ce.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture,i.TEXTURE0+Q)}function re(D,Q){let ce=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ce.__version!==D.version){U(ce,D,Q);return}else D.isExternalTexture&&(ce.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ce.__webglTexture,i.TEXTURE0+Q)}function de(D,Q){let ce=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ce.__version!==D.version){U(ce,D,Q);return}t.bindTexture(i.TEXTURE_3D,ce.__webglTexture,i.TEXTURE0+Q)}function A(D,Q){let ce=n.get(D);if(D.version>0&&ce.__version!==D.version){O(ce,D,Q);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture,i.TEXTURE0+Q)}let R={[Fn]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[Zs]:i.MIRRORED_REPEAT},S={[Ct]:i.NEAREST,[Fo]:i.NEAREST_MIPMAP_NEAREST,[Jc]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[ld]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},T={[dd]:i.NEVER,[ah]:i.ALWAYS,[fd]:i.LESS,[sh]:i.LEQUAL,[pd]:i.EQUAL,[rh]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function P(D,Q){let ce=Q.magFilter,we=Q.minFilter;if(Q.type===ln&&Q.format!==ei&&Q.format!==li&&e.has("OES_texture_float_linear")===!1&&((ce!==Ct||we!==Ct&&we!==Fo)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ce=Ct,we=we!==Ct&&we!==Gt&&Q.mipmaps.length>0?Fo:Ct),i.texParameteri(D,i.TEXTURE_WRAP_S,R[Q.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,R[Q.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,R[Q.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,S[ce]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,S[we]),Q.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,T[Q.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(Q.magFilter===Ct||Q.minFilter!==Jc&&Q.minFilter!==ys||Q.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(Q.anisotropy>1||n.get(Q).__currentAnisotropy){let Se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Q.anisotropy,s.getMaxAnisotropy())),n.get(Q).__currentAnisotropy=Q.anisotropy}}}function F(D,Q){let ce=!1;D.__webglInit===void 0&&(D.__webglInit=!0,Q.addEventListener("dispose",W),V(Q));let we=Q.source,Se=f.get(we);Se===void 0&&(Se={},f.set(we,Se));let Ae=te(Q);if(Ae!==D.__cacheKey){Se[Ae]===void 0&&(Se[Ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ce=!0),Se[Ae].usedTimes++;let Me=Se[D.__cacheKey];Me!==void 0&&(Se[D.__cacheKey].usedTimes--,Me.usedTimes===0&&se(Q)),D.__cacheKey=Ae,D.__webglTexture=Se[Ae].texture}return ce}function I(D,Q,ce){return Math.floor(Math.floor(D/ce)/Q)}function N(D,Q,ce,we){let Ae=D.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,ce,we,Q.data);else{Ae.sort((Fe,X)=>Fe.start-X.start);let Me=0;for(let Fe=1;Fe<Ae.length;Fe++){let X=Ae[Me],_e=Ae[Fe],Ee=X.start+X.count,Qe=I(_e.start,Q.width,4),Pe=I(X.start,Q.width,4);_e.start<=Ee+1&&Qe===Pe&&I(_e.start+_e.count-1,Q.width,4)===Qe?X.count=Math.max(X.count,_e.start+_e.count-X.start):(++Me,Ae[Me]=_e)}Ae.length=Me+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),xe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Q.width);for(let Fe=0,X=Ae.length;Fe<X;Fe++){let _e=Ae[Fe],Ee=Math.floor(_e.start/4),Qe=Math.ceil(_e.count/4),Pe=Ee%Q.width,He=Math.floor(Ee/Q.width),je=Qe,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,Pe,He,je,Te,ce,we,Q.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function U(D,Q,ce){let we=i.TEXTURE_2D;(Q.isDataArrayTexture||Q.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),Q.isData3DTexture&&(we=i.TEXTURE_3D);let Se=F(D,Q),Ae=Q.source;t.bindTexture(we,D.__webglTexture,i.TEXTURE0+ce);let Me=n.get(Ae);if(Ae.version!==Me.__version||Se===!0){if(t.activeTexture(i.TEXTURE0+ce),(typeof ImageBitmap<"u"&&Q.image instanceof ImageBitmap)===!1){let Te=mt.getPrimaries(mt.workingColorSpace),rt=Q.colorSpace===Ai?null:mt.getPrimaries(Q.colorSpace),Ge=Q.colorSpace===Ai||Te===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,Q.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,Q.unpackAlignment);let xe=M(Q.image,!1,s.maxTextureSize);xe=Oe(Q,xe);let Ce=r.convert(Q.format,Q.colorSpace),Fe=r.convert(Q.type),X=_(Q.internalFormat,Ce,Fe,Q.normalized,Q.colorSpace,Q.isVideoTexture);P(we,Q);let _e,Ee=Q.mipmaps,Qe=Q.isVideoTexture!==!0,Pe=Me.__version===void 0||Se===!0,He=Ae.dataReady,je=b(Q,xe);if(Q.isDepthTexture)X=y(Q.format===li,Q.type),Pe&&(Qe?t.texStorage2D(i.TEXTURE_2D,1,X,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,X,xe.width,xe.height,0,Ce,Fe,null));else if(Q.isDataTexture)if(Ee.length>0){Qe&&Pe&&t.texStorage2D(i.TEXTURE_2D,je,X,Ee[0].width,Ee[0].height);for(let Te=0,rt=Ee.length;Te<rt;Te++)_e=Ee[Te],Qe?He&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,_e.width,_e.height,Ce,Fe,_e.data):t.texImage2D(i.TEXTURE_2D,Te,X,_e.width,_e.height,0,Ce,Fe,_e.data);Q.generateMipmaps=!1}else Qe?(Pe&&t.texStorage2D(i.TEXTURE_2D,je,X,xe.width,xe.height),He&&N(Q,xe,Ce,Fe)):t.texImage2D(i.TEXTURE_2D,0,X,xe.width,xe.height,0,Ce,Fe,xe.data);else if(Q.isCompressedTexture)if(Q.isCompressedArrayTexture){Qe&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,X,Ee[0].width,Ee[0].height,xe.depth);for(let Te=0,rt=Ee.length;Te<rt;Te++)if(_e=Ee[Te],Q.format!==Wn)if(Ce!==null)if(Qe){if(He)if(Q.layerUpdates.size>0){let Ge=ph(_e.width,_e.height,Q.format,Q.type);for(let Ne of Q.layerUpdates){let at=_e.data.subarray(Ne*Ge/_e.data.BYTES_PER_ELEMENT,(Ne+1)*Ge/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,Ne,_e.width,_e.height,1,Ce,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,_e.width,_e.height,xe.depth,Ce,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,X,_e.width,_e.height,xe.depth,0,_e.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,_e.width,_e.height,xe.depth,Ce,Fe,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,X,_e.width,_e.height,xe.depth,0,Ce,Fe,_e.data);Q.layerUpdates.size>0&&Q.clearLayerUpdates()}else{Qe&&Pe&&t.texStorage2D(i.TEXTURE_2D,je,X,Ee[0].width,Ee[0].height);for(let Te=0,rt=Ee.length;Te<rt;Te++)_e=Ee[Te],Q.format!==Wn?Ce!==null?Qe?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,_e.width,_e.height,Ce,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,X,_e.width,_e.height,0,_e.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?He&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,_e.width,_e.height,Ce,Fe,_e.data):t.texImage2D(i.TEXTURE_2D,Te,X,_e.width,_e.height,0,Ce,Fe,_e.data)}else if(Q.isDataArrayTexture)if(Qe){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,X,xe.width,xe.height,xe.depth),He)if(Q.layerUpdates.size>0){let Te=ph(xe.width,xe.height,Q.format,Q.type);for(let rt of Q.layerUpdates){let Ge=xe.data.subarray(rt*Te/xe.data.BYTES_PER_ELEMENT,(rt+1)*Te/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,xe.width,xe.height,1,Ce,Fe,Ge)}Q.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ce,Fe,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,xe.width,xe.height,xe.depth,0,Ce,Fe,xe.data);else if(Q.isData3DTexture)Qe?(Pe&&t.texStorage3D(i.TEXTURE_3D,je,X,xe.width,xe.height,xe.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ce,Fe,xe.data)):t.texImage3D(i.TEXTURE_3D,0,X,xe.width,xe.height,xe.depth,0,Ce,Fe,xe.data);else if(Q.isFramebufferTexture){if(Pe)if(Qe)t.texStorage2D(i.TEXTURE_2D,je,X,xe.width,xe.height);else{let Te=xe.width,rt=xe.height;for(let Ge=0;Ge<je;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,X,Te,rt,0,Ce,Fe,null),Te>>=1,rt>>=1}}else if(Q.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Te=i.canvas;if(Te.getAttribute("content")!=="drawable"&&Te.setAttribute("content","drawable"),xe.hasAttribute("drawable")||xe.setAttribute("drawable",""),xe.parentNode!==Te){Te.appendChild(xe),d.add(Q),Te.onpaint=at=>{let Pt=at.changedElements;for(let In of d)Pt.includes(In.image)&&(In.needsUpdate=!0)},Te.requestPaint();return}let rt;try{rt=Te.getElementImageDefaultSize(xe)}catch(at){if(at.name!=="InvalidStateError")throw at;Te.requestPaint();return}let Ge=Math.ceil(rt.width),Ne=Math.ceil(rt.height);if(Ge===0||Ne===0)return;(Pe||D.__width!==Ge||D.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ge,D.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,xe,{width:Ge,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Qe&&Pe){let Te=Ve(Ee[0]);t.texStorage2D(i.TEXTURE_2D,je,X,Te.width,Te.height)}for(let Te=0,rt=Ee.length;Te<rt;Te++)_e=Ee[Te],Qe?He&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,Ce,Fe,_e):t.texImage2D(i.TEXTURE_2D,Te,X,Ce,Fe,_e);Q.generateMipmaps=!1}else if(Qe){if(Pe){let Te=Ve(xe);t.texStorage2D(i.TEXTURE_2D,je,X,Te.width,Te.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Fe,xe)}else t.texImage2D(i.TEXTURE_2D,0,X,Ce,Fe,xe);w(Q)&&Q.mipmapsAutoUpdate===!0&&v(we),Me.__version=Ae.version,Q.onUpdate&&Q.onUpdate(Q)}D.__version=Q.version}function O(D,Q,ce){if(Q.image.length!==6)return;let we=F(D,Q),Se=Q.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ce);let Ae=n.get(Se);if(Se.version!==Ae.__version||we===!0){t.activeTexture(i.TEXTURE0+ce);let Me=mt.getPrimaries(mt.workingColorSpace),pe=Q.colorSpace===Ai?null:mt.getPrimaries(Q.colorSpace),xe=Q.colorSpace===Ai||Me===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,Q.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,Q.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ce=Q.isCompressedTexture||Q.image[0].isCompressedTexture,Fe=Q.image[0]&&Q.image[0].isDataTexture,X=[];for(let Ne=0;Ne<6;Ne++)!Ce&&!Fe?X[Ne]=M(Q.image[Ne],!0,s.maxCubemapSize):X[Ne]=Fe?Q.image[Ne].image:Q.image[Ne],X[Ne]=Oe(Q,X[Ne]);let _e=X[0],Ee=r.convert(Q.format,Q.colorSpace),Qe=r.convert(Q.type),Pe=_(Q.internalFormat,Ee,Qe,Q.normalized,Q.colorSpace),He=Q.isVideoTexture!==!0,je=Ae.__version===void 0||we===!0,Te=Se.dataReady,rt=b(Q,_e);P(i.TEXTURE_CUBE_MAP,Q);let Ge;if(Q.isDepthTexture){if(Pe=y(Q.format===li,Q.type),je)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,_e.width,_e.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,_e.width,_e.height,0,Ee,Qe,null)}else if(Ce){He&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Pe,_e.width,_e.height);for(let Ne=0;Ne<6;Ne++){Ge=X[Ne].mipmaps;for(let at=0;at<Ge.length;at++){let Pt=Ge[at];Q.format!==Wn?Ee!==null?He?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,0,0,Pt.width,Pt.height,Ee,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,Pe,Pt.width,Pt.height,0,Pt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,0,0,Pt.width,Pt.height,Ee,Qe,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,Pe,Pt.width,Pt.height,0,Ee,Qe,Pt.data)}}}else{if(Ge=Q.mipmaps,He&&je){Ge.length>0&&rt++;let Ne=Ve(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Pe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Fe){He?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,X[Ne].width,X[Ne].height,Ee,Qe,X[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,X[Ne].width,X[Ne].height,0,Ee,Qe,X[Ne].data);for(let at=0;at<Ge.length;at++){let In=Ge[at].image[Ne].image;He?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,0,0,In.width,In.height,Ee,Qe,In.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,Pe,In.width,In.height,0,Ee,Qe,In.data)}}else{He?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ee,Qe,X[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,Ee,Qe,X[Ne]);for(let at=0;at<Ge.length;at++){let Pt=Ge[at];He?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,0,0,Ee,Qe,Pt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,Pe,Ee,Qe,Pt.image[Ne])}}}w(Q)&&Q.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Ae.__version=Se.version,Q.onUpdate&&Q.onUpdate(Q)}D.__version=Q.version}function L(D,Q,ce,we,Se,Ae){let Me=r.convert(ce.format,ce.colorSpace),pe=r.convert(ce.type),xe=_(ce.internalFormat,Me,pe,ce.normalized,ce.colorSpace),Ce=n.get(Q),Fe=n.get(ce);if(Fe.__renderTarget=Q,!Ce.__hasExternalTextures){let X=Math.max(1,Q.width>>Ae),_e=Math.max(1,Q.height>>Ae);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,Ae,xe,X,_e,Q.depth,0,Me,pe,null):t.texImage2D(Se,Ae,xe,X,_e,0,Me,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),be(Q)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,Se,Fe.__webglTexture,0,Ye(Q)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,Se,Fe.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(D,Q,ce){if(i.bindRenderbuffer(i.RENDERBUFFER,D),Q.depthBuffer){let we=Q.depthTexture,Se=we&&we.isDepthTexture?we.type:null,Ae=y(Q.stencilBuffer,Se),Me=Q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(Q)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(Q),Ae,Q.width,Q.height):ce?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(Q),Ae,Q.width,Q.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,Q.width,Q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,D)}else{let we=Q.textures;for(let Se=0;Se<we.length;Se++){let Ae=we[Se],Me=r.convert(Ae.format,Ae.colorSpace),pe=r.convert(Ae.type),xe=_(Ae.internalFormat,Me,pe,Ae.normalized,Ae.colorSpace);be(Q)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(Q),xe,Q.width,Q.height):ce?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(Q),xe,Q.width,Q.height):i.renderbufferStorage(i.RENDERBUFFER,xe,Q.width,Q.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(D,Q,ce){let we=Q.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(Q.depthTexture&&Q.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Se=n.get(Q.depthTexture);Se.__renderTarget=Q;let Ae=we?Q.depthTexture.image[0]:Q.depthTexture.image;(!Se.__webglTexture||Ae.width!==Q.width||Ae.height!==Q.height)&&(Ae.width=Q.width,Ae.height=Q.height,Q.depthTexture.needsUpdate=!0),we?A(Q.depthTexture,0):Y(Q.depthTexture,0);let Me=Se.__webglTexture,pe=Ye(Q),xe=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+ce:i.TEXTURE_2D,Ce=Q.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(Q.depthTexture.format===ei)be(Q)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,xe,Me,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,xe,Me,0);else if(Q.depthTexture.format===li)be(Q)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,xe,Me,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,xe,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function z(D){let Q=n.get(D),ce=D.isWebGLCubeRenderTarget===!0;if(Q.__boundDepthTexture!==D.depthTexture){let we=D.depthTexture;if(Q.__depthDisposeCallback&&Q.__depthDisposeCallback(),we){let Se=()=>{delete Q.__boundDepthTexture,delete Q.__depthDisposeCallback,we.removeEventListener("dispose",Se)};we.addEventListener("dispose",Se),Q.__depthDisposeCallback=Se}Q.__boundDepthTexture=we}if(D.depthTexture&&!Q.__autoAllocateDepthBuffer)if(ce)for(let we=0;we<6;we++)ie(Q.__webglFramebuffer[we],D,we);else D.texture.mipmaps.length>0?ie(Q.__webglFramebuffer[0],D,0):ie(Q.__webglFramebuffer,D,0);else if(ce){Q.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer[we]),Q.__webglDepthbuffer[we]===void 0)Q.__webglDepthbuffer[we]=i.createRenderbuffer(),K(Q.__webglDepthbuffer[we],D,!1);else{let Se=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=Q.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,Ae)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),Q.__webglDepthbuffer===void 0)Q.__webglDepthbuffer=i.createRenderbuffer(),K(Q.__webglDepthbuffer,D,!1);else{let Se=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=Q.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function k(D,Q,ce){let we=n.get(D);Q!==void 0&&L(we.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ce!==void 0&&z(D)}function ge(D){let Q=D.texture,ce=n.get(D),we=n.get(Q);D.addEventListener("dispose",ee),V(D);let Se=D.textures,Ae=D.isWebGLCubeRenderTarget===!0,Me=Se.length>1;if(Me||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=Q.version,a.memory.textures++),Ae){ce.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(Q.mipmaps.length>0){ce.__webglFramebuffer[pe]=[];for(let xe=0;xe<Q.mipmaps.length;xe++)ce.__webglFramebuffer[pe][xe]=i.createFramebuffer()}else ce.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(Q.mipmaps.length>0){ce.__webglFramebuffer=[];for(let pe=0;pe<Q.mipmaps.length;pe++)ce.__webglFramebuffer[pe]=i.createFramebuffer()}else ce.__webglFramebuffer=i.createFramebuffer();if(Me)for(let pe=0,xe=Se.length;pe<xe;pe++){let Ce=n.get(Se[pe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&be(D)===!1){ce.__webglMultisampledFramebuffer=i.createFramebuffer(),ce.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer);for(let pe=0;pe<Se.length;pe++){let xe=Se[pe];ce.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ce.__webglColorRenderbuffer[pe]);let Ce=r.convert(xe.format,xe.colorSpace),Fe=r.convert(xe.type),X=_(xe.internalFormat,Ce,Fe,xe.normalized,xe.colorSpace,D.isXRRenderTarget===!0),_e=Ye(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,X,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ce.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ce.__webglDepthRenderbuffer=i.createRenderbuffer(),K(ce.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),P(i.TEXTURE_CUBE_MAP,Q);for(let pe=0;pe<6;pe++)if(Q.mipmaps.length>0)for(let xe=0;xe<Q.mipmaps.length;xe++)L(ce.__webglFramebuffer[pe][xe],D,Q,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe);else L(ce.__webglFramebuffer[pe],D,Q,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);w(Q)?v(i.TEXTURE_CUBE_MAP):Q.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,Q.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let pe=0,xe=Se.length;pe<xe;pe++){let Ce=Se[pe],Fe=n.get(Ce),X=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(X=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,Fe.__webglTexture),P(X,Ce),L(ce.__webglFramebuffer,D,Ce,i.COLOR_ATTACHMENT0+pe,X,0),w(Ce)&&v(X)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(pe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,we.__webglTexture),P(pe,Q),Q.mipmaps.length>0)for(let xe=0;xe<Q.mipmaps.length;xe++)L(ce.__webglFramebuffer[xe],D,Q,i.COLOR_ATTACHMENT0,pe,xe);else L(ce.__webglFramebuffer,D,Q,i.COLOR_ATTACHMENT0,pe,0);w(Q)?v(pe):Q.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,Q.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&z(D)}function G(D){let Q=D.textures;for(let ce=0,we=Q.length;ce<we;ce++){let Se=Q[ce];if(w(Se)&&Se.mipmapsAutoUpdate===!0){let Ae=E(D),Me=n.get(Se).__webglTexture;t.bindTexture(Ae,Me),v(Ae),t.unbindTexture()}}}let qe=[];function et(D){if(D.samples>0){if(be(D)===!1){let Q=D.textures,ce=D.width,we=D.height,Se=i.COLOR_BUFFER_BIT,Ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(D),pe=Q.length>1;if(pe)for(let Ce=0;Ce<Q.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ce=0;Ce<Q.length;Ce++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ce]);let Fe=n.get(Q[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,ce,we,0,0,ce,we,Se,i.NEAREST),c===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+Ce),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&qe.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ce=0;Ce<Q.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Me.__webglColorRenderbuffer[Ce]);let Fe=n.get(Q[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let Q=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Q])}}}function Ye(D){return Math.min(s.maxSamples,D.samples)}function be(D){let Q=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&Q.__useRenderToTexture!==!1}function dt(D){let Q=a.render.frame;h.get(D)!==Q&&(h.set(D,Q),D.update())}function Oe(D,Q){let ce=D.colorSpace,we=D.format,Se=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ce!==Ir&&ce!==Ai&&(mt.getTransfer(ce)===yt?(we!==Wn||Se!==pn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",ce)),Q}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=ae,this.resetTextureUnits=q,this.getTextureUnits=fe,this.setTextureUnits=ve,this.setTexture2D=Y,this.setTexture2DArray=re,this.setTexture3D=de,this.setTextureCube=A,this.rebindTextures=k,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=L,this.useMultisampledRTT=be,this.dispose=ne}function G3(i,e){function t(n,s=Ai){let r,a=mt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kc)return i.BYTE;if(n===jc)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Oo)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===Wn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===ko)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===Gi)return i.RG;if(n===Wo)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===ha||n===ua||n===da||n===fa)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===$o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===Ko||n===jo||n===el||n===tl||n===pa||n===nl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===Ko)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===el)return r.COMPRESSED_R11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===_l||n===yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xl)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===vl||n===ma||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var W3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z3=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ri({vertexShader:W3,fragmentShader:Z3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new Wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eh=class extends ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,m=typeof XRWebGLBinding<"u",x=new wh,p={},M=t.getContextAttributes(),w=null,v=null,E=[],_=[],y=new ye,b=null,V=null,H=new Nt;H.viewport=new bt;let W=new Nt;W.viewport=new bt;let ee=[H,W],B=new Vo,j=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Y=E[te];return Y===void 0&&(Y=new Js,E[te]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(te){let Y=E[te];return Y===void 0&&(Y=new Js,E[te]=Y),Y.getGripSpace()},this.getHand=function(te){let Y=E[te];return Y===void 0&&(Y=new Js,E[te]=Y),Y.getHandSpace()};function le(te){let Y=_.indexOf(te.inputSource);if(Y===-1)return;let re=E[Y];re!==void 0&&(re.update(te.inputSource,te.frame,l||a),re.dispatchEvent({type:te.type,data:te.inputSource}))}function se(){s.removeEventListener("select",le),s.removeEventListener("selectstart",le),s.removeEventListener("selectend",le),s.removeEventListener("squeeze",le),s.removeEventListener("squeezestart",le),s.removeEventListener("squeezeend",le),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",oe);for(let te=0;te<E.length;te++){let Y=_[te];Y!==null&&(_[te]=null,E[te].disconnect(Y))}j=null,ne=null,x.reset();for(let te in p)delete p[te];if(e.setRenderTarget(w),f=null,u=null,d=null,s=null,v=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),V!==null){let te=V.camera;te.fov=V.fov,te.zoom=V.zoom,te.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&m&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",le),s.addEventListener("selectstart",le),s.addEventListener("selectend",le),s.addEventListener("squeeze",le),s.addEventListener("squeezestart",le),s.addEventListener("squeezeend",le),s.addEventListener("end",se),s.addEventListener("inputsourceschange",oe),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,de=null,A=null;M.depth&&(A=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=M.stencil?li:ei,de=M.stencil?Ms:kn);let R={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(R),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new _n(u.textureWidth,u.textureHeight,{format:Wn,type:pn,depthTexture:new wi(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new _n(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function oe(te){for(let Y=0;Y<te.removed.length;Y++){let re=te.removed[Y],de=_.indexOf(re);de>=0&&(_[de]=null,E[de].disconnect(re))}for(let Y=0;Y<te.added.length;Y++){let re=te.added[Y],de=_.indexOf(re);if(de===-1){for(let R=0;R<E.length;R++)if(R>=_.length){_.push(re),de=R;break}else if(_[R]===null){_[R]=re,de=R;break}if(de===-1)break}let A=E[de];A&&A.connect(re)}}function Z(te,Y){Y===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Y.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let Y=te.near,re=te.far;x.texture!==null&&(x.depthNear>0&&(Y=x.depthNear),x.depthFar>0&&(re=x.depthFar)),B.near=W.near=H.near=Y,B.far=W.far=H.far=re,(j!==B.near||ne!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),j=B.near,ne=B.far),B.layers.mask=te.layers.mask|6,H.layers.mask=B.layers.mask&-5,W.layers.mask=B.layers.mask&-3;let de=te.parent,A=B.cameras;Z(B,de);for(let R=0;R<A.length;R++)Z(A[R],de);B.projectionMatrix.copy(H.projectionMatrix),B.projectionMatrixInverse.copy(H.projectionMatrixInverse),V===null&&te.isPerspectiveCamera&&(V={camera:te,fov:te.fov,zoom:te.zoom}),q(te,B,de)};function q(te,Y,re){re===null?te.matrix.copy(Y.matrixWorld):(te.matrix.copy(re.matrixWorld),te.matrix.invert(),te.matrix.multiply(Y.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Y.projectionMatrix),te.projectionMatrixInverse.copy(Y.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=go*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(te){c=te,u!==null&&(u.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(te){return p[te]};let fe=null;function ve(te,Y){if(h=Y.getViewerPose(l||a),g=Y,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let de=!1;re.length!==B.cameras.length&&(B.cameras.length=0,de=!0);for(let T=0;T<re.length;T++){let P=re[T],F=null;if(f!==null)F=f.getViewport(P);else{let N=d.getViewSubImage(u,P);F=N.viewport,T===0&&(e.setRenderTargetTextures(v,N.colorTexture,N.depthStencilTexture),e.setRenderTarget(v))}let I=ee[T];I===void 0&&(I=new Nt,I.layers.enable(T),I.viewport=new bt,ee[T]=I),I.matrix.fromArray(P.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(P.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(F.x,F.y,F.width,F.height),T===0&&(B.matrix.copy(I.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),de===!0&&B.cameras.push(I)}let A=s.enabledFeatures;if(A&&A.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){d=n.getBinding();let T=d.getDepthInformation(re[0]);T&&T.isValid&&T.texture&&x.init(T,s.renderState)}if(A&&A.includes("camera-access")&&m){e.state.unbindTexture(),d=n.getBinding();for(let T=0;T<re.length;T++){let P=re[T].camera;if(P){let F=p[P];F||(F=new Br,p[P]=F);let I=d.getCameraImage(P);F.sourceTexture=I}}}}for(let re=0;re<E.length;re++){let de=_[re],A=E[re];de!==null&&A!==void 0&&A.update(de,Y,l||a)}fe&&fe(te,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let ae=new Jd;ae.setAnimationLoop(ve),this.setAnimationLoop=function(te){fe=te},this.dispose=function(){}}},X3=new gt,lf=new We;lf.set(-1,0,0,0,1,0,0,0,1);function q3(i,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,uh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,w,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),d(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),u(x,p),p.isMeshPhysicalMaterial&&f(x,p,v)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),m(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,M,w):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Zt&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Zt&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=e.get(p),w=M.envMap,v=M.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(X3.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(lf),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,M,w){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=w*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function d(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function u(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,M){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function m(x,p){let M=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y3(i,e,t,n){let s={},r={};function a(M,w){let v=w.program;n.uniformBlockBinding(M,v,s[M.id])}function o(M,w){let v=s[M.id];v===void 0&&(g(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",x));let E=w.program;n.updateUBOMapping(M,E);let _=e.render.frame;r[M.id]!==_&&(l(M),r[M.id]=_)}function c(M){let w=i.createBuffer(),v=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(M){let w=s[M.id],v=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,y=v.length;_<y;_++){let b=v[_];if(Array.isArray(b))for(let V=0,H=b.length;V<H;V++)h(b[V],_,V,E);else h(b,_,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,v,E){if(u(M,w,v,E)===!0){let _=M.__offset,y=M.value;if(Array.isArray(y)){let b=0;for(let V=0;V<y.length;V++){let H=y[V],W=m(H,!0);d(H,M.__data,b),b+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,M.__data)}}function d(M,w,v){typeof M=="number"||typeof M=="boolean"?w[v]=M:M.isMatrix3?(w[v]=M.elements[0],w[v+1]=M.elements[1],w[v+2]=M.elements[2],w[v+3]=0,w[v+4]=M.elements[3],w[v+5]=M.elements[4],w[v+6]=M.elements[5],w[v+7]=0,w[v+8]=M.elements[6],w[v+9]=M.elements[7],w[v+10]=M.elements[8],w[v+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-v),v):M.toArray(w,v)}function u(M,w,v,E){let _=M.value,y=w+"_"+v;if(Array.isArray(_)){E[y]===void 0&&(E[y]=[]);let b=E[y],V=!1;for(let H=0;H<_.length;H++)f(_[H],b,H)===!0&&(V=!0);return V}return f(_,E,y)}function f(M,w,v){if(w[v]===void 0)return typeof M=="number"||typeof M=="boolean"?w[v]=M:ArrayBuffer.isView(M)?w[v]=M.slice():w[v]=M.clone(),!0;{let E=w[v];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function g(M){let w=M.uniforms,v=0,E=16;for(let y=0,b=w.length;y<b;y++){let V=Array.isArray(w[y])?w[y]:[w[y]];for(let H=0,W=V.length;H<W;H++){let ee=V[H],B=Array.isArray(ee.value)?ee.value:[ee.value],j=Array.isArray(w[y])||Array.isArray(ee.value),ne=v;for(let se=0,oe=B.length;se<oe;se++){let Z=B[se],q=m(Z,j),fe=v%E,ve=fe%q.boundary,ae=fe+ve;v+=ve,ae!==0&&E-ae<q.storage&&(v+=E-ae),se===0&&(ne=v),v+=q.storage}let le=ee.type==="int"?Int32Array:ee.type==="uint"?Uint32Array:Float32Array;ee.__data=new le((v-ne)/Float32Array.BYTES_PER_ELEMENT),ee.__offset=ne}}let _=v%E;return _>0&&(v+=E-_),M.__size=v,M.__cache={},this}function m(M,w){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(M){let w=M.target;w.removeEventListener("dispose",x),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var $3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function J3(){return ci===null&&(ci=new Vr($3,16,16,Gi,Gn),ci.name="DFG_LUT",ci.minFilter=Gt,ci.magFilter=Gt,ci.wrapS=wn,ci.wrapT=wn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var Wi=class{constructor(e={}){let{canvas:t=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let m=f,x=new Set([Zo,Wo,Go]),p=new Set([pn,kn,or,Ms,Bo,zo]),M=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,_=null,y=[],b=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let H=this,W=!1,ee=null,B=null,j=null,ne=null;this._outputColorSpace=At;let le=0,se=0,oe=null,Z=-1,q=null,fe=new bt,ve=new bt,ae=null,te=new Ze(0),Y=0,re=t.width,de=t.height,A=1,R=null,S=null,T=new bt(0,0,re,de),P=new bt(0,0,re,de),F=!1,I=new Ui,N=new Mo,U=!1,O=!1,L=new gt,K=new $,ie=new bt,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function ge(){return oe===null?A:1}let G=n;function qe(C,J){return t.getContext(C,J)}let et,Ye,be,dt,Oe,Ve,D,Q,ce,we,Se,Ae,Me,pe,xe,Ce,Fe,X,_e,Ee,Qe,Pe,He;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),G===null){let J="webgl2";if(G=qe(J,C),G===null)throw qe(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(C){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Je("WebGLRenderer: "+C.message),C}function je(){et=new lm(G),et.init(),Qe=new G3(G,et),Ye=new J2(G,et,e,Qe),be=new z3(G,et),Ye.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),B=G.createFramebuffer(),j=G.createFramebuffer(),ne=G.createFramebuffer(),dt=new um(G),Oe=new Q3,Ve=new k3(G,et,be,Oe,Ye,Qe,dt),D=new om(H),Q=new hp(G),Pe=new Y2(G,Q),ce=new cm(G,Q,dt,Pe),we=new fm(G,ce,Q,Pe,dt),X=new dm(G,Ye,Ve),xe=new K2(Oe),Se=new A3(H,D,et,Ye,Pe,xe),Ae=new q3(H,Oe),Me=new C3,pe=new D3(et),Fe=new q2(H,D,be,we,g,c),Ce=new B3(H,we,Ye),He=new Y3(G,dt,Ye,be),_e=new $2(G,et,dt),Ee=new hm(G,et,dt),dt.programs=Se.programs,H.capabilities=Ye,H.extensions=et,H.properties=Oe,H.renderLists=Me,H.shadowMap=Ce,H.state=be,H.info=dt}m!==pn&&(V=new mm(m,t.width,t.height,o,s,r));let Te=new Eh(H,G);this.xr=Te,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(C){C===void 0||C===A||(A=C,this.setSize(re,de,!1))},this.getSize=function(C){return C.set(re,de)},this.setSize=function(C,J,me=!0){if(Te.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}re=C,de=J,t.width=Math.floor(C*A),t.height=Math.floor(J*A),me===!0&&(t.style.width=C+"px",t.style.height=J+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(re*A,de*A).floor()},this.setDrawingBufferSize=function(C,J,me){re=C,de=J,A=me,t.width=Math.floor(C*me),t.height=Math.floor(J*me),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,C,J)},this.setEffects=function(C){if(m===pn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let J=0;J<C.length;J++)if(C[J].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(fe)},this.getViewport=function(C){return C.copy(T)},this.setViewport=function(C,J,me,he){C.isVector4?T.set(C.x,C.y,C.z,C.w):T.set(C,J,me,he),be.viewport(fe.copy(T).multiplyScalar(ge()).round())},this.getScissor=function(C){return C.copy(P)},this.setScissor=function(C,J,me,he){C.isVector4?P.set(C.x,C.y,C.z,C.w):P.set(C,J,me,he),be.scissor(ve.copy(P).multiplyScalar(ge()).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(C){be.setScissorTest(F=C)},this.setOpaqueSort=function(C){R=C},this.setTransparentSort=function(C){S=C},this.getClearColor=function(C){return C.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(C=!0,J=!0,me=!0){let he=0;if(C){let ue=!1;if(oe!==null){let Le=oe.texture.format;ue=x.has(Le)}if(ue){let Le=oe.texture.type,Be=p.has(Le),Ie=Fe.getClearColor(),Ue=Fe.getClearAlpha(),$e=Ie.r,tt=Ie.g,pt=Ie.b;Be?(M[0]=$e,M[1]=tt,M[2]=pt,M[3]=Ue,G.clearBufferuiv(G.COLOR,0,M)):(w[0]=$e,w[1]=tt,w[2]=pt,w[3]=Ue,G.clearBufferiv(G.COLOR,0,w))}else he|=G.COLOR_BUFFER_BIT}J&&(he|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(he|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&G.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),ee=C},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),V!==null&&V.dispose(),Fe.dispose(),Me.dispose(),pe.dispose(),Ve.dispose(),Oe.dispose(),D.dispose(),we.dispose(),ce.dispose(),Pe.dispose(),He.dispose(),Se.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Wh),Te.removeEventListener("sessionend",Zh),ss.stop()};function rt(C){C.preventDefault(),lh("WebGLRenderer: Context Lost."),W=!0}function Ge(){lh("WebGLRenderer: Context Restored."),W=!1;let C=dt.autoReset,J=Ce.enabled,me=Ce.autoUpdate,he=Ce.needsUpdate,ue=Ce.type;je(),dt.autoReset=C,Ce.enabled=J,Ce.autoUpdate=me,Ce.needsUpdate=he,Ce.type=ue}function Ne(C){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function at(C){let J=C.target;J.removeEventListener("dispose",at),Pt(J)}function Pt(C){In(C),Oe.remove(C)}function In(C){let J=Oe.get(C).programs;J!==void 0&&(J.forEach(function(me){Se.releaseProgram(me)}),(C.isShaderMaterial||C.isNodeMaterial)&&Se.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,me,he,ue,Le){J===null&&(J=z);let Be=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,Ie=Bf(C,J,me,he,ue);be.setMaterial(he,Be);let Ue=me.index,$e=1;if(he.wireframe===!0){if(Ue=ce.getWireframeAttribute(me),Ue===void 0)return;$e=2}let tt=me.drawRange,pt=me.attributes.position,ke=tt.start*$e,ut=(tt.start+tt.count)*$e;Le!==null&&(ke=Math.max(ke,Le.start*$e),ut=Math.min(ut,(Le.start+Le.count)*$e)),Ue!==null?(ke=Math.max(ke,0),ut=Math.min(ut,Ue.count)):pt!=null&&(ke=Math.max(ke,0),ut=Math.min(ut,pt.count));let It=ut-ke;if(It<0||It===1/0)return;Pe.setup(ue,he,Ie,me,Ue);let wt,vt=_e;if(Ue!==null&&(wt=Q.get(Ue),vt=Ee,vt.setIndex(wt)),ue.isMesh)he.wireframe===!0?(be.setLineWidth(he.wireframeLinewidth*ge()),vt.setMode(G.LINES)):vt.setMode(G.TRIANGLES);else if(ue.isLine){let $t=he.linewidth;$t===void 0&&($t=1),be.setLineWidth($t*ge()),ue.isLineSegments?vt.setMode(G.LINES):ue.isLineLoop?vt.setMode(G.LINE_LOOP):vt.setMode(G.LINE_STRIP)}else ue.isPoints?vt.setMode(G.POINTS):ue.isSprite&&vt.setMode(G.TRIANGLES);if(ue.isBatchedMesh)if(et.get("WEBGL_multi_draw"))vt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let $t=ue._multiDrawStarts,ze=ue._multiDrawCounts,rn=ue._multiDrawCount,_t=Ue?Q.get(Ue).bytesPerElement:1,rs=Oe.get(he).currentProgram.getUniforms();for(let Jt=0;Jt<rn;Jt++)rs.setValue(G,"_gl_DrawID",Jt),vt.render($t[Jt]/_t,ze[Jt])}else if(ue.isInstancedMesh)vt.renderInstances(ke,It,ue.count);else if(me.isInstancedBufferGeometry){let $t=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,ze=Math.min(me.instanceCount,$t);vt.renderInstances(ke,It,ze)}else vt.render(ke,It)};function Gh(C,J,me,he){ee!==null&&C.isNodeMaterial&&ee.setObject(he,C),U===!0&&xe.setState(C,me,!1),C.transparent===!0&&C.side===Xt&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,vr(C,J,he),C.side=zi,C.needsUpdate=!0,vr(C,J,he),C.side=Xt):vr(C,J,he)}this.compile=function(C,J,me=null){me===null&&(me=C),ee!==null&&ee.renderStart(C,J,me),_=pe.get(me),_.init(J),b.push(_),me.traverseVisible(function(ue){ue.isLight&&ue.layers.test(J.layers)&&(_.pushLight(ue),ue.castShadow&&_.pushShadow(ue))}),C!==me&&C.traverseVisible(function(ue){ue.isLight&&ue.layers.test(J.layers)&&(_.pushLight(ue),ue.castShadow&&_.pushShadow(ue))}),_.setupLights(),ee!==null&&ee.updateLights(_.state.lightsArray),O=this.localClippingEnabled,U=xe.init(this.clippingPlanes,O),U===!0&&xe.setGlobalState(this.clippingPlanes,J),ee!==null&&Ce.render(_.state.shadowsArray,me,J);let he=new Set;return C.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let Le=ue.material;if(Le)if(Array.isArray(Le))for(let Be=0;Be<Le.length;Be++){let Ie=Le[Be];Gh(Ie,me,J,ue),he.add(Ie)}else Gh(Le,me,J,ue),he.add(Le)}),_=b.pop(),ee!==null&&ee.renderEnd(),he},this.compileAsync=function(C,J,me=null){let he=this.compile(C,J,me);return new Promise(ue=>{function Le(){if(he.forEach(function(Be){let Ue=Oe.get(Be).currentProgram;(Ue===void 0||Ue.isReady())&&he.delete(Be)}),he.size===0){ue(C);return}setTimeout(Le,10)}et.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Yl=null;function Ff(C){Yl&&Yl(C)}function Wh(){ss.stop()}function Zh(){ss.start()}let ss=new Jd;ss.setAnimationLoop(Ff),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(C){Yl=C,Te.setAnimationLoop(C),C===null?ss.stop():ss.start()},Te.addEventListener("sessionstart",Wh),Te.addEventListener("sessionend",Zh),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;ee!==null&&ee.renderStart(C,J);let me=Te.enabled===!0&&Te.isPresenting===!0,he=V!==null&&(oe===null||me)&&V.begin(H,oe);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(J),J=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(H,C,J,oe),_=pe.get(C,b.length),_.init(J),_.state.textureUnits=Ve.getTextureUnits(),b.push(_),L.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?N.setFromArrayCamera(J):I.setFromProjectionMatrix(L,En,J.reversedDepth),O=this.localClippingEnabled,U=xe.init(this.clippingPlanes,O),E=Me.get(C,y.length),E.init(),y.push(E),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let Be=H.xr.getDepthSensingMesh();Be!==null&&$l(Be,J,-1/0,H.sortObjects)}$l(C,J,0,H.sortObjects),E.finish(),ee!==null&&ee.updateLights(_.state.lightsArray),H.sortObjects===!0&&E.sort(R,S),k=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,k&&Fe.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),U===!0&&xe.beginShadows();let ue=_.state.shadowsArray;if(Ce.render(ue,C,J),U===!0&&xe.endShadows(),(he&&V.hasRenderPass())===!1){let Be=E.opaque,Ie=E.transmissive;if(_.setupLights(),J.isArrayCamera){let Ue=J.cameras;if(Ie.length>0)for(let $e=0,tt=Ue.length;$e<tt;$e++){let pt=Ue[$e];qh(Be,Ie,C,pt)}k&&Fe.render(C);for(let $e=0,tt=Ue.length;$e<tt;$e++){let pt=Ue[$e];Xh(E,C,pt,pt.viewport)}}else Ie.length>0&&qh(Be,Ie,C,J),k&&Fe.render(C),Xh(E,C,J)}oe!==null&&se===0&&(Ve.updateMultisampleRenderTarget(oe),Ve.updateRenderTargetMipmap(oe)),he&&V.end(H),C.isScene===!0&&C.onAfterRender(H,C,J),Pe.resetDefaultState(),Z=-1,q=null,b.pop(),b.length>0?(_=b[b.length-1],Ve.setTextureUnits(_.state.textureUnits),U===!0&&xe.setGlobalState(H.clippingPlanes,_.state.camera)):_=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,ee!==null&&ee.renderEnd()};function $l(C,J,me,he){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)me=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){let Be=J.isArrayCamera?N:I;if(!C.frustumCulled||C.intersectsFrustum(Be)){he&&ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(L);let Ie=we.update(C),Ue=C.material;Ue.visible&&E.push(C,Ie,Ue,me,ie.z,null,J)}}else if(C.isMesh||C.isLine||C.isPoints){let Be=J.isArrayCamera?N:I;if(!C.frustumCulled||C.intersectsFrustum(Be)){let Ie=we.update(C),Ue=C.material;if(he&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ie.copy(C.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ie.copy(Ie.boundingSphere.center)),ie.applyMatrix4(C.matrixWorld).applyMatrix4(L)),Array.isArray(Ue)){let $e=Ie.groups;for(let tt=0,pt=$e.length;tt<pt;tt++){let ke=$e[tt],ut=Ue[ke.materialIndex];ut&&ut.visible&&E.push(C,Ie,ut,me,ie.z,ke,J)}}else Ue.visible&&E.push(C,Ie,Ue,me,ie.z,null,J)}}}let Le=C.children;for(let Be=0,Ie=Le.length;Be<Ie;Be++)$l(Le[Be],J,me,he)}function Xh(C,J,me,he){let{opaque:ue,transmissive:Le,transparent:Be}=C;_.setupLightsView(me),U===!0&&xe.setGlobalState(H.clippingPlanes,me),he&&be.viewport(fe.copy(he)),ue.length>0&&Ra(ue,J,me),Le.length>0&&Ra(Le,J,me),Be.length>0&&Ra(Be,J,me),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function qh(C,J,me,he){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[he.id]===void 0){let ke=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[he.id]=new _n(1,1,{generateMipmaps:!0,type:ke?Gn:pn,minFilter:ys,samples:Math.max(4,Ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Le=_.state.transmissionRenderTarget[he.id],Be=he.viewport||fe;Le.setSize(Be.z*H.transmissionResolutionScale,Be.w*H.transmissionResolutionScale);let Ie=H.getRenderTarget(),Ue=H.getActiveCubeFace(),$e=H.getActiveMipmapLevel();H.setRenderTarget(Le),H.getClearColor(te),Y=H.getClearAlpha(),Y<1&&H.setClearColor(16777215,.5),H.clear(),k&&Fe.render(me);let tt=H.toneMapping;H.toneMapping=oi;let pt=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),_.setupLightsView(he),U===!0&&xe.setGlobalState(H.clippingPlanes,he),Ra(C,me,he),Ve.updateMultisampleRenderTarget(Le),Ve.updateRenderTargetMipmap(Le),et.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ut=0,It=J.length;ut<It;ut++){let wt=J[ut],{object:vt,geometry:$t,material:ze,group:rn}=wt;if(ze.side===Xt&&vt.layers.test(he.layers)){let _t=ze.side;ze.side=Zt,ze.needsUpdate=!0,Yh(vt,me,he,$t,ze,rn),ze.side=_t,ze.needsUpdate=!0,ke=!0}}ke===!0&&(Ve.updateMultisampleRenderTarget(Le),Ve.updateRenderTargetMipmap(Le))}H.setRenderTarget(Ie,Ue,$e),H.setClearColor(te,Y),pt!==void 0&&(he.viewport=pt),H.toneMapping=tt}function Ra(C,J,me){let he=J.isScene===!0?J.overrideMaterial:null;for(let ue=0,Le=C.length;ue<Le;ue++){let Be=C[ue],{object:Ie,geometry:Ue,group:$e}=Be,tt=Be.material;tt.allowOverride===!0&&he!==null&&(tt=he),Ie.layers.test(me.layers)&&Yh(Ie,J,me,Ue,tt,$e)}}function Yh(C,J,me,he,ue,Le){ee!==null&&ue.isNodeMaterial&&ee.setObject(C,ue),C.onBeforeRender(H,J,me,he,ue,Le),C.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ue.onBeforeRender(H,J,me,he,C,Le),ue.transparent===!0&&ue.side===Xt&&ue.forceSinglePass===!1?(ue.side=Zt,ue.needsUpdate=!0,H.renderBufferDirect(me,J,he,ue,C,Le),ue.side=zi,ue.needsUpdate=!0,H.renderBufferDirect(me,J,he,ue,C,Le),ue.side=Xt):H.renderBufferDirect(me,J,he,ue,C,Le),C.onAfterRender(H,J,me,he,ue,Le)}function $h(C){let J=0;for(let me of C)me.texture!==null&&J++;return J}function vr(C,J,me){J.isScene!==!0&&(J=z);let he=Oe.get(C),ue=_.state.lights,Le=_.state.shadowsArray,Be=ue.state.version,Ie=Se.getParameters(C,ue.state,Le,J,me,_.state.lightProbeGridArray),Ue=Se.getProgramCacheKey(Ie),$e=he.programs;he.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?J.environment:null,he.fog=J.fog;let tt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;he.envMap=D.get(C.envMap||he.environment,tt),he.envMapRotation=he.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",at),$e=new Map,he.programs=$e,he.programVariants=new Map);let pt=$e.get(Ue);if(pt!==void 0){if(he.currentProgram===pt&&he.lightsStateVersion===Be)return Kh(C,Ie),pt}else Ie.uniforms=Se.getUniforms(C),ee!==null&&C.isNodeMaterial&&ee.build(C,me,Ie),C.onBeforeCompile(Ie,H),pt=Se.acquireProgram(Ie,Ue),$e.set(Ue,pt),he.uniforms=Ie.uniforms;let ke=he.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=xe.uniform),Kh(C,Ie),he.needsLights=kf(C),he.lightsStateVersion=Be,he.needsLights&&(ke.ambientLightColor.value=ue.state.ambient,ke.sunLights.value=ue.state.sun,ke.sunLightShadows.value=ue.state.sunShadow,ke.directionalLights.value=ue.state.directional,ke.directionalLightShadows.value=ue.state.directionalShadow,ke.spotLights.value=ue.state.spot,ke.spotLightShadows.value=ue.state.spotShadow,ke.rectAreaLights.value=ue.state.rectArea,ke.ltc_1.value=ue.state.rectAreaLTC1,ke.ltc_2.value=ue.state.rectAreaLTC2,ke.pointLights.value=ue.state.point,ke.pointLightShadows.value=ue.state.pointShadow,ke.hemisphereLights.value=ue.state.hemi,ke.sunShadowMatrix.value=ue.state.sunShadowMatrix,ke.sunShadowCascade.value=ue.state.sunShadowCascade,ke.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,ke.spotLightMatrix.value=ue.state.spotLightMatrix,ke.spotLightMap.value=ue.state.spotLightMap,ke.pointShadowMatrix.value=ue.state.pointShadowMatrix),he.numLightProbeGrids=$h(_.state.lightProbeGridArray),he.currentProgram=pt,he.uniformsList=null,pt}function Of(C,J,me,he,ue){let Le=Oe.get(C),Be=Le.currentProgram.id+","+he+","+ue,Ie=Le.programVariants.get(Be);return Ie===void 0?(Ie=vr(C,J,me),Le.programVariants.set(Be,Ie)):(Le.currentProgram=Ie,Le.uniformsList=null,Le.outputColorSpace=he,Le.toneMapping=ue),Ie}function Jh(C){if(C.uniformsList===null){let J=C.currentProgram.getUniforms();C.uniformsList=cr.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function Kh(C,J){let me=Oe.get(C);me.outputColorSpace=J.outputColorSpace,me.batching=J.batching,me.batchingColor=J.batchingColor,me.instancing=J.instancing,me.instancingColor=J.instancingColor,me.instancingMorph=J.instancingMorph,me.skinning=J.skinning,me.morphTargets=J.morphTargets,me.morphNormals=J.morphNormals,me.morphColors=J.morphColors,me.morphTargetsCount=J.morphTargetsCount,me.numClippingPlanes=J.numClippingPlanes,me.numIntersection=J.numClipIntersection,me.vertexAlphas=J.vertexAlphas,me.vertexTangents=J.vertexTangents,me.toneMapping=J.toneMapping}function Bf(C,J,me,he,ue){J.isScene!==!0&&(J=z),Ve.resetTextureUnits();let Le=J.fog,Be=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?J.environment:null,Ie=oe===null?H.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:mt.workingColorSpace,Ue=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,$e=D.get(he.envMap||Be,Ue),tt=he.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pt=!!me.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),ke=!!me.morphAttributes.position,ut=!!me.morphAttributes.normal,It=!!me.morphAttributes.color,wt=oi;he.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(wt=H.toneMapping);let vt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,$t=vt!==void 0?vt.length:0,ze=Oe.get(he),rn=_.state.lights;if(U===!0&&(O===!0||C!==q)){let Et=C===q&&he.id===Z;xe.setState(he,C,Et)}let _t=!1,rs=!1;he.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==rn.state.version||ue.isBatchedMesh&&ze.batching===!1||!ue.isBatchedMesh&&ze.batching===!0||ue.isBatchedMesh&&ze.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&ze.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&ze.instancing===!1||!ue.isInstancedMesh&&ze.instancing===!0||ue.isSkinnedMesh&&ze.skinning===!1||!ue.isSkinnedMesh&&ze.skinning===!0||ue.isInstancedMesh&&ze.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&ze.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&ze.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&ze.instancingMorph===!1&&ue.morphTexture!==null||ze.envMap!==$e||he.fog===!0&&ze.fog!==Le||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==xe.numPlanes||ze.numIntersection!==xe.numIntersection)||ze.vertexAlphas!==tt||ze.vertexTangents!==pt||ze.morphTargets!==ke||ze.morphNormals!==ut||ze.morphColors!==It||ze.morphTargetsCount!==$t||ze.numLightProbeGrids!==$h(_.state.lightProbeGridArray)?_t=!0:(ze.outputColorSpace!==Ie||ze.toneMapping!==wt)&&(rs=!0):(_t=!0,ze.__version=he.version);let Jt=ze.currentProgram;(_t===!0||rs===!0)&&(Jt=rs===!0?Of(he,J,ue,Ie,wt):vr(he,J,ue),ee&&he.isNodeMaterial&&ee.onUpdateProgram(he,Jt,ze));let Ca=!1,Ci=!1,as=!1,xt=Jt.getUniforms(),zt=ze.uniforms;if(be.useProgram(Jt.program)&&(Ca=!0,Ci=!0,as=!0),he.id!==Z&&(Z=he.id,Ci=!0),Ca||q!==C){be.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xt.setValue(G,"projectionMatrix",C.projectionMatrix),xt.setValue(G,"viewMatrix",C.matrixWorldInverse);let Ut=xt.map.cameraPosition;Ut!==void 0&&Ut.setValue(G,K.setFromMatrixPosition(C.matrixWorld)),Ye.logarithmicDepthBuffer&&xt.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&xt.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),q!==C&&(q=C,Ci=!0,as=!0)}if(ze.needsLights&&(rn.state.sunShadowMap.length>0&&xt.setValue(G,"sunShadowMap",rn.state.sunShadowMap,Ve),rn.state.directionalShadowMap.length>0&&xt.setValue(G,"directionalShadowMap",rn.state.directionalShadowMap,Ve),rn.state.spotShadowMap.length>0&&xt.setValue(G,"spotShadowMap",rn.state.spotShadowMap,Ve),rn.state.pointShadowMap.length>0&&xt.setValue(G,"pointShadowMap",rn.state.pointShadowMap,Ve)),ue.isSkinnedMesh){xt.setOptional(G,ue,"bindMatrix"),xt.setOptional(G,ue,"bindMatrixInverse");let Et=ue.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),xt.setValue(G,"boneTexture",Et.boneTexture,Ve))}ue.isBatchedMesh&&(xt.setOptional(G,ue,"batchingTexture"),xt.setValue(G,"batchingTexture",ue._matricesTexture,Ve),xt.setOptional(G,ue,"batchingIdTexture"),xt.setValue(G,"batchingIdTexture",ue._indirectTexture,Ve),xt.setOptional(G,ue,"batchingColorTexture"),ue._colorsTexture!==null&&xt.setValue(G,"batchingColorTexture",ue._colorsTexture,Ve));let Pn=me.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&X.update(ue,me,Jt),(Ci||ze.receiveShadow!==ue.receiveShadow)&&(ze.receiveShadow=ue.receiveShadow,xt.setValue(G,"receiveShadow",ue.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&J.environment!==null&&(zt.envMapIntensity.value=J.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=J3()),Ci){if(xt.setValue(G,"toneMappingExposure",H.toneMappingExposure),ze.needsLights&&zf(zt,as),Le&&he.fog===!0&&Ae.refreshFogUniforms(zt,Le),Ae.refreshMaterialUniforms(zt,he,A,de,_.state.transmissionRenderTarget[C.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Et=v,Ut=0;for(let Jn of _.state.lightProbeGridArray)Jn.texture!==null&&(Et.textures[Ut]=Jn.texture,Et.min[Ut]=Jn.boundingBox.min,Et.max[Ut]=Jn.boundingBox.max,Et.resolution[Ut]=Jn.resolution,Et.intensity[Ut]=Jn.intensity,Ut++);for(let Jn in Et)Et[Jn].length=Ut;zt.probesSH.value=Et.textures,zt.probesMin.value=Et.min,zt.probesMax.value=Et.max,zt.probesResolution.value=Et.resolution,zt.probesIntensity.value=Et.intensity}cr.upload(G,Jh(ze),zt,Ve)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(cr.upload(G,Jh(ze),zt,Ve),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&xt.setValue(G,"center",ue.center),xt.setValue(G,"modelViewMatrix",ue.modelViewMatrix),xt.setValue(G,"normalMatrix",ue.normalMatrix),xt.setValue(G,"modelMatrix",ue.matrixWorld),he.uniformsGroups!==void 0){let Et=he.uniformsGroups;for(let Ut=0,Jn=Et.length;Ut<Jn;Ut++){let eu=Et[Ut];He.update(eu,Jt),He.bind(eu,Jt)}}return Jt}function zf(C,J){C.ambientLightColor.needsUpdate=J,C.sunLights.needsUpdate=J,C.sunLightShadows.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function kf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(C,J,me){let he=Oe.get(C);he.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),Oe.get(C.texture).__webglTexture=J,Oe.get(C.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:me,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,J){let me=Oe.get(C);me.__webglFramebuffer=J,me.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,me=0){oe=C,le=J,se=me;let he=null,ue=!1,Le=!1;if(C){let Ie=Oe.get(C);if(Ie.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(G.FRAMEBUFFER,Ie.__webglFramebuffer),fe.copy(C.viewport),ve.copy(C.scissor),ae=C.scissorTest,be.viewport(fe),be.scissor(ve),be.setScissorTest(ae),Z=-1;return}else if(Ie.__webglFramebuffer===void 0)Ve.setupRenderTarget(C);else if(Ie.__hasExternalTextures)Ve.rebindTextures(C,Oe.get(C.texture).__webglTexture,Oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let tt=C.depthTexture;if(Ie.__boundDepthTexture!==tt){if(tt!==null&&Oe.has(tt)&&(C.width!==tt.image.width||C.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(C)}}let Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Le=!0);let $e=Oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[J])?he=$e[J][me]:he=$e[J],ue=!0):C.samples>0&&Ve.useMultisampledRTT(C)===!1?he=Oe.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?he=$e[me]:he=$e,fe.copy(C.viewport),ve.copy(C.scissor),ae=C.scissorTest}else fe.copy(T).multiplyScalar(A).round(),ve.copy(P).multiplyScalar(A).round(),ae=F;if(me!==0&&(he=B),be.bindFramebuffer(G.FRAMEBUFFER,he)&&be.drawBuffers(C,he),be.viewport(fe),be.scissor(ve),be.setScissorTest(ae),ue){let Ie=Oe.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ie.__webglTexture,me)}else if(Le){let Ie=J;for(let Ue=0;Ue<C.textures.length;Ue++){let $e=Oe.get(C.textures[Ue]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ue,$e.__webglTexture,me,Ie)}}else if(C!==null&&me!==0){let Ie=Oe.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ie.__webglTexture,me)}Z=-1};function jh(C){let J=Oe.get(C);return(J.__readFormat!==C.format||J.__readType!==C.type)&&(J.__readFormat=C.format,J.__readType=C.type,J.__formatReadable=Ye.textureFormatReadable(C.format),J.__typeReadable=Ye.textureTypeReadable(C.type)),J}this.readRenderTargetPixels=function(C,J,me,he,ue,Le,Be,Ie=0){if(!(C&&C.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let $e=be.getBoundFramebuffer(G.READ_FRAMEBUFFER);be.bindFramebuffer(G.READ_FRAMEBUFFER,Ue);try{let tt=C.textures[Ie],pt=tt.format,ke=tt.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie);let ut=jh(tt);if(ut.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-he&&me>=0&&me<=C.height-ue&&G.readPixels(J,me,he,ue,Qe.convert(pt),Qe.convert(ke),Le)}finally{be.bindFramebuffer(G.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,J,me,he,ue,Le,Be,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(J>=0&&J<=C.width-he&&me>=0&&me<=C.height-ue){let $e=be.getBoundFramebuffer(G.READ_FRAMEBUFFER);be.bindFramebuffer(G.READ_FRAMEBUFFER,Ue);let tt=C.textures[Ie],pt=tt.format,ke=tt.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie);let ut=jh(tt);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,It),G.bufferData(G.PIXEL_PACK_BUFFER,Le.byteLength,G.STREAM_READ),G.readPixels(J,me,he,ue,Qe.convert(pt),Qe.convert(ke),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(G.READ_FRAMEBUFFER,$e);let wt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Md(G,wt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,It),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Le),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(It),G.deleteSync(wt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,J=null,me=0){let he=Math.pow(2,-me),ue=Math.floor(C.image.width*he),Le=Math.floor(C.image.height*he),Be=J!==null?J.x:0,Ie=J!==null?J.y:0;Ve.setTexture2D(C,0),be.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,me,0,0,Be,Ie,ue,Le),be.unbindTexture()},this.copyTextureToTexture=function(C,J,me=null,he=null,ue=0,Le=0){let Be,Ie,Ue,$e,tt,pt,ke,ut,It,wt=C.isCompressedTexture?C.mipmaps[Le]:C.image;if(me!==null)Be=me.max.x-me.min.x,Ie=me.max.y-me.min.y,Ue=me.isBox3?me.max.z-me.min.z:1,$e=me.min.x,tt=me.min.y,pt=me.isBox3?me.min.z:0;else{let xt=Math.pow(2,-ue);Be=Math.floor(C.width*xt),Ie=Math.floor(C.height*xt),C.isDataArrayTexture?Ue=wt.depth:C.isData3DTexture?Ue=Math.floor(wt.depth*xt):Ue=1,$e=0,tt=0,pt=0}he!==null?(ke=he.x,ut=he.y,It=he.z):(ke=0,ut=0,It=0);let vt=Qe.convert(J.format),$t=Qe.convert(J.type),ze;J.isData3DTexture?(Ve.setTexture3D(J,0),ze=G.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ve.setTexture2DArray(J,0),ze=G.TEXTURE_2D_ARRAY):(Ve.setTexture2D(J,0),ze=G.TEXTURE_2D),be.activeTexture(G.TEXTURE0),be.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,J.flipY),be.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),be.pixelStorei(G.UNPACK_ALIGNMENT,J.unpackAlignment);let rn=be.getParameter(G.UNPACK_ROW_LENGTH),_t=be.getParameter(G.UNPACK_IMAGE_HEIGHT),rs=be.getParameter(G.UNPACK_SKIP_PIXELS),Jt=be.getParameter(G.UNPACK_SKIP_ROWS),Ca=be.getParameter(G.UNPACK_SKIP_IMAGES);be.pixelStorei(G.UNPACK_ROW_LENGTH,wt.width),be.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt.height),be.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),be.pixelStorei(G.UNPACK_SKIP_ROWS,tt),be.pixelStorei(G.UNPACK_SKIP_IMAGES,pt);let Ci=C.isDataArrayTexture||C.isData3DTexture,as=J.isDataArrayTexture||J.isData3DTexture;if(C.isDepthTexture){let xt=Oe.get(C),zt=Oe.get(J),Pn=Oe.get(xt.__renderTarget),Et=Oe.get(zt.__renderTarget);be.bindFramebuffer(G.READ_FRAMEBUFFER,Pn.__webglFramebuffer),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ut=0;Ut<Ue;Ut++)Ci&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(C).__webglTexture,ue,pt+Ut),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(J).__webglTexture,Le,It+Ut)),G.blitFramebuffer($e,tt,$e+Be,tt+Ie,ke,ut,ke+Be,ut+Ie,G.DEPTH_BUFFER_BIT,G.NEAREST);be.bindFramebuffer(G.READ_FRAMEBUFFER,null),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ue!==0||C.isRenderTargetTexture||Oe.has(C)){let xt=Oe.get(C),zt=Oe.get(J);be.bindFramebuffer(G.READ_FRAMEBUFFER,j),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,ne);for(let Pn=0;Pn<Ue;Pn++)Ci?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xt.__webglTexture,ue,pt+Pn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xt.__webglTexture,ue),as?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.__webglTexture,Le,It+Pn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,zt.__webglTexture,Le),ue!==0?G.blitFramebuffer($e,tt,$e+Be,tt+Ie,ke,ut,ke+Be,ut+Ie,G.COLOR_BUFFER_BIT,G.NEAREST):as?G.copyTexSubImage3D(ze,Le,ke,ut,It+Pn,$e,tt,Be,Ie):G.copyTexSubImage2D(ze,Le,ke,ut,$e,tt,Be,Ie);be.bindFramebuffer(G.READ_FRAMEBUFFER,null),be.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else as?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(ze,Le,ke,ut,It,Be,Ie,Ue,vt,$t,wt.data):J.isCompressedArrayTexture?G.compressedTexSubImage3D(ze,Le,ke,ut,It,wt.width,wt.height,Ue,vt,wt.data):G.texSubImage3D(ze,Le,ke,ut,It,Be,Ie,Ue,vt,$t,wt):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Le,ke,ut,Be,Ie,vt,$t,wt.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Le,ke,ut,wt.width,wt.height,vt,wt.data):G.texSubImage2D(G.TEXTURE_2D,Le,ke,ut,Be,Ie,vt,$t,wt);be.pixelStorei(G.UNPACK_ROW_LENGTH,rn),be.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_t),be.pixelStorei(G.UNPACK_SKIP_PIXELS,rs),be.pixelStorei(G.UNPACK_SKIP_ROWS,Jt),be.pixelStorei(G.UNPACK_SKIP_IMAGES,Ca),Le===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&G.generateMipmap(ze),be.unbindTexture()},this.initRenderTarget=function(C){Oe.get(C).__webglFramebuffer===void 0&&Ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ve.setTextureCube(C,0):C.isData3DTexture?Ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ve.setTexture2DArray(C,0):Ve.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){le=0,se=0,oe=null,be.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Dt=Math.PI*2;function bs(i,e=i){let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]}function Ll(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function Zi(i,e={}){let t=new dn(i);return e.color&&(t.colorSpace=At),e.repeat&&(t.wrapS=t.wrapT=Fn,t.repeat.set(e.repeat[0],e.repeat[1])),t.anisotropy=e.aniso||8,t.needsUpdate=!0,t}function Zn(i,e,t,n,s,r,a=1.12,o=!1){i.save();let c=/^(\d+) (.*)$/.exec(r);i.font=c?`${c[1]} ${s}px ${c[2]}`:`${s}px ${r}`,i.textAlign="center",i.textBaseline="middle";let l=[...e].map(u=>i.measureText(u).width*a),h=l.reduce((u,f)=>u+f,0),d=n-(o?-1:1)*h/t/2;[...e].forEach((u,f)=>{let g=l[f]/t;d+=(o?-1:1)*g/2,i.save(),i.rotate(o?d-Math.PI:d),i.translate(0,o?t:-t),i.fillText(u,0,0),i.restore(),d+=(o?-1:1)*g/2}),i.restore()}var Xi='"Cinzel","Trajan Pro",Georgia,"Times New Roman",serif',qi='Archivo,"Helvetica Neue",Arial,sans-serif';function Il(){let i={},e=navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<820?1024:2048,t=(a,o)=>Object.defineProperty(i,a,{configurable:!0,enumerable:!0,get(){let c=o();return Object.defineProperty(i,a,{value:c}),c}}),n=(a,o,c,l,h,d,u)=>{a.save(),a.font=h.replace("SIZE",l+"px"),a.fillStyle=u,a.textBaseline="middle",a.textAlign="left";let f=[...o].map(m=>a.measureText(m).width+d*l),g=-(f.reduce((m,x)=>m+x,0)-d*l)/2;[...o].forEach((m,x)=>{a.fillText(m,g,c),g+=f[x]}),a.restore()};{let[a,o]=bs(512,512),c=Ll(11);o.fillStyle="#808080",o.fillRect(0,0,512,512);for(let l=0;l<2600;l++){let h=c()*512,d=c()*512,u=60+c()*380,f=c();o.fillStyle=`rgba(${f>.5?"255,255,255":"0,0,0"},${.05+c()*.12})`,o.fillRect(d,h,u,.6+c()*1.2),d+u>512&&o.fillRect(d-512,h,u,1)}i.brushed=Zi(a,{repeat:[3,7]})}{let[a,o]=bs(256,256),c=Ll(5);for(let l=0;l<4;l++){let h=o.createLinearGradient(l*64,0,l*64+64,0);h.addColorStop(0,"#5c5c5c"),h.addColorStop(.45,"#f2f2f2"),h.addColorStop(.55,"#ffffff"),h.addColorStop(1,"#6a6a6a"),o.fillStyle=h,o.fillRect(l*64,0,64,256)}for(let l=0;l<1500;l++)o.fillStyle=`rgba(0,0,0,${c()*.08})`,o.fillRect(c()*256,c()*256,1,8+c()*30);i.stripes=Zi(a,{repeat:[1.6,1.6],color:!0}),i.stripes.rotation=.5,i.stripes2=Zi(a,{repeat:[1.9,1.9],color:!0}),i.stripes2.rotation=-.35}{let[a,o]=bs(256,256);o.fillStyle="#9a9a9a",o.fillRect(0,0,256,256);for(let c=-1;c<9;c++)for(let l=-1;l<9;l++){let h=l*32+(c%2?16:0),d=c*28,u=o.createRadialGradient(h-5,d-5,1,h,d,22);u.addColorStop(0,"#ffffff"),u.addColorStop(.55,"#b8b8b8"),u.addColorStop(.9,"#6e6e6e"),u.addColorStop(1,"#9a9a9a"),o.fillStyle=u,o.beginPath(),o.arc(h,d,21,0,Dt),o.fill()}i.perlage=Zi(a,{repeat:[3.2,3.6],color:!0})}{let[a,o]=bs(256,256),c=Ll(3);o.fillStyle="#808080",o.fillRect(0,0,256,256);for(let l=0;l<5e3;l++){let h=c();o.fillStyle=`rgba(${h>.5?"255,255,255":"0,0,0"},${c()*.22})`,o.beginPath(),o.arc(c()*256,c()*256,.6+c()*2.2,0,Dt),o.fill()}i.grain=Zi(a,{repeat:[5,5]})}let s=(a,o)=>{let[c,l]=bs(a,a);return l.translate(a/2,a/2),o(l,a/2),Zi(c,{color:!0,aniso:16})};t("bezel",()=>s(e,(a,o)=>{let c=o/1.1,l="#e9cf95";a.fillStyle=l,a.strokeStyle=l;let h=[[400,9],[300,12],[240,15],[200,18],[180,20],[160,22.5],[140,25.7],[130,27.7],[120,30],[110,32.7],[100,36],[90,40],[85,42.35],[80,45],[75,48],[70,51.4],[65,55.4],[60,60]];h.forEach(([d,u])=>{Zn(a,String(d),1.036*c,u/60*Dt,.058*c,`600 ${qi}`,1.05)}),Zn(a,"TACHYMETRE",1.036*c,3.6/60*Dt,.046*c,qi,1.25);for(let d=7;d<=60;d+=.5){let u=d/60*Dt,f=h.some(g=>Math.abs(g[1]-d)<.2);!f&&d%1||(a.save(),a.rotate(u),a.fillRect(-(f?.006:.003)*c,-1.082*c,(f?.012:.006)*c,(f?.02:.012)*c),a.restore())}})),t("chapter",()=>s(e,(a,o)=>{a.fillStyle="#f4f1ea";for(let c=0;c<300;c++){let l=c/300*Dt,h=c%25===0;if(!(c%5===0)&&c%5!==0){a.save(),a.rotate(l),a.globalAlpha=.55,a.fillRect(-.0012*o,-.948*o,.0024*o,.014*o),a.restore();continue}a.save(),a.rotate(l),a.globalAlpha=1,a.fillRect(-(h?.005:.0028)*o,-.948*o,(h?.01:.0056)*o,(h?.05:.034)*o),a.restore()}a.fillStyle="#e9cf95";for(let c=1;c<=12;c++)Zn(a,String(c*5).padStart(2,"0"),.884*o,c/12*Dt,.026*o,`600 ${qi}`,1.1)}));let r=(a,o)=>s(512,(c,l)=>{let h=l/.27;c.fillStyle="#f4f1ea";for(let d=0;d<60;d++){let u=d/60*Dt,f=d%5===0;c.save(),c.rotate(u),c.globalAlpha=f?1:.6,c.fillRect(-(f?.0035:.0016)*h,-.246*h,(f?.007:.0032)*h,(f?.03:.018)*h),c.restore()}c.fillStyle="#e9cf95",a.forEach(([d,u])=>{c.save(),c.rotate(u),c.translate(0,-.193*h),c.rotate(-u),c.font=`600 ${.04*h}px ${qi}`,c.textAlign="center",c.textBaseline="middle",c.fillText(d,0,0),c.restore()})});return t("subMin",()=>r([["10",Dt/3],["20",Dt*2/3],["30",0]])),t("subSec",()=>r([["20",Dt/3],["40",Dt*2/3],["60",0]])),t("barrel",()=>s(1024,(a,o)=>{let c=o/.36;a.fillStyle="#e9cf95",Zn(a,"MERIDIAN",.262*c,0,.062*c,`600 ${Xi}`,1.22),Zn(a,"CHRONO GROUP",.262*c,Math.PI,.034*c,`500 ${Xi}`,1.3,!0),a.beginPath(),a.arc(.262*c,0,.008*c,0,Dt),a.arc(-.262*c,0,.008*c,0,Dt),a.fill()})),t("caseback",()=>s(e,(a,o)=>{let c=o/1.06;a.fillStyle="rgba(12,12,14,.82)",Zn(a,"MERIDIAN CHRONO GROUP",.905*c,0,.058*c,`600 ${Xi}`,1.25),Zn(a,"FLYING TOURBILLON  \xB7  CHRONOGRAPH  \xB7  CONCEPT 01",.905*c,Math.PI,.04*c,`500 ${qi}`,1.3,!0)})),t("rotor",()=>s(1024,(a,o)=>{let c=o/.9;a.fillStyle="rgba(40,24,4,.8)",Zn(a,"MERIDIAN  \xB7  CONCEPT 01  \xB7  AUTOMATIC",.81*c,0,.04*c,`600 ${Xi}`,1.3)})),t("sun",()=>{let[a,o]=bs(1024,1024),c=Ll(7);o.fillStyle="#8c8c8c",o.fillRect(0,0,1024,1024),o.translate(512,512);for(let l=0;l<1440;l++){let h=l/1440*Dt,d=c();o.fillStyle=d>.5?`rgba(255,255,255,${(d-.5)*.55})`:`rgba(0,0,0,${(.5-d)*.65})`,o.beginPath(),o.moveTo(0,0),o.arc(0,0,740,h,h+Dt/1440*1.8),o.closePath(),o.fill()}for(let l=0;l<360;l++){let h=l/360*Dt,d=Math.pow(Math.abs(Math.cos(h-.6)),4),u=Math.pow(Math.abs(Math.sin(h-.6)),4);o.fillStyle=`rgba(255,255,255,${d*.3})`,o.beginPath(),o.moveTo(0,0),o.arc(0,0,740,h,h+Dt/360*1.3),o.closePath(),o.fill(),o.fillStyle=`rgba(0,0,0,${u*.34})`,o.beginPath(),o.moveTo(0,0),o.arc(0,0,740,h,h+Dt/360*1.3),o.closePath(),o.fill()}return Zi(a,{color:!0,aniso:16})}),t("dialPrint",()=>s(e,(a,o)=>{let c=o/.94;for(let l=0;l<60;l++){let h=l%5===0;a.save(),a.rotate(l/60*Dt),a.fillStyle="#f4f1ea",a.globalAlpha=h?1:.7,a.fillRect(-(h?.006:.0028)*c,-.925*c,(h?.012:.0056)*c,(h?.05:.032)*c),a.restore()}n(a,"MERIDIAN",-.3*c,.092*c,`600 SIZE ${Xi}`,.16,"#f4f1ea"),n(a,"CHRONO GROUP",-.215*c,.034*c,`500 SIZE ${Xi}`,.34,"#e9cf95"),a.fillStyle="#e9cf95",a.fillRect(-.09*c,.295*c,.18*c,.003*c),n(a,"AUTOMATIC",.345*c,.04*c,`600 SIZE ${qi}`,.3,"#f4f1ea")})),t("date",()=>{let[a,o]=bs(256,176);return o.fillStyle="#f4f1ea",o.fillRect(0,0,256,176),o.fillStyle="#0b0b0d",o.font=`700 128px ${qi}`,o.textAlign="center",o.textBaseline="middle",o.fillText(String(new Date().getDate()),128,96),Zi(a,{color:!0})}),t("casebackC",()=>s(e,(a,o)=>{let c=o/1.06;a.fillStyle="rgba(12,12,14,.82)",Zn(a,"MERIDIAN CHRONO GROUP",.905*c,0,.058*c,`600 ${Xi}`,1.25),Zn(a,"AUTOMATIC  \xB7  SAPPHIRE CRYSTAL  \xB7  CLASSIC 01",.905*c,Math.PI,.04*c,`500 ${qi}`,1.3,!0)})),t("rotorC",()=>s(1024,(a,o)=>{let c=o/.9;a.fillStyle="rgba(40,24,4,.8)",Zn(a,"MERIDIAN  \xB7  CHRONO GROUP  \xB7  AUTOMATIC",.81*c,0,.04*c,`600 ${Xi}`,1.3)})),i}function fr(i,e={}){let t=new On,n=new ft(new on(40,24,40),new en({color:new Ze(.05,.05,.056),side:Zt}));t.add(n);let s=(o,c,l,h,d)=>{let u=new ft(new Wt(o,c),new en({color:new Ze(h[0]*d,h[1]*d,h[2]*d),side:Xt}));return u.position.set(...l),u.lookAt(0,0,0),t.add(u),u};s(15,9,[0,11,5],[1,.98,.95],8.5),s(2.6,16,[-14,2,7],[1,.86,.66],15),s(2.6,16,[14,3,4],[.78,.88,1],13),s(1.1,13,[-9,1,14],[1,.95,.86],12),s(1.1,13,[10,2,13],[.9,.95,1],10),s(20,9,[0,3,19],[1,.97,.93],1.3),s(12,1.2,[0,-3,17],[1,.95,.88],6),s(9,6,[9,7,-13],[1,.82,.6],6),s(9,6,[-10,6,-13],[.75,.85,1],5),s(14,9,[0,1,-19],[.9,.93,1],1.4),s(18,10,[0,-11,3],[.6,.6,.66],1.2),e.noSparkle||(s(1.2,1.2,[5,6,13],[1,1,1],60),s(1,1,[-7,8,9],[1,.95,.85],55),s(.8,.8,[2,9,-10],[1,.9,.75],50),s(.8,.8,[-11,-2,10],[.9,.95,1],40));let r=new hr(i),a=r.fromScene(t,.012);return r.dispose(),t.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&o.material.dispose()}),a.texture}function ws(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Mt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=cf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let m=0;m<a[h].length;++m)f.push(a[h][m][u]);let g=cf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function cf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?ln:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new un(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let m=h.getComponent(u,g);o.setComponent(u+d,g,m)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var K3=new Float64Array(1),G6=new Int32Array(K3.buffer);function Th(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let E=0;E<r;E++)a[3*E+0]=s.getX(E),a[3*E+1]=s.getY(E),a[3*E+2]=s.getZ(E)}let o=Math.cos(e),c=(1+1e-10)/t,l=r/3,h=new Float64Array(l*3);for(let E=0;E<l;E++){let _=9*E,y=a[_+0],b=a[_+1],V=a[_+2],H=a[_+3],W=a[_+4],ee=a[_+5],B=a[_+6],j=a[_+7],ne=a[_+8],le=B-H,se=j-W,oe=ne-ee,Z=y-H,q=b-W,fe=V-ee,ve=se*fe-oe*q,ae=oe*Z-le*fe,te=le*q-se*Z,Y=1/(Math.sqrt(ve*ve+ae*ae+te*te)||1);h[3*E+0]=ve*Y,h[3*E+1]=ae*Y,h[3*E+2]=te*Y}let d=new Int32Array(r),u=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let g=f-1,m=new Int32Array(f),x=0;for(let E=0;E<r;E++){let _=3*E,y=Math.trunc(a[_+0]*c),b=Math.trunc(a[_+1]*c),V=Math.trunc(a[_+2]*c),H=(Math.imul(y,73856093)^Math.imul(b,19349663)^Math.imul(V,83492791))&g;for(;;){let W=m[H];if(W===0){let B=3*x;u[B+0]=y,u[B+1]=b,u[B+2]=V,m[H]=x+1,d[E]=x++;break}let ee=3*(W-1);if(u[ee+0]===y&&u[ee+1]===b&&u[ee+2]===V){d[E]=W-1;break}H=H+1&g}}let p=new Int32Array(x+1);for(let E=0;E<r;E++)p[d[E]+1]++;for(let E=0;E<x;E++)p[E+1]+=p[E];let M=new Int32Array(r),w=p.slice(0,x);for(let E=0;E<l;E++){let _=3*E;M[w[d[_+0]]++]=E,M[w[d[_+1]]++]=E,M[w[d[_+2]]++]=E}let v=new Float32Array(r*3);for(let E=0;E<l;E++){let _=3*E,y=h[_+0],b=h[_+1],V=h[_+2];for(let H=0;H<3;H++){let W=_+H,ee=d[W],B=0,j=0,ne=0;for(let se=p[ee],oe=p[ee+1];se<oe;se++){let Z=3*M[se],q=h[Z+0],fe=h[Z+1],ve=h[Z+2];y*q+b*fe+V*ve>o&&(B+=q,j+=fe,ne+=ve)}let le=1/(Math.sqrt(B*B+j*j+ne*ne)||1);v[3*W+0]=B*le,v[3*W+1]=j*le,v[3*W+2]=ne*le}}return n.setAttribute("normal",new un(v,3,!1)),n}var it=Math.PI*2,ui=(i,e)=>new ye(i,e);function ct(i,e={}){let t=e.segs||128,n=!!e.smooth,s=e.a0||0,r=e.a1===void 0?it:e.a1,a=[],o=[],c=[],l=[],h=i.length-1,d=[];for(let x=0;x<h;x++){let p=i[x+1][0]-i[x][0],M=i[x+1][1]-i[x][1],w=Math.hypot(p,M)||1e-6;d.push([M/w,-p/w,w])}let u=x=>{let p=d[Math.max(0,x-1)],M=d[Math.min(h-1,x)],w=p[0]+M[0],v=p[1]+M[1],E=Math.hypot(w,v)||1;return[w/E,v/E]},f=0,g=0;for(let x=0;x<h;x++){let p=i[x],M=i[x+1],w=n?u(x):d[x],v=n?u(x+1):d[x],E=d[x][2];for(let _=0;_<=t;_++){let y=s+(r-s)*_/t,b=Math.cos(y),V=Math.sin(y);if(a.push(p[0]*b,p[0]*V,p[1],M[0]*b,M[0]*V,M[1]),o.push(w[0]*b,w[0]*V,w[1],v[0]*b,v[0]*V,v[1]),c.push(_/t,g,_/t,g+E),_<t){let H=f+_*2;l.push(H,H+2,H+1,H+2,H+3,H+1)}}f+=(t+1)*2,g+=E}let m=new Mt;return m.setAttribute("position",new Xe(a,3)),m.setAttribute("normal",new Xe(o,3)),m.setAttribute("uv",new Xe(c,2)),m.setIndex(l),m}function Ah(i,e,t,n,s=0,r=s){return i<=0?[[0,t],[e-s,t],[e,t+s],[e,n-s],[e-s,n],[0,n]]:[[i+r,t],[e-s,t],[e,t+s],[e,n-s],[e-s,n],[i+r,n],[i,n-r],[i,t+r],[i+r,t]]}var st=(i,e,t,n,s=0,r={})=>ct(Ah(i,e,t,n,s,r.chIn===void 0?s:r.chIn),r);function qt(i,e,t,n,s,r={}){let a=r.segs||128,o=!!r.back,c=r.cx||0,l=r.cy||0,h=[],d=[],u=[],f=[],g=t-i,m=n-e,x=Math.hypot(g,m)||1,p=-m/x,M=g/x;o&&(p=-p,M=-M);for(let v=0;v<=a;v++){let E=it*v/a,_=Math.cos(E),y=Math.sin(E);for(let[b,V]of[[i,e],[t,n]])h.push(c+b*_,l+b*y,V),d.push(p*_,p*y,M),u.push(((o?-1:1)*b*_/s+1)/2,(b*y/s+1)/2);if(v<a){let b=v*2;o?f.push(b,b+2,b+1,b+2,b+3,b+1):f.push(b,b+1,b+2,b+2,b+1,b+3)}}let w=new Mt;return w.setAttribute("position",new Xe(h,3)),w.setAttribute("normal",new Xe(d,3)),w.setAttribute("uv",new Xe(u,2)),w.setIndex(f),w}function Re(i,e,t={}){let n=Math.min(t.bevel||0,e*.45),s=new si(i,{depth:Math.max(e-2*n,1e-4),bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:t.bs||2,curveSegments:t.curve||20});return s.translate(0,0,(t.z||0)+n),s}function nt(i,e,t){let n=new Ft;return n.absarc(i,e,t,0,it,!0),n}function nn(i,e,t,n=[]){let s=new Lt;return s.absarc(i,e,t,0,it,!1),n.forEach(r=>s.holes.push(r)),s}function pr(i,e,t,n,s=Ft,r=0,a=0){let o=new s;return o.absarc(r,a,e,t,n,!1),o.absarc(r,a,i,n,t,!0),o.closePath(),o}function j3(i,e,t,n=0){let s=[];for(let r=0;r<t;r++){let a=n+r/t*it,o=it/t;s.push([i,a],[i,a+o*.26],[e,a+o*.4],[e,a+o*.7],[i,a+o*.84])}return s.map(([r,a])=>ui(r*Math.cos(a),r*Math.sin(a)))}function Yt(i,e,t,n=[]){let s=new Lt(j3(i,e,t));return n.forEach(r=>s.holes.push(r)),s}function mr(i,e,t,n,s=0){let r=Math.asin(Math.min(.9,n/2/i)),a=Math.asin(Math.min(.9,n/2/e)),o=[];for(let c=0;c<t;c++){let l=s+c/t*it,h=s+(c+1)/t*it,d=new Ft;d.absarc(0,0,e,l+a,h-a,!1),d.absarc(0,0,i,h-r,l+r,!0),d.closePath(),o.push(d)}return o}function Qh(i,e,t,n=5,s=.22,r=.82,a=.12){return Yt(i,e,t,[...mr(i*s,i*r,n,i*a),nt(0,0,i*.07)])}function cn(i,e,t,n,s,r=[]){let a=Math.atan2(n-e,t-i),o=new Lt;return o.absarc(t,n,s/2,a-Math.PI/2,a+Math.PI/2,!1),o.absarc(i,e,s/2,a+Math.PI/2,a+Math.PI*1.5,!1),o.closePath(),r.forEach(c=>o.holes.push(c)),o}function ht(i,e=[]){let t=new Lt(i.map(n=>ui(n[0],n[1])));return e.forEach(n=>t.holes.push(new Ft(n.map(s=>ui(s[0],s[1]))))),t}function ya(i,e,t,n,s=0,r=260){let a=[];for(let o=0;o<=r;o++){let c=o/r,l=c*t*it,h=i+(e-i)*c;a.push(new $(h*Math.cos(l),h*Math.sin(l),s))}return new jr(new nr(a),r,n,5,!1)}var Qt=(i,e,t)=>new Ze().setRGB(i,e,t),Pl={steel:{name:"Steel",p:[.82,.83,.86],b:[.7,.71,.74],a:[1,.74,.32],rough:.045},gold:{name:"Yellow gold",p:[1,.73,.29],b:[.95,.68,.27],a:[1,.74,.32],rough:.05},rose:{name:"Rose gold",p:[.98,.6,.46],b:[.93,.56,.43],a:[.98,.6,.46],rough:.05},black:{name:"Black",p:[.035,.035,.04],b:[.03,.03,.034],a:[1,.74,.32],rough:.09}},Hl={black:{name:"Black",c:[.012,.012,.014],s:[.035,.035,.04]},blue:{name:"Blue",c:[.008,.03,.115],s:[.018,.065,.26]},green:{name:"Green",c:[.006,.055,.03],s:[.012,.11,.058]},burgundy:{name:"Burgundy",c:[.09,.006,.015],s:[.2,.012,.03]}};function Ma(i,e="concept",{shell:t=!1}={}){let n=Y=>new ai(Y),s=Y=>new fn(Y),r={caseP:n({color:Qt(.84,.85,.88),metalness:1,roughness:.045}),caseB:n({color:Qt(.74,.75,.78),metalness:1,roughness:.44,roughnessMap:i.brushed,bumpMap:i.brushed,bumpScale:.25}),accent:n({color:Qt(1,.74,.32),metalness:1,roughness:.07}),steel:n({color:Qt(.88,.89,.91),metalness:1,roughness:.05}),gold:n({color:Qt(1,.72,.3),metalness:1,roughness:.09}),goldB:n({color:Qt(.98,.69,.28),metalness:1,roughness:.4,roughnessMap:i.brushed}),bridge:n({color:Qt(.42,.43,.46),metalness:1,roughness:.15,map:i.stripes}),bridgeBack:n({color:Qt(.7,.71,.74),metalness:1,roughness:.13,map:i.stripes2}),plate:n({color:Qt(.115,.12,.135),metalness:1,roughness:.2,map:i.perlage}),blue:n({color:Qt(.03,.1,.55),metalness:1,roughness:.1}),ruby:s({color:Qt(.72,.02,.08),metalness:0,roughness:.05,clearcoat:1,emissive:Qt(.3,0,.03)}),dial:s({color:Qt(.012,.012,.014),metalness:.4,roughness:.22,clearcoat:1,clearcoatRoughness:.03}),sun:s({color:Qt(.035,.035,.04),metalness:.82,roughness:.3,map:i.sun,clearcoat:1,clearcoatRoughness:.05}),ceramic:s({color:Qt(.012,.012,.014),metalness:.2,roughness:.06,clearcoat:1,clearcoatRoughness:.015}),lume:n({color:Qt(.92,.93,.86),metalness:0,roughness:.55,emissive:Qt(.1,.12,.09)}),red:n({color:Qt(.72,.04,.03),metalness:.2,roughness:.35}),dark:n({color:Qt(.01,.01,.012),metalness:.5,roughness:.5}),strap:s({color:Qt(.008,.008,.009),metalness:0,roughness:.62,bumpMap:i.grain,bumpScale:1,clearcoat:.12,clearcoatRoughness:.35,specularIntensity:.4,transparent:!0}),stitch:n({color:Qt(.55,.5,.4),metalness:0,roughness:.8,transparent:!0}),glass:s({color:0,metalness:0,roughness:0,transparent:!0,blending:Qn,depthWrite:!1,envMapIntensity:.95,emissive:Qt(.004,.006,.01)}),glassEdge:s({color:0,metalness:0,roughness:.15,transparent:!0,blending:Qn,depthWrite:!1,envMapIntensity:3,emissive:Qt(.03,.04,.05),side:Xt})},a=[],o=Y=>{let re=new en({map:Y,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return a.push(re),re},c=new St,l=[],h={},d=0;function u(Y,re,de,A,R,S,T=1,P=[0,0]){let F=new St;c.add(F);let I={id:Y,name:re,short:de,desc:A,g:F,z1:R,d:S,R:T,anchor:P,off:new $,lift:0};return l.push(I),h[Y]=I,F}function f(Y,re,de,A=0,R=0,S=0,T=!1){let P=new ft(re,de);return P.position.set(A,R,S),Y.add(P),T||d++,P}function g(Y,re=0,de=0,A=0){let R=new St;return R.position.set(re,de,A),Y.add(R),R}let m={},x={};function p(Y,re,de,A,R,S=r.blue,T=!1,P=0){let F=re.toFixed(3);m[F]=m[F]||st(0,re,0,re*.55,re*.18,{segs:20}),x[F]=x[F]||new on(re*1.7,re*.24,re*.2);let I=g(Y,de,A,R);return I.rotation.set(T?Math.PI:0,0,P),f(I,m[F],S),f(I,x[F],r.dark,0,0,re*.55,!0),I}let M=st(.022,.04,0,.014,.004,{segs:24}),w=new Bn(.024,16,10).scale(1,1,.5);function v(Y,re,de,A,R=!1,S=1){let T=g(Y,re,de,A);return T.scale.setScalar(S),R&&(T.rotation.x=Math.PI),f(T,M,r.gold),f(T,w,r.ruby,0,0,.008),T}let E=Y=>[Math.sin(Y),Math.cos(Y)],_={};function y(Y,re,de,A){let R=u("case","Case","Case",A,Y,re,1.15);if(t){h.case.crown=g(R,1.125,0,-.17),h.case.push=[];return}f(R,ct([[1.125,-.385],[1.125,.045]],{segs:160}),r.caseB),f(R,ct([[.945,-.46],[1.05,-.46],[1.125,-.385]],{segs:160}),r.caseP,0,0,0,!0),f(R,ct([[1.125,.045],[1.09,.12],[.945,.12],[.945,-.46]],{segs:160}),r.caseP,0,0,0,!0);let S=[[.8,.09],[1.05,.07],[1.28,-.05],[1.46,-.27],[1.53,-.42],[1.46,-.5],[1.22,-.44],[.8,-.44]],T=new gt().makeBasis(new $(0,1,0),new $(0,0,1),new $(1,0,0));for(let F of[1,-1]){let I=Re(ht(S.map(N=>[F*N[0],N[1]])),.26,{bevel:.03,bs:3});I.applyMatrix4(T);for(let N of[1,-1])f(R,I,r.caseP,N*.71-.13,0,0),p(R,.045,N*.842,F*1.36,-.36,r.caseP,!1,.4).rotation.set(0,N*Math.PI/2,.5);f(R,new An(.03,.03,1.2,16).rotateZ(Math.PI/2),r.steel,0,F*1.36,-.36)}let P=g(R,1.125,0,-.17);P.rotation.y=Math.PI/2,h.case.crown=P,f(P,st(0,.07,-.02,.06,.005,{segs:32}),r.caseP),f(P,Re(Yt(.15,.168,32),.16,{z:.05,bevel:.014}),r.caseP),f(P,st(0,.13,.21,.235,.02,{segs:40}),r.caseP,0,0,0,!0),f(P,st(.07,.1,.234,.24,0,{segs:40}),r.accent,0,0,0,!0),h.case.push=[];for(let F of de?[.56,-.56]:[]){let I=g(R,1.115*Math.cos(F),1.115*Math.sin(F),-.17);I.rotation.set(0,Math.PI/2,F,"ZYX"),I.userData.a=F,h.case.push.push(I),f(I,st(0,.088,0,.045,.01,{segs:32}),r.caseP),f(I,st(0,.052,.045,.1,0,{segs:24}),r.steel,0,0,0,!0),f(I,st(0,.082,.1,.165,.016,{segs:32}),r.caseP)}}function b(Y,re){let de=u("crystal","Sapphire crystal","Crystal","Domed sapphire, the second-hardest transparent material after diamond, so it shrugs off daily scratches.",Y,re,1),A=f(de,ct([[.955,.236],[.9,.262],[.75,.288],[.5,.305],[.25,.312],[0,.314]],{segs:96,smooth:!0}),r.glass);A.renderOrder=10,f(de,ct([[.953,.16],[.953,.236]],{segs:96}),r.glassEdge,0,0,0,!0).renderOrder=10}function V(Y,re,de){let A=u("rotor","Winding rotor","Rotor","A weighted half-disc that swings as your wrist moves and winds the mainspring, so the watch never needs a battery.",Y,re,.9),R=g(A);_.rotor=R;let S=pr(.12,.75,0,Math.PI,Lt);[[.1,Math.PI/3-.05],[Math.PI/3+.05,it/3-.05],[it/3+.05,Math.PI-.1]].forEach(([T,P])=>S.holes.push(pr(.22,.64,T,P))),f(R,Re(S,.022,{z:-.4,bevel:.005}),r.goldB),f(R,Re(pr(.745,.885,0,Math.PI,Lt),.078,{z:-.428,bevel:.012,curve:48}),r.gold),f(R,qt(.75,-.4285,.88,-.4285,.9,{back:!0,segs:96}),o(de),0,0,0,!0).renderOrder=2,f(R,st(0,.135,-.43,-.375,.01,{segs:40}),r.steel),f(R,st(.05,.1,-.434,-.43,0,{segs:32}),r.dark,0,0,0,!0),p(R,.04,0,0,-.432,r.blue,!0)}function H(Y,re,de,A){let R=u("back","Sapphire case back","Case back",A,Y,re,1.1);f(R,ct(Ah(.76,1.05,-.56,-.46,.012),{segs:160}),r.caseB),f(R,qt(.77,-.5612,1.04,-.5612,1.06,{back:!0,segs:160}),o(de),0,0,0,!0).renderOrder=2;for(let S=0;S<8;S++){let T=S/8*it+.39;p(R,.028,.995*Math.cos(T),.995*Math.sin(T),-.556,r.caseP,!0,T)}f(R,ct([[0,-.5],[.76,-.5]],{segs:96}),r.glass).renderOrder=10}function W(){let Y=u("strap","Strap","Strap","Fitted between the lugs on quick-release spring bars.",0,.1,1.2);if(h.strap.halves=[],t)return;let re=new gt().makeBasis(new $(0,1,0),new $(0,0,1),new $(1,0,0));for(let de of[1,-1]){let A=[],R=[];for(let U=0;U<=26;U++){let O=U/26*1.15;A.push([de*(1.2+1.75*Math.sin(O)),-1.87+1.75*Math.cos(O)]),R.push([de*(1.2+1.62*Math.sin(O)),-1.87+1.62*Math.cos(O)])}let T=Re(ht([...A,...R.reverse()]),1.14,{bevel:.025,bs:3});T.applyMatrix4(re);let P=g(Y);f(P,T,r.strap,-.57,0,0),h.strap.halves.push([P,de]);let F=20,I=new bi(new on(.014,.05,.01),r.stitch,F*2),N=new Vt;for(let U=0;U<F;U++)for(let O of[1,-1]){let L=.07+U/F*1.05;N.position.set(O*.5,de*(1.2+1.752*Math.sin(L)),-1.87+1.752*Math.cos(L)),N.rotation.set(-de*L,0,0),N.updateMatrix(),I.setMatrixAt(U*2+(O>0?0:1),N.matrix)}P.add(I)}}function ee(){y(0,1,!0,"Carries the movement and seals it. Brushed flanks, polished bevels, screw-down crown and two chronograph pushers.");{let S=u("bezel","Tachymeter bezel","Bezel","A polished ring with a ceramic-style insert. The scale turns the chronograph into a speed gauge.",3.45,.12,1.15);if(!t){f(S,ct([[.955,.12],[1.1,.12],[1.118,.14],[1.118,.185],[1.095,.212],[.985,.262],[.955,.262],[.955,.12]],{segs:200}),r.caseP),f(S,qt(.992,.2603,1.088,.2167,1.1,{segs:200}),r.ceramic);let T=f(S,qt(.992,.2618,1.088,.2182,1.1,{segs:200}),o(i.bezel),0,0,0,!0);T.renderOrder=2}}{let S=u("dial","Dial ring and counters","Dial","No solid dial. A floating minute ring, applied markers and two counters leave the movement on show.",2.6,.4,1);f(S,ct([[.865,.035],[.955,.035],[.955,.125],[.865,.07],[.865,.035]],{segs:200}),r.dial),f(S,qt(.868,.0725,.953,.1245,1,{segs:200}),o(i.chapter),0,0,0,!0).renderOrder=2;for(let T=0;T<12&&!t;T++){let P=T/12*it,F=T%6===0?.8:T%3===0?.775:.66,I=T%3===0?.06:.045,N=g(S);N.rotation.z=-P,f(N,Re(ht([[-I/2,F],[I/2,F],[I/2,.87],[-I/2,.87]]),.04,{z:.06,bevel:.008}),r.accent),f(N,Re(ht([[-I/2+.012,F+.012],[I/2-.012,F+.012],[I/2-.012,.855],[-I/2+.012,.855]]),.004,{z:.1}),r.lume,0,0,0,!0)}for(let T of[1,-1]){let P=g(S,T*.5,0,0);f(P,st(.168,.252,.05,.066,.004,{segs:64}),r.dial),f(P,qt(.17,.0668,.25,.0668,.27,{segs:64}),o(T>0?i.subMin:i.subSec),0,0,0,!0).renderOrder=2,f(P,st(.252,.267,.046,.074,.005,{segs:64}),r.accent)}}{let S=u("hands","Hands","Hands","Open-worked hour and minute hands with luminous tips, a central chronograph seconds hand and two counter hands.",3,.26,.9);if(!t){let P=(F,I,N,U)=>{let O=g(S,0,0,F);return f(O,Re(ht(I,[N]),.014,{bevel:.004}),r.accent),f(O,Re(ht(U),.004,{z:.014}),r.lume,0,0,0,!0),O};_.h=P(.128,[[-.035,-.12],[.035,-.12],[.052,.3],[0,.5],[-.052,.3]],[[-.017,.03],[.017,.03],[.028,.275],[-.028,.275]],[[-.03,.3],[.03,.3],[0,.455]]),_.m=P(.146,[[-.028,-.14],[.028,-.14],[.042,.52],[0,.8],[-.042,.52]],[[-.013,.03],[.013,.03],[.023,.495],[-.023,.495]],[[-.024,.52],[.024,.52],[0,.75]]),_.s=g(S,0,0,.165),f(_.s,Re(ht([[-.007,-.17],[.007,-.17],[.0045,.62],[-.0045,.62]]),.008,{}),r.accent),f(_.s,Re(ht([[-.0045,.62],[.0045,.62],[.003,.87],[-.003,.87]]),.008,{}),r.red,0,0,0,!0),f(_.s,Re(nn(0,-.2,.036,[nt(0,-.2,.02)]),.008,{}),r.accent,0,0,0,!0),f(S,st(0,.042,.12,.182,.008,{segs:32}),r.accent)}let T=P=>{let F=g(S,P*.5,0,.078);return f(F,Re(ht([[-.012,-.045],[.012,-.045],[.003,.2],[-.003,.2]]),.007,{}),P>0?r.accent:r.red),f(F,st(0,.022,0,.014,.004,{segs:20}),r.accent,0,0,0,!0),F};_.min=T(1),_.sec=T(-1)}let Y=[0,.47],re=[0,-.47],de=[-.37,-.16],A=[.37,-.16],R=[.63,.5];{let S=u("bridges","Bridges and chronograph works","Bridges","Anthracite bridges hold every pivot in a ruby jewel. The blued column wheel is the switch that starts, stops and resets the chronograph.",2.05,.55,.95),T=.002,P=.043,F={z:T,bevel:.009,bs:2};for(let[O,L]of[[0,.86],[-.66,.3],[.4,.16]])f(S,Re(cn(Y[0],Y[1],O,L,.07),P,F),r.bridge);f(S,Re(nn(Y[0],Y[1],.105,[nt(Y[0],Y[1],.03)]),P+.004,F),r.bridge);let I=[[-.78,-.16],de,[0,0],A,[.78,-.16]];for(let O=0;O<4;O++)f(S,Re(cn(I[O][0],I[O][1],I[O+1][0],I[O+1][1],.075),P,F),r.bridge);for(let O of[de,A,[0,0]])f(S,Re(nn(O[0],O[1],.085,[nt(O[0],O[1],.028)]),P+.004,F),r.bridge,0,0,0,!0);for(let O of[Y,[0,0],de,A])v(S,O[0],O[1],T+P-.004);for(let[O,L]of[[0,.86],[-.66,.3],[.4,.16],[-.78,-.16],[.78,-.16]])p(S,.034,O,L,T+P-.012,r.blue,!1,O*3+L);let N=g(S,R[0],R[1],T+.01);_.col=N,f(N,Re(Yt(.078,.094,18),.012,{}),r.blue),f(N,Re(Yt(.05,.084,7,[nt(0,0,.02)]),.05,{z:.012,bevel:.004}),r.blue),p(N,.018,0,0,.055,r.steel);let U={z:T+P+.004,bevel:.006};f(S,Re(cn(.88,.42,.715,.525,.05),.018,U),r.steel),f(S,Re(cn(.585,.43,.25,.1,.042),.018,U),r.steel),f(S,Re(cn(.86,-.4,.5,-.24,.046),.018,U),r.steel),f(S,Re(cn(.5,-.24,.075,-.035,.036),.018,U),r.steel),f(S,Re(nn(0,0,.06,[nt(0,0,.03)]),.016,{z:T+P+.006,bevel:.004}),r.steel);for(let[O,L]of[[.88,.42],[.25,.1],[.86,-.4],[.5,-.24]])p(S,.02,O,L,T+P+.016,r.blue,!1,O*5)}{let S=u("train","Gear train and mainspring barrel","Gear train","The coiled mainspring in the barrel stores the energy. Gold wheels step it down and carry it to the tourbillon.",1.3,.75,.95),T=g(S,Y[0],Y[1],0);_.barrel=T,f(T,Re(Yt(.33,.352,72,[nt(0,0,.04)]),.028,{z:-.1,bevel:.003}),r.goldB),f(T,ct([[.04,-.072],[.315,-.072],[.315,-.012]],{segs:96}),r.goldB,0,0,0,!0),f(T,ct([[.04,-.066],[.31,-.066]].reverse(),{segs:64}),r.dark,0,0,0,!0),f(T,ya(.05,.19,5.5,.0075,-.036),r.blue),f(T,Re(nn(0,0,.315,[...mr(.07,.2,6,.03),nt(0,0,.035)]),.012,{z:-.012,bevel:.003}),r.dial),f(T,qt(.205,6e-4,.312,6e-4,.36,{segs:96}),o(i.barrel),0,0,0,!0).renderOrder=2;let P=(F,I,N,U,O,L,K)=>{let ie=g(S,I[0],I[1],L);return f(ie,Re(Qh(N,N*1.065,U,O),.02,{bevel:.003}),K),f(ie,Re(Yt(N*.13,N*.2,10),.05,{z:-.015}),r.steel,0,0,0,!0),_[F]=ie,ie};P("w1",[0,0],.3,84,5,-.075,r.gold),P("w2",de,.2,64,4,-.048,r.goldB),P("w3",A,.2,64,5,-.048,r.goldB),P("w4",[-.6,.22],.115,40,4,-.03,r.gold),P("w5",[.6,.2],.1,36,4,-.03,r.gold),P("w6",[.2,-.3],.09,30,3,-.02,r.gold),P("w7",[-.21,-.3],.075,26,3,-.02,r.goldB)}{let S=u("tourb","Flying tourbillon","Tourbillon","The beating heart. The balance and escapement ride in a cage that keeps turning, so gravity never pulls on them from one side for long.",1.62,.65,.4,re),T=g(S,re[0],re[1],0);f(T,Re(Yt(.262,.276,90,[...mr(.2,.245,3,.05),nt(0,0,.03)]),.012,{z:-.098}),r.steel);let P=g(T);_.cage=P,f(P,Re(nn(0,0,.285,[...mr(.05,.255,3,.034)]),.014,{z:-.07,bevel:.004}),r.steel);for(let U=0;U<3;U++){let O=U/3*it+.5;f(P,st(0,.015,-.07,.05,0,{segs:12}),r.steel,.268*Math.cos(O),.268*Math.sin(O),0),f(P,Re(cn(0,0,.268*Math.cos(O),.268*Math.sin(O),.03),.013,{z:.048,bevel:.005}),r.steel)}f(P,st(0,.045,.044,.066,.006,{segs:24}),r.steel),v(P,0,0,.062,!1,.8),f(P,Re(ht([[.268*Math.cos(.5)-0,.268*Math.sin(.5)],[.3,.19],[.33,.135]]),.008,{z:.05}),r.blue);let F=g(P);_.bal=F,f(F,st(.17,.202,-.014,.012,.005,{segs:72}),r.gold);for(let U of[0,Math.PI/2])f(F,Re(cn(-.172*Math.cos(U),-.172*Math.sin(U),.172*Math.cos(U),.172*Math.sin(U),.022),.012,{z:-.007,bevel:.003}),r.gold,0,0,0,U>0);let I=new Bn(.014,10,8);for(let U=0;U<4;U++){let O=U/4*it+.785;f(F,I,r.gold,.205*Math.cos(O),.205*Math.sin(O),0)}f(F,ya(.022,.125,8.5,.0027,.024),r.blue);let N=g(P,.19*Math.cos(3.6),.19*Math.sin(3.6),-.04);_.esc=N,f(N,Re(Yt(.04,.06,15,[nt(0,0,.012)]),.008,{}),r.gold),f(P,Re(cn(.105*Math.cos(3.6),.105*Math.sin(3.6),.03*Math.cos(3.6),.03*Math.sin(3.6),.014),.007,{z:-.036}),r.steel),f(P,new on(.012,.02,.012),r.ruby,.125*Math.cos(3.45),.125*Math.sin(3.45),-.03),f(P,new on(.012,.02,.012),r.ruby,.125*Math.cos(3.75),.125*Math.sin(3.75),-.03)}{let S=u("plate","Mainplate","Mainplate","The foundation everything is built on, cut open so light passes through and finished with circular graining.",.7,.9,.98),T=[nt(re[0],re[1],.335),nt(Y[0],Y[1],.27),nt(-.52,0,.2),nt(.52,0,.2),nt(-.42,-.63,.085),nt(.42,-.63,.085),nt(-.58,.5,.07),nt(.58,.5,.07),nt(0,0,.09)];f(S,Re(nn(0,0,.9,T),.06,{z:-.17,bevel:.009,curve:40}),r.plate),f(S,st(.9,.938,-.17,-.105,.006,{segs:160}),r.gold);for(let P=0;P<6;P++){let F=P/6*it+.26;p(S,.03,.8*Math.cos(F),.8*Math.sin(F),-.112,r.blue,!1,F)}for(let[P,F]of[[-.6,.22],[.6,.2],[.2,-.3],[-.21,-.3]])v(S,P,F,-.114,!1,.8)}{let S=u("backb","Back bridges","Back bridges","Seen through the case back: Geneva-striped bridges, gold chatons and blued screws, with a polished steel bridge carrying the tourbillon.",-.8,.45,.95),T=new Lt;T.absarc(0,0,.88,-.35,Math.PI+.35,!1),T.lineTo(-.36,-.13),T.lineTo(.36,-.13),T.closePath(),[nt(-.5,.28,.13),nt(.5,.28,.13),nt(Y[0],Y[1],.16),nt(-.2,-.02,.05),nt(.2,-.02,.05)].forEach(P=>T.holes.push(P)),f(S,Re(T,.055,{z:-.3,bevel:.01,curve:48}),r.bridgeBack);for(let P of[de,A,[-.6,.22],[.6,.2],[0,.18]])v(S,P[0],P[1],-.298,!0,1.1);for(let P=0;P<7;P++){let F=-.2+P/6*(Math.PI+.4);p(S,.034,.78*Math.cos(F),.78*Math.sin(F),-.29,r.blue,!0,F*2)}f(S,Re(cn(-.47,re[1],.47,re[1],.085,[nt(0,re[1],.022)]),.045,{z:-.3,bevel:.012}),r.steel),v(S,0,re[1],-.298,!0,1.1),p(S,.03,-.47,re[1],-.292,r.blue,!0,.5),p(S,.03,.47,re[1],-.292,r.blue,!0,1.4),f(S,st(.06,.13,-.335,-.3,.006,{segs:40}),r.steel)}b(3.9,0),V(-1.4,.2,i.rotor),H(-1.95,0,i.caseback,"Eight screws and a second sapphire window, so the rotor and bridges can be seen from behind."),W()}function B(){y(1.5,1,!1,"Brushed flanks, mirror-polished bevels and a screw-down crown. It carries the movement and keeps water and dust out.");{let T=u("bezel","Polished bezel","Bezel","A mirror-polished ring that locks the crystal in place and frames the dial.",3.55,.12,1.15);t||(f(T,ct([[.955,.12],[1.1,.12],[1.118,.14],[1.118,.178]],{segs:200}),r.caseP),f(T,ct([[1.118,.178],[1.108,.208],[1.08,.236],[1.04,.254],[.99,.262]],{segs:200,smooth:!0}),r.caseP,0,0,0,!0),f(T,ct([[.99,.262],[.955,.262],[.955,.12]],{segs:200}),r.caseP,0,0,0,!0),f(T,st(1.085,1.122,.146,.172,.004,{segs:200}),r.accent))}{let T=u("dial","Sunburst dial","Dial","Brushed outward from the centre so it catches light like a sunburst, with applied markers and a date at three.",2.45,.4,1);if(!t){f(T,st(0,.945,.03,.058,.004,{segs:128}),r.dial),f(T,qt(1e-4,.0584,.94,.0584,.94,{segs:128}),r.sun,0,0,0,!0),f(T,qt(1e-4,.0592,.94,.0592,.94,{segs:128}),o(i.dialPrint),0,0,0,!0).renderOrder=2;for(let N=0;N<12;N++){if(N===3)continue;let U=g(T);U.rotation.z=-N/12*it;for(let O of N===0?[-.036,.036]:[0]){let L=N%3===0?.058:.046;f(U,Re(ht([[O-L/2,.63],[O+L/2,.63],[O+L/2,.86],[O-L/2,.86]]),.042,{z:.058,bevel:.013,bs:1}),r.accent),f(U,Re(ht([[O-.007,.66],[O+.007,.66],[O+.007,.83],[O-.007,.83]]),.003,{z:.1}),r.lume,0,0,0,!0)}}f(T,Re(ht([[.585,-.085],[.815,-.085],[.815,.085],[.585,.085]],[[[.605,-.065],[.795,-.065],[.795,.065],[.605,.065]]]),.022,{z:.058,bevel:.006}),r.accent),f(T,new Wt(.19,.13),new ai({map:i.date,roughness:.55,metalness:0}),.7,0,.0605,!0);let P=.0042,F=[[183.5,41.5],[179,25],[188.5,32.5],[194,20],[200,30.5],[206,20],[211.5,32.5],[221,25],[216.5,41.5]].map(([N,U])=>[(N-200)*P,(31-U)*P]),I=g(T,0,.5,.058);f(I,Re(ht(F),.02,{bevel:.005}),r.accent),f(I,Re(ht([[-17*P,-13*P],[17*P,-13*P],[17*P,-18*P],[-17*P,-18*P]]),.02,{bevel:.004}),r.accent,0,0,0,!0),f(I,new Bn(2.4*P,12,8),r.accent,0,13.5*P,.012,!0)}}{let T=u("hands","Hands","Hands","Faceted dauphine hands for the hours and minutes, and a blued seconds hand that sweeps round without ticking.",3,.26,.9);if(!t){let P=(F,I,N,U)=>{let O=g(T,0,0,F);return f(O,Re(ht([[0,-U],[N,0],[0,I],[-N,0]]),.018,{bevel:.0085,bs:1}),r.accent),f(O,Re(ht([[-.011,.1],[.011,.1],[0,I*.78]]),.003,{z:.018}),r.lume,0,0,0,!0),O};_.h=P(.122,.5,.052,.13),_.m=P(.143,.82,.042,.16),_.sec=g(T,0,0,.165),f(_.sec,Re(ht([[-.0065,-.26],[.0065,-.26],[.003,.87],[-.003,.87]]),.008,{}),r.blue),f(_.sec,Re(nn(0,-.2,.04,[nt(0,-.2,.022)]),.008,{}),r.blue,0,0,0,!0),f(T,st(0,.045,.115,.182,.01,{segs:32}),r.accent)}}let Y=[-.38,.3],re=[0,0],de=[.34,.14],A=[.4,-.26],R=[.12,-.5],S=[-.34,-.38];{let T=u("plate","Mainplate","Mainplate","The base of the movement. Every wheel and bridge is located on it by steel pins and ruby jewels.",0,.9,.98);f(T,Re(nn(0,0,.9,[nt(S[0],S[1],.2),nt(.62,.5,.07),nt(-.62,-.02,.06),nt(.1,.66,.06)]),.06,{z:-.14,bevel:.009,curve:40}),r.plate),f(T,st(.9,.938,-.14,-.075,.006,{segs:160}),r.gold),f(T,st(.7,.81,-.082,-.07,.003,{segs:120}),r.goldB);for(let P=0;P<5;P++){let F=P/5*it+.5;p(T,.03,.6*Math.cos(F),.6*Math.sin(F),-.082,r.blue,!1,F)}for(let P of[re,de,A,Y])v(T,P[0],P[1],-.084,!1,.9)}{let T=u("train","Gear train and balance","Gear train","The mainspring barrel drives four wheels down to the escapement, where the balance wheel swings back and forth to keep the time.",-.6,.75,.95),P=g(T,Y[0],Y[1],0);_.barrel=P,f(P,Re(Yt(.3,.32,70,[nt(0,0,.04)]),.03,{z:-.215,bevel:.003}),r.goldB),f(P,st(.04,.285,-.235,-.185,.006,{segs:80}),r.goldB),f(P,Re(nn(0,0,.285,[...mr(.06,.19,5,.03),nt(0,0,.035)]),.012,{z:-.248,bevel:.003}),r.gold),f(P,ya(.05,.18,5,.007,-.225),r.blue);let F=(O,L,K,ie,z,k,ge)=>{let G=g(T,L[0],L[1],k);f(G,Re(Qh(K,K*1.065,ie,z),.02,{bevel:.003}),ge),f(G,Re(Yt(K*.14,K*.22,10),.05,{z:-.02}),r.steel,0,0,0,!0),_[O]=G};F("w1",re,.24,72,5,-.215,r.gold),F("w2",de,.19,60,5,-.19,r.goldB),F("w3",A,.15,50,4,-.215,r.gold);let I=g(T,R[0],R[1],-.2);_.esc=I,f(I,Re(Yt(.055,.085,15,[nt(0,0,.015)]),.01,{}),r.steel),f(T,Re(cn(R[0]-.09,R[1]+.03,S[0]+.2,S[1]-.03,.02),.008,{z:-.2}),r.steel);let N=g(T,S[0],S[1],-.2);_.bal=N,f(N,st(.215,.25,-.016,.014,.005,{segs:80}),r.gold);for(let O of[0,Math.PI/2])f(N,Re(cn(-.218*Math.cos(O),-.218*Math.sin(O),.218*Math.cos(O),.218*Math.sin(O),.024),.012,{z:-.007,bevel:.003}),r.gold,0,0,0,O>0);let U=new Bn(.015,10,8);for(let O=0;O<8;O++){let L=O/8*it+.39;f(N,U,r.gold,.254*Math.cos(L),.254*Math.sin(L),0)}f(T,ya(.025,.15,7,.0026,-.232).translate(S[0],S[1],0),r.blue)}{let T=u("bridges","Bridges","Bridges","Rhodium-finished bridges, striped by hand, hold each wheel in a ruby jewel. Blued screws fasten them down.",-1.2,.5,.95),P=new Lt;P.absarc(0,0,.88,-.82,Math.PI+.3,!1),P.lineTo(-.16,-.02),P.lineTo(.06,-.2),P.closePath(),[nt(.1,.62,.075),nt(.62,.2,.06),nt(-.66,-.02,.05),nt(.5,.5,.045)].forEach(F=>P.holes.push(F)),f(T,Re(P,.055,{z:-.3,bevel:.011,curve:48}),r.bridgeBack),f(T,Re(Yt(.2,.214,60,[nt(0,0,.03)]),.016,{z:-.322,bevel:.003}),r.steel,Y[0],Y[1],0),p(T,.045,Y[0],Y[1],-.324,r.blue,!0,.6),f(T,Re(Yt(.11,.122,34,[nt(0,0,.025)]),.016,{z:-.322,bevel:.003}),r.steel,-.02,.7,0),p(T,.03,-.02,.7,-.324,r.blue,!0,1.2);for(let F of[re,de,A])v(T,F[0],F[1],-.298,!0,1.15);for(let F of[-.6,.1,.85,1.6,2.35,3.2])p(T,.034,.79*Math.cos(F),.79*Math.sin(F),-.29,r.blue,!0,F*2);f(T,Re(cn(-.78,-.46,S[0],S[1],.13,[nt(S[0],S[1],.024)]),.05,{z:-.3,bevel:.012}),r.bridgeBack),f(T,Re(nn(S[0],S[1],.1,[nt(S[0],S[1],.024)]),.054,{z:-.302,bevel:.012}),r.bridgeBack,0,0,0,!0),v(T,S[0],S[1],-.3,!0,1.2),p(T,.034,-.74,-.45,-.292,r.blue,!0,.4),f(T,Re(ht([[S[0]-.012,S[1]],[S[0]+.012,S[1]],[S[0]+.2,S[1]-.16],[S[0]+.18,S[1]-.18]]),.008,{z:-.312}),r.blue),f(T,Re(cn(0,-.66,.34,-.5,.1,[nt(R[0],R[1]-.02,.02)]),.045,{z:-.3,bevel:.01}),r.bridgeBack),v(T,R[0],R[1]-.02,-.298,!0,.9),p(T,.028,.31,-.51,-.292,r.blue,!0,2)}b(4.1,0),V(-1.9,.2,i.rotorC),H(-2.5,0,i.casebackC,"Eight screws and a sapphire window, so the rotor and the striped bridges can be seen from behind."),W()}(e==="classic"?B:ee)(),(function(){let re=new Set(l.map(de=>de.g));Object.values(_).forEach(de=>re.add(de)),h.case.crown&&re.add(h.case.crown),(h.case.push||[]).forEach(de=>re.add(de)),(h.strap.halves||[]).forEach(de=>re.add(de[0])),c.updateMatrixWorld(!0);for(let de of re){let A=new gt().copy(de.matrixWorld).invert(),R=new Map,S=P=>{for(let F of P.children)if(!(re.has(F)||F.isInstancedMesh)){if(F.isMesh){let I=F.material.uuid+"|"+F.renderOrder;R.has(I)||R.set(I,[]),R.get(I).push(F)}S(F)}};S(de);for(let P of R.values()){if(P.length<2)continue;let F=P.map(U=>{let O=U.geometry.index?U.geometry.toNonIndexed():U.geometry.clone();for(let L of Object.keys(O.attributes))L!=="position"&&L!=="normal"&&L!=="uv"&&O.deleteAttribute(L);return O.applyMatrix4(new gt().multiplyMatrices(A,U.matrixWorld)),O}),I=ws(F,!1);if(!I)continue;let N=new ft(I,P[0].material);N.renderOrder=P[0].renderOrder,de.add(N);for(let U of P)U.parent.remove(U);F.forEach(U=>U.dispose())}let T=P=>{for(let F of[...P.children])re.has(F)||(T(F),!F.isMesh&&!F.isInstancedMesh&&F.children.length===0&&P.remove(F))};T(de)}})();let j=Y=>(Y=Math.max(0,Math.min(1,Y)),Y*Y*(3-2*Y)),ne=0;function le(Y){let de=1e9,A=-1e9;for(let T of l){let P=j(Y*1.7-T.d*.7);T.k=P,T.g.position.set(0,T.lift*.42,T.z1*P),T.id!=="strap"&&(de=Math.min(de,T.z1*P),A=Math.max(A,T.z1*P))}let R=j(Y*1.6-.5);h.case.crown.position.x=1.125+.32*R;for(let T of h.case.push){let P=T.userData.a,F=1.115+.28*R;T.position.set(F*Math.cos(P),F*Math.sin(P),-.17)}let S=1-j(Y*2.4);r.strap.opacity=r.stitch.opacity=S,h.strap.g.visible=S>.01;for(let[T,P]of h.strap.halves)T.position.set(0,P*.5*(1-S),-.2*(1-S));return ne=(de+A)/2,c.position.z=-ne,A-de}let se=performance.now();function oe(Y,re,de=0){let A=(Y-se)/1e3,R=re||new Date,S=R.getSeconds()+R.getMilliseconds()/1e3,T=R.getMinutes()+S/60,P=R.getHours()%12+T/60,F=(I,N)=>{_[I]&&(_[I].rotation.z=N)};F("h",-P/12*it),F("m",-T/60*it),F("sec",-S/60*it),F("s",-(A%60/60)*it),F("min",-(A/60%30)/30*it),F("cage",-A*it/24),F("bal",Math.sin(A*it*2.5)*1.7),F("esc",A*2.6),F("barrel",A*.02),F("w1",-A*.05),F("w2",A*.16),F("w3",A*.16),F("w4",-A*.4),F("w5",-A*.45),F("w6",-A*.6),F("w7",A*.7),_.rotor.rotation.z=de}function Z(Y,re,de){Y.color.lerp(Qt(re[0],re[1],re[2]),de)}let q={c:Pl.steel,d:Hl.black};function fe(Y){Pl[Y]&&(q.c=Pl[Y])}function ve(Y){Hl[Y]&&(q.d=Hl[Y])}function ae(Y=1){Z(r.caseP,q.c.p,Y),Z(r.caseB,q.c.b,Y),Z(r.accent,q.c.a,Y),r.caseP.roughness+=(q.c.rough-r.caseP.roughness)*Y,Z(r.dial,q.d.c,Y),Z(r.ceramic,q.d.c,Y),Z(r.sun,q.d.s,Y)}function te(Y){let re=1-Y;a.forEach(de=>de.color.setScalar(.05+.95*Y)),r.lume.emissive.setRGB(.1-re*.04,.12+re*.72,.09+re*.42),r.lume.emissiveIntensity=1+re*.7,r.ruby.emissiveIntensity=Y,r.stitch.emissive.setRGB(0,0,0)}return le(0),oe(se),{root:c,parts:l,byId:h,M:r,H:_,ink:o,model:e,count:()=>d,setExplode:le,tick:oe,setCase:fe,setDial:ve,blend:ae,light:te,zc:()=>ne}}var va=At,Nl=class i extends ps{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,n,s){let r=this,a=new ta(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},n,s)}parse(e){let t=this;function n(A,R){if(A.nodeType!==1||(R=m(A,R),R.display==="none"))return;A.hasAttribute("filter")&&console.warn("THREE.SVGLoader: Filters are not supported.");let S=E(A),T=!1,P=null;switch(A.nodeName){case"path":A.hasAttribute("d")&&(P=s(A));break;case"rect":P=c(A);break;case"polygon":P=l(A);break;case"polyline":P=h(A);break;case"circle":P=d(A);break;case"ellipse":P=u(A);break;case"line":P=f(A);break;case"defs":case"clipPath":case"mask":case"pattern":case"marker":T=!0;break;case"use":let N=(A.getAttributeNS("http://www.w3.org/1999/xlink","href")||A.getAttribute("href")||"").substring(1),U=A.viewportElement.getElementById(N);U?n(U,R):console.warn("SVGLoader: 'use node' references non-existent node id: "+N);break;default:}if(P){hf.test(R.fill)&&(R.fill=R.color),hf.test(R.stroke)&&(R.stroke=R.color),R.fill!==void 0&&R.fill!=="none"&&!R.fill.startsWith("url")&&P.color.setStyle(R.fill,va),b(P,Y),ne.push(P);let I=Object.assign({},R);I.strokeWidth=R.strokeWidth*B(Y),P.userData={node:A,style:I,transform:Y.clone(),gradients:se}}let F=A.childNodes;for(let I=0;I<F.length;I++){let N=F[I];T||N.nodeName!=="symbol"&&n(N,R)}S&&(oe.pop(),oe.length>0?Y.copy(oe[oe.length-1]):Y.identity())}function s(A){let R=new zn,S=new ye,T=new ye,P=new ye,F=!1,I=A.getAttribute("d");if(I===""||I==="none")return null;let N=I.match(/[a-df-z][^a-df-z]*/ig);for(let U=0,O=N.length;U<O;U++){let L=N[U],K=L.charAt(0),ie=L.slice(1).trim();F===!0&&(K!=="M"&&K!=="m"&&K!=="Z"&&K!=="z"&&R.moveTo(P.x,P.y),F=!1);let z;switch(K){case"M":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=2)S.x=z[k+0],S.y=z[k+1],T.x=S.x,T.y=S.y,k===0?R.moveTo(S.x,S.y):R.lineTo(S.x,S.y),k===0&&P.copy(S);break;case"H":z=p(ie);for(let k=0,ge=z.length;k<ge;k++)S.x=z[k],T.x=S.x,T.y=S.y,R.lineTo(S.x,S.y);break;case"V":z=p(ie);for(let k=0,ge=z.length;k<ge;k++)S.y=z[k],T.x=S.x,T.y=S.y,R.lineTo(S.x,S.y);break;case"L":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=2)S.x=z[k+0],S.y=z[k+1],T.x=S.x,T.y=S.y,R.lineTo(S.x,S.y);break;case"C":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=6)R.bezierCurveTo(z[k+0],z[k+1],z[k+2],z[k+3],z[k+4],z[k+5]),T.x=z[k+2],T.y=z[k+3],S.x=z[k+4],S.y=z[k+5];break;case"S":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=4)R.bezierCurveTo(x(S.x,T.x),x(S.y,T.y),z[k+0],z[k+1],z[k+2],z[k+3]),T.x=z[k+0],T.y=z[k+1],S.x=z[k+2],S.y=z[k+3];break;case"Q":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=4)R.quadraticCurveTo(z[k+0],z[k+1],z[k+2],z[k+3]),T.x=z[k+0],T.y=z[k+1],S.x=z[k+2],S.y=z[k+3];break;case"T":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=2){let G=x(S.x,T.x),qe=x(S.y,T.y);R.quadraticCurveTo(G,qe,z[k+0],z[k+1]),T.x=G,T.y=qe,S.x=z[k+0],S.y=z[k+1]}break;case"A":z=p(ie,[3,4],7);for(let k=0,ge=z.length;k<ge;k+=7){if(z[k+5]==S.x&&z[k+6]==S.y)continue;let G=S.clone();S.x=z[k+5],S.y=z[k+6],T.x=S.x,T.y=S.y,a(R,z[k],z[k+1],z[k+2],z[k+3],z[k+4],G,S)}break;case"m":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=2)S.x+=z[k+0],S.y+=z[k+1],T.x=S.x,T.y=S.y,k===0?R.moveTo(S.x,S.y):R.lineTo(S.x,S.y),k===0&&P.copy(S);break;case"h":z=p(ie);for(let k=0,ge=z.length;k<ge;k++)S.x+=z[k],T.x=S.x,T.y=S.y,R.lineTo(S.x,S.y);break;case"v":z=p(ie);for(let k=0,ge=z.length;k<ge;k++)S.y+=z[k],T.x=S.x,T.y=S.y,R.lineTo(S.x,S.y);break;case"l":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=2)S.x+=z[k+0],S.y+=z[k+1],T.x=S.x,T.y=S.y,R.lineTo(S.x,S.y);break;case"c":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=6)R.bezierCurveTo(S.x+z[k+0],S.y+z[k+1],S.x+z[k+2],S.y+z[k+3],S.x+z[k+4],S.y+z[k+5]),T.x=S.x+z[k+2],T.y=S.y+z[k+3],S.x+=z[k+4],S.y+=z[k+5];break;case"s":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=4)R.bezierCurveTo(x(S.x,T.x),x(S.y,T.y),S.x+z[k+0],S.y+z[k+1],S.x+z[k+2],S.y+z[k+3]),T.x=S.x+z[k+0],T.y=S.y+z[k+1],S.x+=z[k+2],S.y+=z[k+3];break;case"q":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=4)R.quadraticCurveTo(S.x+z[k+0],S.y+z[k+1],S.x+z[k+2],S.y+z[k+3]),T.x=S.x+z[k+0],T.y=S.y+z[k+1],S.x+=z[k+2],S.y+=z[k+3];break;case"t":z=p(ie);for(let k=0,ge=z.length;k<ge;k+=2){let G=x(S.x,T.x),qe=x(S.y,T.y);R.quadraticCurveTo(G,qe,S.x+z[k+0],S.y+z[k+1]),T.x=G,T.y=qe,S.x=S.x+z[k+0],S.y=S.y+z[k+1]}break;case"a":z=p(ie,[3,4],7);for(let k=0,ge=z.length;k<ge;k+=7){if(z[k+5]==0&&z[k+6]==0)continue;let G=S.clone();S.x+=z[k+5],S.y+=z[k+6],T.x=S.x,T.y=S.y,a(R,z[k],z[k+1],z[k+2],z[k+3],z[k+4],G,S)}break;case"Z":case"z":R.currentPath.autoClose=!0,R.currentPath.curves.length>0&&(S.copy(P),R.currentPath.currentPoint.copy(S),F=!0);break;default:console.warn(L)}}return R}function r(A){if(!(!A.sheet||!A.sheet.cssRules||!A.sheet.cssRules.length))for(let R=0;R<A.sheet.cssRules.length;R++){let S=A.sheet.cssRules[R];if(S.type!==1)continue;let T=S.selectorText.split(/,/gm).filter(Boolean).map(F=>F.trim()),P={};for(let F=0;F<S.style.length;F++){let I=S.style[F];P[I]=S.style.getPropertyValue(I)}for(let F=0;F<T.length;F++)le.set(T[F],Object.assign(le.get(T[F])||{},P))}}function a(A,R,S,T,P,F,I,N){if(R==0||S==0){A.lineTo(N.x,N.y);return}T=T*Math.PI/180,R=Math.abs(R),S=Math.abs(S);let U=(I.x-N.x)/2,O=(I.y-N.y)/2,L=Math.cos(T)*U+Math.sin(T)*O,K=-Math.sin(T)*U+Math.cos(T)*O,ie=R*R,z=S*S,k=L*L,ge=K*K,G=k/ie+ge/z;if(G>1){let ce=Math.sqrt(G);R=ce*R,S=ce*S,ie=R*R,z=S*S}let qe=ie*ge+z*k,et=(ie*z-qe)/qe,Ye=Math.sqrt(Math.max(0,et));P===F&&(Ye=-Ye);let be=Ye*R*K/S,dt=-Ye*S*L/R,Oe=Math.cos(T)*be-Math.sin(T)*dt+(I.x+N.x)/2,Ve=Math.sin(T)*be+Math.cos(T)*dt+(I.y+N.y)/2,D=o(1,0,(L-be)/R,(K-dt)/S),Q=o((L-be)/R,(K-dt)/S,(-L-be)/R,(-K-dt)/S)%(Math.PI*2);A.currentPath.absellipse(Oe,Ve,R,S,D,D+Q,F===0,T)}function o(A,R,S,T){let P=A*S+R*T,F=Math.sqrt(A*A+R*R)*Math.sqrt(S*S+T*T),I=Math.acos(Math.max(-1,Math.min(1,P/F)));return A*T-R*S<0&&(I=-I),I}function c(A){let R=v(A.getAttribute("x")||0),S=v(A.getAttribute("y")||0),T=v(A.getAttribute("width")),P=v(A.getAttribute("height")),F=Math.min(v(A.getAttribute("rx")||A.getAttribute("ry")||0),T/2),I=Math.min(v(A.getAttribute("ry")||A.getAttribute("rx")||0),P/2);if(T<=0||P<=0)return null;let N=1-.551915024494,U=new zn;return U.moveTo(R+F,S),U.lineTo(R+T-F,S),(F!==0||I!==0)&&U.bezierCurveTo(R+T-F*N,S,R+T,S+I*N,R+T,S+I),U.lineTo(R+T,S+P-I),(F!==0||I!==0)&&U.bezierCurveTo(R+T,S+P-I*N,R+T-F*N,S+P,R+T-F,S+P),U.lineTo(R+F,S+P),(F!==0||I!==0)&&U.bezierCurveTo(R+F*N,S+P,R,S+P-I*N,R,S+P-I),U.lineTo(R,S+I),(F!==0||I!==0)&&U.bezierCurveTo(R,S+I*N,R+F*N,S,R+F,S),U}function l(A){function R(F,I,N){let U=v(I),O=v(N);P===0?T.moveTo(U,O):T.lineTo(U,O),P++}let S=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,T=new zn,P=0;return A.getAttribute("points").replace(S,R),T.currentPath.autoClose=!0,T}function h(A){function R(F,I,N){let U=v(I),O=v(N);P===0?T.moveTo(U,O):T.lineTo(U,O),P++}let S=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,T=new zn,P=0;return A.getAttribute("points").replace(S,R),T.currentPath.autoClose=!1,T}function d(A){let R=v(A.getAttribute("cx")||0),S=v(A.getAttribute("cy")||0),T=v(A.getAttribute("r")||0);if(T===0)return null;let P=new Ft;P.absarc(R,S,T,0,Math.PI*2);let F=new zn;return F.subPaths.push(P),F}function u(A){let R=v(A.getAttribute("cx")||0),S=v(A.getAttribute("cy")||0),T=v(A.getAttribute("rx")||0),P=v(A.getAttribute("ry")||0);if(T===0||P===0)return null;let F=new Ft;F.absellipse(R,S,T,P,0,Math.PI*2);let I=new zn;return I.subPaths.push(F),I}function f(A){let R=v(A.getAttribute("x1")||0),S=v(A.getAttribute("y1")||0),T=v(A.getAttribute("x2")||0),P=v(A.getAttribute("y2")||0),F=new zn;return F.moveTo(R,S),F.lineTo(T,P),F.currentPath.autoClose=!1,F}function g(A){let R="http://www.w3.org/1999/xlink",S=A.querySelectorAll("linearGradient, radialGradient"),T=["x1","y1","x2","y2","cx","cy","r","fx","fy","gradientUnits","gradientTransform","spreadMethod"],P=new Map;for(let I of S){let N=I.getAttribute("id");if(!N)continue;let U={type:I.nodeName==="radialGradient"?"radialGradient":"linearGradient",attrs:{},stops:null,href:null},O=I.getAttributeNS(R,"href")||I.getAttribute("href")||"";O.startsWith("#")&&(U.href=O.substring(1));for(let K of T)I.hasAttribute(K)&&(U.attrs[K]=I.getAttribute(K));let L=I.querySelectorAll("stop");if(L.length>0){U.stops=[];for(let K of L){let ie=K.getAttribute("stop-color");!ie&&K.style&&(ie=K.style["stop-color"]),ie||(ie="#000");let z=K.getAttribute("stop-opacity");(z===null||z==="")&&K.style&&(z=K.style["stop-opacity"]),z=z===null||z===""||z===void 0?1:Math.max(0,Math.min(1,parseFloat(z)));let k=K.getAttribute("offset")||"0",ge=Math.max(0,Math.min(1,parseFloat(k)/(k.trim().endsWith("%")?100:1)));U.stops.push({offset:ge,color:ie,opacity:z})}}P.set(N,U)}function F(I,N){let U=P.get(I);if(!U||N.has(I))return U;if(N.add(I),U.href&&P.has(U.href)){let O=F(U.href,N);if(O){U.stops||(U.stops=O.stops);for(let L in O.attrs)L in U.attrs||(U.attrs[L]=O.attrs[L])}}return U}for(let I of P.keys())F(I,new Set);for(let[I,N]of P){let K=function(ie){return typeof ie!="string"?0:ie.endsWith("%")?parseFloat(ie)/100:v(ie)},U=N.attrs,O=U.gradientUnits==="userSpaceOnUse"?"userSpaceOnUse":"objectBoundingBox",L={type:N.type,gradientUnits:O,spreadMethod:U.spreadMethod==="reflect"||U.spreadMethod==="repeat"?U.spreadMethod:"pad",gradientTransform:null,stops:(N.stops||[]).slice().sort((ie,z)=>ie.offset-z.offset)};if(U.gradientTransform&&(L.gradientTransform=new We,y(U.gradientTransform,L.gradientTransform)),N.type==="linearGradient")L.x1=U.x1!==void 0?K(U.x1):0,L.y1=U.y1!==void 0?K(U.y1):0,L.x2=U.x2!==void 0?K(U.x2):O==="objectBoundingBox"?1:0,L.y2=U.y2!==void 0?K(U.y2):0;else{let ie=O==="objectBoundingBox"?.5:0,z=O==="objectBoundingBox"?.5:0;L.cx=U.cx!==void 0?K(U.cx):ie,L.cy=U.cy!==void 0?K(U.cy):ie,L.r=U.r!==void 0?K(U.r):z,L.fx=U.fx!==void 0?K(U.fx):L.cx,L.fy=U.fy!==void 0?K(U.fy):L.cy}se[I]=L}}function m(A,R){R=Object.assign({},R);let S={};if(A.hasAttribute("class")){let I=A.getAttribute("class").split(/\s/).filter(Boolean).map(N=>N.trim());for(let N=0;N<I.length;N++)S=Object.assign(S,le.get("."+I[N]))}A.hasAttribute("id")&&(S=Object.assign(S,le.get("#"+A.getAttribute("id"))));function T(I,N,U){U===void 0&&(U=function(L){return L}),A.hasAttribute(I)&&(R[N]=U(A.getAttribute(I))),S[I]&&(R[N]=U(S[I])),A.style&&A.style[I]!==""&&(R[N]=U(A.style[I]))}function P(I){return Math.max(0,Math.min(1,v(I)))}function F(I){return Math.max(0,v(I))}return T("color","color"),T("fill","fill"),T("fill-opacity","fillOpacity",P),T("fill-rule","fillRule"),T("opacity","opacity",P),T("stroke","stroke"),T("stroke-opacity","strokeOpacity",P),T("stroke-width","strokeWidth",F),T("stroke-linejoin","strokeLineJoin"),T("stroke-linecap","strokeLineCap"),T("stroke-miterlimit","strokeMiterLimit",F),T("visibility","visibility"),T("display","display"),R}function x(A,R){return A-(R-A)}function p(A,R,S){if(typeof A!="string")throw new TypeError("Invalid input: "+typeof A);let T={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},P=0,F=1,I=2,N=3,U=P,O=!0,L="",K="",ie=[];function z(qe,et,Ye){let be=new SyntaxError('Unexpected character "'+qe+'" at index '+et+".");throw be.partial=Ye,be}function k(){L!==""&&(K===""?ie.push(Number(L)):ie.push(Number(L)*Math.pow(10,Number(K)))),L="",K=""}let ge,G=A.length;for(let qe=0;qe<G;qe++){if(ge=A[qe],Array.isArray(R)&&R.includes(ie.length%S)&&T.FLAGS.test(ge)){U=F,L=ge,k();continue}if(U===P){if(T.WHITESPACE.test(ge))continue;if(T.DIGIT.test(ge)||T.SIGN.test(ge)){U=F,L=ge;continue}if(T.POINT.test(ge)){U=I,L=ge;continue}T.COMMA.test(ge)&&(O&&z(ge,qe,ie),O=!0)}if(U===F){if(T.DIGIT.test(ge)){L+=ge;continue}if(T.POINT.test(ge)){L+=ge,U=I;continue}if(T.EXP.test(ge)){U=N;continue}T.SIGN.test(ge)&&L.length===1&&T.SIGN.test(L[0])&&z(ge,qe,ie)}if(U===I){if(T.DIGIT.test(ge)){L+=ge;continue}if(T.EXP.test(ge)){U=N;continue}T.POINT.test(ge)&&L[L.length-1]==="."&&z(ge,qe,ie)}if(U===N){if(T.DIGIT.test(ge)){K+=ge;continue}if(T.SIGN.test(ge)){if(K===""){K+=ge;continue}K.length===1&&T.SIGN.test(K)&&z(ge,qe,ie)}}T.WHITESPACE.test(ge)?(k(),U=P,O=!1):T.COMMA.test(ge)?(k(),U=P,O=!0):T.SIGN.test(ge)?(k(),U=F,L=ge):T.POINT.test(ge)?(k(),U=I,L=ge):z(ge,qe,ie)}return k(),ie}let M=["mm","cm","in","pt","pc","px"],w={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(A){let R="px";if(typeof A=="string"||A instanceof String)for(let T=0,P=M.length;T<P;T++){let F=M[T];if(A.endsWith(F)){R=F,A=A.substring(0,A.length-F.length);break}}let S;return R==="px"&&t.defaultUnit!=="px"?S=w.in[t.defaultUnit]/t.defaultDPI:(S=w[R][t.defaultUnit],S<0&&(S=w[R].in*t.defaultDPI)),S*parseFloat(A)}function E(A){if(!(A.hasAttribute("transform")||A.nodeName==="use"&&(A.hasAttribute("x")||A.hasAttribute("y"))))return null;let R=_(A);return oe.length>0&&R.premultiply(oe[oe.length-1]),Y.copy(R),oe.push(R),R}function _(A){let R=new We;if(A.nodeName==="use"&&(A.hasAttribute("x")||A.hasAttribute("y"))){let S=v(A.getAttribute("x")||0),T=v(A.getAttribute("y")||0);R.makeTranslation(S,T)}return A.hasAttribute("transform")&&y(A.getAttribute("transform"),R),R}function y(A,R){let S=Z,T=A.split(")");for(let P=T.length-1;P>=0;P--){let F=T[P].trim();if(F==="")continue;let I=F.indexOf("("),N=F.length;if(I>0&&I<N){let U=F.slice(P>0&&F[0]===","?1:0,I).trim(),O=p(F.slice(I+1));switch(S.identity(),U){case"translate":if(O.length>=1){let L=O[0],K=0;O.length>=2&&(K=O[1]),S.makeTranslation(L,K)}break;case"rotate":if(O.length>=1){let L=0,K=0,ie=0;L=O[0]*Math.PI/180,O.length>=3&&(K=O[1],ie=O[2]),q.makeTranslation(-K,-ie),fe.makeRotation(L),ve.multiplyMatrices(fe,q),q.makeTranslation(K,ie),S.multiplyMatrices(q,ve)}break;case"scale":if(O.length>=1){let L=O[0],K=L;O.length>=2&&(K=O[1]),S.makeScale(L,K)}break;case"skewX":O.length===1&&S.set(1,Math.tan(O[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":O.length===1&&S.set(1,0,0,Math.tan(O[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":O.length===6&&S.set(O[0],O[2],O[4],O[1],O[3],O[5],0,0,1);break}R.premultiply(S)}}return R}function b(A,R){function S(I){te.set(I.x,I.y,1).applyMatrix3(R),I.set(te.x,te.y)}function T(I){let N=I.xRadius,U=I.yRadius,O=Math.cos(I.aRotation),L=Math.sin(I.aRotation),K=new $(N*O,N*L,0),ie=new $(-U*L,U*O,0),z=K.applyMatrix3(R),k=ie.applyMatrix3(R),ge=Z.set(z.x,k.x,0,z.y,k.y,0,0,0,1),G=q.copy(ge).invert(),Ye=fe.copy(G).transpose().multiply(G).elements,be=j(Ye[0],Ye[1],Ye[4]),dt=Math.sqrt(be.rt1),Oe=Math.sqrt(be.rt2);if(I.xRadius=1/dt,I.yRadius=1/Oe,I.aRotation=Math.atan2(be.sn,be.cs),!((I.aEndAngle-I.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let D=q.set(dt,0,0,0,Oe,0,0,0,1),Q=fe.set(be.cs,be.sn,0,-be.sn,be.cs,0,0,0,1),ce=D.multiply(Q).multiply(ge),we=Se=>{let{x:Ae,y:Me}=new $(Math.cos(Se),Math.sin(Se),0).applyMatrix3(ce);return Math.atan2(Me,Ae)};I.aStartAngle=we(I.aStartAngle),I.aEndAngle=we(I.aEndAngle),V(R)&&(I.aClockwise=!I.aClockwise)}}function P(I){let N=W(R),U=ee(R);I.xRadius*=N,I.yRadius*=U;let O=N>Number.EPSILON?Math.atan2(R.elements[1],R.elements[0]):Math.atan2(-R.elements[3],R.elements[4]);I.aRotation+=O,V(R)&&(I.aStartAngle*=-1,I.aEndAngle*=-1,I.aClockwise=!I.aClockwise)}let F=A.subPaths;for(let I=0,N=F.length;I<N;I++){let O=F[I].curves;for(let L=0;L<O.length;L++){let K=O[L];K.isLineCurve?(S(K.v1),S(K.v2)):K.isCubicBezierCurve?(S(K.v0),S(K.v1),S(K.v2),S(K.v3)):K.isQuadraticBezierCurve?(S(K.v0),S(K.v1),S(K.v2)):K.isEllipseCurve&&(ae.set(K.aX,K.aY),S(ae),K.aX=ae.x,K.aY=ae.y,H(R)?T(K):P(K))}}}function V(A){let R=A.elements;return R[0]*R[4]-R[1]*R[3]<0}function H(A){let R=A.elements,S=R[0]*R[3]+R[1]*R[4];if(S===0)return!1;let T=W(A),P=ee(A);return Math.abs(S/(T*P))>Number.EPSILON}function W(A){let R=A.elements;return Math.sqrt(R[0]*R[0]+R[1]*R[1])}function ee(A){let R=A.elements;return Math.sqrt(R[3]*R[3]+R[4]*R[4])}function B(A){let R=A.elements,S=R[0]*R[4]-R[1]*R[3];return Math.sqrt(Math.abs(S))}function j(A,R,S){let T,P,F,I,N,U=A+S,O=A-S,L=Math.sqrt(O*O+4*R*R);return U>0?(T=.5*(U+L),N=1/T,P=A*N*S-R*N*R):U<0?P=.5*(U-L):(T=.5*L,P=-.5*L),O>0?F=O+L:F=O-L,Math.abs(F)>2*Math.abs(R)?(N=-2*R/F,I=1/Math.sqrt(1+N*N),F=N*I):Math.abs(R)===0?(F=1,I=0):(N=-.5*F/R,F=1/Math.sqrt(1+N*N),I=N*F),O>0&&(N=F,F=-I,I=N),{rt1:T,rt2:P,cs:F,sn:I}}let ne=[],le=new Map,se=Object.create(null),oe=[],Z=new We,q=new We,fe=new We,ve=new We,ae=new ye,te=new $,Y=new We,re=new DOMParser().parseFromString(e,"image/svg+xml");return g(re),re.querySelectorAll("style").forEach(r),n(re.documentElement,{color:"#000",fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:ne,gradients:se,xml:re.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill==="none")return null;let n=e.color,s=null,r=uf.exec(t.fill);if(r){let o=e.userData.gradients&&e.userData.gradients[r[1]];s=e4(o,e)}let a=new en({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:Xt,depthWrite:!1});return s!==null?a.map=s:a.color=n,a}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke==="none"?null:(uf.test(t.stroke)&&console.warn("THREE.SVGLoader: Gradient strokes are not supported."),new en({color:new Ze().setStyle(t.stroke,va),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:Xt,depthWrite:!1}))}static createShapes(e){return console.warn("SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead."),e.toShapes()}static getStrokeStyle(e,t,n,s,r){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",n=n!==void 0?n:"miter",s=s!==void 0?s:"butt",r=r!==void 0?r:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:s,strokeMiterLimit:r}}static pointsToStroke(e,t,n,s){let r=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(e,t,n,s,r,a,o)===0)return null;let c=new Mt;return c.setAttribute("position",new Xe(r,3)),c.setAttribute("normal",new Xe(a,3)),c.setAttribute("uv",new Xe(o,2)),c}static pointsToStrokeWithBuffers(e,t,n,s,r,a,o,c){let l=new ye,h=new ye,d=new ye,u=new ye,f=new ye,g=new ye,m=new ye,x=new ye,p=new ye,M=new ye,w=new ye,v=new ye,E=new ye,_=new ye,y=new ye,b=new ye,V=new ye;n=n!==void 0?n:12,s=s!==void 0?s:.001,c=c!==void 0?c:0,e=I(e),(e.length===1||e.length===2&&e[0].distanceTo(e[1])<s)&&(t.strokeLineCap==="round"||t.strokeLineCap==="square")&&(e=[e[0],new ye(e[0].x+s,e[0].y)]);let W=e.length;if(W<2)return 0;let ee=e[0].equals(e[W-1]),B,j=e[0],ne,le=t.strokeWidth/2,se=1/(W-1),oe=0,Z,q,fe,ve,ae=!1,te=0,Y=c*3,re=c*2;de(e[0],e[1],l).multiplyScalar(le),x.copy(e[0]).sub(l),p.copy(e[0]).add(l),M.copy(x),w.copy(p);for(let N=1;N<W;N++){B=e[N],N===W-1?ee?ne=e[1]:ne=void 0:ne=e[N+1];let U=l;if(de(j,B,U),d.copy(U).multiplyScalar(le),v.copy(B).sub(d),E.copy(B).add(d),Z=oe+se,q=!1,ne!==void 0){de(B,ne,h),d.copy(h).multiplyScalar(le),_.copy(B).sub(d),y.copy(B).add(d),fe=!0,d.subVectors(ne,j),U.dot(d)<0&&(fe=!1),N===1&&(ae=fe),d.subVectors(ne,B),d.normalize();let O=Math.abs(U.dot(d));if(O>Number.EPSILON){let L=le/O;d.multiplyScalar(-L),u.subVectors(B,j),f.copy(u).setLength(L).add(d),b.copy(f).negate();let K=f.length(),ie=u.length();u.divideScalar(ie),g.subVectors(ne,B);let z=g.length();if(g.divideScalar(z),-u.dot(b)<ie&&g.dot(b)<z&&(q=!0),V.copy(f).add(B),b.add(B),q){let k=fe?p:x,ge=(V.x-k.x)*(b.y-k.y)-(V.y-k.y)*(b.x-k.x);(fe&&ge<0||!fe&&ge>0)&&b.copy(k)}switch(ve=!1,q?fe?(y.copy(b),E.copy(b)):(_.copy(b),v.copy(b)):S(),t.strokeLineJoin){case"bevel":T(fe,q,Z);break;case"round":P(fe,q),fe?R(B,v,_,Z,0):R(B,y,E,Z,1);break;default:let k=le*t.strokeMiterLimit/K;if(k<1)if(t.strokeLineJoin!=="miter-clip"){T(fe,q,Z);break}else P(fe,q),fe?(g.subVectors(V,v).multiplyScalar(k).add(v),m.subVectors(V,_).multiplyScalar(k).add(_),A(v,Z,0),A(g,Z,0),A(B,Z,.5),A(B,Z,.5),A(g,Z,0),A(m,Z,0),A(B,Z,.5),A(m,Z,0),A(_,Z,0)):(g.subVectors(V,E).multiplyScalar(k).add(E),m.subVectors(V,y).multiplyScalar(k).add(y),A(E,Z,1),A(B,Z,.5),A(g,Z,1),A(B,Z,.5),A(m,Z,1),A(g,Z,1),A(B,Z,.5),A(y,Z,1),A(m,Z,1));else q?(fe?(A(p,oe,1),A(x,oe,0),A(V,Z,0),A(p,oe,1),A(V,Z,0),A(b,Z,1)):(A(p,oe,1),A(x,oe,0),A(V,Z,1),A(x,oe,0),A(b,Z,0),A(V,Z,1)),fe?_.copy(V):y.copy(V)):fe?(A(v,Z,0),A(V,Z,0),A(B,Z,.5),A(B,Z,.5),A(V,Z,0),A(_,Z,0)):(A(E,Z,1),A(B,Z,.5),A(V,Z,1),A(B,Z,.5),A(y,Z,1),A(V,Z,1)),ve=!0;break}}else S()}else S();!ee&&N===W-1&&F(e[0],M,w,fe,!0,oe),oe=Z,j=B,x.copy(_),p.copy(y)}if(!ee)F(B,v,E,fe,!1,Z);else if(q&&r){let N=V,U=b;ae!==fe&&(N=b,U=V),fe?(ve||ae)&&(U.toArray(r,0),U.toArray(r,9),ve&&N.toArray(r,3)):(ve||!ae)&&(U.toArray(r,3),U.toArray(r,9),ve&&N.toArray(r,0))}if(r){let N=[new ye,new ye,new ye],U=c*3;for(let O=U;O<Y;O+=9)N[0].set(r[O],r[O+1]),N[1].set(r[O+3],r[O+4]),N[2].set(r[O+6],r[O+7]),xn.area(N)<0&&(r[O+3]=N[0].x,r[O+4]=N[0].y)}return te;function de(N,U,O){return O.subVectors(U,N),O.set(-O.y,O.x).normalize()}function A(N,U,O){r&&(r[Y]=N.x,r[Y+1]=N.y,r[Y+2]=0,a&&(a[Y]=0,a[Y+1]=0,a[Y+2]=1),Y+=3,o&&(o[re]=U,o[re+1]=O,re+=2)),te+=3}function R(N,U,O,L,K){l.copy(U).sub(N).normalize(),h.copy(O).sub(N).normalize();let ie=Math.PI,z=l.dot(h);Math.abs(z)<1&&(ie=Math.abs(Math.acos(z))),ie/=n,d.copy(U);for(let k=0,ge=n-1;k<ge;k++)u.copy(d).rotateAround(N,ie),A(d,L,K),A(u,L,K),A(N,L,.5),d.copy(u);A(d,L,K),A(O,L,K),A(N,L,.5)}function S(){A(p,oe,1),A(x,oe,0),A(v,Z,0),A(p,oe,1),A(v,Z,0),A(E,Z,1)}function T(N,U,O){U?N?(A(p,oe,1),A(x,oe,0),A(v,Z,0),A(p,oe,1),A(v,Z,0),A(b,Z,1),A(v,O,0),A(_,O,0),A(b,O,.5)):(A(p,oe,1),A(x,oe,0),A(E,Z,1),A(x,oe,0),A(b,Z,0),A(E,Z,1),A(E,O,1),A(b,O,0),A(y,O,1)):N?(A(v,O,0),A(_,O,0),A(B,O,.5)):(A(E,O,1),A(B,O,.5),A(y,O,1))}function P(N,U){U&&(N?(A(p,oe,1),A(x,oe,0),A(v,Z,0),A(p,oe,1),A(v,Z,0),A(b,Z,1),A(v,oe,0),A(B,Z,.5),A(b,Z,1),A(B,Z,.5),A(_,oe,0),A(b,Z,1)):(A(p,oe,1),A(x,oe,0),A(E,Z,1),A(x,oe,0),A(b,Z,0),A(E,Z,1),A(E,oe,1),A(b,Z,0),A(B,Z,.5),A(B,Z,.5),A(b,Z,0),A(y,oe,1)))}function F(N,U,O,L,K,ie){switch(t.strokeLineCap){case"round":K?R(N,O,U,ie,.5):R(N,U,O,ie,.5);break;case"square":if(K)l.subVectors(U,N),h.set(l.y,-l.x),d.addVectors(l,h).add(N),u.subVectors(h,l).add(N),L?(d.toArray(r,3),u.toArray(r,0),u.toArray(r,9)):(d.toArray(r,3),o[7]===1?u.toArray(r,9):d.toArray(r,9),u.toArray(r,0));else{l.subVectors(O,N),h.set(l.y,-l.x),d.addVectors(l,h).add(N),u.subVectors(h,l).add(N);let z=r.length;L?(d.toArray(r,z-3),u.toArray(r,z-6),u.toArray(r,z-12)):(u.toArray(r,z-6),d.toArray(r,z-3),u.toArray(r,z-12))}break;default:break}}function I(N){let U=!1;for(let L=1,K=N.length-1;L<K;L++)if(N[L].distanceTo(N[L+1])<s){U=!0;break}if(!U)return N;let O=[];O.push(N[0]);for(let L=1,K=N.length-1;L<K;L++)N[L].distanceTo(N[L+1])>=s&&O.push(N[L]);return O.push(N[N.length-1]),O}}},hf=/^\s*currentcolor\s*$/i,uf=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function e4(i,e,t=256){if(!i||!Array.isArray(i.stops)||i.stops.length===0)return null;let n=e.userData.transform,s=i.gradientUnits==="objectBoundingBox",r=null;if(s&&(r=t4(e,n),r===null))return null;function a(d,u,f){f.set(d,u,1),i.gradientTransform&&f.applyMatrix3(i.gradientTransform),s&&f.set(r.minX+f.x*r.width,r.minY+f.y*r.height,1),n&&f.applyMatrix3(n)}let o=document.createElement("canvas"),c;if(i.type==="linearGradient"){o.width=t,o.height=1;let d=o.getContext("2d"),u=d.createLinearGradient(0,0,t,0);df(u,i.stops),d.fillStyle=u,d.fillRect(0,0,t,1);let f=new $,g=new $;a(i.x1,i.y1,f),a(i.x2,i.y2,g);let m=g.x-f.x,x=g.y-f.y,p=m*m+x*x||1e-20,M=m/p,w=x/p,v=-(M*f.x+w*f.y);c=new We().set(M,w,v,0,0,.5,0,0,1)}else{let{cx:d,cy:u,fx:f,fy:g,r:m}=i;if(m<=0)return null;o.width=t,o.height=t;let x=o.getContext("2d"),p=d-m,M=u-m,w=2*m,v=t/w;x.setTransform(v,0,0,v,-p*v,-M*v);let E=x.createRadialGradient(f,g,0,d,u,m);df(E,i.stops),x.fillStyle=E,x.fillRect(p,M,w,w);let _=n?n.clone():new We;if(s&&_.multiply(new We().set(r.width,0,r.minX,0,r.height,r.minY,0,0,1)),i.gradientTransform&&_.multiply(i.gradientTransform),_.determinant()===0)return null;c=new We().set(1/w,0,-p/w,0,1/w,-M/w,0,0,1).multiply(_.invert())}let l=new dn(o);l.colorSpace=va,l.flipY=!1,l.matrixAutoUpdate=!1,l.matrix=c;let h=i.spreadMethod==="reflect"?Zs:i.spreadMethod==="repeat"?Fn:wn;return l.wrapS=h,l.wrapT=h,i.type!=="linearGradient"&&(l.generateMipmaps=!1,l.minFilter=Gt),l}function t4(i,e){let t=e?e.clone().invert():null,n=new ye,s=new Bi;for(let r of i.subPaths)for(let a of r.getPoints())n.copy(a),t&&n.applyMatrix3(t),s.expandByPoint(n);return s.isEmpty()?null:{minX:s.min.x,minY:s.min.y,width:s.max.x-s.min.x,height:s.max.y-s.min.y}}function df(i,e){let t=new Ze;for(let n of e){let s=n.color;if(n.opacity<1){t.setStyle(n.color,va);let r=/rgb\(([^)]+)\)/.exec(t.getStyle(va));r&&(s=`rgba(${r[1]},${n.opacity})`)}i.addColorStop(Math.max(0,Math.min(1,n.offset)),s)}}var Dl={ar:{u:1e3,g:{" ":[196,""],"#":[600,"M62 -12 98 166H23V266H120L148 397H69V498H169L212 698H317L274 498H392L435 698H540L497 498H577V397H477L449 266H533V166H428L390 -12H285L323 166H203L167 -12ZM225 266H344L372 397H252Z"],"&":[764,"M347 -12Q258 -12 193 12Q128 37 93 81Q58 125 58 186Q58 255 95 296Q132 337 190 353V357Q140 378 108 413Q75 448 75 508Q75 568 109 610Q143 653 206 676Q269 698 354 698Q437 698 499 675Q561 651 595 609Q629 566 629 510V485H495L495 501Q495 531 479 550Q462 570 432 580Q401 590 356 590Q323 590 297 583Q270 576 253 564Q235 551 226 533Q217 514 217 491Q217 462 232 441Q247 421 272 411Q296 401 325 401H400V296H322Q291 296 263 288Q234 279 217 259Q201 238 201 200Q201 165 218 143Q235 120 268 108Q301 97 349 97Q400 97 433 109Q465 122 480 146Q495 170 495 202V401H731V296H630V206Q630 140 599 91Q568 42 505 15Q442 -12 347 -12Z"],"'":[253,"M84 405 61 539V686H197V539L168 405Z"],"(":[364,"M234 -158Q151 -65 107 51Q62 167 62 290Q62 413 107 529Q151 645 234 736H322Q284 675 253 601Q222 526 205 447Q188 367 188 290Q188 214 205 133Q222 53 253 -22Q284 -96 322 -158Z"],")":[364,"M130 736Q213 643 258 527Q302 411 302 288Q302 165 258 50Q213 -66 130 -158H42Q81 -97 111 -23Q142 52 159 132Q176 211 176 288Q176 365 159 445Q142 525 111 600Q81 675 42 736Z"],"+":[641,"M268 0V204H79V310H268V515H373V310H563V204H373V0Z"],",":[307,"M75 -169V-111Q100 -107 117 -92Q134 -76 143 -52Q152 -28 152 0H81V143H226V14Q226 -47 205 -85Q184 -123 150 -143Q115 -163 75 -169Z"],"-":[333,"M40 210V332H293V210Z"],".":[307,"M81 0V143H226V0Z"],"/":[300,"M0 -49 205 735H300L95 -49Z"],0:[595,"M298 -12Q236 -12 189 6Q142 25 111 66Q79 108 64 176Q48 244 48 343Q48 443 64 511Q79 578 111 620Q142 662 189 680Q236 698 298 698Q361 698 407 680Q453 662 485 620Q516 578 531 511Q547 443 547 343Q547 244 531 176Q516 108 485 66Q453 25 407 6Q361 -12 298 -12ZM298 96Q342 96 365 119Q388 143 397 191Q406 239 406 311V373Q406 446 397 495Q388 543 365 567Q342 591 298 591Q254 591 231 567Q207 543 198 496Q189 448 189 375V313Q189 240 198 192Q207 143 231 119Q254 96 298 96Z"],1:[596,"M100 0V112H264V517H99V601Q132 604 176 617Q219 629 263 648Q307 666 342 687H404V112H557V0Z"],2:[596,"M51 0V36Q51 81 67 118Q83 155 111 186Q139 217 173 245Q207 273 243 299Q284 330 321 360Q357 390 380 424Q403 459 403 501Q403 521 393 541Q383 561 362 575Q340 588 304 588Q267 588 243 576Q219 563 206 540Q194 518 194 485V449H60Q59 454 58 463Q57 472 57 485Q57 558 91 605Q124 652 182 675Q239 698 312 698Q378 698 423 680Q467 661 494 631Q521 600 532 565Q544 529 544 496Q544 449 527 410Q510 371 481 337Q452 303 412 272Q372 240 327 209Q304 193 283 178Q263 163 248 149Q234 136 226 123H549V0Z"],3:[596,"M300 -12Q216 -12 159 14Q102 40 73 86Q44 132 44 192V209H179V190Q179 146 209 121Q238 96 294 96Q348 96 378 121Q408 146 408 198Q408 237 392 258Q376 279 351 288Q325 297 295 297H234V402H294Q322 402 344 412Q367 423 380 444Q394 465 394 498Q394 529 381 550Q369 570 347 580Q324 590 295 590Q266 590 242 580Q219 570 206 550Q193 530 193 500V485H60V510Q60 566 90 609Q119 651 173 675Q227 698 298 698Q369 698 422 676Q476 654 505 612Q535 569 535 511Q535 472 521 442Q506 412 482 392Q458 371 427 357V353Q481 337 515 294Q550 252 550 185Q549 125 519 81Q488 37 432 12Q376 -12 300 -12Z"],4:[597,"M338 0V150H29V261Q68 323 102 392Q136 461 165 538Q195 615 215 698H358Q347 650 327 597Q308 544 283 492Q258 440 233 395Q207 349 184 314Q161 279 145 261H338V427Q348 446 359 468Q369 491 379 515Q389 538 397 561Q406 584 411 604H475V261H563V150H475V0Z"],5:[595,"M299 -12Q221 -12 164 16Q106 43 75 94Q44 145 44 215H181Q181 180 195 152Q208 125 234 111Q260 96 295 96Q329 96 354 111Q378 126 392 154Q406 183 406 225Q406 264 393 291Q379 317 354 331Q330 344 297 344Q271 344 251 336Q232 327 218 315Q204 303 194 289L69 305L97 686H509V563H213L202 408Q213 416 231 425Q249 434 275 442Q302 449 337 449Q397 449 445 424Q492 399 520 349Q548 300 548 224Q548 151 517 98Q487 45 432 16Q376 -12 299 -12Z"],6:[596,"M311 -12Q248 -12 200 6Q151 24 117 63Q83 102 66 166Q49 231 49 324Q49 429 66 501Q83 573 115 616Q148 660 196 679Q244 698 307 698Q383 698 434 670Q484 642 509 594Q533 545 533 481H398Q398 516 388 540Q378 565 357 578Q336 591 304 591Q257 591 232 566Q208 542 200 495Q191 448 190 381Q200 391 220 405Q241 419 272 429Q303 440 339 440Q410 440 458 411Q507 383 531 333Q555 283 555 217Q555 146 524 95Q492 43 438 16Q383 -12 311 -12ZM306 96Q343 96 367 111Q391 127 403 154Q415 182 415 216Q415 252 403 279Q391 306 367 321Q343 337 306 337Q270 337 246 322Q221 306 209 279Q197 252 197 216Q197 181 209 154Q221 126 245 111Q270 96 306 96Z"],7:[596,"M149 0Q149 81 169 159Q188 237 222 309Q256 381 298 445Q341 510 386 562H46V686H555V604Q520 562 484 513Q448 464 416 409Q383 355 357 296Q331 238 316 177Q301 115 301 53V0Z"],8:[596,"M298 -12Q211 -12 154 14Q98 40 71 86Q43 131 43 188Q43 246 71 286Q98 327 154 351Q106 380 85 418Q63 457 63 505Q63 561 90 604Q117 648 170 673Q223 698 298 698Q372 698 425 673Q477 648 505 604Q533 561 533 505Q533 457 511 418Q488 379 441 351Q498 327 525 286Q552 246 552 188Q552 131 524 86Q497 40 440 14Q384 -12 298 -12ZM298 95Q351 95 380 122Q410 149 410 196Q410 245 380 272Q350 298 298 298Q245 298 215 272Q185 245 185 196Q185 149 215 122Q244 95 298 95ZM298 403Q343 403 371 427Q399 451 399 497Q399 543 371 567Q344 592 298 592Q251 592 224 567Q197 543 197 497Q197 451 224 427Q251 403 298 403Z"],9:[595,"M289 -12Q213 -12 162 16Q112 44 87 93Q62 142 62 206H198Q198 171 208 146Q218 121 239 108Q260 96 292 96Q339 96 363 120Q387 145 395 192Q404 240 405 306Q396 296 375 282Q355 268 324 257Q294 247 257 247Q186 247 138 275Q90 303 65 354Q41 405 41 469Q41 541 72 592Q103 643 158 671Q213 698 284 698Q347 698 396 681Q445 663 478 624Q512 585 530 520Q547 456 547 363Q547 258 530 186Q513 114 480 70Q448 27 400 7Q351 -12 289 -12ZM289 349Q326 349 350 365Q375 380 387 407Q398 435 398 470Q398 506 387 533Q375 560 350 575Q326 591 289 591Q253 591 229 575Q205 559 193 532Q181 505 181 470Q181 434 193 407Q205 380 229 365Q253 349 289 349Z"],":":[335,"M95 383V526H240V383ZM95 0V143H240V0Z"],"@":[1001,"M473 -154Q341 -154 245 -110Q148 -67 97 25Q45 118 45 262Q45 382 82 465Q119 548 185 600Q250 652 335 675Q419 699 514 699Q609 699 690 677Q770 656 829 611Q889 565 922 494Q956 422 956 321Q956 253 941 202Q926 152 902 118Q878 83 847 62Q816 41 783 32Q750 22 720 22Q678 22 653 34Q627 47 615 62Q603 76 600 84H595Q579 65 558 51Q538 36 510 29Q482 21 444 21Q423 21 397 27Q371 33 348 47Q325 61 310 88Q295 115 295 157Q295 205 316 237Q337 269 377 288Q416 308 469 316Q523 324 587 324V361Q587 380 581 397Q575 413 560 422Q544 431 513 431Q482 431 464 423Q446 415 440 403Q434 391 434 380V366H320Q319 371 319 376Q319 380 319 386Q319 427 343 458Q367 488 411 504Q455 521 512 521Q578 521 620 503Q662 486 683 452Q704 418 704 370V150Q704 127 716 118Q727 109 746 109Q776 109 803 129Q831 148 849 195Q867 241 867 322Q867 428 822 493Q776 559 697 590Q618 621 513 621Q396 621 311 581Q225 542 179 462Q133 383 133 261Q133 93 216 9Q300 -76 475 -76Q503 -76 539 -71Q576 -67 610 -60Q645 -53 666 -44V-126Q642 -134 606 -141Q571 -147 535 -150Q499 -154 473 -154ZM481 111Q509 111 529 119Q549 128 562 143Q575 157 581 179Q587 200 587 226V242Q539 242 500 237Q461 231 437 215Q414 198 414 167Q414 150 421 138Q428 125 443 118Q458 111 481 111Z"],A:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424Z"],B:[722,"M76 0V686H468Q522 686 566 665Q609 644 634 606Q659 568 659 517Q659 476 644 444Q629 412 603 391Q578 370 546 360V356Q584 348 613 326Q643 304 661 269Q678 235 678 188Q678 126 650 84Q621 42 574 21Q527 0 469 0ZM225 122H440Q477 122 500 143Q524 164 524 208Q524 234 514 253Q504 272 484 282Q464 293 433 293H225ZM225 409H423Q450 409 468 419Q487 430 496 447Q506 465 506 488Q506 527 484 547Q463 567 428 567H225Z"],C:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12Z"],D:[739,"M76 0V686H356Q463 686 538 649Q613 612 654 537Q694 461 694 343Q694 226 654 150Q613 74 538 37Q463 0 356 0ZM225 123H355Q400 123 435 136Q470 149 493 175Q516 200 528 239Q540 277 540 328V358Q540 409 528 448Q516 486 493 512Q470 537 435 551Q400 564 355 564H225Z"],E:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0Z"],F:[622,"M76 0V686H582V564H225V394H544V273H225V0Z"],G:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12Z"],H:[754,"M76 0V686H225V414H529V686H678V0H529V288H225V0Z"],I:[301,"M76 0V686H225V0Z"],J:[603,"M282 -12Q203 -12 148 12Q92 35 62 82Q33 129 33 201V232H179V201Q179 155 205 133Q230 110 281 110Q330 110 355 142Q380 175 380 236V686H530V236Q530 153 501 97Q472 42 416 15Q361 -12 282 -12Z"],K:[725,"M76 0V686H225V374L517 686H701L439 407L706 0H528L336 304L225 204V0Z"],L:[591,"M76 0V686H225V127H571V0Z"],M:[872,"M76 0V686H303L401 335Q407 316 413 290Q419 264 426 239Q432 213 436 193H444Q446 210 451 234Q456 257 462 284Q468 311 475 336L573 686H796V0H649V325Q649 370 650 415Q650 461 652 495Q653 529 653 539H645Q643 528 635 498Q628 469 620 436Q611 403 604 379L497 0H367L259 378Q253 399 246 427Q238 456 232 486Q225 517 219 539H211Q212 512 213 475Q214 437 215 398Q216 358 216 325V0Z"],N:[754,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0Z"],O:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110Z"],P:[681,"M76 0V686H433Q507 686 556 659Q606 631 631 582Q657 532 657 464Q657 396 630 345Q604 295 553 267Q502 239 428 239H225V0ZM225 361H408Q455 361 480 388Q506 415 506 463Q506 496 495 518Q484 540 462 552Q441 564 408 564H225Z"],Q:[793,"M532 -130 420 -10Q413 -11 405 -11Q397 -12 390 -12Q283 -12 205 28Q128 67 86 146Q45 225 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 218 702 138Q656 58 572 20L726 -130ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110Z"],R:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225Z"],S:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12Z"],T:[641,"M245 0V561H25V686H616V561H395V0Z"],U:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12Z"],V:[694,"M260 0 12 686H173L321 248Q325 237 330 222Q335 206 340 191Q345 176 348 164H354Q358 175 362 189Q367 204 371 219Q376 234 380 247L528 686H683L434 0Z"],W:[964,"M189 0 9 686H167L267 277Q270 268 273 251Q276 233 279 214Q282 195 284 180H289Q291 191 293 205Q294 219 297 232Q299 246 302 258Q304 270 305 277L398 686H576L671 277Q674 267 677 250Q680 233 683 214Q686 195 688 180H693Q695 191 698 204Q700 217 703 231Q705 244 708 256Q711 268 713 277L812 686H955L774 0H604L503 422Q500 436 496 454Q493 473 490 491Q487 509 485 523H481Q479 509 477 490Q474 471 471 453Q467 435 464 422L364 0Z"],X:[706,"M9 0 256 361 33 686H215L357 469H362L503 686H674L450 361L697 0H515L350 254H345L181 0Z"],Y:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0Z"],Z:[653,"M28 0V64L384 564H53V686H609V622L253 123H617V0Z"],\u00AA:[398,"M141 330Q118 330 93 338Q68 346 50 367Q32 389 32 429Q32 465 48 490Q63 514 91 527Q119 541 158 546Q197 552 244 552V582Q244 596 239 607Q235 618 224 625Q213 632 192 632Q171 632 159 626Q146 620 141 611Q136 603 136 593V583H48Q47 585 47 590Q47 595 47 598Q47 644 86 671Q126 698 191 698Q237 698 269 685Q300 673 317 648Q333 623 333 588V424Q333 411 341 405Q348 399 355 399H377V342Q371 339 357 335Q344 332 324 332Q299 332 279 343Q260 354 252 376H248Q230 355 205 343Q180 330 141 330ZM171 396Q193 396 210 407Q226 417 235 434Q244 452 244 474V494Q210 495 183 490Q156 485 140 472Q124 460 124 438Q124 425 130 416Q135 406 145 401Q156 396 171 396Z"],"\xB2":[371,"M51 440V465Q51 495 65 518Q79 541 102 559Q125 578 149 596Q181 620 207 643Q233 666 233 694Q233 709 222 721Q212 734 187 734Q170 734 159 728Q148 723 142 712Q136 702 136 686V668H56Q55 672 54 679Q53 685 53 692Q53 729 71 753Q90 777 121 789Q152 801 192 801Q239 801 266 784Q293 767 305 742Q317 717 317 693Q317 667 308 646Q298 625 283 608Q267 592 248 577Q229 563 210 550Q197 541 184 532Q171 523 160 513H319V440Z"],"\xB3":[371,"M185 428Q118 428 82 458Q47 488 47 538V546H129V536Q129 516 142 505Q156 494 182 494Q199 494 211 499Q223 505 229 515Q235 525 235 541Q235 558 228 568Q221 577 209 581Q197 585 183 585H150V651H183Q196 651 206 655Q216 659 222 669Q228 679 228 693Q228 707 222 717Q217 726 207 731Q197 735 183 735Q170 735 159 731Q148 726 142 717Q136 708 136 695V686H55V700Q55 730 72 753Q88 776 117 788Q146 801 184 801Q223 801 252 789Q281 776 297 754Q313 731 313 700Q313 672 298 653Q283 634 259 623V619Q288 609 304 587Q321 565 321 533Q320 502 304 478Q287 454 257 441Q227 428 185 428Z"],"\xB7":[333,"M96 280V420H237V280Z"],"\xB9":[371,"M61 440V512H151V698H64V751Q83 753 107 759Q130 765 154 774Q178 784 196 794H236V512H318V440Z"],\u00BA:[393,"M197 330Q143 330 105 350Q67 370 47 411Q28 452 28 515Q28 578 47 618Q67 659 105 678Q143 698 197 698Q252 698 290 678Q327 659 347 618Q366 578 366 515Q366 452 347 411Q327 370 290 350Q252 330 197 330ZM197 399Q243 399 259 429Q274 460 274 507V520Q274 570 258 599Q241 628 197 628Q153 628 137 599Q120 570 120 521V507Q120 461 136 430Q152 399 197 399Z"],\u00C0:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM437 739H323L204 868L205 872H353Z"],\u00C1:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM297 739 380 872H528L530 868L410 739Z"],\u00C2:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM183 739 295 872H430L542 739H422L334 841L391 840L302 739Z"],\u00C3:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM183 753Q183 786 195 814Q206 842 229 859Q252 876 287 876Q315 876 339 867Q363 858 386 849Q409 840 433 840Q448 840 458 848Q467 856 470 876H541Q541 844 529 816Q518 788 495 770Q472 753 437 753Q410 753 386 762Q361 771 338 781Q316 790 292 790Q277 790 268 781Q258 772 255 753Z"],\u00C4:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM200 755V872H318V755ZM407 755V872H525V755Z"],\u00C5:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM362 729Q316 729 285 757Q255 786 255 830Q255 874 285 903Q316 931 362 931Q409 931 440 903Q470 874 470 830Q470 786 440 757Q409 729 362 729ZM362 788Q382 788 394 800Q407 811 407 830Q407 848 394 860Q382 872 362 872Q343 872 330 860Q318 848 318 829Q318 811 330 799Q343 788 362 788Z"],\u00C6:[1004,"M-4 0 322 686H945V564H549L590 411H898V290H622L666 123H951V0H548L513 136H211L150 0ZM263 255H483L417 511Q416 517 414 523Q413 529 411 535Q410 541 408 546Q407 552 405 558H400Q398 552 395 546Q392 541 390 535Q388 529 385 523Q382 517 380 511Z"],\u00C7:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12ZM381 -188Q354 -188 325 -186Q295 -183 273 -179V-128H368Q388 -128 399 -123Q410 -119 410 -104Q410 -92 402 -86Q394 -80 370 -80H327L342 17H424L417 -33Q441 -34 463 -42Q484 -50 497 -65Q510 -80 510 -105Q510 -130 497 -147Q484 -163 465 -172Q445 -181 423 -185Q400 -188 381 -188Z"],\u00C8:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM427 739H314L194 868L195 872H344Z"],\u00C9:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM287 739 371 872H519L520 868L401 739Z"],\u00CA:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM173 739 285 872H421L532 739H412L325 841L381 840L293 739Z"],\u00CB:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM190 755V872H309V755ZM397 755V872H515V755Z"],\u00CC:[301,"M76 0V686H225V0ZM225 739H111L-8 868L-7 872H142Z"],\u00CD:[301,"M76 0V686H225V0ZM85 739 168 872H317L318 868L199 739Z"],\u00CE:[301,"M76 0V686H225V0ZM-29 739 83 872H219L330 739H210L122 841L179 840L90 739Z"],\u00CF:[301,"M76 0V686H225V0ZM-12 755V872H106V755ZM195 755V872H313V755Z"],\u00D0:[739,"M0 294V402H378V294ZM76 0V686H356Q463 686 538 649Q613 612 654 537Q694 461 694 343Q694 226 654 150Q613 74 538 37Q463 0 356 0ZM225 123H355Q400 123 435 136Q470 149 493 175Q516 200 528 239Q540 277 540 328V358Q540 409 528 448Q516 486 493 512Q470 537 435 551Q400 564 355 564H225Z"],\u00D1:[754,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0ZM198 753Q198 786 209 814Q221 842 244 859Q267 876 302 876Q329 876 353 867Q377 858 401 849Q424 840 448 840Q463 840 472 848Q482 856 484 876H555Q555 844 544 816Q533 788 510 770Q487 753 451 753Q425 753 400 762Q376 771 353 781Q330 790 306 790Q292 790 282 781Q272 772 270 753Z"],\u00D2:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM471 739H357L238 868L239 872H387Z"],\u00D3:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM331 739 414 872H563L564 868L444 739Z"],\u00D4:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM217 739 329 872H465L576 739H456L368 841L425 840L336 739Z"],\u00D5:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM217 753Q217 786 229 814Q240 842 263 859Q287 876 321 876Q349 876 373 867Q397 858 420 849Q443 840 467 840Q482 840 492 848Q501 856 504 876H575Q575 844 563 816Q552 788 529 770Q506 753 471 753Q444 753 420 762Q395 771 372 781Q350 790 326 790Q311 790 302 781Q292 772 289 753Z"],\u00D6:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM234 755V872H352V755ZM441 755V872H559V755Z"],\u00D8:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM49 -46 639 733H743L153 -46Z"],\u00D9:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM449 739H335L215 868L217 872H365Z"],\u00DA:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM308 739 392 872H540L541 868L422 739Z"],\u00DB:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM194 739 307 872H442L554 739H434L346 841L402 840L314 739Z"],\u00DC:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 755V872H330V755ZM418 755V872H537V755Z"],\u00DD:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM286 739 369 872H518L519 868L400 739Z"],\u00DE:[697,"M79 0V686H229V578H421Q494 578 544 550Q593 523 619 473Q645 423 645 356Q645 287 618 237Q592 186 541 158Q490 131 415 131H229V0ZM229 252H396Q443 252 468 280Q494 307 494 356Q494 387 483 410Q472 432 450 444Q429 456 396 456H229Z"],\u0102:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM362 738Q305 738 269 758Q233 779 217 810Q200 841 200 872H285Q287 862 295 850Q303 838 320 830Q337 822 362 822Q388 822 405 830Q422 838 431 850Q440 862 441 872H525Q525 841 508 810Q491 779 456 758Q420 738 362 738Z"],\u0152:[1202,"M388 -12Q279 -12 202 27Q125 66 85 145Q45 224 45 343Q45 464 85 542Q125 621 202 660Q279 698 388 698Q451 698 503 684Q556 670 595 641V686H1143V564H744V411H1097V290H744V123H1149V0H595V45Q556 17 503 2Q451 -12 388 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110Z"],\u02BC:[133,"M0 549V603Q34 603 49 622Q65 640 65 668H5V792H133V694Q133 642 116 610Q99 578 69 563Q39 549 0 549Z"],"\u02C6":[349,"M0 591 112 723H238L349 591H234L147 693L203 692L114 591Z"],"\u2019":[280,"M67 380V436Q91 440 107 455Q124 471 132 496Q141 520 141 548H73V686H212V561Q212 502 192 464Q171 426 138 406Q105 386 67 380Z"],\u0100:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM208 755V841H516V755Z"],\u0104:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM624 -188Q598 -188 573 -180Q548 -171 531 -150Q515 -129 515 -94Q515 -57 531 -32Q548 -7 567 12H651V8Q640 -2 628 -22Q617 -41 617 -62Q617 -83 629 -99Q641 -115 667 -115H711V-174Q692 -181 668 -185Q643 -188 624 -188Z"],\u0106:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12ZM317 739 400 872H549L550 868L431 739Z"],\u0108:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12ZM203 739 315 872H451L562 739H442L354 841L411 840L322 739Z"],\u010A:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12ZM320 755V879H447V755Z"],\u010C:[733,"M383 -12Q276 -12 200 26Q124 63 85 142Q45 221 45 343Q45 523 134 611Q222 698 383 698Q471 698 541 668Q611 638 652 578Q692 518 692 427H542Q542 475 522 508Q503 541 467 559Q432 576 385 576Q321 576 280 551Q238 526 219 478Q199 429 199 359V328Q199 256 219 208Q239 159 279 135Q320 110 384 110Q434 110 471 127Q508 144 528 177Q548 210 548 258H692Q692 167 653 107Q613 47 543 18Q473 -12 383 -12ZM203 872H322L411 771L354 770L442 872H562L451 739H315Z"],\u010E:[739,"M76 0V686H356Q463 686 538 649Q613 612 654 537Q694 461 694 343Q694 226 654 150Q613 74 538 37Q463 0 356 0ZM225 123H355Q400 123 435 136Q470 149 493 175Q516 200 528 239Q540 277 540 328V358Q540 409 528 448Q516 486 493 512Q470 537 435 551Q400 564 355 564H225ZM187 872H307L395 771L339 770L426 872H546L435 739H299Z"],\u0110:[739,"M0 294V402H378V294ZM76 0V686H356Q463 686 538 649Q613 612 654 537Q694 461 694 343Q694 226 654 150Q613 74 538 37Q463 0 356 0ZM225 123H355Q400 123 435 136Q470 149 493 175Q516 200 528 239Q540 277 540 328V358Q540 409 528 448Q516 486 493 512Q470 537 435 551Q400 564 355 564H225Z"],\u0112:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM199 755V841H506V755Z"],\u0114:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM353 738Q296 738 260 758Q224 779 207 810Q191 841 191 872H275Q277 862 286 850Q294 838 311 830Q327 822 353 822Q379 822 396 830Q413 838 422 850Q431 862 432 872H516Q516 841 499 810Q482 779 446 758Q411 738 353 738Z"],\u0116:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM290 755V879H417V755Z"],\u0118:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM544 -188Q518 -188 492 -180Q467 -171 451 -150Q434 -129 434 -94Q434 -57 451 -32Q467 -7 487 12H571V8Q559 -2 548 -22Q536 -41 536 -62Q536 -83 548 -99Q560 -115 587 -115H630V-174Q611 -181 587 -185Q563 -188 544 -188Z"],\u011A:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM173 872H293L381 771L325 770L412 872H532L421 739H285Z"],\u011C:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12ZM220 739 332 872H468L579 739H460L372 841L428 840L340 739Z"],\u011E:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12ZM400 738Q343 738 307 758Q271 779 254 810Q238 841 238 872H322Q324 862 333 850Q341 838 358 830Q374 822 400 822Q426 822 443 830Q460 838 469 850Q478 862 479 872H563Q563 841 546 810Q529 779 493 758Q458 738 400 738Z"],\u0120:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12ZM337 755V879H464V755Z"],\u0122:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12ZM330 -314V-260Q364 -260 379 -242Q395 -223 395 -196H336V-71H463V-169Q463 -222 446 -254Q429 -286 399 -300Q369 -314 330 -314Z"],\u0124:[754,"M76 0V686H225V414H529V686H678V0H529V288H225V0ZM197 739 309 872H445L556 739H436L349 841L405 840L317 739Z"],\u0126:[754,"M76 0V686H225V414H529V686H678V0H529V288H225V0ZM9 514V617H744V514Z"],\u0128:[301,"M76 0V686H225V0ZM-28 753Q-28 786 -17 814Q-6 842 17 859Q41 876 76 876Q103 876 127 867Q151 858 174 849Q197 840 221 840Q236 840 246 848Q255 856 258 876H329Q329 844 318 816Q306 788 283 770Q260 753 225 753Q198 753 174 762Q149 771 127 781Q104 790 80 790Q66 790 56 781Q46 772 43 753Z"],\u012A:[301,"M76 0V686H225V0ZM-4 755V841H304V755Z"],\u012C:[301,"M76 0V686H225V0ZM151 738Q93 738 57 758Q22 779 5 810Q-12 841 -12 872H73Q75 862 83 850Q91 838 108 830Q125 822 151 822Q176 822 194 830Q211 838 220 850Q228 862 230 872H314Q314 841 297 810Q280 779 244 758Q208 738 151 738Z"],\u012E:[301,"M76 0V686H225V0ZM142 -188Q116 -188 90 -180Q65 -171 49 -150Q32 -129 32 -94Q32 -57 49 -32Q65 -7 85 12H169V8Q157 -2 146 -22Q134 -41 134 -62Q134 -83 146 -99Q158 -115 185 -115H228V-174Q209 -181 185 -185Q161 -188 142 -188Z"],\u0130:[301,"M76 0V686H225V0ZM88 755V879H214V755Z"],\u0132:[904,"M76 0V686H225V0ZM583 -12Q504 -12 448 12Q393 35 363 82Q334 129 334 201V232H480V201Q480 155 505 133Q531 110 582 110Q631 110 656 142Q681 175 681 236V686H831V236Q831 153 802 97Q773 42 717 15Q662 -12 583 -12Z"],\u0134:[603,"M282 -12Q203 -12 148 12Q92 35 62 82Q33 129 33 201V232H179V201Q179 155 205 133Q230 110 281 110Q330 110 355 142Q380 175 380 236V686H530V236Q530 153 501 97Q472 42 416 15Q361 -12 282 -12ZM276 739 388 872H524L635 739H515L427 841L484 840L395 739Z"],\u0136:[725,"M76 0V686H225V374L517 686H701L439 407L706 0H528L336 304L225 204V0ZM303 -314V-260Q337 -260 352 -242Q368 -223 368 -196H309V-71H436V-169Q436 -222 419 -254Q402 -286 372 -300Q342 -314 303 -314Z"],\u0138:[570,"M64 0V526H203V307L387 526H550L370 320L559 0H400L279 222L203 148V0Z"],\u0139:[591,"M76 0V686H225V127H571V0ZM85 739 168 872H317L318 868L198 739Z"],\u013B:[591,"M76 0V686H225V127H571V0ZM256 -314V-260Q289 -260 305 -242Q320 -223 320 -196H262V-71H389V-169Q389 -222 372 -254Q354 -286 324 -300Q294 -314 256 -314Z"],\u013D:[591,"M76 0V686H225V127H571V0ZM384 555V723H509L475 555Z"],\u013F:[591,"M76 0V686H225V127H571V0ZM376 319V436H509V319Z"],\u0141:[591,"M76 0V686H225V127H571V0ZM0 182V278L369 518V421Z"],\u0143:[754,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0ZM311 739 395 872H543L544 868L425 739Z"],\u0145:[754,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0ZM307 -314V-260Q340 -260 356 -242Q371 -223 371 -196H313V-71H440V-169Q440 -222 423 -254Q405 -286 375 -300Q345 -314 307 -314Z"],\u0147:[754,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0ZM197 872H317L405 771L349 770L437 872H556L445 739H309Z"],\u014A:[754,"M537 -188Q522 -188 504 -186Q486 -183 469 -180Q452 -176 440 -172V-80H490Q514 -80 525 -68Q537 -56 537 -32V5L259 379Q249 392 238 409Q228 426 223 434L218 433Q218 420 218 407Q218 393 218 379V0H76V686H214L490 316Q495 309 504 297Q512 285 520 274Q528 262 531 255L536 255Q536 271 536 286Q536 301 536 316V686H678V-43Q678 -72 671 -99Q664 -125 647 -145Q630 -165 603 -176Q576 -188 537 -188Z"],\u014C:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM242 755V841H550V755Z"],\u014E:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM396 738Q339 738 303 758Q267 779 251 810Q234 841 234 872H319Q321 862 329 850Q337 838 354 830Q371 822 396 822Q422 822 439 830Q457 838 465 850Q474 862 475 872H560Q560 841 543 810Q525 779 490 758Q454 738 396 738Z"],\u0150:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM435 739 509 872H654L655 868L544 739ZM241 739 315 872H459L461 868L350 739Z"],\u0154:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225ZM297 739 381 872H529L530 868L411 739Z"],\u0156:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225ZM297 -314V-260Q330 -260 346 -242Q361 -223 361 -196H303V-71H430V-169Q430 -222 413 -254Q395 -286 365 -300Q335 -314 297 -314Z"],\u0158:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225ZM183 872H303L391 771L335 770L423 872H543L431 739H295Z"],\u015A:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM276 739 359 872H508L509 868L390 739Z"],\u015C:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM162 739 274 872H410L521 739H401L313 841L370 840L281 739Z"],\u015E:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM339 -188Q312 -188 283 -186Q253 -183 231 -179V-128H326Q345 -128 357 -123Q368 -119 368 -104Q368 -92 360 -86Q351 -80 328 -80H285L300 17H382L375 -33Q399 -34 421 -42Q442 -50 455 -65Q468 -80 468 -105Q468 -130 455 -147Q442 -163 422 -172Q403 -181 380 -185Q358 -188 339 -188Z"],\u0160:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM162 872H281L370 771L313 770L401 872H521L410 739H274Z"],\u0162:[641,"M245 0V561H25V686H616V561H395V0ZM319 -188Q292 -188 263 -186Q233 -183 211 -179V-128H306Q325 -128 337 -123Q348 -119 348 -104Q348 -92 340 -86Q331 -80 308 -80H265L280 17H362L355 -33Q379 -34 401 -42Q422 -50 435 -65Q448 -80 448 -105Q448 -130 435 -147Q422 -163 403 -172Q383 -181 361 -185Q338 -188 319 -188Z"],\u0164:[641,"M245 0V561H25V686H616V561H395V0ZM141 872H261L349 771L293 770L380 872H500L389 739H253Z"],\u0166:[641,"M245 0V561H25V686H616V561H395V0ZM143 274V370H499V274Z"],\u0168:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM195 753Q195 786 206 814Q218 842 241 859Q264 876 299 876Q327 876 351 867Q375 858 398 849Q421 840 445 840Q460 840 469 848Q479 856 482 876H552Q552 844 541 816Q530 788 507 770Q484 753 448 753Q422 753 397 762Q373 771 350 781Q327 790 304 790Q289 790 279 781Q269 772 267 753Z"],\u016A:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM220 755V841H527V755Z"],\u016C:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM374 738Q317 738 281 758Q245 779 229 810Q212 841 212 872H296Q298 862 307 850Q315 838 332 830Q349 822 374 822Q400 822 417 830Q434 838 443 850Q452 862 453 872H537Q537 841 520 810Q503 779 468 758Q432 738 374 738Z"],\u016E:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM374 729Q327 729 297 757Q267 786 267 830Q267 874 297 903Q327 931 374 931Q421 931 451 903Q482 874 482 830Q482 786 451 757Q421 729 374 729ZM374 788Q394 788 406 800Q419 811 419 830Q419 848 406 860Q394 872 374 872Q355 872 342 860Q329 848 329 829Q329 811 342 799Q355 788 374 788Z"],\u0170:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM413 739 487 872H631L633 868L522 739ZM219 739 293 872H437L438 868L328 739Z"],\u0172:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM482 -188Q455 -188 430 -180Q405 -171 389 -150Q372 -129 372 -94Q372 -57 389 -32Q405 -7 425 12H509V8Q497 -2 486 -22Q474 -41 474 -62Q474 -83 486 -99Q498 -115 525 -115H568V-174Q549 -181 525 -185Q501 -188 482 -188Z"],\u0174:[964,"M189 0 9 686H167L267 277Q270 268 273 251Q276 233 279 214Q282 195 284 180H289Q291 191 293 205Q294 219 297 232Q299 246 302 258Q304 270 305 277L398 686H576L671 277Q674 267 677 250Q680 233 683 214Q686 195 688 180H693Q695 191 698 204Q700 217 703 231Q705 244 708 256Q711 268 713 277L812 686H955L774 0H604L503 422Q500 436 496 454Q493 473 490 491Q487 509 485 523H481Q479 509 477 490Q474 471 471 453Q467 435 464 422L364 0ZM304 739 416 872H552L663 739H543L456 841L512 840L424 739Z"],\u0176:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM172 739 284 872H420L531 739H411L323 841L380 840L291 739Z"],\u0178:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM189 755V872H307V755ZM396 755V872H514V755Z"],\u0179:[653,"M28 0V64L384 564H53V686H609V622L253 123H617V0ZM261 739 345 872H493L495 868L375 739Z"],\u017B:[653,"M28 0V64L384 564H53V686H609V622L253 123H617V0ZM264 755V879H391V755Z"],\u017D:[653,"M28 0V64L384 564H53V686H609V622L253 123H617V0ZM147 872H267L355 771L299 770L387 872H507L395 739H260Z"],\u018F:[773,"M385 -12Q304 -12 241 8Q178 29 134 71Q90 113 68 178Q45 242 45 330V379H574Q571 450 549 495Q527 540 484 563Q441 585 375 585Q337 585 305 577Q272 569 248 552Q224 535 211 510Q197 484 197 448H45Q46 512 72 559Q97 606 142 637Q187 668 247 683Q308 698 381 698Q495 698 572 660Q649 621 688 542Q728 463 728 340Q728 221 690 142Q651 64 576 26Q500 -12 385 -12ZM389 107Q446 107 484 125Q523 143 545 181Q567 218 571 275H198Q198 231 212 199Q226 167 251 146Q276 126 311 116Q346 107 389 107Z"],\u019D:[754,"M75 -188Q60 -188 42 -186Q24 -183 8 -180Q-9 -176 -21 -172V-80H28Q52 -80 64 -68Q76 -56 76 -32V686H214L490 316Q495 309 504 297Q512 285 520 274Q528 262 531 255L536 256Q536 271 536 286Q536 301 536 316V686H678V0H541L259 379Q249 392 238 409Q228 426 223 434L218 433Q218 420 218 406Q218 393 218 379V-43Q218 -72 210 -99Q202 -125 185 -145Q168 -165 141 -176Q114 -188 75 -188Z"],\u01A0:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM604 554V623Q659 623 692 642Q724 662 726 697H660V829H814V737Q814 680 789 639Q763 598 717 576Q670 554 604 554Z"],\u01AF:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM594 617V686Q649 686 681 706Q714 725 715 760H649V892H803V800Q803 744 778 702Q753 661 706 639Q659 617 594 617Z"],\u01C4:[1382,"M76 0V686H356Q463 686 538 649Q613 612 654 537Q694 461 694 343Q694 226 654 150Q613 74 538 37Q463 0 356 0ZM225 123H355Q400 123 435 136Q470 149 493 175Q516 200 528 239Q540 277 540 328V358Q540 409 528 448Q516 486 493 512Q470 537 435 551Q400 564 355 564H225ZM757 0V64L1113 564H782V686H1338V622L982 123H1346V0ZM876 872H996L1084 771L1028 770L1116 872H1235L1124 739H988Z"],\u01C7:[1174,"M76 0V686H225V127H571V0ZM853 -12Q774 -12 719 12Q663 35 634 82Q604 129 604 201V232H750V201Q750 155 776 133Q801 110 852 110Q901 110 926 142Q951 175 951 236V686H1101V236Q1101 153 1072 97Q1043 42 987 15Q932 -12 853 -12Z"],\u01CA:[1357,"M76 0V686H213L489 316Q495 309 504 297Q513 284 521 272Q529 260 532 253L537 253Q537 270 537 286Q537 303 537 316V686H678V0H541L259 379Q249 393 238 410Q227 427 222 436L217 436Q217 421 217 407Q217 392 217 379V0ZM1036 -12Q957 -12 902 12Q846 35 816 82Q787 129 787 201V232H933V201Q933 155 959 133Q984 110 1035 110Q1084 110 1109 142Q1134 175 1134 236V686H1284V236Q1284 153 1255 97Q1226 42 1170 15Q1115 -12 1036 -12Z"],\u01CD:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM183 872H302L391 771L334 770L422 872H542L430 739H295Z"],\u01CF:[301,"M76 0V686H225V0ZM-29 872H90L179 771L122 770L210 872H330L219 739H83Z"],\u01D1:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM217 872H336L425 771L368 770L456 872H576L465 739H329Z"],\u01D3:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM194 872H314L402 771L346 770L434 872H554L442 739H307Z"],\u01D5:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 755V872H330V755ZM418 755V872H537V755ZM220 930V1017H527V930Z"],\u01D7:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 755V872H330V755ZM418 755V872H537V755ZM308 915 392 1047H540L541 1044L422 915Z"],\u01D9:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 755V872H330V755ZM418 755V872H537V755ZM194 1047H314L402 947L346 946L434 1047H554L442 915H307Z"],\u01DB:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 755V872H330V755ZM418 755V872H537V755ZM449 915H335L215 1044L217 1047H365Z"],\u01E6:[802,"M388 -12Q226 -12 139 74Q51 161 51 343Q51 464 93 542Q135 621 215 660Q295 698 407 698Q474 698 533 683Q592 668 638 637Q683 606 709 559Q734 513 734 449H583Q583 480 570 504Q556 528 532 544Q508 560 477 568Q446 576 412 576Q360 576 321 563Q282 549 257 522Q231 494 218 453Q205 412 205 358V328Q205 253 227 205Q249 157 293 133Q337 110 402 110Q456 110 497 126Q539 143 563 174Q586 205 586 250V257H381V371H734V0H636L623 74Q593 45 558 26Q524 7 482 -3Q440 -12 388 -12ZM220 872H340L428 771L372 770L460 872H579L468 739H332Z"],\u01EA:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM510 -188Q483 -188 458 -180Q433 -171 417 -150Q400 -129 400 -94Q400 -57 417 -32Q433 -7 453 12H537V8Q525 -2 514 -22Q502 -41 502 -62Q502 -83 514 -99Q526 -115 553 -115H596V-174Q577 -181 553 -185Q528 -188 510 -188Z"],\u01FA:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM362 729Q316 729 285 757Q255 786 255 830Q255 874 285 903Q316 931 362 931Q409 931 440 903Q470 874 470 830Q470 786 440 757Q409 729 362 729ZM362 788Q382 788 394 800Q407 811 407 830Q407 848 394 860Q382 872 362 872Q343 872 330 860Q318 848 318 829Q318 811 330 799Q343 788 362 788ZM297 963 380 1095H528L530 1092L410 963Z"],\u01FC:[1004,"M-4 0 322 686H945V564H549L590 411H898V290H622L666 123H951V0H548L513 136H211L150 0ZM263 255H483L417 511Q416 517 414 523Q413 529 411 535Q410 541 408 546Q407 552 405 558H400Q398 552 395 546Q392 541 390 535Q388 529 385 523Q382 517 380 511ZM425 739 508 872H657L658 868L539 739Z"],\u01FE:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM49 -46 639 733H743L153 -46ZM331 739 414 872H563L564 868L444 739Z"],\u0200:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM421 739 310 868 312 872H456L530 739ZM227 739 116 868 117 872H262L336 739Z"],\u0202:[724,"M6 0 270 686H454L718 0H557L508 135H209L160 0ZM252 255H465L404 424Q400 435 394 451Q389 466 383 485Q377 504 372 523Q366 541 361 556H355Q350 537 342 511Q334 486 326 463Q318 439 313 424ZM200 738Q200 770 217 800Q234 831 270 851Q307 872 363 872Q421 872 457 851Q492 831 509 800Q525 770 525 738H441Q439 749 431 760Q422 771 406 779Q389 787 363 787Q338 787 321 779Q303 771 294 760Q286 749 284 738Z"],\u0204:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM412 739 301 868 302 872H446L521 739ZM218 739 107 868 108 872H252L327 739Z"],\u0206:[683,"M76 0V686H624V564H226V411H578V290H226V123H630V0ZM191 738Q191 770 208 800Q225 831 261 851Q297 872 354 872Q412 872 447 851Q483 831 500 800Q516 770 516 738H432Q430 749 421 760Q413 771 396 779Q380 787 354 787Q328 787 311 779Q294 771 285 760Q276 749 275 738Z"],\u0208:[301,"M76 0V686H225V0ZM209 739 99 868 100 872H244L318 739ZM15 739 -96 868 -94 872H50L124 739Z"],\u020A:[301,"M76 0V686H225V0ZM-12 738Q-12 770 6 800Q23 831 59 851Q95 872 152 872Q210 872 245 851Q281 831 297 800Q314 770 314 738H229Q227 749 219 760Q210 771 194 779Q177 787 152 787Q126 787 109 779Q91 771 83 760Q74 749 73 738Z"],\u020C:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM455 739 345 868 346 872H490L564 739ZM261 739 150 868 152 872H296L370 739Z"],\u020E:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM234 738Q234 770 251 800Q268 831 305 851Q341 872 397 872Q455 872 491 851Q526 831 543 800Q560 770 560 738H475Q473 749 465 760Q457 771 440 779Q423 787 397 787Q372 787 355 779Q337 771 328 760Q320 749 318 738Z"],\u0210:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225ZM422 739 311 868 312 872H457L531 739ZM228 739 117 868 118 872H262L337 739Z"],\u0212:[730,"M76 0V686H452Q528 686 578 659Q629 632 654 584Q679 535 679 472Q679 405 649 354Q619 302 562 275L702 0H537L416 250H225V0ZM225 368H432Q477 368 502 396Q527 423 527 470Q527 500 516 521Q505 543 484 554Q463 565 432 565H225ZM201 738Q201 770 218 800Q235 831 271 851Q307 872 364 872Q422 872 458 851Q493 831 510 800Q526 770 526 738H442Q440 749 432 760Q423 771 407 779Q390 787 364 787Q339 787 321 779Q304 771 295 760Q286 749 285 738Z"],\u0214:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM433 739 322 868 323 872H468L542 739ZM239 739 128 868 129 872H273L348 739Z"],\u0216:[748,"M373 -12Q279 -12 212 18Q144 48 108 108Q72 169 72 259V686H222V263Q222 189 261 149Q300 110 373 110Q446 110 486 149Q525 189 525 263V686H675V259Q675 169 639 108Q603 48 535 18Q468 -12 373 -12ZM212 738Q212 770 229 800Q246 831 282 851Q318 872 375 872Q433 872 469 851Q504 831 521 800Q537 770 537 738H453Q451 749 443 760Q434 771 418 779Q401 787 375 787Q350 787 332 779Q315 771 306 760Q297 749 296 738Z"],\u0218:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM271 -314V-260Q305 -260 320 -242Q336 -223 336 -196H277V-71H404V-169Q404 -222 387 -254Q370 -286 340 -300Q310 -314 271 -314Z"],\u021A:[641,"M245 0V561H25V686H616V561H395V0ZM251 -314V-260Q285 -260 300 -242Q316 -223 316 -196H257V-71H384V-169Q384 -222 367 -254Q350 -286 320 -300Q290 -314 251 -314Z"],\u022A:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM234 755V872H352V755ZM441 755V872H559V755ZM242 930V1017H550V930Z"],\u022C:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM217 753Q217 786 229 814Q240 842 263 859Q287 876 321 876Q349 876 373 867Q397 858 420 849Q443 840 467 840Q482 840 492 848Q501 856 504 876H575Q575 844 563 816Q552 788 529 770Q506 753 471 753Q444 753 420 762Q395 771 372 781Q350 790 326 790Q311 790 302 781Q292 772 289 753ZM242 923V1009H550V923Z"],\u0230:[793,"M396 -12Q287 -12 208 27Q129 66 87 145Q45 224 45 343Q45 464 87 542Q129 621 208 660Q287 698 396 698Q507 698 585 660Q664 621 706 542Q748 464 748 343Q748 224 706 145Q664 66 585 27Q507 -12 396 -12ZM396 110Q445 110 482 124Q519 138 544 166Q569 194 582 234Q595 275 595 327V358Q595 411 582 452Q569 493 544 520Q519 548 482 562Q445 576 396 576Q348 576 311 562Q274 548 249 520Q224 493 212 452Q199 411 199 358V327Q199 275 212 234Q224 194 249 166Q274 138 311 124Q348 110 396 110ZM333 755V879H460V755ZM243 930V1017H550V930Z"],\u0232:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM197 755V841H505V755Z"],"\u0237":[264,"M61 -188Q47 -188 29 -186Q12 -184 -5 -180Q-22 -177 -33 -172V-81H17Q40 -81 52 -68Q64 -56 64 -32V526H203V-43Q203 -83 190 -116Q176 -149 146 -168Q115 -188 61 -188Z"],"\u02B9":[220,"M0 526 74 723H219L220 720L109 526Z"],"\u02BA":[409,"M0 526 74 723H219L220 720L109 526ZM189 526 263 723H407L409 720L298 526Z"],"\u02C7":[349,"M0 723H114L203 623L147 622L234 723H349L238 591H112Z"],"\u02C9":[478,"M0 585V686H478V585Z"],\u1E24:[754,"M76 0V686H225V414H529V686H678V0H529V288H225V0ZM313 -196V-76H440V-196Z"],\u1E62:[679,"M343 -12Q283 -12 229 0Q175 12 134 38Q92 65 68 106Q45 146 45 204Q45 209 45 214Q45 220 46 223H194Q193 220 193 215Q193 210 193 206Q193 174 210 152Q228 130 262 119Q296 108 341 108Q370 108 392 112Q415 115 432 121Q450 128 461 137Q473 146 479 158Q484 170 484 185Q484 212 466 229Q449 246 419 258Q388 270 350 280Q312 290 272 300Q232 311 194 326Q156 342 126 364Q96 386 78 420Q60 454 60 502Q60 553 82 590Q103 627 142 651Q181 675 232 687Q283 698 343 698Q399 698 449 687Q499 675 537 650Q575 625 597 587Q618 549 618 497V485H473V493Q473 520 457 539Q441 558 412 569Q383 580 344 580Q302 580 272 572Q243 564 227 549Q212 533 212 512Q212 488 230 472Q247 457 278 445Q308 434 346 425Q384 416 424 405Q464 394 502 379Q540 364 570 342Q600 319 618 286Q636 253 636 207Q636 128 598 80Q560 32 494 10Q428 -12 343 -12ZM277 -196V-76H404V-196Z"],\u1E6C:[641,"M245 0V561H25V686H616V561H395V0ZM257 -196V-76H384V-196Z"],\u1E80:[964,"M189 0 9 686H167L267 277Q270 268 273 251Q276 233 279 214Q282 195 284 180H289Q291 191 293 205Q294 219 297 232Q299 246 302 258Q304 270 305 277L398 686H576L671 277Q674 267 677 250Q680 233 683 214Q686 195 688 180H693Q695 191 698 204Q700 217 703 231Q705 244 708 256Q711 268 713 277L812 686H955L774 0H604L503 422Q500 436 496 454Q493 473 490 491Q487 509 485 523H481Q479 509 477 490Q474 471 471 453Q467 435 464 422L364 0ZM558 739H445L325 868L327 872H475Z"],\u1E82:[964,"M189 0 9 686H167L267 277Q270 268 273 251Q276 233 279 214Q282 195 284 180H289Q291 191 293 205Q294 219 297 232Q299 246 302 258Q304 270 305 277L398 686H576L671 277Q674 267 677 250Q680 233 683 214Q686 195 688 180H693Q695 191 698 204Q700 217 703 231Q705 244 708 256Q711 268 713 277L812 686H955L774 0H604L503 422Q500 436 496 454Q493 473 490 491Q487 509 485 523H481Q479 509 477 490Q474 471 471 453Q467 435 464 422L364 0ZM418 739 502 872H650L651 868L532 739Z"],\u1E84:[964,"M189 0 9 686H167L267 277Q270 268 273 251Q276 233 279 214Q282 195 284 180H289Q291 191 293 205Q294 219 297 232Q299 246 302 258Q304 270 305 277L398 686H576L671 277Q674 267 677 250Q680 233 683 214Q686 195 688 180H693Q695 191 698 204Q700 217 703 231Q705 244 708 256Q711 268 713 277L812 686H955L774 0H604L503 422Q500 436 496 454Q493 473 490 491Q487 509 485 523H481Q479 509 477 490Q474 471 471 453Q467 435 464 422L364 0ZM321 755V872H440V755ZM528 755V872H647V755Z"],"\u1E9E":[820,"M79 0V400Q79 497 120 564Q161 631 239 665Q317 698 427 698Q492 698 548 685Q603 672 644 647Q685 621 708 585Q731 548 731 502Q731 465 718 435Q706 405 685 384Q665 362 641 352V347Q698 332 731 291Q763 250 763 188Q763 135 737 92Q711 49 662 25Q614 0 545 0H313V122H520Q549 122 569 134Q589 145 600 163Q610 181 610 202Q610 226 598 242Q585 259 562 269Q538 279 504 279H313V398H494Q534 398 556 424Q578 451 578 485Q578 530 542 554Q506 579 431 579Q362 579 317 558Q272 538 250 497Q228 456 228 393V0Z"],\u1EF2:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM426 739H312L193 868L194 872H343Z"],\u1EF4:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM288 -196V-76H415V-196Z"],\u1EF6:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM319 739V795H331Q348 795 355 799Q362 803 362 813Q362 824 353 828Q345 831 329 831H270V876Q282 879 296 880Q311 882 326 883Q341 884 353 884Q370 884 389 881Q409 878 426 872Q443 865 454 853Q466 841 466 822Q466 803 454 790Q443 778 425 772Q407 766 386 764V739Z"],\u1EF8:[699,"M275 0V276L9 686H182L352 410H357L526 686H689L425 276V0ZM173 753Q173 786 184 814Q195 842 218 859Q242 876 277 876Q304 876 328 867Q352 858 375 849Q398 840 422 840Q437 840 447 848Q456 856 459 876H530Q530 844 519 816Q507 788 484 770Q462 753 426 753Q399 753 375 762Q350 771 328 781Q305 790 281 790Q267 790 257 781Q247 772 244 753Z"],\u2113:[487,"M287 -12Q226 -12 186 11Q146 34 127 74Q108 114 107 166L56 129V219L106 259V499Q106 586 129 638Q153 690 192 713Q231 735 276 735Q323 735 354 716Q386 696 402 660Q418 624 418 575Q418 525 394 471Q369 417 325 362Q281 308 224 253L225 198Q225 139 249 113Q272 87 307 87Q335 87 361 99Q387 110 409 129V23Q381 5 351 -4Q321 -12 287 -12ZM224 362Q255 398 279 435Q303 472 316 508Q330 545 330 578Q330 612 319 632Q309 651 285 651Q270 651 256 637Q242 624 233 592Q224 560 224 505Z"]}},ar6:{u:1e3,g:{" ":[200,""],"-":[333,"M40 214V326H293V214Z"],".":[300,"M86 0V128H213V0Z"],0:[575,"M288 -12Q232 -12 188 4Q144 21 113 61Q82 101 66 170Q50 238 50 343Q50 448 66 516Q82 585 113 625Q144 665 188 682Q232 698 288 698Q344 698 388 682Q431 665 462 625Q493 585 509 516Q525 448 525 343Q525 238 509 170Q493 101 462 61Q431 21 388 4Q344 -12 288 -12ZM288 88Q335 88 358 114Q382 139 390 190Q399 240 399 315V367Q399 444 390 496Q382 547 358 572Q335 598 288 598Q242 598 218 572Q193 547 184 496Q176 446 176 370V318Q176 242 184 190Q193 139 218 114Q242 88 288 88Z"],1:[576,"M98 0V100H263V532H97V607Q127 610 168 622Q208 633 250 650Q292 667 326 686H386V100H538V0Z"],2:[576,"M51 0V33Q51 78 67 115Q83 152 110 182Q137 213 170 240Q204 268 238 293Q280 324 317 356Q354 387 377 424Q400 460 400 505Q400 526 390 547Q380 568 358 582Q335 596 297 596Q259 596 234 584Q209 571 196 548Q184 525 184 491V450H62Q61 455 60 465Q59 475 59 490Q59 564 92 610Q126 655 182 676Q237 698 302 698Q370 698 414 678Q457 658 482 627Q506 596 516 561Q525 526 525 497Q525 449 508 410Q492 370 463 336Q434 301 394 270Q355 238 310 206Q287 190 265 174Q243 158 226 142Q210 126 201 110H529V0Z"],3:[576,"M290 -12Q211 -12 156 14Q101 39 72 86Q44 132 44 194V209H168V191Q168 141 199 114Q230 88 286 88Q339 88 371 113Q403 138 403 193Q403 236 386 258Q368 281 340 290Q311 299 278 299H221V399H281Q311 399 336 410Q360 421 374 444Q389 467 389 502Q389 536 376 557Q363 578 340 588Q317 598 288 598Q257 598 233 588Q209 577 196 556Q183 534 183 501V485H59V510Q59 567 88 610Q117 652 168 675Q220 698 286 698Q354 698 406 676Q457 655 486 613Q515 571 515 510Q515 470 500 440Q486 411 461 391Q436 371 405 356V352Q458 336 494 294Q529 252 529 184Q529 123 498 79Q468 35 414 12Q360 -12 290 -12Z"],4:[577,"M333 0V153H31V253Q71 319 105 389Q139 459 167 536Q195 613 215 698H343Q330 645 310 589Q290 533 266 480Q242 427 218 382Q194 336 174 302Q153 269 141 253H333V426Q342 445 351 466Q360 488 368 510Q377 533 384 554Q391 576 397 596H455V253H540V153H455V0Z"],5:[575,"M287 -12Q215 -12 160 15Q106 42 76 92Q46 143 46 213H172Q172 175 186 146Q200 118 226 103Q252 88 287 88Q321 88 346 103Q371 118 386 148Q400 179 400 224Q400 266 386 294Q372 321 347 334Q322 348 290 348Q266 348 246 340Q226 332 211 320Q196 307 185 291L69 306L97 686H491V575H203L192 406Q206 416 224 425Q242 434 266 440Q291 446 323 446Q380 446 426 422Q472 398 499 349Q526 300 526 224Q526 149 497 96Q468 43 414 16Q361 -12 287 -12Z"],6:[576,"M303 -12Q244 -12 198 5Q151 22 118 60Q85 99 68 164Q51 228 51 323Q51 430 68 502Q84 574 116 617Q147 660 193 679Q239 698 298 698Q373 698 420 670Q467 641 489 593Q511 545 511 484H387Q387 520 378 546Q368 571 347 584Q326 598 293 598Q244 598 219 572Q194 545 186 496Q177 447 176 379Q182 387 202 402Q221 416 253 428Q285 440 326 440Q398 440 444 410Q490 381 512 330Q534 279 534 214Q534 145 504 94Q474 43 422 16Q370 -12 303 -12ZM297 88Q335 88 360 105Q384 122 396 151Q408 180 408 215Q408 252 396 280Q384 309 360 326Q335 342 297 342Q259 342 234 326Q209 309 197 280Q185 252 185 214Q185 179 197 150Q209 121 234 104Q259 88 297 88Z"],7:[576,"M147 0Q147 84 168 164Q188 245 223 319Q258 393 301 458Q344 523 389 575H46V686H536V606Q502 565 466 516Q430 467 396 412Q363 357 336 298Q310 239 294 176Q279 114 279 51V0Z"],8:[576,"M288 -12Q202 -12 148 15Q94 42 69 88Q44 133 44 188Q44 244 70 286Q97 329 155 352Q108 377 85 418Q62 458 62 507Q62 560 87 603Q112 646 162 672Q213 698 288 698Q363 698 413 672Q463 646 488 603Q514 560 514 507Q514 458 490 418Q467 377 420 352Q479 329 505 286Q531 244 531 188Q531 133 506 88Q481 42 428 15Q374 -12 288 -12ZM288 87Q345 87 375 116Q405 144 405 194Q405 245 375 273Q345 301 288 301Q231 301 200 273Q170 245 170 194Q170 144 200 116Q231 87 288 87ZM288 400Q336 400 364 426Q391 451 391 499Q391 546 364 572Q336 599 288 599Q239 599 212 572Q185 546 185 499Q185 451 212 426Q239 400 288 400Z"],9:[575,"M278 -12Q203 -12 156 16Q109 45 87 94Q65 142 65 202H189Q189 166 198 140Q208 115 229 102Q250 88 283 88Q332 88 356 114Q381 141 390 190Q398 240 399 307Q394 300 374 285Q355 270 324 258Q292 246 251 246Q179 246 133 276Q87 305 64 356Q42 408 42 472Q42 542 72 592Q102 643 154 670Q206 698 272 698Q331 698 378 681Q425 664 458 626Q491 587 508 522Q525 458 525 363Q525 257 508 184Q492 112 460 69Q429 26 383 7Q337 -12 278 -12ZM279 344Q317 344 342 360Q367 377 379 406Q391 435 391 472Q391 508 379 536Q367 565 342 582Q317 598 279 598Q241 598 216 581Q192 564 180 536Q168 507 168 471Q168 434 180 406Q192 377 216 360Q241 344 279 344Z"],A:[709,"M5 0 272 686H436L704 0H563L508 146H194L139 0ZM235 256H466L397 442Q393 452 388 468Q382 483 376 502Q370 520 364 539Q358 558 353 573H348Q342 553 334 527Q325 501 317 478Q309 455 304 442Z"],B:[706,"M76 0V686H450Q505 686 548 665Q592 644 617 606Q642 568 642 517Q642 478 627 446Q612 414 586 392Q561 371 529 360V356Q567 348 597 326Q627 303 644 268Q661 234 661 189Q661 125 632 83Q604 41 556 20Q509 0 450 0ZM206 111H433Q474 111 500 134Q527 156 527 204Q527 232 516 253Q505 274 482 286Q460 297 425 297H206ZM206 406H416Q446 406 466 417Q487 428 498 447Q508 466 508 489Q508 533 484 554Q461 575 423 575H206Z"],C:[721,"M378 -12Q273 -12 198 25Q124 62 84 140Q45 219 45 343Q45 524 133 611Q221 698 378 698Q463 698 532 669Q600 640 640 582Q681 523 681 433H548Q548 483 526 518Q505 552 467 570Q429 588 380 588Q312 588 267 562Q222 535 200 483Q179 431 179 354V332Q179 254 200 202Q222 150 266 124Q311 98 380 98Q432 98 471 116Q510 133 532 168Q553 202 553 252H681Q681 162 641 104Q601 45 532 16Q464 -12 378 -12Z"],D:[728,"M76 0V686H351Q455 686 529 649Q603 612 643 536Q683 461 683 343Q683 226 643 150Q603 74 529 37Q455 0 351 0ZM206 111H351Q399 111 436 125Q473 139 498 166Q523 194 536 236Q549 277 549 332V353Q549 409 536 450Q523 492 498 520Q473 547 436 561Q399 575 351 575H206Z"],E:[672,"M76 0V686H611V575H206V406H567V295H206V111H617V0Z"],F:[609,"M76 0V686H569V575H206V391H533V280H206V0Z"],G:[794,"M388 -12Q229 -12 141 74Q53 159 53 343Q53 464 94 542Q136 621 214 660Q293 698 403 698Q469 698 527 683Q585 668 630 638Q674 607 699 561Q724 515 724 452H590Q590 485 576 510Q561 536 536 554Q510 571 477 580Q444 588 407 588Q352 588 310 574Q269 559 242 530Q214 500 200 456Q187 412 187 353V332Q187 251 210 199Q233 147 280 122Q326 98 395 98Q454 98 498 116Q543 134 568 168Q594 203 594 253V260H375V368H724V0H631L620 76Q590 46 556 26Q522 7 481 -2Q440 -12 388 -12Z"],H:[732,"M76 0V686H206V407H526V686H656V0H526V295H206V0Z"],I:[282,"M76 0V686H206V0Z"],J:[585,"M275 -12Q199 -12 146 11Q92 34 64 78Q36 123 36 190V228H165V190Q165 145 192 122Q220 98 275 98Q328 98 355 134Q382 170 382 235V686H513V235Q513 153 485 98Q457 43 404 16Q351 -12 275 -12Z"],K:[695,"M76 0V686H206V368L510 686H669L403 408L674 0H520L315 317L206 221V0Z"],L:[570,"M76 0V686H206V113H550V0Z"],M:[844,"M76 0V686H281L389 304Q395 284 401 259Q407 234 412 211Q418 188 421 171H429Q431 186 435 208Q439 230 444 256Q450 281 457 305L565 686H768V0H638V347Q638 393 639 439Q640 485 642 518Q643 551 643 557H635Q633 548 625 518Q617 488 608 453Q599 418 592 393L479 0H359L246 392Q240 413 232 442Q225 472 218 503Q210 534 204 557H196Q197 530 198 492Q199 455 200 416Q201 378 201 347V0Z"],N:[732,"M76 0V686H200L493 281Q498 275 505 264Q512 254 518 244Q524 234 526 228H531Q531 242 531 255Q531 268 531 281V686H656V0H533L239 408Q231 420 220 438Q210 455 206 462H201Q201 449 201 436Q201 422 201 408V0Z"],O:[782,"M391 -12Q284 -12 206 26Q128 65 86 144Q45 223 45 343Q45 464 86 542Q128 621 206 660Q284 698 391 698Q499 698 576 660Q654 621 696 542Q737 464 737 343Q737 223 696 144Q654 65 576 26Q499 -12 391 -12ZM391 98Q443 98 482 113Q522 128 549 158Q576 187 590 230Q604 274 604 331V353Q604 411 590 455Q576 499 549 528Q522 558 482 573Q443 588 391 588Q339 588 300 573Q260 558 233 528Q206 499 192 455Q179 411 179 353V331Q179 274 192 230Q206 187 233 158Q260 128 300 113Q339 98 391 98Z"],P:[670,"M76 0V686H420Q496 686 546 659Q595 632 620 583Q645 534 645 466Q645 399 619 349Q593 299 542 272Q490 244 413 244H206V0ZM206 355H409Q459 355 486 384Q514 414 514 466Q514 501 502 525Q490 549 467 562Q444 575 409 575H206Z"],Q:[782,"M538 -130 424 -11Q416 -12 408 -12Q399 -12 391 -12Q284 -12 206 26Q128 65 86 144Q45 223 45 343Q45 464 86 542Q128 621 206 660Q284 698 391 698Q499 698 576 660Q654 621 696 542Q737 464 737 343Q737 216 690 136Q644 55 559 18L712 -130ZM391 98Q443 98 482 113Q522 128 549 158Q576 187 590 230Q604 274 604 331V353Q604 411 590 455Q576 499 549 528Q522 558 482 573Q443 588 391 588Q339 588 300 573Q260 558 233 528Q206 499 192 455Q179 411 179 353V331Q179 274 192 230Q206 187 233 158Q260 128 300 113Q339 98 391 98Z"],R:[717,"M76 0V686H437Q513 686 563 660Q613 634 638 586Q663 538 663 473Q663 406 633 354Q603 303 545 277L687 0H545L419 255H206V0ZM206 364H427Q477 364 504 393Q531 422 531 473Q531 506 519 528Q507 551 484 563Q461 575 427 575H206Z"],S:[667,"M332 -12Q275 -12 223 0Q171 13 131 40Q91 66 68 106Q45 145 45 199Q45 205 46 211Q46 217 46 220H177Q177 218 176 212Q176 207 176 203Q176 170 195 146Q214 123 250 110Q286 98 335 98Q368 98 394 102Q419 106 438 114Q456 121 468 132Q480 142 486 155Q491 168 491 183Q491 212 473 231Q455 250 424 263Q394 276 356 286Q317 297 276 308Q236 319 198 334Q159 350 128 372Q98 394 80 428Q62 461 62 508Q62 556 82 592Q103 628 140 652Q178 675 228 686Q278 698 337 698Q392 698 440 686Q489 675 526 650Q563 626 584 588Q605 551 605 499V487H476V497Q476 526 458 546Q441 566 410 577Q378 588 336 588Q291 588 259 580Q227 571 210 554Q193 538 193 514Q193 489 211 472Q229 455 260 443Q290 431 328 421Q367 411 408 400Q448 388 486 373Q525 358 556 336Q586 313 604 280Q622 247 622 201Q622 124 584 77Q547 30 482 9Q416 -12 332 -12Z"],T:[619,"M244 0V574H25V686H594V574H374V0Z"],U:[724,"M361 -12Q271 -12 206 17Q141 46 106 106Q72 165 72 254V686H202V258Q202 179 244 138Q285 98 361 98Q437 98 480 138Q522 179 522 258V686H652V254Q652 165 617 106Q582 46 517 17Q452 -12 361 -12Z"],V:[671,"M260 0 10 686H151L314 214Q318 204 322 191Q326 178 330 166Q334 155 337 146H342Q345 154 348 165Q352 176 356 188Q360 201 364 213L526 686H661L411 0Z"],W:[954,"M196 0 10 686H148L259 245Q262 235 265 218Q268 200 271 181Q274 162 276 147H281Q283 159 284 173Q286 187 288 201Q291 215 293 226Q295 238 296 245L399 686H566L669 245Q672 235 675 218Q678 200 681 181Q684 162 686 147H691Q693 158 696 172Q698 185 700 198Q703 212 706 224Q709 236 711 245L822 686H944L757 0H608L497 450Q494 464 490 482Q487 501 484 520Q482 538 480 552H476Q475 537 472 518Q470 498 467 480Q464 462 461 450L351 0Z"],X:[686,"M11 0 258 360 34 686H193L345 457H350L502 686H651L427 361L675 0H517L341 265H335L161 0Z"],Y:[677,"M274 0V279L10 686H160L341 396H346L525 686H667L404 279V0Z"],Z:[634,"M29 0V62L395 575H55V686H588V623L222 111H597V0Z"],"\xB7":[333,"M103 293V421H230V293Z"]}},cz:{u:1e3,g:{" ":[250,""],"&":[753,"M353 714Q391 714 427 706Q463 698 494 682Q524 667 541 643L511 510H502Q502 556 487 593Q473 631 444 654Q415 676 370 676Q318 676 284 641Q250 605 250 551Q250 491 293 438Q336 385 416 314Q438 296 464 272Q491 248 520 223Q549 198 575 176Q622 136 662 101Q703 66 739 42Q776 18 810 10L811 0Q778 -2 733 -3Q687 -4 636 9Q586 21 538 56Q508 79 477 104Q447 129 418 153Q390 177 366 197Q342 218 324 234Q266 285 221 332Q176 379 150 429Q124 479 124 538Q124 581 142 614Q160 647 192 669Q224 691 265 703Q306 714 353 714ZM669 340Q674 286 666 235Q658 184 637 140Q616 95 579 62Q542 28 488 9Q434 -10 362 -10Q312 -10 264 -2Q215 6 173 23Q130 40 97 67Q65 94 46 131Q28 169 28 219Q28 256 40 284Q51 313 71 335Q90 357 114 371Q137 386 161 396Q186 406 207 411L224 390Q212 380 200 365Q188 351 178 331Q168 312 162 287Q156 263 158 232Q159 183 178 145Q196 107 227 81Q258 55 299 42Q340 28 387 28Q440 28 479 50Q519 72 545 107Q571 142 583 184Q596 227 594 269Q592 310 575 345Q564 368 549 379Q533 391 512 391H497V401H719V391H705Q682 391 675 377Q667 363 669 340Z"],A:[715,"M356 718 672 6H524L309 558ZM141 73Q133 53 138 39Q143 25 155 18Q167 10 179 10H188V0H-22V10Q-22 10 -18 10Q-13 10 -13 10Q10 10 34 24Q59 39 75 73ZM356 718 361 613 112 3H44L302 596Q304 600 310 615Q317 631 325 651Q334 671 340 689Q346 708 347 718ZM473 250V212H172V250ZM498 73H642Q658 39 682 24Q707 10 730 10Q730 10 734 10Q738 10 738 10V0H451V10H460Q479 10 494 26Q509 43 498 73Z"],B:[645,"M157 700H307Q379 700 434 681Q488 663 518 625Q549 588 549 530Q549 486 532 454Q514 422 488 404Q461 386 430 381Q482 375 521 350Q561 325 583 285Q606 245 606 193Q606 132 573 88Q541 45 481 22Q421 0 340 0H238Q238 0 238 11Q239 21 239 32Q239 42 239 42H310Q357 42 392 60Q427 77 447 113Q466 149 466 203Q466 251 450 283Q434 316 407 335Q381 354 348 362Q315 370 281 370V379Q304 379 328 386Q352 392 372 408Q392 423 405 451Q417 478 417 520Q417 568 401 600Q385 631 355 646Q325 661 283 661H167Q167 662 164 671Q162 680 159 690Q157 700 157 700ZM247 700V0H125V700ZM128 73V0H48L48 10Q50 10 55 10Q60 10 61 10Q87 10 106 28Q124 47 125 73ZM128 627H125Q124 653 106 672Q87 690 61 690Q60 690 55 690Q50 690 48 690L48 700H128Z"],C:[773,"M718 292 720 125Q697 86 659 55Q621 23 567 5Q512 -14 439 -14Q323 -13 235 31Q147 75 98 156Q50 238 50 351Q50 462 98 544Q146 625 234 670Q322 714 443 714Q521 714 583 697Q645 679 688 655L696 494H687Q662 589 598 632Q535 676 450 676Q368 676 308 636Q249 597 216 524Q184 452 184 353Q184 254 215 180Q247 107 304 67Q362 26 439 24Q514 24 570 50Q625 75 661 134Q696 193 710 292Z"],D:[821,"M403 700Q517 700 601 657Q686 615 732 536Q778 457 778 350Q778 243 732 164Q686 86 601 43Q517 0 403 0H173L172 38Q191 38 219 38Q248 38 278 38Q309 38 336 38Q362 38 379 38Q395 38 395 38Q472 38 527 76Q583 115 614 185Q645 255 645 350Q645 445 614 515Q583 585 527 624Q471 662 395 662Q395 662 378 662Q360 662 333 662Q305 662 273 662Q241 662 212 662Q182 662 162 662V700ZM247 700V0H125V700ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q125 653 106 672Q87 690 61 690Q61 690 55 690Q49 690 49 690L48 700H128Z"],E:[613,"M247 700V0H125V700ZM512 39 529 0H244V39ZM474 364V326H244V364ZM521 700V661H244V700ZM582 190 532 0H345L381 39Q432 39 469 58Q506 76 531 110Q556 145 572 190ZM474 328V242H464V253Q464 284 443 305Q422 326 391 326V328ZM474 448V362H391V364Q422 365 443 386Q464 407 464 438V448ZM521 664V560H511V574Q511 612 487 637Q463 661 423 662V664ZM521 718V689L399 700Q421 700 445 703Q470 706 491 710Q512 714 521 718ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 106 672Q87 690 61 690Q61 690 55 690Q48 690 48 690L48 700H128Z"],F:[577,"M247 700V0H125V700ZM474 364V326H244V364ZM521 700V661H244V700ZM474 328V242H464V253Q464 284 443 305Q422 326 391 326V328ZM474 448V362H391V364Q422 365 443 386Q464 407 464 438V448ZM521 664V567H511V580Q511 616 488 638Q466 661 429 661V664ZM521 718V689L399 700Q421 700 445 703Q470 706 491 710Q512 714 521 718ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 106 672Q87 690 61 690Q61 690 55 690Q48 690 48 690L48 700H128ZM244 73H247Q248 47 266 28Q285 10 311 10Q311 10 317 10Q323 10 324 10V0H244Z"],G:[824,"M739 280V115Q716 85 671 55Q627 25 564 6Q501 -14 421 -14Q311 -13 227 31Q143 76 97 158Q50 239 50 351Q50 461 96 543Q142 625 227 669Q312 714 425 714Q480 714 530 706Q579 698 621 685Q662 671 691 655L699 494H690Q672 559 637 598Q601 638 552 657Q503 676 446 676Q363 676 305 636Q246 595 215 522Q184 448 184 347Q184 249 213 177Q243 104 298 64Q354 25 430 24Q470 24 506 35Q542 46 572 68Q601 89 618 119L619 280Q619 325 568 325H552V335H804V325H789Q737 325 739 280Z"],H:[845,"M721 700V0H599V700ZM247 700V0H125V700ZM608 367V329H237V367ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 105 672Q87 690 61 690Q61 690 54 690Q48 690 48 690V700H128ZM244 73H247Q248 47 266 28Q285 10 311 10Q311 10 317 10Q323 10 324 10V0H244ZM244 627V700H324V690Q323 690 317 690Q311 690 311 690Q285 690 266 672Q248 653 247 627ZM602 73V0H522V10Q523 10 529 10Q535 10 535 10Q561 10 580 28Q599 47 599 73ZM602 627H599Q599 653 580 672Q561 690 535 690Q535 690 529 690Q523 690 522 690V700H602ZM718 73H721Q722 47 740 28Q759 10 785 10Q785 10 791 10Q798 10 798 10V0H718ZM718 627V700H798V690Q798 690 791 690Q785 690 785 690Q759 690 740 672Q722 653 721 627Z"],I:[370,"M247 700V0H125V700ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 105 672Q87 690 61 690Q61 690 54 690Q48 690 48 690V700H128ZM244 73H247Q248 47 266 28Q285 10 311 10Q311 10 317 10Q323 10 324 10V0H244ZM244 627V700H324V690Q323 690 317 690Q311 690 311 690Q285 690 266 672Q248 653 247 627Z"],J:[364,"M249 700V20Q249 -31 229 -72Q210 -114 177 -144Q143 -173 100 -188Q57 -203 10 -200V-191Q49 -175 75 -142Q101 -108 114 -65Q127 -22 127 23V700ZM130 627H127Q126 653 107 672Q89 690 63 690Q63 690 56 690Q50 690 50 690V700H130ZM246 627V700H326V690Q326 690 319 690Q313 690 313 690Q287 690 268 672Q250 653 249 627Z"],K:[724,"M372 415 641 65Q663 38 687 25Q710 11 741 10V0H672Q661 0 638 1Q615 3 586 9Q558 16 529 31Q500 46 478 74Q475 79 459 99Q444 120 421 149Q398 179 374 211Q349 244 328 272Q306 300 292 318Q279 336 279 336ZM635 693 335 340 279 336 554 693ZM705 700V691H701Q668 691 639 678Q611 665 591 642L516 644Q528 661 520 676Q512 691 492 691H482V700H701ZM247 700V0H125V700ZM128 73V0H48V10Q49 10 55 10Q60 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 105 672Q87 690 61 690Q60 690 55 690Q49 690 48 690V700H128ZM244 73H247Q248 47 266 28Q285 10 311 10Q311 10 317 10Q323 10 324 10V0H244ZM244 627V700H324V690Q323 690 317 690Q311 690 311 690Q285 690 266 672Q248 653 247 627Z"],L:[598,"M247 700V0H125V700ZM512 39 529 0H244V39ZM582 190 532 0H345L381 39Q432 39 469 58Q506 76 531 110Q556 145 572 190ZM128 73V0H48V10Q48 10 54 10Q61 10 61 10Q87 10 105 28Q124 47 125 73ZM128 627H125Q124 653 105 672Q87 690 61 690Q61 690 54 690Q48 690 48 690V700H128ZM244 627V700H324V690Q323 690 317 690Q311 690 311 690Q285 690 266 672Q248 653 247 627Z"],M:[946,"M767 714 775 619 493 90Q493 90 484 72Q475 55 466 30Q457 5 456 -18H446L415 61ZM110 73V0H-1V10Q0 10 7 10Q15 10 15 10Q42 10 63 26Q84 43 88 73ZM149 57Q149 56 149 55Q149 54 149 52Q149 36 160 22Q172 9 188 9H203V0H142V57ZM168 714H178L208 627L143 0H79ZM178 714 492 148 446 -18 154 519ZM776 714 868 0H735L683 508L767 714ZM837 73H859Q864 43 884 26Q905 10 932 10Q932 10 939 10Q947 10 948 10V0H837ZM729 57H736V0H675V9H690Q707 9 718 22Q729 36 729 52Q729 54 729 55Q729 56 729 57Z"],N:[857,"M114 715 733 103 744 -14 125 597ZM118 71V0H35V10Q35 10 44 10Q53 10 54 10Q79 10 97 28Q115 46 115 71ZM226 71Q226 46 244 28Q262 10 287 10Q288 10 297 10Q306 10 306 10V0H223V71ZM114 715 225 594 226 0H115V590Q115 644 110 680Q104 715 104 715ZM742 700V114Q742 78 745 49Q748 20 750 3Q753 -14 753 -14H744L633 111V700ZM822 700V690Q822 690 813 690Q804 690 804 690Q779 690 761 672Q743 655 742 629H739V700ZM552 700H635V629H633Q632 655 614 672Q597 690 571 690Q571 690 562 690Q553 690 552 690Z"],O:[865,"M438 714Q553 714 639 669Q726 625 773 543Q820 461 820 350Q820 239 773 157Q726 75 639 31Q553 -14 438 -14Q322 -14 236 31Q150 75 103 157Q56 239 56 350Q56 461 103 543Q150 625 236 669Q322 714 438 714ZM438 24Q513 24 569 64Q624 104 654 177Q685 250 685 350Q685 450 654 523Q624 596 569 636Q513 676 438 676Q363 676 307 636Q252 596 222 523Q191 450 191 350Q191 250 222 177Q252 104 307 64Q363 24 438 24Z"],P:[630,"M236 700H359Q438 700 489 676Q541 651 567 608Q593 565 594 508Q595 458 576 418Q558 378 526 351Q493 324 453 312Q412 299 368 304Q324 310 283 335V345Q283 345 297 344Q310 343 332 347Q354 350 378 360Q403 371 424 394Q445 418 456 457Q460 470 461 486Q463 502 462 517Q461 583 427 622Q393 662 331 662H246Q246 662 243 671Q241 681 238 690Q236 700 236 700ZM249 700V0H127V700ZM130 73V0H50V10Q51 10 57 10Q62 10 63 10Q89 10 107 28Q126 47 127 73ZM130 627H127Q127 653 108 672Q89 690 63 690Q62 690 57 690Q52 690 51 690L50 700H130ZM246 73H249Q250 47 268 28Q287 10 313 10Q313 10 319 10Q325 10 326 10V0H246Z"],Q:[867,"M426 -14 410 21Q455 18 496 12Q537 5 578 -5Q619 -16 663 -31Q708 -46 758 -66Q809 -85 870 -110Q934 -135 999 -147Q1065 -159 1127 -155Q1189 -152 1244 -132Q1299 -113 1342 -76L1347 -80Q1343 -118 1316 -154Q1289 -191 1242 -219Q1196 -247 1132 -259Q1069 -271 992 -259Q915 -248 826 -206Q774 -180 724 -150Q673 -119 623 -90Q573 -62 524 -41Q475 -20 426 -14ZM434 714Q549 714 635 669Q720 625 768 543Q815 461 815 350Q815 239 768 157Q720 75 634 31Q548 -14 434 -14Q318 -14 232 31Q147 75 99 157Q52 239 52 350Q52 461 99 543Q147 625 232 669Q318 714 434 714ZM434 24Q509 24 565 64Q620 104 651 177Q681 250 681 350Q681 450 651 523Q620 596 565 636Q509 676 434 676Q358 676 303 636Q247 596 216 523Q186 450 186 350Q186 250 217 177Q247 104 303 64Q359 24 434 24Z"],R:[724,"M236 700H369Q414 700 455 689Q495 678 526 655Q557 632 574 597Q592 561 592 512Q592 468 573 425Q554 382 517 354Q480 325 426 321Q453 312 478 287Q502 263 518 239Q519 238 531 220Q542 203 559 178Q576 153 595 128Q613 103 627 86Q649 60 667 44Q686 27 707 19Q728 10 755 10V0H672Q620 0 580 11Q539 22 509 44Q479 66 457 99Q451 108 440 127Q429 145 416 168Q403 191 391 212Q378 234 370 251Q361 268 358 275Q342 304 323 322Q304 340 282 342V352Q284 352 295 352Q306 351 320 352Q347 353 374 362Q402 371 424 395Q446 420 456 464Q458 473 460 487Q462 501 461 516Q458 586 425 622Q392 658 341 660Q322 661 301 661Q280 660 265 660Q249 660 246 660Q246 661 243 671Q241 681 238 690Q236 700 236 700ZM249 700V0H127V700ZM130 73V0H50V10Q51 10 57 10Q62 10 63 10Q89 10 107 28Q126 47 127 73ZM130 627H127Q126 653 107 672Q89 690 63 690Q62 690 57 690Q51 690 50 690V700H130ZM246 73H249Q249 47 268 28Q287 10 313 10Q314 10 319 10Q325 10 325 10V0H246Z"],S:[544,"M268 714Q287 714 313 712Q339 710 365 706Q392 703 413 700Q434 696 442 692L434 565H424Q424 616 388 646Q351 676 293 676Q235 676 201 646Q166 616 165 573Q163 548 180 524Q196 501 224 481L417 338Q458 311 477 272Q496 234 494 186Q491 94 427 40Q364 -14 255 -14Q218 -14 179 -7Q141 -1 109 13Q77 26 58 45Q52 65 53 94Q54 122 61 153Q68 183 78 204H87Q83 153 104 111Q125 70 166 46Q206 23 261 24Q323 26 360 59Q398 92 398 144Q398 174 382 198Q366 223 332 243L151 380Q105 410 86 452Q66 495 69 541Q72 589 96 629Q120 668 164 691Q207 714 268 714ZM443 704 442 683H338V704Z"],T:[650,"M387 697V0H265V697ZM635 701V663H16V701ZM635 666V561L625 562V575Q625 614 601 638Q577 662 538 663V666ZM635 719V690L513 701Q535 701 560 704Q584 707 605 711Q626 715 635 719ZM268 73V0H188V10Q188 10 194 10Q201 10 201 10Q227 10 245 28Q264 47 265 73ZM384 73H387Q388 47 406 28Q425 10 451 10Q451 10 457 10Q464 10 464 10V0H384ZM113 666V663Q74 662 50 638Q26 614 26 575V562L16 561V666ZM16 719Q26 715 46 711Q67 707 92 704Q117 701 138 701L16 690Z"],U:[809,"M233 700V260Q233 189 257 136Q282 83 327 54Q372 25 432 25Q496 25 542 52Q588 80 614 130Q639 179 639 247V700H702V251Q702 171 668 111Q634 52 571 19Q507 -14 420 -14Q322 -14 252 18Q183 51 147 110Q111 170 111 250V700ZM114 700V640H111Q111 662 95 676Q80 690 58 690Q58 690 50 690Q42 690 42 690V700ZM302 700V690Q302 690 294 690Q286 690 286 690Q264 690 248 676Q233 662 233 640H231V700ZM642 700V640H639Q639 662 624 676Q608 690 586 690Q586 690 578 690Q570 690 570 690V700ZM771 700V690Q771 690 763 690Q755 690 755 690Q733 690 718 676Q702 662 702 640H700V700Z"],V:[732,"M368 -18 44 694H191L415 142ZM368 -18 362 87 620 697H689L422 104Q420 100 413 85Q406 69 398 49Q390 29 384 11Q378 -8 377 -18ZM591 628Q603 658 588 674Q573 690 553 690H544V700H754V690Q754 690 750 690Q745 690 745 690Q723 690 698 676Q673 661 657 627ZM219 628 74 627Q58 661 34 676Q9 690 -14 690Q-14 690 -18 690Q-22 690 -22 690V700H265V690H256Q237 690 223 674Q208 658 219 628Z"],W:[975,"M46 694H181L350 194L304 -16ZM528 716 543 623 337 95Q337 95 331 78Q325 61 320 35Q314 10 313 -16H304L280 93L519 716ZM528 715 745 195 706 -16 471 546ZM922 694 734 95Q734 95 729 77Q724 59 719 34Q715 8 715 -16H706L683 83L857 694ZM838 628Q846 658 833 674Q820 690 800 690H791V700H997V690Q997 690 993 690Q989 690 989 690Q966 690 939 676Q912 661 901 628ZM205 628H70Q57 661 31 676Q5 690 -18 690Q-18 690 -22 690Q-26 690 -26 690V700H251V690H242Q223 690 209 674Q194 658 205 628Z"],X:[707,"M207 700 657 1H512L64 700ZM173 72Q164 58 168 44Q172 29 183 20Q195 10 208 10Q208 10 215 10Q221 10 221 10V0H-19V10H-5Q27 10 53 28Q79 46 96 69ZM302 365 342 326 126 1H48ZM467 72 613 68Q629 45 656 28Q683 10 714 10H728V0H420V10Q420 10 426 10Q432 10 432 10Q453 10 466 30Q480 50 467 72ZM300 700V690Q300 690 294 690Q288 690 288 690Q275 690 263 680Q252 671 248 656Q245 642 253 628L108 631Q92 654 66 672Q39 690 7 690H-7V700ZM633 700 393 345 355 386 555 700ZM701 700V690H687Q656 690 629 672Q603 654 586 631L509 628Q518 642 514 656Q510 671 499 680Q488 690 474 690Q474 690 468 690Q462 690 462 690L462 700Z"],Y:[689,"M192 699 394 329 285 308 49 699ZM402 322V0H280V322ZM569 699H641L393 302L347 312ZM528 628Q536 642 532 656Q528 671 517 680Q507 690 493 690Q493 690 487 690Q481 690 481 690V700H714V690H700Q669 690 641 672Q614 654 599 631ZM231 628 90 631Q76 654 49 672Q22 690 -10 690H-24V700H279V690Q279 690 272 690Q266 690 266 690Q244 690 232 670Q221 649 231 628ZM283 73V0H203V10Q203 10 209 10Q215 10 216 10Q242 10 261 28Q279 47 280 73ZM399 73H402Q402 47 421 28Q440 10 466 10Q466 10 472 10Q478 10 478 10V0H399Z"],Z:[658,"M597 714Q597 714 597 710Q597 705 597 705L185 0H50V9L434 663H64V701H491Q511 701 533 703Q556 705 573 708Q591 711 597 714ZM591 38 585 0H118V38ZM628 186 593 0H427L438 30L452 38Q515 38 557 79Q600 120 618 186ZM161 663Q122 662 98 638Q74 614 74 575V561H64V666H161ZM64 719Q74 715 94 711Q115 707 140 704Q165 701 186 701L64 690Z"],"\xB7":[202,"M101 289Q75 289 56 307Q38 326 38 352Q38 379 56 397Q75 415 101 415Q128 415 146 397Q164 379 164 352Q164 326 146 307Q128 289 101 289Z"]}}};var Sn=Math.PI*2,yf='"Cinzel","Trajan Pro",Georgia,"Times New Roman",serif',Ji='Archivo,"Helvetica Neue",Arial,sans-serif',fi=3.37,Ri=2.125,Ih=.07,Bl=.135,xr=.014,n4=.012,vn=Ih/2,kt=2048,Qi=1292,Xn=.7,sn=.78,Rn=.665,Yi=-1.5,Rh=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),Es=(i,e)=>i?1-Math.exp(-i*e):1,Ch=i=>(i+fi/2)/fi*kt,gr=i=>(Ri/2-i)/Ri*Qi,Ul=i=>i/fi*kt,$i={club:{key:"club",name:"ChronoClub",word:"CHRONOCLUB",lines:["CHRONO","CLUB"],tier:"MEMBER",prefix:"CC",finish:"Brushed steel"},plus:{key:"plus",name:"Chrono Plus",word:"CHRONO PLUS",lines:["CHRONO","PLUS"],tier:"OWNER",prefix:"CP",finish:"Black lacquer and gold"}};function Lh(i,e){let t=document.createElement("canvas");t.width=i,t.height=e;let n=t.getContext("2d");return n.scale(i/kt,e/Qi),[t,n]}function i4(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function Ts(i,e){let t=new dn(i);return e&&(t.colorSpace=At),t.anisotropy=8,t.needsUpdate=!0,t}function Yn(i,e,t,n,s,r="left",a=0){let o=[...e],c=o.map(u=>i.measureText(u).width),l=c.reduce((u,f)=>u+f,0)+s*(o.length-1),h=1;a&&l>a&&(h=a/l),i.save(),i.textAlign="left",i.translate(r==="right"?t-l*h:r==="center"?t-l*h/2:t,n),i.scale(h,1);let d=0;return o.forEach((u,f)=>{i.fillText(u,d,0),d+=c[f]+s}),i.restore(),l*h}var s4=(i,e,t,n)=>s=>{let r=s.createLinearGradient(i,e,t,n);return r.addColorStop(0,"#f3d58a"),r.addColorStop(.35,"#cfa24a"),r.addColorStop(.62,"#ecca78"),r.addColorStop(1,"#a67c2c"),r};function ff(i){let e=Math.round(i*Qi/kt),t=Math.max(512,i>>1),n=Math.round(t*Qi/kt),[s,r]=Lh(i,e),[a,o]=Lh(t,n),[c,l]=Lh(t,n);return{cC:s,cO:a,cB:c,gC:r,gO:o,gB:l,put:(d,u,f,g,m,x)=>{if(u!=null){r.save();let p=typeof u=="function"?u(r):u;r.fillStyle=p,r.strokeStyle=p,d(r,"c"),r.restore()}if(f!=null){o.save();let p=`rgb(0,${Math.round(f*255)},${Math.round(g*255)})`;o.fillStyle=p,o.strokeStyle=p,d(o,"o"),o.restore()}if(m!=null){l.save();let p=Math.round(m*255),M=`rgb(${p},${p},${p})`;l.fillStyle=M,l.strokeStyle=M,x&&(l.filter=`blur(${x}px)`),d(l,"b"),l.restore()}}}}function r4(i,e){let t=i4(e==="plus"?77:31);if(e==="club"){i.put(n=>n.fillRect(0,0,kt,Qi),n=>{let s=n.createLinearGradient(0,0,kt,Qi);return s.addColorStop(0,"#93979e"),s.addColorStop(.5,"#7f848b"),s.addColorStop(1,"#8c9097"),s},.44,1,.5);for(let n=0;n<2600;n++){let s=t()*Qi,r=t()*kt*.6-100,a=300+t()*1700,o=t(),c=.6+t()*1.6;i.gC.fillStyle=o>.5?`rgba(255,255,255,${.02+t()*.05})`:`rgba(20,24,30,${.02+t()*.05})`,i.gC.fillRect(r,s,a,c),i.gO.fillStyle=`rgba(0,${o>.5?60:130},255,${.1+t()*.16})`,i.gO.fillRect(r,s,a,c+.6),i.gB.fillStyle=`rgba(${o>.5?150:106},${o>.5?150:106},${o>.5?150:106},${.25+t()*.3})`,i.gB.fillRect(r,s,a,c)}}else{i.put(c=>c.fillRect(0,0,kt,Qi),c=>{let l=c.createLinearGradient(0,0,kt,Qi);return l.addColorStop(0,"#0b0b0d"),l.addColorStop(1,"#050506"),l},.62,0,.5);let n=26,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d");for(let c=0;c<n;c++)for(let l=0;l<n;l++){let h=1-Math.max(Math.abs(l-n/2+.5),Math.abs(c-n/2+.5))/(n/2),d=Math.round(104+60*h);r.fillStyle=`rgb(${d},${d},${d})`,r.fillRect(l,c,1,1)}i.gB.save(),i.gB.rotate(Math.PI/4),i.gB.fillStyle=i.gB.createPattern(s,"repeat"),i.gB.fillRect(-kt,-kt*2,kt*4,kt*4),i.gB.restore();let a=document.createElement("canvas");a.width=a.height=n;let o=a.getContext("2d");for(let c=0;c<n;c++)for(let l=0;l<n;l++){let h=1-Math.max(Math.abs(l-n/2+.5),Math.abs(c-n/2+.5))/(n/2);o.fillStyle=`rgba(255,255,255,${.035*h})`,o.fillRect(l,c,1,1)}i.gC.save(),i.gC.rotate(Math.PI/4),i.gC.fillStyle=i.gC.createPattern(a,"repeat"),i.gC.fillRect(-kt,-kt*2,kt*4,kt*4),i.gC.restore()}}function pf(i,e,t,n){let s=i.gC;s.save(),s.filter=`blur(${t}px)`,s.globalAlpha=n,s.fillStyle=s.strokeStyle="#000",s.translate(3,5),e(s),s.restore()}function mf(i,e,t){r4(i,e);let n=e==="plus",s=n?.75:.42,r=Ch(t?-Xn:Xn),a=gr(0);if(pf(i,o=>{o.lineWidth=Ul(.09),o.beginPath(),o.arc(r,a,Ul(sn+.005),0,Sn),o.stroke()},16,s),!t)pf(i,o=>{o.textBaseline="alphabetic",o.font=`600 ${Ul(.215)}px ${yf}`,$i[e].lines.forEach((c,l)=>Yn(o,c,Ch(Yi),gr(.03-l*.275),Ul(.215*.06)))},7,s*.8);else{let o=n?s4(100,80,1900,1250):"#0c0d10";i.put(c=>{c.textBaseline="alphabetic",c.font=`500 37px ${Ji}`;let l=Ch(.2);Yn(c,"+1 (520) 728-4553",l,gr(.26),3),Yn(c,"info@meridianchrono.com",l,gr(.14),2),Yn(c,"meridianchrono.com/club",l,gr(.02),2),c.font=`400 25px ${Ji}`,(n?["Issued to owners of a watch bought from","Meridian Chrono Group. Quote your number for","first call, Chrono Credit and care."]:["Free membership. Quote your number for","first look at new arrivals and your","first-purchase credit."]).forEach((h,d)=>c.fillText(h,l,gr(-.17)+d*37))},o,n?.2:.5,n?1:.2,n?.62:.4,.4)}}function a4(i,e){let t=i==="plus",n=()=>{let p=document.createElement("canvas");p.width=p.height=e;let M=p.getContext("2d");return M.scale(e/1e3,e/1e3),[p,M]},[s,r]=n(),[a,o]=n(),[c,l]=n(),h=500,d=500,u=p=>[r,o,l].forEach((M,w)=>p(M,w));r.fillStyle=t?"#0d0d10":"#12284f",r.fillRect(0,0,1e3,1e3),o.fillStyle="rgb(0,92,255)",o.fillRect(0,0,1e3,1e3),l.fillStyle="rgb(128,128,128)",l.fillRect(0,0,1e3,1e3);let f=240;for(let p=0;p<f;p++){let M=p/f*Sn,w=(p+1)/f*Sn,v=p%2===0;u((E,_)=>{E.fillStyle=_===0?v?t?"rgba(255,240,205,.05)":"rgba(255,255,255,.07)":"rgba(0,0,0,.16)":_===1?`rgb(0,${v?84:132},255)`:v?"rgb(162,162,162)":"rgb(94,94,94)",E.beginPath(),E.moveTo(h+Math.cos(M)*30,h+Math.sin(M)*30),E.lineTo(h+Math.cos(M)*d,h+Math.sin(M)*d),E.lineTo(h+Math.cos(w)*d,h+Math.sin(w)*d),E.lineTo(h+Math.cos(w)*30,h+Math.sin(w)*30),E.closePath(),E.fill()})}{let p=r.createRadialGradient(h,h,d*.55,h,h,d);p.addColorStop(0,"rgba(0,0,0,0)"),p.addColorStop(.86,"rgba(0,0,0,.12)"),p.addColorStop(1,"rgba(0,0,0,.6)"),r.fillStyle=p,r.fillRect(0,0,1e3,1e3)}let g=t?"#e7c983":"#e9ebef",m=p=>{r.save(),r.fillStyle=r.strokeStyle=g,p(r),r.restore(),o.save(),o.fillStyle=o.strokeStyle=t?"rgb(0,60,255)":"rgb(0,150,40)",p(o),o.restore(),l.save(),l.fillStyle=l.strokeStyle="rgb(150,150,150)",p(l),l.restore()};m(p=>{p.lineWidth=2.2,p.beginPath(),p.arc(h,h,d*.945,0,Sn),p.stroke();for(let M=0;M<60;M++){if(M%5===0)continue;let w=M/60*Sn;p.lineWidth=2.4,p.beginPath(),p.moveTo(h+Math.cos(w)*d*.9,h+Math.sin(w)*d*.9),p.lineTo(h+Math.cos(w)*d*.945,h+Math.sin(w)*d*.945),p.stroke()}}),m(p=>{p.textAlign="center",p.textBaseline="middle",p.font=`600 44px ${yf}`,Yn(p,"MERIDIAN",h,h-188,7,"center"),p.font=`600 17px ${Ji}`,Yn(p,"CHRONO GROUP",h,h-150,7,"center"),p.font=`600 19px ${Ji}`,Yn(p,$i[i].word,h,h+196,8,"center"),p.font=`500 14px ${Ji}`,Yn(p,$i[i].tier,h,h+226,7,"center")});let x=Ts(a);return new fn({map:Ts(s,!0),roughnessMap:x,metalnessMap:x,bumpMap:Ts(c),bumpScale:1.5,roughness:1,metalness:1,envMapIntensity:t?.8:.72})}var o4=new Nl,Vl={},Mf=i=>{let e=[];return o4.parse(`<svg xmlns="http://www.w3.org/2000/svg">${i}</svg>`).paths.forEach(t=>e.push(...t.toShapes())),e},l4=i=>{let e=i.index?i.toNonIndexed():i;return e.clearGroups(),e.attributes.uv||e.setAttribute("uv",new Xe(new Float32Array(e.attributes.position.count*2),2)),e},qn=i=>(i=i.filter(Boolean).map(l4),i.length?i.length===1?i[0]:ws(i,!1):null);function _r(i,e,t,n){let s=new si(i,{depth:Math.max(e-t,1e-4),bevelEnabled:t>0,bevelThickness:t,bevelSize:t*.75,bevelOffset:-t*.75,bevelSegments:1,curveSegments:n});return s.translate(0,0,0),s}function vf(i,e,t,n,s){let r=i+e+"|"+t+"|"+n+"|"+s;if(Vl[r]!==void 0)return Vl[r];let a=Dl[i].g[e];return!a||!a[1]?Vl[r]=null:Vl[r]=_r(Mf(`<path d="${a[1]}"/>`),t,n,s)}var gf=(i,e="ar")=>[...i].every(t=>t===" "||Dl[e].g[t]);function Sf(i,e,t,n){let s=Dl[e],r=(n.track||0)*s.u,a=[],o=0;for(let h of i){let d=s.g[h];if(!d){o+=s.u*.3+r;continue}a.push([h,o,d[0]]),o+=d[0]+r}let c=Math.max(0,o-r),l=t/s.u;return n.maxW&&c*l>n.maxW&&(l=n.maxW/c),{it:a,w:c,k:l,q:h=>Math.max(2,Math.round(h/l/2)*2)}}function di(i,e,t,n={}){let s=Sf(i,e,t,n),r=s.q(n.depth||.008),a=s.q(n.bevel===void 0?.0022:n.bevel),o=[];for(let[h,d]of s.it){let u=vf(e,h,r,a,n.curve||4);u&&o.push(u.clone().translate(d,0,0))}let c=qn(o);if(!c)return null;c.scale(s.k,s.k,s.k);let l=s.w*s.k;return c.translate((n.x||0)-(n.align==="right"?l:n.align==="center"?l/2:0),n.y||0,n.z||0),c.userData.w=l,c}function xf(i,e,t,n,s={}){let r=Sf(i,e,t,s),a=r.q(s.depth||.008),o=r.q(s.bevel===void 0?.002:s.bevel),c=[],l=r.w*r.k/n,h=!!s.bottom;for(let[u,f,g]of r.it){let m=vf(e,u,a,o,s.curve||4);if(!m)continue;let x=-l/2+(f+g/2)*r.k/n,p=m.clone().translate(-g/2,0,0).scale(r.k,r.k,r.k);p.translate(0,h?-n:n,0).rotateZ(h?x:-x),c.push(p)}let d=qn(c);return d&&d.translate(s.x||0,s.y||0,s.z||0),d}var kl='<path d="M183 44h34v5h-34z"/><path d="M183.5 41.5L179 25l9.5 7.5L194 20l6 10.5L206 20l5.5 12.5L221 25l-4.5 16.5z"/><circle cx="200" cy="17.5" r="2.2"/>';function Sa(i,e,t,n,s=4){let r=Mf(`<g transform="scale(1,-1)">${i}</g>`);if(!r.length)return null;let a=new Bi;r.forEach(l=>l.getPoints(4).forEach(h=>a.expandByPoint(h)));let o=e/(a.max.x-a.min.x),c=_r(r,t/o,n/o,s);return c.translate(-(a.min.x+a.max.x)/2,-(a.min.y+a.max.y)/2,0).scale(o,o,o),c.userData.h=(a.max.y-a.min.y)*o,c}function zl(i,e,t,n=Lt){let s=new n,r=-i/2,a=-e/2;return s.moveTo(r+t,a),s.lineTo(r+i-t,a),s.absarc(r+i-t,a+t,t,-Math.PI/2,0,!1),s.lineTo(r+i,a+e-t),s.absarc(r+i-t,a+e-t,t,0,Math.PI/2,!1),s.lineTo(r+t,a+e),s.absarc(r+t,a+e-t,t,Math.PI/2,Math.PI,!1),s.lineTo(r,a+t),s.absarc(r+t,a+t,t,Math.PI,Math.PI*1.5,!1),s}function c4(){let i=xr+n4,e=new fs(zl(fi-2*i,Ri-2*i,Bl-i),20),t=e.attributes.position,n=e.attributes.uv;for(let s=0;s<t.count;s++)n.setXY(s,(t.getX(s)+fi/2)/fi,(t.getY(s)+Ri/2)/Ri);return e}function Ph(i,e,t,n,s,r){let a=[],o=[],c=(g,m,x)=>[g*Math.cos(m),g*Math.sin(m),x],l=new $,h=new $,d=new $,u=(g,m,x)=>{h.set(m[0]-g[0],m[1]-g[1],m[2]-g[2]),d.set(x[0]-g[0],x[1]-g[1],x[2]-g[2]),l.crossVectors(h,d).normalize(),a.push(...g,...m,...x);for(let p=0;p<3;p++)o.push(l.x,l.y,l.z)};for(let g=0;g<i;g++){let m=g/i*Sn,x=(g+.5)/i*Sn,p=(g+1)/i*Sn,M=c(e,m,t),w=c(e,x,t+r),v=c(e,p,t),E=c(n,m,s),_=c(n,x,s+r*.55),y=c(n,p,s);u(M,w,_),u(M,_,E),u(w,v,y),u(w,y,_)}let f=new Mt;return f.setAttribute("position",new Xe(a,3)),f.setAttribute("normal",new Xe(o,3)),f}var Fl=i=>new Lt(i.map(e=>new ye(e[0],e[1])));function _f(i){let e=document.createElement("canvas");e.width=512,e.height=i?512:64;let t=e.getContext("2d");t.strokeStyle="#fff",t.lineCap="round";let n=(r,a,o)=>{t.save(),t.filter=`blur(${a}px)`,t.globalAlpha=o,t.lineWidth=r,t.beginPath(),i?t.arc(256,256,214,0,Sn):(t.moveTo(40,32),t.lineTo(472,32)),t.stroke(),t.restore()};n(26,14,.5),n(10,6,.7),n(3,1.2,1);let s=new dn(e);return s.colorSpace=At,s}var Ol=null;async function h4(i,e,t,n){let s=i==="plus",r=new St,a=fn;Ol=Ol||{ring:_f(!0),line:_f(!1)};let o={color:15133165,metalness:1,roughness:.09},c={color:13936719,metalness:1,roughness:.13},l={edge:new a(s?c:o),trim:new a(s?c:o),relief:new a(s?Object.assign({},c,{roughness:.16,emissive:4863248,emissiveIntensity:.55}):{color:1052948,metalness:1,roughness:.24}),hand:new a(s?{color:14463578,metalness:1,roughness:.26,emissive:3811852,emissiveIntensity:.5}:{color:15922423,metalness:1,roughness:.3}),enamel:new a({color:657931,metalness:.7,roughness:.28}),second:new a({color:s?16050898:13936719,metalness:1,roughness:.16}),glass:new a({color:0,metalness:0,roughness:0,transparent:!0,blending:Qn,depthWrite:!1,envMapIntensity:.17,emissive:new Ze(.002,.003,.005)}),light:new en({color:s?16768922:16774364,toneMapped:!1}),glowR:new en({map:Ol.ring,color:s?16761950:16771522,transparent:!0,blending:Qn,depthWrite:!1,toneMapped:!1,opacity:s?.85:.5}),glowL:new en({map:Ol.line,color:s?16761950:16771522,transparent:!0,blending:Qn,depthWrite:!1,toneMapped:!1,opacity:s?.9:.55}),dial:a4(i,e>=2048?1024:512)},h=S=>{let T=Ts(S.cO);return new a(Object.assign({map:Ts(S.cC,!0),roughnessMap:T,metalnessMap:T,roughness:1,metalness:1,bumpMap:Ts(S.cB),bumpScale:s?2.2:1.6,envMapIntensity:s?.8:.68},s?{clearcoat:.26,clearcoatRoughness:.12,specularIntensity:.3}:{anisotropy:.6,anisotropyRotation:0}))},d=ff(e);mf(d,i,!1);let u=ff(e);mf(u,i,!0),r.add(new ft(new si(zl(fi,Ri,Bl),{depth:Ih-2*xr,bevelEnabled:!0,bevelThickness:xr,bevelSize:xr,bevelOffset:-xr,bevelSegments:4,curveSegments:20}).translate(0,0,-(Ih-2*xr)/2),l.edge));let f=c4(),g=new St,m=new St;m.rotation.y=Math.PI,r.add(g,m);let x=new ft(f,h(d));x.position.z=vn+5e-4,g.add(x);let p=new ft(f,h(u));p.position.z=vn+5e-4,m.add(p);let M=(S,T,P,F=vn)=>{if(!T)return null;let I=new ft(T,P);return I.position.z=F,S.add(I),I},w=()=>{let S=zl(fi-.15,Ri-.15,Bl-.04);return S.holes.push(zl(fi-.178,Ri-.178,Bl-.054,Ft)),_r(S,.006,.002,16)},v=(S,T,P)=>{M(S,new Kr(P,P+.009,128).translate(T,0,0),l.light,vn+.0016);let F=P/214*256*2,I=M(S,new Wt(F,F).translate(T,0,0),l.glowR,vn+.0012);I.renderOrder=4},E=(S,T,P,F)=>{M(S,new Wt(P-T,.007).translate((T+P)/2,F,0),l.light,vn+.0016);let I=(P-T)/432*512,N=M(S,new Wt(I,I/8).translate((T+P)/2,F,0),l.glowL,vn+.0012);N.renderOrder=4};M(g,new kr(Rn,96).translate(Xn,0,0),l.dial,vn+.006);let _=[w()];s?_.push(ct([[sn,0],[sn,.026],[sn-.012,.03]],{segs:144}),Ph(72,sn-.012,.03,sn-.082,.05,.011),ct([[sn-.082,.05],[Rn+.012,.05],[Rn,.042],[Rn,.004]],{segs:144})):_.push(ct([[sn,0],[sn,.02],[sn-.01,.03],[sn-.05,.046],[sn-.062,.046],[sn-.066,.04],[sn-.074,.04],[sn-.078,.05],[Rn+.012,.05],[Rn,.042],[Rn,.004]],{segs:144}));let y=(S,T,P)=>{let F=_r(Fl([[-T/2,0],[T/2,0],[T/2,P],[-T/2,P]]),.016,.0045,2);return F.translate(0,Rn*.9-P,.006).rotateZ(-S),F};for(let S=0;S<12;S++){let T=S/12*Sn;S===0?_.push(y(T,.03,.15).translate(-.024,0,0),y(T,.03,.15).translate(.024,0,0)):_.push(y(T,S%3===0?.036:.028,S%3===0?.15:.12))}let b=s?4:2,V=qn(_.slice(1,b)).translate(Xn,0,0),H=qn(_.slice(b)).translate(Xn,0,0);M(g,qn([_[0],V]),l.trim),M(g,H,l.hand);let W={},ee=(S,T,P,F,I)=>{let N=new St;N.position.set(Xn,0,vn+F),N.add(new ft(_r(T,P,P*.48,2),I)),g.add(N),W[S]=N};ee("h",Fl([[0,-.07],[.04,0],[0,.36],[-.04,0]]),.012,.024,l.hand),ee("m",Fl([[0,-.085],[.03,0],[0,.545],[-.03,0]]),.011,.033,l.hand);{let S=new St;S.position.set(Xn,0,vn+.043);let T=Fl([[-.0045,-.15],[.0045,-.15],[.0028,.575],[-.0028,.575]]);S.add(new ft(qn([_r(T,.004,.001,2),new An(.022,.022,.004,24).rotateX(Math.PI/2).translate(0,-.105,.002)]),l.second)),g.add(S),W.s=S}M(g,ct([[0,.012],[.022,.011],[.036,.006],[.04,0]],{segs:32,smooth:!0}).translate(Xn,0,0),l.trim,vn+.046);{let S=M(g,ct([[Rn,.043],[Rn*.8,.051],[Rn*.5,.056],[Rn*.2,.058],[0,.0585]],{segs:96,smooth:!0}).translate(Xn,0,0),l.glass);S.renderOrder=10}v(g,Xn,sn+.016);let B=[];if(t){let S=Sa(t,.66,.011,.003,3);S&&B.push(S.translate(Yi+.33,.8-S.userData.h/2,0))}$i[i].lines.forEach((S,T)=>B.push(di(S,"cz",.215,{x:Yi,y:.03-T*.275,track:.06,depth:.013,bevel:.0035,curve:5}))),B.push(di($i[i].tier,"ar6",.052,{x:Yi+.2,y:-.43,track:.3,depth:.005,bevel:.0012,curve:2})),M(g,qn(B),l.relief),E(g,Yi,Yi+.15,-.41);let j=-Xn,ne=.74,le=[w()],se=[[ne,0],[ne,.022],[ne-.012,.03],[ne-.05,.03],[ne-.056,.024],[ne-.2,.024],[ne-.206,.016]];for(let S=ne-.206;S>.27;S-=.034)se.push([S-.017,.009],[S-.034,.016]);se.push([.24,.02],[.228,.026],[0,.026]),le.push(ct(se,{segs:144}).translate(j,0,0)),M(m,qn(le),l.trim);let oe=[],Z=[];{let S=Sa(kl,.3,.022,.005,4);S&&Z.push(S.translate(j,.004,.026))}Z.push(xf("MERIDIAN CHRONO GROUP","cz",.083,ne-.168,{x:j,track:.16,depth:.009,bevel:.002,z:.024,curve:3})),Z.push(xf("AUTHENTICATED \xB7 SOURCED \xB7 BY APPOINTMENT","ar6",.042,ne-.128,{x:j,bottom:!0,track:.2,depth:.006,bevel:.0012,z:.024,curve:2})),oe.push(di($i[i].word+"  \xB7  "+(s?"OWNERS":"MEMBERS"),"ar6",.05,{x:.2,y:.74,track:.28,depth:.005,bevel:.0012,curve:2})),oe.push(di("MEMBER SERVICES","cz",.118,{x:.2,y:.48,track:.05,depth:.009,bevel:.0025,maxW:1.28,curve:4})),M(m,qn(oe),l.relief),M(m,qn(Z),s?l.enamel:l.relief),v(m,j,ne+.016),E(m,.2,.35,.665);let q=S=>{let T=Ts(S,!0);return new a({map:T,emissiveMap:s?T:null,emissive:s?16777215:0,emissiveIntensity:s?.2:0,transparent:!0,metalness:s?1:.35,roughness:s?.2:.6,envMapIntensity:s?.8:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,depthWrite:!1})},fe=document.createElement("canvas");fe.width=1024,fe.height=256;let ve=document.createElement("canvas");ve.width=1024,ve.height=256;let ae=new ft(new Wt(1.32,.33).translate(Yi+.66,-.74,0),q(fe));ae.position.z=vn+.0014,g.add(ae);let te=new ft(new Wt(1.32,.33).translate(.2+.66,-.72,0),q(ve));te.position.z=vn+.0014,m.add(te);let Y=(S,T,P,F,I)=>{let N=S.getContext("2d");N.clearRect(0,0,1024,256);let U=N.createLinearGradient(0,0,1024,256);U.addColorStop(0,"#f3d58a"),U.addColorStop(.5,"#cfa24a"),U.addColorStop(1,"#ecca78"),N.fillStyle=s?U:"#101216",N.textBaseline="alphabetic",N.font=`700 78px ${Ji}`,Yn(N,P,0,96,8,"left",1010),N.font=`600 50px ${Ji}`;let O=Yn(N,F,0,196,8);N.font=`600 32px ${Ji}`,Yn(N,I,O+52,192,6)},re=null,de=null,A=S=>{let T=(S.name||"").toUpperCase().replace(/\s+/g," ").trim().slice(0,34)||"YOUR NAME",P=(S.nos&&S.nos[i]||S.no||$i[i].prefix+" "+String(new Date().getFullYear()).slice(2)+" 000 000").toUpperCase().replace(/ +/g,"  "),F="SINCE "+(String(S.since||new Date().getFullYear()).replace(/[^0-9]/g,"").slice(0,4)||new Date().getFullYear());[re,de].forEach(U=>{U&&(U.parent.remove(U),U.geometry.dispose())}),re=de=null;let I=gf(T,"ar")&&gf(P,"ar6");if(ae.visible=te.visible=!I,!I){Y(fe,S,T,P,F),Y(ve,S,T,P,F),ae.material.map.needsUpdate=te.material.map.needsUpdate=!0;return}let N=(U,O,L)=>{let K=di(T,"ar",.104*L,{x:U,y:O,track:.13,depth:.008,bevel:.002,maxW:1.3,curve:3}),ie=di(P,"ar6",.07*L,{x:U,y:O-.17*L,track:.16,depth:.006,bevel:.0016,curve:3}),z=di(F,"ar6",.043*L,{x:U+(ie?ie.userData.w:0)+.09*L,y:O-.168*L,track:.2,depth:.004,bevel:.001,curve:2});return qn([K,ie,z])};re=M(g,N(Yi,-.66,1),l.relief),de=M(m,N(.2,-.62,.78),l.relief)};A(n);let R=(S,T,P)=>{W.h.rotation.z=-(S%12+T/60)/12*Sn,W.m.rotation.z=-(T+P/60)/60*Sn,W.s.rotation.z=-P/60*Sn};return R(10,9,36),{k:i,G:r,front:g,back:m,setPerson:A,time:R,art:S=>(S==="back"?u:d).cC}}async function u4(i,e={}){let t=i.querySelector("canvas"),n=new Wi({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=Ei,n.toneMappingExposure=e.exposure||.92,document.fonts&&document.fonts.load&&await Promise.race([Promise.all([document.fonts.load("600 40px Cinzel"),document.fonts.load("600 40px Archivo"),document.fonts.load("500 40px Archivo"),document.fonts.load("400 40px Archivo")]).catch(()=>0),new Promise(q=>setTimeout(q,1500))]);let s=new On;s.environment=fr(n,{noSparkle:!0});let r=new Nt(22,1,.1,100),a=matchMedia("(max-width:760px)").matches&&matchMedia("(pointer:coarse)").matches,o=e.res||(a?1024:2048),c=matchMedia("(prefers-reduced-motion:reduce)").matches,l=Object.assign({name:"",no:"",since:""},e.person||{}),h=e.only?[e.only]:["club","plus"],d={};for(let q of h)d[q]=await h4(q,o,e.logo,l),d[q].G.visible=!1,s.add(d[q].G),d[q].s=null;let u=new ra(16773590,0,0,2);u.position.set(0,0,3),s.add(u);let f=null,g=null;e.noGlow||(f=document.createElement("canvas"),f.className="h3-glow",f.setAttribute("aria-hidden","true"),t.after(f),g=f.getContext("2d"));let m={hot:0,over:!1,sel:h.includes(e.card)?e.card:h[0],pair:h.length>1&&e.pair!==!1,uy:0,uyT:0,up:0,upT:0,vy:0,drag:!1,hx:0,hy:0,px:0,py:0,w:1,h:1,seen:!0,t:0,intro:1,dist:12},x=Math.min(devicePixelRatio||1,e.maxDpr||2);function p(){if(m.lock)return;let q=t.getBoundingClientRect(),fe=Math.max(2,Math.round(q.width)),ve=Math.max(2,Math.round(q.height));fe===m.w&&ve===m.h||(m.w=fe,m.h=ve,n.setPixelRatio(x),n.setSize(fe,ve,!1),r.aspect=fe/ve,r.updateProjectionMatrix())}function M(q){let fe=r.aspect<1.15,ve=q===m.sel;return m.pair?ve?fe?{x:-.12,y:-.62,z:.5,rx:.12,ry:-.3,rz:-.06,a:1}:{x:-.62,y:-.2,z:.55,rx:.1,ry:-.36,rz:-.06,a:1}:fe?{x:.2,y:.86,z:-1,rx:.16,ry:-.44,rz:.09,a:1}:{x:1.02,y:.46,z:-1.25,rx:.14,ry:-.46,rz:.1,a:1}:ve?{x:0,y:0,z:0,rx:.1,ry:-.34,rz:-.05,a:1}:{x:0,y:-4,z:-2,rx:.4,ry:-1.2,rz:0,a:0}}function w(q){let fe=Math.tan(r.fov*Math.PI/360),ve=fe*r.aspect,ae=0;for(let te of h){let Y=M(te);Y.a&&(ae=Math.max(ae,(Math.abs(Y.x)+fi*.55)/ve+Y.z,(Math.abs(Y.y)+Ri*.7)/fe+Y.z))}ae*=e.pad||1.04,m.dist+=(ae-m.dist)*Es(q,5),r.position.set(0,0,m.dist),r.lookAt(0,0,0)}let v=performance.now(),E=new $,_=()=>{h.forEach(q=>{d[q].s=Object.assign({},M(q))}),m.dist=0,w(0)};function y(q,fe){let ve=fe?0:Math.min(.05,Math.max(0,(q-v)/1e3));v=Math.max(v,q),p(),d[h[0]].s||_(),m.t+=ve,m.drag||(m.uy+=(m.uyT-m.uy)*Es(ve,6),m.up+=(0-m.up)*Es(ve,6)),m.px+=(m.hx-m.px)*Es(ve,5),m.py+=(m.hy-m.py)*Es(ve,5);let ae=c||e.manual?0:Rh(m.t/2.6),te=Es(ve,4.2);h.forEach((A,R)=>{let S=d[A],T=M(A),P=S.s,F=A===m.sel;for(let U of["x","y","z","rx","ry","rz","a"])P[U]+=(T[U]-P[U])*te;let I=R*1.9,N=ae*Math.sin(m.t*.7+I)*.035;S.G.visible=P.a>.02,S.G.position.set(P.x,P.y+N-(1-Rh(m.intro))*(1.2+R*.5),P.z),S.G.rotation.set(P.rx+ae*.05*Math.sin(m.t*.43+I)+m.py*.08+(F?m.up:0),P.ry+ae*(F?.2:.13)*Math.sin(m.t*.52+I)+m.px*.16+(F?m.uy:0)+(1-Rh(m.intro))*(-1.1-R*.4),P.rz,"XYZ")});let Y=!!(e.manual||m.lock),re=new Date;h.forEach(A=>{let R=d[A];R.G.visible&&(R.G.updateMatrixWorld(),E.set(0,0,1).transformDirection(R.G.matrixWorld),R.front.visible=E.z>-.14,R.back.visible=E.z<.14,Y?R.time(10,9,36):R.time(re.getHours(),re.getMinutes(),re.getSeconds()+re.getMilliseconds()/1e3))}),m.hot+=((m.over?1:0)-m.hot)*Es(ve,4),u.intensity=e.manual?0:1.1*m.hot,u.position.set(m.px*3.2,-m.py*2+.6,3.4);let de=m.t;if(!c&&!e.manual?s.environmentRotation.set(ae*.05*Math.sin(de*.23),ae*(.4*Math.sin(de*.29)+.18*Math.sin(de*.13)),0):s.environmentRotation.set(0,e.envYaw||0,0),w(ve),n.render(s,r),g){let A=Math.max(2,Math.round(m.w/5)),R=Math.max(2,Math.round(m.h/5));(f.width!==A||f.height!==R)&&(f.width=A,f.height=R),g.clearRect(0,0,A,R),g.drawImage(t,0,0,A,R)}}let b=0,V=!1,H=q=>{b=requestAnimationFrame(H),!document.hidden&&m.seen&&y(q)};function W(q){q&&!V&&!e.manual?(V=!0,v=performance.now(),b=requestAnimationFrame(H)):!q&&V&&(V=!1,cancelAnimationFrame(b))}let ee=()=>(Math.round(m.uyT/Math.PI)%2+2)%2?"back":"front",B=()=>{e.onChange&&e.onChange({card:m.sel,face:ee()})},j=0,ne=0,le=0,se=null;t.addEventListener("pointerdown",q=>{if(!q.button){se=q.pointerId,j=q.clientX,ne=q.clientY,le=0,m.drag=!0;try{t.setPointerCapture(se)}catch{}}}),t.addEventListener("pointermove",q=>{let fe=t.getBoundingClientRect();if(q.pointerType==="mouse"&&(m.over=!0,m.hx=((q.clientX-fe.left)/fe.width-.5)*2,m.hy=((q.clientY-fe.top)/fe.height-.5)*2),!m.drag||q.pointerId!==se)return;let ve=q.clientX-j,ae=q.clientY-ne;j=q.clientX,ne=q.clientY,le+=Math.abs(ve)+Math.abs(ae),m.uy+=ve*.011,q.pointerType!=="touch"&&(m.up=Math.max(-.5,Math.min(.5,m.up+ae*.005)))});let oe=q=>{!m.drag||q.pointerId!==void 0&&q.pointerId!==se||(m.drag=!1,le<6&&q.type==="pointerup"?m.uyT+=Math.PI:m.uyT=Math.round(m.uy/Math.PI)*Math.PI,B())};t.addEventListener("pointerup",oe),t.addEventListener("pointercancel",oe),t.addEventListener("lostpointercapture",oe),t.addEventListener("pointerleave",()=>{m.hx=m.hy=0,m.over=!1}),"IntersectionObserver"in window&&new IntersectionObserver(q=>{m.seen=q[0].isIntersecting},{threshold:.02}).observe(t),"ResizeObserver"in window&&new ResizeObserver(()=>{e.manual||p()}).observe(t);let Z={state:m,cards:h,get card(){return m.sel},get face(){return ee()},select(q){!d[q]||q===m.sel||(m.sel=q,m.uy=m.uyT=0,m.up=0,B())},flip(q){(q===void 0||q!==ee())&&(m.uyT+=Math.PI),B()},pair(q){m.pair=!!q&&h.length>1},person(q){Object.assign(l,q),h.forEach(fe=>d[fe].setPerson(l))},set(q){Object.assign(m,q),q.uy!==void 0&&(m.uyT=q.uy)},render(q){y(q===void 0?performance.now():q,!0)},settle(){_(),m.uy=m.uyT},shot(q={}){let fe=m.w,ve=m.h,ae=x,te=q.bg,Y=q.w||2400,re=q.h||1600;n.setPixelRatio(1),n.setSize(Y,re,!1),r.aspect=Y/re,r.updateProjectionMatrix(),m.w=Y,m.h=re,m.lock=!0,te&&n.setClearColor(new Ze(te),1);let de={px:m.px,py:m.py,pair:m.pair};m.px=m.py=0,q.single&&(m.pair=!1),Z.settle();let A=e.manual;e.manual=!0,y(performance.now(),!0),e.manual=A;let R=t.toDataURL(q.type||"image/png",q.q);return n.setClearColor(0,0),Object.assign(m,de),m.lock=!1,m.w=-1,p(),Z.settle(),y(performance.now(),!0),R},art(q,fe){return d[q]?d[q].art(fe).toDataURL("image/png"):""},info(){return{calls:n.info.render.calls,tris:n.info.render.triangles,geos:n.info.memory.geometries,tex:n.info.memory.textures}},stop(){W(!1)},start(){W(!0)}};return y(performance.now(),!0),W(!0),Z}var ba=new $;function Cn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ba.copy(e),ba[n]=0,ba.normalize();let l=.5*a/(a+o),h=1-ba.angleTo(i)/c;return Math.sign(ba[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Gl=class i extends on{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new $,l=new $,h=new $(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,m=new $,x=.5/a;for(let p=0,M=0;p<d.length;p+=3,M+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),d[p+0]=h.x*Math.sign(c.x)+l.x*r,d[p+1]=h.y*Math.sign(c.y)+l.y*r,d[p+2]=h.z*Math.sign(c.z)+l.z*r,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/g)){case 0:m.set(1,0,0),f[M+0]=Cn(m,l,"z","y",r,n),f[M+1]=1-Cn(m,l,"y","z",r,t);break;case 1:m.set(-1,0,0),f[M+0]=1-Cn(m,l,"z","y",r,n),f[M+1]=1-Cn(m,l,"y","z",r,t);break;case 2:m.set(0,1,0),f[M+0]=1-Cn(m,l,"x","z",r,e),f[M+1]=Cn(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),f[M+0]=1-Cn(m,l,"x","z",r,e),f[M+1]=1-Cn(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),f[M+0]=1-Cn(m,l,"x","y",r,e),f[M+1]=1-Cn(m,l,"y","x",r,t);break;case 5:m.set(0,0,-1),f[M+0]=Cn(m,l,"x","y",r,e),f[M+1]=1-Cn(m,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var wa={steel:{n:"Steel",p:[.82,.83,.86],b:[.7,.71,.74],r:.045,m:1,s:"#c9ccd2"},titanium:{n:"Titanium",p:[.52,.51,.5],b:[.42,.415,.41],r:.24,m:1,s:"#85827e"},yellow:{n:"Yellow gold",p:[1,.73,.29],b:[.95,.68,.27],r:.05,m:1,s:"#d9b25a"},rose:{n:"Rose gold",p:[.98,.6,.46],b:[.93,.56,.43],r:.05,m:1,s:"#d49a82"},bronze:{n:"Bronze",p:[.72,.45,.22],b:[.6,.37,.18],r:.15,m:1,s:"#9a6a3a"},black:{n:"Black ceramic",p:[.014,.014,.016],b:[.018,.018,.02],r:.07,m:.25,s:"#1b1b1e",dk:1},white:{n:"White ceramic",p:[.6,.6,.59],b:[.55,.55,.54],r:.1,m:0,s:"#f0efeb"},blue:{n:"Blue ceramic",p:[.012,.045,.17],b:[.014,.045,.15],r:.07,m:.25,s:"#1c3f86",dk:1}},Hh=["match","steel","yellow","rose","black"],d4={date:{n:"Three hands and date"},moon:{n:"Moon phase"},chrono:{n:"Chronograph"},tourb:{n:"Open-worked tourbillon"}},f4={polished:{n:"Polished"},fluted:{n:"Fluted"},diver:{n:"Diver, 60 minutes",i:1},tachy:{n:"Tachymeter",i:1},brilliant:{n:"Round brilliants",j:1},baguette:{n:"Baguettes",j:1}},Nh={black:{n:"Black",s:"#121214"},blue:{n:"Blue",s:"#14306e"},green:{n:"Green",s:"#0f4a30"},burgundy:{n:"Burgundy",s:"#5c1120"},grey:{n:"Slate",s:"#4a4d53"},split:{n:"Blue and black",s:"#14306e",s2:"#121214"}},Dh={diamond:{n:"Diamond",c:[.95,.97,1],s:"#eef3fa"},sapphire:{n:"Blue sapphire",c:[.05,.16,.85],s:"#2348c4"},emerald:{n:"Emerald",c:[.02,.55,.25],s:"#128a52"},ruby:{n:"Ruby",c:[.8,.02,.1],s:"#c4142f"},rainbow:{n:"Rainbow sapphire",c:null,s:"conic-gradient(#e5383b,#f6a21a,#f4e04d,#3cb371,#2f6fe0,#8a4fd6,#e5383b)"}},p4={sunray:{n:"Sunray"},lacquer:{n:"Lacquer"},fume:{n:"Smoked"},hobnail:{n:"Hobnail"},wave:{n:"Wave guilloch\xE9"},meteor:{n:"Meteorite"},pearl:{n:"Mother-of-pearl"}},ji={black:{n:"Black",c:[.022,.022,.026],s:"#141416"},white:{n:"White",c:[.66,.65,.62],lt:1,s:"#f2f0ea"},silver:{n:"Silver",c:[.56,.57,.59],lt:1,s:"#b9bcc1"},slate:{n:"Slate",c:[.1,.105,.118],s:"#53565d"},blue:{n:"Blue",c:[.012,.055,.24],s:"#16377f"},ice:{n:"Ice blue",c:[.36,.58,.68],lt:1,s:"#a5c9d6"},turquoise:{n:"Turquoise",c:[.1,.56,.52],lt:1,s:"#5cc6be"},green:{n:"Green",c:[.008,.1,.052],s:"#12533a"},burgundy:{n:"Burgundy",c:[.105,.005,.014],s:"#6b1424"},champagne:{n:"Champagne",c:[.7,.5,.24],lt:1,s:"#d8bd86"},salmon:{n:"Salmon",c:[.76,.36,.23],lt:1,s:"#e0a184"},pink:{n:"Pink",c:[.78,.42,.48],lt:1,s:"#eab6c0"}},m4={match:{n:"Same as dial"},black:{n:"Black",s:"#141416"},white:{n:"White",s:"#f2f0ea"}},g4={baton:{n:"Batons"},wedge:{n:"Wedges"},roman:{n:"Roman"},arabic:{n:"Arabic"},dots:{n:"Diver dots"},gem:{n:"Diamonds"}},x4={dauphine:{n:"Dauphine"},sword:{n:"Sword"},leaf:{n:"Leaf"},open:{n:"Open-worked"}},_4={match:{n:"Same metal"},blue:{n:"Blued",s:"#1f49c8"},red:{n:"Red",s:"#c9201c"},orange:{n:"Orange",s:"#e8741a"}},y4={green:{n:"Green",s:"#8fffc8"},blue:{n:"Blue",s:"#7fd0ff"}},M4={alligator:{n:"Alligator"},calf:{n:"Stitched calf"},rubber:{n:"Rubber"},link3:{n:"Three-link bracelet",b:1},link5:{n:"Five-link bracelet",b:1},mesh:{n:"Mesh bracelet",b:1}},Uh={black:{n:"Black",c:[.011,.011,.012],s:"#17171a"},navy:{n:"Navy",c:[.008,.016,.045],s:"#1c2a4d"},cognac:{n:"Cognac",c:[.15,.045,.011],s:"#97552a"},brown:{n:"Dark brown",c:[.062,.024,.011],s:"#452a1b"},green:{n:"Green",c:[.014,.055,.03],s:"#1c4330"},burgundy:{n:"Burgundy",c:[.075,.006,.011],s:"#5d1a24"},grey:{n:"Grey",c:[.12,.12,.125],s:"#5f6064"},white:{n:"White",c:[.55,.545,.52],s:"#ecebe6"}},bf=["arch","metal","bezel","bmetal","insert","stone","finish","color","counter","marker","trim","hand","second","glow","strap","hide","link"],v4={arch:d4,metal:wa,bezel:f4,bmetal:Hh,insert:Nh,stone:Dh,finish:p4,color:ji,counter:m4,marker:g4,trim:Hh,hand:x4,second:_4,glow:y4,strap:M4,hide:Uh,link:Hh},Ki=(i,e,t)=>{let n={n:i,d:e};return t.split(" ").forEach((s,r)=>{n[bf[r]]=s}),n},S4={meridian:Ki("The Meridian","Steel, blue sunray, fluted gold","date steel fluted yellow black diamond sunray blue match baton yellow dauphine match green link5 black yellow"),circuit:Ki("Circuit","White dial, black counters","chrono steel tachy match black diamond lacquer white black baton steel sword red blue link3 black match"),abyss:Ki("Abyss","Blue diver on rubber","date titanium diver match blue diamond fume blue match dots steel sword orange blue rubber navy match"),nocturne:Ki("Nocturne","Moon phase in rose gold","moon rose polished match black diamond fume burgundy match roman rose leaf match green alligator burgundy match"),atelier:Ki("Atelier","Open-worked, black and gold","tourb black tachy yellow black diamond sunray black match baton yellow open match green alligator black match"),spectrum:Ki("Spectrum","Rainbow baguettes, gold","date yellow baguette match black rainbow lacquer black match gem yellow dauphine match green link3 black match"),meteor:Ki("Fallen Star","Meteorite dial, diamond bezel","chrono steel brilliant match black diamond meteor silver black wedge steel dauphine blue blue alligator navy match"),lagoon:Ki("Lagoon","Mother-of-pearl, white ceramic","date white baguette rose black diamond pearl ice match gem rose leaf match blue rubber white match")},wf=i=>{let e={};for(let t of bf){let n=v4[t],s=r=>Array.isArray(n)?n.includes(r):Object.prototype.hasOwnProperty.call(n,r);e[t]=s(i[t])?i[t]:S4.meridian[t]}return e.engrave=String(i.engrave||"").replace(/[^\p{L}\p{N} .,&'’+\-\/·:]/gu,"").slice(0,26),e};var Vh='"Cinzel","Trajan Pro",Georgia,"Times New Roman",serif',yr='Archivo,"Helvetica Neue",Arial,sans-serif',ns=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d",{willReadFrequently:!1})]},Ta=i=>{let e=i;return()=>(e=e*16807%2147483647,e/2147483647)},Qs=()=>navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<820,is=(i,e={})=>{let t=new dn(i);return e.color&&(t.colorSpace=At),e.rep&&(t.wrapS=t.wrapT=Fn,t.repeat.set(...e.rep)),t.anisotropy=16,t},b4=new gt().makeBasis(new $(0,1,0),new $(0,0,1),new $(1,0,0)),hn=i=>new Ze().setRGB(i[0],i[1],i[2]),Ln=class{constructor(){this.m=new Map}add(e,t,n=0,s=0,r=0,a=0,o=0){if(!e)return this;e=e.index?e.toNonIndexed():e.clone(),e.clearGroups();for(let l of Object.keys(e.attributes))l!=="position"&&l!=="normal"&&l!=="uv"&&e.deleteAttribute(l);e.attributes.uv||e.setAttribute("uv",new Xe(new Float32Array(e.attributes.position.count*2),2)),a&&e.rotateZ(a),(n||s||r)&&e.translate(n,s,r);let c=t.uuid+o;return this.m.has(c)||this.m.set(c,{mat:t,order:o,l:[]}),this.m.get(c).l.push(e),this}into(e,t={}){for(let{mat:n,order:s,l:r}of this.m.values()){let a=r.length>1?ws(r,!1):r[0];r.length>1&&r.forEach(c=>c.dispose());let o=new ft(a,n);o.renderOrder=s,o.castShadow=!!t.cast,o.receiveShadow=!!t.recv,e.add(o)}return this.m.clear(),e}};function es(i){for(let e of[...i.children])e.traverse(t=>{if(t.geometry&&!t.userData.keep&&t.geometry.dispose(),t.isInstancedMesh&&t.dispose(),t.userData.own){let n=t.material;["map","normalMap","bumpMap"].forEach(s=>{n[s]&&!n[s].userData.shared&&n[s].dispose()}),n.dispose()}}),i.remove(e)}var Ef=(i,e)=>{let t=i.groups.find(s=>s.materialIndex===e),n=new Mt;for(let s of["position","normal","uv"]){let r=i.attributes[s],a=r.itemSize;n.setAttribute(s,new Xe(r.array.slice(t.start*a,(t.start+t.count)*a),a))}return n};function Rf(i){let e=a=>new ai(a),t=a=>new fn(a),n=()=>t({metalness:1,roughness:.05,clearcoat:0}),s=()=>e({metalness:1,roughness:.42,roughnessMap:i.brushed,bumpMap:i.brushed,bumpScale:.25});return{cP:n(),cB:s(),zP:n(),tr:e({metalness:1,roughness:.1}),lkP:n(),sec:e({metalness:.9,roughness:.14}),ceramic:t({color:16777215,metalness:.1,roughness:.07,clearcoat:1,clearcoatRoughness:.02,transparent:!1}),lume:e({color:hn([.9,.93,.86]),metalness:0,roughness:.5,emissive:hn([.1,.12,.09])}),dark:e({color:hn([.012,.012,.014]),metalness:.4,roughness:.5}),dialSide:e({color:hn([.02,.02,.022]),metalness:.5,roughness:.4}),hide:t({metalness:0,roughness:.5,clearcoat:.22,clearcoatRoughness:.38,specularIntensity:.6,envMapIntensity:.5}),stitch:e({metalness:0,roughness:.8}),rubber:t({metalness:0,roughness:.6,specularIntensity:.45,envMapIntensity:.45}),gem:e({color:16777215,metalness:1,roughness:.02,flatShading:!0,envMapIntensity:1.7}),ice:e({color:16777215,metalness:.92,roughness:.015,flatShading:!0,envMapIntensity:2.6,emissive:hn([.08,.088,.105])}),glass:t({color:0,metalness:0,roughness:0,transparent:!0,blending:Qn,depthWrite:!1,envMapIntensity:.2,emissive:hn([.001,.002,.004])}),mesh:null}}var $n=(i,e)=>{let t=wa[e];return{c:hn(i?t.b:t.p),r:i?t.m>.5?.42:.3:t.r,m:t.m,cc:t.m<.5?1:0}};function Cf(i,e,t,n){let s=new Ln,r=t.byId.case;s.add(ct([[1.125,-.36],[1.125,.06]],{segs:200}),e.cB),s.add(ct([[.945,-.46],[1.045,-.46],[1.075,-.45],[1.125,-.36]],{segs:200}),e.cP),s.add(ct([[1.125,.06],[1.09,.12],[.945,.12],[.945,-.46]],{segs:200}),e.cP);for(let l of[1,-1]){let h=new Lt;h.moveTo(l*.78,.085),h.bezierCurveTo(l*1.08,.1,l*1.3,.02,l*1.45,-.24),h.bezierCurveTo(l*1.51,-.35,l*1.55,-.44,l*1.49,-.485),h.bezierCurveTo(l*1.43,-.51,l*1.36,-.45,l*1.26,-.42),h.lineTo(l*.78,-.4),h.closePath();for(let d of[1,-1]){let f=Re(h,.225,{bevel:.028,bs:3,curve:28}),g=Ef(f,0),m=Ef(f,1);for(let[p,M]of[[g,e.cP],[m,e.cB]]){let w=p.attributes.position;for(let v=0;v<w.count;v++){let E=Math.abs(w.getX(v)),_=1-.34*Math.pow(Math.max(0,Math.min(1,(E-.85)/.68)),1.3);w.setZ(v,w.getZ(v)*_)}if(p.applyMatrix4(b4),d<0){p.scale(-1,1,1);let v=p.attributes;for(let E of["position","normal","uv"]){let _=v[E],y=_.itemSize;for(let b=0;b<_.count;b+=3)for(let V=0;V<y;V++){let H=_.array[(b+1)*y+V];_.array[(b+1)*y+V]=_.array[(b+2)*y+V],_.array[(b+2)*y+V]=H}}}p.translate(d*.6,0,0),p.deleteAttribute("normal"),s.add(Th(p,.55),M)}let x=new An(.032,.032,.012,24).rotateZ(Math.PI/2);s.add(x,e.dark,d*.765,l*1.37,-.36)}s.add(new An(.03,.03,1.24,16).rotateZ(Math.PI/2),e.cP,0,l*1.3,-.34)}s.into(i,{cast:!1});let a=r.crown;es(a),a.rotation.y=Math.PI/2;let o=new Ln;o.add(st(0,.075,-.03,.05,.005,{segs:40}),e.cP).add(Re(Yt(.146,.166,36),.15,{z:.045,bevel:.014}),e.cP).add(ct([[.146,.19],[.13,.215],[0,.222]],{segs:48,smooth:!0}),e.cP);let c=Sa(kl,.13,.012,.003);c&&o.add(c.rotateZ(Math.PI/2),e.tr,0,0,.219),o.into(a),r.push.forEach(l=>{es(l),i.parent&&l.parent&&l.parent.remove(l)}),r.push.length=0;for(let l of n?[.54,-.54]:[]){let h=new St;h.rotation.set(0,Math.PI/2,l,"ZYX"),h.position.set(1.115*Math.cos(l),1.115*Math.sin(l),-.17),h.userData.a=l,t.byId.case.g.add(h),r.push.push(h);let d=new Ln;d.add(st(0,.09,-.02,.045,.01,{segs:40}),e.cP).add(st(0,.05,.045,.1,0,{segs:24}),e.cB).add(st(0,.084,.1,.165,.018,{segs:40}),e.cP),d.into(h)}}function w4(i,e,t){let n=Qs()?1024:2048,[s,r]=ns(n),a=n/2,o=a/1.1,c=Nh[e];r.fillStyle=c.s,r.fillRect(0,0,n,n),c.s2&&(r.fillStyle=c.s2,r.beginPath(),r.moveTo(a,a),r.arc(a,a,a*1.5,0,Math.PI),r.fill()),r.fillStyle="rgba(0,0,0,.34)",r.fillRect(0,0,n,n),r.translate(a,a);let l=t?"#eecf8c":"#eef0f3";r.fillStyle=l;let h=(u,f,g,m)=>{r.save(),r.font=`600 ${m*o}px ${yr}`,r.textAlign="center",r.textBaseline="middle";let x=[...u].map(w=>r.measureText(w).width*1.06),p=x.reduce((w,v)=>w+v,0),M=g-p/(f*o)/2;[...u].forEach((w,v)=>{let E=x[v]/(f*o);M+=E/2,r.save(),r.rotate(M),r.fillText(w,0,-f*o),r.restore(),M+=E/2}),r.restore()},d=(u,f,g,m)=>{r.save(),r.rotate(u),r.fillRect(-f/2*o,-m*o,f*o,(m-g)*o),r.restore()};if(i==="diver"){for(let u=1;u<60;u++){let f=u/60*it;u%10===0?h(String(u),1.031,f,.092):u%5===0?d(f,.022,.995,1.068):u<15&&d(f,.009,1.02,1.068)}r.beginPath(),r.moveTo(0,-.988*o),r.lineTo(-.056*o,-1.074*o),r.lineTo(.056*o,-1.074*o),r.closePath(),r.fill()}else{let u=[[400,9],[300,12],[240,15],[200,18],[180,20],[160,22.5],[140,25.7],[120,30],[110,32.7],[100,36],[90,40],[80,45],[75,48],[70,51.4],[65,55.4],[60,60]];u.forEach(([f,g])=>h(String(f),1.027,g/60*it,.062)),h("TACHYMETRE",1.027,4/60*it,.05);for(let f=7;f<=60;f++)d(f/60*it,u.some(g=>Math.abs(g[1]-f)<.3)?.012:.005,1.062,u.some(g=>Math.abs(g[1]-f)<.3)?1.08:1.074)}return is(s,{color:!0})}var E4=(i,e,t)=>i==="rainbow"?new Ze().setHSL(e/t%1,.92,.46):hn(Dh[i].c),T4=i=>{let e=[new An(i*.56,i,i*.36,8,1,!1).rotateX(Math.PI/2).toNonIndexed(),new An(i,i*.8,i*.2,8,1,!0).rotateX(Math.PI/2).translate(0,0,-i*.28).toNonIndexed()],t=ws(e,!1);return t.computeVertexNormals(),t},Lf=(i,e,t)=>new si(ht([[-i/2,-t/2],[i/2,-t/2],[e/2,t/2],[-e/2,t/2]]),{depth:.004,bevelEnabled:!0,bevelThickness:.02,bevelSize:Math.min(i,t)*.27,bevelOffset:-Math.min(i,t)*.27,bevelSegments:2,curveSegments:1});function Fh(i,e,t,n,s,r){let a=new bi(t,r==="diamond"?e.ice:e.gem,n),o=new Vt;o.rotation.order="ZXY";for(let c=0;c<n;c++)o.rotation.set(0,0,0),o.scale.setScalar(1),s(o,c),o.updateMatrix(),a.setMatrixAt(c,o.matrix),a.setColorAt(c,E4(r,c,n));return i.add(a),a}function If(i,e,t){let n=new Ln,s=["yellow","rose","bronze"].includes(t.bmetal==="match"?t.metal:t.bmetal),r=()=>n.add(ct([[.985,.262],[.955,.262],[.955,.12]],{segs:200}),e.zP);if(t.bezel==="polished")n.add(ct([[.955,.12],[1.1,.12],[1.118,.14],[1.118,.165]],{segs:200}),e.zP).add(ct([[1.118,.165],[1.112,.2],[1.09,.232],[1.05,.254],[1,.264],[.985,.262]],{segs:200,smooth:!0}),e.zP),r();else if(t.bezel==="fluted")n.add(ct([[.955,.11],[1.11,.11],[1.122,.125],[1.122,.15]],{segs:200}),e.zP).add(Ph(72,1.122,.15,.992,.248,.02),e.zP).add(ct([[.995,.245],[.99,.268],[.955,.268],[.955,.12]],{segs:200}),e.zP);else if(t.bezel==="diver"||t.bezel==="tachy"){t.bezel==="diver"?n.add(Re(Yt(1.122,1.143,60,[nt(0,0,1)]),.085,{z:.118,bevel:.012,curve:80}),e.zP):n.add(ct([[.955,.12],[1.1,.12],[1.121,.14],[1.121,.185]],{segs:200}),e.zP),n.add(ct([[1.121,.185],[1.112,.212],[1.096,.212],[1.09,.205]],{segs:200}),e.zP).add(ct([[.99,.25],[.985,.264],[.955,.264],[.955,.12]],{segs:200}),e.zP);let a=e.ceramic.clone();a.map=w4(t.bezel,t.insert,s);let o=new ft(qt(.988,.252,1.092,.206,1.1,{segs:200}),a);if(o.userData.own=!0,i.add(o),t.bezel==="diver"){let c=st(0,.017,0,.012,.004,{segs:24});n.add(c,e.lume,0,1.045,.226).add(st(.017,.024,0,.014,.003,{segs:24}),e.zP,0,1.045,.224)}}else{n.add(ct([[.955,.12],[1.1,.12],[1.123,.14],[1.123,.19],[1.108,.212],[1.1,.205]],{segs:200}),e.zP).add(qt(.985,.226,1.102,.196,1.1,{segs:200}),e.zP).add(ct([[.99,.226],[.985,.262],[.955,.262],[.955,.12]],{segs:200}),e.zP);let a=-Math.atan2(.03,.117),o=Ta(9);if(t.bezel==="brilliant"){let l=d=>d/52*it;Fh(i,e,T4(.055),52,(d,u)=>{d.position.set(1.045*Math.sin(l(u)),1.045*Math.cos(l(u)),.232),d.rotation.set(a+(o()-.5)*.16,(o()-.5)*.16,-l(u)),d.rotateZ(o()*1.5)},t.stone);let h=new Bn(.0115,10,8);for(let d=0;d<52;d++)for(let u of[1.004,1.086])n.add(h,e.zP,u*Math.sin(l(d+.5)),u*Math.cos(l(d+.5)),u<1.05?.236:.214)}else{let l=d=>d/44*it,h=it/44;Fh(i,e,Lf(.992*h*.95,1.096*h*.95,.104),44,(d,u)=>{d.position.set(1.044*Math.sin(l(u)),1.044*Math.cos(l(u)),.214),d.rotation.set(a+(o()-.5)*.13,(o()-.5)*.13,-l(u))},t.stone)}}n.into(i,{cast:!0})}var Tf={},ts=(i,e)=>Tf[i]||(Tf[i]=(t=>(t.userData.shared=!0,t))(e()));function Aa(i,e,t){let[n,s]=ns(i),r=s.createImageData(i,i),a=new Float32Array(i*i),o=r.data;for(let c=0,l=0;c<i;c++)for(let h=0;h<i;h++,l++)a[l]=e((h+.5)/i*2-1,1-(c+.5)/i*2);for(let c=0,l=0;c<i;c++)for(let h=0;h<i;h++,l++){let d=a[h?l-1:l],u=a[h<i-1?l+1:l],f=a[c?l-i:l],g=a[c<i-1?l+i:l],m=(d-u)*t,x=(g-f)*t,p=127.5/Math.sqrt(m*m+x*x+1),M=l*4;o[M]=127.5+m*p,o[M+1]=127.5+x*p,o[M+2]=127.5+p,o[M+3]=255}return s.putImageData(r,0,0),is(n)}var Af=i=>1-Math.abs((i%1+1)%1*2-1),A4=()=>ts("hob",()=>Aa(Qs()?1024:2048,(i,e)=>{let t=(i+e)*14,n=(i-e)*14;return Math.min(Af(t),Af(n))},Qs()?14:27)),Q4=()=>ts("wav",()=>Aa(Qs()?1024:2048,(i,e)=>{let t=Math.hypot(i,e),n=Math.atan2(e,i);return .5+.5*Math.sin(t*95+2.6*Math.sin(n*24+t*7))},Qs()?5:10)),Qf=()=>ts("grv",()=>Aa(512,(i,e)=>.5+.5*Math.sin(Math.hypot(i,e)*84),2.2));function Zl(i){return ts("sh"+i,()=>{let[t,n]=ns(1024),s=1024/2;if(n.fillStyle="#e4e4e4",n.fillRect(0,0,1024,1024),i==="fume"){let r=n.createRadialGradient(s,s,0,s,s,s);r.addColorStop(0,"#ffffff"),r.addColorStop(.34,"#dedede"),r.addColorStop(.66,"#6f6f6f"),r.addColorStop(.88,"#161616"),r.addColorStop(1,"#050505"),n.fillStyle=r,n.fillRect(0,0,1024,1024)}if(i==="pearl"){let r=Ta(21);n.fillStyle="#d6d6d6",n.fillRect(0,0,1024,1024);for(let a=0;a<420;a++){let o=r()*1024,c=r()*1024,l=40+r()*190,h=r(),d=n.createRadialGradient(0,0,0,0,0,l);n.save(),n.translate(o,c),n.rotate(.5+r()*.7),n.scale(1,.22+r()*.25),d.addColorStop(0,h>.45?`rgba(255,${240+r()*15|0},${235+r()*20|0},.34)`:`rgba(${120+r()*60|0},${140+r()*60|0},${165+r()*50|0},.26)`),d.addColorStop(1,"rgba(200,200,200,0)"),n.fillStyle=d,n.fillRect(-l,-l,2*l,2*l),n.restore()}}if(i==="meteor"){let r=Ta(77);n.fillStyle="#9b9b9b",n.fillRect(0,0,1024,1024),n.translate(s,s);for(let a of[.35,1.42,2.5])for(let o=0;o<150;o++){n.save(),n.rotate(a+(r()-.5)*.02);let c=(r()-.5)*1.5*1024,l=(r()-.5)*1024*1.2,h=70+r()*460,d=5+r()*17,u=95+r()*150|0;n.globalAlpha=.5+r()*.5,n.fillStyle=`rgb(${u},${u},${u})`,n.fillRect(l,c,h,d),n.globalAlpha=.55,n.fillStyle=r()>.5?"#f3f3f3":"#3b3b3b",n.fillRect(l,c,h,1.4),n.restore()}}return is(t,{color:!0})})}var R4=()=>ts("metN",()=>{let i=Zl("meteor").image,e=1024,t=i.getContext("2d").getImageData(0,0,e,e).data;return Aa(e,(n,s)=>t[(Math.min(e-1,(1-s)/2*e|0)*e+Math.min(e-1,(n+1)/2*e|0))*4]/255,1.1)});function C4(i,e,t,n=t.color){let s=ji[n],r=hn(s.c),a=h=>new fn(h),o=!!s.lt,c,l=t.finish;return l==="lacquer"?c=a({color:o?r:r.multiplyScalar(.5),metalness:0,roughness:.3,specularIntensity:o?1:.4,clearcoat:o?.55:.8,clearcoatRoughness:.015,envMapIntensity:o?.62:.3}):l==="hobnail"?c=a({color:r.multiplyScalar(o?.95:1),metalness:o?.55:.75,roughness:.26,normalMap:A4(),normalScale:ui(.5,.5),clearcoat:.3,clearcoatRoughness:.25}):l==="wave"?c=a({color:r.multiplyScalar(o?1:1.3),metalness:o?.5:.78,roughness:.24,normalMap:Q4(),normalScale:ui(.7,.7),clearcoat:.6,clearcoatRoughness:.08}):l==="meteor"?c=a({color:r.multiplyScalar(o?1.5:2.6),metalness:.85,roughness:.3,map:Zl("meteor"),normalMap:R4(),normalScale:ui(.5,.5),clearcoat:.7,clearcoatRoughness:.05}):l==="pearl"?c=a({color:r.lerp(new Ze(1,1,1),o?.22:.04).multiplyScalar(o?.9:2.2),metalness:.12,roughness:.22,map:Zl("pearl"),clearcoat:1,clearcoatRoughness:.02,iridescence:1,iridescenceIOR:1.75,iridescenceThicknessMinimum:180,iridescenceThicknessMaximum:420}):l==="fume"?c=a({color:r.multiplyScalar(o?1.25:2.4),metalness:o?.45:.62,roughness:.3,map:Zl("fume"),clearcoat:1,clearcoatRoughness:.02}):c=a({color:r.multiplyScalar(o?1.35:2.1),metalness:o?.62:.8,roughness:.3,map:e.sun,clearcoat:1,clearcoatRoughness:.04}),c}var Pf=(i,e)=>ji[e].lt?["#17181b","#17181b"]:["#f4f1ea",["yellow","bronze"].includes(i.trimM)?"#ecca84":i.trimM==="rose"?"#eebba4":"#e7e9ec"],Ea=(i,e,t,n,s)=>{let r=[...e].map(o=>i.measureText(o).width+s),a=t-(r.reduce((o,c)=>o+c,0)-s)/2;i.textAlign="left",[...e].forEach((o,c)=>{i.fillText(o,a,n),a+=r[c]})},L4=[[.47,0],[-.47,0],[0,-.47]],As=.205,pi=-.42;function I4(i){let e=Qs()?1024:2048,[t,n]=ns(e),s=e/2/.94,[r,a]=Pf(i,i.color);n.translate(e/2,e/2),n.textBaseline="middle";let o=(h,d,u,f,g=1)=>{n.save(),n.rotate(h),n.globalAlpha=g,n.fillRect(-d/2*s,-f*s,d*s,(f-u)*s),n.restore()};n.fillStyle=r;let c=i.marker==="roman"||i.marker==="gem";for(let h=0;h<(i.arch==="chrono"?300:60);h++){let d=i.arch==="chrono"?h/5:h,u=d%5===0,f=d%1===0;o(d/60*it,u?.011:f?.0052:.0026,u?.872:f?.886:.9,.918,f?.95:.6)}if(c){n.strokeStyle=r,n.lineWidth=.0035*s;for(let h of[.868,.92])n.beginPath(),n.arc(0,0,h*s,0,it),n.stroke()}let l=i.arch==="chrono"?-.335:-.31;if(n.fillStyle=r,n.font=`600 ${.088*s}px ${Vh}`,Ea(n,"MERIDIAN",0,l*s,.014*s),n.font=`600 ${.03*s}px ${yr}`,n.fillStyle=a,Ea(n,"CHRONO GROUP",0,(l+.078)*s,.0125*s),n.fillStyle=r,n.font=`600 ${.033*s}px ${yr}`,i.arch==="date"&&(Ea(n,"AUTOMATIC",0,.33*s,.011*s),n.fillStyle=a,n.font=`600 ${.027*s}px ${yr}`,Ea(n,i.bezel==="diver"?"300 M  \xB7  984 FT":"SAPPHIRE CRYSTAL",0,.388*s,.008*s)),i.arch==="moon"){n.font=`600 ${.027*s}px ${yr}`;for(let h=0;h<60;h++){let d=h/59*Math.PI-Math.PI/2;n.save(),n.translate(0,-pi*s),n.rotate(d),n.fillStyle=r,n.globalAlpha=h%2?.55:1,n.fillRect(-.0016*s,-.262*s,.0032*s,(h%10===0?.028:.014)*s),n.restore()}n.fillStyle=r,Ea(n,"AUTOMATIC",0,(-pi+.1)*s,.009*s)}return is(t,{color:!0})}function P4(i,e){let[n,s]=ns(512),r=512/2/As;s.translate(512/2,512/2),s.fillStyle=e,s.textAlign="center",s.textBaseline="middle";let a=i==="hr"?24:60,o={sec:["60","20","40"],min:["30","10","20"],hr:["12","4","8"]}[i];for(let c=0;c<a;c++){let l=c%(i==="hr"?2:5)===0;s.save(),s.rotate(c/a*it),s.globalAlpha=l?1:.75,s.fillRect(-(l?.0032:.0018)*r,-.188*r,(l?.0064:.0036)*r,(l?.026:.015)*r),s.restore()}return s.font=`600 ${.044*r}px ${yr}`,o.forEach((c,l)=>{let h=l/3*it;s.fillText(c,Math.sin(h)*.128*r,-Math.cos(h)*.128*r)}),is(n,{color:!0})}function H4(){let[e,t]=ns(1024),n=1024/2,s=Ta(31),r=t.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,"#0a1330"),r.addColorStop(1,"#14307c"),t.fillStyle=r,t.fillRect(0,0,1024,1024),t.translate(n,n);for(let a=0;a<150;a++){let o=s()*it,c=Math.sqrt(s())*n;t.fillStyle=`rgba(255,240,205,${.35+s()*.6})`,t.beginPath(),t.arc(Math.cos(o)*c,Math.sin(o)*c,1.2+s()*3,0,it),t.fill()}return is(e,{color:!0})}var N4=(i,e,t,n=96)=>{let s=new fs(i,n),r=s.attributes.position,a=s.attributes.uv;for(let o=0;o<r.count;o++)a.setXY(o,(r.getX(o)/t+1)/2,(r.getY(o)/t+1)/2);return s.translate(0,0,e)};function Hf(i,e,t,n,s,r){let a=n.arch==="tourb",o=new Ln,c=s.byId.dial;if(!a){let g=C4(e,t,n),m=()=>{if(n.arch!=="moon")return[];let v=new Ft,E=.118,_=.068,y=.215;return v.moveTo(-y,pi),v.absarc(0,pi,y,Math.PI,0,!0),v.lineTo(E+_,pi),v.absarc(E,pi,_,0,Math.PI,!1),v.lineTo(-E+_,pi),v.absarc(-E,pi,_,0,Math.PI,!1),v.closePath(),[v]};o.add(Re(nn(0,0,.945,m()),.02,{z:.038,curve:90}),e.dialSide);let x=new ft(N4(nn(0,0,.94,m()),.0586,.94),g);x.receiveShadow=!0,x.userData.own=!0,i.add(x);let p=s.ink(I4(n)),M=new ft(qt(1e-4,.0594,.94,.0594,.94,{segs:128}),p);if(M.renderOrder=2,M.userData.own=!0,i.add(M),n.arch==="chrono"){let v=n.counter==="match"?n.color:n.counter;L4.forEach(([E,_],y)=>{let b=n.counter==="match"?new fn({color:hn(ji[v].c).multiplyScalar(ji[v].lt?.95:.8),metalness:ji[v].lt?.4:.6,roughness:.3,normalMap:Qf(),normalScale:ui(.5,.5),clearcoat:.6,clearcoatRoughness:.1}):new fn({color:hn(ji[v].c),metalness:.15,roughness:.3,normalMap:Qf(),normalScale:ui(.45,.45),clearcoat:.5,clearcoatRoughness:.1}),V=new ft(qt(1e-4,0,As,0,As,{segs:72}),b);V.position.set(E,_,.0602),V.receiveShadow=!0,V.userData.own=!0,i.add(V);let H=new ft(qt(1e-4,0,As,0,As,{segs:72}),s.ink(P4(["min","sec","hr"][y],Pf(n,v)[0])));H.position.set(E,_,.0608),H.renderOrder=2,H.userData.own=!0,i.add(H),o.add(st(As,As+.013,.05,.07,.005,{segs:96}),e.tr,E,_,0)})}if(n.arch==="moon"){let v=new St;v.position.set(0,pi,.045),r.g=v;let E=new fn({map:H4(),metalness:.5,roughness:.25,clearcoat:1,clearcoatRoughness:.03}),_=new ft(qt(1e-4,0,.22,0,.22,{segs:72}),E);_.userData.own=!0,v.add(_);let y=new Ln,b=new Bn(.06,40,20,0,it,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.16);for(let V of[1,-1])y.add(b,e.tr,0,V*.118,.001);y.into(v),i.add(v),o.add(Re(pr(.215,.229,0,Math.PI,Lt),.014,{z:.054,bevel:.004,curve:64}),e.tr,0,pi,0)}if(n.arch==="date"){o.add(Re(ht([[.6,-.082],[.8,-.082],[.8,.082],[.6,.082]],[[[.616,-.066],[.784,-.066],[.784,.066],[.616,.066]]]),.02,{z:.058,bevel:.005}),e.tr);let v=new ft(new Wt(.172,.136).translate(.7,0,.0606),e.date||(e.date=new ai({map:t.date,roughness:.5})));i.add(v)}o.add(ct([[.955,.205],[.948,.205],[.922,.06]].reverse(),{segs:200}),e.dialSide);let w=Sa(kl,.15,.014,.0035);w&&o.add(w,e.tr,0,n.arch==="chrono"?.455:.46,.058)}let l=a?.87:.858,h=new Ln,d=g=>a?g%6===0?.8:g%3===0?.775:.7:n.arch==="chrono"?[3,6,9].includes(g)?.725:.66:n.arch==="moon"&&g===6?.72:0,u=a?.066:.058,f=[];for(let g=0;g<12;g++){if(g===3&&n.arch==="date")continue;let m=-g/12*it,x=g%3===0,p=d(g),M=(_,y,b=0)=>{let V=_.clone();b&&V.translate(b,0,0),h.add(V,y,0,0,0,m)},w=p>.69,v=g===0?[-.034,.034]:[0],E=(_,y)=>{for(let b of v)M(Re(ht([[-y/2,_],[y/2,_],[y/2,l],[-y/2,l]]),.04,{z:u,bevel:.012,bs:1}),e.tr,b),M(Re(ht([[-.0075,_+.03],[.0075,_+.03],[.0075,l-.03],[-.0075,l-.03]]),.003,{z:u+.0395}),e.lume,b)};if(n.marker==="baton")E(Math.max(p,.635),x?.054:.046);else if(n.marker==="wedge"){let _=Math.max(p,x?.6:.66),y=x?.072:.056;M(Re(ht([[0,_],[y/2,l],[-y/2,l]]),.044,{z:u,bevel:.014,bs:1}),e.tr)}else if(n.marker==="roman"&&!(w&&(a||g%3===0)&&n.arch!=="moon")){let _=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"][g],y=n.arch==="moon"&&g===6?.135:.19,b=di(_,"cz",y,{align:"center",depth:.022,bevel:.003,curve:6,y:.845-y*.7-(n.arch==="moon"&&g===6,0),z:u});b&&M(b,e.tr)}else if(n.marker==="arabic"&&!w){let _=String(g||12),y=di(_,"ar6",.185,{align:"center",depth:.022,bevel:.003,curve:6,y:-.066,z:u}),b=.745;y&&h.add(y,e.tr,b*Math.sin(-m),b*Math.cos(m),0)}else if(n.marker==="dots"&&!a){let _=w?.79:.752,y=w?.042:.062;g===0?(M(Re(ht([[-.086,.84],[0,.665],[.086,.84]]),.026,{z:u,bevel:.007}),e.tr),M(Re(ht([[-.058,.826],[0,.705],[.058,.826]]),.004,{z:u+.025}),e.lume)):x&&!w?(M(Re(ht([[-.036,.64],[.036,.64],[.036,.84],[-.036,.84]]),.026,{z:u,bevel:.007}),e.tr),M(Re(ht([[-.023,.655],[.023,.655],[.023,.826],[-.023,.826]]),.004,{z:u+.025}),e.lume)):(M(st(y-.013,y,0,.026,.005,{segs:48}).translate(0,_,u),e.tr),M(st(0,y-.012,0,.02,.004,{segs:48}).translate(0,_,u),e.lume))}else n.marker==="gem"&&!w?(M(Re(ht([[-.034,.652],[.034,.652],[.034,.84],[-.034,.84]]),.014,{z:u,bevel:.004}),e.tr),f.push(g)):E(Math.max(p,.635),x?.054:.046)}f.length&&Fh(i,e,Lf(.056,.056,.17),f.length,(g,m)=>{let x=f[m]/12*it;g.position.set(.746*Math.sin(x),.746*Math.cos(x),u+.02),g.rotation.set(.03,.02,-x)},"diamond"),o.into(i,{recv:!0}),h.into(i,{cast:!0})}function Nf(i,e,t,n){let s=n.H,r=t.arch==="tourb"?.128:.112,a=d=>{let u=new St;return u.position.z=d,i.add(u),u},o=(d,u,f,g)=>{let m=a(d),x=new Ln;if(g==="dauphine"&&x.add(Re(ht([[0,-.13*u/.5*.8],[f,0],[0,u],[-f,0]]),.018,{bevel:.0085,bs:1}),e.tr).add(Re(ht([[-.01,.1],[.01,.1],[0,u*.78]]),.003,{z:.018}),e.lume),g==="sword"){let p=f*1.05,M=f*.5;x.add(Re(ht([[-M,-.12],[M,-.12],[M,.05],[p,u*.78],[0,u],[-p,u*.78],[-M,.05]]),.018,{bevel:.007,bs:1}),e.tr).add(Re(ht([[-M*.42,.12],[M*.42,.12],[p*.62,u*.765],[0,u*.92],[-p*.62,u*.765]]),.004,{z:.0165}),e.lume)}if(g==="leaf"){let p=new Lt;p.moveTo(-.011,-.13),p.lineTo(.011,-.13),p.lineTo(.011,.06),p.bezierCurveTo(f*1.5,u*.28,f*1.15,u*.62,.004,u),p.lineTo(-.004,u),p.bezierCurveTo(-f*1.15,u*.62,-f*1.5,u*.28,-.011,.06),p.closePath(),x.add(Re(p,.017,{bevel:.007,bs:2,curve:24}),e.tr)}if(g==="open"){let p=f*1.02;x.add(Re(ht([[-p*.66,-.13],[p*.66,-.13],[p,u*.62],[0,u],[-p,u*.62]],[[[-p*.33,.035],[p*.33,.035],[p*.56,u*.57],[-p*.56,u*.57]]]),.016,{bevel:.004}),e.tr).add(Re(ht([[-p*.6,u*.625],[p*.6,u*.625],[0,u*.92]]),.004,{z:.016}),e.lume)}return x.add(st(0,.042,-.002,.02,.006,{segs:32}),e.tr),x.into(m,{cast:!0}),m};s.h=o(r,.5,.046,t.hand),s.m=o(r+.022,.815,.037,t.hand);let c=a(r+.044),l=new Ln;l.add(Re(ht([[-.0072,-.25],[.0072,-.25],[.0028,.865],[-.0028,.865]]),.008,{bevel:.0016}),e.sec).add(Re(nn(0,-.21,.036,[nt(0,-.21,.02)]),.008,{bevel:.0016}),e.sec).add(st(0,.026,-.004,.016,.006,{segs:32}),e.sec),t.marker==="dots"&&l.add(st(0,.026,0,.009,.002,{segs:28}),e.sec,0,.6,0).add(st(0,.019,.008,.0105,.001,{segs:28}),e.lume,0,.6,0),l.into(c,{cast:!0});let h=(d,u,f,g=.165)=>{let m=a(.072);m.position.x=d,m.position.y=u;let x=new Ln;return x.add(Re(ht([[-.0085,-.045],[.0085,-.045],[.003,g],[-.003,g]]),.006,{bevel:.0014}),f).add(st(0,.019,-.002,.012,.004,{segs:24}),f),x.into(m,{cast:!0}),m};t.arch==="chrono"?(s.s=c,delete s.sec,s.min=h(.47,0,e.tr),s.sec=h(-.47,0,e.tr),s.hr=h(0,-.47,e.tr,.13)):t.arch==="tourb"?s.s=c:(s.sec=c,delete s.s,delete s.min)}var D4=-1.82,Oh=1.75,zh=1.5,Xl=(i,e,t=0)=>[i*(1.2+(Oh+t)*Math.sin(e)),D4+(Oh+t)*Math.cos(e)],Bh=i=>1-.17*Math.min(1,Math.max(0,i/zh));function Wl(i,e){let{w:t,top:n,th:s,f0:r=-.02,f1:a=zh,NV:o=110,NU:c=40,edge:l=.04}=e,h=[],d=[],u=[],f=c*2+6,g=[];for(let w=0;w<=c;w++){let v=-1+2*w/c,E=Math.min(1,(1-Math.abs(v))*t/l),_=-l*(1-Math.sqrt(Math.max(0,1-(1-E)*(1-E))));g.push([v,n(v)+_,(v+1)/2])}for(let w=c;w>=0;w-=2){let v=-1+2*w/c;g.push([v*.985,-s,(v+1)/2])}g.push([-1,n(-1)-l,0]);let m=g.length;for(let w=0;w<=o;w++){let v=r+(a-r)*w/o,E=Bh(v)*t,_=e.thin?1-.25*w/o:1;for(let[y,b,V]of g){let H=Xl(i,v,b<-.06?b*_:b);h.push(y*E,H[0],H[1]),d.push(V,(v-r)/(a-r))}}for(let w=0;w<o;w++)for(let v=0;v<m-1;v++){let E=w*m+v,_=E+1,y=E+m,b=y+1;i>0?u.push(E,_,y,_,b,y):u.push(E,y,_,_,y,b)}let x=h.length/3,p=Xl(i,r,-s/2);h.push(0,p[0],p[1]),d.push(.5,0);for(let w=0;w<m-1;w++)i>0?u.push(x,w+1,w):u.push(x,w,w+1);let M=new Mt;return M.setAttribute("position",new Xe(h,3)),M.setAttribute("uv",new Xe(d,2)),M.setIndex(u),Th(M,.9)}function U4(){let i=e=>{let[s,r]=ns(1024,2048),a=Ta(19);r.fillStyle=e?"#4a4a4a":"#000",r.fillRect(0,0,1024,2048);let o=[0,.075,.165,.285,.5,.715,.835,.925,1],c=(l,h,d,u)=>{let g=Math.min(d,u)*.3;if(r.save(),r.translate(l+d/2,h+u/2),r.rotate((a()-.5)*.05),r.beginPath(),r.roundRect(-d/2+5,-u/2+5,d-10,u-10,g),e){let m=205+a()*50|0;r.fillStyle=`rgb(${m},${m},${m})`,r.filter="blur(3px)",r.fill()}else{r.filter="blur(6px)",r.fillStyle="#fff",r.fill(),r.filter="none",r.clip();let m=r.createRadialGradient(0,0,0,0,0,Math.max(d,u)*.62);m.addColorStop(0,"rgba(255,255,255,.8)"),m.addColorStop(1,"rgba(110,110,110,.35)"),r.fillStyle=m,r.fillRect(-d,-u,2*d,2*u);for(let x=0;x<5;x++)r.strokeStyle=`rgba(0,0,0,${a()*.13})`,r.lineWidth=1+a()*2,r.beginPath(),r.moveTo((a()-.5)*d,-u/2),r.quadraticCurveTo((a()-.5)*d,0,(a()-.5)*d,u/2),r.stroke()}r.restore()};for(let l=0;l<8;l++){let h=o[l]*1024,d=(o[l+1]-o[l])*1024,u=l===3||l===4,f=u?128:l===2||l===5?84:54,g=-a()*f;for(;g<2048;){let m=f*(.82+a()*.4);c(h,g,d,m),g+=m}}return is(s,{color:e})};return[ts("gatB",()=>i(!1)),ts("gatC",()=>i(!0))]}var V4=()=>ts("weave",()=>{let e=Aa(256,(t,n)=>{let s=(t+1)*2,r=(n+1)*2,a=(Math.floor(s)+Math.floor(r))%2,o=s%1-.5,c=r%1-.5;return a?Math.sqrt(Math.max(0,.25-o*o))*(1-c*c*1.6):Math.sqrt(Math.max(0,.25-c*c))*(1-o*o*1.6)},22);return e.wrapS=e.wrapT=Fn,e.repeat.set(9,26),e});function Df(i,e,t,n){let s=i.byId.strap.g,r=i.byId.strap.halves;es(s),r.length=0;let a=new Set,o=Uh[n.hide];for(let c of[1,-1]){let l=new St;s.add(l),r.push([l,c]);let h=(d,u)=>{let f=new ft(d,u);return l.add(f),a.add(u),f};if(n.strap==="alligator"||n.strap==="calf"){let d=e.hide;d.color.copy(hn(o.c));let[u,f]=n.strap==="alligator"?U4():[t.grain,null];d.bumpMap=u,d.bumpScale=n.strap==="alligator"?5:1,d.map=f,f&&d.color.multiplyScalar(1.25),d.roughness=n.strap==="alligator"?.34:.55,d.clearcoat=n.strap==="alligator"?.5:.12,d.needsUpdate=!0,h(Wl(c,{w:.585,top:M=>.028*(1-M*M)-.008,th:.13,thin:1,edge:.05}),d);let g=25,m=new bi(new zr(.0072,.04,3,8),e.stitch,g*2),x=new Vt,p=o.c[0]+o.c[1]+o.c[2]<1;e.stitch.color.copy(n.strap==="calf"?hn(p?[.62,.57,.47]:[.3,.3,.3]):hn(o.c).multiplyScalar(p?2.6:.5).addScalar(p?.02:0));for(let M=0;M<g;M++)for(let w of[1,-1]){let v=.05+M/g*1.42,E=Xl(c,v,0);x.position.set(w*.515*Bh(v),E[0],E[1]),x.rotation.set(-c*v,0,0),x.updateMatrix(),m.setMatrixAt(M*2+(w>0?0:1),x.matrix)}l.add(m),a.add(e.stitch)}else if(n.strap==="rubber"){let d=e.rubber;d.color.copy(hn(o.c)).multiplyScalar(1.15),h(Wl(c,{w:.592,top:f=>{let g=Math.abs(f);return .006+(g<.62?.026*Math.pow(Math.abs(Math.cos(g/.62*Math.PI*1.5)),.45):.024)-.012*f*f},th:.14,NU:96,edge:.05,thin:1}),d)}else if(n.strap==="mesh"){let d=e.mesh||(e.mesh=e.cB.clone());d.roughnessMap=d.bumpMap=null,d.normalMap=V4(),d.normalScale=ui(1.2,1.2),d.userData.f="mesh",h(Wl(c,{w:.58,top:u=>.004,th:.075,edge:.03}),d)}else{let d=n.strap==="link5",u=d?.098:.124,f=-.075,g=Math.ceil((zh-f)/u),m=u*Oh*.965,x=d?[[-.445,.27,e.cB,.035],[-.215,.155,e.lkP,.06],[0,.235,e.lkP,.06],[.215,.155,e.lkP,.06],[.445,.27,e.cB,.035]]:[[-.405,.345,e.cB,.034],[0,.43,e.lkP,.05],[.405,.345,e.cB,.034]];for(let[p,M,w,v]of x){let E=new bi(new Gl(M,m,.135,4,v),w,g),_=new Vt,y=w===e.lkP;for(let b=0;b<g;b++){let V=f+(b+.5+0)*u,H=Bh(V),W=Xl(c,V,-.062+(y?.012:0));_.position.set(p*H,W[0],W[1]),_.rotation.set(-c*V,0,0),_.scale.set(H,1,1),_.updateMatrix(),E.setMatrixAt(b,_.matrix)}l.add(E),a.add(w)}h(Wl(c,{w:.55,top:p=>-.05,th:.1,NV:40,NU:8,edge:.02,f0:-.06}),e.dark)}}return a}function Uf(i,e){let t=Qs()?1024:2048,[n,s]=ns(t),r=t/2/1.06;s.translate(t/2,t/2),s.fillStyle=e?"rgba(226,204,150,.95)":"rgba(12,12,14,.85)",s.textAlign="center",s.textBaseline="middle";let a=(o,c,l,h,d,u)=>{s.save(),s.font=h.replace("SIZE",l*r+"px");let f=[...o].map(p=>s.measureText(p).width*d),g=f.reduce((p,M)=>p+M,0),m=2.5*.905*r;g>m&&(s.font=h.replace("SIZE",l*r*m/g+"px"),f=f.map(p=>p*m/g),g=m);let x=c-(u?-1:1)*g/(.905*r)/2;[...o].forEach((p,M)=>{let w=f[M]/(.905*r);x+=(u?-1:1)*w/2,s.save(),s.rotate(u?x-Math.PI:x),s.fillText(p,0,u?.905*r:-.905*r),s.restore(),x+=(u?-1:1)*w/2}),s.restore()};return a("MERIDIAN CHRONO GROUP",0,.058,`600 SIZE ${Vh}`,1.25),a(i||"YOUR WORDS HERE",Math.PI,i?.082:.05,`600 SIZE ${Vh}`,1.16,!0),is(n,{color:!0})}var F4=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),Qa=Math.PI*2,ql=i=>new Ze().setRGB(i[0],i[1],i[2]),Rs={all:{yaw:-.42,pitch:.26,z:1.1,x:0,y:0},front:{yaw:-.14,pitch:.12,z:.96,x:0,y:0},case:{yaw:-.78,pitch:.2,z:.78,x:.1,y:0},bezel:{yaw:-.36,pitch:.5,z:.6,x:0,y:.14},dial:{yaw:.2,pitch:.25,z:.62,x:0,y:0},marker:{yaw:.22,pitch:.16,z:.47,x:.04,y:.24},hand:{yaw:-.16,pitch:.15,z:.5,x:0,y:.1},strap:{yaw:-.5,pitch:-.36,z:.98,x:0,y:-.42},back:{yaw:Math.PI-.16,pitch:.06,z:.74,x:0,y:0}},Vf={arch:["case","bezel","dial","hands"],metal:["bezel","dial"],bezel:["bezel","dial"],bmetal:["bezel"],insert:["bezel"],stone:["bezel"],finish:["dial"],color:["dial"],counter:["dial"],marker:["dial","hands"],trim:["bezel","dial"],hand:["hands"],strap:["strap"],hide:["strap"]};async function O4(i,e={}){let t=i.querySelector("canvas"),n=new Wi({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.toneMapping=Ei,n.toneMappingExposure=1.12,n.shadowMap.enabled=!0,n.shadowMap.type=gs,document.fonts&&document.fonts.load&&await Promise.race([Promise.all([document.fonts.load("600 40px Cinzel"),document.fonts.load("600 40px Archivo")]).catch(()=>0),new Promise(L=>setTimeout(L,1200))]);let s=new On;s.environment=fr(n);let r=new oa(16774372,1.7);r.position.set(-2.4,3.6,5.2),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-1.3,right:1.3,top:1.3,bottom:-1.3,near:3,far:11}),r.shadow.bias=-6e-4,r.shadow.normalBias=.004,r.shadow.radius=3.5,s.add(r,r.target);let a=new Nt(24,1,.1,100),o=new St;s.add(o);let c=Il(),l=Rf(c),h=Object.create(c),d=new dn(document.createElement("canvas"));d.colorSpace=At,d.anisotropy=16;for(let L of["caseback","casebackC"])Object.defineProperty(h,L,{value:d});let u=matchMedia("(prefers-reduced-motion:reduce)").matches,f={},g={},m=new Map,x={g:null},p=null,M=null,w={},v=null,E=null;e.noGlow||(v=document.createElement("canvas"),v.className="h3-glow",v.setAttribute("aria-hidden","true"),t.after(v),E=v.getContext("2d"));let _={yaw:e.manual?0:-2.6,pitch:.5,z:1.25,x:0,y:0,view:"all",v:{...Rs.all},e:0,eT:0,L:1,LT:1,dist:9,w:1,h:1,drag:!1,vy:0,hx:0,hy:0,px:0,py:0,rot:Math.PI-.7,rv:0,sweep:0,idle:0,seen:!0,zoom:1,ct:0,run:!1,k:e.manual?1:0},y=L=>p.byId[L].g;function b(L){if(!f[L]){let K=f[L]=Ma(h,L,{shell:!0});w[L]={};for(let ie of["case","bezel","dial","hands"]){let z=new St;K.byId[ie].g.add(z),w[L][ie]=z}K.byId.crystal.g.traverse(ie=>{ie.isMesh&&(ie.material=ie.material===K.M.glass?l.glass:ie.material)}),K.mainInks=1}return f[L]}let V=(L,K,ie)=>{m.set(L,K),ie&&(L.color.copy(K.c),L.roughness=K.r,L.metalness=K.m,L.clearcoat!==void 0&&(L.clearcoat=K.cc))},H=new Set;function W(L,K={}){L=wf(L);let ie=M,z=L.arch==="tourb"?"concept":"classic",k=new Set,ge=b(z),G=p!==ge;if(L.trimM=L.trim==="match"?L.metal:L.trim,G&&(p&&o.remove(p.root),p=ge,o.add(p.root)),!ie||G)["case","bezel","dial","hands","strap"].forEach(Ve=>k.add(Ve));else for(let Ve in Vf)ie[Ve]!==L[Ve]&&Vf[Ve].forEach(D=>k.add(D));M=L;let qe=w[z],et=Ve=>Ve==="match"?M.metal:Ve,Ye=!ie||K.now;V(l.cP,$n(0,M.metal),Ye),V(l.cB,$n(1,M.metal),Ye),V(l.zP,$n(0,et(M.bmetal)),Ye),V(l.lkP,$n(0,et(M.link)),Ye),l.mesh&&V(l.mesh,{...$n(1,M.metal),r:.24},Ye);let be=$n(0,M.trimM);be.r=Math.max(be.r,.09),M.trimM==="steel"&&be.c.multiplyScalar(.82),V(l.tr,be,Ye);let dt={match:be,blue:{c:ql([.02,.085,.62]),r:.12,m:1,cc:0},red:{c:ql([.62,.015,.012]),r:.3,m:.1,cc:0},orange:{c:ql([.85,.2,.012]),r:.3,m:.05,cc:0}}[M.second];V(l.sec,dt,Ye);let Oe=p.M;if(Oe.caseP.color.copy(l.cP.color),Oe.accent=Oe.accent,V(Oe.caseP,$n(0,M.metal),Ye),V(Oe.caseB,$n(1,M.metal),Ye),V(Oe.accent,be,Ye),z==="concept"){let Ve=$n(0,"steel");Ve.c=ql(ee(M.color)),V(Oe.dial,{c:Ve.c,r:.22,m:.4,cc:1},Ye)}if(k.has("case")&&(es(qe.case),Cf(qe.case,l,p,M.arch==="chrono"||M.arch==="tourb")),k.has("bezel")&&(es(qe.bezel),If(qe.bezel,l,M)),k.has("dial")&&(es(qe.dial),Hf(qe.dial,l,c,M,p,x)),k.has("hands")&&(es(qe.hands),Nf(qe.hands,l,M,p)),k.has("strap")&&(H=Df(p,l,c,M),l.mesh&&!m.has(l.mesh)&&V(l.mesh,{...$n(1,M.metal),r:.24},!0)),!ie||ie.engrave!==M.engrave||ie.metal!==M.metal||G){let Ve=Uf(M.engrave,!!wa[M.metal].dk);d.image=Ve.image,d.needsUpdate=!0}if(!Ye&&!K.quiet){let Ve={arch:["bezel","dial","hands"]};k.forEach(D=>{D!=="case"&&(g[D]=0)}),(G||ie.arch!==M.arch)&&Ve.arch.forEach((D,Q)=>{g[D]=-.12*Q}),_.sweep+=1.1}return _.run||(_.ct=M.arch==="tourb"?24:0),(Ye||e.manual)&&j(_.L),M}let ee=L=>({black:[.012,.012,.014],blue:[.008,.03,.115],green:[.006,.055,.03],burgundy:[.09,.006,.015],white:[.1,.1,.105],silver:[.09,.092,.1],slate:[.035,.037,.042],ice:[.03,.075,.1],turquoise:[.008,.085,.08],champagne:[.095,.062,.022],salmon:[.12,.04,.022],pink:[.12,.045,.06]})[L],B={green:[.05,.95,.34],blue:[.03,.36,1]};function j(L){let K=1-L;p.light(L);let ie=B[M.glow];for(let z of[l.lume,p.M.lume])z.emissive.setRGB(.1*L+ie[0]*K,.12*L+ie[1]*K,.09*L+ie[2]*K),z.emissiveIntensity=1+K*.7;r.intensity=1.7*L,s.environmentIntensity=.03+.97*L}function ne(){let L=t.getBoundingClientRect(),K=Math.max(2,Math.round(L.width)),ie=Math.max(2,Math.round(L.height));K===_.w&&ie===_.h||(_.w=K,_.h=ie,n.setPixelRatio(se),n.setSize(K,ie,!1),a.aspect=K/ie,a.updateProjectionMatrix())}let le={n:0,ema:.016,lvl:0,run:0},se=Math.min(devicePixelRatio||1,e.maxDpr||2),oe=new $;function Z(){let L=Math.tan(a.fov*Math.PI/360),K=L*a.aspect;return Math.max(1.78/L,1.5/K)}function q(){let L=Math.tan(a.fov*Math.PI/360),K=L*a.aspect,ie=0;for(let z of p.parts){if(z.id==="strap")continue;oe.set(0,0,0),z.g.localToWorld(oe);let k=z.id==="case"?1.4:z.R;ie=Math.max(ie,(Math.abs(oe.x)+k*(.55+.45*Math.abs(Math.cos(_.yaw))))/K+oe.z,(Math.abs(oe.y)+k*1.2)/L+oe.z)}return ie}let fe=29.530588853,ve=L=>((L.getTime()-Date.UTC(2e3,0,6,18,14))/864e5%fe+fe)%fe,ae=0,te=performance.now();function Y(L,K){let ie=K?0:Math.max(0,(L-ae)/1e3||0),z=Math.min(.05,ie);ae=Math.max(ae,L),_.hold||ne(),le.run=ie>.1?le.run+1:0,ie>0&&ie<.5&&(ie<=.1||le.run>40)&&(le.n++,le.ema+=(ie-le.ema)*.05,le.n>150&&le.ema>.042&&le.lvl<3&&(le.lvl++,le.n=0,le.lvl===1&&v?(v.remove(),v=E=null):le.lvl===2?(r.shadow.mapSize.set(1024,1024),r.shadow.map&&(r.shadow.map.dispose(),r.shadow.map=null)):(se=Math.max(Math.min(1,se),se*.7),_.w=-1,ne())));let k=Me=>z?1-Math.exp(-z*Me):1,ge=(L-te)/1e3;_.drag||(_.idle+=z,_.v.yaw+=_.vy*z,_.vy*=Math.exp(-z*2.6)),_.spin&&!_.drag&&(_.v.yaw+=z*.55);let G=!u&&!_.spin&&!e.manual?Math.min(1,Math.max(0,_.idle-3)/3):0,qe=k(_.drag?30:3.6),et=_.yaw,Ye=_.v.z*_.zoom;_.yaw+=(_.v.yaw+G*.11*Math.sin(ge*.5)-_.yaw)*qe,_.pitch+=(_.v.pitch+G*.04*Math.sin(ge*.37)-_.pitch)*qe;let be=k(3.4);_.z+=(Ye-_.z)*be,_.x+=(_.v.x-_.x)*be,_.y+=(_.v.y-_.y)*be,_.e+=(_.eT-_.e)*k(2.8),_.L+=(_.LT-_.L)*k(3.5),_.rv+=(-7*Math.sin(_.rot-Math.PI)-1.1*_.rv)*z+(_.yaw-et)*5,_.rot+=_.rv*z,_.px+=(_.hx-_.px)*k(5),_.py+=(_.hy-_.py)*k(5);let dt=k(6);for(let[Me,pe]of m)Me.color.lerp(pe.c,dt),Me.roughness+=(pe.r-Me.roughness)*dt,Me.metalness+=(pe.m-Me.metalness)*dt,Me.clearcoat!==void 0&&pe.cc!==void 0&&(Me.clearcoat=pe.cc);j(_.L),v&&(v.style.opacity=_.L>.995?"":String(.42+.55*(1-_.L))),o.rotation.set(_.pitch+_.py*.05,_.yaw+_.px*.08,-.06*(1-_.e)*Math.cos(_.yaw),"XYZ"),p.setExplode(_.e);for(let Me of["bezel","dial","hands","strap"]){if(g[Me]===void 0)continue;g[Me]+=z/.75;let pe=Math.max(0,g[Me]),xe=pe>=1?0:(1-pe)*(1-pe)*(1-pe)*Math.cos(pe*5);if(Me==="strap")p.byId.strap.halves.forEach(([Ce,Fe])=>{Ce.position.y+=Fe*.5*xe});else{let Ce={bezel:.34,dial:.42,hands:.62}[Me];if(p.byId[Me].g.position.z+=Ce*xe,Me==="dial"){let Fe=p.byId.crystal.g;Fe.position.z+=Math.max(0,.5*xe)}}g[Me]>=1&&delete g[Me]}_.run&&(_.ct+=z);let Oe=e.date||new Date;p.tick(L,Oe,_.rot);let Ve=p.H,D=(Me,pe)=>{Ve[Me]&&(Ve[Me].rotation.z=pe)};if(M.arch==="chrono"||M.arch==="tourb"){_.cs=_.cs===void 0?0:_.cs;let Me=_.run?Math.floor(_.ct*8)/8:_.ct;D("s",-(Me%60)/60*Qa),D("min",-(_.ct/60%30)/30*Qa),D("hr",-(_.ct/3600%12)/12*Qa)}M.arch==="moon"&&x.g&&(x.g.rotation.z=Math.PI/2-ve(Oe)/fe*Math.PI),p.byId.case.push.forEach((Me,pe)=>{Me.userData.p=(Me.userData.p||0)*Math.exp(-z*9);let xe=Me.userData.p;Me.position.x-=xe*.05*Math.cos(Me.userData.a),Me.position.y-=xe*.05*Math.sin(Me.userData.a)});let Q=p.byId.strap.g.visible?p.M.strap.opacity:0;H.forEach(Me=>{Me===l.cB||Me===l.cP||l.dark}),p.byId.strap.g.visible=Q>.25,_.sweep*=Math.exp(-z*1.6),s.environmentRotation.set(u?0:.05*Math.sin(ge*.23),(u?0:.4*Math.sin(ge*.29)+.2*Math.sin(ge*.13))+_.sweep,0),o.updateMatrixWorld(!0);let ce=F4(_.e*1.4),we=Z()*_.z,Se=ce>.001?we+(q()*1.03-we)*ce:we;_.dist=Se;let Ae=1-ce;if(a.position.set(_.x*Ae,_.y*Ae,_.dist),a.lookAt(_.x*Ae,_.y*Ae,0),n.render(s,a),E&&!_.hold){let Me=Math.max(2,Math.round(_.w/5)),pe=Math.max(2,Math.round(_.h/5));(v.width!==Me||v.height!==pe)&&(v.width=Me,v.height=pe),E.clearRect(0,0,Me,pe),E.drawImage(t,0,0,Me,pe)}}let re=0,de=!1,A=L=>{re=requestAnimationFrame(A),!document.hidden&&_.seen&&Y(L)};function R(L){L&&!de&&!e.manual?(de=!0,ae=performance.now(),re=requestAnimationFrame(A)):!L&&de&&(de=!1,cancelAnimationFrame(re))}let S=new ms,T=new ye,P=new Map,F=0,I=0;t.addEventListener("pointerdown",L=>{if(!L.button){if(P.set(L.pointerId,[L.clientX,L.clientY]),P.size===1)F=0;else{let[K,ie]=[...P.values()];I=Math.hypot(K[0]-ie[0],K[1]-ie[1]),F=99}_.drag=!0,_.vy=0,_.idle=0,_.spin=!1,e.onSpin&&e.onSpin(!1);try{t.setPointerCapture(L.pointerId)}catch{}}}),t.addEventListener("pointermove",L=>{if(!P.has(L.pointerId)){if(L.pointerType==="mouse"){let k=t.getBoundingClientRect();_.hx=((L.clientX-k.left)/k.width-.5)*2,_.hy=((L.clientY-k.top)/k.height-.5)*2}return}let K=P.get(L.pointerId),ie=L.clientX-K[0],z=L.clientY-K[1];if(P.set(L.pointerId,[L.clientX,L.clientY]),P.size>1){let[k,ge]=[...P.values()],G=Math.hypot(k[0]-ge[0],k[1]-ge[1]);I&&O.zoom(I/G),I=G;return}F+=Math.abs(ie)+Math.abs(z),!(F<4)&&(_.v.yaw+=ie*.0085,_.vy=ie*.0085*60*.35,L.pointerType!=="touch"&&(_.v.pitch=Math.max(-.9,Math.min(1.1,_.v.pitch+z*.006))))});let N=L=>{if(!P.has(L.pointerId)||(P.delete(L.pointerId),P.size||(_.drag=!1),I=0,F>=6||L.type!=="pointerup"))return;let K=t.getBoundingClientRect();T.set((L.clientX-K.left)/K.width*2-1,-((L.clientY-K.top)/K.height)*2+1),S.setFromCamera(T,a);let ie=S.intersectObject(o,!0).find(G=>G.object.material!==l.glass&&G.object.material!==p.M.glassEdge&&!(G.object.material.transparent&&G.object.material.isMeshBasicMaterial));if(!ie)return;let z=ie.object,k=p.byId.case.push;for(;z&&z.parent!==p.root;){if(k.includes(z)){O.chrono(k.indexOf(z));return}z=z.parent}let ge=p.parts.find(G=>G.g===z);ge&&e.onPick&&e.onPick(ge.id)};["pointerup","pointercancel"].forEach(L=>t.addEventListener(L,N)),t.addEventListener("pointerleave",()=>{_.hx=_.hy=0}),"IntersectionObserver"in window&&new IntersectionObserver(L=>{_.seen=L[L.length-1].isIntersecting},{threshold:.01}).observe(t);let U=(L,K)=>{for(;K-L>Math.PI;)K-=Qa;for(;K-L<-Math.PI;)K+=Qa;return K},O={state:_,V:Rs,get build(){return M},set:W,view(L,K={}){let ie=Rs[L]||Rs.all;_.view=L,_.v={...ie,yaw:U(_.yaw,ie.yaw)},_.vy=0,_.idle=0,_.zoom=1,K.keep||(_.eT=0,e.onOpen&&e.onOpen(!1))},zoom(L){_.zoom=Math.max(.5/_.v.z*.62,Math.min(1.35/_.v.z,_.zoom*L)),_.idle=0},open(L){return _.eT=L===void 0?_.eT>.5?0:1:L?1:0,_.v={..._.eT?{...Rs.all,yaw:-1.02,pitch:.2}:Rs.all},_.v.yaw=U(_.yaw,_.v.yaw),_.zoom=1,e.onOpen&&e.onOpen(_.eT>.5),_.eT>.5},lights(L){return _.LT=L===void 0?_.LT>.5?0:1:L?1:0,_.LT>.5},spin(L){return _.spin=L===void 0?!_.spin:L,_.spin},chrono(L=0){let K=p.byId.case.push;if(K.length)return K[L]&&(K[L].userData.p=1),L===0?_.run=!_.run:(_.run=!1,_.ct=0),e.onChrono&&e.onChrono(_.run),_.run},shot(L={}){let K=L.w||1200,ie=L.h||1200,z={yaw:_.yaw,pitch:_.pitch,z:_.z,x:_.x,y:_.y,e:_.e,L:_.L,w:_.w,h:_.h,px:_.px,py:_.py,sweep:_.sweep,v:_.v,zoom:_.zoom,eT:_.eT,LT:_.LT},k={...Rs.all,...L},ge=n.getPixelRatio();for(let qe in g)delete g[qe];_.hold=!0,_.v={yaw:k.yaw,pitch:k.pitch,z:k.z,x:k.x,y:k.y},Object.assign(_,{zoom:1,px:0,py:0,e:L.e||0,eT:L.e||0,L:L.dark?0:1,LT:L.dark?0:1,sweep:L.sweep||0}),n.setPixelRatio(1),n.setSize(K,ie,!1),a.aspect=K/ie,a.updateProjectionMatrix(),Y(L.now||ae,!0);let G=document.createElement("canvas");return G.width=K,G.height=ie,G.getContext("2d").drawImage(t,0,0),Object.assign(_,z),_.hold=!1,n.setPixelRatio(ge),n.setSize(z.w,z.h,!1),a.aspect=z.w/z.h,a.updateProjectionMatrix(),Y(ae,!0),G},render(L){Y(L===void 0?performance.now():L,!0)},info(){return{calls:n.info.render.calls,tris:n.info.render.triangles,tex:n.info.memory.textures,geos:n.info.memory.geometries}},start(){R(!0)},stop(){R(!1)}};return W(e.build||{},{now:!0}),Y(performance.now(),!0),R(!0),O}var kh=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),Mr=[[0,0,.3],[4,0,.52],[9.5,1,.98],[13.5,1,1.1],[18,1,2.14],[21,1,2.26],[27,0,.3]];async function wx(i,e={}){let t=i.querySelector("canvas"),n=i.querySelector(".h3-labels"),s=new Wi({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});s.toneMapping=Ei,s.toneMappingExposure=e.exposure||1.12,document.fonts&&document.fonts.load&&await Promise.race([Promise.all([document.fonts.load("600 40px Cinzel"),document.fonts.load("600 40px Archivo")]).catch(()=>0),new Promise(ae=>setTimeout(ae,1200))]);let r=new On;r.environment=fr(s);let a=new Nt(24,1,.1,100),o=Il(),c={},l=c[e.model||"concept"]=Ma(o,e.model||"concept"),h=new St;h.add(l.root),r.add(h);let d=matchMedia("(prefers-reduced-motion:reduce)").matches,u=null,f=null;e.noGlow||(u=document.createElement("canvas"),u.className="h3-glow",u.setAttribute("aria-hidden","true"),t.after(u),f=u.getContext("2d"));let g=performance.now(),m={e:0,eT:0,yaw:.3,yawT:.3,pitch:.2,pitchT:.2,dist:9,auto:!d&&!e.manual&&e.auto!==!1,t:0,L:1,LT:1,hx:0,hy:0,px:0,py:0,kc:"steel",kd:"black",focus:null,vyaw:0,rot:Math.PI-.7,rv:0,w:1,h:1,lab:0,drag:!1,seen:!0},x=[];function p(){n.textContent="",x=l.parts.filter(ae=>ae.id!=="strap").map(ae=>{let te=document.createElement("button");return te.type="button",te.className="h3-l",te.dataset.p=ae.id,te.innerHTML="<span></span>",te.firstChild.textContent=ae.short,te.setAttribute("aria-label",ae.name),te.addEventListener("click",Y=>{Y.stopPropagation(),ve.focus(m.focus===ae.id?null:ae.id)}),n.appendChild(te),{p:ae,b:te}}),w=-1}let M=new $,w=-1;p();let v={n:0,ema:.016,lvl:0},E=Math.min(devicePixelRatio||1,e.maxDpr||2);function _(){let ae=t.getBoundingClientRect(),te=Math.max(2,Math.round(ae.width)),Y=Math.max(2,Math.round(ae.height));te===m.w&&Y===m.h||(m.w=te,m.h=Y,s.setPixelRatio(E),s.setSize(te,Y,!1),a.aspect=te/Y,a.updateProjectionMatrix())}function y(ae){let te=Math.tan(a.fov*Math.PI/360),Y=1-Math.min(.3,2*(34*m.lab)/m.h),re=te*a.aspect,de=0;for(let A of l.parts){if(A.id==="strap")continue;M.set(0,0,0),A.g.localToWorld(M);let R=A.id==="case"?1.42:A.id==="tourb"?1:A.R;de=Math.max(de,(Math.abs(M.x)+R*(.55+.45*Math.abs(Math.cos(m.yaw))))/re+M.z,(Math.abs(M.y)+R*1.34)/(te*Y)+M.z)}de*=1.04,m.dist+=(de-m.dist)*(ae?1-Math.exp(-ae*4):1),a.position.set(0,0,m.dist),a.lookAt(0,0,0)}function b(){let ae=kh((m.e-.72)/.2);if(m.lab=ae,n.style.opacity=ae,n.style.visibility=ae>.02?"visible":"hidden",ae<=.02)return;let te=m.h/2/Math.tan(a.fov*Math.PI/360),Y=x.map(R=>{M.set(R.p.anchor[0],R.p.anchor[1],0),R.p.g.localToWorld(M);let S=m.dist-M.z;return M.project(a),{l:R,x:(M.x*.5+.5)*m.w,y:(-M.y*.5+.5)*m.h,r:(R.p.id==="case"?1:R.p.R)*te/S}}).sort((R,S)=>R.x-S.x),re=1e9,de=-1e9;Y.forEach(R=>{re=Math.min(re,R.y-R.r),de=Math.max(de,R.y+R.r)}),re=Math.max(44,re-16),de=Math.min(m.h-44,de+16),w!==m.w&&(w=m.w,x.forEach(R=>{R.w=R.b.firstChild.offsetWidth||R.p.short.length*7.2+14}));let A={up:[-1e9,-1e9,-1e9],dn:[-1e9,-1e9,-1e9]};Y.forEach((R,S)=>{let T=S%2===0,P=T?"up":"dn",F=R.l.w-8,I=R.x-F/2,N=A[P],U=N.findIndex(ie=>I>ie+3);U<0&&(U=N.indexOf(Math.min(...N))),N[U]=R.x+F/2;let O=T?re-U*15:de+U*15,L=T?R.y-R.r:R.y+R.r;R.l.b.className="h3-l "+P+(m.focus===R.l.p.id?" on":""),R.l.b.style.setProperty("--len",Math.max(6,Math.abs(L-O)-2).toFixed(0)+"px");let K=Math.max(F/2+6,Math.min(m.w-F/2-6,R.x));R.l.b.firstChild.style.marginLeft=(K-R.x).toFixed(1)+"px",R.l.b.style.transform=`translate(${R.x.toFixed(1)}px,${O.toFixed(1)}px)`})}let V=0;function H(ae,te){let Y=te?0:Math.max(0,(ae-V)/1e3||0),re=Math.min(.05,Y);if(V=Math.max(V,ae),_(),v.run=Y>.1?(v.run||0)+1:0,Y>0&&Y<.5&&(Y<=.1||v.run>40)&&(v.n++,v.ema+=(Y-v.ema)*.05,v.n>180&&v.ema>.042&&v.lvl<2&&(v.lvl++,v.n=0,v.lvl===1&&u?(u.remove(),u=f=null):(E=Math.max(Math.min(1,E),E*.7),m.w=-1,_()))),m.auto&&!te){m.t=(m.t+re)%Mr[Mr.length-1][0];let P=0;for(;P<Mr.length-2&&m.t>Mr[P+1][0];)P++;let F=Mr[P],I=Mr[P+1],N=kh((m.t-F[0])/(I[0]-F[0]));m.eT=F[1]+(I[1]-F[1])*N,m.yawT=F[2]+(I[2]-F[2])*N,m.pitchT=.2}let de=re?1-Math.exp(-re*(m.auto?9:6)):1,A=m.yaw;m.drag||(m.auto||(m.yawT+=m.vyaw*re,m.vyaw*=Math.exp(-re*2.4)),m.yaw+=(m.yawT-m.yaw)*de,m.pitch+=(m.pitchT-m.pitch)*de),m.e+=(m.eT-m.e)*(re?1-Math.exp(-re*(m.auto?12:3.2)):1);let R=m.yaw-A;m.rv+=(-7*Math.sin(m.rot-Math.PI)-1.1*m.rv)*re+R*5,m.rot+=m.rv*re;for(let P of l.parts){let F=m.focus===P.id?1:0;P.lift+=(F-P.lift)*(re?1-Math.exp(-re*7):1)}let S=re?1-Math.exp(-re*5):1;m.px+=(m.hx-m.px)*S,m.py+=(m.hy-m.py)*S,m.L+=(m.LT-m.L)*(re?1-Math.exp(-re*3.5):1),r.environmentIntensity=.035+.965*m.L,l.light(m.L),u&&(u.style.opacity=m.L>.995?"":String(.42+.55*(1-m.L))),h.rotation.set(m.pitch+m.py*.07,m.yaw+m.px*.13,-.1*(1-m.e),"XYZ"),l.blend(re?1-Math.exp(-re*5):1),l.setExplode(m.e),l.tick(ae,e.date,m.rot);let T=(ae-g)/1e3;if(d||r.environmentRotation.set(.05*Math.sin(T*.23),.55*Math.sin(T*.31)+.25*Math.sin(T*.13),0),h.updateMatrixWorld(!0),y(re),b(),s.render(r,a),f){let P=Math.max(2,Math.round(m.w/5)),F=Math.max(2,Math.round(m.h/5));(u.width!==P||u.height!==F)&&(u.width=P,u.height=F),f.clearRect(0,0,P,F),f.drawImage(t,0,0,P,F)}e.onState&&e.onState(m)}let W=0,ee=!1,B=ae=>{W=requestAnimationFrame(B),!document.hidden&&m.seen&&H(ae)};function j(ae){ae&&!ee&&!e.manual?(ee=!0,V=performance.now(),W=requestAnimationFrame(B)):!ae&&ee&&(ee=!1,cancelAnimationFrame(W))}let ne=0,le=0,se=0,oe=null,Z=new ms,q=new ye;t.addEventListener("pointerdown",ae=>{if(!ae.button){oe=ae.pointerId,ne=ae.clientX,le=ae.clientY,se=0,m.drag=!0,m.vyaw=0,m.auto&&(m.auto=!1);try{t.setPointerCapture(oe)}catch{}}}),t.addEventListener("pointermove",ae=>{if(!m.drag||ae.pointerId!==oe)return;let te=ae.clientX-ne,Y=ae.clientY-le;ne=ae.clientX,le=ae.clientY,se+=Math.abs(te)+Math.abs(Y),se>6&&(m.turned=!0),m.yaw+=te*.0085,m.yawT=m.yaw,m.vyaw=te*.0085*60*.5,ae.pointerType!=="touch"&&(m.pitch=Math.max(-.7,Math.min(.9,m.pitch+Y*.005)),m.pitchT=m.pitch)});let fe=ae=>{if(!(!m.drag||ae.pointerId!==void 0&&ae.pointerId!==oe)&&(m.drag=!1,se<6&&ae.type==="pointerup")){let te=t.getBoundingClientRect();q.set((ae.clientX-te.left)/te.width*2-1,-((ae.clientY-te.top)/te.height)*2+1),Z.setFromCamera(q,a);let Y=Z.intersectObject(h,!0).find(de=>!de.object.material.transparent),re=null;if(Y){let de=Y.object;for(;de&&de.parent!==l.root;)de=de.parent;let A=l.parts.find(R=>R.g===de);A&&A.id!=="strap"&&(re=A.id)}ve.focus(re&&re!==m.focus?re:null,!0)}};t.addEventListener("pointermove",ae=>{if(m.drag||ae.pointerType!=="mouse")return;let te=t.getBoundingClientRect();m.hx=((ae.clientX-te.left)/te.width-.5)*2,m.hy=((ae.clientY-te.top)/te.height-.5)*2}),t.addEventListener("pointerleave",()=>{m.hx=m.hy=0}),t.addEventListener("pointerup",fe),t.addEventListener("pointercancel",fe),t.addEventListener("lostpointercapture",fe),"IntersectionObserver"in window&&new IntersectionObserver(ae=>{m.seen=ae[0].isIntersecting},{threshold:.02}).observe(t),"ResizeObserver"in window&&new ResizeObserver(()=>{e.manual||_()}).observe(t);let ve={get count(){return l.count()},get model(){return l.model},state:m,setModel(ae){ae!==l.model&&(h.remove(l.root),l=c[ae]||(c[ae]=Ma(o,ae)),h.add(l.root),l.setCase(m.kc),l.setDial(m.kd),l.blend(1),m.focus=null,e.onFocus&&e.onFocus(null),p(),e.onModel&&e.onModel(ae,l.count()))},lights(ae){return m.LT=ae===void 0?m.LT>.5?0:1:ae?1:0,m.LT>.5},scrub(ae,te){m.auto=!1,m.e=m.eT=Math.max(0,Math.min(1,ae)),!m.turned&&te!==void 0&&(m.yawT=te,m.pitchT=.2,m.vyaw=0)},unturn(){m.turned=!1},explode(ae){m.auto=!1,m.eT=Math.max(0,Math.min(1,ae)),m.turned||(m.yawT=.42+.56*kh(m.eT),m.pitchT=.2,m.vyaw=0),ae<.6&&m.focus&&ve.focus(null)},play(ae){if(m.auto=ae===void 0?!m.auto:!!ae,m.auto){for(m.turned=!1,m.focus&&ve.focus(null),m.t=m.e>.5?21:0;m.yaw>Math.PI;)m.yaw-=2*Math.PI;for(;m.yaw<-Math.PI;)m.yaw+=2*Math.PI}},focus(ae,te){m.focus=ae,ae&&(m.auto=!1,m.eT<.9&&(m.eT=1,m.turned||(m.yawT=.98,m.pitchT=.2,m.vyaw=0))),e.onFocus&&e.onFocus(ae?l.byId[ae]:null)},setCase(ae){m.kc=ae,l.setCase(ae)},setDial(ae){m.kd=ae,l.setDial(ae)},set(ae){Object.assign(m,ae),ae.e!==void 0&&(m.eT=ae.e),ae.yaw!==void 0&&(m.yawT=ae.yaw),ae.pitch!==void 0&&(m.pitchT=ae.pitch)},render(ae){H(ae===void 0?performance.now():ae,!0)},info(){return{calls:s.info.render.calls,tris:s.info.render.triangles,geos:s.info.memory.geometries,tex:s.info.memory.textures}},shot(ae="image/png",te){return H(performance.now(),!0),t.toDataURL(ae,te)},stop(){j(!1)},start(){j(!0)}};return H(performance.now(),!0),j(!0),ve}export{$i as CARDS,Pl as CASES,Hl as DIALS,wx as mount,O4 as mountBuilder,u4 as mountCards};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
