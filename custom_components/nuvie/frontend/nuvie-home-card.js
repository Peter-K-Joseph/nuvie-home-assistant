/* Nuvie home card - built from integrations/home-assistant/card/src (three.js, MIT) */
var Si={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,Rc=1,vd=2;var Gr=1,pa=2,On=3,wn=0,Ne=1,qe=2,si=0,Fi=1,Os=2,Ic=3,Pc=4,_d=5,gi=100,yd=101,bd=102,Md=103,wd=104,Sd=200,Ed=201,Ad=202,Td=203,Go=204,Wo=205,Cd=206,Rd=207,Id=208,Pd=209,Ld=210,Dd=211,Nd=212,Ud=213,kd=214,ma=0,ga=1,xa=2,zi=3,va=4,_a=5,ya=6,ba=7,Lc=0,Od=1,Fd=2,ri=0,zd=1,Bd=2,Hd=3,Vd=4,Gd=5,Wd=6,Ma=7,gc="attached",Xd="detached",Dc=300,ji=301,Ji=302,wa=303,Sa=304,Wr=306,xi=1e3,Cn=1001,As=1002,Le=1003,Ea=1004;var Qi=1005;var Ge=1006,Fs=1007;var An=1008;var Fn=1009,Nc=1010,Uc=1011,zs=1012,Aa=1013,Ai=1014,pn=1015,Bs=1016,Ta=1017,Ca=1018,ts=1020,kc=35902,Oc=1021,Fc=1022,nn=1023,zc=1024,Bc=1025,Oi=1026,Bi=1027,Ra=1028,Ia=1029,Hc=1030,Pa=1031;var La=1033,Xr=33776,qr=33777,Yr=33778,$r=33779,Da=35840,Na=35841,Ua=35842,ka=35843,Oa=36196,Fa=37492,za=37496,Ba=37808,Ha=37809,Va=37810,Ga=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,$a=37816,Ka=37817,Za=37818,ja=37819,Ja=37820,Qa=37821,Kr=36492,tl=36494,el=36495,Vc=36283,nl=36284,il=36285,sl=36286;var Hi=2300,Vi=2301,Vo=2302,xc=2400,vc=2401,_c=2402,qd=2500;var Gc=0,Zr=1,Hs=2,Yd=3200,$d=3201;var Wc=0,Kd=1,oi="",ue="srgb",De="srgb-linear",cr="linear",te="srgb";var ki=7680;var yc=519,Zd=512,jd=513,Jd=514,Xc=515,Qd=516,tf=517,ef=518,nf=519,Xo=35044;var qc="300 es",Rn=2e3,hr=2001,In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Iu=1234567,ws=Math.PI/180,Gi=180/Math.PI;function hn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[s&255]+ke[s>>8&255]+ke[s>>16&255]+ke[s>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Nt(s,t,e){return Math.max(t,Math.min(e,s))}function Yc(s,t){return(s%t+t)%t}function lm(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function cm(s,t,e){return s!==t?(e-s)/(t-s):0}function or(s,t,e){return(1-e)*s+e*t}function hm(s,t,e,n){return or(s,t,1-Math.exp(-e*n))}function um(s,t=1){return t-Math.abs(Yc(s,t*2)-t)}function dm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function fm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function pm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function mm(s,t){return s+Math.random()*(t-s)}function gm(s){return s*(.5-Math.random())}function xm(s){s!==void 0&&(Iu=s);let t=Iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vm(s){return s*ws}function _m(s){return s*Gi}function ym(s){return(s&s-1)===0&&s!==0}function bm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Mm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wm(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var jr={DEG2RAD:ws,RAD2DEG:Gi,generateUUID:hn,clamp:Nt,euclideanModulo:Yc,mapLinear:lm,inverseLerp:cm,lerp:or,damp:hm,pingpong:um,smoothstep:dm,smootherstep:fm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:xm,degToRad:vm,radToDeg:_m,isPowerOfTwo:ym,ceilPowerOfTwo:bm,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:wm,normalize:Qt,denormalize:Mn},et=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Nt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],S=i[1],M=i[4],v=i[7],C=i[2],R=i[5],I=i[8];return r[0]=o*x+a*S+l*C,r[3]=o*m+a*M+l*R,r[6]=o*p+a*v+l*I,r[1]=c*x+h*S+u*C,r[4]=c*m+h*M+u*R,r[7]=c*p+h*v+u*I,r[2]=d*x+f*S+g*C,r[5]=d*m+f*M+g*R,r[8]=d*p+f*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Hl.makeScale(t,e)),this}rotate(t){return this.premultiply(Hl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new Pt;function $c(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ts(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sf(){let s=Ts("canvas");return s.style.display="block",s}var Pu={};function es(s){s in Pu||(Pu[s]=!0,console.warn(s))}function rf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function of(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function af(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Lu=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let s={enabled:!0,workingColorSpace:De,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===te&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===te&&(i.r=Ss(i.r),i.g=Ss(i.g),i.b=Ss(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?cr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[De]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:t,whitePoint:n,transfer:te,toXYZ:Lu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),s}var Bt=Sm();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var cs,qo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{cs===void 0&&(cs=Ts("canvas")),cs.width=t.width,cs.height=t.height;let n=cs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=cs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ts("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Em=0,ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=hn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Vl(i[o].image)):r.push(Vl(i[o]))}else r=Vl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Vl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Am=0,we=class s extends In{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Cn,i=Cn,r=Ge,o=An,a=nn,l=Fn,c=s.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=hn(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case As:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case As:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};we.DEFAULT_IMAGE=null;we.DEFAULT_MAPPING=Dc;we.DEFAULT_ANISOTROPY=1;var $t=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,C=(p+1)/2,R=(h+d)/4,I=(u+x)/4,N=(g+m)/4;return M>v&&M>C?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=R/n,r=I/n):v>C?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=R/i,r=N/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=I/r,i=N/r),this.set(n,i,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this.z=Nt(this.z,t.z,e.z),this.w=Nt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this.z=Nt(this.z,t,e),this.w=Nt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yo=class extends In{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $t(0,0,t,e),this.scissorTest=!1,this.viewport=new $t(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new we(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ur(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends we{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $o=class extends we{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var We=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let C=Math.sqrt(M),R=Math.atan2(C,p*S);m=Math.sin(m*R)/C,a=Math.sin(a*R)/C}let v=a*S;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this.z=Nt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this.z=Nt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Gl.copy(this).projectOnVector(t),this.sub(Gl)}reflect(t){return this.sub(Gl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Nt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gl=new A,Nu=new We,Re=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),fo.subVectors(this.max,Js),hs.subVectors(t.a,Js),us.subVectors(t.b,Js),ds.subVectors(t.c,Js),hi.subVectors(us,hs),ui.subVectors(ds,us),Li.subVectors(hs,ds);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Li.z,Li.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Li.z,0,-Li.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Li.y,Li.x,0];return!Wl(e,hs,us,ds,fo)||(e=[1,0,0,0,1,0,0,0,1],!Wl(e,hs,us,ds,fo))?!1:(po.crossVectors(hi,ui),e=[po.x,po.y,po.z],Wl(e,hs,us,ds,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vn=[new A,new A,new A,new A,new A,new A,new A,new A],_n=new A,uo=new Re,hs=new A,us=new A,ds=new A,hi=new A,ui=new A,Li=new A,Js=new A,fo=new A,po=new A,Di=new A;function Wl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Di.fromArray(s,r);let a=i.x*Math.abs(Di.x)+i.y*Math.abs(Di.y)+i.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tm=new Re,Qs=new A,Xl=new A,Fe=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Xl)),this.expandByPoint(Qs.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new A,ql=new A,mo=new A,di=new A,Yl=new A,go=new A,$l=new A,jn=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ql.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),di.copy(this.origin).sub(ql);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mo),a=di.dot(this.direction),l=-di.dot(mo),c=di.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ql).addScaledVector(mo,d),f}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,r){Yl.subVectors(e,t),go.subVectors(n,t),$l.crossVectors(Yl,go);let o=this.direction.dot($l),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);let l=a*this.direction.dot(go.crossVectors(di,go));if(l<0)return null;let c=a*this.direction.dot(Yl.cross(di));if(c<0||l+c>o)return null;let h=-a*di.dot($l);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Rm)}lookAt(t,e,n){let i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),fi.crossVectors(n,Je),fi.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),fi.crossVectors(n,Je)),fi.normalize(),xo.crossVectors(Je,fi),i[0]=fi.x,i[4]=xo.x,i[8]=Je.x,i[1]=fi.y,i[5]=xo.y,i[9]=Je.y,i[2]=fi.z,i[6]=xo.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],M=n[7],v=n[11],C=n[15],R=i[0],I=i[4],N=i[8],y=i[12],_=i[1],T=i[5],B=i[9],O=i[13],V=i[2],Y=i[6],G=i[10],j=i[14],H=i[3],nt=i[7],ut=i[11],_t=i[15];return r[0]=o*R+a*_+l*V+c*H,r[4]=o*I+a*T+l*Y+c*nt,r[8]=o*N+a*B+l*G+c*ut,r[12]=o*y+a*O+l*j+c*_t,r[1]=h*R+u*_+d*V+f*H,r[5]=h*I+u*T+d*Y+f*nt,r[9]=h*N+u*B+d*G+f*ut,r[13]=h*y+u*O+d*j+f*_t,r[2]=g*R+x*_+m*V+p*H,r[6]=g*I+x*T+m*Y+p*nt,r[10]=g*N+x*B+m*G+p*ut,r[14]=g*y+x*O+m*j+p*_t,r[3]=S*R+M*_+v*V+C*H,r[7]=S*I+M*T+v*Y+C*nt,r[11]=S*N+M*B+v*G+C*ut,r[15]=S*y+M*O+v*j+C*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,M=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,C=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,R=e*S+n*M+i*v+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=S*I,t[1]=(x*d*r-u*m*r-x*i*f+n*m*f+u*i*p-n*d*p)*I,t[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*I,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*I,t[4]=M*I,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*I,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*p-e*l*p)*I,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*f+e*l*f)*I,t[8]=v*I,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*I,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*I,t[12]=C*I,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*I,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*I,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*I,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,M=l*h,v=l*u,C=n.x,R=n.y,I=n.z;return i[0]=(1-(x+p))*C,i[1]=(f+v)*C,i[2]=(g-M)*C,i[3]=0,i[4]=(f-v)*R,i[5]=(1-(d+p))*R,i[6]=(m+S)*R,i[7]=0,i[8]=(g+M)*I,i[9]=(m-S)*I,i[10]=(1-(d+x))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=fs.set(i[0],i[1],i[2]).length(),o=fs.set(i[4],i[5],i[6]).length(),a=fs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],yn.copy(this);let c=1/r,h=1/o,u=1/a;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Rn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(a===Rn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===hr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Rn){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(o-r),d=(e+t)*c,f=(n+i)*h,g,x;if(a===Rn)g=(o+r)*u,x=-2*u;else if(a===hr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fs=new A,yn=new Ct,Cm=new A(0,0,0),Rm=new A(1,1,1),fi=new A,xo=new A,Je=new A,Uu=new Ct,ku=new We,Sn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Im=0,Ou=new A,ps=new We,Wn=new Ct,vo=new A,tr=new A,Pm=new A,Lm=new We,Fu=new A(1,0,0),zu=new A(0,1,0),Bu=new A(0,0,1),Hu={type:"added"},Dm={type:"removed"},ms={type:"childadded",child:null},Kl={type:"childremoved",child:null},le=class s extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new Sn,n=new We,i=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ct},normalMatrix:{value:new Pt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Fu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(tr,vo,this.up):Wn.lookAt(vo,tr,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),ps.setFromRotationMatrix(Wn),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dm),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,Pm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Lm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};le.DEFAULT_UP=new A(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new A,Xn=new A,Zl=new A,qn=new A,gs=new A,xs=new A,Vu=new A,jl=new A,Jl=new A,Ql=new A,tc=new $t,ec=new $t,nc=new $t,$n=class s{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){bn.subVectors(i,e),Xn.subVectors(n,e),Zl.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(Xn),l=bn.dot(Zl),c=Xn.dot(Xn),h=Xn.dot(Zl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(tc,r.x),o.addScaledVector(ec,r.y),o.addScaledVector(nc,r.z),o}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Xn.subVectors(t,e),bn.cross(Xn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;gs.subVectors(i,n),xs.subVectors(r,n),jl.subVectors(t,n);let l=gs.dot(jl),c=xs.dot(jl);if(l<=0&&c<=0)return e.copy(n);Jl.subVectors(t,i);let h=gs.dot(Jl),u=xs.dot(Jl);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(gs,o);Ql.subVectors(t,r);let f=gs.dot(Ql),g=xs.dot(Ql);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(xs,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Vu.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Vu,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(gs,o).addScaledVector(xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function ic(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Bt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Bt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Bt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Bt.workingColorSpace){if(t=Yc(t,1),e=Nt(e,0,1),n=Nt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ic(o,r,t+1/3),this.g=ic(o,r,t),this.b=ic(o,r,t-1/3)}return Bt.toWorkingColorSpace(this,i),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return Bt.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Nt(Oe.r*255,0,255))*65536+Math.round(Nt(Oe.g*255,0,255))*256+Math.round(Nt(Oe.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Bt.workingColorSpace){Bt.fromWorkingColorSpace(Oe.copy(this),e);let n=Oe.r,i=Oe.g,r=Oe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Bt.workingColorSpace){return Bt.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=ue){Bt.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,i=Oe.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(_o);let n=or(pi.h,_o.h,e),i=or(pi.s,_o.s,e),r=or(pi.l,_o.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new vt;vt.NAMES=lf;var Nm=0,Xe=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=hn(),this.name="",this.type="Material",this.blending=Fi,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Wo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Wo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ve=class extends Xe{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new A,yo=new et,re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xo,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)yo.fromBufferAttribute(this,e),yo.applyMatrix3(t),this.setXY(e,yo.x,yo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xo&&(t.usage=this.usage),t}};var pr=class extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var mr=class extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Um=0,ln=new Ct,sc=new le,vs=new A,Qe=new Re,er=new Re,Ce=new A,ge=class s extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($c(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return sc.lookAt(t),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Re);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];er.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(Qe.min,er.min),Qe.expandByPoint(Ce),Ce.addVectors(Qe.max,er.max),Qe.expandByPoint(Ce)):(Qe.expandByPoint(er.min),Qe.expandByPoint(er.max))}Qe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(t,c),Ce.add(vs)),i=Math.max(i,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new A,l[N]=new A;let c=new A,h=new A,u=new A,d=new et,f=new et,g=new et,x=new A,m=new A;function p(N,y,_){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,N),f.fromBufferAttribute(r,y),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),a[N].add(x),a[y].add(x),a[_].add(x),l[N].add(m),l[y].add(m),l[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let N=0,y=S.length;N<y;++N){let _=S[N],T=_.start,B=_.count;for(let O=T,V=T+B;O<V;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new A,v=new A,C=new A,R=new A;function I(N){C.fromBufferAttribute(i,N),R.copy(C);let y=a[N];M.copy(y),M.sub(C.multiplyScalar(C.dot(y))).normalize(),v.crossVectors(R,y);let T=v.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,T)}for(let N=0,y=S.length;N<y;++N){let _=S[N],T=_.start,B=_.count;for(let O=T,V=T+B;O<V;O+=3)I(t.getX(O+0)),I(t.getX(O+1)),I(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gu=new Ct,Ni=new jn,bo=new Fe,Wu=new A,Mo=new A,wo=new A,So=new A,rc=new A,Eo=new A,Xu=new A,Ao=new A,Lt=class extends le{constructor(t=new ge,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(rc.fromBufferAttribute(u,t),o?Eo.addScaledVector(rc,h):Eo.addScaledVector(rc.sub(e),h))}e.add(Eo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(bo.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(bo,Wu)===null||Ni.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Gu.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,C=M;v<C;v+=3){let R=a.getX(v),I=a.getX(v+1),N=a.getX(v+2);i=To(this,p,t,n,c,h,u,R,I,N),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);i=To(this,o,t,n,c,h,u,S,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,C=M;v<C;v+=3){let R=v,I=v+1,N=v+2;i=To(this,p,t,n,c,h,u,R,I,N),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let S=m,M=m+1,v=m+2;i=To(this,o,t,n,c,h,u,S,M,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function km(s,t,e,n,i,r,o,a){let l;if(t.side===Ne?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===wn,a),l===null)return null;Ao.copy(a),Ao.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ao);return c<e.near||c>e.far?null:{distance:c,point:Ao.clone(),object:s}}function To(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Mo),s.getVertexPosition(l,wo),s.getVertexPosition(c,So);let h=km(s,t,e,n,Mo,wo,So,Xu);if(h){let u=new A;$n.getBarycoord(Xu,Mo,wo,So,u),i&&(h.uv=$n.getInterpolatedAttribute(i,a,l,c,u,new et)),r&&(h.uv1=$n.getInterpolatedAttribute(r,a,l,c,u,new et)),o&&(h.normal=$n.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};$n.getNormal(Mo,wo,So,d.normal),h.face=d,h.barycoord=u}return h}var vi=class s extends ge{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function g(x,m,p,S,M,v,C,R,I,N,y){let _=v/I,T=C/N,B=v/2,O=C/2,V=R/2,Y=I+1,G=N+1,j=0,H=0,nt=new A;for(let ut=0;ut<G;ut++){let _t=ut*T-O;for(let Ot=0;Ot<Y;Ot++){let ne=Ot*_-B;nt[x]=ne*S,nt[m]=_t*M,nt[p]=V,c.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[p]=R>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(Ot/I),u.push(1-ut/N),j+=1}}for(let ut=0;ut<N;ut++)for(let _t=0;_t<I;_t++){let Ot=d+_t+Y*ut,ne=d+_t+Y*(ut+1),q=d+(_t+1)+Y*(ut+1),tt=d+(_t+1)+Y*ut;l.push(Ot,ne,tt),l.push(ne,q,tt),H+=6}a.addGroup(f,H,y),f+=H,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ns(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ze(s){let t={};for(let e=0;e<s.length;e++){let n=ns(s[e]);for(let i in n)t[i]=n[i]}return t}function Om(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Kc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Bt.workingColorSpace}var cf={clone:ns,merge:ze},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends Xe{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=zm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},gr=class extends le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Rn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new A,qu=new et,Yu=new et,Me=class extends gr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,qu,Yu),e.subVectors(Yu,qu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ws*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_s=-90,ys=1,Ko=class extends le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Me(_s,ys,t,e);i.layers=this.layers,this.add(i);let r=new Me(_s,ys,t,e);r.layers=this.layers,this.add(r);let o=new Me(_s,ys,t,e);o.layers=this.layers,this.add(o);let a=new Me(_s,ys,t,e);a.layers=this.layers,this.add(a);let l=new Me(_s,ys,t,e);l.layers=this.layers,this.add(l);let c=new Me(_s,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xr=class extends we{constructor(t,e,n,i,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ji,super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zo=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ge}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vi(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:si});r.uniforms.tEquirect.value=e;let o=new Lt(i,r),a=e.minFilter;return e.minFilter===An&&(e.minFilter=Ge),new Ko(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Cs=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new vt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _i=class extends le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xo,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ve=new A,Is=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var $u=new A,Ku=new $t,Zu=new $t,Bm=new A,ju=new Ct,Co=new A,oc=new Fe,Ju=new Ct,ac=new jn,vr=class extends Lt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gc,this.bindMatrix=new Ct,this.bindMatrixInverse=new Ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Re),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fe),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Co),this.boundingSphere.expandByPoint(Co)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(i),t.ray.intersectsSphere(oc)!==!1&&(Ju.copy(i).invert(),ac.copy(t.ray).applyMatrix4(Ju),!(this.boundingBox!==null&&ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ac)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new $t,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Ku.fromBufferAttribute(i.attributes.skinIndex,t),Zu.fromBufferAttribute(i.attributes.skinWeight,t),$u.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Zu.getComponent(r);if(o!==0){let a=Ku.getComponent(r);ju.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Bm.copy($u).applyMatrix4(ju),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ps=class extends le{constructor(){super(),this.isBone=!0,this.type="Bone"}},_r=class extends we{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Le,h=Le,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qu=new Ct,Hm=new Ct,yr=class s{constructor(t=[],e=[]){this.uuid=hn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ct)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Ct;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Hm;Qu.multiplyMatrices(a,e[r]),Qu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new _r(e,t,t,nn,pn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ps),this.bones.push(o),this.boneInverses.push(new Ct().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},yi=class extends re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bs=new Ct,td=new Ct,Ro=[],ed=new Re,Vm=new Ct,nr=new Lt,ir=new Fe,br=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Re),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),ed.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fe),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),ir.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,bs),td.multiplyMatrices(n,bs),nr.matrixWorld=td,nr.raycast(t,Ro);for(let o=0,a=Ro.length;o<a;o++){let l=Ro[o];l.instanceId=r,l.object=this,e.push(l)}Ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new _r(new Float32Array(i*this.count),i,this.count,Ra,pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},lc=new A,Gm=new A,Wm=new Pt,cn=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=lc.subVectors(n,e).cross(Gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(lc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wm.getNormalMatrix(t),i=this.coplanarPoint(lc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Fe,Io=new A,Ls=class{constructor(t=new cn,e=new cn,n=new cn,i=new cn,r=new cn,o=new cn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],S=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,m-f,v-p).normalize(),n[1].setComponents(l+r,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+h,m+g,v+S).normalize(),n[3].setComponents(l-o,d-h,m-g,v-S).normalize(),n[4].setComponents(l-a,d-u,m-x,v-M).normalize(),e===Rn)n[5].setComponents(l+a,d+u,m+x,v+M).normalize();else if(e===hr)n[5].setComponents(a,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Io.x=i.normal.x>0?t.max.x:t.min.x,Io.y=i.normal.y>0?t.max.y:t.min.y,Io.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var un=class extends Xe{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jo=new A,Jo=new A,nd=new Ct,sr=new jn,Po=new Fe,cc=new A,id=new A,Wi=class extends le{constructor(t=new ge,e=new un){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)jo.fromBufferAttribute(e,i-1),Jo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=jo.distanceTo(Jo);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(i),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;nd.copy(i).invert(),sr.copy(t.ray).applyMatrix4(nd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),S=h.getX(x+1),M=Lo(this,t,sr,l,p,S);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Lo(this,t,sr,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Lo(this,t,sr,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Lo(this,t,sr,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lo(s,t,e,n,i,r){let o=s.geometry.attributes.position;if(jo.fromBufferAttribute(o,i),Jo.fromBufferAttribute(o,r),e.distanceSqToSegment(jo,Jo,cc,id)>n)return;cc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(cc);if(!(l<t.near||l>t.far))return{distance:l,point:id.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var sd=new A,rd=new A,dn=class extends Wi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)sd.fromBufferAttribute(e,i),rd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sd.distanceTo(rd);t.setAttribute("lineDistance",new fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Mr=class extends Wi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Ds=class extends Xe{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},od=new Ct,bc=new jn,Do=new Fe,No=new A,wr=class extends le{constructor(t=new ge,e=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(i),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;od.copy(i).invert(),bc.copy(t.ray).applyMatrix4(od);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);No.fromBufferAttribute(u,m),ad(No,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)No.fromBufferAttribute(u,g),ad(No,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ad(s,t,e,n,i,r,o){let a=bc.distanceSqToPoint(s);if(a<e){let l=new A;bc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _e=class extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Xi=class extends we{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sr=class extends we{constructor(t,e,n,i,r,o,a,l,c,h=Oi){if(h!==Oi&&h!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Oi&&(n=Ai),n===void 0&&h===Bi&&(n=ts),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Le,this.minFilter=l!==void 0?l:Le,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new et:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new A,i=[],r=[],o=[],a=new A,l=new Ct;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Nt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Nt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ns=class extends tn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new et){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qo=class extends Ns{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Uo=new A,hc=new Zc,uc=new Zc,dc=new Zc,ta=class extends tn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Uo.subVectors(i[0],i[1]).add(i[0]),c=Uo);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Uo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Uo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),hc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),uc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),dc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),uc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),dc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(hc.calc(l),uc.calc(l),dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ld(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Xm(s,t){let e=1-s;return e*e*t}function qm(s,t){return 2*(1-s)*s*t}function Ym(s,t){return s*s*t}function ar(s,t,e,n){return Xm(s,t)+qm(s,e)+Ym(s,n)}function $m(s,t){let e=1-s;return e*e*e*t}function Km(s,t){let e=1-s;return 3*e*e*s*t}function Zm(s,t){return 3*(1-s)*s*s*t}function jm(s,t){return s*s*s*t}function lr(s,t,e,n,i){return $m(s,t)+Km(s,e)+Zm(s,n)+jm(s,i)}var Er=class extends tn{constructor(t=new et,e=new et,n=new et,i=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new et){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(t,i.x,r.x,o.x,a.x),lr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ea=class extends tn{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(lr(t,i.x,r.x,o.x,a.x),lr(t,i.y,r.y,o.y,a.y),lr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ar=class extends tn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends tn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends tn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ar(t,i.x,r.x,o.x),ar(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends tn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(ar(t,i.x,r.x,o.x),ar(t,i.y,r.y,o.y),ar(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ld(a,l.x,c.x,h.x,u.x),ld(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new et().fromArray(i))}return this}},cd=Object.freeze({__proto__:null,ArcCurve:Qo,CatmullRomCurve3:ta,CubicBezierCurve:Er,CubicBezierCurve3:ea,EllipseCurve:Ns,LineCurve:Ar,LineCurve3:na,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:ia,SplineCurve:Cr}),sa=class extends tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new cd[i.type]().fromJSON(i))}return this}},Rr=class extends sa{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ar(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Tr(this.currentPoint.clone(),new et(t,e),new et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Er(this.currentPoint.clone(),new et(t,e),new et(n,i),new et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Cr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Ns(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ir=class s extends ge{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new A,h=new et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ko=new A,Oo=new A,fc=new A,Fo=new $n,Us=class extends ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(ws*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=Fo;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Fo.getNormal(fc),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){let M=(S+1)%3,v=u[S],C=u[M],R=Fo[h[S]],I=Fo[h[M]],N=`${v}_${C}`,y=`${C}_${v}`;y in d&&d[y]?(fc.dot(d[y].normal)<=r&&(f.push(R.x,R.y,R.z),f.push(I.x,I.y,I.z)),d[y]=null):N in d||(d[N]={index0:c[S],index1:c[M],normal:fc.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];ko.fromBufferAttribute(a,x),Oo.fromBufferAttribute(a,m),f.push(ko.x,ko.y,ko.z),f.push(Oo.x,Oo.y,Oo.z)}this.setAttribute("position",new fe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Jn=class extends Rr{constructor(t){super(t),this.uuid=hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Rr().fromJSON(i))}return this}},Jm={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=hf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=ig(s,t,r,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Pr(r,o,e,a,l,f,0),o}};function hf(s,t,e,n,i){let r,o;if(i===pg(s,t,e,n)>0)for(r=t;r<e;r+=n)o=hd(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=hd(r,s[r],s[r+1],o);return o&&rl(o,o.next)&&(Dr(o),o=o.next),o}function qi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(rl(e,e.next)||de(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&lg(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?tg(s,n,i,r):Qm(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Dr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=eg(qi(s),t,e),Pr(s,t,e,n,i,r,2)):o===2&&ng(s,t,e,n,i,r):Pr(qi(s),t,e,n,i,r,1);break}}}function Qm(s){let t=s.prev,e=s,n=s.next;if(de(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ms(i,a,r,l,o,c,g.x,g.y)&&de(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tg(s,t,e,n){let i=s.prev,r=s,o=s.next;if(de(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Mc(f,g,t,e,n),S=Mc(x,m,t,e,n),M=s.prevZ,v=s.nextZ;for(;M&&M.z>=p&&v&&v.z<=S;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&Ms(a,h,l,u,c,d,M.x,M.y)&&de(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ms(a,h,l,u,c,d,v.x,v.y)&&de(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&Ms(a,h,l,u,c,d,M.x,M.y)&&de(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Ms(a,h,l,u,c,d,v.x,v.y)&&de(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function eg(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!rl(i,r)&&uf(i,n,n.next,r)&&Lr(i,r)&&Lr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Dr(n),Dr(n.next),n=s=r),n=n.next}while(n!==s);return qi(n)}function ng(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ug(o,a)){let l=df(o,a);o=qi(o,o.next),l=qi(l,l.next),Pr(o,t,e,n,i,r,0),Pr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ig(s,t,e,n){let i=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=hf(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(hg(c));for(i.sort(sg),r=0;r<i.length;r++)e=rg(i[r],e);return e}function sg(s,t){return s.x-t.x}function rg(s,t){let e=og(s,t);if(!e)return t;let n=df(e,s);return qi(n,n.next),qi(e,e.next)}function og(s,t){let e=t,n=-1/0,i,r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Ms(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Lr(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&ag(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function ag(s,t){return de(s.prev,s,t.prev)<0&&de(t.next,s,s.next)<0}function lg(s,t,e,n){let i=s;do i.z===0&&(i.z=Mc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,cg(i)}function cg(s){let t,e,n,i,r,o,a,l,c=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(o>1);return s}function Mc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function hg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ms(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function ug(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!dg(s,t)&&(Lr(s,t)&&Lr(t,s)&&fg(s,t)&&(de(s.prev,s,t.prev)||de(s,t.prev,t))||rl(s,t)&&de(s.prev,s,s.next)>0&&de(t.prev,t,t.next)>0)}function de(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function rl(s,t){return s.x===t.x&&s.y===t.y}function uf(s,t,e,n){let i=Bo(de(s,t,e)),r=Bo(de(s,t,n)),o=Bo(de(e,n,s)),a=Bo(de(e,n,t));return!!(i!==r&&o!==a||i===0&&zo(s,e,t)||r===0&&zo(s,n,t)||o===0&&zo(e,s,n)||a===0&&zo(e,t,n))}function zo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Bo(s){return s>0?1:s<0?-1:0}function dg(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Lr(s,t){return de(s.prev,s,s.next)<0?de(s,t,s.next)>=0&&de(s,s.prev,t)>=0:de(s,t,s.prev)<0||de(s,s.next,t)<0}function fg(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function df(s,t){let e=new wc(s.i,s.x,s.y),n=new wc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hd(s,t,e,n){let i=new wc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Dr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function wc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pg(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Es=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];ud(t),dd(n,t);let o=t.length;e.forEach(ud);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,dd(n,e[l]);let a=Jm.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ud(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function dd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Yi=class s extends ge{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*d-o;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let M=S+c*p,v=S+c*(p+1),C=S+1+c*(p+1),R=S+1+c*p;f.push(M,v,R),f.push(v,C,R)}this.setIndex(f),this.setAttribute("position",new fe(g,3)),this.setAttribute("normal",new fe(x,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},bi=class s extends ge{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new A,g=new et;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let S=p+m,M=S,v=S+n+1,C=S+n+2,R=S+1;a.push(M,v,R),a.push(v,C,R)}}this.setIndex(a),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Mi=class s extends ge{constructor(t=new Jn([new et(0,.5),new et(-.5,-.5),new et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(i,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function c(h){let u=i.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;Es.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let S=g[m];Es.isClockWise(S)===!0&&(g[m]=S.reverse())}let x=Es.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){let S=f[m];i.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){let S=x[m],M=S[0]+u,v=S[1]+u,C=S[2]+u;n.push(M,v,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return mg(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function mg(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Nr=class extends Xe{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new vt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var fn=class extends Xe{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$e=class extends fn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ra=class extends Xe{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oa=class extends Xe{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ho(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function gg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function xg(s){function t(i,r){return s[i]-s[r]}let e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function fd(s,t,e){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)i[o++]=s[a+l]}return i}function ff(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=s[i++];while(r!==void 0)}var Qn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},aa=class extends Qn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:r=t,a=2*e-n;break;case _c:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vc:o=t,l=2*n-e;break;case _c:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+S*o[c+C]+M*o[l+C]+v*o[u+C];return r}},la=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ca=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},en=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new aa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hi:e=this.InterpolantFactoryMethodDiscrete;break;case Vi:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hi;case this.InterpolantFactoryMethodLinear:return Vi;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&gg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=Vi;var ti=class extends en{constructor(t,e,n){super(t,e,n)}};ti.prototype.ValueTypeName="bool";ti.prototype.ValueBufferType=Array;ti.prototype.DefaultInterpolation=Hi;ti.prototype.InterpolantFactoryMethodLinear=void 0;ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends en{};Ur.prototype.ValueTypeName="color";var Ln=class extends en{};Ln.prototype.ValueTypeName="number";var ha=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)We.slerpFlat(r,0,o,c-a,o,c,l);return r}},Dn=class extends en{InterpolantFactoryMethodLinear(t){return new ha(this.times,this.values,this.getValueSize(),t)}};Dn.prototype.ValueTypeName="quaternion";Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends en{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Hi;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends en{};Nn.prototype.ValueTypeName="vector";var kr=class{constructor(t="",e=-1,n=[],i=qd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=hn(),this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(_g(n[o]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(en.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=xg(l);l=fd(l,1,h),c=fd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ln(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];ff(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],r=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let S=0;S!==d[g].morphTargets.length;++S){let M=d[g];m.push(M.time),p.push(M.morphTarget===x?1:0)}i.push(new Ln(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+e[u].name+"]";n(Nn,f+".position",d,"pos",i),n(Dn,f+".quaternion",d,"rot",i),n(Nn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function vg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ln;case"vector":case"vector2":case"vector3":case"vector4":return Nn;case"color":return Ur;case"quaternion":return Dn;case"bool":case"boolean":return ti;case"string":return ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function _g(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=vg(s.type);if(s.times===void 0){let e=[],n=[];ff(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}var Kn={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ua=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},pf=new ua,Un=class{constructor(t){this.manager=t!==void 0?t:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Un.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yn={},Sc=class extends Error{constructor(t,e){super(t),this.response=e}},ks=class extends Un{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Kn.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Yn[t]!==void 0){Yn[t].push({onLoad:e,onProgress:n,onError:i});return}Yn[t]=[],Yn[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Yn[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){S();function S(){u.read().then(({done:M,value:v})=>{if(M)p.close();else{x+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let R=0,I=h.length;R<I;R++){let N=h[R];N.onProgress&&N.onProgress(C)}p.enqueue(v),S()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Sc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Kn.add(t,c);let h=Yn[t];delete Yn[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Yn[t];if(h===void 0)throw this.manager.itemError(t),c;delete Yn[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}};var da=class extends Un{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Kn.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Ts("img");function l(){h(),Kn.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var Or=class extends Un{constructor(t){super(t)}load(t,e,n,i){let r=new we,o=new da(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},wi=class extends le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Fr=class extends wi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pc=new Ct,pd=new A,md=new A,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(pd),md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(md),e.updateMatrixWorld(),pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ec=class extends zr{constructor(){super(new Me(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Gi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},$i=class extends wi{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ec}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},gd=new Ct,rr=new A,mc=new A,Ac=class extends zr{constructor(){super(new Me(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new $t(2,1,1,1),new $t(0,1,1,1),new $t(3,1,1,1),new $t(1,1,1,1),new $t(3,0,1,1),new $t(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(rr),mc.copy(n.position),mc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mc),n.updateMatrixWorld(),i.makeTranslation(-rr.x,-rr.y,-rr.z),gd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd)}},ni=class extends wi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ac}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ki=class extends gr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Tc=class extends zr{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends wi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(le.DEFAULT_UP),this.updateMatrix(),this.target=new le,this.shadow=new Tc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Br=class extends wi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ii=class{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Hr=class extends Un{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Kn.get(t);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Kn.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Kn.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Kn.add(t,l),r.manager.itemStart(t)}};var fa=class extends Me{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}};var jc="\\[\\]\\.:\\/",yg=new RegExp("["+jc+"]","g"),Jc="[^"+jc+"]",bg="[^"+jc.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",Jc),wg=/(WCOD+)?/.source.replace("WCOD",bg),Sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Ag=new RegExp("^"+Mg+wg+Sg+Eg+"$"),Tg=["material","materials","bones","map"],Cc=class{constructor(t,e,n){let i=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(t){let e=Ag.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=Cc;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wb=new Float32Array(1);var kn=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Nt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vr=class extends In{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};function Qc(s,t,e,n){let i=Cg(n);switch(e){case Oc:return s*t;case zc:return s*t;case Bc:return s*t*2;case Ra:return s*t/i.components*i.byteLength;case Ia:return s*t/i.components*i.byteLength;case Hc:return s*t*2/i.components*i.byteLength;case Pa:return s*t*2/i.components*i.byteLength;case Fc:return s*t*3/i.components*i.byteLength;case nn:return s*t*4/i.components*i.byteLength;case La:return s*t*4/i.components*i.byteLength;case Xr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Yr:case $r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Na:case ka:return Math.max(s,16)*Math.max(t,8)/4;case Da:case Ua:return Math.max(s,8)*Math.max(t,8)/2;case Oa:case Fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case $a:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Kr:case tl:case el:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vc:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case il:case sl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cg(s){switch(s){case Fn:case Nc:return{byteLength:1,components:1};case zs:case Uc:case Bs:return{byteLength:2,components:1};case Ta:case Ca:return{byteLength:2,components:4};case Ai:case Aa:case pn:return{byteLength:4,components:1};case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"171"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="171");function Ff(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ig(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Pg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lg=`#ifdef USE_ALPHAHASH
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
#endif`,Dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ug=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Og=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zg=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Xg=`#ifdef USE_BUMPMAP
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
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,t0=`#define PI 3.141592653589793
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
} // validated`,e0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n0=`vec3 transformedNormal = objectNormal;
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
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M0=`uniform bool receiveShadow;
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
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,R0=`struct PhysicalMaterial {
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
}`,I0=`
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
#endif`,P0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,H0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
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
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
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
#endif`,tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mx=`float getShadowMask() {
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
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Px=`uniform sampler2D t2D;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Ox=`#if DEPTH_PACKING == 3200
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
}`,Fx=`#define DISTANCE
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
}`,zx=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#define LAMBERT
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
}`,Yx=`#define LAMBERT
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
}`,$x=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,Zx=`#define NORMAL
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
}`,jx=`#define NORMAL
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
}`,Jx=`#define PHONG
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
}`,Qx=`#define PHONG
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
}`,tv=`#define STANDARD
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
}`,ev=`#define STANDARD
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
}`,nv=`#define TOON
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
}`,iv=`#define TOON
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
}`,sv=`uniform float size;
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Pg,alphahash_pars_fragment:Lg,alphamap_fragment:Dg,alphamap_pars_fragment:Ng,alphatest_fragment:Ug,alphatest_pars_fragment:kg,aomap_fragment:Og,aomap_pars_fragment:Fg,batching_pars_vertex:zg,batching_vertex:Bg,begin_vertex:Hg,beginnormal_vertex:Vg,bsdfs:Gg,iridescence_fragment:Wg,bumpmap_pars_fragment:Xg,clipping_planes_fragment:qg,clipping_planes_pars_fragment:Yg,clipping_planes_pars_vertex:$g,clipping_planes_vertex:Kg,color_fragment:Zg,color_pars_fragment:jg,color_pars_vertex:Jg,color_vertex:Qg,common:t0,cube_uv_reflection_fragment:e0,defaultnormal_vertex:n0,displacementmap_pars_vertex:i0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:o0,colorspace_fragment:a0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:w0,envmap_vertex:f0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:_0,lights_lambert_fragment:y0,lights_lambert_pars_fragment:b0,lights_pars_begin:M0,lights_toon_fragment:S0,lights_toon_pars_fragment:E0,lights_phong_fragment:A0,lights_phong_pars_fragment:T0,lights_physical_fragment:C0,lights_physical_pars_fragment:R0,lights_fragment_begin:I0,lights_fragment_maps:P0,lights_fragment_end:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:N0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:k0,map_fragment:O0,map_pars_fragment:F0,map_particle_fragment:z0,map_particle_pars_fragment:B0,metalnessmap_fragment:H0,metalnessmap_pars_fragment:V0,morphinstance_vertex:G0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:$0,normal_fragment_maps:K0,normal_pars_fragment:Z0,normal_pars_vertex:j0,normal_vertex:J0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:tx,clearcoat_normal_fragment_maps:ex,clearcoat_pars_fragment:nx,iridescence_pars_fragment:ix,opaque_fragment:sx,packing:rx,premultiplied_alpha_fragment:ox,project_vertex:ax,dithering_fragment:lx,dithering_pars_fragment:cx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:ux,shadowmap_pars_fragment:dx,shadowmap_pars_vertex:fx,shadowmap_vertex:px,shadowmask_pars_fragment:mx,skinbase_vertex:gx,skinning_pars_vertex:xx,skinning_vertex:vx,skinnormal_vertex:_x,specularmap_fragment:yx,specularmap_pars_fragment:bx,tonemapping_fragment:Mx,tonemapping_pars_fragment:wx,transmission_fragment:Sx,transmission_pars_fragment:Ex,uv_pars_fragment:Ax,uv_pars_vertex:Tx,uv_vertex:Cx,worldpos_vertex:Rx,background_vert:Ix,background_frag:Px,backgroundCube_vert:Lx,backgroundCube_frag:Dx,cube_vert:Nx,cube_frag:Ux,depth_vert:kx,depth_frag:Ox,distanceRGBA_vert:Fx,distanceRGBA_frag:zx,equirect_vert:Bx,equirect_frag:Hx,linedashed_vert:Vx,linedashed_frag:Gx,meshbasic_vert:Wx,meshbasic_frag:Xx,meshlambert_vert:qx,meshlambert_frag:Yx,meshmatcap_vert:$x,meshmatcap_frag:Kx,meshnormal_vert:Zx,meshnormal_frag:jx,meshphong_vert:Jx,meshphong_frag:Qx,meshphysical_vert:tv,meshphysical_frag:ev,meshtoon_vert:nv,meshtoon_frag:iv,points_vert:sv,points_frag:rv,shadow_vert:ov,shadow_frag:av,sprite_vert:lv,sprite_frag:cv},it={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},zn={basic:{uniforms:ze([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:ze([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new vt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:ze([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:ze([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:ze([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new vt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:ze([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:ze([it.points,it.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:ze([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:ze([it.common,it.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:ze([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:ze([it.sprite,it.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:ze([it.common,it.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:ze([it.lights,it.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};zn.physical={uniforms:ze([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var ol={r:0,b:0,g:0},is=new Sn,hv=new Ct;function uv(s,t,e,n,i,r,o){let a=new vt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function x(M){let v=!1,C=g(M);C===null?p(a,l):C&&C.isColor&&(p(C,1),v=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,v){let C=g(v);C&&(C.isCubeTexture||C.mapping===Wr)?(h===void 0&&(h=new Lt(new vi(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:ns(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),is.copy(v.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hv.makeRotationFromEuler(is)),h.material.toneMapped=Bt.getTransfer(C.colorSpace)!==te,(u!==C||d!==C.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Lt(new Yi(2,2),new En({name:"BackgroundMaterial",uniforms:ns(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(C.colorSpace)!==te,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(ol,Kc(s)),n.buffers.color.setClear(ol.r,ol.g,ol.b,v,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:x,addToRenderList:m,dispose:S}}function dv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(_,T,B,O,V){let Y=!1,G=u(O,B,T);r!==G&&(r=G,c(r.object)),Y=f(_,O,B,V),Y&&g(_,O,B,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(_,T,B,O),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,T,B){let O=B.wireframe===!0,V=n[_.id];V===void 0&&(V={},n[_.id]=V);let Y=V[T.id];Y===void 0&&(Y={},V[T.id]=Y);let G=Y[O];return G===void 0&&(G=d(l()),Y[O]=G),G}function d(_){let T=[],B=[],O=[];for(let V=0;V<e;V++)T[V]=0,B[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:B,attributeDivisors:O,object:_,attributes:{},index:null}}function f(_,T,B,O){let V=r.attributes,Y=T.attributes,G=0,j=B.getAttributes();for(let H in j)if(j[H].location>=0){let ut=V[H],_t=Y[H];if(_t===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(_t=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(_t=_.instanceColor)),ut===void 0||ut.attribute!==_t||_t&&ut.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==O}function g(_,T,B,O){let V={},Y=T.attributes,G=0,j=B.getAttributes();for(let H in j)if(j[H].location>=0){let ut=Y[H];ut===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(ut=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(ut=_.instanceColor));let _t={};_t.attribute=ut,ut&&ut.data&&(_t.data=ut.data),V[H]=_t,G++}r.attributes=V,r.attributesNum=G,r.index=O}function x(){let _=r.newAttributes;for(let T=0,B=_.length;T<B;T++)_[T]=0}function m(_){p(_,0)}function p(_,T){let B=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;B[_]=1,O[_]===0&&(s.enableVertexAttribArray(_),O[_]=1),V[_]!==T&&(s.vertexAttribDivisor(_,T),V[_]=T)}function S(){let _=r.newAttributes,T=r.enabledAttributes;for(let B=0,O=T.length;B<O;B++)T[B]!==_[B]&&(s.disableVertexAttribArray(B),T[B]=0)}function M(_,T,B,O,V,Y,G){G===!0?s.vertexAttribIPointer(_,T,B,V,Y):s.vertexAttribPointer(_,T,B,O,V,Y)}function v(_,T,B,O){x();let V=O.attributes,Y=B.getAttributes(),G=T.defaultAttributeValues;for(let j in Y){let H=Y[j];if(H.location>=0){let nt=V[j];if(nt===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(nt=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(nt=_.instanceColor)),nt!==void 0){let ut=nt.normalized,_t=nt.itemSize,Ot=t.get(nt);if(Ot===void 0)continue;let ne=Ot.buffer,q=Ot.type,tt=Ot.bytesPerElement,gt=q===s.INT||q===s.UNSIGNED_INT||nt.gpuType===Aa;if(nt.isInterleavedBufferAttribute){let ot=nt.data,Et=ot.stride,It=nt.offset;if(ot.isInstancedInterleavedBuffer){for(let Ft=0;Ft<H.locationSize;Ft++)p(H.location+Ft,ot.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<H.locationSize;Ft++)m(H.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let Ft=0;Ft<H.locationSize;Ft++)M(H.location+Ft,_t/H.locationSize,q,ut,Et*tt,(It+_t/H.locationSize*Ft)*tt,gt)}else{if(nt.isInstancedBufferAttribute){for(let ot=0;ot<H.locationSize;ot++)p(H.location+ot,nt.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ot=0;ot<H.locationSize;ot++)m(H.location+ot);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let ot=0;ot<H.locationSize;ot++)M(H.location+ot,_t/H.locationSize,q,ut,_t*tt,_t/H.locationSize*ot*tt,gt)}}else if(G!==void 0){let ut=G[j];if(ut!==void 0)switch(ut.length){case 2:s.vertexAttrib2fv(H.location,ut);break;case 3:s.vertexAttrib3fv(H.location,ut);break;case 4:s.vertexAttrib4fv(H.location,ut);break;default:s.vertexAttrib1fv(H.location,ut)}}}}S()}function C(){N();for(let _ in n){let T=n[_];for(let B in T){let O=T[B];for(let V in O)h(O[V].object),delete O[V];delete T[B]}delete n[_]}}function R(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let B in T){let O=T[B];for(let V in O)h(O[V].object),delete O[V];delete T[B]}delete n[_.id]}function I(_){for(let T in n){let B=n[T];if(B[_.id]===void 0)continue;let O=B[_.id];for(let V in O)h(O[V].object),delete O[V];delete B[_.id]}}function N(){y(),o=!0,r!==i&&(r=i,c(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:N,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function fv(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pv(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(I){return!(I!==nn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let N=I===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Fn&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==pn&&!N)}function l(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:C,maxSamples:R}}function mv(s){let t=this,e=null,n=0,i=!1,r=!1,o=new cn,a=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,M=S*4,v=p.clippingState||null;l.value=v,v=h(g,d,M,f);for(let C=0;C!==M;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function gv(s){let t=new WeakMap;function e(o,a){return a===wa?o.mapping=ji:a===Sa&&(o.mapping=Ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wa||a===Sa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zo(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Gs=4,mf=[.125,.215,.35,.446,.526,.582],os=20,th=new Ki,gf=new vt,eh=null,nh=0,ih=0,sh=!1,rs=(1+Math.sqrt(5))/2,Vs=1/rs,xf=[new A(-rs,Vs,0),new A(rs,Vs,0),new A(-Vs,0,rs),new A(Vs,0,rs),new A(0,rs,-Vs),new A(0,rs,Vs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Xs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){eh=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eh,nh,ih),this._renderer.xr.enabled=sh,t.scissorTest=!1,al(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ji||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eh=this._renderer.getRenderTarget(),nh=this._renderer.getActiveCubeFace(),ih=this._renderer.getActiveMipmapLevel(),sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Bs,format:nn,colorSpace:De,depthBuffer:!1},i=vf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xv(r)),this._blurMaterial=vv(r,t,e)}return i}_compileMaterial(t){let e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,th)}_sceneToCubeUV(t,e,n,i){let a=new Me(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(gf),h.toneMapping=ri,h.autoClear=!1;let f=new ve({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new Lt(new vi,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(gf),x=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let M=this._cubeSize;al(i,S*M,p>2?M:0,M,M),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ji||t.mapping===Ji;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_f());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;al(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,th)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xf[(i-r-1)%xf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*os-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):os;m>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let p=[],S=0;for(let I=0;I<os;++I){let N=I/x,y=Math.exp(-N*N/2);p.push(y),I===0?S+=y:I<m&&(S+=2*y)}for(let I=0;I<p.length;I++)p[I]=p[I]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let v=this._sizeLods[i],C=3*v*(i>M-Gs?i-M+Gs:0),R=4*(this._cubeSize-v);al(e,C,R,3*v,2*v),l.setRenderTarget(e),l.render(u,th)}};function xv(s){let t=[],e=[],n=[],i=s,r=s-Gs+1+mf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Gs?l=mf[o-s+Gs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let R=0;R<f;R++){let I=R%3*2/3-1,N=R>2?0:-1,y=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];S.set(y,x*g*R),M.set(d,m*g*R);let _=[R,R,R,R,R,R];v.set(_,p*g*R)}let C=new ge;C.setAttribute("position",new re(S,x)),C.setAttribute("uv",new re(M,m)),C.setAttribute("faceIndex",new re(v,p)),t.push(C),i>Gs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vf(s,t,e){let n=new Pn(s,t,e);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function al(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function vv(s,t,e){let n=new Float32Array(os),i=new A(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ph(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function _f(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ph(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function yf(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function ph(){return`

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
	`}function _v(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===wa||l===Sa,h=l===ji||l===Ji;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Xs(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Xs(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function yv(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&es("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bv(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let S=f.array;x=f.version;for(let M=0,v=S.length;M<v;M+=3){let C=S[M+0],R=S[M+1],I=S[M+2];d.push(C,R,R,I,I,C)}}else if(g!==void 0){let S=g.array;x=g.version;for(let M=0,v=S.length/3-1;M<v;M+=3){let C=M+0,R=M+1,I=M+2;d.push(C,R,R,I,I,C)}}else return;let m=new($c(d)?mr:pr)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Mv(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Sv(s,t,e){let n=new WeakMap,i=new $t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let R=new Float32Array(v*C*4*u),I=new dr(R,v,C,u);I.type=pn,I.needsUpdate=!0;let N=M*4;for(let _=0;_<u;_++){let T=m[_],B=p[_],O=S[_],V=v*C*4*_;for(let Y=0;Y<T.count;Y++){let G=Y*N;f===!0&&(i.fromBufferAttribute(T,Y),R[V+G+0]=i.x,R[V+G+1]=i.y,R[V+G+2]=i.z,R[V+G+3]=0),g===!0&&(i.fromBufferAttribute(B,Y),R[V+G+4]=i.x,R[V+G+5]=i.y,R[V+G+6]=i.z,R[V+G+7]=0),x===!0&&(i.fromBufferAttribute(O,Y),R[V+G+8]=i.x,R[V+G+9]=i.y,R[V+G+10]=i.z,R[V+G+11]=O.itemSize===4?i.w:1)}}d={count:u,texture:I,size:new et(v,C)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Ev(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var zf=new we,bf=new Sr(1,1),Bf=new dr,Hf=new $o,Vf=new xr,Mf=[],wf=[],Sf=new Float32Array(16),Ef=new Float32Array(9),Af=new Float32Array(4);function qs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Mf[i];if(r===void 0&&(r=new Float32Array(i),Mf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Se(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ee(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function hl(s,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Av(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2fv(this.addr,t),Ee(e,t)}}function Cv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;s.uniform3fv(this.addr,t),Ee(e,t)}}function Rv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4fv(this.addr,t),Ee(e,t)}}function Iv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,n))return;Af.set(n),s.uniformMatrix2fv(this.addr,!1,Af),Ee(e,n)}}function Pv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,n))return;Ef.set(n),s.uniformMatrix3fv(this.addr,!1,Ef),Ee(e,n)}}function Lv(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,n))return;Sf.set(n),s.uniformMatrix4fv(this.addr,!1,Sf),Ee(e,n)}}function Dv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Nv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2iv(this.addr,t),Ee(e,t)}}function Uv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3iv(this.addr,t),Ee(e,t)}}function kv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4iv(this.addr,t),Ee(e,t)}}function Ov(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2uiv(this.addr,t),Ee(e,t)}}function zv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3uiv(this.addr,t),Ee(e,t)}}function Bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4uiv(this.addr,t),Ee(e,t)}}function Hv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(bf.compareFunction=Xc,r=bf):r=zf,e.setTexture2D(t||r,i)}function Vv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Hf,i)}function Gv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Vf,i)}function Wv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bf,i)}function Xv(s){switch(s){case 5126:return Av;case 35664:return Tv;case 35665:return Cv;case 35666:return Rv;case 35674:return Iv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Nv;case 35668:case 35672:return Uv;case 35669:case 35673:return kv;case 5125:return Ov;case 36294:return Fv;case 36295:return zv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Wv}}function qv(s,t){s.uniform1fv(this.addr,t)}function Yv(s,t){let e=qs(t,this.size,2);s.uniform2fv(this.addr,e)}function $v(s,t){let e=qs(t,this.size,3);s.uniform3fv(this.addr,e)}function Kv(s,t){let e=qs(t,this.size,4);s.uniform4fv(this.addr,e)}function Zv(s,t){let e=qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jv(s,t){let e=qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jv(s,t){let e=qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Qv(s,t){s.uniform1iv(this.addr,t)}function t_(s,t){s.uniform2iv(this.addr,t)}function e_(s,t){s.uniform3iv(this.addr,t)}function n_(s,t){s.uniform4iv(this.addr,t)}function i_(s,t){s.uniform1uiv(this.addr,t)}function s_(s,t){s.uniform2uiv(this.addr,t)}function r_(s,t){s.uniform3uiv(this.addr,t)}function o_(s,t){s.uniform4uiv(this.addr,t)}function a_(s,t,e){let n=this.cache,i=t.length,r=hl(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||zf,r[o])}function l_(s,t,e){let n=this.cache,i=t.length,r=hl(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Hf,r[o])}function c_(s,t,e){let n=this.cache,i=t.length,r=hl(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Vf,r[o])}function h_(s,t,e){let n=this.cache,i=t.length,r=hl(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Bf,r[o])}function u_(s){switch(s){case 5126:return qv;case 35664:return Yv;case 35665:return $v;case 35666:return Kv;case 35674:return Zv;case 35675:return jv;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return o_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}var oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xv(e.type)}},ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u_(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},rh=/(\w+)(\])?(\[|\.)?/g;function Tf(s,t){s.seq.push(t),s.map[t.id]=t}function d_(s,t,e){let n=s.name,i=n.length;for(rh.lastIndex=0;;){let r=rh.exec(n),o=rh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Tf(e,c===void 0?new oh(a,s,t):new ah(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new lh(a),Tf(e,u)),e=u}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);d_(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Cf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var f_=37297,p_=0;function m_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Rf=new Pt;function g_(s){Bt._getMatrix(Rf,Bt.workingColorSpace,s);let t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(Bt.getTransfer(s)){case cr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function If(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+m_(s.getShaderSource(t),o)}else return i}function x_(s,t){let e=g_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v_(s,t){let e;switch(t){case zd:e="Linear";break;case Bd:e="Reinhard";break;case Hd:e="Cineon";break;case Vd:e="ACESFilmic";break;case Wd:e="AgX";break;case Ma:e="Neutral";break;case Gd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ll=new A;function __(){Bt.getLuminanceCoefficients(ll);let s=ll.x.toFixed(4),t=ll.y.toFixed(4),e=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function b_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Jr(s){return s!==""}function Pf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(s){return s.replace(w_,E_)}var S_=new Map;function E_(s,t){let e=kt[t];if(e===void 0){let n=S_.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ch(e)}var A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(s){return s.replace(A_,T_)}function T_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Gr?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===pa?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function R_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ji:case Ji:t="ENVMAP_TYPE_CUBE";break;case Wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I_(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function P_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Lc:t="ENVMAP_BLENDING_MULTIPLY";break;case Od:t="ENVMAP_BLENDING_MIX";break;case Fd:t="ENVMAP_BLENDING_ADD";break}return t}function L_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function D_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=C_(e),c=R_(e),h=I_(e),u=P_(e),d=L_(e),f=y_(e),g=b_(r),x=i.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Jr).join(`
`),p.length>0&&(p+=`
`)):(m=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),p=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?kt.tonemapping_pars_fragment:"",e.toneMapping!==ri?v_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,x_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),o=ch(o),o=Pf(o,e),o=Lf(o,e),a=ch(a),a=Pf(a,e),a=Lf(a,e),o=Df(o),a=Df(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+m+o,v=S+p+a,C=Cf(i,i.VERTEX_SHADER,M),R=Cf(i,i.FRAGMENT_SHADER,v);i.attachShader(x,C),i.attachShader(x,R),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function I(T){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(x).trim(),O=i.getShaderInfoLog(C).trim(),V=i.getShaderInfoLog(R).trim(),Y=!0,G=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,C,R);else{let j=If(i,C,"vertex"),H=If(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+j+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||V==="")&&(G=!1);G&&(T.diagnostics={runnable:Y,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(C),i.deleteShader(R),N=new Ws(i,x),y=M_(i,x)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,f_)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=R,this}var N_=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uh(t),e.set(t,n)),n}},uh=class{constructor(t){this.id=N_++,this.code=t,this.usedTimes=0}};function U_(s,t,e,n,i,r,o){let a=new fr,l=new hh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,_,T,B,O){let V=B.fog,Y=O.geometry,G=y.isMeshStandardMaterial?B.environment:null,j=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),H=j&&j.mapping===Wr?j.image.height:null,nt=g[y.type];y.precision!==null&&(f=i.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,_t=ut!==void 0?ut.length:0,Ot=0;Y.morphAttributes.position!==void 0&&(Ot=1),Y.morphAttributes.normal!==void 0&&(Ot=2),Y.morphAttributes.color!==void 0&&(Ot=3);let ne,q,tt,gt;if(nt){let Jt=zn[nt];ne=Jt.vertexShader,q=Jt.fragmentShader}else ne=y.vertexShader,q=y.fragmentShader,l.update(y),tt=l.getVertexShaderID(y),gt=l.getFragmentShaderID(y);let ot=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),It=O.isInstancedMesh===!0,Ft=O.isBatchedMesh===!0,he=!!y.map,Wt=!!y.matcap,xe=!!j,P=!!y.aoMap,rn=!!y.lightMap,Ht=!!y.bumpMap,Vt=!!y.normalMap,yt=!!y.displacementMap,oe=!!y.emissiveMap,bt=!!y.metalnessMap,E=!!y.roughnessMap,b=y.anisotropy>0,k=y.clearcoat>0,$=y.dispersion>0,Z=y.iridescence>0,X=y.sheen>0,xt=y.transmission>0,at=b&&!!y.anisotropyMap,dt=k&&!!y.clearcoatMap,Xt=k&&!!y.clearcoatNormalMap,Q=k&&!!y.clearcoatRoughnessMap,ft=Z&&!!y.iridescenceMap,St=Z&&!!y.iridescenceThicknessMap,At=X&&!!y.sheenColorMap,pt=X&&!!y.sheenRoughnessMap,Gt=!!y.specularMap,Ut=!!y.specularColorMap,se=!!y.specularIntensityMap,L=xt&&!!y.transmissionMap,st=xt&&!!y.thicknessMap,W=!!y.gradientMap,K=!!y.alphaMap,ct=y.alphaTest>0,lt=!!y.alphaHash,Dt=!!y.extensions,pe=ri;y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(pe=s.toneMapping);let Ue={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:ne,fragmentShader:q,defines:y.defines,customVertexShaderID:tt,customFragmentShaderID:gt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&O._colorsTexture!==null,instancing:It,instancingColor:It&&O.instanceColor!==null,instancingMorph:It&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:De,alphaToCoverage:!!y.alphaToCoverage,map:he,matcap:Wt,envMap:xe,envMapMode:xe&&j.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:rn,bumpMap:Ht,normalMap:Vt,displacementMap:d&&yt,emissiveMap:oe,normalMapObjectSpace:Vt&&y.normalMapType===Kd,normalMapTangentSpace:Vt&&y.normalMapType===Wc,metalnessMap:bt,roughnessMap:E,anisotropy:b,anisotropyMap:at,clearcoat:k,clearcoatMap:dt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:Q,dispersion:$,iridescence:Z,iridescenceMap:ft,iridescenceThicknessMap:St,sheen:X,sheenColorMap:At,sheenRoughnessMap:pt,specularMap:Gt,specularColorMap:Ut,specularIntensityMap:se,transmission:xt,transmissionMap:L,thicknessMap:st,gradientMap:W,opaque:y.transparent===!1&&y.blending===Fi&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:ct,alphaHash:lt,combine:y.combine,mapUv:he&&x(y.map.channel),aoMapUv:P&&x(y.aoMap.channel),lightMapUv:rn&&x(y.lightMap.channel),bumpMapUv:Ht&&x(y.bumpMap.channel),normalMapUv:Vt&&x(y.normalMap.channel),displacementMapUv:yt&&x(y.displacementMap.channel),emissiveMapUv:oe&&x(y.emissiveMap.channel),metalnessMapUv:bt&&x(y.metalnessMap.channel),roughnessMapUv:E&&x(y.roughnessMap.channel),anisotropyMapUv:at&&x(y.anisotropyMap.channel),clearcoatMapUv:dt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:St&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:pt&&x(y.sheenRoughnessMap.channel),specularMapUv:Gt&&x(y.specularMap.channel),specularColorMapUv:Ut&&x(y.specularColorMap.channel),specularIntensityMapUv:se&&x(y.specularIntensityMap.channel),transmissionMapUv:L&&x(y.transmissionMap.channel),thicknessMapUv:st&&x(y.thicknessMap.channel),alphaMapUv:K&&x(y.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Vt||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(he||K),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ot,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,decodeVideoTexture:he&&y.map.isVideoTexture===!0&&Bt.getTransfer(y.map.colorSpace)===te,decodeVideoTextureEmissive:oe&&y.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(y.emissiveMap.colorSpace)===te,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qe,flipSided:y.side===Ne,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Dt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&y.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function p(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)_.push(T),_.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(S(_,y),M(_,y),_.push(s.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function S(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function M(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let _=g[y.type],T;if(_){let B=zn[_];T=cf.clone(B.uniforms)}else T=y.uniforms;return T}function C(y,_){let T;for(let B=0,O=h.length;B<O;B++){let V=h[B];if(V.cacheKey===_){T=V,++T.usedTimes;break}}return T===void 0&&(T=new D_(s,_,y,r),h.push(T)),T}function R(y){if(--y.usedTimes===0){let _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function I(y){l.remove(y)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:N}}function k_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function O_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Uf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function kf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||O_),n.length>1&&n.sort(d||Uf),i.length>1&&i.sort(d||Uf)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function F_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new kf,s.set(n,[o])):i>=r.length?(o=new kf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function z_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new vt};break;case"SpotLight":e={position:new A,direction:new A,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function B_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var H_=0;function V_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function G_(s){let t=new z_,e=B_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let i=new A,r=new Ct,o=new Ct;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,M=0,v=0,C=0,R=0,I=0;c.sort(V_);for(let y=0,_=c.length;y<_;y++){let T=c[y],B=T.color,O=T.intensity,V=T.distance,Y=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=B.r*O,u+=B.g*O,d+=B.b*O;else if(T.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(T.sh.coefficients[G],O);I++}else if(T.isDirectionalLight){let G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let j=T.shadow,H=e.get(T);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=T.shadow.matrix,S++}n.directional[f]=G,f++}else if(T.isSpotLight){let G=t.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(B).multiplyScalar(O),G.distance=V,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,n.spot[x]=G;let j=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,j.updateMatrices(T),T.castShadow&&R++),n.spotLightMatrix[x]=j.matrix,T.castShadow){let H=e.get(T);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=Y,v++}x++}else if(T.isRectAreaLight){let G=t.get(T);G.color.copy(B).multiplyScalar(O),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=G,m++}else if(T.isPointLight){let G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){let j=T.shadow,H=e.get(T);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=T.shadow.matrix,M++}n.point[g]=G,g++}else if(T.isHemisphereLight){let G=t.get(T);G.skyColor.copy(T.color).multiplyScalar(O),G.groundColor.copy(T.groundColor).multiplyScalar(O),n.hemi[p]=G,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==S||N.numPointShadows!==M||N.numSpotShadows!==v||N.numSpotMaps!==C||N.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,N.directionalLength=f,N.pointLength=g,N.spotLength=x,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=S,N.numPointShadows=M,N.numSpotShadows=v,N.numSpotMaps=C,N.numLightProbes=I,n.version=H_++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Of(s){let t=new G_(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function W_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Of(s),t.set(i,[a])):r>=o.length?(a=new Of(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`;function Y_(s,t,e){let n=new Ls,i=new et,r=new et,o=new $t,a=new ra({depthPacking:$d}),l=new oa,c={},h=e.maxTextureSize,u={[wn]:Ne,[Ne]:wn,[qe]:qe},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gr;let p=this.type;this.render=function(R,I,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let y=s.getRenderTarget(),_=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),B=s.state;B.setBlending(si),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=p!==On&&this.type===On,V=p===On&&this.type!==On;for(let Y=0,G=R.length;Y<G;Y++){let j=R[Y],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let nt=H.getFrameExtents();if(i.multiply(nt),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,H.mapSize.y=r.y)),H.map===null||O===!0||V===!0){let _t=this.type!==On?{minFilter:Le,magFilter:Le}:{};H.map!==null&&H.map.dispose(),H.map=new Pn(i.x,i.y,_t),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let ut=H.getViewportCount();for(let _t=0;_t<ut;_t++){let Ot=H.getViewport(_t);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),B.viewport(o),H.updateMatrices(j,_t),n=H.getFrustum(),v(I,N,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===On&&S(H,N),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(y,_,T)};function S(R,I){let N=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Pn(i.x,i.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(I,null,N,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(I,null,N,f,x,null)}function M(R,I,N,y){let _=null,T=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(T!==void 0)_=T;else if(_=N.isPointLight===!0?l:a,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let B=_.uuid,O=I.uuid,V=c[B];V===void 0&&(V={},c[B]=V);let Y=V[O];Y===void 0&&(Y=_.clone(),V[O]=Y,I.addEventListener("dispose",C)),_=Y}if(_.visible=I.visible,_.wireframe=I.wireframe,y===On?_.side=I.shadowSide!==null?I.shadowSide:I.side:_.side=I.shadowSide!==null?I.shadowSide:u[I.side],_.alphaMap=I.alphaMap,_.alphaTest=I.alphaTest,_.map=I.map,_.clipShadows=I.clipShadows,_.clippingPlanes=I.clippingPlanes,_.clipIntersection=I.clipIntersection,_.displacementMap=I.displacementMap,_.displacementScale=I.displacementScale,_.displacementBias=I.displacementBias,_.wireframeLinewidth=I.wireframeLinewidth,_.linewidth=I.linewidth,N.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let B=s.properties.get(_);B.light=N}return _}function v(R,I,N,y,_){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===On)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);let O=t.update(R),V=R.material;if(Array.isArray(V)){let Y=O.groups;for(let G=0,j=Y.length;G<j;G++){let H=Y[G],nt=V[H.materialIndex];if(nt&&nt.visible){let ut=M(R,nt,y,_);R.onBeforeShadow(s,R,I,N,O,ut,H),s.renderBufferDirect(N,null,O,ut,R,H),R.onAfterShadow(s,R,I,N,O,ut,H)}}}else if(V.visible){let Y=M(R,V,y,_);R.onBeforeShadow(s,R,I,N,O,Y,null),s.renderBufferDirect(N,null,O,Y,R,null),R.onAfterShadow(s,R,I,N,O,Y,null)}}let B=R.children;for(let O=0,V=B.length;O<V;O++)v(B[O],I,N,y,_)}function C(R){R.target.removeEventListener("dispose",C);for(let N in c){let y=c[N],_=R.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}var $_={[ma]:ga,[xa]:ya,[va]:ba,[zi]:_a,[ga]:ma,[ya]:xa,[ba]:va,[_a]:zi};function K_(s,t){function e(){let L=!1,st=new $t,W=null,K=new $t(0,0,0,0);return{setMask:function(ct){W!==ct&&!L&&(s.colorMask(ct,ct,ct,ct),W=ct)},setLocked:function(ct){L=ct},setClear:function(ct,lt,Dt,pe,Ue){Ue===!0&&(ct*=pe,lt*=pe,Dt*=pe),st.set(ct,lt,Dt,pe),K.equals(st)===!1&&(s.clearColor(ct,lt,Dt,pe),K.copy(st))},reset:function(){L=!1,W=null,K.set(-1,0,0,0)}}}function n(){let L=!1,st=!1,W=null,K=null,ct=null;return{setReversed:function(lt){if(st!==lt){let Dt=t.get("EXT_clip_control");st?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);let pe=ct;ct=null,this.setClear(pe)}st=lt},getReversed:function(){return st},setTest:function(lt){lt?ot(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(lt){W!==lt&&!L&&(s.depthMask(lt),W=lt)},setFunc:function(lt){if(st&&(lt=$_[lt]),K!==lt){switch(lt){case ma:s.depthFunc(s.NEVER);break;case ga:s.depthFunc(s.ALWAYS);break;case xa:s.depthFunc(s.LESS);break;case zi:s.depthFunc(s.LEQUAL);break;case va:s.depthFunc(s.EQUAL);break;case _a:s.depthFunc(s.GEQUAL);break;case ya:s.depthFunc(s.GREATER);break;case ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=lt}},setLocked:function(lt){L=lt},setClear:function(lt){ct!==lt&&(st&&(lt=1-lt),s.clearDepth(lt),ct=lt)},reset:function(){L=!1,W=null,K=null,ct=null,st=!1}}}function i(){let L=!1,st=null,W=null,K=null,ct=null,lt=null,Dt=null,pe=null,Ue=null;return{setTest:function(Jt){L||(Jt?ot(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(Jt){st!==Jt&&!L&&(s.stencilMask(Jt),st=Jt)},setFunc:function(Jt,xn,Hn){(W!==Jt||K!==xn||ct!==Hn)&&(s.stencilFunc(Jt,xn,Hn),W=Jt,K=xn,ct=Hn)},setOp:function(Jt,xn,Hn){(lt!==Jt||Dt!==xn||pe!==Hn)&&(s.stencilOp(Jt,xn,Hn),lt=Jt,Dt=xn,pe=Hn)},setLocked:function(Jt){L=Jt},setClear:function(Jt){Ue!==Jt&&(s.clearStencil(Jt),Ue=Jt)},reset:function(){L=!1,st=null,W=null,K=null,ct=null,lt=null,Dt=null,pe=null,Ue=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,M=null,v=null,C=null,R=null,I=new vt(0,0,0),N=0,y=!1,_=null,T=null,B=null,O=null,V=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=j>=2);let nt=null,ut={},_t=s.getParameter(s.SCISSOR_BOX),Ot=s.getParameter(s.VIEWPORT),ne=new $t().fromArray(_t),q=new $t().fromArray(Ot);function tt(L,st,W,K){let ct=new Uint8Array(4),lt=s.createTexture();s.bindTexture(L,lt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<W;Dt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(st+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return lt}let gt={};gt[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(s.DEPTH_TEST),o.setFunc(zi),Ht(!1),Vt(Rc),ot(s.CULL_FACE),P(si);function ot(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Et(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function It(L,st){return u[L]!==st?(s.bindFramebuffer(L,st),u[L]=st,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=st),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=st),!0):!1}function Ft(L,st){let W=f,K=!1;if(L){W=d.get(st),W===void 0&&(W=[],d.set(st,W));let ct=L.textures;if(W.length!==ct.length||W[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Dt=ct.length;lt<Dt;lt++)W[lt]=s.COLOR_ATTACHMENT0+lt;W.length=ct.length,K=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,K=!0);K&&s.drawBuffers(W)}function he(L){return g!==L?(s.useProgram(L),g=L,!0):!1}let Wt={[gi]:s.FUNC_ADD,[yd]:s.FUNC_SUBTRACT,[bd]:s.FUNC_REVERSE_SUBTRACT};Wt[Md]=s.MIN,Wt[wd]=s.MAX;let xe={[Sd]:s.ZERO,[Ed]:s.ONE,[Ad]:s.SRC_COLOR,[Go]:s.SRC_ALPHA,[Ld]:s.SRC_ALPHA_SATURATE,[Id]:s.DST_COLOR,[Cd]:s.DST_ALPHA,[Td]:s.ONE_MINUS_SRC_COLOR,[Wo]:s.ONE_MINUS_SRC_ALPHA,[Pd]:s.ONE_MINUS_DST_COLOR,[Rd]:s.ONE_MINUS_DST_ALPHA,[Dd]:s.CONSTANT_COLOR,[Nd]:s.ONE_MINUS_CONSTANT_COLOR,[Ud]:s.CONSTANT_ALPHA,[kd]:s.ONE_MINUS_CONSTANT_ALPHA};function P(L,st,W,K,ct,lt,Dt,pe,Ue,Jt){if(L===si){x===!0&&(Et(s.BLEND),x=!1);return}if(x===!1&&(ot(s.BLEND),x=!0),L!==_d){if(L!==m||Jt!==y){if((p!==gi||v!==gi)&&(s.blendEquation(s.FUNC_ADD),p=gi,v=gi),Jt)switch(L){case Fi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Os:s.blendFunc(s.ONE,s.ONE);break;case Ic:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Fi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Os:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ic:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,M=null,C=null,R=null,I.set(0,0,0),N=0,m=L,y=Jt}return}ct=ct||st,lt=lt||W,Dt=Dt||K,(st!==p||ct!==v)&&(s.blendEquationSeparate(Wt[st],Wt[ct]),p=st,v=ct),(W!==S||K!==M||lt!==C||Dt!==R)&&(s.blendFuncSeparate(xe[W],xe[K],xe[lt],xe[Dt]),S=W,M=K,C=lt,R=Dt),(pe.equals(I)===!1||Ue!==N)&&(s.blendColor(pe.r,pe.g,pe.b,Ue),I.copy(pe),N=Ue),m=L,y=!1}function rn(L,st){L.side===qe?Et(s.CULL_FACE):ot(s.CULL_FACE);let W=L.side===Ne;st&&(W=!W),Ht(W),L.blending===Fi&&L.transparent===!1?P(si):P(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let K=L.stencilWrite;a.setTest(K),K&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),oe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(L){_!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),_=L)}function Vt(L){L!==xd?(ot(s.CULL_FACE),L!==T&&(L===Rc?s.cullFace(s.BACK):L===vd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),T=L}function yt(L){L!==B&&(G&&s.lineWidth(L),B=L)}function oe(L,st,W){L?(ot(s.POLYGON_OFFSET_FILL),(O!==st||V!==W)&&(s.polygonOffset(st,W),O=st,V=W)):Et(s.POLYGON_OFFSET_FILL)}function bt(L){L?ot(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function E(L){L===void 0&&(L=s.TEXTURE0+Y-1),nt!==L&&(s.activeTexture(L),nt=L)}function b(L,st,W){W===void 0&&(nt===null?W=s.TEXTURE0+Y-1:W=nt);let K=ut[W];K===void 0&&(K={type:void 0,texture:void 0},ut[W]=K),(K.type!==L||K.texture!==st)&&(nt!==W&&(s.activeTexture(W),nt=W),s.bindTexture(L,st||gt[L]),K.type=L,K.texture=st)}function k(){let L=ut[nt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function at(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Xt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(L){ne.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),ne.copy(L))}function pt(L){q.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function Gt(L,st){let W=c.get(st);W===void 0&&(W=new WeakMap,c.set(st,W));let K=W.get(L);K===void 0&&(K=s.getUniformBlockIndex(st,L.name),W.set(L,K))}function Ut(L,st){let K=c.get(st).get(L);l.get(st)!==K&&(s.uniformBlockBinding(st,K,L.__bindingPointIndex),l.set(st,K))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ut={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,M=null,v=null,C=null,R=null,I=new vt(0,0,0),N=0,y=!1,_=null,T=null,B=null,O=null,V=null,ne.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Et,bindFramebuffer:It,drawBuffers:Ft,useProgram:he,setBlending:P,setMaterial:rn,setFlipSided:Ht,setCullFace:Vt,setLineWidth:yt,setPolygonOffset:oe,setScissorTest:bt,activeTexture:E,bindTexture:b,unbindTexture:k,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:ft,texImage3D:St,updateUBOMapping:Gt,uniformBlockBinding:Ut,texStorage2D:Xt,texStorage3D:Q,texSubImage2D:X,texSubImage3D:xt,compressedTexSubImage2D:at,compressedTexSubImage3D:dt,scissor:At,viewport:pt,reset:se}}function Z_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return f?new OffscreenCanvas(E,b):Ts("canvas")}function x(E,b,k){let $=1,Z=bt(E);if((Z.width>k||Z.height>k)&&($=k/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let X=Math.floor($*Z.width),xt=Math.floor($*Z.height);u===void 0&&(u=g(X,xt));let at=b?g(X,xt):u;return at.width=X,at.height=xt,at.getContext("2d").drawImage(E,0,0,X,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+xt+")."),at}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(E,b,k,$,Z=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=b;if(b===s.RED&&(k===s.FLOAT&&(X=s.R32F),k===s.HALF_FLOAT&&(X=s.R16F),k===s.UNSIGNED_BYTE&&(X=s.R8)),b===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.R8UI),k===s.UNSIGNED_SHORT&&(X=s.R16UI),k===s.UNSIGNED_INT&&(X=s.R32UI),k===s.BYTE&&(X=s.R8I),k===s.SHORT&&(X=s.R16I),k===s.INT&&(X=s.R32I)),b===s.RG&&(k===s.FLOAT&&(X=s.RG32F),k===s.HALF_FLOAT&&(X=s.RG16F),k===s.UNSIGNED_BYTE&&(X=s.RG8)),b===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RG8UI),k===s.UNSIGNED_SHORT&&(X=s.RG16UI),k===s.UNSIGNED_INT&&(X=s.RG32UI),k===s.BYTE&&(X=s.RG8I),k===s.SHORT&&(X=s.RG16I),k===s.INT&&(X=s.RG32I)),b===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RGB8UI),k===s.UNSIGNED_SHORT&&(X=s.RGB16UI),k===s.UNSIGNED_INT&&(X=s.RGB32UI),k===s.BYTE&&(X=s.RGB8I),k===s.SHORT&&(X=s.RGB16I),k===s.INT&&(X=s.RGB32I)),b===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),k===s.UNSIGNED_INT&&(X=s.RGBA32UI),k===s.BYTE&&(X=s.RGBA8I),k===s.SHORT&&(X=s.RGBA16I),k===s.INT&&(X=s.RGBA32I)),b===s.RGB&&k===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),b===s.RGBA){let xt=Z?cr:Bt.getTransfer($);k===s.FLOAT&&(X=s.RGBA32F),k===s.HALF_FLOAT&&(X=s.RGBA16F),k===s.UNSIGNED_BYTE&&(X=xt===te?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(E,b){let k;return E?b===null||b===Ai||b===ts?k=s.DEPTH24_STENCIL8:b===pn?k=s.DEPTH32F_STENCIL8:b===zs&&(k=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ai||b===ts?k=s.DEPTH_COMPONENT24:b===pn?k=s.DEPTH_COMPONENT32F:b===zs&&(k=s.DEPTH_COMPONENT16),k}function C(E,b){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Le&&E.minFilter!==Ge?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function R(E){let b=E.target;b.removeEventListener("dispose",R),N(b),b.isVideoTexture&&h.delete(b)}function I(E){let b=E.target;b.removeEventListener("dispose",I),_(b)}function N(E){let b=n.get(E);if(b.__webglInit===void 0)return;let k=E.source,$=d.get(k);if($){let Z=$[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&y(E),Object.keys($).length===0&&d.delete(k)}n.remove(E)}function y(E){let b=n.get(E);s.deleteTexture(b.__webglTexture);let k=E.source,$=d.get(k);delete $[b.__cacheKey],o.memory.textures--}function _(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let Z=0;Z<b.__webglFramebuffer[$].length;Z++)s.deleteFramebuffer(b.__webglFramebuffer[$][Z]);else s.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)s.deleteFramebuffer(b.__webglFramebuffer[$]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=E.textures;for(let $=0,Z=k.length;$<Z;$++){let X=n.get(k[$]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(k[$])}n.remove(E)}let T=0;function B(){T=0}function O(){let E=T;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),T+=1,E}function V(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function Y(E,b){let k=n.get(E);if(E.isVideoTexture&&yt(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){let $=E.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(k,E,b);return}}e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+b)}function G(E,b){let k=n.get(E);if(E.version>0&&k.__version!==E.version){q(k,E,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+b)}function j(E,b){let k=n.get(E);if(E.version>0&&k.__version!==E.version){q(k,E,b);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+b)}function H(E,b){let k=n.get(E);if(E.version>0&&k.__version!==E.version){tt(k,E,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+b)}let nt={[xi]:s.REPEAT,[Cn]:s.CLAMP_TO_EDGE,[As]:s.MIRRORED_REPEAT},ut={[Le]:s.NEAREST,[Ea]:s.NEAREST_MIPMAP_NEAREST,[Qi]:s.NEAREST_MIPMAP_LINEAR,[Ge]:s.LINEAR,[Fs]:s.LINEAR_MIPMAP_NEAREST,[An]:s.LINEAR_MIPMAP_LINEAR},_t={[Zd]:s.NEVER,[nf]:s.ALWAYS,[jd]:s.LESS,[Xc]:s.LEQUAL,[Jd]:s.EQUAL,[ef]:s.GEQUAL,[Qd]:s.GREATER,[tf]:s.NOTEQUAL};function Ot(E,b){if(b.type===pn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ge||b.magFilter===Fs||b.magFilter===Qi||b.magFilter===An||b.minFilter===Ge||b.minFilter===Fs||b.minFilter===Qi||b.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,nt[b.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,nt[b.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,nt[b.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,ut[b.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,ut[b.minFilter]),b.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,_t[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Le||b.minFilter!==Qi&&b.minFilter!==An||b.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ne(E,b){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",R));let $=b.source,Z=d.get($);Z===void 0&&(Z={},d.set($,Z));let X=V(b);if(X!==E.__cacheKey){Z[X]===void 0&&(Z[X]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Z[X].usedTimes++;let xt=Z[E.__cacheKey];xt!==void 0&&(Z[E.__cacheKey].usedTimes--,xt.usedTimes===0&&y(b)),E.__cacheKey=X,E.__webglTexture=Z[X].texture}return k}function q(E,b,k){let $=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=s.TEXTURE_3D);let Z=ne(E,b),X=b.source;e.bindTexture($,E.__webglTexture,s.TEXTURE0+k);let xt=n.get(X);if(X.version!==xt.__version||Z===!0){e.activeTexture(s.TEXTURE0+k);let at=Bt.getPrimaries(Bt.workingColorSpace),dt=b.colorSpace===oi?null:Bt.getPrimaries(b.colorSpace),Xt=b.colorSpace===oi||at===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Q=x(b.image,!1,i.maxTextureSize);Q=oe(b,Q);let ft=r.convert(b.format,b.colorSpace),St=r.convert(b.type),At=M(b.internalFormat,ft,St,b.colorSpace,b.isVideoTexture);Ot($,b);let pt,Gt=b.mipmaps,Ut=b.isVideoTexture!==!0,se=xt.__version===void 0||Z===!0,L=X.dataReady,st=C(b,Q);if(b.isDepthTexture)At=v(b.format===Bi,b.type),se&&(Ut?e.texStorage2D(s.TEXTURE_2D,1,At,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,At,Q.width,Q.height,0,ft,St,null));else if(b.isDataTexture)if(Gt.length>0){Ut&&se&&e.texStorage2D(s.TEXTURE_2D,st,At,Gt[0].width,Gt[0].height);for(let W=0,K=Gt.length;W<K;W++)pt=Gt[W],Ut?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,St,pt.data):e.texImage2D(s.TEXTURE_2D,W,At,pt.width,pt.height,0,ft,St,pt.data);b.generateMipmaps=!1}else Ut?(se&&e.texStorage2D(s.TEXTURE_2D,st,At,Q.width,Q.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,ft,St,Q.data)):e.texImage2D(s.TEXTURE_2D,0,At,Q.width,Q.height,0,ft,St,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ut&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,At,Gt[0].width,Gt[0].height,Q.depth);for(let W=0,K=Gt.length;W<K;W++)if(pt=Gt[W],b.format!==nn)if(ft!==null)if(Ut){if(L)if(b.layerUpdates.size>0){let ct=Qc(pt.width,pt.height,b.format,b.type);for(let lt of b.layerUpdates){let Dt=pt.data.subarray(lt*ct/pt.data.BYTES_PER_ELEMENT,(lt+1)*ct/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,lt,pt.width,pt.height,1,ft,Dt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,pt.width,pt.height,Q.depth,ft,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,At,pt.width,pt.height,Q.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,pt.width,pt.height,Q.depth,ft,St,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,At,pt.width,pt.height,Q.depth,0,ft,St,pt.data)}else{Ut&&se&&e.texStorage2D(s.TEXTURE_2D,st,At,Gt[0].width,Gt[0].height);for(let W=0,K=Gt.length;W<K;W++)pt=Gt[W],b.format!==nn?ft!==null?Ut?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,At,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,pt.width,pt.height,ft,St,pt.data):e.texImage2D(s.TEXTURE_2D,W,At,pt.width,pt.height,0,ft,St,pt.data)}else if(b.isDataArrayTexture)if(Ut){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,st,At,Q.width,Q.height,Q.depth),L)if(b.layerUpdates.size>0){let W=Qc(Q.width,Q.height,b.format,b.type);for(let K of b.layerUpdates){let ct=Q.data.subarray(K*W/Q.data.BYTES_PER_ELEMENT,(K+1)*W/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,ft,St,ct)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,St,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,At,Q.width,Q.height,Q.depth,0,ft,St,Q.data);else if(b.isData3DTexture)Ut?(se&&e.texStorage3D(s.TEXTURE_3D,st,At,Q.width,Q.height,Q.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,St,Q.data)):e.texImage3D(s.TEXTURE_3D,0,At,Q.width,Q.height,Q.depth,0,ft,St,Q.data);else if(b.isFramebufferTexture){if(se)if(Ut)e.texStorage2D(s.TEXTURE_2D,st,At,Q.width,Q.height);else{let W=Q.width,K=Q.height;for(let ct=0;ct<st;ct++)e.texImage2D(s.TEXTURE_2D,ct,At,W,K,0,ft,St,null),W>>=1,K>>=1}}else if(Gt.length>0){if(Ut&&se){let W=bt(Gt[0]);e.texStorage2D(s.TEXTURE_2D,st,At,W.width,W.height)}for(let W=0,K=Gt.length;W<K;W++)pt=Gt[W],Ut?L&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,ft,St,pt):e.texImage2D(s.TEXTURE_2D,W,At,ft,St,pt);b.generateMipmaps=!1}else if(Ut){if(se){let W=bt(Q);e.texStorage2D(s.TEXTURE_2D,st,At,W.width,W.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,St,Q)}else e.texImage2D(s.TEXTURE_2D,0,At,ft,St,Q);m(b)&&p($),xt.__version=X.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function tt(E,b,k){if(b.image.length!==6)return;let $=ne(E,b),Z=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+k);let X=n.get(Z);if(Z.version!==X.__version||$===!0){e.activeTexture(s.TEXTURE0+k);let xt=Bt.getPrimaries(Bt.workingColorSpace),at=b.colorSpace===oi?null:Bt.getPrimaries(b.colorSpace),dt=b.colorSpace===oi||xt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Xt=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let K=0;K<6;K++)!Xt&&!Q?ft[K]=x(b.image[K],!0,i.maxCubemapSize):ft[K]=Q?b.image[K].image:b.image[K],ft[K]=oe(b,ft[K]);let St=ft[0],At=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),Gt=M(b.internalFormat,At,pt,b.colorSpace),Ut=b.isVideoTexture!==!0,se=X.__version===void 0||$===!0,L=Z.dataReady,st=C(b,St);Ot(s.TEXTURE_CUBE_MAP,b);let W;if(Xt){Ut&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,st,Gt,St.width,St.height);for(let K=0;K<6;K++){W=ft[K].mipmaps;for(let ct=0;ct<W.length;ct++){let lt=W[ct];b.format!==nn?At!==null?Ut?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,lt.width,lt.height,At,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,Gt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,lt.width,lt.height,At,pt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,Gt,lt.width,lt.height,0,At,pt,lt.data)}}}else{if(W=b.mipmaps,Ut&&se){W.length>0&&st++;let K=bt(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,st,Gt,K.width,K.height)}for(let K=0;K<6;K++)if(Q){Ut?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ft[K].width,ft[K].height,At,pt,ft[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,ft[K].width,ft[K].height,0,At,pt,ft[K].data);for(let ct=0;ct<W.length;ct++){let Dt=W[ct].image[K].image;Ut?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,Dt.width,Dt.height,At,pt,Dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,Gt,Dt.width,Dt.height,0,At,pt,Dt.data)}}else{Ut?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,At,pt,ft[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,At,pt,ft[K]);for(let ct=0;ct<W.length;ct++){let lt=W[ct];Ut?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,At,pt,lt.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,Gt,At,pt,lt.image[K])}}}m(b)&&p(s.TEXTURE_CUBE_MAP),X.__version=Z.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function gt(E,b,k,$,Z,X){let xt=r.convert(k.format,k.colorSpace),at=r.convert(k.type),dt=M(k.internalFormat,xt,at,k.colorSpace),Xt=n.get(b),Q=n.get(k);if(Q.__renderTarget=b,!Xt.__hasExternalTextures){let ft=Math.max(1,b.width>>X),St=Math.max(1,b.height>>X);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,dt,ft,St,b.depth,0,xt,at,null):e.texImage2D(Z,X,dt,ft,St,0,xt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Vt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Z,Q.__webglTexture,0,Ht(b)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Z,Q.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(E,b,k){if(s.bindRenderbuffer(s.RENDERBUFFER,E),b.depthBuffer){let $=b.depthTexture,Z=$&&$.isDepthTexture?$.type:null,X=v(b.stencilBuffer,Z),xt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=Ht(b);Vt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,X,b.width,b.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,X,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,X,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,E)}else{let $=b.textures;for(let Z=0;Z<$.length;Z++){let X=$[Z],xt=r.convert(X.format,X.colorSpace),at=r.convert(X.type),dt=M(X.internalFormat,xt,at,X.colorSpace),Xt=Ht(b);k&&Vt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,dt,b.width,b.height):Vt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,dt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,dt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Y(b.depthTexture,0);let Z=$.__webglTexture,X=Ht(b);if(b.depthTexture.format===Oi)Vt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(b.depthTexture.format===Bi)Vt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function It(E){let b=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let $=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=$}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Et(b.__webglFramebuffer,E)}else if(k){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=s.createRenderbuffer(),ot(b.__webglDepthbuffer[$],E,!1);else{let Z=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,X)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ot(b.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Z)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(E,b,k){let $=n.get(E);b!==void 0&&gt($.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&It(E)}function he(E){let b=E.texture,k=n.get(E),$=n.get(b);E.addEventListener("dispose",I);let Z=E.textures,X=E.isWebGLCubeRenderTarget===!0,xt=Z.length>1;if(xt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=b.version,o.memory.textures++),X){k.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[at]=[];for(let dt=0;dt<b.mipmaps.length;dt++)k.__webglFramebuffer[at][dt]=s.createFramebuffer()}else k.__webglFramebuffer[at]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)k.__webglFramebuffer[at]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(xt)for(let at=0,dt=Z.length;at<dt;at++){let Xt=n.get(Z[at]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&Vt(E)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let at=0;at<Z.length;at++){let dt=Z[at];k.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[at]);let Xt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),ft=M(dt.internalFormat,Xt,Q,dt.colorSpace,E.isXRRenderTarget===!0),St=Ht(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,St,ft,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,k.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)gt(k.__webglFramebuffer[at][dt],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else gt(k.__webglFramebuffer[at],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let at=0,dt=Z.length;at<dt;at++){let Xt=Z[at],Q=n.get(Xt);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture),Ot(s.TEXTURE_2D,Xt),gt(k.__webglFramebuffer,E,Xt,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,0),m(Xt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(at=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,$.__webglTexture),Ot(at,b),b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)gt(k.__webglFramebuffer[dt],E,b,s.COLOR_ATTACHMENT0,at,dt);else gt(k.__webglFramebuffer,E,b,s.COLOR_ATTACHMENT0,at,0);m(b)&&p(at),e.unbindTexture()}E.depthBuffer&&It(E)}function Wt(E){let b=E.textures;for(let k=0,$=b.length;k<$;k++){let Z=b[k];if(m(Z)){let X=S(E),xt=n.get(Z).__webglTexture;e.bindTexture(X,xt),p(X),e.unbindTexture()}}}let xe=[],P=[];function rn(E){if(E.samples>0){if(Vt(E)===!1){let b=E.textures,k=E.width,$=E.height,Z=s.COLOR_BUFFER_BIT,X=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(E),at=b.length>1;if(at)for(let dt=0;dt<b.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);let Xt=n.get(b[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,k,$,0,0,k,$,Z,s.NEAREST),l===!0&&(xe.length=0,P.length=0,xe.push(s.COLOR_ATTACHMENT0+dt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(xe.push(X),P.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,xe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let dt=0;dt<b.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[dt]);let Xt=n.get(b[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let b=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ht(E){return Math.min(i.maxSamples,E.samples)}function Vt(E){let b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function yt(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function oe(E,b){let k=E.colorSpace,$=E.format,Z=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==De&&k!==oi&&(Bt.getTransfer(k)===te?($!==nn||Z!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function bt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=Ft,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Vt}function j_(s,t){function e(n,i=oi){let r,o=Bt.getTransfer(i);if(n===Fn)return s.UNSIGNED_BYTE;if(n===Ta)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return s.BYTE;if(n===Uc)return s.SHORT;if(n===zs)return s.UNSIGNED_SHORT;if(n===Aa)return s.INT;if(n===Ai)return s.UNSIGNED_INT;if(n===pn)return s.FLOAT;if(n===Bs)return s.HALF_FLOAT;if(n===Oc)return s.ALPHA;if(n===Fc)return s.RGB;if(n===nn)return s.RGBA;if(n===zc)return s.LUMINANCE;if(n===Bc)return s.LUMINANCE_ALPHA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Bi)return s.DEPTH_STENCIL;if(n===Ra)return s.RED;if(n===Ia)return s.RED_INTEGER;if(n===Hc)return s.RG;if(n===Pa)return s.RG_INTEGER;if(n===La)return s.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===$r)if(o===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Na||n===Ua||n===ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===Fa||n===za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oa||n===Fa)return o===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ba||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Ka||n===Za||n===ja||n===Ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kr||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kr)return o===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var J_={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(J_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Q_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ty=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new we,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:Q_,fragmentShader:ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends In{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new dh,m=e.getContextAttributes(),p=null,S=null,M=[],v=[],C=new et,R=null,I=new Me;I.viewport=new $t;let N=new Me;N.viewport=new $t;let y=[I,N],_=new fa,T=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=M[q];return tt===void 0&&(tt=new Qr,M[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=M[q];return tt===void 0&&(tt=new Qr,M[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=M[q];return tt===void 0&&(tt=new Qr,M[q]=tt),tt.getHandSpace()};function O(q){let tt=v.indexOf(q.inputSource);if(tt===-1)return;let gt=M[tt];gt!==void 0&&(gt.update(q.inputSource,q.frame,c||o),gt.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Y);for(let q=0;q<M.length;q++){let tt=v[q];tt!==null&&(v[q]=null,M[q].disconnect(tt))}T=null,B=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,S=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Pn(f.framebufferWidth,f.framebufferHeight,{format:nn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,gt=null,ot=null;m.depth&&(ot=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?Bi:Oi,gt=m.stencil?ts:Ai);let Et={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Pn(d.textureWidth,d.textureHeight,{format:nn,type:Fn,depthTexture:new Sr(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Y(q){for(let tt=0;tt<q.removed.length;tt++){let gt=q.removed[tt],ot=v.indexOf(gt);ot>=0&&(v[ot]=null,M[ot].disconnect(gt))}for(let tt=0;tt<q.added.length;tt++){let gt=q.added[tt],ot=v.indexOf(gt);if(ot===-1){for(let It=0;It<M.length;It++)if(It>=v.length){v.push(gt),ot=It;break}else if(v[It]===null){v[It]=gt,ot=It;break}if(ot===-1)break}let Et=M[ot];Et&&Et.connect(gt)}}let G=new A,j=new A;function H(q,tt,gt){G.setFromMatrixPosition(tt.matrixWorld),j.setFromMatrixPosition(gt.matrixWorld);let ot=G.distanceTo(j),Et=tt.projectionMatrix.elements,It=gt.projectionMatrix.elements,Ft=Et[14]/(Et[10]-1),he=Et[14]/(Et[10]+1),Wt=(Et[9]+1)/Et[5],xe=(Et[9]-1)/Et[5],P=(Et[8]-1)/Et[0],rn=(It[8]+1)/It[0],Ht=Ft*P,Vt=Ft*rn,yt=ot/(-P+rn),oe=yt*-P;if(tt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(oe),q.translateZ(yt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Et[10]===-1)q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let bt=Ft+yt,E=he+yt,b=Ht-oe,k=Vt+(ot-oe),$=Wt*he/E*bt,Z=xe*he/E*bt;q.projectionMatrix.makePerspective(b,k,$,Z,bt,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function nt(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let tt=q.near,gt=q.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),_.near=N.near=I.near=tt,_.far=N.far=I.far=gt,(T!==_.near||B!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,B=_.far),I.layers.mask=q.layers.mask|2,N.layers.mask=q.layers.mask|4,_.layers.mask=I.layers.mask|N.layers.mask;let ot=q.parent,Et=_.cameras;nt(_,ot);for(let It=0;It<Et.length;It++)nt(Et[It],ot);Et.length===2?H(_,I,N):_.projectionMatrix.copy(I.projectionMatrix),ut(q,_,ot)};function ut(q,tt,gt){gt===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(gt.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Gi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let _t=null;function Ot(q,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ot=!1;gt.length!==_.cameras.length&&(_.cameras.length=0,ot=!0);for(let It=0;It<gt.length;It++){let Ft=gt[It],he=null;if(f!==null)he=f.getViewport(Ft);else{let xe=u.getViewSubImage(d,Ft);he=xe.viewport,It===0&&(t.setRenderTargetTextures(S,xe.colorTexture,d.ignoreDepthValues?void 0:xe.depthStencilTexture),t.setRenderTarget(S))}let Wt=y[It];Wt===void 0&&(Wt=new Me,Wt.layers.enable(It),Wt.viewport=new $t,y[It]=Wt),Wt.matrix.fromArray(Ft.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Ft.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(he.x,he.y,he.width,he.height),It===0&&(_.matrix.copy(Wt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ot===!0&&_.cameras.push(Wt)}let Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let It=u.getDepthInformation(gt[0]);It&&It.isValid&&It.texture&&x.init(t,It,i.renderState)}}for(let gt=0;gt<M.length;gt++){let ot=v[gt],Et=M[gt];ot!==null&&Et!==void 0&&Et.update(ot,tt,c||o)}_t&&_t(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let ne=new Ff;ne.setAnimationLoop(Ot),this.setAnimationLoop=function(q){_t=q},this.dispose=function(){}}},ss=new Sn,ey=new Ct;function ny(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ne&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ne&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),M=S.envMap,v=S.envMapRotation;M&&(m.envMap.value=M,ss.copy(v),ss.x*=-1,ss.y*=-1,ss.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(ey.makeRotationFromEuler(ss)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ne&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function iy(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let v=M.program;n.uniformBlockBinding(S,v)}function c(S,M){let v=i[S.id];v===void 0&&(g(S),v=h(S),i[S.id]=v,S.addEventListener("dispose",m));let C=M.program;n.updateUBOMapping(S,C);let R=t.render.frame;r[S.id]!==R&&(d(S),r[S.id]=R)}function h(S){let M=u();S.__bindingPointIndex=M;let v=s.createBuffer(),C=S.__size,R=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,C,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let M=i[S.id],v=S.uniforms,C=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let R=0,I=v.length;R<I;R++){let N=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,_=N.length;y<_;y++){let T=N[y];if(f(T,R,y,C)===!0){let B=T.__offset,O=Array.isArray(T.value)?T.value:[T.value],V=0;for(let Y=0;Y<O.length;Y++){let G=O[Y],j=x(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,B+V,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,M,v,C){let R=S.value,I=M+"_"+v;if(C[I]===void 0)return typeof R=="number"||typeof R=="boolean"?C[I]=R:C[I]=R.clone(),!0;{let N=C[I];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return C[I]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function g(S){let M=S.uniforms,v=0,C=16;for(let I=0,N=M.length;I<N;I++){let y=Array.isArray(M[I])?M[I]:[M[I]];for(let _=0,T=y.length;_<T;_++){let B=y[_],O=Array.isArray(B.value)?B.value:[B.value];for(let V=0,Y=O.length;V<Y;V++){let G=O[V],j=x(G),H=v%C,nt=H%j.boundary,ut=H+nt;v+=nt,ut!==0&&C-ut<j.storage&&(v+=C-ut),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=j.storage}}}let R=v%C;return R>0&&(v+=C-R),S.__size=v,S.__cache={},this}function x(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){let M=S.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(let S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var cl=class{constructor(t={}){let{canvas:e=sf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this.toneMapping=ri,this.toneMappingExposure=1;let v=this,C=!1,R=0,I=0,N=null,y=-1,_=null,T=new $t,B=new $t,O=null,V=new vt(0),Y=0,G=e.width,j=e.height,H=1,nt=null,ut=null,_t=new $t(0,0,G,j),Ot=new $t(0,0,G,j),ne=!1,q=new Ls,tt=!1,gt=!1,ot=new Ct,Et=new Ct,It=new A,Ft=new $t,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function xe(){return N===null?H:1}let P=n;function rn(w,D){return e.getContext(w,D)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"171"}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",lt,!1),P===null){let D="webgl2";if(P=rn(D,w),P===null)throw rn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ht,Vt,yt,oe,bt,E,b,k,$,Z,X,xt,at,dt,Xt,Q,ft,St,At,pt,Gt,Ut,se,L;function st(){Ht=new yv(P),Ht.init(),Ut=new j_(P,Ht),Vt=new pv(P,Ht,t,Ut),yt=new K_(P,Ht),Vt.reverseDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),oe=new wv(P),bt=new k_,E=new Z_(P,Ht,yt,bt,Vt,Ut,oe),b=new gv(v),k=new _v(v),$=new Ig(P),se=new dv(P,$),Z=new bv(P,$,oe,se),X=new Ev(P,Z,$,oe),At=new Sv(P,Vt,E),Q=new mv(bt),xt=new U_(v,b,k,Ht,Vt,se,Q),at=new ny(v,bt),dt=new F_,Xt=new W_(Ht),St=new uv(v,b,k,yt,X,f,l),ft=new Y_(v,X,Vt),L=new iy(P,oe,Vt,yt),pt=new fv(P,Ht,oe),Gt=new Mv(P,Ht,oe),oe.programs=xt.programs,v.capabilities=Vt,v.extensions=Ht,v.properties=bt,v.renderLists=dt,v.shadowMap=ft,v.state=yt,v.info=oe}st();let W=new fh(v,P);this.xr=W,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=Ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(G,j,!1))},this.getSize=function(w){return w.set(G,j)},this.setSize=function(w,D,F=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,j=D,e.width=Math.floor(w*H),e.height=Math.floor(D*H),F===!0&&(e.style.width=w+"px",e.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(G*H,j*H).floor()},this.setDrawingBufferSize=function(w,D,F){G=w,j=D,H=F,e.width=Math.floor(w*F),e.height=Math.floor(D*F),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(T)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,D,F,z){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,D,F,z),yt.viewport(T.copy(_t).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Ot)},this.setScissor=function(w,D,F,z){w.isVector4?Ot.set(w.x,w.y,w.z,w.w):Ot.set(w,D,F,z),yt.scissor(B.copy(Ot).multiplyScalar(H).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(w){yt.setScissorTest(ne=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(w=!0,D=!0,F=!0){let z=0;if(w){let U=!1;if(N!==null){let J=N.texture.format;U=J===La||J===Pa||J===Ia}if(U){let J=N.texture.type,rt=J===Fn||J===Ai||J===zs||J===ts||J===Ta||J===Ca,ht=St.getClearColor(),mt=St.getClearAlpha(),Tt=ht.r,Rt=ht.g,Mt=ht.b;rt?(g[0]=Tt,g[1]=Rt,g[2]=Mt,g[3]=mt,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Tt,x[1]=Rt,x[2]=Mt,x[3]=mt,P.clearBufferiv(P.COLOR,0,x))}else z|=P.COLOR_BUFFER_BIT}D&&(z|=P.DEPTH_BUFFER_BIT),F&&(z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),St.dispose(),dt.dispose(),Xt.dispose(),bt.dispose(),b.dispose(),k.dispose(),X.dispose(),se.dispose(),L.dispose(),xt.dispose(),W.dispose(),W.removeEventListener("sessionstart",wu),W.removeEventListener("sessionend",Su),Ii.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=oe.autoReset,D=ft.enabled,F=ft.autoUpdate,z=ft.needsUpdate,U=ft.type;st(),oe.autoReset=w,ft.enabled=D,ft.autoUpdate=F,ft.needsUpdate=z,ft.type=U}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Dt(w){let D=w.target;D.removeEventListener("dispose",Dt),pe(D)}function pe(w){Ue(w),bt.remove(w)}function Ue(w){let D=bt.get(w).programs;D!==void 0&&(D.forEach(function(F){xt.releaseProgram(F)}),w.isShaderMaterial&&xt.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,F,z,U,J){D===null&&(D=he);let rt=U.isMesh&&U.matrixWorld.determinant()<0,ht=im(w,D,F,z,U);yt.setMaterial(z,rt);let mt=F.index,Tt=1;if(z.wireframe===!0){if(mt=Z.getWireframeAttribute(F),mt===void 0)return;Tt=2}let Rt=F.drawRange,Mt=F.attributes.position,qt=Rt.start*Tt,Kt=(Rt.start+Rt.count)*Tt;J!==null&&(qt=Math.max(qt,J.start*Tt),Kt=Math.min(Kt,(J.start+J.count)*Tt)),mt!==null?(qt=Math.max(qt,0),Kt=Math.min(Kt,mt.count)):Mt!=null&&(qt=Math.max(qt,0),Kt=Math.min(Kt,Mt.count));let ye=Kt-qt;if(ye<0||ye===1/0)return;se.setup(U,z,ht,F,mt);let me,Yt=pt;if(mt!==null&&(me=$.get(mt),Yt=Gt,Yt.setIndex(me)),U.isMesh)z.wireframe===!0?(yt.setLineWidth(z.wireframeLinewidth*xe()),Yt.setMode(P.LINES)):Yt.setMode(P.TRIANGLES);else if(U.isLine){let wt=z.linewidth;wt===void 0&&(wt=1),yt.setLineWidth(wt*xe()),U.isLineSegments?Yt.setMode(P.LINES):U.isLineLoop?Yt.setMode(P.LINE_LOOP):Yt.setMode(P.LINE_STRIP)}else U.isPoints?Yt.setMode(P.POINTS):U.isSprite&&Yt.setMode(P.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Yt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Yt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let wt=U._multiDrawStarts,Pe=U._multiDrawCounts,Zt=U._multiDrawCount,vn=mt?$.get(mt).bytesPerElement:1,ls=bt.get(z).currentProgram.getUniforms();for(let je=0;je<Zt;je++)ls.setValue(P,"_gl_DrawID",je),Yt.render(wt[je]/vn,Pe[je])}else if(U.isInstancedMesh)Yt.renderInstances(qt,ye,U.count);else if(F.isInstancedBufferGeometry){let wt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Pe=Math.min(F.instanceCount,wt);Yt.renderInstances(qt,ye,Pe)}else Yt.render(qt,ye)};function Jt(w,D,F){w.transparent===!0&&w.side===qe&&w.forceSinglePass===!1?(w.side=Ne,w.needsUpdate=!0,ho(w,D,F),w.side=wn,w.needsUpdate=!0,ho(w,D,F),w.side=qe):ho(w,D,F)}this.compile=function(w,D,F=null){F===null&&(F=w),p=Xt.get(F),p.init(D),M.push(p),F.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),w!==F&&w.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let z=new Set;return w.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let J=U.material;if(J)if(Array.isArray(J))for(let rt=0;rt<J.length;rt++){let ht=J[rt];Jt(ht,F,U),z.add(ht)}else Jt(J,F,U),z.add(J)}),M.pop(),p=null,z},this.compileAsync=function(w,D,F=null){let z=this.compile(w,D,F);return new Promise(U=>{function J(){if(z.forEach(function(rt){bt.get(rt).currentProgram.isReady()&&z.delete(rt)}),z.size===0){U(w);return}setTimeout(J,10)}Ht.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let xn=null;function Hn(w){xn&&xn(w)}function wu(){Ii.stop()}function Su(){Ii.start()}let Ii=new Ff;Ii.setAnimationLoop(Hn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(w){xn=w,W.setAnimationLoop(w),w===null?Ii.stop():Ii.start()},W.addEventListener("sessionstart",wu),W.addEventListener("sessionend",Su),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(D),D=W.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,D,N),p=Xt.get(w,M.length),p.init(D),M.push(p),Et.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q.setFromProjectionMatrix(Et),gt=this.localClippingEnabled,tt=Q.init(this.clippingPlanes,gt),m=dt.get(w,S.length),m.init(),S.push(m),W.enabled===!0&&W.isPresenting===!0){let J=v.xr.getDepthSensingMesh();J!==null&&zl(J,D,-1/0,v.sortObjects)}zl(w,D,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,ut),Wt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Wt&&St.addToRenderList(m,w),this.info.render.frame++,tt===!0&&Q.beginShadows();let F=p.state.shadowsArray;ft.render(F,w,D),tt===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,U=m.transmissive;if(p.setupLights(),D.isArrayCamera){let J=D.cameras;if(U.length>0)for(let rt=0,ht=J.length;rt<ht;rt++){let mt=J[rt];Au(z,U,w,mt)}Wt&&St.render(w);for(let rt=0,ht=J.length;rt<ht;rt++){let mt=J[rt];Eu(m,w,mt,mt.viewport)}}else U.length>0&&Au(z,U,w,D),Wt&&St.render(w),Eu(m,w,D);N!==null&&(E.updateMultisampleRenderTarget(N),E.updateRenderTargetMipmap(N)),w.isScene===!0&&w.onAfterRender(v,w,D),se.resetDefaultState(),y=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],tt===!0&&Q.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function zl(w,D,F,z){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)F=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){z&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);let rt=X.update(w),ht=w.material;ht.visible&&m.push(w,rt,ht,F,Ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){let rt=X.update(w),ht=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),Ft.copy(rt.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(ht)){let mt=rt.groups;for(let Tt=0,Rt=mt.length;Tt<Rt;Tt++){let Mt=mt[Tt],qt=ht[Mt.materialIndex];qt&&qt.visible&&m.push(w,rt,qt,F,Ft.z,Mt)}}else ht.visible&&m.push(w,rt,ht,F,Ft.z,null)}}let J=w.children;for(let rt=0,ht=J.length;rt<ht;rt++)zl(J[rt],D,F,z)}function Eu(w,D,F,z){let U=w.opaque,J=w.transmissive,rt=w.transparent;p.setupLightsView(F),tt===!0&&Q.setGlobalState(v.clippingPlanes,F),z&&yt.viewport(T.copy(z)),U.length>0&&co(U,D,F),J.length>0&&co(J,D,F),rt.length>0&&co(rt,D,F),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Au(w,D,F,z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new Pn(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Bs:Fn,minFilter:An,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bt.workingColorSpace}));let J=p.state.transmissionRenderTarget[z.id],rt=z.viewport||T;J.setSize(rt.z,rt.w);let ht=v.getRenderTarget();v.setRenderTarget(J),v.getClearColor(V),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&St.render(F);let mt=v.toneMapping;v.toneMapping=ri;let Tt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),tt===!0&&Q.setGlobalState(v.clippingPlanes,z),co(w,F,z),E.updateMultisampleRenderTarget(J),E.updateRenderTargetMipmap(J),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Mt=0,qt=D.length;Mt<qt;Mt++){let Kt=D[Mt],ye=Kt.object,me=Kt.geometry,Yt=Kt.material,wt=Kt.group;if(Yt.side===qe&&ye.layers.test(z.layers)){let Pe=Yt.side;Yt.side=Ne,Yt.needsUpdate=!0,Tu(ye,F,z,me,Yt,wt),Yt.side=Pe,Yt.needsUpdate=!0,Rt=!0}}Rt===!0&&(E.updateMultisampleRenderTarget(J),E.updateRenderTargetMipmap(J))}v.setRenderTarget(ht),v.setClearColor(V,Y),Tt!==void 0&&(z.viewport=Tt),v.toneMapping=mt}function co(w,D,F){let z=D.isScene===!0?D.overrideMaterial:null;for(let U=0,J=w.length;U<J;U++){let rt=w[U],ht=rt.object,mt=rt.geometry,Tt=z===null?rt.material:z,Rt=rt.group;ht.layers.test(F.layers)&&Tu(ht,D,F,mt,Tt,Rt)}}function Tu(w,D,F,z,U,J){w.onBeforeRender(v,D,F,z,U,J),w.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),U.onBeforeRender(v,D,F,z,w,J),U.transparent===!0&&U.side===qe&&U.forceSinglePass===!1?(U.side=Ne,U.needsUpdate=!0,v.renderBufferDirect(F,D,z,U,w,J),U.side=wn,U.needsUpdate=!0,v.renderBufferDirect(F,D,z,U,w,J),U.side=qe):v.renderBufferDirect(F,D,z,U,w,J),w.onAfterRender(v,D,F,z,U,J)}function ho(w,D,F){D.isScene!==!0&&(D=he);let z=bt.get(w),U=p.state.lights,J=p.state.shadowsArray,rt=U.state.version,ht=xt.getParameters(w,U.state,J,D,F),mt=xt.getProgramCacheKey(ht),Tt=z.programs;z.environment=w.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(w.isMeshStandardMaterial?k:b).get(w.envMap||z.environment),z.envMapRotation=z.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Tt===void 0&&(w.addEventListener("dispose",Dt),Tt=new Map,z.programs=Tt);let Rt=Tt.get(mt);if(Rt!==void 0){if(z.currentProgram===Rt&&z.lightsStateVersion===rt)return Ru(w,ht),Rt}else ht.uniforms=xt.getUniforms(w),w.onBeforeCompile(ht,v),Rt=xt.acquireProgram(ht,mt),Tt.set(mt,Rt),z.uniforms=ht.uniforms;let Mt=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Mt.clippingPlanes=Q.uniform),Ru(w,ht),z.needsLights=rm(w),z.lightsStateVersion=rt,z.needsLights&&(Mt.ambientLightColor.value=U.state.ambient,Mt.lightProbe.value=U.state.probe,Mt.directionalLights.value=U.state.directional,Mt.directionalLightShadows.value=U.state.directionalShadow,Mt.spotLights.value=U.state.spot,Mt.spotLightShadows.value=U.state.spotShadow,Mt.rectAreaLights.value=U.state.rectArea,Mt.ltc_1.value=U.state.rectAreaLTC1,Mt.ltc_2.value=U.state.rectAreaLTC2,Mt.pointLights.value=U.state.point,Mt.pointLightShadows.value=U.state.pointShadow,Mt.hemisphereLights.value=U.state.hemi,Mt.directionalShadowMap.value=U.state.directionalShadowMap,Mt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Mt.spotShadowMap.value=U.state.spotShadowMap,Mt.spotLightMatrix.value=U.state.spotLightMatrix,Mt.spotLightMap.value=U.state.spotLightMap,Mt.pointShadowMap.value=U.state.pointShadowMap,Mt.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Rt,z.uniformsList=null,Rt}function Cu(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Ws.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Ru(w,D){let F=bt.get(w);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function im(w,D,F,z,U){D.isScene!==!0&&(D=he),E.resetTextureUnits();let J=D.fog,rt=z.isMeshStandardMaterial?D.environment:null,ht=N===null?v.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:De,mt=(z.isMeshStandardMaterial?k:b).get(z.envMap||rt),Tt=z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Rt=!!F.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Mt=!!F.morphAttributes.position,qt=!!F.morphAttributes.normal,Kt=!!F.morphAttributes.color,ye=ri;z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(ye=v.toneMapping);let me=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Yt=me!==void 0?me.length:0,wt=bt.get(z),Pe=p.state.lights;if(tt===!0&&(gt===!0||w!==_)){let He=w===_&&z.id===y;Q.setState(z,w,He)}let Zt=!1;z.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Pe.state.version||wt.outputColorSpace!==ht||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==mt||z.fog===!0&&wt.fog!==J||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Q.numPlanes||wt.numIntersection!==Q.numIntersection)||wt.vertexAlphas!==Tt||wt.vertexTangents!==Rt||wt.morphTargets!==Mt||wt.morphNormals!==qt||wt.morphColors!==Kt||wt.toneMapping!==ye||wt.morphTargetsCount!==Yt)&&(Zt=!0):(Zt=!0,wt.__version=z.version);let vn=wt.currentProgram;Zt===!0&&(vn=ho(z,D,U));let ls=!1,je=!1,js=!1,ae=vn.getUniforms(),on=wt.uniforms;if(yt.useProgram(vn.program)&&(ls=!0,je=!0,js=!0),z.id!==y&&(y=z.id,je=!0),ls||_!==w){yt.buffers.depth.getReversed()?(ot.copy(w.projectionMatrix),of(ot),af(ot),ae.setValue(P,"projectionMatrix",ot)):ae.setValue(P,"projectionMatrix",w.projectionMatrix),ae.setValue(P,"viewMatrix",w.matrixWorldInverse);let Ye=ae.map.cameraPosition;Ye!==void 0&&Ye.setValue(P,It.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&ae.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ae.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),_!==w&&(_=w,je=!0,js=!0)}if(U.isSkinnedMesh){ae.setOptional(P,U,"bindMatrix"),ae.setOptional(P,U,"bindMatrixInverse");let He=U.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),ae.setValue(P,"boneTexture",He.boneTexture,E))}U.isBatchedMesh&&(ae.setOptional(P,U,"batchingTexture"),ae.setValue(P,"batchingTexture",U._matricesTexture,E),ae.setOptional(P,U,"batchingIdTexture"),ae.setValue(P,"batchingIdTexture",U._indirectTexture,E),ae.setOptional(P,U,"batchingColorTexture"),U._colorsTexture!==null&&ae.setValue(P,"batchingColorTexture",U._colorsTexture,E));let an=F.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&At.update(U,F,vn),(je||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,ae.setValue(P,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(on.envMap.value=mt,on.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(on.envMapIntensity.value=D.environmentIntensity),je&&(ae.setValue(P,"toneMappingExposure",v.toneMappingExposure),wt.needsLights&&sm(on,js),J&&z.fog===!0&&at.refreshFogUniforms(on,J),at.refreshMaterialUniforms(on,z,H,j,p.state.transmissionRenderTarget[w.id]),Ws.upload(P,Cu(wt),on,E)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ws.upload(P,Cu(wt),on,E),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ae.setValue(P,"center",U.center),ae.setValue(P,"modelViewMatrix",U.modelViewMatrix),ae.setValue(P,"normalMatrix",U.normalMatrix),ae.setValue(P,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let He=z.uniformsGroups;for(let Ye=0,Bl=He.length;Ye<Bl;Ye++){let Pi=He[Ye];L.update(Pi,vn),L.bind(Pi,vn)}}return vn}function sm(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function rm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,D,F){bt.get(w.texture).__webglTexture=D,bt.get(w.depthTexture).__webglTexture=F;let z=bt.get(w);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=F===void 0,z.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){let F=bt.get(w);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,F=0){N=w,R=D,I=F;let z=!0,U=null,J=!1,rt=!1;if(w){let mt=bt.get(w);if(mt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(P.FRAMEBUFFER,null),z=!1;else if(mt.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(mt.__hasExternalTextures)E.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Mt=w.depthTexture;if(mt.__boundDepthTexture!==Mt){if(Mt!==null&&bt.has(Mt)&&(w.width!==Mt.image.width||w.height!==Mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}let Tt=w.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(rt=!0);let Rt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Rt[D])?U=Rt[D][F]:U=Rt[D],J=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?U=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Rt)?U=Rt[F]:U=Rt,T.copy(w.viewport),B.copy(w.scissor),O=w.scissorTest}else T.copy(_t).multiplyScalar(H).floor(),B.copy(Ot).multiplyScalar(H).floor(),O=ne;if(yt.bindFramebuffer(P.FRAMEBUFFER,U)&&z&&yt.drawBuffers(w,U),yt.viewport(T),yt.scissor(B),yt.setScissorTest(O),J){let mt=bt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+D,mt.__webglTexture,F)}else if(rt){let mt=bt.get(w.texture),Tt=D||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,mt.__webglTexture,F||0,Tt)}y=-1},this.readRenderTargetPixels=function(w,D,F,z,U,J,rt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&rt!==void 0&&(ht=ht[rt]),ht){yt.bindFramebuffer(P.FRAMEBUFFER,ht);try{let mt=w.texture,Tt=mt.format,Rt=mt.type;if(!Vt.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-z&&F>=0&&F<=w.height-U&&P.readPixels(D,F,z,U,Ut.convert(Tt),Ut.convert(Rt),J)}finally{let mt=N!==null?bt.get(N).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(w,D,F,z,U,J,rt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&rt!==void 0&&(ht=ht[rt]),ht){let mt=w.texture,Tt=mt.format,Rt=mt.type;if(!Vt.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-z&&F>=0&&F<=w.height-U){yt.bindFramebuffer(P.FRAMEBUFFER,ht);let Mt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Mt),P.bufferData(P.PIXEL_PACK_BUFFER,J.byteLength,P.STREAM_READ),P.readPixels(D,F,z,U,Ut.convert(Tt),Ut.convert(Rt),0);let qt=N!==null?bt.get(N).__webglFramebuffer:null;yt.bindFramebuffer(P.FRAMEBUFFER,qt);let Kt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await rf(P,Kt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Mt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,J),P.deleteBuffer(Mt),P.deleteSync(Kt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,F=0){w.isTexture!==!0&&(es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);let z=Math.pow(2,-F),U=Math.floor(w.image.width*z),J=Math.floor(w.image.height*z),rt=D!==null?D.x:0,ht=D!==null?D.y:0;E.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,F,0,0,rt,ht,U,J),yt.unbindTexture()};let om=P.createFramebuffer(),am=P.createFramebuffer();this.copyTextureToTexture=function(w,D,F=null,z=null,U=0,J=null){w.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1],D=arguments[2],J=arguments[3]||0,F=null),J===null&&(U!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=U,U=0):J=0);let rt,ht,mt,Tt,Rt,Mt,qt,Kt,ye,me=w.isCompressedTexture?w.mipmaps[J]:w.image;if(F!==null)rt=F.max.x-F.min.x,ht=F.max.y-F.min.y,mt=F.isBox3?F.max.z-F.min.z:1,Tt=F.min.x,Rt=F.min.y,Mt=F.isBox3?F.min.z:0;else{let an=Math.pow(2,-U);rt=Math.floor(me.width*an),ht=Math.floor(me.height*an),w.isDataArrayTexture?mt=me.depth:w.isData3DTexture?mt=Math.floor(me.depth*an):mt=1,Tt=0,Rt=0,Mt=0}z!==null?(qt=z.x,Kt=z.y,ye=z.z):(qt=0,Kt=0,ye=0);let Yt=Ut.convert(D.format),wt=Ut.convert(D.type),Pe;D.isData3DTexture?(E.setTexture3D(D,0),Pe=P.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(E.setTexture2DArray(D,0),Pe=P.TEXTURE_2D_ARRAY):(E.setTexture2D(D,0),Pe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,D.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,D.unpackAlignment);let Zt=P.getParameter(P.UNPACK_ROW_LENGTH),vn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ls=P.getParameter(P.UNPACK_SKIP_PIXELS),je=P.getParameter(P.UNPACK_SKIP_ROWS),js=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,me.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,me.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Tt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Rt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Mt);let ae=w.isDataArrayTexture||w.isData3DTexture,on=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let an=bt.get(w),He=bt.get(D),Ye=bt.get(an.__renderTarget),Bl=bt.get(He.__renderTarget);yt.bindFramebuffer(P.READ_FRAMEBUFFER,Ye.__webglFramebuffer),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Bl.__webglFramebuffer);for(let Pi=0;Pi<mt;Pi++)ae&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,U,Mt+Pi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(D).__webglTexture,J,ye+Pi)),P.blitFramebuffer(Tt,Rt,rt,ht,qt,Kt,rt,ht,P.DEPTH_BUFFER_BIT,P.NEAREST);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(U!==0||w.isRenderTargetTexture||bt.has(w)){let an=bt.get(w),He=bt.get(D);yt.bindFramebuffer(P.READ_FRAMEBUFFER,om),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,am);for(let Ye=0;Ye<mt;Ye++)ae?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,an.__webglTexture,U,Mt+Ye):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,an.__webglTexture,U),on?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,He.__webglTexture,J,ye+Ye):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,He.__webglTexture,J),U!==0?P.blitFramebuffer(Tt,Rt,rt,ht,qt,Kt,rt,ht,P.COLOR_BUFFER_BIT,P.NEAREST):on?P.copyTexSubImage3D(Pe,J,qt,Kt,ye+Ye,Tt,Rt,rt,ht):P.copyTexSubImage2D(Pe,J,qt,Kt,Tt,Rt,rt,ht);yt.bindFramebuffer(P.READ_FRAMEBUFFER,null),yt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else on?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Pe,J,qt,Kt,ye,rt,ht,mt,Yt,wt,me.data):D.isCompressedArrayTexture?P.compressedTexSubImage3D(Pe,J,qt,Kt,ye,rt,ht,mt,Yt,me.data):P.texSubImage3D(Pe,J,qt,Kt,ye,rt,ht,mt,Yt,wt,me):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,J,qt,Kt,rt,ht,Yt,wt,me.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,J,qt,Kt,me.width,me.height,Yt,me.data):P.texSubImage2D(P.TEXTURE_2D,J,qt,Kt,rt,ht,Yt,wt,me);P.pixelStorei(P.UNPACK_ROW_LENGTH,Zt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ls),P.pixelStorei(P.UNPACK_SKIP_ROWS,je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,js),J===0&&D.generateMipmaps&&P.generateMipmap(Pe),yt.unbindTexture()},this.copyTextureToTexture3D=function(w,D,F=null,z=null,U=0){return w.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,z=arguments[1]||null,w=arguments[2],D=arguments[3],U=arguments[4]||0),es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,F,z,U)},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),yt.unbindTexture()},this.resetState=function(){R=0,I=0,N=null,yt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Bt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Bt._getUnpackColorSpace()}};function mh(s,t){if(t===Gc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Hs||t===Zr){let e=s.getIndex();if(e===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=e.count-2,i=[];if(t===Hs)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}var ul=class extends Un{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Mh(e)}),this.register(function(e){return new wh(e)}),this.register(function(e){return new Lh(e)}),this.register(function(e){return new Dh(e)}),this.register(function(e){return new Nh(e)}),this.register(function(e){return new Eh(e)}),this.register(function(e){return new Ah(e)}),this.register(function(e){return new Th(e)}),this.register(function(e){return new Ch(e)}),this.register(function(e){return new bh(e)}),this.register(function(e){return new Rh(e)}),this.register(function(e){return new Sh(e)}),this.register(function(e){return new Ph(e)}),this.register(function(e){return new Ih(e)}),this.register(function(e){return new _h(e)}),this.register(function(e){return new Uh(e)}),this.register(function(e){return new kh(e)})}load(t,e,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ii.extractUrlBase(t);o=ii.resolveURL(c,this.path)}else o=ii.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new ks(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r,o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Yf){try{o[zt.KHR_BINARY_GLTF]=new Oh(t)}catch(u){i&&i(u);return}r=JSON.parse(o[zt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Wh(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case zt.KHR_MATERIALS_UNLIT:o[u]=new yh;break;case zt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Fh(r,this.dracoLoader);break;case zt.KHR_TEXTURE_TRANSFORM:o[u]=new zh;break;case zt.KHR_MESH_QUANTIZATION:o[u]=new Bh;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}};function sy(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}var zt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_h=class{constructor(t){this.parser=t,this.name=zt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],c,h=new vt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],De);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Zi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ni(h),c.distance=u;break;case"spot":c=new $i(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},yh=class{constructor(){this.name=zt.KHR_MATERIALS_UNLIT}getMaterialType(){return ve}extendParams(t,e,n){let i=[];t.color=new vt(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],De),t.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,ue))}return Promise.all(i)}},bh=class{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}},Mh=class{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$e}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new et(a,a)}return Promise.all(r)}},wh=class{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$e}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Sh=class{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$e}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Eh=class{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$e}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new vt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],De)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,ue)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ah=class{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$e}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Th=class{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$e}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new vt().setRGB(a[0],a[1],a[2],De),Promise.all(r)}},Ch=class{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$e}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Rh=class{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$e}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new vt().setRGB(a[0],a[1],a[2],De),o.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,ue)),Promise.all(r)}},Ih=class{constructor(t){this.parser=t,this.name=zt.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$e}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ph=class{constructor(t){this.parser=t,this.name=zt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:$e}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Lh=class{constructor(t){this.parser=t,this.name=zt.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Dh=class{constructor(t){this.parser=t,this.name=zt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Nh=class{constructor(t){this.parser=t,this.name=zt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}},Uh=class{constructor(t){this.name=zt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},kh=class{constructor(t){this.name=zt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==mn.TRIANGLES&&c.mode!==mn.TRIANGLE_STRIP&&c.mode!==mn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let x=new Ct,m=new A,p=new We,S=new A(1,1,1),M=new br(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&S.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,x.compose(m,p,S));for(let v in l)if(v==="_COLOR_0"){let C=l[v];M.instanceColor=new yi(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);le.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Yf="glTF",to=12,Gf={JSON:1313821514,BIN:5130562},Oh=class{constructor(t){this.name=zt.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,to),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Yf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-to,r=new DataView(t,to),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Gf.JSON){let c=new Uint8Array(t,to+o,a);this.content=n.decode(c)}else if(l===Gf.BIN){let c=to+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fh=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=zt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Vh[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Vh[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],f=Ys[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},a,c,De,d)})})}},zh=class{constructor(){this.name=zt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Bh=class{constructor(){this.name=zt.KHR_MESH_QUANTIZATION}},dl=class extends Qn{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,x=g-c,m=-2*f+3*d,p=f-d,S=1-m,M=p-d+u;for(let v=0;v!==a;v++){let C=o[x+v+a],R=o[x+v+l]*h,I=o[g+v+a],N=o[g+v]*h;r[v]=S*C+M*R+m*I+p*N}return r}},ry=new We,Hh=class extends dl{interpolate_(t,e,n,i){let r=super.interpolate_(t,e,n,i);return ry.fromArray(r).normalize().toArray(r),r}},mn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wf={9728:Le,9729:Ge,9984:Ea,9985:Fs,9986:Qi,9987:An},Xf={33071:Cn,33648:As,10497:xi},gh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ti={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},oy={CUBICSPLINE:void 0,LINEAR:Vi,STEP:Hi},xh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ay(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new fn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:wn})),s.DefaultMaterial}function as(s,t,e){for(let n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ai(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function ly(s,t,e){let n=!1,i=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function cy(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hy(s){let t,e=s.extensions&&s.extensions[zt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+vh(e.attributes):t=s.indices+":"+vh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+vh(s.targets[n]);return t}function vh(s){let t="",e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Gh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var dy=new Ct,Wh=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new sy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Or(this.options.manager):this.textureLoader=new Hr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ks(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return as(r,a,i),ai(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[zt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(ii.resolveURL(e.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=gh[i.type],a=Ys[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new re(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=gh[i.type],c=Ys[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,M=e.cache.get(S);M||(x=new c(a,p*f,i.count*f/h),M=new Rs(x,f/h),e.cache.add(S,M)),m=new Is(M,l,d%f/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new re(x,l,g);if(i.sparse!==void 0){let p=gh.SCALAR,S=Ys[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,C=new S(o[1],M,i.sparse.count*p),R=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new re(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,N=C.length;I<N;I++){let y=C[I];if(m.setX(y,R[I*l]),l>=2&&m.setY(y,R[I*l+1]),l>=3&&m.setZ(y,R[I*l+2]),l>=4&&m.setW(y,R[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let i=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Wf[d.magFilter]||Ge,h.minFilter=Wf[d.minFilter]||An,h.wrapS=Xf[d.wrapS]||xi,h.wrapT=Xf[d.wrapT]||xi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Le&&h.minFilter!==Ge,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(x){let m=new we(x);m.needsUpdate=!0,d(m)}),e.load(ii.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ai(u,o),u.userData.mimeType=o.mimeType||uy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[zt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[zt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[zt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ds,Xe.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new un,Xe.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return fn}loadMaterial(t){let e=this,n=this.json,i=this.extensions,r=n.materials[t],o,a={},l=r.extensions||{},c=[];if(l[zt.KHR_MATERIALS_UNLIT]){let u=i[zt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new vt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],De),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,ue)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=qe);let h=r.alphaMode||xh.OPAQUE;if(h===xh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===xh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ve&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new et(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ve&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ve){let u=r.emissiveFactor;a.emissive=new vt().setRGB(u[0],u[1],u[2],De)}return r.emissiveTexture!==void 0&&o!==ve&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,ue)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ai(u,r),e.associations.set(u,{materials:t}),r.extensions&&as(i,u,r),u})}createUniqueName(t){let e=ie.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[zt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return qf(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=hy(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[zt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=qf(new ge,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?ay(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=o[f],p,S=c[f];if(m.mode===mn.TRIANGLES||m.mode===mn.TRIANGLE_STRIP||m.mode===mn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new vr(x,S):new Lt(x,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===mn.TRIANGLE_STRIP?p.geometry=mh(p.geometry,Zr):m.mode===mn.TRIANGLE_FAN&&(p.geometry=mh(p.geometry,Hs));else if(m.mode===mn.LINES)p=new dn(x,S);else if(m.mode===mn.LINE_STRIP)p=new Wi(x,S);else if(m.mode===mn.LINE_LOOP)p=new Mr(x,S);else if(m.mode===mn.POINTS)p=new wr(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&cy(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),ai(p,r),m.extensions&&as(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&as(i,u[0],r),u[0];let d=new _e;r.extensions&&as(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Me(jr.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ki(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ai(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Ct;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new yr(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,S=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let S=0,M=d.length;S<M;S++){let v=d[S],C=f[S],R=g[S],I=x[S],N=m[S];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let y=n._createAnimationTracks(v,C,R,I,N);if(y)for(let _=0;_<y.length;_++)p.push(y[_])}return new kr(r,void 0,p)})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,dy)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Ps:c.length>1?h=new _e:c.length===1?h=c[0]:h=new le,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ai(h,r),r.extensions&&as(n,h,r),r.matrix!==void 0){let u=new Ct;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,r=new _e;n.name&&(r.name=i.createUniqueName(n.name)),ai(r,n),n.extensions&&as(e,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Xe||d instanceof we)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(t,e,n,i,r){let o=[],a=t.name?t.name:t.uuid,l=[];Ti[r.path]===Ti.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Ti[r.path]){case Ti.weights:c=Ln;break;case Ti.rotation:c=Dn;break;case Ti.position:case Ti.scale:c=Nn;break;default:switch(n.itemSize){case 1:c=Ln;break;case 2:case 3:default:c=Nn;break}break}let h=i.interpolation!==void 0?oy[i.interpolation]:Vi,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Ti[r.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Gh(e.constructor),i=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Dn?Hh:dl;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fy(s,t,e){let n=t.attributes,i=new Re;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){let h=Gh(Ys[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new A,l=new A;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Gh(Ys[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Fe;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function qf(s,t,e){let n=t.attributes,i=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Vh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(t.indices!==void 0&&!s.index){let o=e.getDependency("accessor",t.indices).then(function(a){s.setIndex(a)});i.push(o)}return Bt.workingColorSpace!==De&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Bt.workingColorSpace}" not supported.`),ai(s,t),fy(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?ly(s,t.targets,e):s})}var $f={type:"change"},qh={type:"start"},Zf={type:"end"},fl=new jn,Kf=new cn,py=Math.cos(70*jr.DEG2RAD),Ae=new A,Ke=2*Math.PI,ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xh=1e-6,pl=class extends Vr{constructor(t,e=null){super(t,e),this.state=ee.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Si.ROTATE,MIDDLE:Si.DOLLY,RIGHT:Si.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new We,this._lastTargetPosition=new A,this._quat=new We().setFromUnitVectors(t.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kn,this._sphericalDelta=new kn,this._scale=1,this._panOffset=new A,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new A,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gy.bind(this),this._onPointerDown=my.bind(this),this._onPointerUp=xy.bind(this),this._onContextMenu=Sy.bind(this),this._onMouseWheel=yy.bind(this),this._onKeyDown=by.bind(this),this._onTouchStart=My.bind(this),this._onTouchMove=wy.bind(this),this._onMouseDown=vy.bind(this),this._onMouseMove=_y.bind(this),this._interceptControlDown=Ey.bind(this),this._interceptControlUp=Ay.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($f),this.update(),this.state=ee.NONE}update(t=null){let e=this.object.position;Ae.copy(e).sub(this.target),Ae.applyQuaternion(this._quat),this._spherical.setFromVector3(Ae),this.autoRotate&&this.state===ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ke:n>Math.PI&&(n-=Ke),i<-Math.PI?i+=Ke:i>Math.PI&&(i-=Ke),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ae.setFromSpherical(this._spherical),Ae.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ae),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ae.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ae.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(fl.origin.copy(this.object.position),fl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fl.direction))<py?this.object.lookAt(this.target):(Kf.setFromNormalAndCoplanarPoint(this.object.up,this.target),fl.intersectPlane(Kf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xh||this._lastTargetPosition.distanceToSquared(this.target)>Xh?(this.dispatchEvent($f),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ke/60*this.autoRotateSpeed*t:Ke/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ae.setFromMatrixColumn(e,0),Ae.multiplyScalar(-t),this._panOffset.add(Ae)}_panUp(t,e){this.screenSpacePanning===!0?Ae.setFromMatrixColumn(e,1):(Ae.setFromMatrixColumn(e,0),Ae.crossVectors(this.object.up,Ae)),Ae.multiplyScalar(t),this._panOffset.add(Ae)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Ae.copy(i).sub(this.target);let r=Ae.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ke*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ke*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ke*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ke*this.rotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ke*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ke*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function my(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function gy(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function xy(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zf),this.state=ee.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function vy(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Si.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ee.DOLLY;break;case Si.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ee.ROTATE}break;case Si.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ee.PAN}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(qh)}function _y(s){switch(this.state){case ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function yy(s){this.enabled===!1||this.enableZoom===!1||this.state!==ee.NONE||(s.preventDefault(),this.dispatchEvent(qh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Zf))}function by(s){this.enabled!==!1&&this._handleKeyDown(s)}function My(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ee.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ee.TOUCH_PAN;break;default:this.state=ee.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ee.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ee.TOUCH_DOLLY_ROTATE;break;default:this.state=ee.NONE}break;default:this.state=ee.NONE}this.state!==ee.NONE&&this.dispatchEvent(qh)}function wy(s){switch(this._trackPointer(s),this.state){case ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ee.NONE}}function Sy(s){this.enabled!==!1&&s.preventDefault()}function Ey(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ay(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ml=class extends _i{constructor(){super();let t=new vi;t.deleteAttribute("uv");let e=new fn({side:Ne}),n=new fn,i=new ni(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Lt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Lt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Lt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Lt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Lt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Lt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Lt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Lt(t,$s(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Lt(t,$s(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Lt(t,$s(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Lt(t,$s(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Lt(t,$s(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Lt(t,$s(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function $s(s){let t=new ve;return t.color.setScalar(s),t}var xl=Math.PI/180,gl=180/Math.PI,Be=s=>Math.sin(s*xl),Ci=s=>Math.cos(s*xl),Yh=s=>Math.tan(s*xl),jf=s=>(s%360+360)%360,Ty=s=>s.getTime()/864e5+24405875e-1;function Cy(s){let t=(s-2451545)/36525,e=jf(280.46646+t*(36000.76983+t*3032e-7)),n=357.52911+t*(35999.05029-1537e-7*t),i=.016708634-t*(42037e-9+1267e-10*t),r=Be(n)*(1.914602-t*(.004817+14e-6*t))+Be(2*n)*(.019993-101e-6*t)+Be(3*n)*289e-6,o=e+r,a=125.04-1934.136*t,l=o-.00569-.00478*Be(a),h=23+(26+(21.448-t*(46.815+t*(59e-5-t*.001813)))/60)/60+.00256*Ci(a),u=Math.asin(Be(h)*Be(l))*gl,d=Yh(h/2)**2,f=4*gl*(d*Be(2*e)-2*i*Be(n)+4*i*d*Be(n)*Ci(2*e)-.5*d*d*Be(4*e)-1.25*i*i*Be(2*n));return{decl:u,eot:f}}function Ry(s){if(s>85)return 0;let t=Yh(s),e;return s>5?e=58.1/t-.07/t**3+86e-6/t**5:s>-.575?e=1735+s*(-518.2+s*(103.4+s*(-12.79+s*.711))):e=-20.774/t,e/3600}function vl(s,t,e){let{decl:n,eot:i}=Cy(Ty(s)),a=((s.getUTCHours()*60+s.getUTCMinutes()+s.getUTCSeconds()/60+s.getUTCMilliseconds()/6e4+i+4*e)%1440+1440)%1440/4-180,l=Math.max(-1,Math.min(1,Be(t)*Be(n)+Ci(t)*Ci(n)*Ci(a))),h=90-Math.acos(l)*gl;return{azimuthDeg:jf(Math.atan2(Be(a),Ci(a)*Be(t)-Yh(n)*Ci(t))*gl+180),altitudeDeg:h+Ry(h),declination:n,equationOfTimeMin:i,hourAngleDeg:a}}function _l(s,t,e){let n=(s-e)*xl,i=Ci(t);return{x:i*Math.sin(n),y:Be(t),z:-i*Math.cos(n)}}var tp=s=>Math.max(0,Math.min(1,s)),Ie=(s,t,e)=>{let n=tp((e-s)/(t-s));return n*n*(3-2*n)},Jf=s=>{let t=parseInt(s.slice(1),16);return[t>>16&255,t>>8&255,t&255]},Iy=([s,t,e])=>`#${[s,t,e].map(n=>Math.round(Math.max(0,Math.min(255,n))).toString(16).padStart(2,"0")).join("")}`,jt=(s,t,e)=>{let n=Jf(s),i=Jf(t),r=tp(e);return Iy([n[0]+(i[0]-n[0])*r,n[1]+(i[1]-n[1])*r,n[2]+(i[2]-n[2])*r])},Te={sunNoon:"#fff4e3",sunLow:"#ffad5c",moon:"#9db3e8",hemiDay:"#ffffff",hemiGolden:"#ffe2c2",hemiNight:"#41507e",groundDay:"#8d8579",groundNight:"#1d1f28",zenithDay:"#5d93d3",horizonDay:"#d9e8f6",zenithGolden:"#6f8fc2",horizonGolden:"#f6c08a",zenithTwilight:"#1c2850",horizonTwilight:"#8a6f8f",zenithNight:"#060a18",horizonNight:"#131c34",glowDay:"#fff8e8",glowLow:"#ffb366",glowNight:"#3a4670"};var Py=55,Ly=.09,Qf=.07;function ep(s,t,e){let n=t,i=_l(s,n,e),r=Ie(-.5,10,n),o=Ie(-12,6,n),a=1-Ie(-14,-3,n),l=1-Ie(4,28,n),c=a,h=n<-.5,u=h?_l((s+180)%360,Py,e):_l(s,Math.max(n,1),e),d=r*(.45+.55*Ie(3,35,n)),f=h?Ly*c:d,g=h?Te.moon:jt(Te.sunNoon,Te.sunLow,l),x=Qf+(1-Qf)*o,m=l*Ie(-4,2,n),p=jt(Te.zenithDay,Te.zenithGolden,m),S=jt(Te.horizonDay,Te.horizonGolden,m),M=1-Ie(-6,1,n);p=jt(p,Te.zenithTwilight,M),S=jt(S,Te.horizonTwilight,M),p=jt(p,Te.zenithNight,a),S=jt(S,Te.horizonNight,a);let v=jt(jt(Te.glowDay,Te.glowLow,l),Te.glowNight,1-Ie(-8,0,n)),C=n>=25?"day":n>=0?"golden":n>=-12?"twilight":"night";return{study:!0,altitudeDeg:n,azimuthDeg:s,phase:C,dir:u,sunDir:i,sun:r,moon:c,night:a,keyColor:g,keyStrength:f,fill:x,hemiSky:jt(jt(Te.hemiDay,Te.hemiGolden,m),Te.hemiNight,1-o),hemiGround:jt(Te.groundDay,Te.groundNight,1-o),skyZenith:p,skyHorizon:S,skyGlow:v}}var Dy=(s,t)=>({x:s.x-t.x,y:s.y-t.y,z:s.z-t.z}),$h=(s,t)=>s.x*t.x+s.y*t.y+s.z*t.z,Kh=(s,t)=>({x:s.y*t.z-s.z*t.y,y:s.z*t.x-s.x*t.z,z:s.x*t.y-s.y*t.x}),yl=s=>{let t=Math.hypot(s.x,s.y,s.z)||1;return{x:s.x/t,y:s.y/t,z:s.z/t}};function Ny(s){let t=yl(s),e=Kh({x:0,y:1,z:0},t);return e.x*e.x+e.y*e.y+e.z*e.z===0&&(t=yl({x:t.x,y:t.y,z:t.z+1e-4}),e=Kh({x:0,y:1,z:0},t)),e=yl(e),{x:e,y:Kh(t,e),z:t}}var Uy=6;function np(s,t,e,n,i){let r={x:(t.minX+t.maxX)/2,y:(t.minY+t.maxY)/2,z:(t.minZ+t.maxZ)/2},o=Math.max(t.maxX-t.minX,t.maxZ-t.minZ,100),a=i??o*3,l=[];for(let y of[t.minX,t.maxX])for(let _ of[t.minY,t.maxY])for(let T of[t.minZ,t.maxZ])l.push({x:y,y:_,z:T});let c=yl(s),h=Math.hypot(c.x,c.z);if(h>1e-6){let y=Math.max(Math.tan(Uy*Math.PI/180),c.y/h);for(let _ of[t.minX,t.maxX])for(let T of[t.minZ,t.maxZ]){let B=Math.min(a,Math.max(0,t.maxY-e)/y);l.push({x:_-c.x/h*B,y:e,z:T-c.z/h*B})}}let u=Ny(c),d=0;for(let y of l)d=Math.max(d,Math.hypot(y.x-r.x,y.y-r.y,y.z-r.z));let f=d*2+100,g={x:r.x+c.x*f,y:r.y+c.y*f,z:r.z+c.z*f},x=1/0,m=-1/0,p=1/0,S=-1/0,M=1/0,v=-1/0;for(let y of l){let _=Dy(y,g),T=$h(_,u.x),B=$h(_,u.y),O=-$h(_,u.z);x=Math.min(x,T),m=Math.max(m,T),p=Math.min(p,B),S=Math.max(S,B),M=Math.min(M,O),v=Math.max(v,O)}let C=Math.max(20,(m-x+S-p)*.02),R=Math.max(1,M-C),I=v+C,N=Math.max(m-x,S-p)/Math.max(1,n);return{position:g,target:r,left:x-C,right:m+C,bottom:p-C,top:S+C,near:R,far:I,normalBias:N*1.2,bias:-(N*.4)/(I-R)}}var bl=["saver","balanced","high","ultra"],Zh={saver:{label:"Battery saver",hint:"No shadows, normal resolution, 2 room lights. For older wall tablets and phones.",ratio:1,shadow:0,soft:!1,lamps:2},balanced:{label:"Balanced",hint:"Sun shadows, up to 1.5\xD7 resolution, 4 room lights. Good on most tablets.",ratio:1.5,shadow:1024,soft:!1,lamps:4},high:{label:"High",hint:"Soft shadows, up to 2\xD7 resolution, 8 room lights. Laptops and recent tablets.",ratio:2,shadow:2048,soft:!0,lamps:8},ultra:{label:"Ultra",hint:"The sharpest shadows at full screen resolution. Desktops with a good graphics card.",ratio:3,shadow:4096,soft:!0,lamps:8}};function ip(s){let t=s.cores??4,e=s.memory??4;return t<=2||e<=2?"saver":s.touch||t<=4||e<=4?"balanced":"high"}var sp=s=>bl[Math.max(0,bl.indexOf(s)-1)],jh={clear:"Clear",partly:"Partly cloudy",overcast:"Overcast",rain:"Rain",fog:"Fog"};function rp(s){switch(s){case"partlycloudy":case"windy-variant":return"partly";case"cloudy":return"overcast";case"fog":return"fog";case"rainy":case"pouring":case"lightning":case"lightning-rainy":case"hail":case"snowy":case"snowy-rainy":return"rain";default:return"clear"}}var Jh={clear:{sun:1,fill:1,shadow:1,fog:0,grey:0},partly:{sun:.75,fill:1,shadow:.75,fog:0,grey:.25},overcast:{sun:.25,fill:1.1,shadow:.3,fog:.15,grey:.6},rain:{sun:.12,fill:.85,shadow:.2,fog:.45,grey:.75},fog:{sun:.2,fill:1,shadow:.2,fog:1,grey:.7}},Ml=s=>{let t=/^(\d{1,2}):(\d{2})$/.exec(s.trim());if(!t)return null;let e=Number(t[1]),n=Number(t[2]);return e<24&&n<60?e*60+n:null},wl=s=>`${String(Math.floor(s/60)%24).padStart(2,"0")}:${String(Math.round(s%60)).padStart(2,"0")}`;function op(s,t){try{let e=new Intl.DateTimeFormat("en-US",{timeZone:s,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"}),n=Object.fromEntries(e.formatToParts(t).map(r=>[r.type,r.value])),i=Date.UTC(Number(n.year),Number(n.month)-1,Number(n.day),Number(n.hour)%24,Number(n.minute),Number(n.second));return Math.round((i-Math.floor(t.getTime()/1e3)*1e3)/6e4)}catch{return null}}function ap(s){if(s.time==="studio")return null;let t=s.now??new Date,e,n,i=null;if(s.time==="live"){let r=s.sunEntity?.attributes;r&&Number.isFinite(Number(r.azimuth))&&Number.isFinite(Number(r.elevation))?(e=Number(r.azimuth),n=Number(r.elevation)):s.site&&({azimuthDeg:e,altitudeDeg:n}=vl(t,s.site.lat,s.site.lon)),i=ky(t,s.tzOffsetMin)}else{let r=Ml(s.time);if(r===null||!s.site)return null;({azimuthDeg:e,altitudeDeg:n}=vl(Qh(t,r,s.tzOffsetMin),s.site.lat,s.site.lon)),i=r}return e===void 0||n===void 0?null:{...ep(e,n,s.planUpDeg),minutes:i}}function ky(s,t){if(t==null)return s.getHours()*60+s.getMinutes();let e=new Date(s.getTime()+t*6e4);return e.getUTCHours()*60+e.getUTCMinutes()}function Qh(s,t,e){if(e==null){let i=new Date(s);return i.setHours(Math.floor(t/60),t%60,0,0),i}let n=new Date(s.getTime()+e*6e4);return new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())+(t-e)*6e4)}var lp={day:"daylight",golden:"golden hour",twilight:"twilight",night:"night"};var Oy={smoke:{kind:"smoke",label:"Smoke"},heat:{kind:"heat",label:"Heat"},gas:{kind:"gas",label:"Gas"},carbon_monoxide:{kind:"co",label:"Carbon monoxide"},moisture:{kind:"leak",label:"Water leak"},safety:{kind:"glass",label:"Glass break"}},Fy=new Set(["motion","occupancy","presence"]),zy=new Set(["door","window","opening","garage_door"]),By={armed_away:"Armed away",armed_home:"Armed home",armed_night:"Armed night",armed_vacation:"Armed vacation",armed_custom_bypass:"Armed",arming:"Arming",pending:"Alarm pending",disarming:"Disarming",disarmed:"Disarmed",triggered:"Alarm triggered"},cp=s=>s.split(".")[0],eo=s=>s?Date.parse(s):NaN;function Hy(s,t){let e=t?.attributes.device_class;return typeof e=="string"?e:s.device_class}function Vy(s,t){return!s||s.state==="unavailable"||s.state==="unknown"?!1:cp(s.entity_id)==="event"?t-eo(s.state)<3e4:s.state==="on"}function hp(s,t,e,n){let i={alerts:[],alarm:null,open:[],unlocked:[],motion:[],lastMotion:null,motionAreas:new Set,alertAreas:new Set,ringing:new Set,alerting:new Set,any:!1},r=c=>{i.alerts.push(c),c.level==="ring"?i.ringing.add(c.device.id):i.alerting.add(c.device.id),c.device.area_id&&c.level==="alarm"&&i.alertAreas.add(c.device.area_id)},o=[];for(let c of s){let h=c.entity_id?t[c.entity_id]:void 0,u=c.entity_id?cp(c.entity_id):c.domain,d=n(c);if(c.ring_entity_id!==void 0&&(i.any=!0),c.ring_entity_id&&Vy(t[c.ring_entity_id],e)&&r({kind:"ring",level:"ring",device:c,entityId:c.entity_id&&t[c.entity_id]?c.entity_id:c.ring_entity_id,text:`Someone's at the door${d?` \xB7 ${d}`:""}`}),!h){(["alarm_control_panel","lock","siren","camera"].includes(u)||u==="binary_sensor"&&c.device_class)&&(i.any=!0);continue}if(h.state==="unavailable"||h.state==="unknown"){(u==="alarm_control_panel"||u==="binary_sensor"||u==="lock")&&(i.any=!0);continue}switch(u){case"alarm_control_panel":{i.any=!0,(!i.alarm||h.state==="triggered")&&(i.alarm={text:By[h.state]??h.state.replace(/_/g," "),armed:h.state.startsWith("armed")||h.state==="triggered",entityId:h.entity_id}),h.state==="triggered"&&r({kind:"alarm",level:"alarm",device:c,entityId:h.entity_id,text:`Alarm triggered${d?` \xB7 ${d}`:""}`});break}case"siren":i.any=!0,h.state==="on"&&r({kind:"siren",level:"alarm",device:c,entityId:h.entity_id,text:`Siren sounding${d?` \xB7 ${d}`:""}`});break;case"lock":i.any=!0,(h.state==="unlocked"||h.state==="open")&&i.unlocked.push(c);break;case"camera":i.any=!0;break;case"binary_sensor":{let f=Hy(c,h);if(!f)break;let g=Oy[f];if(g)i.any=!0,h.state==="on"&&r({kind:g.kind,level:"alarm",device:c,entityId:h.entity_id,text:`${g.label}${d?` \xB7 ${d}`:""}`});else if(Fy.has(f)){i.any=!0;let x=h.last_changed??null,m=h.state==="on",p={device:c,since:x,active:m};m&&(i.motion.push(p),c.area_id&&i.motionAreas.add(c.area_id)),o.push(p)}else zy.has(f)&&(i.any=!0,h.state==="on"&&i.open.push({device:c,what:f==="window"?"Window":f==="garage_door"?"Garage door":f==="door"?"Door":"Opening"}));break}}}let a=c=>c.sort((h,u)=>(eo(u.since)||0)-(eo(h.since)||0))[0]??null;i.lastMotion=a(o.filter(c=>c.active))??a(o.filter(c=>!c.active&&e-eo(c.since)<864e5));let l={alarm:0,siren:1,smoke:2,heat:3,gas:4,co:5,leak:6,glass:7,ring:8};return i.alerts.sort((c,h)=>l[c.kind]-l[h.kind]),i}function tu(s,t){let e=eo(s);if(!Number.isFinite(e))return"";let n=Math.max(0,Math.round((t-e)/1e3));if(n<45)return"just now";let i=Math.round(n/60);if(i<60)return`${i} min ago`;let r=Math.round(i/60);return r<24?`${r} h ago`:`${Math.round(r/24)} d ago`}function eu(s,t,e){let n=[];s.alarm&&n.push({text:s.alarm.text,tone:s.alarm.text==="Alarm triggered"?"alert":s.alarm.armed?"ok":"info",entityId:s.alarm.entityId});let i=r=>e(r)?` \xB7 ${e(r)}`:"";return s.open.length===1?n.push({text:`${s.open[0].what} open${i(s.open[0].device)}`,tone:"warn",entityId:s.open[0].device.entity_id??void 0}):s.open.length&&n.push({text:`${s.open.length} doors / windows open`,tone:"warn"}),s.unlocked.length===1?n.push({text:`Unlocked${i(s.unlocked[0])}`,tone:"warn",entityId:s.unlocked[0].entity_id??void 0}):s.unlocked.length&&n.push({text:`${s.unlocked.length} locks unlocked`,tone:"warn"}),s.lastMotion&&n.push({text:s.motion.length>1?`Motion in ${s.motion.length} rooms`:`Motion${i(s.lastMotion.device)} \xB7 ${s.lastMotion.active?"now":tu(s.lastMotion.since,t)}`,tone:s.motion.length?"info":"ok",entityId:s.lastMotion.device.entity_id??void 0}),!n.length&&s.any&&n.push({text:"All quiet",tone:"ok"}),n}var Gy=new Set(["light","switch","fan","input_boolean"]),nu={light:"#ffb300",switch:"#42a5f5",fan:"#26a69a",climate:"#29b6f6",cover:"#7e57c2",media_player:"#ec407a",camera:"#ef5350",lock:"#ff7043",binary_sensor:"#ab47bc",water_heater:"#ff8a65",alarm_control_panel:"#e53935"};function Bn(s,t){if(t==="unavailable"||t==="unknown")return null;switch(s){case"climate":case"water_heater":return t!=="off";case"cover":return t==="open"||t==="opening"||t==="closing";case"media_player":return t==="playing"||t==="on"||t==="buffering";case"lock":return t==="unlocked"||t==="open"||t==="opening";case"alarm_control_panel":return t.startsWith("armed")||t==="triggered"||t==="arming";case"camera":return t==="recording"||t==="streaming";case"sensor":return!1;default:return t==="on"}}var Ze=s=>s.split(".")[0];function sn(s){return[s.entity_id,...(s.controls??[]).map(t=>t.entity_id),s.ring_entity_id].filter(t=>!!t)}var iu="@ring";function up(s,t){let e=sn(s);if(!e.length)return"unlinked";let n=!1,i=!1,r=0;for(let o of e){let a=t[o];if(!a||o===s.ring_entity_id&&e.length>1)continue;let l=Bn(Ze(o),a.state);l===null?r++:l?n=!0:i=!0}return n?"on":i?"off":e.every(o=>!t[o])?"missing":r?"unavailable":"off"}function su(s,t){let e=Ze(s),n=t[s];return Gy.has(e)&&n&&Bn(e,n.state)!==null?"toggle":"more-info"}function dp(s,t){let e=new Set,n=new Set;for(let i of s)for(let r of i.controls??[])r.entity_id&&t[r.entity_id]&&Bn(Ze(r.entity_id),t[r.entity_id].state)&&r.targets.forEach(o=>n.add(o));for(let i of s){if(i.domain!=="light")continue;let r=i.entity_id?t[i.entity_id]:void 0;(r?Bn("light",r.state):!i.entity_id&&n.has(i.id))&&e.add(i.id)}return e}var fp=s=>!s.some(t=>sn(t).length>0),no=s=>s.mode==="plan"||s.mode==="3d"?s.mode:s.type?.endsWith("nuvie-plan-card")?"plan":"3d";var Wy=/^[A-Za-z0-9_-]{1,128}$/;function mp(s){return Wy.test(s)?`/api/nuvie/plan/${s}.svg`:null}function gp(s){let t=/<svg\b[^>]*>/i.exec(s)?.[0],e=t&&/\bviewBox\s*=\s*["']([^"']+)["']/i.exec(t)?.[1];if(!e)return null;let n=e.trim().split(/[\s,]+/).map(Number);return n.length===4&&n.every(Number.isFinite)&&n[2]>0&&n[3]>0?n:null}function Sl(s){return[s.position_m.x*100,s.position_m.z*100]}function xp(s){return s.map(([t,e])=>`${pp(t*100)},${pp(e*100)}`).join(" ")}var pp=s=>Math.round(s*10)/10;function ru(s,t,e,n){if(n)return n;if(s.plan_viewbox_cm&&s.plan_viewbox_cm[2]>0&&s.plan_viewbox_cm[3]>0)return s.plan_viewbox_cm;let i=1/0,r=1/0,o=-1/0,a=-1/0,l=(d,f)=>{i=Math.min(i,d),r=Math.min(r,f),o=Math.max(o,d),a=Math.max(a,f)};for(let d of t)if(d.floor_id===s.floor_id)for(let[f,g]of d.outline_m)l(f*100,g*100);for(let d of e)d.floor_id===s.floor_id&&l(...Sl(d));if(!Number.isFinite(i))return[-500,-500,1e3,1e3];let c=80,h=Math.max(o-i,200),u=Math.max(a-r,200);return[i-c-(h-(o-i))/2,r-c-(u-(a-r))/2,h+2*c,u+2*c]}function io(s,t,e,n=16){let[i,r,o,a]=s,l=Math.max(1e-4,Math.min((t-2*n)/o,(e-2*n)/a));return{s:l,tx:(t-o*l)/2-i*l,ty:(e-a*l)/2-r*l}}function El(s,t,e,n,i,r){let o=Math.min(r,Math.max(i,s.s*t)),a=o/s.s;return{s:o,tx:e-(e-s.tx)*a,ty:n-(n-s.ty)*a}}function so(s,t,e,n,i=80){let[r,o,a,l]=t,c=(h,u,d,f)=>{let g=Math.min(i,d/2,f/2),x=g-(u+d)*s.s,m=f-g-u*s.s;return Math.min(m,Math.max(x,h))};return{s:s.s,tx:c(s.tx,r,a,e),ty:c(s.ty,o,l,n)}}var vp=(s,t,e)=>[t*s.s+s.tx,e*s.s+s.ty];function _p(s,t,e){return[-s.tx/s.s,-s.ty/s.s,t/s.s,e/s.s]}function yp(s,t,e,n){let i=new Map;for(let r of s)r.area_id&&t.has(r.id)&&i.set(r.area_id,"light");for(let r of e)i.set(r,"motion");for(let r of n)i.set(r,"alert");return i}function ou(s,t,e,n){let i=Math.min(s,150)*Math.PI/180,r=Math.atan(Math.tan(i/2)*.5625),o=e*Math.PI/180;if(n<=.05||o+r<=.01)return null;let a=n/Math.tan(Math.min(o+r,Math.PI/2-.01)),l=Math.min(t,o-r>.01?n/Math.tan(o-r):t);if(l<=a)return null;let c=[],h=16;for(let u=0;u<=h;u++){let d=-i/2+i*u/h;c.push([Math.sin(d)*l,Math.cos(d)*l])}for(let u=h;u>=0;u--){let d=-i/2+i*u/h;c.push([Math.sin(d)*a,Math.cos(d)*a])}return c}function bp(s,t){let e=s.coverage;if(!e)return null;let[n,i]=Sl(s);if(e.fov_deg>=360)return{circle:[n,i,Math.min(e.range_m,7)*100]};let r=ou(e.fov_deg,Math.min(e.range_m,12),e.tilt_deg??40,s.position_m.y-t.elevation_m-.04);if(!r)return null;let o=(s.rotation_deg??0)*Math.PI/180,a=Math.cos(o),l=Math.sin(o);return{points:r.map(([c,h])=>[n+(c*a-h*l)*100,i+(c*l+h*a)*100])}}var li="http://www.w3.org/2000/svg",Al=class{constructor(t,e,n,i,r){this.host=t;this.manifest=e;this.loadImage=n;this.cb=i;this.showUnlinked=r;this.floorIndex=-1;this.box=[-500,-500,1e3,1e3];this.view={s:1,tx:0,ty:0};this.fit={s:1,tx:0,ty:0};this.w=1;this.h=1;this.hasImage=!1;this.tints=new Map;this.coverage=!1;this.frame=0;this.load=0;this.pointers=new Map;this.disposed=!1;this.onWheel=t=>this.wheel(t);t.textContent="",this.svg=document.createElementNS(li,"svg"),this.svg.setAttribute("class","plan-svg"),this.svg.setAttribute("preserveAspectRatio","none"),this.svg.setAttribute("aria-hidden","true"),this.image=document.createElementNS(li,"image"),this.image.setAttribute("preserveAspectRatio","none"),this.rooms=document.createElementNS(li,"g"),this.rooms.setAttribute("class","plan-rooms"),this.labels=document.createElementNS(li,"g"),this.labels.setAttribute("class","plan-labels"),this.cones=document.createElementNS(li,"g"),this.cones.setAttribute("class","plan-cones"),this.svg.append(this.image,this.rooms,this.cones,this.labels),t.appendChild(this.svg),t.addEventListener("pointerdown",o=>this.down(o)),t.addEventListener("pointermove",o=>this.move(o)),t.addEventListener("pointerup",o=>this.up(o)),t.addEventListener("pointercancel",o=>this.up(o,!0)),t.addEventListener("wheel",this.onWheel,{passive:!1}),t.addEventListener("dblclick",o=>{let[a,l]=this.local(o);this.zoomBy(1.8,a,l)}),this.resize=new ResizeObserver(()=>this.measure()),this.resize.observe(t),this.measure(!1)}get hasCameras(){return this.manifest.devices.some(t=>t.coverage&&(this.showUnlinked||t.entity_id||t.controls?.some(e=>e.entity_id)))}async showFloor(t,e=!1){let n=this.manifest,i=n.floors[t];if(!i)return;let r=t!==this.floorIndex;this.floorIndex=t;let o=++this.load;r&&(this.hasImage=!1,this.host.classList.remove("has-image"),this.image.removeAttribute("href"),this.box=ru(i,n.areas,n.devices,null),this.buildRooms(),this.buildCones()),this.reset(e&&!r);let a=await this.loadImage(i.floor_id).catch(()=>null);if(this.disposed||o!==this.load||!a)return;let l=ru(i,n.areas,n.devices,a.box);this.image.setAttribute("href",a.url);let[c,h,u,d]=l;this.image.setAttribute("x",String(c)),this.image.setAttribute("y",String(h)),this.image.setAttribute("width",String(u)),this.image.setAttribute("height",String(d)),this.hasImage=!0,this.host.classList.add("has-image");let f=!!this.flight||this.view.s!==this.fit.s||this.view.tx!==this.fit.tx||this.view.ty!==this.fit.ty;this.box=l,this.buildRooms(),f?this.fit=io(this.box,this.w,this.h):this.reset(!1),this.apply()}setTints(t){this.tints=t;for(let e of this.rooms.querySelectorAll("polygon")){let n=t.get(e.dataset.area??"");n?e.setAttribute("data-tint",n):e.removeAttribute("data-tint")}}setCoverage(t){this.coverage=t,this.cones.style.display=t?"":"none"}placePins(t){for(let e of t){if(!(e.storey===this.floorIndex)){e.el.hidden=!0;continue}let[i,r]=vp(this.view,...Sl(e.device)),o=i<-20||r<-20||i>this.w+20||r>this.h+20;e.el.hidden=o,o||(e.el.style.translate=`calc(${i}px - 50%) calc(${r}px - 50%)`)}}zoomBy(t,e=this.w/2,n=this.h/2){this.flyTo(so(El(this.goal(),t,e,n,this.fit.s*.5,this.fit.s*14),this.box,this.w,this.h))}pan(t,e){let n=this.goal();this.flyTo(so({s:n.s,tx:n.tx-t*this.w*.2,ty:n.ty-e*this.h*.2},this.box,this.w,this.h))}reset(t=!0){this.fit=io(this.box,this.w,this.h),t?this.flyTo(this.fit):(this.flight=void 0,this.view={...this.fit},this.apply())}focusArea(t){if(t.outline_m.length<3)return;let e=t.outline_m.map(u=>u[0]*100),n=t.outline_m.map(u=>u[1]*100),i=Math.min(...e),r=Math.min(...n),o=200,a=Math.max(Math.max(...e)-i,o),l=Math.max(Math.max(...n)-r,o),c=[i-(a-(Math.max(...e)-i))/2-60,r-(l-(Math.max(...n)-r))/2-60,a+120,l+120],h=io(c,this.w,this.h,24);this.flyTo({...h,s:Math.min(h.s,this.fit.s*14)})}schedule(){this.frame||this.disposed||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.step()}))}dispose(){this.disposed=!0,cancelAnimationFrame(this.frame),this.resize.disconnect(),this.host.removeEventListener("wheel",this.onWheel),this.host.textContent="",this.host.classList.remove("has-image")}buildRooms(){let t=this.manifest,e=t.floors[this.floorIndex];if(this.rooms.textContent="",this.labels.textContent="",!!e)for(let n of t.areas){if(n.floor_id!==e.floor_id||n.outline_m.length<3)continue;let i=document.createElementNS(li,"polygon");i.setAttribute("points",xp(n.outline_m)),i.dataset.area=n.area_id;let r=this.tints.get(n.area_id);if(r&&i.setAttribute("data-tint",r),this.rooms.appendChild(i),!this.hasImage){let o=document.createElementNS(li,"text");o.setAttribute("x",String(n.centroid_m[0]*100)),o.setAttribute("y",String(n.centroid_m[1]*100)),o.textContent=n.name.replace(/\s*\([^)]*\)$/,""),this.labels.appendChild(o)}}}buildCones(){let t=this.manifest,e=t.floors[this.floorIndex];if(this.cones.textContent="",!!e){for(let n of t.devices){if(n.floor_id!==e.floor_id||!n.coverage||!this.showUnlinked&&!n.entity_id&&!n.controls?.some(r=>r.entity_id))continue;let i=bp(n,e);if(i)if("circle"in i){let r=document.createElementNS(li,"circle");r.setAttribute("cx",String(i.circle[0])),r.setAttribute("cy",String(i.circle[1])),r.setAttribute("r",String(i.circle[2])),this.cones.appendChild(r)}else{let r=document.createElementNS(li,"polygon");r.setAttribute("points",i.points.map(([o,a])=>`${Math.round(o)},${Math.round(a)}`).join(" ")),this.cones.appendChild(r)}}this.setCoverage(this.coverage)}}measure(t=!0){let e=this.host.clientWidth||1,n=this.host.clientHeight||1;if(e===this.w&&n===this.h)return;let i=this.view.s===this.fit.s&&this.view.tx===this.fit.tx&&this.view.ty===this.fit.ty,r=(this.w/2-this.view.tx)/this.view.s,o=(this.h/2-this.view.ty)/this.view.s;this.w=e,this.h=n,this.fit=io(this.box,e,n),i||!t?this.view={...this.fit}:this.view={s:this.view.s,tx:e/2-r*this.view.s,ty:n/2-o*this.view.s},t&&this.apply()}goal(){return this.flight?{...this.flight.to}:{...this.view}}flyTo(t){if(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches){this.flight=void 0,this.view=t,this.apply();return}this.flight={from:{...this.view},to:t,t0:performance.now()},this.schedule()}step(){let t=this.flight;if(t){let e=Math.min(1,(performance.now()-t.t0)/260),n=1-(1-e)**3,i=Math.exp(Math.log(t.from.s)+(Math.log(t.to.s)-Math.log(t.from.s))*n),r=(h,u)=>h+(u-h)*n,o=this.w/2,a=this.h/2,l=r((o-t.from.tx)/t.from.s,(o-t.to.tx)/t.to.s),c=r((a-t.from.ty)/t.from.s,(a-t.to.ty)/t.to.s);this.view={s:i,tx:o-l*i,ty:a-c*i},e>=1?(this.view={...t.to},this.flight=void 0):this.schedule()}this.apply()}apply(){let[t,e,n,i]=_p(this.view,this.w,this.h);this.svg.setAttribute("viewBox",`${t} ${e} ${n} ${i}`),this.hasImage||this.labels.setAttribute("font-size",String(12/this.view.s)),this.cb.onView()}local(t){let e=this.host.getBoundingClientRect();return[t.clientX-e.left,t.clientY-e.top]}down(t){if(t.button!==0&&t.pointerType==="mouse")return;let[e,n]=this.local(t);this.pointers.set(t.pointerId,{x:e,y:n}),this.host.setPointerCapture?.(t.pointerId),this.startGesture()}startGesture(){let t=[...this.pointers.values()];if(!t.length){this.gesture=void 0;return}let e=t.reduce((r,o)=>r+o.x,0)/t.length,n=t.reduce((r,o)=>r+o.y,0)/t.length,i=t.length>1?Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y):0;this.flight=void 0,this.gesture={view:{...this.view},x:e,y:n,dist:i,moved:this.gesture?.moved??!1}}move(t){let e=this.pointers.get(t.pointerId),n=this.gesture;if(!e||!n)return;[e.x,e.y]=this.local(t);let i=[...this.pointers.values()],r=i.reduce((l,c)=>l+c.x,0)/i.length,o=i.reduce((l,c)=>l+c.y,0)/i.length;if(!n.moved&&Math.hypot(r-n.x,o-n.y)<4&&i.length<2)return;n.moved||(n.moved=!0,this.host.classList.add("dragging"),this.cb.onGesture());let a={s:n.view.s,tx:n.view.tx+r-n.x,ty:n.view.ty+o-n.y};if(i.length>1&&n.dist>0){let l=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y);a=El(a,l/n.dist,r,o,this.fit.s*.5,this.fit.s*14)}this.view=so(a,this.box,this.w,this.h),this.schedule()}up(t,e=!1){if(!this.pointers.delete(t.pointerId))return;let n=!e&&!this.gesture?.moved&&this.pointers.size===0;if(this.pointers.size){let i=this.gesture?.moved;this.startGesture(),this.gesture&&(this.gesture.moved=!!i);return}this.gesture=void 0,this.host.classList.remove("dragging"),n&&this.cb.onTap()}wheel(t){t.preventDefault();let[e,n]=this.local(t),i=t.deltaMode===1?t.deltaY*16:t.deltaY,r=Math.exp(-i*(t.ctrlKey?.01:.002));this.flight=void 0,this.view=so(El(this.view,r,e,n,this.fit.s*.5,this.fit.s*14),this.box,this.w,this.h),this.cb.onGesture(),this.schedule()}};var Tl="#ffcc70",au=s=>Math.round(Math.min(255,Math.max(0,s))).toString(16).padStart(2,"0");function wp(s,t){let e=s.entity_id&&Ze(s.entity_id)==="light"?t[s.entity_id]:void 0;if(!e||Bn("light",e.state)!==!0)return{color:Tl,level:1};let n=e.attributes.rgb_color,i=Array.isArray(n)&&n.length>=3&&n.every(a=>typeof a=="number")?`#${au(n[0])}${au(n[1])}${au(n[2])}`:Tl,r=Number(e.attributes.brightness),o=e.attributes.brightness!=null&&Number.isFinite(r)?.12+.88*Math.min(1,Math.max(0,r/255)):1;return{color:i,level:o}}function Cl(s){return sn(s).find(t=>Ze(t)==="camera")??null}function Sp(s){if(s==null)return[];if(!Array.isArray(s))throw new Error("readouts must be a list of entities");return s.map(t=>{let e=typeof t=="string"?{entity:t}:t;if(!e||typeof e.entity!="string"||!e.entity.includes("."))throw new Error("readouts: each needs an entity, like sensor.living_room_temperature");return{entity:e.entity,name:e.name,icon:e.icon}})}function Xy(s){return s.trim().split(/[\s._-]+/).filter(Boolean).slice(0,3).map(e=>Array.from(e)[0].toUpperCase()).join("")}function Ep(s){let t=Object.values(s).filter(e=>e.entity_id.startsWith("person."));return t.length?t.filter(e=>e.state==="home").map(e=>{let n=String(e.attributes.friendly_name??e.entity_id.slice(7)),i=0;for(let r of e.entity_id)i=(i*31+r.charCodeAt(0))%360;return{entity:e.entity_id,name:n,initials:Xy(n)||"?",hue:i}}).sort((e,n)=>e.name.localeCompare(n.name)):null}function Ap(s){if(s==null)return[];if(!Array.isArray(s))throw new Error("shortcuts must be a list");return s.map(t=>{if(!t||!t.entity&&!t.path)throw new Error("shortcuts: each needs an entity or a path");if(t.path&&!/^\/(?!\/)/.test(t.path))throw new Error("shortcuts: a path starts with /, like /lovelace/0");return{entity:t.entity,path:t.path,name:t.name,icon:t.icon}})}var Tp={saver:0,balanced:2,high:4,ultra:6},Tn=s=>s*Math.PI/180;function lu(s){let t=s.coverage;if(!t)return null;let e=t.fov_deg>=360,n=e?120:Math.min(Math.max(t.fov_deg,20),130),i=Tn(e?89:Math.min(Math.max(t.tilt_deg??25,-30),89)),r=Tn(s.rotation_deg??0),o=Math.cos(i);return{...s.position_m,dir:[-Math.sin(r)*o,-Math.sin(i),Math.cos(r)*o],hfov:n,vfov:2*Math.atan(Math.tan(Tn(n)/2)*(9/16))*180/Math.PI,range:Math.min(Math.max(t.range_m||6,2),15)}}var Cp={pan:0,tilt:0,zoom:1},ci={pan:30,tilt:18,zoom:.45},cu=-45,hu=89,qy=20,uu=130,du=s=>s*180/Math.PI,Rp=s=>du(Math.asin(Math.max(-1,Math.min(1,-s.dir[1])))),Ip=(s,t)=>du(2*Math.atan(Math.tan(Tn(s)/2)/t));function Pp(s,t,e,n){let i=Math.max(0,e),{pan:r,tilt:o,zoom:a}=s;t==="left"?r-=ci.pan*i:t==="right"?r+=ci.pan*i:t==="up"?o+=ci.tilt*i:t==="down"?o-=ci.tilt*i:t==="in"?a*=Math.exp(ci.zoom*i):a/=Math.exp(ci.zoom*i),r=((r+180)%360+360)%360-180;let l=Rp(n);o=Math.min(Math.max(o,l-hu),l-cu);let c=Math.tan(Tn(n.hfov)/2)/Math.tan(Tn(uu)/2);return a=Math.min(Math.max(a,Math.min(1,c)),qy),{pan:r,tilt:o,zoom:a}}function fu(s,t){if(!t.pan&&!t.tilt&&t.zoom===1)return s;let e=Math.atan2(-s.dir[0],s.dir[2])+Tn(t.pan),n=Tn(Math.min(Math.max(Rp(s)-t.tilt,cu),hu)),i=Math.cos(n),r=Math.min(Math.max(Ip(s.hfov,t.zoom),1),uu);return{...s,dir:[-Math.sin(e)*i,-Math.sin(n),Math.cos(e)*i],hfov:r,vfov:du(2*Math.atan(Math.tan(Tn(r)/2)*(9/16))),range:Math.min(s.range*Math.max(1,t.zoom),40)}}function Lp(s,t,e,n){return{fov:Math.min(Math.max(Ip(s,n.zoom),1),uu),tilt:Math.min(Math.max(t-n.tilt,cu),hu),rotation:e+n.pan}}function Dp(s,t=Cp){let e=[];s={pan:((s.pan-t.pan+180)%360+360)%360-180,tilt:s.tilt-t.tilt,zoom:t.zoom>0?s.zoom/t.zoom:s.zoom};let i=(r,o)=>{let a=Math.round(o*1e3);a>=40&&e.push({move:r,ms:a})};return s.zoom>0&&s.zoom!==1&&i(s.zoom>1?"out":"in",Math.abs(Math.log(s.zoom))/ci.zoom),i(s.pan>0?"left":"right",Math.abs(s.pan)/ci.pan),i(s.tilt>0?"down":"up",Math.abs(s.tilt)/ci.tilt),e}function pu(s){try{let t=s?JSON.parse(s):null;if(t&&[t.pan,t.tilt,t.zoom].every(e=>typeof e=="number"&&Number.isFinite(e))&&t.zoom>0)return{pan:t.pan,tilt:t.tilt,zoom:t.zoom}}catch{}return{...Cp}}function ro(s,t){let e=Math.tan(Tn(s.hfov)/2);return 2*Math.atan(t>=16/9?e/t:e*(9/16))*180/Math.PI}var mu=16/Math.hypot(16,9),Np=9/Math.hypot(16,9),gu=s=>Math.atan(Math.tan(Tn(s)/2)/mu),Mp=[[/bed/i,"mdi:bed"],[/toilet|wc|bath|powder/i,"mdi:shower"],[/kitchen|pantry/i,"mdi:stove"],[/living|lounge|family|sitting/i,"mdi:sofa"],[/dining/i,"mdi:silverware-fork-knife"],[/balcon|terrace|sit.?out|patio|verandah?/i,"mdi:balcony"],[/corridor|lobby|hall|foyer|passage/i,"mdi:door-open"],[/stair/i,"mdi:stairs"],[/office|study|work/i,"mdi:desk"],[/store|utility|laundry/i,"mdi:washing-machine"],[/garage|car.?porch|parking/i,"mdi:garage"],[/pooja|prayer/i,"mdi:hands-pray"]],xu=(s,t)=>t&&s.endsWith(` (${t})`)?s.slice(0,-t.length-3):s,Yy=(s,t)=>(Mp.find(([e])=>e.test(t??""))??Mp.find(([e])=>e.test(s)))?.[1]??"mdi:floor-plan";function Up(s,t,e,n,i,r,o=new Map){return s.map(a=>{let l=e.filter(g=>g.area_id===a.area_id),c=l.filter(g=>sn(g).length),h=l.filter(g=>i.has(g.id)).length+c.filter(g=>g.domain!=="light"&&g.domain!=="switch"&&g.domain!=="camera"&&sn(g).some(x=>n[x]&&Bn(Ze(x),n[x].state))).length,u=xu(a.name,t.find(g=>g.floor_id===a.floor_id)?.name),d=[],f=o.get(a.name);return f&&d.push(f),r.has(a.area_id)&&d.push("Motion"),h&&d.push(`${h} on`),!d.length&&c.length&&d.push(c.length===1?"1 device":`${c.length} devices`),!d.length&&a.area_m2&&d.push(`${a.area_m2} m\xB2`),{area_id:a.area_id,name:u,floor_id:a.floor_id,icon:Yy(u,a.room_type),sub:d.join(" \xB7 "),on:h,active:h>0||r.has(a.area_id),camera:c.some(g=>Cl(g))}})}function kp(s,t,e,n){let i=new Map;if(!t||!e)return i;for(let r of Object.values(s)){if(!r.entity_id.startsWith("sensor.")||r.attributes.device_class!=="temperature")continue;let o=Number(r.state);if(r.state===""||!Number.isFinite(o))continue;let a=e[r.entity_id],l=a?.area_id??(a?.device_id?n?.[a.device_id]?.area_id:null),c=l?t[l]?.name:void 0;c&&!i.has(c)&&i.set(c,`${o.toFixed(1)}${r.attributes.unit_of_measurement??"\xB0"}`)}return i}function Op(s){if(s==null)return[];if(!Array.isArray(s))throw new Error("tabs must be a list");return s.map(t=>{if(!t||typeof t.name!="string"||!Array.isArray(t.entities)||!t.entities.every(e=>typeof e=="string"&&e.includes(".")))throw new Error("tabs: each needs a name and a list of entities");return{name:t.name,icon:t.icon,entities:t.entities}})}var Fp=s=>s===!0?45:typeof s=="number"&&s>0?Math.max(5,s):0,oo=s=>1-(1-Math.min(1,Math.max(0,s)))**3;var zp="nuvie-home-card:panel-view";function $y(s="grid"){try{let t=localStorage.getItem(zp);return t==="list"||t==="grid"?t:s}catch{return s}}function Ky(s,t,e){return e>0?Math.round(Math.min(1,Math.max(.01,(s-t)/e))*100):100}var Zy=(s,t)=>Math.abs(s)>=8&&Math.abs(s)>Math.abs(t),Rl=class{constructor(t,e,n){this.act=e;this.el=document.createElement("div");this.tabsEl=document.createElement("div");this.body=document.createElement("div");this.tab="rooms";this.snap="half";this.wide=!1;this.last="";this.animate=!0;this.tucked=null;this.dimming=null;this.view=$y(n),this.el.className="panel half";let i=document.createElement("button");i.className="pn-grip",i.setAttribute("aria-label","Resize the panel"),i.appendChild(document.createElement("span")),this.tabsEl.className="pn-tabs",this.tabsEl.setAttribute("role","tablist"),this.body.className="pn-body",this.el.append(i,this.tabsEl,this.body),t.appendChild(this.el),this.drag(i)}inset(){return this.wide?{left:this.el.offsetWidth+16,bottom:0}:{left:0,bottom:this.height(this.snap==="full"?"half":this.snap)}}layout(t){let e=t>=900;(e!==this.wide||!this.el.dataset.mode)&&(this.wide=e,this.el.dataset.mode=e?"dock":"sheet",this.setSnap(this.snap))}height(t){let e=this.el.parentElement?.clientHeight??600;return t==="peek"?96:Math.round(t==="half"?Math.min(Math.max(e*.4,240),e-160):e*.82)}setSnap(t){this.snap=t,this.el.classList.remove("peek","half","full"),this.el.classList.add(t),this.el.style.height=this.wide?"":`${this.height(t)}px`,this.act.resized()}tuck(t){if(!this.wide){if(t&&this.tucked===null)this.tucked=this.snap,this.setSnap("peek");else if(!t&&this.tucked!==null){let e=this.tucked;this.tucked=null,this.snap==="peek"&&this.setSnap(e)}}}drag(t){let e=0,n=0,i=!1;t.addEventListener("pointerdown",o=>{this.wide||(t.setPointerCapture(o.pointerId),e=o.clientY,n=this.el.offsetHeight,i=!1,this.el.classList.add("dragging"))}),t.addEventListener("pointermove",o=>{this.el.classList.contains("dragging")&&(Math.abs(o.clientY-e)>4&&(i=!0),this.el.style.height=`${Math.min(Math.max(n+e-o.clientY,96),this.height("full"))}px`)});let r=()=>{if(!this.el.classList.contains("dragging")||(this.el.classList.remove("dragging"),!i))return;let o=this.el.offsetHeight,a=["peek","half","full"].sort((l,c)=>Math.abs(this.height(l)-o)-Math.abs(this.height(c)-o))[0];this.setSnap(a)};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("click",()=>{!i&&!this.wide&&this.setSnap(this.snap==="peek"?"half":this.snap==="half"?"full":"peek")})}update(t){if(this.data=t,this.dimming)return;let e=JSON.stringify([t,this.tab,this.view]);e!==this.last&&(this.last=e,this.render())}show(t){this.tab=t,this.animate=!0,!this.wide&&this.snap==="peek"&&this.setSnap("half"),this.data&&this.update(this.data)}render(){let t=this.data,e=[["rooms","Rooms","mdi:floor-plan"],["devices","Devices","mdi:lightbulb-group-outline"],...t.cameras.length?[["cameras","Cameras","mdi:cctv"]]:[],...t.tabs.map((a,l)=>[`t${l}`,a.name,a.icon??"mdi:dots-horizontal"])];if(e.some(a=>a[0]===this.tab)||(this.tab="rooms"),this.tabsEl.dataset.key!==e.map(a=>a.join()).join("|")){this.tabsEl.dataset.key=e.map(a=>a.join()).join("|"),this.tabsEl.textContent="";for(let[a,l,c]of e){let h=document.createElement("button");h.dataset.id=a,h.setAttribute("role","tab"),h.appendChild(document.createElement("ha-icon")).setAttribute("icon",c),h.appendChild(document.createElement("span")).textContent=l,h.addEventListener("click",()=>{a===this.tab&&a==="rooms"&&this.act.room(null),this.show(a)}),this.tabsEl.appendChild(h)}this.tabsEl.appendChild(document.createElement("i")).className="pn-line"}for(let a of this.tabsEl.querySelectorAll("button"))a.setAttribute("aria-selected",String(a.dataset.id===this.tab));requestAnimationFrame(()=>{let a=this.tabsEl.querySelector('[aria-selected="true"]'),l=this.tabsEl.querySelector(".pn-line");!a||!l||(l.style.width=`${a.offsetWidth}px`,l.style.transform=`translateX(${a.offsetLeft}px)`)});let n=this.body.scrollTop,i=document.createElement("div");if(i.className=`pn-page ${this.view}${this.animate?" enter":""}`,this.tab==="rooms")this.rooms(i,t);else if(this.tab==="devices")this.devices(i,t);else if(this.tab==="cameras")this.cameras(i,t);else{let a=t.tabs[Number(this.tab.slice(1))];this.bar(i,this.count(a?.tiles??[])),this.tiles(i,a?.tiles??[])}let o=this.el.getRootNode().activeElement?.dataset?.key;this.body.replaceChildren(i),this.body.scrollTop=this.animate?0:n,o&&!this.animate&&this.body.querySelector(`[data-key="${CSS.escape(o)}"]`)?.focus(),this.animate=!1}count(t){let e=t.filter(i=>!i.dead),n=e.filter(i=>i.on).length;return e.length?n?`${n} of ${e.length} on`:`${e.length} ${e.length===1?"item":"items"}`:""}bar(t,e){let n=document.createElement("div");n.className="pn-bar",n.appendChild(document.createElement("span")).textContent=e;let i=document.createElement("div");i.className="pn-seg",i.setAttribute("role","radiogroup"),i.setAttribute("aria-label","Show as");for(let[r,o,a]of[["grid","mdi:view-grid-outline","Grid"],["list","mdi:view-agenda-outline","List"]]){let l=document.createElement("button");l.setAttribute("role","radio"),l.setAttribute("aria-checked",String(this.view===r)),l.setAttribute("aria-label",a),l.title=a,l.appendChild(document.createElement("ha-icon")).setAttribute("icon",o),l.addEventListener("click",()=>{if(this.view!==r){this.view=r;try{localStorage.setItem(zp,r)}catch{}this.animate=!0,this.data&&this.update(this.data)}}),i.appendChild(l)}n.appendChild(i),t.appendChild(n)}tile(t,e,n,i){let r=this.view==="list",o=document.createElement("button");o.className=`${r?"pn-row":"pn-tile"}${t.on?" on":""}${t.dead?" dead":""}${t.level!==void 0?" dim":""}`,o.dataset.key=t.key,o.style.setProperty("--i",String(Math.min(e,14))),t.accent&&o.style.setProperty("--accent",t.accent),t.level!==void 0&&o.style.setProperty("--lvl",String(t.on?Math.max(.04,t.level):0));let a=document.createElement("span");a.className="pn-ic",a.appendChild(document.createElement("ha-icon")).setAttribute("icon",t.icon);let l=document.createElement("span");l.className="pn-text";let c=document.createElement("b");c.textContent=t.name;let h=document.createElement("small");if(h.textContent=t.sub,l.append(c,h),o.append(a,l),r&&t.toggle&&!t.dead){let u=document.createElement("span");u.className="pn-switch",u.setAttribute("aria-hidden","true"),o.appendChild(u),o.setAttribute("role","switch"),o.setAttribute("aria-checked",String(t.on))}else r&&t.chevron&&o.appendChild(document.createElement("ha-icon")).setAttribute("icon","mdi:chevron-right");return t.level!==void 0&&!t.dead?this.dimmable(o,t.key,h,n):o.addEventListener("click",n),i&&o.addEventListener("contextmenu",u=>{u.preventDefault(),i()}),o}dimmable(t,e,n,i){let r=0,o=0,a=!1,l=!1,c="";t.addEventListener("pointerdown",u=>{u.button===0&&(a=!0,l=!1,r=u.clientX,o=u.clientY)}),t.addEventListener("pointermove",u=>{if(!a)return;let d=t.getBoundingClientRect();if(!l){if(Math.abs(u.clientY-o)>10&&Math.abs(u.clientY-o)>Math.abs(u.clientX-r)){a=!1;return}if(!Zy(u.clientX-r,u.clientY-o))return;l=!0,c=n.textContent??"",t.setPointerCapture(u.pointerId),t.classList.add("dimming","on")}let f=Ky(u.clientX,d.left,d.width);this.dimming={id:e,pct:f},t.style.setProperty("--lvl",String(f/100)),n.textContent=`${f} %`});let h=()=>{if(!a||(a=!1,!l))return;t.classList.remove("dimming");let u=this.dimming;this.dimming=null,u?this.act.level(u.id,u.pct):n.textContent=c};t.addEventListener("pointerup",h),t.addEventListener("pointercancel",h),t.addEventListener("click",u=>{if(l){u.preventDefault(),l=!1;return}i()})}tiles(t,e){let n=document.createElement("div");n.className=this.view==="list"?"pn-list":"pn-grid",e.forEach((i,r)=>n.appendChild(this.tile({...i,key:i.id},r,()=>this.act.tile(i.id,!1),()=>this.act.tile(i.id,!0)))),t.appendChild(n)}empty(t,e,n){let i=document.createElement("div");if(i.className="pn-empty",i.appendChild(document.createElement("span")).textContent=e,n){let r=document.createElement("button");r.textContent=n[0],r.addEventListener("click",n[1]),i.appendChild(r)}t.appendChild(i)}rooms(t,e){if(e.room){let o=document.createElement("div");o.className="pn-head";let a=document.createElement("button");a.className="pn-back",a.setAttribute("aria-label","All rooms"),a.appendChild(document.createElement("ha-icon")).setAttribute("icon","mdi:arrow-left"),a.addEventListener("click",()=>{this.animate=!0,this.act.room(null)});let l=document.createElement("div");l.appendChild(document.createElement("b")).textContent=e.room.info.name,l.appendChild(document.createElement("small")).textContent=[e.floors.find(c=>c.floor_id===e.room.info.floor_id)?.name,e.room.info.sub].filter(Boolean).join(" \xB7 "),o.append(a,l),t.appendChild(o),e.room.tiles.length?(this.bar(t,this.count(e.room.tiles)),this.tiles(t,e.room.tiles)):this.empty(t,"Nothing in this room is linked to Home Assistant yet.",e.canLink?["Link devices",()=>this.act.link()]:void 0);return}let n=e.floorId?e.rooms.filter(o=>o.floor_id===e.floorId):e.rooms,i=n.filter(o=>o.active).length;this.bar(t,`${n.length} ${n.length===1?"room":"rooms"}${i?` \xB7 ${i} active`:""}`);let r=document.createElement("div");r.className=this.view==="list"?"pn-list rooms":"pn-grid rooms",n.forEach((o,a)=>r.appendChild(this.tile({key:o.area_id,icon:o.icon,name:o.name,sub:o.sub,on:o.active,accent:o.active?"#ffb74d":void 0,chevron:!0},a,()=>{this.animate=!0,this.act.room(o.area_id)}))),t.appendChild(r)}devices(t,e){e.devices.length&&(this.bar(t,this.count(e.devices)),this.tiles(t,e.devices)),e.unlinked&&this.empty(t,`${e.unlinked} ${e.devices.length?"more ":""}${e.unlinked===1?"device":"devices"} in the plan ${e.unlinked===1?"isn't":"aren't"} linked yet.`,e.canLink?["Link devices",()=>this.act.link()]:void 0)}cameras(t,e){this.bar(t,`${e.cameras.length} ${e.cameras.length===1?"camera":"cameras"}`);let n=document.createElement("div");n.className=this.view==="list"?"pn-cams list":"pn-cams",e.cameras.forEach((i,r)=>{let o=document.createElement("button");if(o.className=`pn-cam${i.open?" on":""}`,o.dataset.key=i.id,o.style.setProperty("--i",String(r)),i.picture){let l=document.createElement("img");l.src=i.picture,l.alt="",o.appendChild(l)}else o.appendChild(document.createElement("span")).className="pn-noimg";let a=document.createElement("span");a.className="pn-cap",a.appendChild(document.createElement("i")).className="pn-live",a.appendChild(document.createElement("b")).textContent=i.name,a.appendChild(document.createElement("small")).textContent=i.sub,o.appendChild(a),o.addEventListener("click",()=>this.act.camera(i.entityId,i.id)),n.appendChild(o)}),t.appendChild(n)}dispose(){this.el.remove()}};function Hp(s,t,e,n){if(t===!1||!s.startsWith("camera."))return null;let i=Array.isArray(t)&&t.includes(s);if(Array.isArray(t)&&!i)return null;let r=o=>!n||!!n[o]?.ptz;return e==="onvif"&&r("onvif")?"onvif":e==="frigate"&&r("frigate")?"frigate":i?n?.frigate?.ptz?"frigate":n?.onvif?.ptz?"onvif":null:null}var Vp=(s,t,e)=>e==="onvif"||Array.isArray(t)&&t.includes(s),jy={left:{pan:"LEFT"},right:{pan:"RIGHT"},up:{tilt:"UP"},down:{tilt:"DOWN"},in:{zoom:"ZOOM_IN"},out:{zoom:"ZOOM_OUT"}};function Jy(s,t,e){return s==="frigate"?e==="stop"?["frigate","ptz",{entity_id:t,action:"stop"}]:["frigate","ptz",{entity_id:t,action:e==="in"||e==="out"?"zoom":"move",argument:e}]:e==="stop"?["onvif","ptz",{entity_id:t,move_mode:"Stop"}]:["onvif","ptz",{entity_id:t,move_mode:"ContinuousMove",continuous_duration:.6,...jy[e]}]}var Qy=450,tb=220,Ks=s=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${s}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,eb={up:Ks("M6 15l6-6 6 6"),down:Ks("M6 9l6 6 6-6"),left:Ks("M15 6l-6 6 6 6"),right:Ks("M9 6l6 6-6 6"),in:Ks("M12 6v12M6 12h12"),out:Ks("M6 12h12")},Bp={up:"Tilt up",down:"Tilt down",left:"Pan left",right:"Pan right",in:"Zoom in",out:"Zoom out"},nb={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right","+":"in","=":"in","-":"out",_:"out"},ib='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 11l8-7 8 7M6 9.5V20h12V9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',sb='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="8" y="8" width="8" height="8" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',rb='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg>',Il=class{constructor(t,e,n,i,r={}){this.host=t;this.kind=e;this.entityId=n;this.call=i;this.hooks=r;this.el=document.createElement("div");this.moving=null;this.since=0;this.repeat=0;this.stopTimer=0;this.failed=0;this.runId=0;this.keys=t=>this.onKey(t);this.aligning=!1;this.el.className="ptz",this.el.setAttribute("role","group"),this.el.setAttribute("aria-label","Move the camera");let o=document.createElement("div");o.className="ptz-ring";for(let h of["up","left","right","down"])o.appendChild(this.button(h));let a=document.createElement("span");a.className="ptz-dot",o.appendChild(a);let l=document.createElement("div");l.className="ptz-zoom",l.append(this.button("in"),this.button("out"));let c=document.createElement("span");if(c.className="ptz-note",c.setAttribute("role","status"),r.home||r.reset){let h=document.createElement("div");h.className="ptz-def";let u=(d,f,g,x,m)=>{let p=document.createElement("button");p.type="button",p.className=d,p.innerHTML=`${f}<span>${g}</span>`,p.title=x,p.addEventListener("click",S=>{S.stopPropagation(),m()}),h.appendChild(p)};u("ptz-align",sb,"Align 3D","Move the 3D view, not the camera, until the camera's picture lines up with the house",()=>this.setAligning(!this.aligning)),r.reset&&u("ptz-set",rb,"Set default","Make where the camera points now its default position",()=>{r.reset(),this.setAligning(!1,!0),this.say("Default set: Default brings the camera back here.")}),r.home&&u("ptz-home",ib,"Default","Turn the camera back to its default position",r.home),this.el.append(h)}this.el.append(l,o,c),t.appendChild(this.el),t.addEventListener("keydown",this.keys),t.addEventListener("keyup",this.keys)}button(t){let e=document.createElement("button");e.className=`ptz-${t}`,e.innerHTML=eb[t],e.title=Bp[t],e.setAttribute("aria-label",Bp[t]),e.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),e.setPointerCapture(i.pointerId),this.start(t)});let n=()=>this.stop();return e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("lostpointercapture",n),e.addEventListener("click",i=>{i.pointerType||(this.start(t),this.stop())}),e}onKey(t){let e=nb[t.key];!e||this.el.hidden||(t.preventDefault(),t.stopPropagation(),t.type==="keydown"&&!t.repeat?this.start(e):t.type==="keyup"&&this.moving===e&&this.stop())}setAligning(t,e=!1){this.moving&&this.halt(),this.runId++,delete this.el.dataset.homing,this.aligning=t,this.el.toggleAttribute("data-align",t),this.el.querySelector(".ptz-align")?.setAttribute("aria-pressed",String(t)),t?this.say("Moving the 3D view only: line the camera's picture up with the house (POV helps), then Set default."):e||this.say("The buttons move the camera again.")}send(t){if(this.aligning)return;let[e,n,i]=Jy(this.kind,this.entityId,t);this.call(e,n,i).then(()=>this.failed=0,r=>{console.warn("nuvie-home-card: ptz",r),++this.failed===1&&this.say("The camera didn't move. Check that it supports pan and tilt.")})}say(t){let e=this.el.querySelector(".ptz-note");e&&(e.textContent=t,e.classList.add("on"),setTimeout(()=>e.classList.remove("on"),4e3))}async run(t){let e=++this.runId,n=i=>new Promise(r=>setTimeout(r,i));this.el.dataset.homing="";for(let i of t){if(e!==this.runId||(this.begin(i.move),await n(i.ms),e!==this.runId))return!1;this.halt(),await n(400)}return e!==this.runId?!1:(delete this.el.dataset.homing,!0)}start(t){this.runId++,delete this.el.dataset.homing,this.begin(t)}begin(t){clearTimeout(this.stopTimer),this.moving&&this.moving!==t&&this.halt(),this.moving=t,this.since=performance.now(),this.el.dataset.moving=t,this.send(t),this.hooks.move?.(t),this.kind==="onvif"&&!this.aligning&&(this.repeat=window.setInterval(()=>this.send(t),Qy))}stop(){if(!this.moving)return;let t=tb-(performance.now()-this.since);clearTimeout(this.stopTimer),t>0?this.stopTimer=window.setTimeout(()=>this.halt(),t):this.halt()}halt(){clearInterval(this.repeat),this.repeat=0,this.moving&&(this.moving=null,delete this.el.dataset.moving,this.send("stop"),this.hooks.move?.(null))}dispose(){this.runId++,clearTimeout(this.stopTimer),this.halt(),this.host.removeEventListener("keydown",this.keys),this.host.removeEventListener("keyup",this.keys),this.el.remove()}};var Zs={sunny:{clouds:.04,rain:0,snow:0,storm:!1,fog:0},"clear-night":{clouds:.04,rain:0,snow:0,storm:!1,fog:0},partlycloudy:{clouds:.42,rain:0,snow:0,storm:!1,fog:0},windy:{clouds:.2,rain:0,snow:0,storm:!1,fog:0},"windy-variant":{clouds:.5,rain:0,snow:0,storm:!1,fog:0},cloudy:{clouds:.86,rain:0,snow:0,storm:!1,fog:.1},fog:{clouds:.5,rain:0,snow:0,storm:!1,fog:1},rainy:{clouds:.9,rain:.5,snow:0,storm:!1,fog:.2},pouring:{clouds:1,rain:1,snow:0,storm:!1,fog:.35},lightning:{clouds:.95,rain:0,snow:0,storm:!0,fog:.1},"lightning-rainy":{clouds:1,rain:.8,snow:0,storm:!0,fog:.3},hail:{clouds:.95,rain:.75,snow:0,storm:!1,fog:.2},snowy:{clouds:.9,rain:0,snow:.7,storm:!1,fog:.25},"snowy-rainy":{clouds:.95,rain:.4,snow:.4,storm:!1,fog:.25},exceptional:{clouds:.6,rain:0,snow:0,storm:!1,fog:.2}},ob={clear:Zs.sunny,partly:Zs.partlycloudy,overcast:Zs.cloudy,rain:Zs.rainy,fog:Zs.fog};function $p(s,t){return s&&Zs[s]||ob[t]}var ab={sunny:"Sunny","clear-night":"Clear",partlycloudy:"Partly cloudy",cloudy:"Cloudy",fog:"Fog",rainy:"Rain",pouring:"Heavy rain",lightning:"Thunder","lightning-rainy":"Thunderstorm",hail:"Hail",snowy:"Snow","snowy-rainy":"Sleet",windy:"Windy","windy-variant":"Windy, cloudy",exceptional:"Unusual weather"},Kp=s=>s&&ab[s]||(s?s.replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase()):"");function Zp(s,t){switch(s){case"sunny":case"clear-night":return t?"mdi:weather-night":"mdi:weather-sunny";case"partlycloudy":return t?"mdi:weather-night-partly-cloudy":"mdi:weather-partly-cloudy";case"cloudy":return"mdi:weather-cloudy";case"fog":return"mdi:weather-fog";case"rainy":return"mdi:weather-rainy";case"pouring":return"mdi:weather-pouring";case"lightning":return"mdi:weather-lightning";case"lightning-rainy":return"mdi:weather-lightning-rainy";case"hail":return"mdi:weather-hail";case"snowy":return"mdi:weather-snowy";case"snowy-rainy":return"mdi:weather-snowy-rainy";case"windy":case"windy-variant":return"mdi:weather-windy";default:return"mdi:weather-cloudy-alert"}}function jp(s,t){let e=Number(s);if(s==null||s===""||!Number.isFinite(e))return null;switch(String(t??"km/h").toLowerCase()){case"m/s":return e*3.6;case"mph":return e*1.609344;case"kn":case"kt":case"knots":return e*1.852;case"ft/s":return e*1.09728;default:return e}}var ce=Math.PI/180,Pl=23.4397*ce,lb=s=>s.getTime()/864e5-10957.5,Gp=(s,t)=>Math.atan2(Math.sin(s)*Math.cos(Pl)-Math.tan(t)*Math.sin(Pl),Math.cos(s)),Wp=(s,t)=>Math.asin(Math.sin(t)*Math.cos(Pl)+Math.cos(t)*Math.sin(Pl)*Math.sin(s));function Jp(s,t,e){let n=lb(s),i=ce*(218.316+13.176396*n),r=ce*(134.963+13.064993*n),o=ce*(93.272+13.22935*n),a=i+ce*6.289*Math.sin(r),l=ce*5.128*Math.sin(o),c=385001-20905*Math.cos(r),h=Gp(a,l),u=Wp(a,l),d=ce*t,f=ce*(280.16+360.9856235*n)+ce*e-h,g=Math.asin(Math.sin(d)*Math.sin(u)+Math.cos(d)*Math.cos(u)*Math.cos(f)),x=Math.atan2(Math.sin(f),Math.cos(f)*Math.sin(d)-Math.tan(u)*Math.cos(d)),m=ce*(357.5291+.98560028*n),p=m+ce*(1.9148*Math.sin(m)+.02*Math.sin(2*m)+3e-4*Math.sin(3*m))+ce*102.9372+Math.PI,S=Gp(p,0),M=Wp(p,0),v=149598e3,C=Math.acos(Math.min(1,Math.max(-1,Math.sin(M)*Math.sin(u)+Math.cos(M)*Math.cos(u)*Math.cos(S-h)))),R=Math.atan2(v*Math.sin(C),c-v*Math.cos(C)),I=Math.atan2(Math.cos(M)*Math.sin(S-h),Math.sin(M)*Math.cos(u)-Math.cos(M)*Math.sin(u)*Math.cos(S-h));return{azimuthDeg:((x/ce+180)%360+360)%360,altitudeDeg:g/ce,fraction:(1+Math.cos(R))/2,waxing:I<0}}function Qp(s,t){let e=s[3]*t.x+s[7]*t.y+s[11]*t.z;return e<=1e-6?null:{x:((s[0]*t.x+s[4]*t.y+s[8]*t.z)/e+1)/2,y:(1-(s[1]*t.x+s[5]*t.y+s[9]*t.z)/e)/2}}function cb(s,t,e){let n=Math.hypot(t,e);return n<1e-6?-1/0:Qp(s,{x:t/n,y:0,z:e/n})?.y??-1/0}function vu(s,t,e){let n=Math.hypot(t,e)||1,i=Math.hypot(s.x,s.z);if(i<1e-6)return 0;let r=t/n,o=e/n;return Math.atan2((s.x*-o+s.z*r)/i,(s.x*r+s.z*o)/i)}var hb=1.4;function ao(s,t,e){let n=(s-e)*ce,i=Math.cos(t*ce);return{x:i*Math.sin(n),y:Math.sin(t*ce),z:-i*Math.cos(n)}}function ub(s){let t=s.day?.night??0,e=s.mood,n=jt("#55623f","#151a18",t*.85);return n=jt(n,"#2b3130",e.rain*.35+e.clouds*.12),n=jt(n,t>.5?"#59606c":"#e4e9ef",e.snow*.8),s.black?jt(n,"#020308",.62+.18*t):n}function Xp(s){let t=s.day,e=s.mood,n=t?.night??0,i=Math.min(1,e.clouds*.75+e.fog*.3),r=(l,c)=>s.black?jt(l,"#020308",c):l,o=jt(t?.skyZenith??Yp.zenith,n>.5?"#1c222c":"#8e97a2",i*(1-n*.5)),a=jt(t?.skyHorizon??Yp.horizon,n>.5?"#2a3039":"#c4c9cf",i*(1-n*.5));return{zenith:r(o,.58+.2*n),horizon:r(a,.42+.2*n),earth:ub(s)}}function db(s){let t=.5+.22*Math.sin(3*s+1)+.13*Math.sin(7*s+2.2)+.08*Math.sin(13*s+.4)+.05*Math.sin(29*s+4)+.03*Math.sin(61*s);return Math.min(1,Math.max(0,t))}function qp(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var gn=(s,t)=>{let e=parseInt(s.slice(1),16);return`rgba(${e>>16&255},${e>>8&255},${e&255},${Math.max(0,Math.min(1,t)).toFixed(3)})`},Yp={zenith:"#7fa7d6",horizon:"#dfe9f3"},Ll=class{constructor(t){this.canvas=t;this.w=0;this.h=0;this.ratio=1;this.key="";this.fx=0;this.fz=-1;this.lens=null;this.vfov=40;this.fps=24;this.raf=0;this.last=0;this.t0=performance.now();this.stars=[];this.clouds=[];this.sprites=[];this.tinted=[];this.tint="";this.drops=[];this.flakes=[];this.splashes=[];this.flash=0;this.nextBolt=0;this.bolt=null;this.onVis=()=>this.wake();this.ctx=t.getContext("2d");let e=qp(7);for(let n=0;n<220;n++){let i=Math.asin(.08+.9*Math.sqrt(e()))/ce;this.stars.push({dir:ao(e()*360,i,0),s:.6+e()*.8,p:e()*Math.PI*2})}for(let n=0;n<18;n++)this.clouds.push({az:e()*360,alt:6+e()*30,s:.7+e()*.7,sprite:n%5});for(let n=0;n<5;n++)this.sprites.push(this.cloudSprite(qp(100+n)));this.resize=new ResizeObserver(()=>this.fit()),this.resize.observe(t),document.addEventListener("visibilitychange",this.onVis),this.fit()}setFps(t){this.fps=t,this.wake()}get tones(){return this.state?Xp(this.state):null}set(t){let e=JSON.stringify(t);e!==this.key&&(this.key=e,this.state=t,this.wake())}view(t,e,n,i){let r=this.lens,o=!!r&&Math.abs(e-this.vfov)<.001;for(let a=0;o&&a<16;a++)Math.abs(t[a]-r[a])>1e-5&&(o=!1);o||(this.lens=Array.from({length:16},(a,l)=>t[l]),this.vfov=e,this.fx=n,this.fz=i,this.wake())}dispose(){cancelAnimationFrame(this.raf),this.raf=0,this.resize?.disconnect(),document.removeEventListener("visibilitychange",this.onVis)}fit(){let t=this.canvas.getBoundingClientRect();this.ratio=Math.min(window.devicePixelRatio||1,1.5),this.w=Math.max(1,Math.round(t.width)),this.h=Math.max(1,Math.round(t.height)),this.canvas.width=Math.round(this.w*this.ratio),this.canvas.height=Math.round(this.h*this.ratio),this.drops=[],this.flakes=[],this.wake()}moving(){let t=this.state;return!t||!this.fps?!1:t.mood.rain>0||t.mood.snow>0||t.mood.storm||t.mood.clouds>.08||(t.day?.night??0)>.2}wake(){this.raf||document.hidden||(this.raf=requestAnimationFrame(t=>this.frame(t)))}frame(t){this.raf=0;let e=this.state,n=e&&(e.mood.rain>0||e.mood.snow>0)?this.fps:Math.min(this.fps,12);if(this.moving()&&n&&this.last&&t-this.last<1e3/n-2){this.raf=requestAnimationFrame(r=>this.frame(r));return}let i=this.last?Math.min(.1,(t-this.last)/1e3):0;this.last=t,this.draw(t,i),this.moving()&&!document.hidden?this.raf=requestAnimationFrame(r=>this.frame(r)):this.last=0}cloudSprite(t){let e=document.createElement("canvas");e.width=320,e.height=140;let n=e.getContext("2d");if(!n)return e;for(let i=0;i<14;i++){let r=50+t()*220,o=62+(t()-.5)*50*(1-Math.abs(r-160)/180),a=26+t()*34,l=n.createRadialGradient(r,o,0,r,o,a);l.addColorStop(0,"rgba(255,255,255,.55)"),l.addColorStop(.6,"rgba(255,255,255,.25)"),l.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=l,n.fillRect(r-a,o-a,a*2,a*2)}return e}tintClouds(t){t===this.tint&&this.tinted.length||(this.tint=t,this.tinted=this.sprites.map(e=>{let n=document.createElement("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");return i?(i.drawImage(e,0,0),i.globalCompositeOperation="source-atop",i.fillStyle=t,i.fillRect(0,0,n.width,n.height),n):e}))}draw(t,e){let n=this.ctx,i=this.state;if(!n||!i)return;let{w:r,h:o}=this;n.setTransform(this.ratio,0,0,this.ratio,0,0);let a=i.day,l=i.mood,c=a?.night??0,h=Math.min(1,l.clouds*.75+l.fog*.3),u=(y,_)=>i.black?jt(y,"#020308",_):y,d=this.lens;if(!d)return;let{zenith:f,horizon:g,earth:x}=Xp(i),m=Math.min(Math.max(cb(d,this.fx,this.fz)*o,-2*o),3*o),p=y=>{let _=Qp(d,y);return _&&{x:_.x*r,y:_.y*o}},S=Math.hypot(this.fx,this.fz)||1,M=y=>({x:this.fx/S*Math.cos(y*ce),y:Math.sin(y*ce),z:this.fz/S*Math.cos(y*ce)});if(m>0){let y=p(M(45))?.y??m-o,_=n.createLinearGradient(0,Math.min(y,m-1),0,m);_.addColorStop(0,f),_.addColorStop(1,g),n.fillStyle=_,n.fillRect(0,0,r,Math.min(m,o)+1)}if(m<o){let y=p(M(-12))?.y??m+o,_=n.createLinearGradient(0,m,0,Math.max(y,m+1));_.addColorStop(0,jt(g,x,.3)),_.addColorStop(1,x),n.fillStyle=_,n.fillRect(0,Math.max(0,m),r,o-Math.max(0,m))}if(m>-o*.2&&m<o*1.05){let y=Math.atan2(this.fx,-this.fz),_=[];for(let T=-110;T<=110;T+=.4){let B=y+T*ce,O=hb*db(B)*ce,V=p({x:Math.sin(B)*Math.cos(O),y:Math.sin(O),z:-Math.cos(B)*Math.cos(O)});V&&V.x>-40&&V.x<r+40&&_.push(V)}if(_.length>1){n.fillStyle=jt(g,x,i.black?.6:.42),n.beginPath(),n.moveTo(_[0].x,m+1);for(let T of _)n.lineTo(T.x,T.y);n.lineTo(_[_.length-1].x,m+1),n.closePath(),n.fill()}}let v=(t-this.t0)/1e3,C=Math.max(r,o),R=Ie(.25,.9,c)*(1-l.clouds*.9)*(1-l.fog*.8);if(R>.02)for(let y of this.stars){let _=p(y.dir);if(!_||_.x<-2||_.x>r+2||_.y<-2||_.y>Math.min(o,m-2))continue;let T=this.fps?.65+.35*Math.sin(v*(1.3+y.s)+y.p):.85,B=Math.min(1,R*T*Math.min(1,y.dir.y*6)*(.75+y.s*.4));n.fillStyle=`rgba(235,242,255,${B.toFixed(3)})`;let O=y.s*1.35;n.fillRect(_.x-O/2,_.y-O/2,O,O)}if(a){let y=p(a.sunDir),_=Ie(-8,2,a.altitudeDeg),T=Math.max(0,Math.cos(vu(a.sunDir,this.fx,this.fz)/1.6)),B=_*T*(1-l.clouds*.55)*(i.black?.5:.85)*(m>0?1:.45);if(B>.01&&y){let V=Math.min(Math.max(y.x,-.3*r),1.3*r),Y=Math.min(y.y,m),G=C*(.42+.3*(1-Ie(4,30,a.altitudeDeg))),j=n.createRadialGradient(V,Y,0,V,Y,G);j.addColorStop(0,gn(a.skyGlow,B)),j.addColorStop(.35,gn(a.skyGlow,B*.35)),j.addColorStop(1,gn(a.skyGlow,0)),n.fillStyle=j,n.fillRect(0,0,r,o)}let O=Ie(-1.5,1,a.altitudeDeg)*(1-l.clouds*.85)*(1-l.fog*.7);if(O>.02&&y&&m>0&&y.x>-60&&y.x<r+60&&y.y>-60){let V=Math.max(9,Math.min(r,o)*.026),Y=y.x,G=y.y,j=1-Ie(2,25,a.altitudeDeg),H=jt("#fffdf2","#ffc27a",j);n.save(),n.beginPath(),n.rect(0,0,r,m),n.clip();let nt=n.createRadialGradient(Y,G,V*.6,Y,G,V*5);nt.addColorStop(0,gn(H,O*.55)),nt.addColorStop(1,gn(H,0)),n.fillStyle=nt,n.fillRect(Y-V*5,G-V*5,V*10,V*10),n.fillStyle=gn(H,O),n.beginPath(),n.arc(Y,G,V,0,Math.PI*2),n.fill(),n.restore()}}if(i.moon&&c>.1){let y=i.moon,_=p(y.dir),T=Math.asin(Math.max(-1,Math.min(1,y.dir.y)))/ce,B=Ie(-2,3,T)*Ie(.1,.6,c)*(1-l.clouds*.8)*(1-l.fog*.7);B>.02&&_&&m>0&&_.x>-60&&_.x<r+60&&_.y>-60&&this.drawMoon(n,_.x,_.y,Math.max(10,Math.min(r,o)*.028),y,B,m)}if(l.clouds>.08){let y=a?jt(jt("#ffffff","#ffc7a8",(1-Ie(3,22,a.altitudeDeg))*Ie(-6,1,a.altitudeDeg)),"#5a6680",c):"#ffffff";this.tintClouds(u(jt(y,c>.5?"#3a4252":"#a3abb5",h*.55),c>.5?.3:.5));let _=Math.round(3+15*l.clouds),T=i.wind?vu(i.wind.dir,this.fx,this.fz):.6,B=(.25+1.6*(i.wind?.strength??.15))*(Math.sin(T)<0?-1:1),O=Math.min(1,.35+l.clouds*.75)*(i.black?.75:1);for(let V=0;V<_;V++){let Y=this.clouds[V];this.fps&&(Y.az=(Y.az+B*e*(.6+Y.s*.4)+360)%360);let G=p(ao(Y.az,Y.alt,0)),j=22*Y.s/this.vfov*o,H=j*.44*(.45+.55*Math.min(1,Y.alt/30));!G||G.x<-j||G.x>r+j||G.y<-H||G.y-H>m||(n.globalAlpha=O,n.drawImage(this.tinted[Y.sprite],G.x-j/2,G.y-H/2,j,H))}n.globalAlpha=1}let I=i.wind?Math.sin(vu(i.wind.dir,this.fx,this.fz))*(.15+.6*i.wind.strength):.12,N=Math.min(Math.max(m,0),o);if(l.rain>0){let y=Math.round(l.rain*.11*Math.sqrt(r*o));for(;this.drops.length<y;)this.drops.push({x:Math.random()*r,y:Math.random()*o,v:.8+Math.random()*.5,l:10+Math.random()*16,land:Math.random()**.8});this.drops.length=y,n.strokeStyle=i.black?"rgba(140,205,255,.30)":c>.5?"rgba(190,205,230,.30)":"rgba(235,242,250,.45)",n.lineWidth=1,n.beginPath();let _=o*1.25;for(let T of this.drops){if(this.fps){T.y+=_*T.v*e,T.x+=_*T.v*I*e;let B=N+(o-N)*(.04+.96*T.land);T.y>B&&(this.splashes.length<60&&this.splashes.push({x:T.x,y:B,age:0,r:2+5*T.land}),T.y=-T.l-Math.random()*o*.3,T.x=Math.random()*r),T.x>r&&(T.x-=r),T.x<0&&(T.x+=r)}n.moveTo(T.x,T.y),n.lineTo(T.x-T.l*I,T.y-T.l)}if(n.stroke(),this.splashes.length){n.beginPath();for(let T of this.splashes){let B=T.r*(.4+T.age*5);n.moveTo(T.x+B,T.y),n.ellipse(T.x,T.y,B,B*.3,0,0,Math.PI*2),T.age+=e}n.globalAlpha=.8,n.stroke(),n.globalAlpha=1,this.splashes=this.splashes.filter(T=>T.age<.2)}}else this.splashes.length=0;if(l.snow>0){let y=Math.round(l.snow*.08*Math.sqrt(r*o));for(;this.flakes.length<y;)this.flakes.push({x:Math.random()*r,y:Math.random()*o,v:.6+Math.random()*.8,l:1+Math.random()*1.8,land:Math.random()**.8});this.flakes.length=y,n.fillStyle=i.black?"rgba(220,235,255,.55)":"rgba(255,255,255,.85)";for(let _ of this.flakes)this.fps&&(_.y+=o*.09*_.v*e,_.x+=(Math.sin(v*_.v+_.l*3)*18+I*60)*e,_.y>N+(o-N)*(.04+.96*_.land)&&(_.y=-4,_.x=Math.random()*r)),n.beginPath(),n.arc(_.x,_.y,_.l,0,Math.PI*2),n.fill()}if(l.storm&&this.fps&&(this.nextBolt||(this.nextBolt=v+3+Math.random()*6),v>this.nextBolt&&(this.flash=1,this.nextBolt=v+5+Math.random()*10,this.bolt=m>o*.15&&Math.random()<.6?this.makeBolt(r,Math.min(m,o)):null),this.flash>.01&&(n.fillStyle=`rgba(215,225,255,${(this.flash*(i.black?.18:.28)).toFixed(3)})`,n.fillRect(0,0,r,o),this.bolt&&(n.strokeStyle=`rgba(235,240,255,${Math.min(1,this.flash*1.4).toFixed(3)})`,n.lineWidth=2,n.shadowColor="rgba(160,190,255,.9)",n.shadowBlur=14,n.beginPath(),this.bolt.forEach(([y,_],T)=>T?n.lineTo(y,_):n.moveTo(y,_)),n.stroke(),n.shadowBlur=0),this.flash*=Math.exp(-e*7))),l.fog>.05){let y=u(c>.5?"#3b4250":"#d5d9de",.7),_=n.createLinearGradient(0,m-o*.25,0,o);_.addColorStop(0,gn(y,0)),_.addColorStop(.35,gn(y,l.fog*.55)),_.addColorStop(1,gn(y,l.fog*.75)),n.fillStyle=_,n.fillRect(0,m-o*.25,r,o)}if(i.black&&m>0&&m<o){let y=n.createLinearGradient(0,0,r,0),_=a?jt(a.skyGlow,"#4fd8ff",.55):"#4fd8ff";y.addColorStop(0,gn(_,0)),y.addColorStop(.5,gn(_,.22)),y.addColorStop(1,gn(_,0)),n.fillStyle=y,n.fillRect(0,m,r,1)}}makeBolt(t,e){let n=[],i=t*(.15+Math.random()*.7),r=0;for(;r<e*.85;)n.push([i,r]),r+=14+Math.random()*26,i+=(Math.random()-.5)*34;return n}drawMoon(t,e,n,i,r,o,a){t.save(),t.beginPath(),t.rect(0,0,this.w,a),t.clip();let l=t.createRadialGradient(e,n,i,e,n,i*7);l.addColorStop(0,`rgba(200,215,255,${(o*.22*(.3+r.fraction)).toFixed(3)})`),l.addColorStop(1,"rgba(200,215,255,0)"),t.fillStyle=l,t.fillRect(e-i*7,n-i*7,i*14,i*14),t.fillStyle=`rgba(20,26,40,${(o*.55).toFixed(3)})`,t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.fill();let c=r.waxing!==r.south?1:-1,h=r.fraction,u=i*Math.abs(2*h-1),d=h>.5?-c:c;t.fillStyle=`rgba(238,242,255,${o.toFixed(3)})`,t.beginPath(),t.arc(e,n,i,-Math.PI/2,Math.PI/2,c<0),t.ellipse(e,n,Math.max(.01,u),i,0,Math.PI/2,-Math.PI/2,d>0),t.closePath(),t.fill(),t.restore()}};var lo=1024;function fb(s){if(!s)return null;let t=null,e=n=>{for(let i of n.children){if(i instanceof HTMLVideoElement&&i.videoWidth>0&&i.readyState>=2)return i;i instanceof HTMLImageElement&&i.naturalWidth>0&&(t??(t=i));let r=i.shadowRoot&&e(i.shadowRoot)||e(i);if(r)return r}return null};return e(s)??t}function tm(s){let t=new A(...s.dir),e=new A().crossVectors(t,new A(0,1,0)).normalize(),n=new A().crossVectors(e,t).normalize(),i=Math.min(s.range,4.5),r=Math.tan(s.hfov*Math.PI/360)*i,o=r*9/16,a=(u,d)=>t.clone().multiplyScalar(i).addScaledVector(e,r*u).addScaledVector(n,o*d),l=[a(-1,1),a(1,1),a(1,-1),a(-1,-1)],c=[];l.forEach((u,d)=>c.push(0,0,0,...u.toArray(),...u.toArray(),...l[(d+1)%4].toArray()));let h=new ge;return h.setAttribute("position",new re(new Float32Array(c),3)),h}var Dl=class{constructor(t,e,n,i){this.scene=t;this.pose=e;this.picture=i;this.group=new _e;this.live=!1;this.canvas=document.createElement("canvas");this.ctx=this.canvas.getContext("2d");this.source=null;this.t0=performance.now();this.canvas.width=this.canvas.height=lo,this.texture=new Xi(this.canvas),this.texture.colorSpace=ue,this.texture.generateMipmaps=!1;let r=new A(e.x,e.y,e.z),o=new A(...e.dir),a=new $i(16777215,0,e.range*2.2,gu(e.hfov),0,0);a.position.copy(r),a.target.position.copy(r).add(o),a.map=this.texture,a.castShadow=n,a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=.2,a.shadow.bias=-.002,a.shadow.normalBias=.02,this.light=a,this.lines=new dn(tm(e),new un({color:5232895,transparent:!0,opacity:0,blending:Os,depthWrite:!1})),this.lines.position.copy(r),this.ring=new Lt(new bi(.1,.115,48),new ve({color:5232895,transparent:!0,opacity:0,blending:Os,depthWrite:!1,depthTest:!1})),this.ring.position.copy(r),this.group.add(a,a.target,this.lines,this.ring),t.add(this.group)}setPose(t){this.pose=t;let e=new A(t.x,t.y,t.z);this.light.position.copy(e),this.light.target.position.copy(e).add(new A(...t.dir)),this.light.target.updateMatrixWorld(),this.light.angle=gu(t.hfov),this.light.distance=t.range*2.2,this.lines.geometry.dispose(),this.lines.geometry=tm(t)}update(t,e,n,i){(!this.source?.isConnected||this.source instanceof HTMLVideoElement&&this.source.readyState<2)&&(this.source=fb(this.picture()));let r=this.source;if(r)try{let c=Math.round(lo*mu),h=Math.round(lo*Np);this.ctx.drawImage(r,(lo-c)/2,(lo-h)/2,c,h),this.texture.needsUpdate=!0,this.live=!0}catch{this.source=null}let o=t-this.t0,a=Math.min(1,o/700);this.light.intensity+=((this.live?4.2:0)-this.light.intensity)*(i?1:.18),this.lines.material.opacity=n?0:a*(i?.6:.5+.2*Math.sin(t/450));let l=i?.3:o%1800/1800;this.ring.lookAt(e),this.ring.scale.setScalar(1+l*2.6),this.ring.material.opacity=n?0:.8*(1-l)}paint(t,e,n){this.source&&t.drawImage(this.source,0,0,e,n)}dispose(){this.scene.remove(this.group),this.texture.dispose(),this.light.shadow.map?.dispose(),this.light.dispose(),this.lines.geometry.dispose(),this.lines.material.dispose(),this.ring.geometry.dispose(),this.ring.material.dispose()}};var pb={mode:"View",title:"Title",floor:"Storey to open on",height:"Height",show_summary:`"What's on" list`,show_unlinked:"Show devices that aren't linked",show_coverage:"Show what cameras see",quality:"Quality",time:"Time of day",weather:"Weather",look:"Look",fill:"Fill the screen",panel:"Rooms, devices and cameras panel",camera_tap:"Tapping a camera",sky:"Live sky behind the house",people:"Who's home",panel_view:"Panel shows"},mb={title:"Leave empty for the project's name",height:"Pixels (in a sections dashboard, the card's rows set it)",time:"Now (the real sun), Studio (fixed daylight), or a time like 18:30",fill:"For a panel view with only this card; height is ignored",look:"Black: a dark house on black, lit by the lamps that are on",quality:"Each device can still change it from the card's sliders button",sky:"The sun and moon where they are, stars, clouds, rain and fog",people:"Initials in circles for each person at home"},Nl=null;async function gb(){if(!customElements.get("ha-form")){try{await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]})?.constructor?.getConfigElement?.()}catch{}await Promise.race([customElements.whenDefined("ha-form"),new Promise(s=>setTimeout(s,4e3))])}}var _u=class extends HTMLElement{constructor(){super(...arguments);this.floors=[];this.ready=!1}set hass(e){this._hass=e,this.form&&(this.form.hass=e),!Nl&&e&&(Nl=e.callApi("GET","nuvie/manifest").then(n=>(n.floors??[]).map(i=>({value:i.floor_id,label:i.name}))).catch(()=>(Nl=null,[]))),Nl?.then(n=>{n.length&&n.length!==this.floors.length&&(this.floors=n,this.render())})}setConfig(e){this._config={...e},this.render()}connectedCallback(){this.ready||(this.ready=!0,gb().then(()=>this.render()))}schema(){let e=no(this._config??{type:""})==="plan",n=[{value:"",label:"The lowest storey"},...this.floors],i=[{name:"mode",selector:{select:{mode:"box",options:[{value:"3d",label:"3D house"},{value:"plan",label:"2D floor plan"}]}}},{name:"title",selector:{text:{}}},{type:"grid",name:"",schema:[this.floors.length?{name:"floor",selector:{select:{mode:"dropdown",options:n}}}:{name:"floor",selector:{text:{}}},{name:"height",selector:{number:{min:240,max:1600,step:10,mode:"box",unit_of_measurement:"px"}}}]},{type:"grid",name:"",schema:[{name:"show_summary",selector:{boolean:{}}},{name:"show_unlinked",selector:{boolean:{}}},{name:"show_coverage",selector:{boolean:{}}},{name:"fill",selector:{boolean:{}}},{name:"panel",selector:{boolean:{}}},{name:"sky",selector:{boolean:{}}},{name:"people",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"look",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"By time of day"},{value:"black",label:"Black"}]}}},{name:"camera_tap",selector:{select:{mode:"dropdown",options:[{value:"popup",label:"Play it in the card"},{value:"details",label:"Open its details"}]}}},{name:"panel_view",selector:{select:{mode:"dropdown",options:[{value:"grid",label:"A grid of tiles"},{value:"list",label:"A list"}]}}}]}];return e||i.push({name:"quality",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"Auto (by device)"},{value:"saver",label:"Battery saver"},{value:"balanced",label:"Balanced"},{value:"high",label:"High"},{value:"ultra",label:"Ultra"}]}}},{type:"grid",name:"",schema:[{name:"time",selector:{select:{mode:"dropdown",custom_value:!0,options:[{value:"live",label:"Now (the real sun)"},{value:"studio",label:"Studio (fixed daylight)"}]}}},{name:"weather",selector:{select:{mode:"dropdown",options:[{value:"live",label:"Live (weather entity)"},{value:"clear",label:"Clear"},{value:"partly",label:"Partly cloudy"},{value:"overcast",label:"Overcast"},{value:"rain",label:"Rain"},{value:"fog",label:"Fog"}]}}}]}),i}data(){let e=this._config??{type:""};return{show_summary:!0,show_unlinked:!1,show_coverage:!1,fill:!1,panel:!1,look:"auto",camera_tap:"popup",sky:!0,people:!!(e.fill||e.panel),panel_view:"grid",height:480,quality:"auto",time:"live",weather:"live",floor:"",...e,mode:no(e)}}render(){if(!this._config||!customElements.get("ha-form")){!this.form&&this._config&&!this.textContent&&(this.textContent="Loading the editor\u2026");return}if(!this.form){this.textContent="";let e=document.createElement("ha-form");e.computeLabel=n=>pb[n.name]??n.name,e.computeHelper=n=>mb[n.name],e.addEventListener("value-changed",n=>this.changed(n.detail.value)),this.appendChild(e),this.form=e}this.form.hass=this._hass,this.form.schema=this.schema(),this.form.data=this.data()}changed(e){if(!this._config)return;let n=this.data(),i={...this._config};for(let[r,o]of Object.entries(e))r!=="type"&&(o==null||o===""?delete i[r]:(r in this._config||o!==n[r])&&(i[r]=o));JSON.stringify(i)!==JSON.stringify(this._config)&&(this._config=i,this.form.data=this.data(),this.form.schema=this.schema(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:i},bubbles:!0,composed:!0})))}};customElements.get("nuvie-home-card-editor")||customElements.define("nuvie-home-card-editor",_u);var xb={light:["light","lights"],switch:["switch","switches"],fan:["fan","fans"],climate:["AC","ACs"],cover:["blind","blinds"],media_player:["speaker","speakers"],camera:["camera","cameras"],lock:["lock unlocked","locks unlocked"],binary_sensor:["sensor","sensors"],water_heater:["water heater","water heaters"],alarm_control_panel:["alarm","alarms"]},vb={light:["light","switch"],switch:["switch","light","fan"],fan:["fan","switch"],climate:["climate","switch"],camera:["camera"],cover:["cover"],lock:["lock"],binary_sensor:["binary_sensor","event"],media_player:["media_player"],water_heater:["water_heater","switch"],alarm_control_panel:["alarm_control_panel"],sensor:["sensor"]};function _b(s,t,e,n=60){let i=t.toLowerCase().split(/\s+/).filter(Boolean),r=[];for(let o of Object.values(s)){let a=String(o.attributes.friendly_name??""),l=`${o.entity_id} ${a}`.toLowerCase();if(!i.every(h=>l.includes(h)))continue;let c=e.indexOf(Ze(o.entity_id));!i.length&&c<0||r.push([c<0?99:c,a.toLowerCase()||o.entity_id,o])}return r.sort((o,a)=>o[0]-a[0]||o[1].localeCompare(a[1])),r.slice(0,n).map(o=>o[2])}var yb={light:"mdi:lightbulb",switch:"mdi:toggle-switch-outline",fan:"mdi:fan",climate:"mdi:air-conditioner",cover:"mdi:blinds",media_player:"mdi:speaker",camera:"mdi:cctv",lock:"mdi:lock",binary_sensor:"mdi:radar",sensor:"mdi:gauge",person:"mdi:account",device_tracker:"mdi:map-marker",input_select:"mdi:format-list-bulleted",input_boolean:"mdi:toggle-switch-outline",script:"mdi:script-text-play-outline",automation:"mdi:robot",weather:"mdi:weather-partly-cloudy"},Ul=new A(12,25,8).normalize(),em=new vt(Tl),kl=Math.PI/8,Ol=Math.PI/14,bb={zoomIn:'<path d="M11 5h2v14h-2zM5 11h14v2H5z"/>',zoomOut:'<path d="M5 11h14v2H5z"/>',rotateLeft:'<path d="M12 5a7 7 0 1 1-6.7 9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 4v6h6"/>',rotateRight:'<path d="M12 5a7 7 0 1 0 6.7 9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M21 4v6h-6"/>',tiltUp:'<path d="M12 6l6 7h-4v5h-4v-5H6z"/>',tiltDown:'<path d="M12 18l-6-7h4V6h4v5h4z"/>',top:'<rect x="5" y="5" width="14" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.5"/>',reset:'<path d="M4 11l8-7 8 7v9h-5v-6h-6v6H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',view2d:'<text x="12" y="16.5" text-anchor="middle" font-size="12" font-weight="700" font-family="inherit">2D</text>',view3d:'<text x="12" y="16.5" text-anchor="middle" font-size="12" font-weight="700" font-family="inherit">3D</text>',expand:'<path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',close:'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2"/>',coverage:'<path d="M3 8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1.5l4-2.5v10l-4-2.5V16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',alert:'<path d="M12 3l10 18H2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v5M12 17.5v.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',bell:'<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 21h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',move:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',tune:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="15" cy="7" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="17" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/>'},Ri=s=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">${bb[s]}</svg>`,yu="nuvie-home-card:ptz-aim:",bu="nuvie-home-card:ptz-home:",Fl=class extends HTMLElement{constructor(){super();this.started=!1;this.disposed=!1;this.scene=new _i;this.camera=new Me(40,1,.05,1e3);this.storeys=new Map;this.roofs=[];this.overhead=new Map;this.meshes=new Map;this.glowing=new Set;this.summaryOpen=!0;this.pins=[];this.lamps=[];this.floorIndex=0;this.frame=0;this.flat=!1;this.originals=new Map;this.editing=!1;this.landKey="";this.lens=new Ct;this.readouts=[];this.shortcuts=[];this.lampLook=new Map;this.lampKey="";this.tabs=[];this.roomId=null;this.anims=new Map;this.tickTimer=0;this.idleTimer=0;this.snapAt=0;this.calm=!1;this.mix=35;this.v=new A;this.moved=!1;this.mode="3d";this.images=new Map;this.notice=null;this.run=0;this.secKey="";this.secTimer=0;this.tints=new Map;this.showCoverage=!1;this.cones=[];this.aims=new Map;this.settings={quality:"auto",time:"live",weather:"live"};this.settingsOpen=!1;this.sunDir=Ul.clone();this.day=null;this.lightKey="";this.tierName="balanced";this.autoNote="";this.baseRatio=1;this.dyn=1;this.ema=16;this.lastDraw=0;this.slow=0;this.interacting=!1;this.settleTimer=0;this.liveTimer=0;this.root=this.attachShadow({mode:"open"})}static getStubConfig(){return{}}static getConfigElement(){return document.createElement("nuvie-home-card-editor")}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.mode!==void 0&&e.mode!=="3d"&&e.mode!=="plan")throw new Error('mode must be "3d" or "plan"');if(e.look!==void 0&&e.look!=="auto"&&e.look!=="black")throw new Error('look must be "auto" or "black"');if(e.camera_tap!==void 0&&e.camera_tap!=="popup"&&e.camera_tap!=="details")throw new Error('camera_tap must be "popup" or "details"');if(e.panel_view!==void 0&&e.panel_view!=="grid"&&e.panel_view!=="list")throw new Error('panel_view must be "grid" or "list"');if(e.ptz!==void 0&&e.ptz!==!1&&!(Array.isArray(e.ptz)&&e.ptz.every(r=>typeof r=="string"&&r.startsWith("camera."))))throw new Error("ptz must be false or a list of cameras, like [camera.porch]");this.readouts=Sp(e.readouts),this.shortcuts=Ap(e.shortcuts),this.tabs=Op(e.tabs);let n=this._config;this._config={height:480,show_unlinked:!1,show_summary:!0,...e};let i=r=>JSON.stringify({...r,title:null});if(this.started&&n&&i(n)===i(this._config)){this.setTitle();return}this.showCoverage=!!this._config.show_coverage,this.started||(this.summaryOpen=!this._config.fill),this.started&&(this.dispose(),this._hass&&this.isConnected&&this.start())}set hass(e){this._hass=e,!this.started&&this.isConnected&&this._config?this.start():(this.refreshStates(),this.updateLighting(),this.renderReadouts(),this.video?.card&&(this.video.card.hass=e),this.picker&&!this.picker.busy&&this.renderPicker(!1),this.switchPop&&this.renderPopover())}getCardSize(){return Math.ceil((this._config?.height??480)/50)+1}getGridOptions(){let e=Math.max(240,Number(this._config?.height)||480);return{columns:12,rows:Math.max(5,Math.ceil((e+58)/64)),min_columns:6,min_rows:4}}connectedCallback(){!this.started&&this._hass&&this._config&&this.start()}disconnectedCallback(){setTimeout(()=>{this.isConnected||this.dispose()},0)}async start(){this.started=!0,this.disposed=!1;let e=++this.run,n=()=>this.disposed||e!==this.run;this.renderShell(),this.calm=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,this.message("Loading the house\u2026");let i=this._hass;try{if(this.manifest=this._config.manifest_url?await(await this.fetchOk(this._config.manifest_url)).json():await i.callApi("GET","nuvie/manifest"),!this.manifest?.schema?.startsWith("nuvie.home-assistant/1"))throw new Error("This isn't a Nuvie plan (nuvie_home.json has another schema).")}catch(r){n()||this.notSetUp(r);return}if(!n())try{this.setTitle(),this.loadSettings();let r=this.manifest,o=this._config.floor?.toLowerCase(),a=o?r.floors.findIndex(h=>h.floor_id===o||h.name.toLowerCase()===o):-1;this.floorIndex=a>=0?a:0;let l=this.modePick??no(this._config),c=null;if(l==="3d"&&(r.model||this._config.model_url)&&(c=await this.fetchOk(this._config.model_url??"/api/nuvie/model").then(h=>h.arrayBuffer()).catch(h=>(console.warn("nuvie-home-card: no model",h),null))),l==="3d"&&!c&&r.floors.length&&await this.planImage(r.floors[this.floorIndex].floor_id)&&(l="plan",this.notice=r.model?"3D model still building - showing the 2D plan":"No 3D model in this plan yet - showing the 2D plan"),n()||(this.mode=l,l==="plan"?this.startPlan():await this.start3d(c),n()))return;this.renderNotes(),this.renderReadouts(),this.renderShortcuts(),this.startPanel(),this.renderClock(),this.watchHero(),this.secTimer=window.setInterval(()=>{this.refreshStates(),this.renderClock()},5e3),this.message(null)}catch(r){n()||this.message(r instanceof Error?r.message:String(r),"error","Couldn't show the Nuvie plan")}}async start3d(e){this.initScene(),(e?await this.loadModel(e).catch(i=>(console.warn("nuvie-home-card: couldn't read the model",i),!1)):!1)||(this.flat=!0,this.buildOutlines()),this.buildTints(),this.buildCoverage(),this.buildPins(),this.buildGround(),this.renderFloors(),this.renderTools(),this.applyTier(),this.applyFloor(!1),this.updateLighting(!0),this.refreshStates(),this._config.panel||this.intro(),this.armIdle(),this.liveTimer=window.setInterval(()=>this.updateLighting(),6e4)}startPlan(){let e=this.$(".stage");e.classList.add("is-plan"),e.setAttribute("aria-label","Floor plan of the house");let n=this.$(".plan");n.hidden=!1,this.plan=new Al(n,this.manifest,r=>this.planImage(r),{onView:()=>{this.placePins(),this.placePopover()},onTap:()=>this.closePopover(),onGesture:()=>{this.closePopover(),this.showTip(null),this.$(".hint")?.classList.add("gone")}},!!this._config.show_unlinked);let i=this.$(".hint");i&&(i.textContent="Drag to move \xB7 scroll or pinch to zoom \xB7 tap a device to switch it, long-press for details"),this.buildPins(),this.renderFloors(),this.renderTools(),this.applyFloor(!1),this.refreshStates()}planImage(e){let n=this.images.get(e);if(!n){let i=mp(e);n=i?this.fetchOk(i).then(r=>r.text()).then(r=>/<svg[\s>]/i.test(r)?{url:URL.createObjectURL(new Blob([r],{type:"image/svg+xml"})),box:gp(r)}:null).catch(()=>null):Promise.resolve(null),this.images.set(e,n)}return n}notSetUp(e){let n=e??{},i=(typeof n.body=="object"?n.body?.message:n.body)??n.message??n.error??(typeof e=="string"?e:"");n.status_code===404||n.status_code===void 0?this.message("Add the Nuvie Planner integration (Settings \u2192 Devices & services \u2192 Add integration \u2192 Nuvie Planner) and connect it to your Nuvie account, then reload this page.","warning","Not set up yet",i?String(i):void 0):this.message(String(i||`Error ${n.status_code}`),"error","Couldn't load the Nuvie plan")}renderNotes(){let e=this.$(".notes"),n=this.manifest;if(!e||!n)return;e.textContent="";let i=(r,o,a,l)=>{let c=document.createElement("div");c.className=`nv-alert ${o}`,c.setAttribute("role","status");let h=document.createElement("div");if(h.className="nv-text",h.textContent=r,c.appendChild(h),a){let u=document.createElement("button");u.textContent=a[0],u.addEventListener("click",a[1]),c.appendChild(u)}if(l){let u=document.createElement("button");u.className="nv-x",u.innerHTML=Ri("close"),u.setAttribute("aria-label","Dismiss"),u.addEventListener("click",l),c.appendChild(u)}e.appendChild(c)};this.notice&&i(this.notice,"info",void 0,()=>{this.notice=null,this.renderNotes()}),!this.editing&&!this._config.show_unlinked&&fp(n.devices)&&(n.can_edit_links?i("No devices linked yet - tap the pencil to link them to Home Assistant","info",["Link devices",()=>this.setEditing(!0)]):i("No devices linked yet - an admin can link them with the pencil on this card, or in Nuvie","info"))}async fetchOk(e){let n=await this._hass.fetchWithAuth(e);if(!n.ok)throw new Error(`${e}: ${n.status}`);return n}renderShell(){let e=this._config;this.root.innerHTML=`
      <style>${Mb}</style>
      <ha-card class="${[e.look==="black"?"black":"",e.fill?"fill":"",e.panel?"has-panel":""].filter(Boolean).join(" ")}">
        <div class="head"><div class="hero"><span class="greet"></span><span class="clock"></span><button class="wx" hidden></button></div><span class="title"></span><div class="floors" role="tablist"></div></div>
        <div class="stage" tabindex="0" aria-label="3D view of the house" style="${e.fill?"":`height:${Math.max(240,Number(e.height)||480)}px`}">
          <canvas class="sky" aria-hidden="true"${e.sky===!1?" hidden":""}></canvas>
          <canvas class="gl"></canvas>
          <div class="plan" hidden></div>
          <div class="pins"></div>
          <div class="tip" hidden></div>
          <div class="popover" hidden></div>
          ${e.show_summary===!1||e.panel?"":'<div class="summary"></div>'}
          <div class="tools" role="toolbar" aria-label="View"></div>
          <div class="readouts"></div>
          <div class="shortcuts" role="toolbar" aria-label="Shortcuts"></div>
          <div class="video" hidden role="dialog" aria-label="Camera"></div>
          <canvas class="hud-live" width="1280" height="720" hidden></canvas><div class="hud" hidden><i></i><i></i><i></i><i></i><span class="hud-name"></span><button class="hud-out"></button><label class="hud-mix"><span>3D</span><input type="range" min="0" max="100" aria-label="Blend the live picture over the 3D house"><span>Live</span></label></div>
          <div class="notes"></div>
          <div class="hint">Drag to rotate \xB7 right-drag or two fingers to pan \xB7 scroll or pinch to zoom</div>
          <div class="banner" hidden></div>
          <div class="alert" hidden role="alert"></div>
          <div class="picker" hidden></div>
          <div class="settings" hidden role="dialog" aria-label="View settings"></div>
          <div class="msg" hidden></div>
        </div>
      </ha-card>`,this.setTitle()}$(e){return this.root.querySelector(e)}setTitle(){let e=this.$(".title");e&&(e.textContent=this._config.title??this.manifest?.project.name??"",e.parentElement.classList.toggle("bare",!e.textContent))}message(e,n="loading",i,r){let o=this.$(".msg");if(!o||(o.hidden=!e,o.textContent="",!e))return;if(n==="loading"){let c=document.createElement("div");c.className="loader",c.innerHTML='<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M8 30 32 10l24 20v24H8z"/><path d="M26 54V38h12v16"/></svg>',c.appendChild(document.createElement("span")).textContent=e,o.appendChild(c);return}let a=document.createElement("div");a.className=`nv-alert ${n}`,a.setAttribute("role",n==="error"?"alert":"status");let l=document.createElement("div");l.className="nv-text",i&&(l.appendChild(document.createElement("b")).textContent=i),l.appendChild(document.createElement("span")).textContent=e,r&&(l.appendChild(document.createElement("small")).textContent=r),a.appendChild(l),o.appendChild(a)}initScene(){let e=this.$("canvas.gl"),n=new cl({canvas:e,antialias:!0,alpha:!0});n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.outputColorSpace=ue,n.shadowMap.autoUpdate=!1,n.toneMapping=Ma,this.renderer=n;let i=this.$("canvas.sky");i&&this._config.sky!==!1&&(this.sky=new Ll(i));let r=new Xs(n),o=new ml;this.scene.environment=r.fromScene(o,.04).texture,this.scene.environmentIntensity=.55,o.dispose(),r.dispose(),this.hemi=new Fr(16777215,9274745,.55),this.ambient=new Br(16777215,.35);let a=new Zi(16777215,1.6);a.position.copy(Ul).multiplyScalar(30),this.sunLight=a,this.scene.add(this.hemi,this.ambient,a,a.target);let l=new pl(this.camera,e);l.enableDamping=!1,l.enablePan=!0,l.screenSpacePanning=!0,l.zoomToCursor=!0,l.minDistance=.8,l.maxPolarAngle=Math.PI*.495,l.addEventListener("change",()=>this.requestRender()),l.addEventListener("start",()=>{this.flight=void 0,this.interacting=!0,clearTimeout(this.settleTimer),this.closePopover(),this.$(".hint")?.classList.add("gone")}),l.addEventListener("end",()=>{this.assignLamps(),clearTimeout(this.settleTimer),this.settleTimer=window.setTimeout(()=>{this.interacting=!1,this.requestRender()},180)}),this.controls=l;let c=this.$(".stage");c.addEventListener("keydown",h=>this.onKey(h));for(let h of["pointerdown","pointermove","wheel","keydown"])c.addEventListener(h,()=>this.armIdle(),{passive:!0,capture:!0});e.addEventListener("pointerdown",()=>this.moved=!1),e.addEventListener("pointermove",()=>this.moved=!0),e.addEventListener("click",()=>{this.moved||this.closePopover()}),this.resize=new ResizeObserver(()=>this.fit()),this.resize.observe(c),this.fit()}async loadModel(e){let n=await new ul().parseAsync(e,"");if(this.disposed)return!1;let i=n.scene;i.traverse(o=>{let a=o.userData??{};if(typeof a.exportStorey=="number"){let l=this.storeys.get(a.exportStorey)??[];l.push(o),this.storeys.set(a.exportStorey,l)}(a.exportType==="roof"||/^(auto ?)?roofs?$/i.test(o.name))&&this.roofs.push(o)}),i.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0)}),this.model=i,this.scene.add(i),i.updateMatrixWorld(!0);let r=new Re;for(let[o,a]of this.storeys){let l=this.manifest.floors[o]?.elevation_m??0,c=[];for(let h of a)for(let u of h.children){let d=u.userData?.exportType;d!=="slab"&&d!=="ceiling"&&d!=="roof"||u.traverse(f=>{f.isMesh&&(r.setFromObject(f),!r.isEmpty()&&r.min.y>l+1.2&&c.push(f))})}this.overhead.set(o,c)}return i.traverse(o=>{let a=o.userData?.exportId;if(typeof a!="string"||this.meshes.has(a))return;let l=[];o.traverse(c=>{c.isMesh&&l.push(c)}),this.meshes.set(a,l)}),!0}buildOutlines(){let e=this.manifest,n=new _e,i=new fn({color:14275786,side:qe,transparent:!0,opacity:.85}),r=new un({color:5592405});e.floors.forEach((o,a)=>{let l=new _e;l.userData.exportStorey=a;for(let c of e.areas.filter(h=>h.floor_id===o.floor_id)){if(c.outline_m.length<3)continue;let h=new Jn(c.outline_m.map(([f,g])=>new et(f,-g))),u=new Mi(h);u.rotateX(-Math.PI/2),u.translate(0,o.elevation_m,0);let d=new Lt(u,i);d.receiveShadow=!0,l.add(d),l.add(new dn(new Us(u),r))}n.add(l),this.storeys.set(a,[l])}),this.model=n,this.scene.add(n)}buildGround(){let e=new Re;for(let f of this.storeys.values())for(let g of f)e.expandByObject(g);if(e.isEmpty())return;let n=e.getSize(new A),i=e.getCenter(new A),r=new _e,o=this.camera.far*.9,a=new bi(0,1,72,48),l=a.getAttribute("position");for(let f=0;f<l.count;f++){let g=Math.hypot(l.getX(f),l.getY(f)),x=g>0?o*g**2.4/g:0;l.setXY(f,l.getX(f)*x,l.getY(f)*x)}a.rotateX(-Math.PI/2),a.setAttribute("color",new re(new Float32Array(l.count*3),3));let c=new Lt(a,new ve({vertexColors:!0,toneMapped:!1,fog:!1}));c.position.y=-.03,c.renderOrder=-2,this.land=c,this.paintLand();let h=new Lt(new Ir(Math.max(n.x,n.z,8)*2.5,48),new Nr({opacity:.32,depthWrite:!1}));h.geometry.rotateX(-Math.PI/2),h.receiveShadow=!0;let u=document.createElement("canvas");u.width=u.height=128;let d=u.getContext("2d");if(d){let f=d.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,"#fff"),f.addColorStop(.55,"#999"),f.addColorStop(1,"#000"),d.fillStyle=f,d.fillRect(0,0,128,128);let g=new Lt(new Yi(n.x*1.3+1.5,n.z*1.3+1.5),new ve({color:0,alphaMap:new Xi(u),transparent:!0,opacity:this._config.look==="black"?.6:.32,depthWrite:!1}));g.geometry.rotateX(-Math.PI/2),g.position.y=-.005,g.renderOrder=-1,r.add(g)}r.add(c,h),r.position.set(i.x,e.min.y-.015,i.z),h.renderOrder=-1,this.scene.add(r),this.ground=r}paintLand(){let e=this.land;if(!e)return;let n=this.sky?.tones??(this._config.look==="black"?{earth:"#0b0d10",horizon:"#05070a"}:{earth:"#6f7764",horizon:"#c9ced3"}),i=`${n.earth}|${n.horizon}`;if(i===this.landKey)return;this.landKey=i;let r=e.geometry.getAttribute("position"),o=e.geometry.getAttribute("color"),a=new vt(n.earth),l=new vt(n.horizon),c=new vt,h=Math.log(30),u=Math.log(this.camera.far*.9);for(let d=0;d<r.count;d++){let f=Math.hypot(r.getX(d),r.getZ(d)),g=Math.min(1,Math.max(0,(Math.log(Math.max(f,1))-h)/(u-h)))**1.3;c.copy(a).lerp(l,g),o.setXYZ(d,c.r,c.g,c.b)}o.needsUpdate=!0,this.requestRender()}buildPins(){let e=this.manifest,n=this.$(".pins");n.textContent="";let i=!!customElements.get("ha-icon"),r=this.editing||!!this._config.show_unlinked;this.pins=[];for(let o of e.devices){if(!r&&!sn(o).length)continue;let a=document.createElement("button");if(a.className="pin",a.style.setProperty("--accent",nu[o.domain]??"var(--primary-color, #03a9f4)"),a.setAttribute("aria-label",o.name),i){let h=document.createElement("ha-icon");h.setAttribute("icon",o.icon),a.appendChild(h)}else a.appendChild(document.createElement("span")).className="dot";let l={device:o,el:a,status:"unlinked",stateText:"",storey:Math.max(0,e.floors.findIndex(h=>h.floor_id===o.floor_id))};a.addEventListener("click",h=>{h.stopPropagation(),this.activate(l,!1)}),a.addEventListener("contextmenu",h=>{h.preventDefault(),this.activate(l,!0)});let c=0;a.addEventListener("pointerdown",h=>{h.pointerType==="touch"&&(c=window.setTimeout(()=>{c=-1,this.activate(l,!0)},550))}),a.addEventListener("pointerup",h=>{c===-1&&h.preventDefault(),clearTimeout(c)}),a.addEventListener("pointerenter",()=>this.showTip(l)),a.addEventListener("pointerleave",()=>this.showTip(null)),a.addEventListener("focus",()=>this.showTip(l)),a.addEventListener("blur",()=>this.showTip(null)),n.appendChild(a),this.pins.push(l)}this.refreshStates(!0)}renderFloors(){let e=this.manifest,n=this.$(".floors");if(n.textContent="",e.floors.length<2)return;let i=(r,o)=>{let a=document.createElement("button");a.textContent=r,a.setAttribute("role","tab"),a.dataset.index=String(o),a.addEventListener("click",()=>{this.floorIndex=o,this.selectRoom(null,!1),this.applyFloor(!0),this.renderPanel()}),n.appendChild(a)};e.floors.forEach((r,o)=>i(r.name,o)),this.plan||i("All",-1)}renderTools(){let e=this.$(".tools");e.textContent="";let n=(r,o,a,l="")=>{let c=document.createElement("button");return c.innerHTML=Ri(r),c.title=o,c.setAttribute("aria-label",o),c.className=l,c.addEventListener("click",h=>{h.stopPropagation(),a()}),e.appendChild(c),c},i=this.plan;i&&this.manifest?.model?n("view3d","Show the house in 3D",()=>this.switchMode("3d")):!i&&this.manifest?.floors.length&&n("view2d","Show the 2D floor plan",()=>this.switchMode("plan")),i?(n("zoomIn","Zoom in",()=>i.zoomBy(1.5)),n("zoomOut","Zoom out",()=>i.zoomBy(1/1.5)),n("reset","Show the whole storey",()=>i.reset())):(this._config.fill||(n("zoomIn","Zoom in",()=>this.zoom(.7)),n("zoomOut","Zoom out",()=>this.zoom(1/.7))),this._config.fill||(n("rotateLeft","Rotate left",()=>this.orbit(-kl,0)),n("rotateRight","Rotate right",()=>this.orbit(kl,0)),n("tiltUp","Tilt towards top-down",()=>this.orbit(0,-Ol)),n("tiltDown","Tilt towards side-on",()=>this.orbit(0,Ol))),n("top","Top view",()=>this.orbit(0,-Math.PI)),n("reset","Reset view",()=>{this.selectRoom(null,!1),this.applyFloor(!0)})),(i?i.hasCameras:this.cones.length)&&n("coverage","Show what the cameras see",()=>{this.showCoverage=!this.showCoverage,this.applyVisibility(),this.renderTools(),this.requestRender()}).setAttribute("aria-pressed",String(this.showCoverage)),this._config.show_settings!==!1&&!i&&n("tune","View settings: quality, time of day, weather",()=>{this.settingsOpen=!this.settingsOpen,this.renderSettings(),this.renderTools()}).setAttribute("aria-pressed",String(this.settingsOpen)),this.manifest?.can_edit_links&&n("edit","Link devices to Home Assistant entities",()=>this.setEditing(!this.editing),"edit").setAttribute("aria-pressed",String(this.editing))}switchMode(e){this.modePick=e,this.dispose(),this._hass&&this.isConnected&&this.start()}renderReadouts(){let e=this.$(".readouts"),n=this._hass;if(!e||!n)return;let i=this.readouts.filter(a=>!a.entity.startsWith("person.")),r=e.querySelector(":scope > .people"),o=[...e.querySelectorAll(":scope > button")];for(;o.length<i.length;)o.push(e.insertBefore(document.createElement("button"),r));for(;o.length>i.length;)o.pop().remove();this.renderPeople(e,r),i.forEach((a,l)=>{let c=o[l],h=n.states[a.entity],u=!h||h.state==="unavailable"||h.state==="unknown",d=u?"\u2014":n.formatEntityState?n.formatEntityState(h):`${h.state}${h.attributes.unit_of_measurement?` ${h.attributes.unit_of_measurement}`:""}`,f=a.name??String(h?.attributes.friendly_name??a.entity),g=`${d}|${f}|${u}`;if(c.dataset.key===g)return;c.dataset.key=g,c.textContent="",c.classList.toggle("dead",u),a.icon&&c.appendChild(document.createElement("ha-icon")).setAttribute("icon",a.icon);let x=c.appendChild(document.createElement("span"));x.className="rd-t",x.appendChild(document.createElement("span")).textContent=d,x.appendChild(document.createElement("small")).textContent=f,c.title=`${f}: ${h?u?"unavailable":d:`${a.entity} isn't in Home Assistant (renamed or removed?)`}`,c.setAttribute("aria-label",c.title),c.onclick=()=>this.moreInfo(a.entity)})}renderPeople(e,n){let r=!(this._config.people??!!(this._config.fill||this._config.panel))||!this._hass?null:Ep(this._hass.states);if(!r){n?.remove();return}n||(n=e.appendChild(document.createElement("div")),n.className="people",n.setAttribute("role","group"),n.setAttribute("aria-label","Who's home"));let o=r.map(a=>`${a.entity}:${a.name}`).join("|")||"-";if(n.dataset.key!==o){if(n.dataset.key=o,n.textContent="",!r.length){let a=n.appendChild(document.createElement("span"));a.className="pp-none",a.textContent="No one home";return}for(let a of r){let l=n.appendChild(document.createElement("button"));l.className="pp",l.textContent=a.initials,l.style.setProperty("--pp-hue",String(a.hue)),l.title=`${a.name} is home`,l.setAttribute("aria-label",l.title),l.onclick=()=>this.moreInfo(a.entity)}}}renderShortcuts(){let e=this.$(".shortcuts");if(e){e.textContent="";for(let n of this.shortcuts){let i=document.createElement("button"),r=n.entity?this._hass?.states[n.entity]:void 0,o=n.name??String(r?.attributes.friendly_name??n.entity??n.path);i.title=o,i.setAttribute("aria-label",o),i.appendChild(document.createElement("ha-icon")).setAttribute("icon",n.icon??String(r?.attributes.icon??(n.path?"mdi:arrow-right":"mdi:gesture-tap"))),i.addEventListener("click",a=>{a.stopPropagation(),n.path?(history.pushState(null,"",n.path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1},bubbles:!0,composed:!0}))):n.entity&&this.press(n.entity,o)}),e.appendChild(i)}}}async openVideo(e,n){let i=this.$(".video"),r=window.loadCardHelpers;if(!i||!r){this.moreInfo(e);return}this.closePopover(),this.showTip(null);let o=this.manifest?.devices.find(d=>sn(d).includes(e)),a=o&&!this.plan?lu(o):null,l={entityId:e,name:n};this.video=l,i.hidden=!1;let c=this._hass,h=Hp(e,this._config.ptz,c?.entities?.[e]?.platform,c?.services);if(this.ptz?.dispose(),this.ptz=void 0,i.innerHTML=`<div class="vd-head"><span class="vd-live"></span><b></b>${h?`<button class="vd-ptz" aria-pressed="false" title="Pan, tilt and zoom">${Ri("move")}<span>Move</span></button>`:""}${a?'<button class="vd-pov" title="See what the camera sees, on the house">POV</button>':""}<button class="vd-more" aria-label="Open the camera's details" title="Open the camera's details">${Ri("expand")}</button><button class="vd-close" aria-label="Close the camera" title="Close">${Ri("close")}</button></div><div class="vd-body"><span class="vd-wait">Connecting\u2026</span></div>`,i.querySelector("b").textContent=n,i.setAttribute("aria-label",`Camera: ${n}`),i.querySelector(".vd-close").addEventListener("click",()=>this.closeVideo()),i.querySelector(".vd-pov")?.addEventListener("click",()=>this.setInside(!this.pov?.inside)),h&&c){let d=o&&a?{move:S=>this.aimMove(o,S),reset:()=>this.setDefault(o),home:()=>void this.goHome(o)}:{},f=new Il(i,h,e,(S,M,v)=>this._hass.callService(S,M,v),d);i.querySelector(".vd-body").appendChild(f.el),this.ptz=f;let g=`nuvie-home-card:ptz:${e}`,x=Vp(e,this._config.ptz,h);try{let S=localStorage.getItem(g);S!==null&&(x=S==="1")}catch{}let m=i.querySelector(".vd-ptz"),p=S=>{f.el.hidden=!S,m.setAttribute("aria-pressed",String(S))};p(x),m.addEventListener("click",()=>{let S=f.el.hidden;p(S);try{localStorage.setItem(g,S?"1":"0")}catch{}S&&i.focus({preventScroll:!0})}),i.tabIndex=-1}this.panel?.tuck(!0),this.applyInset(),o&&a?this.startPov(o,a):this.endPov(!0),this.renderPanel(),i.querySelector(".vd-more").addEventListener("click",()=>{this.closeVideo(),this.moreInfo(e)});let u=this._hass?.states[e];if(!u||u.state==="unavailable"){i.querySelector(".vd-wait").textContent=u?"This camera is unavailable":"This camera isn't in Home Assistant";return}try{let d=await r();if(this.video!==l||this.disposed)return;let f=d.createCardElement({type:"picture-entity",entity:e,camera_view:"live",show_name:!1,show_state:!1,tap_action:{action:"none"},hold_action:{action:"none"}});f.hass=this._hass,l.card=f;let g=i.querySelector(".vd-body");g.replaceChildren(f),this.ptz&&g.appendChild(this.ptz.el)}catch(d){console.warn("nuvie-home-card: camera",d),this.video===l&&(this.closeVideo(),this.moreInfo(e))}}closeVideo(){this.ptz?.dispose(),this.ptz=void 0;let e=!!this.video;this.video=void 0,this.endPov(!this.disposed),e&&!this.disposed&&(this.panel?.tuck(!1),this.renderPanel());let n=this.$(".video");n&&(n.hidden=!0,n.textContent="")}applyFloor(e){let n=this.manifest;if(this.plan){this.floorIndex<0&&(this.floorIndex=0);for(let x of this.root.querySelectorAll(".floors button"))x.setAttribute("aria-selected",String(Number(x.dataset.index)===this.floorIndex));this.closePopover(),this.plan.showFloor(this.floorIndex,e),this.applyVisibility(),this.refreshStates();return}let i=this.floorIndex<0?n.floors.length-1:this.floorIndex,r=[];for(let[x,m]of this.storeys)for(let p of m){let S=x<=i;S&&!p.visible&&r.push(p),p.visible=S}e&&!this.calm&&r.length&&this.dropIn(r);for(let[x,m]of this.overhead)for(let p of m)p.visible=this.floorIndex<0||x!==i;for(let x of this.roofs)x.visible=!1;this.applyVisibility();for(let x of this.root.querySelectorAll(".floors button"))x.setAttribute("aria-selected",String(Number(x.dataset.index)===this.floorIndex));this.closePopover(),this.fitShadows();let o=new Re,a=this.floorIndex<0?[...this.storeys.values()].flat():this.storeys.get(this.floorIndex)??[];for(let x of a)o.expandByObject(x);if(o.isEmpty())for(let x of this.pins)o.expandByPoint(new A(x.device.position_m.x,x.device.position_m.y,x.device.position_m.z));o.isEmpty()&&o.set(new A(-5,0,-5),new A(5,3,5));let l=o.getCenter(new A);this.floorIndex>=0&&(l.y=n.floors[this.floorIndex]?.elevation_m??l.y);let c=Math.max(o.getBoundingSphere(new Fe).radius,3),h=this.camera.fov*Math.PI/360,u=this.freeView(),d=Math.min(Math.tan(h)*u.h,Math.tan(h)*this.camera.aspect*u.w),f=c/d*(this._config.fill?.88:.92);this.controls&&(this.controls.maxDistance=Math.max(f*4,20));let g=l.clone().add(new A(.45,1.25,.85).normalize().multiplyScalar(f));this.flyTo(l,g,e),this.refreshStates()}flyTo(e,n,i,r=this.calm?1:620){if(this.controls){if(!i){this.controls.target.copy(e),this.camera.position.copy(n),this.controls.update(),this.requestRender();return}this.flight={from:this.controls.target.clone(),to:e,camFrom:this.camera.position.clone(),camTo:n,t0:performance.now(),dur:r},this.requestRender()}}goal(){let e=this.flight;return e?{target:e.to.clone(),cam:e.camTo.clone()}:{target:this.controls.target.clone(),cam:this.camera.position.clone()}}orbit(e,n){if(!this.controls)return;let{target:i,cam:r}=this.goal(),o=new kn().setFromVector3(r.clone().sub(i));o.theta+=e,o.phi=Math.min(Math.max(o.phi+n,.02),this.controls.maxPolarAngle),this.flyTo(i,i.clone().add(new A().setFromSpherical(o)),!0)}zoom(e){if(!this.controls)return;let{target:n,cam:i}=this.goal(),r=i.clone().sub(n),o=Math.min(Math.max(r.length()*e,this.controls.minDistance),this.controls.maxDistance);this.flyTo(n,n.clone().add(r.setLength(o)),!0)}pan(e,n){if(!this.controls)return;let{target:i,cam:r}=this.goal(),o=r.distanceTo(i),a=i.clone().sub(r).setY(0);a.lengthSq()<1e-6&&a.set(0,0,-1).applyQuaternion(this.camera.quaternion).setY(0),a.normalize();let c=new A(-a.z,0,a.x).multiplyScalar(e*o*.15).add(a.multiplyScalar(n*o*.15));this.flyTo(i.add(c),r.add(c),!0)}onKey(e){if(e.target.closest(".picker"))return;let n=e.key,i=!0,r=this.plan;if(r&&(n.startsWith("Arrow")||["+","=","-","_","0"].includes(n))){n==="+"||n==="="?r.zoomBy(1.5):n==="-"||n==="_"?r.zoomBy(1/1.5):n==="0"?r.reset():r.pan(n==="ArrowLeft"?-1:n==="ArrowRight"?1:0,n==="ArrowUp"?-1:n==="ArrowDown"?1:0),e.preventDefault();return}e.shiftKey&&n.startsWith("Arrow")?this.pan(n==="ArrowLeft"?-1:n==="ArrowRight"?1:0,n==="ArrowUp"?1:n==="ArrowDown"?-1:0):n==="ArrowLeft"?this.orbit(-kl,0):n==="ArrowRight"?this.orbit(kl,0):n==="ArrowUp"?this.orbit(0,-Ol):n==="ArrowDown"?this.orbit(0,Ol):n==="+"||n==="="?this.zoom(.7):n==="-"||n==="_"?this.zoom(1/.7):n==="Escape"?this.picker?this.closePicker():this.pov?.inside?this.setInside(!1):this.video?this.closeVideo():this.switchPop?this.closePopover():this.editing?this.setEditing(!1):i=!1:i=!1,i&&e.preventDefault()}focusArea(e){let n=this.manifest,i=n.floors.findIndex(f=>f.floor_id===e.floor_id);if(this.plan){i>=0&&i!==this.floorIndex&&(this.floorIndex=i,this.applyFloor(!1)),this.plan.focusArea(e);return}i>=0&&i!==this.floorIndex&&this.floorIndex!==-1&&(this.floorIndex=i,this.applyFloor(!1));let r=n.floors[i]?.elevation_m??0,o=e.outline_m.map(f=>f[0]),a=e.outline_m.map(f=>f[1]),l=Math.max(Math.max(...o)-Math.min(...o),Math.max(...a)-Math.min(...a),3),c=new A(e.centroid_m[0],r,e.centroid_m[1]),h=this.camera.position.clone().sub(this.controls.target).normalize(),u=this.freeView(),d=Math.min(1,u.h,u.w*this.camera.aspect);this.flyTo(c,c.clone().add(h.multiplyScalar(l*2.2/(this._config.fill?Math.max(.42,d):1))),!0,this.calm?1:900)}placeOf(e){let n=this.manifest;return n.areas.find(i=>i.area_id===e.area_id)?.name??n.floors.find(i=>i.floor_id===e.floor_id)?.name??""}storeyOf(e){return Math.max(0,this.manifest.floors.findIndex(n=>n.floor_id===e))}buildTints(){let e=this.manifest,n=new _e;for(let i of e.areas){if(i.outline_m.length<3)continue;let r=e.floors.find(c=>c.floor_id===i.floor_id),o=new Mi(new Jn(i.outline_m.map(([c,h])=>new et(c,-h))));o.rotateX(-Math.PI/2),o.translate(0,(r?.elevation_m??0)+.05,0);let a=new ve({color:11225020,transparent:!0,opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),l=new Lt(o,a);l.visible=!1,l.renderOrder=3,l.userData.on=!1,n.add(l),this.tints.set(i.area_id,{mesh:l,storey:this.storeyOf(i.floor_id)})}this.scene.add(n)}buildCoverage(){let e=this.manifest;this.coneMat={fill:new ve({color:3107839,transparent:!0,opacity:.14,side:qe,depthWrite:!1}),edge:new un({color:3107839,transparent:!0,opacity:.6})};let n=new _e;for(let i of e.devices){if(!i.coverage||!sn(i).length&&!this._config.show_unlinked)continue;let r=this.coneNode(i);r&&(n.add(r),this.cones.push({node:r,storey:this.storeyOf(i.floor_id),deviceId:i.id}))}this.scene.add(n)}coneNode(e){let n=this.manifest,i=e.coverage,{fill:r,edge:o}=this.coneMat,a=e.position_m,l=(n.floors[this.storeyOf(e.floor_id)]?.elevation_m??0)+.04,c;if(i.fov_deg>=360){let h=new Lt(new bi(0,Math.min(i.range_m,7),48),r);h.rotation.x=-Math.PI/2,h.position.set(a.x,l,a.z),c=h}else{let h=Lp(i.fov_deg,i.tilt_deg??40,e.rotation_deg??0,this.aimOf(e.id)),u=ou(h.fov,Math.min(i.range_m,12),h.tilt,a.y-l);if(!u)return null;let d=new Mi(new Jn(u.map(([x,m])=>new et(x,-m))));d.rotateX(-Math.PI/2);let f=new _e;f.position.set(a.x,l,a.z),f.rotation.y=-(h.rotation*Math.PI)/180,f.add(new Lt(d,r),new dn(new Us(d),o));let g=new ge;g.setAttribute("position",new re(new Float32Array([0,0,0,0,a.y-l,0]),3)),f.add(new dn(g,o)),c=f}return c.renderOrder=2,c.visible=!1,c}reaimCone(e){let n=this.cones.findIndex(a=>a.deviceId===e),i=this.manifest?.devices.find(a=>a.id===e);if(n<0||!i)return;let r=this.cones[n],o=this.coneNode(i);o&&(o.visible=r.node.visible,r.node.parent?.add(o)),r.node.removeFromParent(),r.node.traverse(a=>a.geometry?.dispose()),o?this.cones[n]={...r,node:o}:this.cones.splice(n,1)}aimOf(e){let n=this.aims.get(e);if(!n){let i=null;try{i=localStorage.getItem(yu+e)}catch{}n=pu(i),this.aims.set(e,n)}return n}saveAim(e){let n=this.aimOf(e);try{!n.pan&&!n.tilt&&n.zoom===1?localStorage.removeItem(yu+e):localStorage.setItem(yu+e,JSON.stringify(n))}catch{}}aimMove(e,n){let i=performance.now();if(this.stepAiming(i),n){this.aiming={deviceId:e.id,move:n,last:i,coneAt:0},this.flight=void 0,this.requestRender();return}this.aiming=void 0,this.saveAim(e.id),!this.disposed&&(this.applyAim(e.id,!0),this.settleAim())}homeOf(e){let n=null;try{n=localStorage.getItem(bu+e)}catch{}return pu(n)}setDefault(e){let n=this.aimOf(e.id);try{!n.pan&&!n.tilt&&n.zoom===1?localStorage.removeItem(bu+e.id):localStorage.setItem(bu+e.id,JSON.stringify(n))}catch{}}atHome(e){this.aiming?.deviceId===e.id&&(this.aiming=void 0),this.aims.set(e.id,this.homeOf(e.id)),this.saveAim(e.id),this.applyAim(e.id,!0),this.settleAim()}async goHome(e){let n=this.ptz;if(!n)return;n.aligning&&n.setAligning(!1,!0);let i=Dp(this.aimOf(e.id),this.homeOf(e.id));if(!i.length){n.say("It's at its default position.");return}n.say("Going back to the default position\u2026"),await n.run(i)&&this.ptz===n&&(this.atHome(e),n.say("Back at the default position."))}stepAiming(e){let n=this.aiming;if(!n)return;let i=(e-n.last)/1e3;n.last=e;let r=this.pov,o=this.manifest?.devices.find(c=>c.id===n.deviceId),a=r?.deviceId===n.deviceId?r.base:o&&lu(o);if(!a||i<=0)return;this.aims.set(n.deviceId,Pp(this.aimOf(n.deviceId),n.move,i*(this.ptz?.aligning?.3:1),a));let l=e-n.coneAt>250;this.applyAim(n.deviceId,l),l&&(n.coneAt=e)}applyAim(e,n){let i=this.pov;if(i?.deviceId===e){i.pose=fu(i.base,this.aimOf(e)),i.rig.setPose(i.pose),n&&this.renderer&&(this.renderer.shadowMap.needsUpdate=!0);let r=this.$(".hud-name");r&&i.inside&&(r.textContent=this.hudName(i))}n&&this.reaimCone(e),this.requestRender()}aimView(e){let n=new A(e.pose.x,e.pose.y,e.pose.z);return e.inside?{target:n.clone().add(new A(...e.pose.dir)),cam:n}:this.behind(e.pose)}followAim(e){let n=this.pov;if(!n||!this.controls||n.deviceId!==this.aiming?.deviceId)return;let i=this.aimView(n),r=this.calm?1:1-Math.exp(-e*(n.inside?16:5));this.controls.target.lerp(i.target,r),this.camera.position.lerp(i.cam,r),this.controls.update(),n.inside&&!this.anims.has("fov")&&(this.camera.fov=ro(n.pose,this.camera.aspect),this.camera.updateProjectionMatrix())}settleAim(){let e=this.pov;if(!e||!this.controls)return;let n=this.aimView(e);this.flyTo(n.target,n.cam,!0,this.calm?1:500),e.inside&&!this.anims.has("fov")&&(this.camera.fov=ro(e.pose,this.camera.aspect),this.camera.updateProjectionMatrix())}applyVisibility(){let e=this.manifest;if(!e)return;if(this.plan){this.plan.setCoverage(this.showCoverage);return}let n=this.floorIndex<0?e.floors.length-1:this.floorIndex,i=r=>this.floorIndex<0?r<=n:r===n;for(let r of this.tints.values())r.mesh.visible=!!r.mesh.userData.on&&i(r.storey);for(let r of this.cones)r.node.visible=this.showCoverage&&i(r.storey)}updateSecurity(){let e=this.manifest,n=Date.now(),i=a=>this.placeOf(a),r=hp(e.devices,this._hass.states,n,i);this.sec=r;for(let a of this.pins)a.el.classList.toggle("alerting",r.alerting.has(a.device.id)),a.el.classList.toggle("ringing",r.ringing.has(a.device.id));let o=JSON.stringify([r.alerts.map(a=>`${a.kind}:${a.device.id}`),[...r.motionAreas],[...r.alertAreas],eu(r,n,i).map(a=>a.text)]);if(o===this.secKey)return!1;this.secKey=o,this.$(".stage")?.classList.toggle("alarm",r.alerts.some(a=>a.level==="alarm"));for(let[a,l]of this.tints){let c=r.alertAreas.has(a);l.mesh.userData.on=c||r.motionAreas.has(a),l.mesh.material.color.set(c?15022389:11225020)}return this.applyVisibility(),this.renderAlert(),!0}renderAlert(){let e=this.$(".alert");if(!e)return;let n=this.sec?.alerts??[];if(e.hidden=!n.length||this.editing,e.hidden)return;let i=n[0];e.className=`alert ${i.level}`,e.innerHTML=`${Ri(i.level==="ring"?"bell":"alert")}<button class="al-text"></button><button class="al-open">${i.level==="ring"?"View":"Details"}</button>`;let r=e.querySelector(".al-text");r.textContent=n.length>1?`${i.text} \xB7 +${n.length-1} more`:i.text;let o=this.manifest.areas.find(a=>a.area_id===i.device.area_id);r.title=o?`Show ${o.name}`:i.text,r.addEventListener("click",()=>{o&&this.focusArea(o)}),e.querySelector(".al-open").addEventListener("click",()=>this.moreInfo(i.entityId))}refreshStates(e=!1){if(!this.manifest||!this._hass)return;let n=this._hass.states,i=e;for(let c of this.pins){let h=c.device,u=up(h,n),d=this.describe(h);(e||u!==c.status||d!==c.stateText)&&(i=!0,c.status=u,c.stateText=d,c.el.dataset.status=u,c.el.title=`${h.name}: ${d}`)}let r=dp(this.manifest.devices,n),o=new Map;for(let c of this.manifest.devices)r.has(c.id)&&o.set(c.id,wp(c,n));let a=c=>{let h=o.get(c),u=this.lampLook.get(c);return h?.color!==u?.color||h?.level!==u?.level},l=[...new Set([...r,...this.glowing])].filter(a);if(l.length){this.lampLook=o,this.glowing=r;for(let c of l)this.glow(c,o.get(c));i=!0}this.updateSecurity()&&(i=!0),this.renderPanel(),i&&(this.assignLamps(),this.renderSummary(),this.plan&&this.plan.setTints(yp(this.manifest.devices,this.glowing,this.sec?.motionAreas??new Set,this.sec?.alertAreas??new Set))),this.requestRender()}describe(e){let n=this._hass,i=o=>{let a=n.states[o];return a?n.formatEntityState?n.formatEntityState(a):`${a.state}${a.attributes.unit_of_measurement?` ${a.attributes.unit_of_measurement}`:""}`:"not in Home Assistant"},r=[];e.entity_id&&r.push(e.controls?.some(o=>o.entity_id)?`Plate: ${i(e.entity_id)}`:i(e.entity_id));for(let o of e.controls??[])o.entity_id&&r.push(`${o.button}: ${i(o.entity_id)}`);if(e.ring_entity_id){let o=n.states[e.ring_entity_id],a=o?Ze(e.ring_entity_id)==="event"?o.state:o.last_changed:null;r.push(`Rang ${o?tu(a,Date.now())||"never":"(not in Home Assistant)"}`)}return r.length?r.join(" \xB7 "):"Not linked to Home Assistant"}glow(e,n){for(let i of this.meshes.get(e)??[])if(n){this.originals.has(i)||(this.originals.set(i,i.material),i.material=Array.isArray(i.material)?i.material.map(r=>r.clone()):i.material.clone());for(let r of Array.isArray(i.material)?i.material:[i.material]){let o=r;o.emissive&&(o.emissive.set(n.color),o.emissiveIntensity=1.6*n.level)}}else if(this.originals.has(i)){let r=i.material;i.material=this.originals.get(i),this.originals.delete(i);for(let o of Array.isArray(r)?r:[r])o.dispose()}}assignLamps(){let e=this.manifest;if(!e||!this.controls)return;let n=this.floorIndex<0?e.floors.length-1:this.floorIndex,i=this.controls.target,r=new Map(e.floors.map((c,h)=>[c.floor_id,h])),o=this._config.look==="black",a=e.devices.filter(c=>this.glowing.has(c.id)&&(r.get(c.floor_id)??0)<=n).map(c=>({p:c.position_m,look:this.lampLook.get(c.id),d:(c.position_m.x-i.x)**2+(c.position_m.z-i.z)**2+((c.position_m.y-i.y)*3)**2})).sort((c,h)=>c.d-h.d);this.lamps.forEach((c,h)=>{let u=a[h]?.p,d=a[h]?.look,f=u?(o?5:2.2*(1+.6*(this.day?.night??0)))*(d?.level??1):0;c.color.set(d?.color??em),c.userData.goal=f,u&&c.position.distanceToSquared(this.v.set(u.x,u.y-.15,u.z))>.01&&(c.intensity=0,c.position.copy(this.v))});let l=this.lamps.map(c=>c.castShadow&&c.userData.goal>0?c.position.toArray().map(h=>h.toFixed(2)).join():"").join("|");l!==this.lampKey&&(this.lampKey=l,this.renderer&&(this.renderer.shadowMap.needsUpdate=!0)),this.requestRender()}renderSummary(){let e=this.$(".summary");if(!e||!this.manifest)return;let n=this.manifest,i=new Map(n.areas.map(u=>[u.area_id,u])),r=new Map,o=0,a=0;for(let u of this.pins){if((u.status==="unavailable"||u.status==="missing")&&a++,u.status!=="on")continue;o++;let d=u.device.area_id??`floor:${u.device.floor_id}`,f=u.device.area_id?i.get(u.device.area_id)??null:null,g=r.get(d)??{area:f,floor:u.device.floor_id,counts:new Map};g.counts.set(u.device.domain,(g.counts.get(u.device.domain)??0)+1),r.set(d,g)}e.textContent="",e.hidden=this.editing;let l=this.sec?eu(this.sec,Date.now(),u=>this.placeOf(u)):[];if(l.length){let u=document.createElement("div");u.className="sec";for(let d of l){let f=document.createElement("button");f.className=`chip ${d.tone}`,f.textContent=d.text,d.entityId?f.addEventListener("click",()=>this.moreInfo(d.entityId)):f.disabled=!0,u.appendChild(f)}e.appendChild(u)}let c=document.createElement("button");if(c.className="sum-head",c.textContent=o?`${o} on`:"Everything's off",c.setAttribute("aria-expanded",String(this.summaryOpen)),c.addEventListener("click",()=>{this.summaryOpen=!this.summaryOpen,this.renderSummary()}),e.appendChild(c),e.classList.toggle("closed",!this.summaryOpen),!this.summaryOpen)return;let h=u=>n.floors.find(d=>d.floor_id===u)?.name??"";for(let u of r.values()){let d=document.createElement("button");d.className="sum-row";let f=document.createElement("b");f.textContent=u.area?.name??h(u.floor);let g=document.createElement("span");g.textContent=[...u.counts].map(([x,m])=>{let[p,S]=xb[x]??[x.replace(/_/g," "),`${x.replace(/_/g," ")}s`];return m===1?p:`${m} ${S}`}).join(", "),d.append(f,g),u.area?d.addEventListener("click",()=>this.focusArea(u.area)):d.disabled=!0,e.appendChild(d)}if(a){let u=document.createElement("div");u.className="sum-warn",u.textContent=`${a} unavailable or not found`,e.appendChild(u)}}activate(e,n){if(this.editing){this.openPicker(e);return}let i=e.device,r=sn(i);if(!(!r.length||!this._hass)){if(n){this.moreInfo(i.entity_id??r[0]);return}if(i.controls?.some(o=>o.entity_id)&&r.length>1){this.switchPop=e,this.renderPopover();return}this.press(Cl(i)??r[0],i.name)}}press(e,n){Ze(e)==="camera"&&this._config.camera_tap!=="details"?this.openVideo(e,n??e):su(e,this._hass.states)==="toggle"?this._hass.callService(Ze(e),"toggle",{entity_id:e}):this.moreInfo(e)}moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}renderPopover(){let e=this.$(".popover"),n=this.switchPop;if(!n||n.el.hidden){e.hidden=!0;return}let i=this._hass.states;this.showTip(null),e.hidden=!1,e.textContent="";let r=document.createElement("div");r.className="pop-title",r.textContent=n.device.name,e.appendChild(r);let o=[];n.device.entity_id&&o.push(["Plate",n.device.entity_id]);for(let a of n.device.controls??[])a.entity_id&&o.push([a.button,a.entity_id]);for(let[a,l]of o){let c=document.createElement("button"),h=i[l],u=h?Bn(Ze(l),h.state):null;c.className="pop-row",c.dataset.status=u===null?"unavailable":u?"on":"off";let d=document.createElement("span");d.textContent=a;let f=document.createElement("b");f.textContent=h?u===null?"unavailable":u?"On":"Off":"missing",c.append(d,f),c.title=l,c.addEventListener("click",g=>{g.stopPropagation(),this.press(l)}),c.addEventListener("contextmenu",g=>{g.preventDefault(),this.moreInfo(l)}),e.appendChild(c)}this.placePopover()}placePopover(){let e=this.$(".popover"),n=this.switchPop;if(!e||!n||e.hidden)return;let i=this.$(".stage").getBoundingClientRect(),r=n.el.getBoundingClientRect(),o=Math.min(Math.max(r.left+r.width/2-i.left,90),i.width-90);e.style.left=`${o}px`,e.style.top=`${r.top-i.top-8}px`}closePopover(){if(!this.switchPop)return;this.switchPop=void 0;let e=this.$(".popover");e&&(e.hidden=!0)}setEditing(e){this.editing=e,e&&this.closeVideo(),this.root.querySelector("ha-card")?.classList.toggle("editing",e),this.closePicker(),this.closePopover(),this.buildPins(),this.renderTools();let n=this.$(".banner");if(n.hidden=!e,n.textContent="",e){let i=document.createElement("span");i.textContent="Tap a device to link it to a Home Assistant entity";let r=document.createElement("button");r.textContent="Done",r.addEventListener("click",()=>this.setEditing(!1)),n.append(i,r)}this.renderSummary(),this.renderAlert(),this.renderNotes(),this.requestRender()}slots(e){let i=[{gang_id:null,label:e.controls?.length?"Whole plate":"Entity",entity_id:e.entity_id,linked_in:e.linked_in,domains:vb[e.domain]??[e.domain]}];for(let r of e.controls??[])i.push({gang_id:r.gang_id,label:r.button||"Button",entity_id:r.entity_id,linked_in:r.linked_in,domains:["switch","light","fan"]});return"ring_entity_id"in e&&i.push({gang_id:iu,label:"Ring",entity_id:e.ring_entity_id??null,linked_in:e.ring_linked_in,domains:["event","binary_sensor"]}),i}openPicker(e){let n=this.slots(e.device),i=e.device.controls?.length?n.find(r=>r.gang_id&&!r.entity_id)??n[1]:n[0];this.picker={pin:e,slot:i.gang_id,query:""},this.showTip(null),this.$(".banner").hidden=!0,this.renderPicker(!0)}closePicker(){this.picker=void 0;let e=this.$(".picker");e&&(e.hidden=!0);let n=this.$(".banner");n&&(n.hidden=!this.editing)}renderPicker(e){let n=this.$(".picker"),i=this.picker;if(!i){n.hidden=!0;return}let r=i.pin.device,o=this.manifest,a=this._hass.states,l=this.slots(r),c=l.find(v=>v.gang_id===i.slot)??l[0],h=o.areas.find(v=>v.area_id===r.area_id)?.name,u=new Map;for(let v of o.devices){v.entity_id&&u.set(v.entity_id,v.name);for(let C of v.controls??[])C.entity_id&&u.set(C.entity_id,`${v.name} \xB7 ${C.button}`);v.ring_entity_id&&u.set(v.ring_entity_id,`${v.name} \xB7 ring`)}let d=n.querySelector(".results")?.scrollTop??0;n.hidden=!1,n.innerHTML=`
      <div class="pk-head"><div><b></b><span></span></div><button class="pk-close" aria-label="Close">${Ri("close")}</button></div>
      <div class="pk-slots" role="tablist"></div>
      <div class="pk-current"></div>
      <input class="pk-search" type="search" placeholder="Search entities" aria-label="Search entities" />
      <div class="results" role="listbox"></div>
      <div class="pk-error" hidden></div>`,n.querySelector(".pk-head b").textContent=r.name,n.querySelector(".pk-head span").textContent=[h,r.kind?.replace(/^(device|light):/,"").replace(/-/g," ")].filter(Boolean).join(" \xB7 "),n.querySelector(".pk-close").addEventListener("click",()=>this.closePicker());let f=n.querySelector(".pk-slots");if(l.length>1)for(let v of l){let C=document.createElement("button");C.setAttribute("role","tab"),C.setAttribute("aria-selected",String(v.gang_id===c.gang_id)),C.dataset.linked=String(!!v.entity_id);let R=document.createElement("span");R.textContent=v.label;let I=document.createElement("small");I.textContent=v.entity_id??"not linked",C.append(R,I),C.addEventListener("click",()=>{i.slot=v.gang_id,i.query="",this.renderPicker(!0)}),f.appendChild(C)}let g=n.querySelector(".pk-current"),x=document.createElement("div");if(x.className="pk-now",c.entity_id){let v=a[c.entity_id];x.innerHTML="<span>Linked to</span><code></code><small></small>",x.querySelector("code").textContent=c.entity_id,x.querySelector("small").textContent=`${v?String(v.attributes.friendly_name??""):"not in Home Assistant"}${c.linked_in==="home_assistant"?" \xB7 set here":" \xB7 from the plan"}`}else x.innerHTML="<span>Not linked</span><small>Pick an entity below</small>";g.appendChild(x);let m=document.createElement("div");if(m.className="pk-actions",c.entity_id){let v=document.createElement("button");v.textContent="Unlink",v.addEventListener("click",()=>this.saveLink(c,"")),m.appendChild(v)}if(c.linked_in==="home_assistant"){let v=document.createElement("button");v.textContent="Use the plan's link",v.addEventListener("click",()=>this.saveLink(c,null)),m.appendChild(v)}g.appendChild(m);let p=n.querySelector(".pk-search");p.value=i.query;let S=n.querySelector(".results"),M=()=>{S.textContent="";let v=_b(a,i.query,c.domains);if(!v.length){let C=document.createElement("div");C.className="pk-none",C.textContent=i.query?"No matching entities":`No ${c.domains.join(" / ")} entities yet - type to search everything`,S.appendChild(C)}for(let C of v){let R=document.createElement("button");R.className="pk-item",R.setAttribute("role","option"),R.setAttribute("aria-selected",String(C.entity_id===c.entity_id));let I=document.createElement("span");I.textContent=String(C.attributes.friendly_name??C.entity_id);let N=document.createElement("code");N.textContent=C.entity_id;let y=document.createElement("small"),_=u.get(C.entity_id);y.textContent=[C.state,_&&C.entity_id!==c.entity_id?`linked to ${_}`:""].filter(Boolean).join(" \xB7 "),R.append(I,N,y),R.addEventListener("click",()=>this.saveLink(c,C.entity_id)),S.appendChild(R)}};if(p.addEventListener("input",()=>{i.query=p.value,M()}),M(),S.scrollTop=d,i.error){let v=n.querySelector(".pk-error");v.hidden=!1,v.textContent=i.error}e&&p.focus({preventScroll:!0})}async saveLink(e,n){let i=this.picker;if(!(!i||i.busy)){i.busy=!0,i.error=void 0,this.$(".picker")?.classList.add("busy");try{let r=await this._hass.callApi("POST","nuvie/links",{device_id:i.pin.device.id,gang_id:e.gang_id,entity_id:n}),o=this.manifest;if(o.devices=o.devices.map(a=>a.id===r.id?r:a),i.pin.device=r,n&&e.gang_id&&e.gang_id!==iu){let a=r.controls?.find(l=>!l.entity_id);a&&(i.slot=a.gang_id)}i.query=""}catch(r){i.error=`Couldn't save: ${r&&typeof r=="object"&&"body"in r?JSON.stringify(r.body):String(r?.message??r)}`}finally{i.busy=!1,this.$(".picker")?.classList.remove("busy")}this.refreshStates(!0),this.renderNotes(),this.picker===i&&this.renderPicker(!1)}}showTip(e){let n=this.$(".tip");if(!e){n.hidden=!0;return}n.hidden=!1,n.textContent="";let i=document.createElement("b");i.textContent=e.device.name;let r=document.createElement("span");r.textContent=this.editing?(sn(e.device).join(", ")||"Not linked")+" \xB7 tap to change":e.stateText,n.append(i,r);let o=e.el.getBoundingClientRect(),a=this.$(".stage").getBoundingClientRect();n.style.left=`${o.left+o.width/2-a.left}px`,n.style.top=`${o.top-a.top-6}px`}storeKey(){return`nuvie-home-card:${this._config.title??this.manifest?.project.name??"home"}`}loadSettings(){let e={};try{e=JSON.parse(localStorage.getItem(this.storeKey())??"{}")??{}}catch{}let n=this._config,i=e.quality??n.quality??"auto",r=e.weather??n.weather??"live",o=String(e.time??n.time??"live");this.settings={quality:i==="auto"||bl.includes(i)?i:"auto",weather:r==="live"||r in Jh?r:"live",time:o==="live"||o==="studio"||Ml(o)!==null?o:"live"}}saveSettings(){try{localStorage.setItem(this.storeKey(),JSON.stringify(this.settings))}catch{}}resolveTier(){if(this.settings.quality!=="auto")return this.settings.quality;if(!this.autoPicked){let e=navigator;this.autoPicked=ip({cores:e.hardwareConcurrency,memory:e.deviceMemory,touch:!!window.matchMedia?.("(pointer: coarse)").matches})}return this.autoPicked}applyTier(){let e=this.renderer,n=this.sunLight;if(!e||!n)return;this.tierName=this.resolveTier();let i=Zh[this.tierName];for(let r of this.lamps)this.scene.remove(r),r.dispose();this.lampKey="",this.lamps=Array.from({length:i.lamps},(r,o)=>{let a=new ni(em,0,this._config.look==="black"?7:5,2);return o<Tp[this.tierName]&&(a.castShadow=!0,a.shadow.mapSize.set(512,512),a.shadow.camera.near=.25,a.shadow.camera.far=7,a.shadow.bias=-.004,a.shadow.normalBias=.03),this.scene.add(a),a}),e.shadowMap.enabled=i.shadow>0,e.shadowMap.type=i.soft?pa:Gr,n.castShadow=i.shadow>0,n.shadow.map?.dispose(),n.shadow.map=null,n.shadow.mapSize.set(i.shadow||512,i.shadow||512),n.shadow.radius=i.soft?3:1,this.scene.traverse(r=>{let o=r.material;if(o)for(let a of Array.isArray(o)?o:[o])a.needsUpdate=!0}),this.dyn=1,this.slow=0,this.baseRatio=Math.min(window.devicePixelRatio||1,i.ratio),e.setPixelRatio(this.baseRatio),this.sky?.setFps(this.calm||this.tierName==="saver"?0:24),this.fit(),this.fitShadows(),this.assignLamps(),this.requestRender()}stepDown(){this.slow=0,!(this.settings.quality!=="auto"||this.tierName==="saver")&&(this.autoPicked=sp(this.tierName),this.autoNote="stepped down: frames were slow",this.applyTier(),this.settingsOpen&&this.renderSettings())}site(){let e=this._hass?.config;return e&&Number.isFinite(e.latitude)&&Number.isFinite(e.longitude)&&(e.latitude||e.longitude)?{lat:e.latitude,lon:e.longitude}:this.manifest?.site??null}weatherNow(e=!1){if(!e&&this.settings.weather!=="live")return{name:this.settings.weather,source:null};let n=this._hass?.states??{},i=this._config.weather_entity??Object.keys(n).find(o=>o.startsWith("weather.")),r=i?n[i]:void 0;return{name:rp(r?.state),source:r?i:null,condition:r?.state}}updateLighting(e=!1){let n=this.manifest,i=this.sunLight;if(!n||!i||!this.hemi||!this.ambient)return;let r=ap({time:this.settings.time,sunEntity:this._hass?.states["sun.sun"],site:this.site(),planUpDeg:-(n.north_deg??0),tzOffsetMin:this.tzOffset()}),o=this.weatherNow(),a=r?`${r.azimuthDeg.toFixed(1)}|${r.altitudeDeg.toFixed(1)}`:"studio",l=this._config.look==="black",c=`${a}|${o.name}`;if(!e&&c===this.lightKey){this.updateSky();return}let h=e||a!==this.lightKey.split("|").slice(0,-1).join("|");this.lightKey=c,this.day=r;let u=Jh[o.name],d=(r?.fill??1)*u.fill;this.hemi.color.set(r?.hemiSky??"#ffffff"),this.hemi.groundColor.set(r?.hemiGround??"#8d8579"),this.hemi.intensity=.55*d,this.ambient.intensity=.35*d,this.scene.environmentIntensity=.55*d,i.color.set(r?.keyColor??"#ffffff"),i.intensity=1.6*(r?r.keyStrength:1)*u.sun,i.shadow.intensity=u.shadow,r?this.sunDir.set(r.dir.x,r.dir.y,r.dir.z).normalize():this.sunDir.copy(Ul),l&&(this.hemi.color.set("#c3cee6"),this.hemi.groundColor.set("#20242c"),this.hemi.intensity=.2,this.ambient.intensity=.06,this.scene.environmentIntensity=.07,i.color.set("#b4c2e2"),i.intensity=.28,i.shadow.intensity=.6,this.sunDir.copy(Ul));let f=jt(r?.skyHorizon??"#dfe3e8","#b9bec6",u.grey);u.fog>0&&!l?this.scene.fog instanceof Cs?(this.scene.fog.color.set(f),this.scene.fog.density=.035*u.fog):this.scene.fog=new Cs(f,.035*u.fog):this.scene.fog=null,this.updateSky(),h&&this.fitShadows(),this.assignLamps(),this.settingsOpen&&this.renderSettings(!0),this.requestRender()}tzOffset(){let e=this._hass?.config?.time_zone;return(e?op(e,new Date):null)??this.manifest?.site?.tz_offset_min??null}updateSky(){let e=this.manifest;if(!this.sky||!e)return;let n=this.weatherNow(),i=n.source?this._hass?.states[n.source]:void 0,r=this.site(),o=-(e.north_deg??0),a=this.day,l=d=>Math.round(d*100)/100,c=null;if(r&&a&&a.night>.05){let d=this.settings.time==="live"||a.minutes===null?new Date:Qh(new Date,a.minutes,this.tzOffset()),f=Jp(d,r.lat,r.lon),g=ao(f.azimuthDeg,f.altitudeDeg,o);c={dir:{x:l(g.x),y:l(g.y),z:l(g.z)},fraction:l(f.fraction),waxing:f.waxing,south:r.lat<0}}let h=null,u=jp(i?.attributes.wind_speed,i?.attributes.wind_speed_unit);if(u!==null){let d=Number(i?.attributes.wind_bearing),f=ao((Number.isFinite(d)?d:270)+180,0,o);h={dir:{x:l(f.x),y:0,z:l(f.z)},strength:l(Math.min(1,u/40))}}this.sky.set({day:a,moon:c,mood:$p(n.condition,n.name),wind:h,black:this._config.look==="black"}),this.paintLand()}fitShadows(){let e=this.sunLight,n=this.renderer,i=this.manifest;if(!e||!n||!i)return;let r=this.floorIndex<0?i.floors.length-1:this.floorIndex,o=new Re;for(let[c,h]of this.storeys)if(c<=r)for(let u of h)o.expandByObject(u);o.isEmpty()&&o.set(new A(-5,0,-5),new A(5,3,5));let a=np({x:this.sunDir.x,y:this.sunDir.y,z:this.sunDir.z},{minX:o.min.x*100,maxX:o.max.x*100,minY:o.min.y*100,maxY:o.max.y*100,minZ:o.min.z*100,maxZ:o.max.z*100},o.min.y*100,e.shadow.mapSize.x);e.position.set(a.position.x/100,a.position.y/100,a.position.z/100),e.target.position.set(a.target.x/100,a.target.y/100,a.target.z/100),e.target.updateMatrixWorld();let l=e.shadow.camera;l.left=a.left/100,l.right=a.right/100,l.top=a.top/100,l.bottom=a.bottom/100,l.near=a.near/100,l.far=a.far/100,l.updateProjectionMatrix(),e.shadow.normalBias=a.normalBias/100,e.shadow.bias=a.bias,n.shadowMap.needsUpdate=!0,this.requestRender()}renderSettings(e=!1){let n=this.$(".settings");if(!n)return;if(!this.settingsOpen){n.hidden=!0;return}if(e&&!n.hidden){let x=n.querySelector(".st-now");x&&(x.textContent=this.timeNote());let m=n.querySelector("option[value=live]");m&&(m.textContent=this.weatherLiveLabel());return}n.hidden=!1,n.textContent="";let i=document.createElement("div");i.className="st-head",i.innerHTML=`<b>View</b><button class="st-close" aria-label="Close">${Ri("close")}</button>`,i.querySelector("button").addEventListener("click",()=>{this.settingsOpen=!1,this.renderSettings(),this.renderTools()}),n.appendChild(i);let r=x=>{let m=document.createElement("div");m.className="st-section";let p=document.createElement("div");return p.className="st-title",p.textContent=x,m.appendChild(p),n.appendChild(m),m},o=(x,m,p,S,M)=>{let v=document.createElement("div");v.className="st-seg",v.setAttribute("role","radiogroup"),v.setAttribute("aria-label",m);for(let[C,R]of p){let I=document.createElement("button");I.textContent=R,I.setAttribute("role","radio"),I.setAttribute("aria-checked",String(C===S)),I.dataset.value=C,I.addEventListener("click",()=>M(C)),v.appendChild(I)}x.appendChild(v)},a=(x,m,p="st-note")=>{let S=document.createElement("div");return S.className=p,S.textContent=m,x.appendChild(S),S},l=r("Quality");o(l,"Quality",[["auto","Auto"],["saver","Saver"],["balanced","Balanced"],["high","High"],["ultra","Ultra"]],this.settings.quality,x=>{this.settings.quality=x,x==="auto"&&(this.autoNote=""),this.saveSettings(),this.applyTier(),this.renderSettings()});let c=Zh[this.tierName];if(a(l,this.settings.quality==="auto"?`Auto: ${c.label} on this device${this.autoNote?` (${this.autoNote})`:""}. ${c.hint}`:c.hint),this._config.look==="black"&&!this.sky)return;let h=r("Time of day"),u=this.settings.time==="live"?"live":this.settings.time==="studio"?"studio":"pick";if(o(h,"Time of day",[["live","Now"],["pick","Pick a time"],["studio","Studio"]],u,x=>{this.settings.time=x==="live"?"live":x==="studio"?"studio":wl(this.day?.minutes??720),this.saveSettings(),this.updateLighting(!0),this.renderSettings()}),u==="pick"){let x=document.createElement("label");x.className="st-slider";let m=document.createElement("input");m.type="range",m.min="0",m.max=String(1425),m.step="15",m.value=String(Ml(this.settings.time)??720),m.setAttribute("aria-label","Time of day");let p=document.createElement("output");p.textContent=this.settings.time,m.addEventListener("input",()=>{this.settings.time=wl(Number(m.value)),p.textContent=this.settings.time,this.updateLighting()}),m.addEventListener("change",()=>this.saveSettings()),x.append(m,p),h.appendChild(x)}a(h,this.timeNote(),"st-note st-now");let d=r("Weather"),f=document.createElement("select");f.setAttribute("aria-label","Weather");let g=document.createElement("option");g.value="live",g.textContent=this.weatherLiveLabel(),f.appendChild(g);for(let[x,m]of Object.entries(jh)){let p=document.createElement("option");p.value=x,p.textContent=m,f.appendChild(p)}f.value=this.settings.weather,f.addEventListener("change",()=>{this.settings.weather=f.value,this.saveSettings(),this.updateLighting(!0)}),d.appendChild(f),a(n,"Saved on this device.","st-foot")}timeNote(){let e=this.day;if(this.settings.time==="studio")return"Nuvie's fixed daylight, whatever the time.";if(!e)return"Home Assistant has no location set, so the studio light is used.";let n=e.minutes!==null?`${wl(e.minutes)} \xB7 `:"",i=e.altitudeDeg>0?`sun ${Math.round(e.altitudeDeg)}\xB0 up`:"sun below the horizon";return`${n}${lp[e.phase]} \xB7 ${i}`}weatherLiveLabel(){let e=this.weatherNow(!0);return e.source?`Live: ${jh[e.name]} (${e.source})`:"Live: no weather entity (clear)"}fit(){let e=this.$(".stage");if(!e||!this.renderer)return;let n=e.clientWidth||1,i=e.clientHeight||1;this.renderer.setSize(n,i,!1),this.camera.aspect=n/i,this.pov?.inside&&(this.camera.fov=ro(this.pov.pose,n/i)),this.camera.updateProjectionMatrix(),this.panel?.layout(n),this.applyInset(),this.requestRender()}requestRender(){if(this.plan){this.plan.schedule();return}this.frame||!this.renderer||this.disposed||(this.frame=requestAnimationFrame(()=>{this.frame=0,this.draw()}))}draw(){let e=this.renderer,n=this.controls;if(!e||!n)return;let i=performance.now(),r=this.interacting||!!this.flight||!!this.aiming,o=this.lastDraw?Math.min(.1,(i-this.lastDraw)/1e3):0;r&&this.lastDraw&&i-this.lastDraw<250&&(this.ema=this.ema*.8+(i-this.lastDraw)*.2,this.ema>34?(this.dyn=Math.max(.5,this.dyn*.85),this.dyn===.5&&this.ema>50&&++this.slow>30&&this.stepDown()):this.ema<20&&(this.dyn=Math.min(1,this.dyn*1.08))),this.lastDraw=i;let a=this.baseRatio*(r?this.dyn:1);if(Math.abs(e.getPixelRatio()-a)>.02&&e.setPixelRatio(a),this.aiming&&(this.stepAiming(i),this.followAim(o),this.requestRender()),this.flight){let l=this.flight,c=Math.min(1,(performance.now()-l.t0)/l.dur),h=l.dur>900?c<.5?4*c**3:1-(2-2*c)**3/2:oo(c);n.target.lerpVectors(l.from,l.to,h),this.camera.position.lerpVectors(l.camFrom,l.camTo,h),n.update(),c>=1&&(this.flight=void 0,this.assignLamps()),this.requestRender()}if(this.moveAll(i),this.sky){let l=this.camera;l.updateMatrixWorld(),this.lens.copy(l.matrixWorldInverse).setPosition(0,0,0).premultiply(l.projectionMatrix);let c=n.target.clone().sub(l.position);this.sky.view(this.lens.elements,l.fov,c.x,c.z)}e.render(this.scene,this.camera),this.placePins(),this.placePopover()}glide(e,n,i,r){this.anims.set(e,{t0:performance.now(),dur:this.calm?1:n,step:i,done:r}),this.requestRender()}moveAll(e){let n=!1,i=!1;for(let[r,o]of this.anims){let a=Math.min(1,Math.max(0,(e-o.t0)/o.dur));o.step(a),a>=1?(this.anims.delete(r),o.done?.()):n=!0}for(let r of this.lamps){let o=r.userData.goal??0,a=o-r.intensity;Math.abs(a)<.02||this.calm?r.intensity=o:(r.intensity+=a*.14,n=!0)}if(this.outlined){let r=(e-this.outlined.t0)/1e3,o=this.calm||r>4?.35:.35+.35*Math.abs(Math.sin(r*2.4));this.outlined.line.opacity=.35+o,this.outlined.fill.opacity=.05+o*.12,!this.calm&&r<=4&&(n=!0)}if(!this.calm)for(let r of this.tints.values())r.mesh.visible&&(r.mesh.material.opacity=.2+.16*(.5+.5*Math.sin(e/420)),i=!0);if(this.pov){this.pov.rig.update(e,this.camera.position,this.pov.inside,this.calm);let r=this.$(".hud-live");r&&this.pov.inside&&(r.hidden=!this.pov.rig.live||!!this.flight,!r.hidden&&this.mix>0&&this.pov.rig.paint(r.getContext("2d"),r.width,r.height)),i=!0}this.controls?.autoRotate&&(this.controls.update(),i=!0),n?this.requestRender():i&&!this.tickTimer&&!document.hidden&&(this.tickTimer=window.setTimeout(()=>{this.tickTimer=0,this.requestRender()},this.controls?.autoRotate?42:48))}intro(){if(this.calm||this.flat||!this.controls||!this._config.fill)return;let{target:e,cam:n}=this.goal(),i=new kn().setFromVector3(n.clone().sub(e)),r=new kn(i.radius*1.5,Math.max(.12,i.phi*.55),i.theta-.9);this.camera.position.copy(e).add(new A().setFromSpherical(r)),this.flyTo(e,n,!0,1700);let o=[...this.storeys.entries()].flatMap(([l,c])=>c.map(h=>({n:h,i:l,y:h.scale.y}))),a=this.$(".pins");a?.classList.add("waiting"),this.glide("intro",1500,l=>{for(let{n:c,i:h,y:u}of o)c.scale.y=u*Math.max(.001,oo((l-h*.18)/(1-h*.18)))},()=>{for(let{n:l,y:c}of o)l.scale.y=c;a?.classList.remove("waiting"),this.fitShadows(),this.requestRender()})}dropIn(e){this.anims.get("drop")?.step(1);let n=e.map(i=>({n:i,y:i.position.y,up:1.6/(i.parent?.getWorldScale(new A).y||1)}));this.glide("drop",520,i=>{for(let{n:r,y:o,up:a}of n)r.position.y=o+a*(1-oo(i))},()=>{this.fitShadows(),this.requestRender()})}armIdle(){this.controls&&(this.controls.autoRotate=!1),clearTimeout(this.idleTimer);let e=Fp(this._config.idle_rotate);!e||this.calm||(this.idleTimer=window.setTimeout(()=>{!this.controls||this.disposed||this.pov||this.editing||this.settingsOpen||this.roomId||document.hidden||(this.controls.autoRotate=!0,this.controls.autoRotateSpeed=.5,this.requestRender())},e*1e3))}startPanel(){if(!this._config.panel)return;let e=this.$(".stage");this.panel=new Rl(e,{room:n=>this.selectRoom(n,!0),floor:()=>{},tile:(n,i)=>i?this.moreInfo(n):this.press(n),level:(n,i)=>void this._hass?.callService("light","turn_on",{entity_id:n,brightness_pct:i}),camera:(n,i)=>{let r=this.manifest?.devices.find(o=>o.id===i);this.openVideo(n,r?.name??n)},link:()=>this.setEditing(!0),resized:()=>this.applyInset()},this._config.panel_view),this.panel.layout(e.clientWidth),this.renderPanel(),this.plan||this.applyFloor(!1),this.intro()}freeView(){let e=this.$(".stage"),n=this.pov?.inside?null:this.panel?.inset();return!n||!e?.clientWidth||!e.clientHeight?{w:1,h:1}:{w:Math.max(.35,1-n.left/e.clientWidth),h:Math.max(.35,1-(n.bottom+this.videoInset())/e.clientHeight)}}videoInset(){let e=this.$(".stage"),n=this.$(".video");return!this.video||!this.panel||!e||!n||e.clientWidth>=900?0:118+n.offsetWidth*9/16}applyInset(){let e=this.$(".stage");if(!e)return;let n=this.panel?.inset()??{left:0,bottom:0};e.style.setProperty("--inset-l",`${n.left}px`),e.style.setProperty("--inset-b",`${n.bottom}px`);let i=e.clientWidth||1,r=e.clientHeight||1,o=this.videoInset();this.pov?.inside||!n.left&&!n.bottom&&!o?this.camera.clearViewOffset():this.camera.setViewOffset(i,r,-n.left/2,(n.bottom-o)/2,i,r),this.requestRender()}tileOf(e,n){let i=this._hass.states[e],r=Ze(e),o=i?Bn(r,i.state):null,a=i?this._hass.formatEntityState?this._hass.formatEntityState(i):i.state:"Not found",l=i?.attributes.supported_color_modes,c=r==="light"&&Array.isArray(l)&&l.some(u=>u!=="onoff"),h=Number(i?.attributes.brightness);return{toggle:su(e,this._hass.states)==="toggle",level:c?o&&Number.isFinite(h)?Math.round(h/255*100)/100:o?1:0:void 0,id:e,name:n??String(i?.attributes.friendly_name??e),sub:a,icon:String(i?.attributes.icon??yb[r]??"mdi:help-circle-outline"),on:o===!0,dead:!i||i.state==="unavailable",accent:nu[r]}}deviceTiles(e){let n=new Set,i=[],r=(o,a,l)=>{if(!o||n.has(o))return;n.add(o);let c=this.tileOf(o,a);i.push(l&&!this._hass.states[o]?.attributes.icon?{...c,icon:l}:c)};for(let o of e){r(o.entity_id,o.name,o.icon);for(let a of o.controls??[])r(a.entity_id,a.button||o.name)}return i}renderPanel(){let e=this.manifest,n=this._hass;if(!this.panel||!e||!n)return;let i=Date.now();i-this.snapAt>15e3&&(this.snapAt=i);let r=Up(e.areas,e.floors,e.devices,n.states,this.glowing,this.sec?.motionAreas??new Set,kp(n.states,n.areas,n.entities,n.devices)),o=this.roomId?r.find(l=>l.area_id===this.roomId):void 0,a=[];for(let l of e.devices){let c=Cl(l);if(!c||a.some(g=>g.entityId===c))continue;let h=n.states[c],u=h&&h.state!=="unavailable"?h.attributes.entity_picture:void 0,d=e.areas.find(g=>g.area_id===l.area_id),f=e.floors.find(g=>g.floor_id===l.floor_id)?.name;a.push({id:l.id,entityId:c,name:l.name,sub:[d?xu(d.name,f):null,f].filter(Boolean).join(" \xB7 "),picture:u?`${u}${u.includes("?")?"&":"?"}t=${this.snapAt}`:null,open:this.video?.entityId===c})}this.panel.update({rooms:r,floors:e.floors,floorId:this.floorIndex<0?null:e.floors[this.floorIndex]?.floor_id??null,devices:this.deviceTiles(e.devices),unlinked:e.devices.filter(l=>!sn(l).length).length,canLink:!!e.can_edit_links,cameras:a,tabs:this.tabs.map(l=>({...l,tiles:l.entities.map(c=>this.tileOf(c))})),room:o?{info:o,tiles:this.deviceTiles(e.devices.filter(l=>l.area_id===o.area_id))}:null})}selectRoom(e,n){let i=e?this.manifest?.areas.find(o=>o.area_id===e):void 0,r=this.roomId;if(this.roomId=i?i.area_id:null,this.outlined&&(this.scene.remove(this.outlined.node),this.outlined.node.traverse(o=>o.geometry?.dispose()),this.outlined.fill.dispose(),this.outlined.line.dispose(),this.outlined=void 0),i&&!this.plan&&i.outline_m.length>2){let o=(this.manifest.floors.find(f=>f.floor_id===i.floor_id)?.elevation_m??0)+.07,a=new Mi(new Jn(i.outline_m.map(([f,g])=>new et(f,-g))));a.rotateX(-Math.PI/2);let l=new ve({color:8176895,transparent:!0,opacity:0,depthWrite:!1}),c=new un({color:10147071,transparent:!0,opacity:0,depthTest:!1}),h=[];i.outline_m.forEach(([f,g],x)=>{let[m,p]=i.outline_m[(x+1)%i.outline_m.length];h.push(f,0,g,m,0,p)});let u=new ge;u.setAttribute("position",new re(new Float32Array(h),3));let d=new _e;d.position.y=o,d.add(new Lt(a,l),new dn(u,c)),d.renderOrder=4,this.scene.add(d),this.outlined={node:d,fill:l,line:c,t0:performance.now()}}n&&(this.pov&&this.closeVideo(),i?this.focusArea(i):r&&this.applyFloor(!0)),this.armIdle(),this.renderPanel(),this.requestRender()}renderClock(){let e=this.$(".clock");if(!e||!this._config.fill)return;let n=this._hass,i=new Date,r=n?.locale?.language||void 0,o=n?.config?.time_zone,a=n?.locale?.time_format,l=a==="12"?!0:a==="24"?!1:void 0,c=M=>{try{return new Intl.DateTimeFormat(r,{...M,timeZone:o})}catch{return new Intl.DateTimeFormat(void 0,M)}},h=c({hour:"numeric",minute:"2-digit",hour12:l}).formatToParts(i),u=h.filter(M=>M.type!=="dayPeriod").map(M=>M.value).join("").trim(),d=h.find(M=>M.type==="dayPeriod")?.value??"",f=c({weekday:"long",day:"numeric",month:"long"}).format(i),g=Number(c({hour:"numeric",hourCycle:"h23"}).format(i)),x=g<5?"Good night":g<12?"Good morning":g<17?"Good afternoon":g<22?"Good evening":"Good night",m=n?.user?.name?.trim().split(/\s+/)[0],p=m?`${x}, ${m}`:x;if(e.dataset.key!==u+d+f){e.dataset.key=u+d+f,e.textContent="";let M=e.appendChild(document.createElement("b"));M.textContent=u,d&&(M.appendChild(document.createElement("i")).textContent=d),e.appendChild(document.createElement("small")).textContent=f}let S=this.$(".greet");S&&S.textContent!==p&&(S.textContent=p),this.renderWeather(c,l)}watchHero(){let e=this.$(".head"),n=this.$("ha-card");!e||!n||!this._config.fill||(this.heroObs?.disconnect(),this.heroObs=new ResizeObserver(()=>{n.style.setProperty("--head-h",`${Math.round(e.offsetHeight)}px`),this.applyInset()}),this.heroObs.observe(e))}renderWeather(e,n){let i=this.$(".wx"),r=this._hass;if(!i||!r)return;let o=this._config.weather_entity??Object.keys(r.states).find(v=>v.startsWith("weather.")),a=o?r.states[o]:void 0,l=r.states["sun.sun"],c=l?l.state==="above_horizon":(this.day?.altitudeDeg??10)>0,h=l?.attributes[c?"next_setting":"next_rising"],u=typeof h=="string"?new Date(h):null,d=u&&Number.isFinite(u.getTime())?`${c?"Sunset":"Sunrise"} ${e({hour:"numeric",minute:"2-digit",hour12:n}).format(u)}`:"",f=!a||a.state==="unavailable"||a.state==="unknown",g=Number(a?.attributes.temperature),x=!f&&a?.attributes.temperature!=null&&Number.isFinite(g)?`${Math.round(g)}\xB0`:"",m=f?"":Kp(a.state),p=f?c?"mdi:weather-sunset-down":"mdi:weather-sunset-up":Zp(a.state,!c),S=[p,x,m,d].join("|");if(i.dataset.key===S)return;i.dataset.key=S,i.hidden=!x&&!m&&!d,i.textContent="",i.appendChild(document.createElement("ha-icon")).setAttribute("icon",p),x&&(i.appendChild(document.createElement("b")).textContent=x);let M=[m,d].filter(Boolean).join(" \xB7 ");M&&(i.appendChild(document.createElement("span")).textContent=M),i.setAttribute("aria-label",[x,m,d].filter(Boolean).join(", ")||"Weather"),i.onclick=()=>o&&this.moreInfo(o),i.disabled=!a}startPov(e,n){if(this.plan||!this.controls||!this.manifest)return;let i=this.pov?this.pov.back:this.roomId?null:this.goal();this.endPov(!1),this.selectRoom(null,!1);let r=this.storeyOf(e.floor_id);r!==this.floorIndex&&(this.floorIndex=r,this.applyFloor(!1)),this.controls.autoRotate=!1;let o=fu(n,this.aimOf(e.id)),a=new Dl(this.scene,o,this.tierName!=="saver",()=>this.$(".vd-body"));this.pov={rig:a,pose:o,base:n,deviceId:e.id,inside:!1,back:i},this.renderer&&(this.renderer.shadowMap.needsUpdate=!0),this.flyBehind(o),this.renderHud()}flyBehind(e){let{target:n,cam:i}=this.behind(e);this.flyTo(n,i,!0,this.calm?1:1300)}behind(e){let n=new A(e.x,e.y,e.z),i=new A(e.dir[0],0,e.dir[2]);i.lengthSq()<1e-4&&i.set(0,0,-1),i.normalize();let r=Math.min(e.range,4.5),o=n.clone().addScaledVector(i,r*.45);o.y-=1.4;let a=this.freeView(),l=1/Math.min(a.h,a.w,this.camera.aspect<1?Math.max(.5,this.camera.aspect):1);return{target:o,cam:o.clone().addScaledVector(i,-3.6*l).add(new A(0,5.6*l,0))}}setInside(e){let n=this.pov;if(!n||!this.controls||n.inside===e)return;n.inside=e,this.controls.enabled=!e,this.root.querySelector("ha-card")?.classList.toggle("pov-in",e);let i=new A(n.pose.x,n.pose.y,n.pose.z);for(let a of this.meshes.get(n.deviceId)??[])a.visible=!e;let r=this.camera.fov,o=e?ro(n.pose,this.camera.aspect):40;this.applyInset(),e?this.flyTo(i.clone().add(new A(...n.pose.dir)),i,!0,this.calm?1:1400):this.flyBehind(n.pose),this.glide("fov",1300,a=>{this.camera.fov=r+(o-r)*oo(a),this.camera.updateProjectionMatrix()}),this.renderHud()}endPov(e){let n=this.pov;if(n){for(let i of this.meshes.get(n.deviceId)??[])i.visible=!0;n.rig.dispose(),this.pov=void 0,this.anims.delete("fov"),this.camera.fov=40,this.camera.updateProjectionMatrix(),this.root.querySelector("ha-card")?.classList.remove("pov-in"),this.controls&&(this.controls.enabled=!0),this.applyInset(),this.renderer&&(this.renderer.shadowMap.needsUpdate=!0),e&&n.back?this.flyTo(n.back.target,n.back.cam,!0,this.calm?1:1100):e&&this.applyFloor(!0),this.renderHud(),this.armIdle()}}hudName(e){return`${this.manifest?.devices.find(i=>i.id===e.deviceId)?.name??""} \xB7 ${Math.round(e.pose.hfov)}\xB0`}renderHud(){let e=this.$(".hud");if(!e)return;let n=this.pov;e.hidden=!n?.inside;let i=this.$(".hud-live");i&&!n?.inside&&(i.hidden=!0);let r=this.$(".vd-pov");if(r&&(r.textContent=n?.inside?"3D view":"POV",r.setAttribute("aria-pressed",String(!!n?.inside))),!n?.inside)return;e.querySelector(".hud-name").textContent=this.hudName(n);let o=e.querySelector(".hud-out");o.textContent="Exit POV",o.onclick=()=>this.setInside(!1);let a=e.querySelector("input"),l=()=>{this.mix=Number(a.value),i&&(i.style.opacity=String(this.mix/100)),this.requestRender()};a.value=String(this.mix),a.oninput=l,l()}placePins(){if(this.plan){this.plan.placePins(this.pins);return}let e=this.manifest,n=this.$(".stage");if(!e||!n)return;let i=n.clientWidth,r=n.clientHeight,o=this.floorIndex<0?e.floors.length-1:this.floorIndex,a=new A;for(let l of this.pins){let c=l.device.position_m;a.set(c.x,this.flat?e.floors[l.storey]?.elevation_m??0:c.y,c.z).project(this.camera);let u=(this.floorIndex<0||l.storey===o)&&a.z<1&&Math.abs(a.x)<=1.05&&Math.abs(a.y)<=1.05;l.el.hidden=!u,u&&(l.el.style.translate=`calc(${(a.x+1)/2*i}px - 50%) calc(${(1-a.y)/2*r}px - 50%)`)}}dispose(){this.disposed=!0,this.started=!1,clearInterval(this.liveTimer),clearInterval(this.secTimer),clearTimeout(this.settleTimer),clearTimeout(this.tickTimer),clearTimeout(this.idleTimer),this.tickTimer=0,this.closeVideo(),this.anims.clear(),this.panel?.dispose(),this.panel=void 0,this.sky?.dispose(),this.sky=void 0,this.heroObs?.disconnect(),this.heroObs=void 0,this.ground=void 0,this.land=void 0,this.landKey="",this.outlined=void 0,this.roomId=null,this.camera.clearViewOffset(),this.sunLight?.shadow.map?.dispose(),this.sunLight=this.hemi=this.ambient=void 0,this.lightKey="",this.day=null,this.settingsOpen=!1,this.interacting=!1,cancelAnimationFrame(this.frame),this.frame=0,this.resize?.disconnect(),this.controls?.dispose(),this.scene.environment?.dispose(),this.scene.traverse(e=>{let n=e;n.geometry&&n.geometry.dispose();let i=n.material?Array.isArray(n.material)?n.material:[n.material]:[];for(let r of i){for(let o of Object.values(r))o&&typeof o=="object"&&"isTexture"in o&&o.dispose();r.dispose()}}),this.renderer?.dispose(),this.renderer=void 0,this.controls=void 0,this.scene=new _i,this.storeys.clear(),this.overhead.clear(),this.meshes.clear(),this.glowing.clear(),this.flat=!1,this.roofs=[],this.pins=[],this.lamps=[],this.originals.clear(),this.editing=!1,this.picker=void 0,this.switchPop=void 0,this.lampLook.clear(),this.lampKey="",this.tints.clear(),this.cones=[],this.aiming=void 0,this.sec=void 0,this.secKey="",this.plan?.dispose(),this.plan=void 0,this.mode="3d",this.notice=null;for(let e of this.images.values())e.then(n=>n&&URL.revokeObjectURL(n.url));this.images.clear()}},Mu=class extends Fl{},Mb=`
:host { display: block; height: 100%; }
ha-card { height: 100%; box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden; background: var(--ha-card-background, var(--card-background-color, #fff)); border-radius: var(--ha-card-border-radius, 12px); color: var(--primary-text-color, #212121); }
button { font: inherit; color: inherit; }
.head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 12px 16px 8px; flex-wrap: wrap; }
.head.bare { padding: 8px 12px 0; justify-content: flex-end; }
.head.bare .title { display: none; }
.title { font-size: 20px; font-weight: 500; }
.floors { display: inline-flex; gap: 4px; flex-wrap: wrap; }
.floors button { font-size: 12px; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--divider-color, #ddd); background: transparent; cursor: pointer; }
.floors button[aria-selected="true"] { background: var(--primary-color, #03a9f4); border-color: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
.stage { position: relative; flex: 1 1 auto; min-height: 0; touch-action: none; outline: none; overflow: hidden; }
.stage:focus-visible { box-shadow: inset 0 0 0 2px var(--primary-color, #03a9f4); }
canvas { position: relative; display: block; width: 100%; height: 100%; outline: none; cursor: grab; }
.sky { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; cursor: default; animation: nv-fade 1.2s; }
canvas:active { cursor: grabbing; }
.pins { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.pin { position: absolute; left: 0; top: 0; pointer-events: auto; width: 26px; height: 26px; padding: 0; border-radius: 50%; border: 2px solid rgba(255,255,255,.9); display: grid; place-items: center; cursor: pointer; color: #6b6f76; background: rgba(240,240,240,.92); box-shadow: 0 1px 4px rgba(0,0,0,.35); transition: background .2s, color .2s, box-shadow .2s, opacity .2s; --mdc-icon-size: 16px; touch-action: none; }
.pin .dot { width: 9px; height: 9px; border-radius: 50%; background: currentColor; }
.pin[data-status="on"] { background: var(--accent); color: #fff; box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 35%, transparent), 0 0 18px var(--accent); }
.pin[data-status="unavailable"], .pin[data-status="missing"] { border-color: var(--error-color, #db4437); color: var(--error-color, #db4437); }
.pin[data-status="unlinked"] { opacity: .7; border-style: dashed; border-color: #888; }
.pin:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
.pin.alerting { background: #e53935; color: #fff; border-color: #fff; animation: nv-pulse 1s ease-in-out infinite; --pulse: #e53935; }
.pin.ringing { background: #1e88e5; color: #fff; border-color: #fff; animation: nv-pulse 1.2s ease-in-out infinite; --pulse: #1e88e5; }
@keyframes nv-pulse { 0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--pulse) 60%, transparent); } 50% { box-shadow: 0 0 0 10px color-mix(in srgb, var(--pulse) 0%, transparent); } }
.stage.alarm::after { content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 1; box-shadow: inset 0 0 0 3px #e53935, inset 0 0 60px rgba(229,57,53,.55); animation: nv-alarm 1.1s ease-in-out infinite; }
@keyframes nv-alarm { 0%, 100% { opacity: 1; } 50% { opacity: .45; } }
.alert { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); z-index: 5; display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 12px; border-radius: 999px; background: #e53935; color: #fff; font-size: 13px; font-weight: 600; box-shadow: 0 2px 14px rgba(0,0,0,.3); max-width: calc(100% - 20px); }
.alert.ring { background: #1e88e5; }
.alert[hidden] { display: none; }
.alert svg { flex: none; width: 18px; height: 18px; }
.alert .al-text { background: none; border: 0; padding: 0; color: inherit; font-weight: 600; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }
.alert .al-open { flex: none; border: 0; border-radius: 999px; padding: 4px 12px; background: rgba(255,255,255,.95); color: #b71c1c; font-weight: 600; cursor: pointer; }
.alert.ring .al-open { color: #0d47a1; }
@media (prefers-reduced-motion: reduce) { .pin.alerting, .pin.ringing, .stage.alarm::after { animation: none; } }
.tip { position: absolute; transform: translate(-50%, -100%); pointer-events: none; background: rgba(33,33,33,.92); color: #fff; border-radius: 6px; padding: 5px 8px; font-size: 12px; white-space: nowrap; display: grid; gap: 1px; z-index: 4; max-width: 70%; overflow: hidden; text-overflow: ellipsis; }
.tip span { opacity: .8; overflow: hidden; text-overflow: ellipsis; }
.popover { position: absolute; transform: translate(-50%, -100%); z-index: 5; min-width: 170px; max-width: 240px; background: var(--card-background-color, #fff); border-radius: 10px; box-shadow: 0 4px 18px rgba(0,0,0,.25); padding: 6px; display: grid; gap: 2px; font-size: 13px; }
.pop-title { font-weight: 600; padding: 2px 6px 4px; font-size: 12px; color: var(--secondary-text-color, #727272); }
.pop-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; border: 0; border-radius: 7px; padding: 7px 8px; background: var(--secondary-background-color, #f2f2f2); cursor: pointer; text-align: left; }
.pop-row[data-status="on"] { background: color-mix(in srgb, #42a5f5 22%, transparent); }
.pop-row[data-status="on"] b { color: #1e88e5; }
.pop-row[data-status="unavailable"] b { color: var(--error-color, #db4437); }
.summary { position: absolute; left: 10px; top: 10px; max-height: calc(100% - 60px); max-width: min(260px, 55%); overflow: auto; background: color-mix(in srgb, var(--card-background-color, #fff) 88%, transparent); border-radius: 10px; padding: 6px; font-size: 12px; box-shadow: 0 1px 6px rgba(0,0,0,.15); }
.summary[hidden] { display: none; }
.sec { display: flex; flex-wrap: wrap; gap: 4px; padding: 2px 2px 6px; }
.sec .chip { border: 0; border-radius: 999px; padding: 3px 8px; font-size: 11px; font-weight: 600; cursor: pointer; background: color-mix(in srgb, var(--primary-text-color, #212121) 8%, transparent); color: inherit; }
.sec .chip:disabled { cursor: default; }
.sec .chip.ok { background: color-mix(in srgb, #43a047 18%, transparent); color: #2e7d32; }
.sec .chip.warn { background: color-mix(in srgb, #fb8c00 20%, transparent); color: #e65100; }
.sec .chip.alert { background: #e53935; color: #fff; }
.sec .chip.info { background: color-mix(in srgb, #ab47bc 18%, transparent); color: #7b1fa2; }
.sum-head { display: block; width: 100%; text-align: left; font-weight: 600; background: transparent; border: 0; cursor: pointer; padding: 2px 6px 4px; }
.sum-head::after { content: " \u25BE"; opacity: .5; }
.closed .sum-head::after { content: " \u25B8"; }
.closed .sum-head { padding-bottom: 2px; }
.sum-row { display: grid; width: 100%; text-align: left; background: transparent; border: 0; border-radius: 6px; padding: 4px 6px; cursor: pointer; }
.sum-row:hover:not(:disabled) { background: var(--secondary-background-color, rgba(0,0,0,.05)); }
.sum-row:disabled { cursor: default; }
.sum-row span { color: var(--secondary-text-color, #727272); }
.sum-warn { color: var(--error-color, #db4437); padding: 4px 6px 2px; }
.tools { position: absolute; right: 10px; bottom: 10px; display: grid; grid-template-columns: repeat(2, 36px); gap: 4px; z-index: 3; }
.tools button { width: 36px; height: 36px; border-radius: 9px; border: 0; display: grid; place-items: center; cursor: pointer; background: color-mix(in srgb, var(--card-background-color, #fff) 90%, transparent); box-shadow: 0 1px 4px rgba(0,0,0,.2); color: var(--primary-text-color, #333); }
.tools button:hover { background: var(--secondary-background-color, #eee); }
.tools button[aria-pressed="true"] { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
.hint { position: absolute; left: 12px; bottom: 10px; right: 96px; font-size: 11px; color: var(--secondary-text-color, #727272); pointer-events: none; transition: opacity .6s; text-shadow: 0 0 4px var(--card-background-color, #fff); }
.hint.gone { opacity: 0; }
.banner { position: absolute; top: 10px; left: 50%; transform: translateX(-50%); z-index: 4; display: flex; align-items: center; gap: 10px; padding: 6px 6px 6px 12px; border-radius: 999px; background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); font-size: 12px; box-shadow: 0 2px 10px rgba(0,0,0,.2); white-space: nowrap; max-width: calc(100% - 20px); }
.banner span { overflow: hidden; text-overflow: ellipsis; }
.banner button { border: 0; border-radius: 999px; padding: 4px 12px; background: rgba(255,255,255,.9); color: var(--primary-color, #03a9f4); font-weight: 600; cursor: pointer; }
.picker { position: absolute; top: 0; right: 0; bottom: 0; width: min(340px, 88%); z-index: 6; background: var(--card-background-color, #fff); box-shadow: -4px 0 18px rgba(0,0,0,.18); display: flex; flex-direction: column; font-size: 13px; }
.picker.busy { opacity: .6; pointer-events: none; }
.pk-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; padding: 12px 12px 6px; }
.pk-head div { display: grid; gap: 2px; min-width: 0; }
.pk-head b { font-size: 15px; }
.pk-head span { color: var(--secondary-text-color, #727272); font-size: 12px; text-transform: capitalize; }
.pk-close { border: 0; background: transparent; cursor: pointer; padding: 2px; border-radius: 6px; }
.pk-slots { display: flex; flex-wrap: wrap; gap: 4px; padding: 0 12px 6px; }
.pk-slots button { display: grid; text-align: left; gap: 1px; border: 1px solid var(--divider-color, #ddd); border-radius: 8px; background: transparent; padding: 4px 8px; cursor: pointer; white-space: nowrap; max-width: 100%; overflow: hidden; }
.pk-slots button small { overflow: hidden; text-overflow: ellipsis; }
.pk-slots button small { font-size: 10px; color: var(--secondary-text-color, #888); font-family: ui-monospace, monospace; }
.pk-slots button[data-linked="false"] small { font-style: italic; font-family: inherit; }
.pk-slots button[aria-selected="true"] { border-color: var(--primary-color, #03a9f4); box-shadow: inset 0 0 0 1px var(--primary-color, #03a9f4); }
.pk-current { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 12px 8px; padding: 8px 10px; border-radius: 8px; background: var(--secondary-background-color, #f4f4f4); }
.pk-now { display: grid; gap: 1px; min-width: 0; }
.pk-now span { font-size: 11px; color: var(--secondary-text-color, #727272); }
.pk-now code { font-size: 12px; overflow: hidden; text-overflow: ellipsis; }
.pk-now small { font-size: 11px; color: var(--secondary-text-color, #727272); }
.pk-actions { display: flex; flex-direction: column; gap: 4px; }
.pk-actions button { border: 1px solid var(--divider-color, #ccc); border-radius: 6px; background: var(--card-background-color, #fff); padding: 3px 8px; font-size: 11px; cursor: pointer; white-space: nowrap; }
.pk-search { margin: 0 12px 6px; padding: 7px 10px; border-radius: 8px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: inherit; font: inherit; }
.results { flex: 1; overflow: auto; padding: 0 6px 10px; }
.pk-item { display: grid; grid-template-columns: 1fr auto; width: 100%; text-align: left; gap: 0 8px; border: 0; border-radius: 7px; padding: 6px 8px; background: transparent; cursor: pointer; }
.pk-item:hover, .pk-item:focus-visible { background: var(--secondary-background-color, #f2f2f2); }
.pk-item[aria-selected="true"] { background: color-mix(in srgb, var(--primary-color, #03a9f4) 15%, transparent); }
.pk-item code { grid-column: 1; font-size: 11px; color: var(--secondary-text-color, #727272); overflow: hidden; text-overflow: ellipsis; }
.pk-item small { grid-column: 2; grid-row: 1 / span 2; align-self: center; font-size: 11px; color: var(--secondary-text-color, #727272); text-align: right; max-width: 120px; }
.pk-none { padding: 12px; color: var(--secondary-text-color, #727272); }
.pk-error { margin: 0 12px 10px; color: var(--error-color, #db4437); font-size: 12px; }
.settings { position: absolute; right: 10px; bottom: 10px; z-index: 6; width: min(310px, calc(100% - 20px)); max-height: calc(100% - 20px); overflow: auto; background: var(--card-background-color, #fff); border-radius: 12px; box-shadow: 0 4px 22px rgba(0,0,0,.25); padding: 10px 12px; font-size: 13px; display: grid; gap: 10px; }
.st-head { display: flex; justify-content: space-between; align-items: center; }
.st-head b { font-size: 15px; }
.st-close { border: 0; background: transparent; cursor: pointer; padding: 2px; border-radius: 6px; }
.st-section { display: grid; gap: 6px; }
.st-title { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; color: var(--secondary-text-color, #727272); }
.st-seg { display: flex; flex-wrap: wrap; gap: 4px; }
.st-seg button { flex: 1 1 auto; border: 1px solid var(--divider-color, #ddd); border-radius: 8px; background: transparent; padding: 5px 8px; font-size: 12px; cursor: pointer; }
.st-seg button[aria-checked="true"] { background: var(--primary-color, #03a9f4); border-color: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
.st-note { font-size: 11.5px; color: var(--secondary-text-color, #727272); line-height: 1.35; }
.st-slider { display: flex; align-items: center; gap: 8px; }
.st-slider input { flex: 1; accent-color: var(--primary-color, #03a9f4); }
.st-slider output { font-variant-numeric: tabular-nums; font-weight: 600; min-width: 3.2em; text-align: right; }
.settings select { padding: 6px 8px; border-radius: 8px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: inherit; font: inherit; }
.st-foot { font-size: 11px; color: var(--secondary-text-color, #9a9a9a); }
.msg { position: absolute; inset: 0; display: grid; place-items: center; text-align: center; padding: 24px; color: var(--secondary-text-color, #727272); background: var(--ha-card-background, var(--card-background-color, #fff)); z-index: 7; }
.msg .nv-alert { max-width: 460px; text-align: left; }
.plan { position: absolute; inset: 0; touch-action: none; cursor: grab; background: color-mix(in srgb, var(--primary-text-color, #212121) 4%, var(--card-background-color, #fff)); }
.plan.dragging { cursor: grabbing; }
.is-plan canvas, .is-plan .sky { display: none; }
.plan-svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }
.plan-rooms polygon { fill: var(--card-background-color, #fff); stroke: var(--secondary-text-color, #8a8a8a); stroke-width: 1.5; vector-effect: non-scaling-stroke; transition: fill .3s, fill-opacity .3s; }
.has-image .plan-rooms polygon { fill: transparent; stroke: none; }
.plan-rooms polygon[data-tint="light"] { fill: #ffc947; fill-opacity: .3; }
.plan-rooms polygon[data-tint="motion"] { fill: #ab47bc; fill-opacity: .3; }
.plan-rooms polygon[data-tint="alert"] { fill: #e53935; fill-opacity: .38; }
.plan-cones polygon, .plan-cones circle { fill: #2f6bff; fill-opacity: .14; stroke: #2f6bff; stroke-opacity: .6; stroke-width: 1; vector-effect: non-scaling-stroke; }
.plan-labels text { fill: var(--secondary-text-color, #727272); text-anchor: middle; dominant-baseline: middle; }
.is-plan .pin { width: 30px; height: 30px; --mdc-icon-size: 18px; }
.notes { position: absolute; left: 10px; right: 96px; bottom: 10px; z-index: 3; display: grid; gap: 6px; pointer-events: none; }
.notes:empty { display: none; }
.readouts { position: absolute; right: 14px; top: 12px; z-index: 2; display: grid; justify-items: end; gap: 10px; pointer-events: none; }
.readouts button { pointer-events: auto; display: inline-flex; align-items: center; gap: 8px; border: 0; padding: 0; background: none; cursor: pointer; font-size: 20px; font-weight: 400; color: var(--primary-text-color, #212121); opacity: .75; --mdc-icon-size: 20px; }
.readouts .rd-t { display: grid; text-align: left; line-height: 1.15; }
.readouts .rd-t small { display: none; }
.readouts button:hover, .readouts button:focus-visible { opacity: 1; }
.readouts .dead { opacity: .35; }
.readouts .people { pointer-events: auto; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px; flex-basis: 100%; }
.readouts .people .pp { width: 40px; height: 40px; padding: 0; border-radius: 50%; display: grid; place-items: center; font-size: 13px; font-weight: 700; letter-spacing: .03em; color: #fff; opacity: 1; background: linear-gradient(140deg, hsl(var(--pp-hue, 200) 75% 52%), hsl(calc(var(--pp-hue, 200) + 40) 80% 38%)); border: 2px solid rgba(255,255,255,.22); box-shadow: 0 0 0 3px hsl(var(--pp-hue, 200) 80% 55% / .18), 0 4px 14px rgba(0,0,0,.3); }
.readouts .people .pp:hover, .readouts .people .pp:focus-visible { scale: 1.08; }
.readouts .people .pp-none { padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; opacity: .7; background: var(--nv-glass, rgba(0,0,0,.4)); border: 1px solid var(--nv-line, transparent); }
.shortcuts { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); z-index: 2; display: grid; gap: 10px; }
.shortcuts button { width: 44px; height: 44px; border: 0; border-radius: 12px; display: grid; place-items: center; background: none; cursor: pointer; color: var(--primary-text-color, #212121); opacity: .65; --mdc-icon-size: 26px; }
.shortcuts button:hover, .shortcuts button:focus-visible { opacity: 1; background: color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent); }
.video { position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%); z-index: 6; width: min(640px, calc(100% - 24px)); max-height: calc(100% - 32px); overflow: hidden; display: flex; flex-direction: column; border-radius: 16px; background: #0b0c0e; color: #f2f2f2; box-shadow: 0 10px 40px rgba(0,0,0,.55); }
.vd-head { display: flex; align-items: center; gap: 8px; padding: 8px 8px 8px 14px; font-size: 14px; }
.vd-head b { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.vd-head button { width: 36px; height: 36px; border: 0; border-radius: 10px; display: grid; place-items: center; background: none; cursor: pointer; }
.vd-head button:hover, .vd-head button:focus-visible { background: rgba(255,255,255,.12); }
.vd-live { width: 8px; height: 8px; border-radius: 50%; background: #ef5350; flex: none; }
.vd-body { min-height: 120px; display: grid; background: #000; --ha-card-border-radius: 0; --ha-card-border-width: 0; --ha-card-box-shadow: none; }
.vd-wait { place-self: center; padding: 40px 16px; color: #a5a8ad; font-size: 13px; }
@keyframes nv-in { from { opacity: 0; transform: translateY(14px) scale(.97); } }
@keyframes nv-fade { from { opacity: 0; } }
@keyframes nv-pop { from { opacity: 0; scale: .2; } }
@keyframes nv-blink { 50% { opacity: .25; } }
.pin { animation: nv-pop .45s cubic-bezier(.2,1.4,.4,1) backwards; }
.pins.waiting .pin { visibility: hidden; }
@media (hover: hover) { .pin:hover { scale: 1.15; } }
.pin { transition: scale .2s, background .3s, box-shadow .3s; }
.floors button { transition: background .25s, color .25s, border-color .25s; }
.tools button, .shortcuts button, .readouts button { transition: opacity .2s, background .2s, scale .15s; }
.tools button:active, .shortcuts button:active, .pn-tile:active, .pn-cam:active { scale: .95; }
.video { animation: nv-in .35s cubic-bezier(.2,.9,.3,1); }
.vd-live, .pn-live { animation: nv-blink 1.6s infinite; }
.vd-pov { width: auto !important; padding: 0 12px; font-size: 12px; font-weight: 600; background: rgba(79,216,255,.16) !important; color: #8be6ff; }
.vd-pov[aria-pressed="true"] { background: #4fd8ff !important; color: #04141a; }
.hero { display: none; }
.fill .hero { display: grid; justify-items: start; margin-right: auto; color: #fff; text-shadow: 0 2px 24px rgba(0,0,0,.35); }
.greet { font-size: 12.5px; font-weight: 500; letter-spacing: .24em; text-transform: uppercase; opacity: .72; margin: 0 0 2px 4px; }
.greet:empty { display: none; }
.clock { display: grid; line-height: .92; }
.clock b { display: flex; align-items: flex-start; font-size: clamp(64px, 7.6cqw, 124px); font-weight: 200; letter-spacing: -.045em; font-variant-numeric: tabular-nums; }
.clock b i { font-style: normal; font-size: .24em; font-weight: 500; letter-spacing: .12em; margin: .5em 0 0 .35em; opacity: .65; }
.clock small { font-size: 16px; font-weight: 400; letter-spacing: .02em; opacity: .78; margin: 10px 0 0 4px; }
.wx { display: inline-flex; align-items: center; gap: 9px; margin-top: 14px; padding: 8px 16px 8px 11px; border-radius: 999px; font-size: 14px; cursor: pointer; color: inherit; text-shadow: none; --mdc-icon-size: 22px; }
.wx[hidden] { display: none; }
.wx b { font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; }
.wx span { opacity: .82; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wx:disabled { cursor: default; }
.fill .head { padding: 16px 18px; align-items: flex-start; }
.fill .head.bare { justify-content: space-between; }
.fill .floors { padding: 4px; border-radius: 999px; background: color-mix(in srgb, var(--card-background-color, #fff) 70%, transparent); }
.fill .floors button { border-color: transparent; padding: 7px 14px; }
.panel { position: absolute; z-index: 4; display: flex; flex-direction: column; overflow: hidden; color: var(--primary-text-color, #212121); background: color-mix(in srgb, var(--card-background-color, #fff) 72%, transparent); border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent); transition: height .38s cubic-bezier(.2,.9,.25,1), translate .5s cubic-bezier(.2,.9,.25,1), opacity .3s; animation: nv-in .6s .2s cubic-bezier(.2,.9,.3,1) backwards; }
.panel.dragging { transition: none; }
.panel[data-mode="dock"] { left: 16px; top: 88px; bottom: 16px; width: 340px; border-radius: 24px; }
.panel[data-mode="sheet"] { left: 0; right: 0; bottom: 0; border-radius: 24px 24px 0 0; border-width: 1px 0 0; padding-bottom: env(safe-area-inset-bottom); }
.pn-grip { flex: none; height: 24px; border: 0; background: none; display: grid; place-items: center; cursor: grab; touch-action: none; }
.pn-grip span { width: 38px; height: 5px; border-radius: 3px; background: currentColor; opacity: .28; }
.panel[data-mode="dock"] .pn-grip { display: none; }
.pn-tabs { position: relative; flex: none; display: flex; gap: 2px; overflow-x: auto; padding: 0 10px; scrollbar-width: none; border-bottom: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent); }
.panel[data-mode="dock"] .pn-tabs { padding-top: 10px; }
.pn-tabs button { flex: 1 0 auto; display: flex; align-items: center; justify-content: center; gap: 6px; min-height: 46px; padding: 0 10px; border: 0; background: none; cursor: pointer; font-size: 13.5px; font-weight: 500; opacity: .55; transition: opacity .25s; }
.pn-tabs ha-icon { display: none; }
.pn-tabs button[aria-selected="true"] { opacity: 1; }
.pn-line { position: absolute; left: 0; bottom: 0; height: 2px; border-radius: 2px; background: var(--primary-color, #4fa8ff); transition: transform .35s cubic-bezier(.2,.9,.25,1), width .35s cubic-bezier(.2,.9,.25,1); }
.pn-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 14px; touch-action: pan-y; scrollbar-width: thin; }
.pn-page { display: grid; gap: 12px; }
.pn-page.enter { animation: nv-fade .3s; }
.pn-page.enter .pn-tile, .pn-page.enter .pn-cam { animation: nv-in .42s calc(var(--i) * 28ms) cubic-bezier(.2,.9,.3,1) backwards; }
.pn-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(138px, 1fr)); gap: 10px; }
.pn-tile { --accent: #7cc4ff; position: relative; display: grid; justify-items: start; gap: 2px; min-width: 0; padding: 13px; text-align: left; border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 7%, transparent); border-radius: 18px; background: color-mix(in srgb, var(--primary-text-color, #212121) 5%, transparent); cursor: pointer; transition: background .35s, border-color .35s, scale .15s, box-shadow .35s; }
.pn-tile:hover { background: color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent); }
.pn-tile:focus-visible, .pn-cam:focus-visible, .pn-tabs button:focus-visible, .hud-out:focus-visible { outline: 2px solid var(--primary-color, #4fa8ff); outline-offset: -2px; }
.pn-ic { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; margin-bottom: 7px; background: color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent); transition: background .35s, color .35s; --mdc-icon-size: 20px; }
.pn-text { position: relative; display: grid; gap: 2px; max-width: 100%; min-width: 0; }
.pn-text b { max-width: 100%; font-size: 14px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pn-text small { max-width: 100%; font-size: 12px; opacity: .6; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-variant-numeric: tabular-nums; }
.pn-tile.on { border-color: color-mix(in srgb, var(--accent) 45%, transparent); background: color-mix(in srgb, var(--accent) 15%, transparent); box-shadow: 0 0 24px -8px var(--accent); }
.pn-tile.on .pn-ic { background: var(--accent); color: #14161a; }
.pn-tile.dead { opacity: .5; }
.pn-head { display: flex; align-items: center; gap: 10px; }
.pn-head div { display: grid; min-width: 0; }
.pn-head b { font-size: 18px; font-weight: 600; }
.pn-head small { font-size: 12.5px; opacity: .6; }
.pn-back { width: 40px; height: 40px; flex: none; border: 0; border-radius: 50%; display: grid; place-items: center; cursor: pointer; background: color-mix(in srgb, var(--primary-text-color, #212121) 8%, transparent); --mdc-icon-size: 20px; }
.pn-empty { display: grid; justify-items: start; gap: 10px; padding: 16px; border-radius: 18px; font-size: 13px; line-height: 1.45; border: 1px dashed color-mix(in srgb, var(--primary-text-color, #212121) 18%, transparent); }
.pn-empty span { opacity: .7; }
.pn-empty button { border: 0; border-radius: 999px; padding: 9px 16px; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--primary-color, #4fa8ff); color: var(--text-primary-color, #fff); }
.pn-cams { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
.pn-cam { position: relative; aspect-ratio: 16 / 9; padding: 0; border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent); border-radius: 18px; overflow: hidden; background: #000; color: #fff; cursor: pointer; transition: border-color .3s, box-shadow .3s, scale .15s; }
.pn-cam img { width: 100%; height: 100%; object-fit: cover; display: block; transition: scale .6s; }
.pn-cam:hover img { scale: 1.05; }
.pn-cam.on { border-color: #4fd8ff; box-shadow: 0 0 26px -6px #4fd8ff; }
.pn-cap { position: absolute; inset: auto 0 0 0; display: grid; grid-template-columns: auto 1fr; align-items: center; column-gap: 8px; padding: 26px 12px 10px; text-align: left; background: linear-gradient(transparent, rgba(0,0,0,.78)); }
.pn-cap b { font-size: 13.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pn-cap small { grid-column: 2; font-size: 11.5px; opacity: .75; }
.pn-live { width: 8px; height: 8px; border-radius: 50%; background: #ef5350; }
.hud { position: absolute; inset: 22px; z-index: 5; pointer-events: none; animation: nv-fade .6s .7s backwards; }
.hud i { position: absolute; width: 34px; height: 34px; border: 2px solid rgba(139,230,255,.75); }
.hud i:nth-child(1) { left: 0; top: 0; border-width: 2px 0 0 2px; }
.hud i:nth-child(2) { right: 0; top: 0; border-width: 2px 2px 0 0; }
.hud i:nth-child(3) { left: 0; bottom: 0; border-width: 0 0 2px 2px; }
.hud i:nth-child(4) { right: 0; bottom: 0; border-width: 0 2px 2px 0; }
.loader { display: grid; justify-items: center; gap: 14px; font-size: 13px; }
.loader path { stroke-dasharray: 170; animation: nv-draw 2.4s ease-in-out infinite alternate; }
@keyframes nv-draw { from { stroke-dashoffset: 170; } to { stroke-dashoffset: 0; } }
.hud-live { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; animation: nv-fade .8s; }
.hud-mix { position: absolute; left: 50%; bottom: 10px; transform: translateX(-50%); pointer-events: auto; display: flex; align-items: center; gap: 10px; padding: 8px 16px; border-radius: 999px; font-size: 12px; font-weight: 600; color: #b9f0ff; background: rgba(8,18,24,.75); }
.hud-mix input { width: 150px; accent-color: #4fd8ff; }
.hud-name { position: absolute; left: 18px; top: 22px; font-size: 13px; letter-spacing: .04em; color: #b9f0ff; text-shadow: 0 1px 6px #000; }
.hud-out { position: absolute; left: 50%; top: 14px; transform: translateX(-50%); pointer-events: auto; min-height: 40px; padding: 0 18px; border: 0; border-radius: 999px; font-size: 13px; font-weight: 600; cursor: pointer; background: rgba(8,18,24,.75); color: #b9f0ff; }
.pov-in .pins, .pov-in .readouts, .pov-in .shortcuts, .pov-in .tools, .pov-in .hint, .pov-in .head, .pov-in .notes { opacity: 0; pointer-events: none; transition: opacity .4s; }
.pov-in .head > *, .pov-in .pins * { pointer-events: none !important; }
.pov-in .panel { opacity: 0; translate: 0 40px; pointer-events: none; }
.pov-in .panel[data-mode="dock"] { translate: -60px 0; }
.pov-in canvas { cursor: default; }
.editing .panel { opacity: 0; pointer-events: none; }
.has-panel .tools { bottom: calc(14px + var(--inset-b, 0px)); transition: bottom .38s cubic-bezier(.2,.9,.25,1); }
.has-panel .notes { display: none; }
.has-panel .hint { left: calc(16px + var(--inset-l, 0px)); bottom: calc(12px + var(--inset-b, 0px)); }
.has-panel .shortcuts { left: auto; right: 14px; top: auto; bottom: calc(150px + var(--inset-b, 0px)); transform: none; transition: bottom .38s cubic-bezier(.2,.9,.25,1), opacity .4s; }
.has-panel .video { left: auto; right: 16px; bottom: auto; top: 76px; transform: none; width: min(420px, calc(100% - 32px)); }
.has-panel.pov-in .video { top: auto; bottom: 36px; right: 36px; width: min(260px, 46%); }
.has-panel.pov-in .vd-more { display: none; }
@container nv (max-width: 899px) {
  .fill .head { padding: 12px 14px; }
  .fill .floors button { padding: 7px 11px; }
  .has-panel .tools { grid-template-columns: 40px; right: 12px; }
  .has-panel .tools button { width: 40px; height: 40px; border-radius: 13px; }
  .has-panel .shortcuts { right: auto; left: 10px; bottom: calc(10px + var(--inset-b, 0px)); gap: 4px; }
  .has-panel .hint { display: none; }
  .has-panel .readouts { top: 66px; gap: 6px; }
  .has-panel .readouts button { font-size: 15px; --mdc-icon-size: 16px; }
  .has-panel .video { right: 12px; left: 12px; width: auto; max-width: 460px; top: 66px; }
  .has-panel.pov-in .video { opacity: 0; pointer-events: none; }
  .hud-name { top: 64px; left: 10px; right: 10px; text-align: center; }
  .pn-grid { grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); }
  .pn-tile { justify-items: center; text-align: center; padding: 12px 8px; }
}
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
ha-card.fill, ha-card.has-panel { container: nv / inline-size; }
ha-card.fill { border: 0; border-radius: 0; box-shadow: none; position: relative; height: calc(100vh - var(--header-height, 56px)); height: calc(100dvh - var(--header-height, 56px)); min-height: 320px; }
.fill .head { position: absolute; inset: 0 0 auto 0; z-index: 4; pointer-events: none; }
.fill .head > * { pointer-events: auto; }
.fill .readouts, .fill .summary { top: 56px; }
.fill.has-panel .readouts { top: 82px; right: 18px; }
ha-card.black { --card-background-color: #0e0f12; --primary-text-color: #e4e6ea; --secondary-text-color: #8b9099; --secondary-background-color: #1c1e23; --divider-color: #2b2e35; background: #000; }
.black .pin { background: rgba(20,22,26,.55); border-color: rgba(255,255,255,.28); color: #c6cad1; box-shadow: none; }
.black .pin[data-status="on"] { background: var(--accent); color: #fff; }
.black .pin.alerting { background: #e53935; }
.black .pin.ringing { background: #1e88e5; }
.black .tools button, .black .summary { box-shadow: none; }
.black .tools button { opacity: .7; }
.black .tools button:hover, .black .tools button:focus-visible { opacity: 1; }
.black .sec .chip.ok { color: #7bd17f; }
.black .sec .chip.warn { color: #ffb74d; }
.black .sec .chip.info { color: #d6a3e0; }
.notes:not(:empty) ~ .hint { display: none; }
.nv-alert { --nv-alert: var(--info-color, #039be5); pointer-events: auto; position: relative; display: flex; align-items: center; gap: 8px; padding: 8px 8px 8px 14px; border-radius: 8px; font-size: 13px; line-height: 1.35; color: var(--primary-text-color, #212121); background: color-mix(in srgb, var(--nv-alert) 14%, var(--card-background-color, #fff)); box-shadow: 0 1px 4px rgba(0,0,0,.12); overflow: hidden; }
.nv-alert::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--nv-alert); }
.nv-alert.warning { --nv-alert: var(--warning-color, #ffa600); }
.nv-alert.error { --nv-alert: var(--error-color, #db4437); }
.nv-text { flex: 1; display: grid; gap: 3px; min-width: 0; }
.nv-text b { font-weight: 600; font-size: 14px; }
.nv-text small { color: var(--secondary-text-color, #727272); font-size: 11.5px; overflow-wrap: anywhere; }
.nv-alert button { flex: none; border: 0; border-radius: 6px; padding: 5px 10px; background: transparent; color: var(--nv-alert); font-weight: 600; cursor: pointer; }
.nv-alert button:hover { background: color-mix(in srgb, var(--nv-alert) 14%, transparent); }
.nv-alert .nv-x { padding: 3px; display: grid; place-items: center; color: var(--secondary-text-color, #727272); }
.nv-alert .nv-x svg { width: 16px; height: 16px; }
/* ---- the full-screen dashboard: glass over the sky ---- */
ha-card { --nv-cyan: #4fd8ff; --nv-glass: color-mix(in srgb, var(--card-background-color, #fff) 86%, transparent); --nv-line: color-mix(in srgb, var(--primary-text-color, #212121) 10%, transparent); }
ha-card.black { --nv-glass: rgba(12,16,24,.8); --nv-line: rgba(255,255,255,.08); }
.fill .floors, .fill .wx, .has-panel .readouts button, .has-panel .shortcuts button, .has-panel .tools button, .panel, .pn-seg { background: var(--nv-glass); border: 1px solid var(--nv-line); box-shadow: inset 0 1px 0 rgba(255,255,255,.06), 0 8px 32px -12px rgba(0,0,0,.45); }
.fill .floors button { min-height: 38px; padding: 8px 16px; font-size: 13px; font-weight: 500; letter-spacing: .02em; }
.black.fill .floors button[aria-selected="true"], .black .pn-seg [aria-checked="true"] { background: rgba(79,216,255,.16); color: #c4f3ff; border-color: transparent; box-shadow: inset 0 0 0 1px rgba(79,216,255,.45), 0 0 18px -6px var(--nv-cyan); }
.has-panel .readouts { gap: 8px; }
.has-panel .readouts button { opacity: 1; gap: 11px; padding: 8px 16px 8px 10px; border-radius: 16px; font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; --mdc-icon-size: 20px; }
.has-panel .readouts button ha-icon { width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: color-mix(in srgb, var(--primary-text-color, #212121) 9%, transparent); }
.black.has-panel .readouts button ha-icon { color: #9be9ff; background: rgba(79,216,255,.12); }
.has-panel .readouts .rd-t small { display: block; font-size: 10.5px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; opacity: .55; }
.has-panel .readouts button.dead { opacity: .45; }
.has-panel .shortcuts button { width: 52px; height: 52px; border-radius: 18px; opacity: 1; --mdc-icon-size: 24px; }
.has-panel .shortcuts button:hover, .has-panel .shortcuts button:focus-visible { background: color-mix(in srgb, var(--nv-cyan) 18%, var(--nv-glass)); }
.has-panel .tools { gap: 6px; grid-template-columns: repeat(2, 44px); }
.has-panel .tools button { width: 44px; height: 44px; border-radius: 14px; opacity: 1; }
.black.has-panel .tools button[aria-pressed="true"] { background: rgba(79,216,255,.22); color: #c4f3ff; }
.fill .panel[data-mode="dock"] { top: calc(var(--head-h, 88px) - 2px); width: 360px; border-radius: 28px; }
.pn-tabs button { font-size: 14px; letter-spacing: .01em; }
.black .pn-line { background: var(--nv-cyan); box-shadow: 0 0 12px var(--nv-cyan); }
.pn-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 34px; }
.pn-bar > span { font-size: 11px; font-weight: 600; letter-spacing: .16em; text-transform: uppercase; opacity: .55; }
.pn-seg { display: inline-flex; padding: 3px; border-radius: 12px; box-shadow: none; }
.pn-seg button { width: 36px; height: 30px; border: 0; border-radius: 9px; display: grid; place-items: center; background: none; cursor: pointer; opacity: .6; --mdc-icon-size: 18px; transition: background .25s, opacity .25s, color .25s; }
.pn-seg button[aria-checked="true"] { opacity: 1; background: color-mix(in srgb, var(--primary-text-color, #212121) 12%, transparent); }
.pn-seg button:focus-visible { outline: 2px solid var(--primary-color, #4fa8ff); outline-offset: -2px; }
.pn-tile, .pn-row { overflow: hidden; }
.black .pn-tile, .black .pn-row { background: rgba(255,255,255,.035); border-color: rgba(255,255,255,.07); }
.black .pn-tile:hover, .black .pn-row:hover { background: rgba(255,255,255,.07); }
.pn-tile .pn-ic, .pn-row .pn-ic { position: relative; }
.pn-tile.on, .pn-row.on { background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 22%, transparent), color-mix(in srgb, var(--accent) 6%, transparent)); border-color: color-mix(in srgb, var(--accent) 50%, transparent); box-shadow: 0 0 28px -10px var(--accent), inset 0 1px 0 color-mix(in srgb, var(--accent) 30%, transparent); }
.pn-tile.on .pn-ic, .pn-row.on .pn-ic { background: var(--accent); color: #101318; box-shadow: 0 0 16px -2px var(--accent); }
/* a dimmable light shows its brightness as a fill; drag across to change it */
.dim::before { content: ""; position: absolute; inset: 0 auto 0 0; width: calc(var(--lvl, 0) * 100%); background: linear-gradient(90deg, color-mix(in srgb, var(--accent) 26%, transparent), color-mix(in srgb, var(--accent) 12%, transparent)); border-right: 1px solid color-mix(in srgb, var(--accent) 55%, transparent); transition: width .35s cubic-bezier(.2,.9,.25,1); pointer-events: none; }
.dim:not(.on)::before { opacity: 0; }
.dim.dimming::before { transition: none; }
.dim { touch-action: pan-y; }
.pn-list { display: grid; gap: 6px; }
.pn-row { --accent: #7cc4ff; position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 12px; min-height: 60px; padding: 9px 12px 9px 10px; text-align: left; border: 1px solid color-mix(in srgb, var(--primary-text-color, #212121) 7%, transparent); border-radius: 18px; background: color-mix(in srgb, var(--primary-text-color, #212121) 5%, transparent); cursor: pointer; transition: background .35s, border-color .35s, box-shadow .35s, scale .15s; }
.pn-row:active { scale: .98; }
.pn-row .pn-ic { width: 40px; height: 40px; margin: 0; }
.pn-row .pn-text b { font-size: 14.5px; }
.pn-row > ha-icon { opacity: .4; --mdc-icon-size: 20px; }
.pn-row.dead { opacity: .5; }
.pn-row:focus-visible { outline: 2px solid var(--primary-color, #4fa8ff); outline-offset: -2px; }
.pn-switch { position: relative; width: 46px; height: 28px; border-radius: 14px; background: color-mix(in srgb, var(--primary-text-color, #212121) 16%, transparent); transition: background .3s, box-shadow .3s; }
.pn-switch::after { content: ""; position: absolute; left: 3px; top: 3px; width: 22px; height: 22px; border-radius: 50%; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.35); transition: translate .3s cubic-bezier(.3,1.4,.5,1); }
.pn-row.on .pn-switch { background: var(--accent); box-shadow: 0 0 14px -3px var(--accent); }
.pn-row.on .pn-switch::after { translate: 18px 0; }
.pn-page.enter .pn-row { animation: nv-in .42s calc(var(--i) * 22ms) cubic-bezier(.2,.9,.3,1) backwards; }
.pn-noimg { position: absolute; inset: 0; background: radial-gradient(circle at 30% 30%, #1d2a36, #07090c); }
.pn-cams.list { grid-template-columns: 1fr; gap: 8px; }
.pn-cams.list .pn-cam { aspect-ratio: auto; height: 78px; display: grid; grid-template-columns: 132px 1fr; color: inherit; background: color-mix(in srgb, var(--primary-text-color, #212121) 5%, transparent); }
.pn-cams.list .pn-cam img, .pn-cams.list .pn-noimg { position: static; width: 132px; height: 78px; }
.pn-cams.list .pn-cap { position: static; padding: 0 14px; background: none; align-content: center; }
.video { width: min(480px, calc(100% - 32px)); border: 1px solid rgba(139,230,255,.16); }
.has-panel .video { width: min(480px, calc(100% - 32px)); }
.vd-body { position: relative; }
.vd-ptz { width: auto !important; display: flex !important; align-items: center; gap: 6px; padding: 0 12px 0 10px; font-size: 12px; font-weight: 600; letter-spacing: .02em; }
.vd-ptz svg { width: 18px; height: 18px; }
.vd-ptz[aria-pressed="true"] { background: rgba(79,216,255,.18) !important; color: #8be6ff; }
.ptz { position: absolute; right: 12px; bottom: 12px; z-index: 2; display: flex; align-items: center; gap: 10px; pointer-events: none; animation: nv-fade .3s; }
.ptz[hidden] { display: none; }
.ptz > * { pointer-events: auto; }
.ptz-ring { position: relative; width: 124px; height: 124px; border-radius: 50%; background: rgba(6,12,18,.78); border: 1px solid rgba(139,230,255,.32); box-shadow: 0 0 0 5px rgba(79,216,255,.06), inset 0 0 26px rgba(79,216,255,.14); }
.ptz button { border: 0; display: grid; place-items: center; cursor: pointer; color: #c4f3ff; background: none; touch-action: none; -webkit-user-select: none; user-select: none; transition: background .2s, color .2s, scale .12s; }
.ptz-ring button { position: absolute; width: 42px; height: 42px; border-radius: 50%; }
.ptz-up { left: 41px; top: 2px; }
.ptz-down { left: 41px; bottom: 2px; }
.ptz-left { left: 2px; top: 41px; }
.ptz-right { right: 2px; top: 41px; }
.ptz-zoom { display: grid; gap: 8px; }
.ptz-zoom button { width: 42px; height: 42px; border-radius: 14px; background: rgba(6,12,18,.78); border: 1px solid rgba(139,230,255,.32); }
.ptz button:hover { background: rgba(79,216,255,.16); }
.ptz button:active, .ptz[data-moving="up"] .ptz-up, .ptz[data-moving="down"] .ptz-down, .ptz[data-moving="left"] .ptz-left, .ptz[data-moving="right"] .ptz-right, .ptz[data-moving="in"] .ptz-in, .ptz[data-moving="out"] .ptz-out { background: rgba(79,216,255,.34); color: #fff; scale: .94; }
.ptz button:focus-visible { outline: 2px solid var(--nv-cyan); outline-offset: 1px; }
.ptz-dot { position: absolute; left: 50%; top: 50%; width: 12px; height: 12px; margin: -6px; border-radius: 50%; border: 2px solid rgba(139,230,255,.6); transition: background .2s, box-shadow .2s; }
.ptz[data-moving] .ptz-dot { background: var(--nv-cyan); box-shadow: 0 0 12px var(--nv-cyan); }
.ptz-def { display: grid; gap: 8px; }
.ptz-def button { display: flex !important; align-items: center; gap: 6px; height: 34px; padding: 0 12px 0 9px; border-radius: 12px; font-size: 12px; font-weight: 600; white-space: nowrap; background: rgba(6,12,18,.78); border: 1px solid rgba(139,230,255,.32); }
.ptz[data-homing] .ptz-home, .ptz[data-align] .ptz-align { background: rgba(79,216,255,.34); color: #fff; }
.ptz[data-align] .ptz-ring, .ptz[data-align] .ptz-zoom button { border-color: #ffb547; box-shadow: 0 0 0 5px rgba(255,181,71,.14), inset 0 0 26px rgba(255,181,71,.16); color: #ffd79a; }
.ptz[data-align] .ptz-align { background: rgba(255,181,71,.3); border-color: #ffb547; }
.ptz-note { position: absolute; right: 0; bottom: calc(100% + 8px); max-width: 260px; padding: 7px 10px; border-radius: 9px; font-size: 12px; line-height: 1.35; color: #fff; background: rgba(0,0,0,.8); opacity: 0; transition: opacity .3s; pointer-events: none; }
.ptz-note.on { opacity: 1; }
@container nv (max-width: 899px) {
  .fill .hero { max-width: calc(100% - 150px); }
  .greet { font-size: 10.5px; letter-spacing: .2em; }
  .clock b { font-size: clamp(46px, 15cqw, 72px); }
  .clock small { font-size: 13.5px; margin-top: 6px; }
  .wx { margin-top: 10px; padding: 6px 12px 6px 9px; font-size: 12.5px; --mdc-icon-size: 18px; }
  .wx b { font-size: 15px; }
  .fill .floors button { min-height: 34px; padding: 6px 11px; font-size: 12px; }
  .fill.has-panel .readouts { top: calc(var(--head-h, 88px) - 8px); left: 14px; right: 14px; display: flex; flex-wrap: wrap; gap: 6px; }
  .has-panel .readouts button { padding: 5px 11px 5px 6px; font-size: 14px; gap: 7px; border-radius: 13px; --mdc-icon-size: 15px; }
  .has-panel .readouts button ha-icon { width: 26px; height: 26px; }
  .has-panel .readouts .rd-t small { font-size: 9px; }
  .readouts .people { justify-content: flex-start; }
  .readouts .people .pp { width: 34px; height: 34px; font-size: 12px; }
  .has-panel .shortcuts button { width: 46px; height: 46px; border-radius: 15px; }
  .has-panel .tools { grid-template-columns: 44px; }
  .ptz-ring { width: 108px; height: 108px; }
  .ptz-ring button { width: 36px; height: 36px; }
  .ptz-up, .ptz-down { left: 36px; }
  .ptz-left, .ptz-right { top: 36px; }
  .ptz-zoom button { width: 36px; height: 36px; }
}
@media (max-height: 720px) {
  .fill .clock b { font-size: clamp(48px, 6cqw, 80px); }
  .fill .wx { margin-top: 8px; }
}
.msg[hidden], .plan[hidden], .tip[hidden], .pin[hidden], .popover[hidden], .banner[hidden], .picker[hidden], .pk-error[hidden], .settings[hidden], .video[hidden], .hud[hidden], .hud-live[hidden] { display: none; }
`;customElements.get("nuvie-home-card")||customElements.define("nuvie-home-card",Fl);customElements.get("nuvie-plan-card")||customElements.define("nuvie-plan-card",Mu);window.customCards=window.customCards??[];var nm="https://github.com/Peter-K-Joseph/nuvie-home-assistant";window.customCards.some(s=>s.type==="nuvie-home-card")||window.customCards.push({type:"nuvie-home-card",name:"Nuvie home (3D)",description:"Your Nuvie plan in 3D with every linked device live on it.",preview:!1,documentationURL:nm});window.customCards.some(s=>s.type==="nuvie-plan-card")||window.customCards.push({type:"nuvie-plan-card",name:"Nuvie floor plan (2D)",description:"Your Nuvie floor plan with every linked device live on it: tap to switch, rooms light up. Light enough for wall tablets.",preview:!0,documentationURL:nm});export{_b as rankEntities};
