(()=>{var h3=Object.defineProperty;var St=(s,e)=>()=>(s&&(e=s(s=0)),e);var S0=(s,e)=>{for(var t in e)h3(s,t,{get:e[t],enumerable:!0})};var _t,Re=St(()=>{_t={parts:[{url:"media/scene-f32b86bd2c23.bin",size:1631916,entries:[["snow_01_nor_gl",1631916]]},{url:"media/scene-75d4492b4ddf.bin",size:1458444,entries:[["twig",825818],["snow_02_nor_gl",275772],["rooms",173062],["wood_table_001_diff",118874],["snow_02_diff",64918]]},{url:"media/scene-dbfe6ef953e6.bin",size:1467132,entries:[["branches",783732],["brick_pavement_02_diff",289430],["snow_01_disp",191610],["bark_willow_diff",140938],["belfast_sunset_puresky",61422]]},{url:"media/scene-45b27023d58c.bin",size:1488954,entries:[["tendrils",656468],["granite_tile_03_diff",293914],["red_brick_03_diff",273800],["wood_planks_grey_diff",141838],["concrete_tile_facade_diff",75202],["marble_01_diff",47732]]},{url:"media/scene-062a211727f8.bin",size:1489172,entries:[["asphalt_snow_diff",404264],["terrazzo_tiles_diff",345402],["snow_01_diff",292688],["snow_05_diff",233738],["granite_tile_diff",95042],["fir_tree_01_twig_alpha",73698],["fir_tree_01_twig_diff",44340]]}],compact:[{url:"media/scene-e0f591d52fc0.bin",size:615960,entries:[["twig",390488],["snow_01_disp",74356],["terrazzo_tiles_diff",72424],["bark_willow_diff",28612],["wood_planks_grey_diff",27228],["granite_tile_diff",13910],["marble_01_diff",8942]]},{url:"media/scene-eb4980753ba4.bin",size:615480,entries:[["branches",378230],["rooms",90168],["granite_tile_03_diff",65792],["red_brick_03_diff",48462],["fir_tree_01_twig_alpha",25388],["concrete_tile_facade_diff",7440]]},{url:"media/scene-61102d5ef666.bin",size:613668,entries:[["snow_01_nor_gl",377940],["asphalt_snow_diff",90652],["belfast_sunset_puresky",61422],["snow_05_diff",58288],["fir_tree_01_twig_diff",15698],["snow_02_diff",9668]]},{url:"media/scene-c31a7f42e2ad.bin",size:609222,entries:[["tendrils",320454],["snow_01_diff",152906],["brick_pavement_02_diff",59490],["snow_02_nor_gl",54434],["wood_table_001_diff",21938]]}],first:[{url:"media/scene-1c74c64e9382.bin",size:275586,entries:[["twig",51576],["branches",48818],["tendrils",45130],["snow_01_nor_gl",32946],["belfast_sunset_puresky",14546],["rooms",11838],["snow_01_disp",10962],["snow_01_diff",9378],["asphalt_snow_diff",8874],["snow_05_diff",8236],["red_brick_03_diff",5116],["fir_tree_01_twig_alpha",4272],["granite_tile_03_diff",3804],["brick_pavement_02_diff",3144],["terrazzo_tiles_diff",2816],["fir_tree_01_twig_diff",2612],["bark_willow_diff",2556],["snow_02_nor_gl",2390],["wood_planks_grey_diff",2304],["wood_table_001_diff",1338],["snow_02_diff",1046],["marble_01_diff",846],["granite_tile_diff",834],["concrete_tile_facade_diff",204]]}],album:["media/album-1-b4c3b3cb1f8a.webp","media/album-2-3c43b50337e0.webp","media/album-3-fcbae18e595a.webp"],sounds:{steps:"media/steps-19f0d36f87f6.mp3",trees:"media/trees-6e8c3ddac9c6.mp3"}}});function gi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Ze(s,e,t){return Math.max(e,Math.min(t,s))}function om(s,e){return(s%e+e)%e}function f3(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function d3(s,e,t){return s!==e?(t-s)/(e-s):0}function ol(s,e,t){return(1-t)*s+t*e}function p3(s,e,t,n){return ol(s,e,1-Math.exp(-t*n))}function m3(s,e=1){return e-Math.abs(om(s,e*2)-e)}function g3(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function x3(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function _3(s,e){return s+Math.floor(Math.random()*(e-s+1))}function v3(s,e){return s+Math.random()*(e-s)}function y3(s){return s*(.5-Math.random())}function M3(s){s!==void 0&&(w0=s);let e=w0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b3(s){return s*Cr}function S3(s){return s*Ir}function w3(s){return(s&s-1)===0&&s!==0}function T3(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function E3(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function A3(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function rt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function am(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function No(s,e){return new C3[s](e)}function Ho(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lm(){let s=Ho("canvas");return s.style.display="block",s}function Go(s){s in E0||(E0[s]=!0,console.warn(s))}function xg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function R3(){let s={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(i.r=Fo(i.r),i.g=Fo(i.g),i.b=Fo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===as?ko:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Go("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Go("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Js]:{primaries:e,whitePoint:n,transfer:ko,toXYZ:A0,fromXYZ:C0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:A0,fromXYZ:C0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),s}function _s(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function yd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function bd(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){gr.fromArray(s,r);let a=i.x*Math.abs(gr.x)+i.y*Math.abs(gr.y)+i.z*Math.abs(gr.z),l=e.dot(gr),c=t.dot(gr),h=n.dot(gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Nd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function k3(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function ei(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ze(s,-65504,65504),gs.floatView[0]=s;let e=gs.uint32View[0],t=e>>23&511;return gs.baseTable[t]+((e&8388607)>>gs.shiftTable[t])}function il(s){let e=s>>10;return gs.uint32View[0]=gs.mantissaTable[gs.offsetTable[e]+(s&1023)]+gs.exponentTable[e],gs.floatView[0]}function G3(s,e,t,n,i,r,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===es,a),l===null)return null;Zh.copy(a),Zh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Zh);return c<t.near||c>t.far?null:{distance:c,point:Zh.clone(),object:s}}function Jh(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Wh),s.getVertexPosition(l,Xh),s.getVertexPosition(c,qh);let h=G3(s,e,t,n,Wh,Xh,qh,z0);if(h){let u=new P;Bi.getBarycoord(z0,Wh,Xh,qh,u),i&&(h.uv=Bi.getInterpolatedAttribute(i,a,l,c,u,new j)),r&&(h.uv1=Bi.getInterpolatedAttribute(r,a,l,c,u,new j)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Bi.getNormal(Wh,Xh,qh,f.normal),h.face=f,h.barycoord=u}return h}function $r(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Dn(s){let e={};for(let t=0;t<s.length;t++){let n=$r(s[t]);for(let i in n)e[i]=n[i]}return e}function W3(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function cm(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}function jh(s,e,t,n,i,r){Po.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?($a.x=r*Po.x-i*Po.y,$a.y=i*Po.x+r*Po.y):$a.copy(Po),s.copy(e),s.x+=$a.x,s.y+=$a.y,s.applyMatrix4(vg)}function Hd(s,e){return s-e}function e_(s,e){return s.z-e.z}function t_(s,e){return e.z-s.z}function r_(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function yr(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}function ou(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Lu.fromBufferAttribute(a,i),Uu.fromBufferAttribute(a,r),t.distanceSqToSegment(Lu,Uu,Wd,n1)>n)return;Wd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Wd);if(!(c<e.near||c>e.far))return{distance:c,point:n1.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function o1(s,e,t,n,i,r,o){let a=ip.distanceSqToPoint(s);if(a<t){let l=new P;ip.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function um(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}function a1(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function o_(s,e){let t=1-s;return t*t*e}function a_(s,e){return 2*(1-s)*s*e}function l_(s,e){return s*s*e}function al(s,e,t,n){return o_(s,e)+a_(s,t)+l_(s,n)}function c_(s,e){let t=1-s;return t*t*t*e}function h_(s,e){let t=1-s;return 3*t*t*s*e}function u_(s,e){return 3*(1-s)*s*s*e}function f_(s,e){return s*s*s*e}function ll(s,e,t,n,i){return c_(s,e)+h_(s,t)+u_(s,n)+f_(s,i)}function d_(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=yg(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=__(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ul(r,o,t,a,l,c,0),o}function yg(s,e,t,n,i){let r;if(i===R_(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=l1(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=l1(o/n|0,s[o],s[o+1],r);return r&&ia(r,r.next)&&(Fl(r),r=r.next),r}function Vr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ia(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Fl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ul(s,e,t,n,i,r,o){if(!s)return;!o&&r&&S_(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?m_(s,n,i,r):p_(s)){e.push(l.i,s.i,c.i),Fl(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=g_(Vr(s),e),Ul(s,e,t,n,i,r,2)):o===2&&x_(s,e,t,n,i,r):Ul(Vr(s),e,t,n,i,r,1);break}}}function p_(s){let e=s.prev,t=s,n=s.next;if(Gt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&sl(i,a,r,l,o,c,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function m_(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Gt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),m=sp(d,p,e,t,n),v=sp(x,g,e,t,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&sl(a,h,l,u,c,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&sl(a,h,l,u,c,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&sl(a,h,l,u,c,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&sl(a,h,l,u,c,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function g_(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ia(n,i)&&bg(n,t,t.next,i)&&Nl(n,i)&&Nl(i,n)&&(e.push(n.i,t.i,i.i),Fl(t),Fl(t.next),t=s=i),t=t.next}while(t!==s);return Vr(t)}function x_(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E_(o,a)){let l=Sg(o,a);o=Vr(o,o.next),l=Vr(l,l.next),Ul(o,e,t,n,i,r,0),Ul(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function __(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=yg(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(T_(c))}i.sort(v_);for(let r=0;r<i.length;r++)t=y_(i[r],t);return t}function v_(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function y_(s,e){let t=M_(s,e);if(!t)return e;let n=Sg(t,s);return Vr(n,n.next),Vr(t,t.next)}function M_(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(ia(s,t))return t;do{if(ia(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Mg(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Nl(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&b_(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function b_(s,e){return Gt(s.prev,s,e.prev)<0&&Gt(e.next,s,s.next)<0}function S_(s,e,t,n){let i=s;do i.z===0&&(i.z=sp(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,w_(i)}function w_(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function sp(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function T_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Mg(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function sl(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Mg(s,e,t,n,i,r,o,a)}function E_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!A_(s,e)&&(Nl(s,e)&&Nl(e,s)&&C_(s,e)&&(Gt(s.prev,s,e.prev)||Gt(s,e.prev,e))||ia(s,e)&&Gt(s.prev,s,s.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ia(s,e){return s.x===e.x&&s.y===e.y}function bg(s,e,t,n){let i=pu(Gt(s,e,t)),r=pu(Gt(s,e,n)),o=pu(Gt(t,n,s)),a=pu(Gt(t,n,e));return!!(i!==r&&o!==a||i===0&&du(s,t,e)||r===0&&du(s,n,e)||o===0&&du(t,s,n)||a===0&&du(t,e,n))}function du(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function pu(s){return s>0?1:s<0?-1:0}function A_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&bg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Nl(s,e){return Gt(s.prev,s,s.next)<0?Gt(s,e,s.next)>=0&&Gt(s,s.prev,e)>=0:Gt(s,e,s.prev)<0||Gt(s,s.next,e)<0}function C_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Sg(s,e){let t=rp(s.i,s.x,s.y),n=rp(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function l1(s,e,t,n){let i=rp(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function rp(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R_(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function c1(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function h1(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function I_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function D_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}function u1(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}function Ar(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function wg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Tg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ap(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function fm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function L_(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<t||p>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=Ar(u,c.times.constructor),c.values=Ar(f,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function U_(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===a.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=a.times.length-1,x;if(r<=a.times[0]){let m=h,v=u-h;x=a.values.slice(m,v)}else if(r>=a.times[p]){let m=p*u+h,v=m+u-h;x=a.values.slice(m,v)}else{let m=a.createInterpolant(),v=h,_=u-h;m.evaluate(r),x=m.resultBuffer.slice(v,_)}l==="quaternion"&&new vn().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let m=0;m<g;++m){let v=m*d+f;if(l==="quaternion")vn.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v);else{let _=d-f*2;for(let y=0;y<_;++y)c.values[v+y]-=x[y]}}}return s.blendMode=Vf,s}function N_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ir;case"vector":case"vector2":case"vector3":case"vector4":return rr;case"color":return ca;case"quaternion":return sr;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function F_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=N_(s.type);if(s.times===void 0){let t=[],n=[];fm(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}function b1(s,e){return s.distance-e.distance}function dp(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)dp(r[o],e,t,!0)}}function $_(){this._document.hidden===!1&&this.reset()}function Eg(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...Eg(s.children[t]));return e}function Zt(s,e,t,n,i,r,o){vu.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let l=t.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],vu.x,vu.y,vu.z)}}function ev(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function tv(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function nv(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Wf(s,e,t,n){let i=iv(n);switch(t){case Bf:return s*e;case Jr:return s*e/i.components*i.byteLength;case _a:return s*e/i.components*i.byteLength;case kf:return s*e*2/i.components*i.byteLength;case Dc:return s*e*2/i.components*i.byteLength;case zf:return s*e*3/i.components*i.byteLength;case sn:return s*e*4/i.components*i.byteLength;case Lc:return s*e*4/i.components*i.byteLength;case va:case ya:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nc:case Oc:return Math.max(s,16)*Math.max(e,8)/4;case Uc:case Fc:return Math.max(s,8)*Math.max(e,8)/2;case Bc:case zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case qc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case th:case nh:case ih:return Math.ceil(s/4)*Math.ceil(e/4)*16;case sh:case rh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case oh:case ah:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iv(s){switch(s){case si:case Uf:return{byteLength:1,components:1};case qr:case Nf:case Rs:return{byteLength:2,components:1};case Pc:case Ic:return{byteLength:2,components:4};case Pi:case Rc:case Mn:return{byteLength:4,components:1};case Ff:case Of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var pp,I1,D1,mp,Rf,gp,L1,U1,Pf,xp,Wi,es,gn,vi,ss,Ys,da,If,Df,_p,vs,vp,yp,Mp,bp,Sp,wp,Tp,Ep,cl,hl,Ap,Cp,Rp,Pp,Ip,Dp,Lp,Up,Np,Mc,bc,Sc,Zs,wc,Tc,Ec,Ac,pa,Fp,Op,rs,Bp,zp,kp,Vp,Hp,Gp,Wp,bu,Xp,Cc,os,Cs,ma,ga,Wr,Ai,In,Oo,Jt,Lf,N1,Xr,F1,Wt,xa,O1,yi,qp,si,Uf,Nf,qr,Rc,Pi,Mn,Rs,Pc,Ic,Yr,Ff,Of,Bf,zf,sn,Rr,Zr,Jr,_a,kf,Dc,B1,Lc,va,ya,Ma,ba,Uc,Nc,Fc,Oc,Bc,zc,kc,Vc,Hc,Gc,Wc,Xc,qc,Yc,Zc,Jc,$c,Kc,jc,Qc,eh,th,nh,ih,sh,rh,oh,ah,Yp,Zp,Jp,Bo,ul,rl,Xs,qs,zo,lh,Vf,z1,k1,V1,$p,Kp,H1,G1,Ps,jp,as,zn,Js,ko,Pt,W1,Ws,X1,q1,Y1,Z1,J1,$1,K1,j1,Q1,eg,tg,ng,ig,Su,Qp,em,tm,Hf,nm,im,sm,rm,Vo,sg,rg,og,ag,lg,cg,hg,ug,fg,Gf,ti,Pr,dg,pg,mg,xi,Cn,w0,Cr,Ir,gg,j,vn,P,_d,T0,tt,vd,C3,E0,A0,C0,mt,mo,fl,P3,zi,I3,Md,$t,vt,Wo,bn,Dr,wu,Lr,Tu,nn,hs,Ui,Uh,go,xo,_o,Os,Bs,mr,Xa,Nh,Fh,gr,D3,qa,Sd,jt,us,wd,Oh,zs,Td,Bh,Ed,ys,qe,vo,Ni,L3,U3,ks,zh,pi,R0,P0,ni,Ur,N3,I0,yo,fs,kh,Ya,F3,O3,D0,L0,U0,N0,B3,Mo,Ad,yt,Fi,ds,Cd,ps,bo,So,F0,Rd,Pd,Id,Dd,Ld,Ud,Bi,_g,Vs,Vh,_e,Rn,z3,rn,Vi,gs,Eu,Kt,Hh,V3,Tt,Au,Cu,Ru,Pu,Xo,Iu,qo,Du,Ce,H3,Ti,Fd,wo,mi,Za,dn,Qe,O0,xr,Gh,B0,Wh,Xh,qh,Od,Yh,z0,Zh,Ut,ts,hm,X3,q3,pn,Nr,Hs,k0,V0,Yt,To,Eo,dl,$s,pl,xs,Y3,Fr,ml,gl,Ms,Or,Bn,Ks,Yo,Ao,Ja,Co,Ro,Po,$a,vg,$h,Ka,Kh,H0,Bd,G0,xl,Qh,W0,_l,X0,q0,Y0,Z3,Z0,eu,zd,J0,kd,vl,Zo,yn,$0,J3,yl,bs,Io,K0,tu,j0,$3,ja,Qa,js,Vd,K3,j3,Oi,_r,Q3,nu,Ss,Ki,ji,Ml,np,Qn,n_,Q0,i_,iu,vr,el,e1,s_,Gd,Pn,su,bl,mn,Lu,Uu,t1,tl,ru,Wd,n1,Hi,i1,s1,_i,Sl,Jo,r1,ip,au,lu,Qs,wl,Nu,Fu,Br,Ou,Bu,$o,er,Ko,Tl,El,ws,tr,Ts,Al,cu,hu,Xd,uu,Cl,ii,zr,Rl,fu,qd,Yd,Zd,Pl,jo,Il,Qo,Dl,ea,ta,na,zu,Ll,kr,Qi,op,Ei,Ol,P_,Bl,zl,sa,Ci,kl,Vl,Es,Hl,Hr,Gl,Wl,Xl,f1,ql,Yl,ra,Zl,Jl,$l,Kl,jl,oa,aa,Ql,ec,ku,nr,tc,la,nc,Vn,ns,ca,ir,ic,sr,is,rr,or,ki,ha,dm,Sn,ms,lp,Ri,Vu,Hu,Do,ar,Gu,Wu,Gr,Gi,sc,Jd,d1,p1,rc,cp,oc,m1,nl,$d,hp,ac,As,up,lc,cc,hc,uc,fc,dc,ua,pc,mc,Xu,O_,g1,x1,Kd,qu,mu,fa,Yu,_1,v1,Mr,Zu,gc,xc,br,jd,B_,Sr,wr,Ju,_c,Tr,y1,z_,Er,$u,Ku,vc,pm,k_,mm,V_,H_,G_,W_,X_,q_,Y_,fp,Rt,ju,yc,Z_,Qu,ef,tf,J_,nf,sf,rf,M1,of,af,lf,cf,hf,S1,uf,w1,gu,Lo,Uo,Qd,K_,j_,ff,T1,df,Gs,xu,ep,pf,mf,Q_,E1,A1,gf,xf,_f,C1,_u,R1,vf,vu,qt,yf,yu,Mf,bf,Sf,P1,Mu,tp,wf,Tf,Ef,Af,Cf,gm=St(()=>{Re();pp="180",I1={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},D1={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mp=0,Rf=1,gp=2,L1=3,U1=0,Pf=1,xp=2,Wi=3,es=0,gn=1,vi=2,ss=0,Ys=1,da=2,If=3,Df=4,_p=5,vs=100,vp=101,yp=102,Mp=103,bp=104,Sp=200,wp=201,Tp=202,Ep=203,cl=204,hl=205,Ap=206,Cp=207,Rp=208,Pp=209,Ip=210,Dp=211,Lp=212,Up=213,Np=214,Mc=0,bc=1,Sc=2,Zs=3,wc=4,Tc=5,Ec=6,Ac=7,pa=0,Fp=1,Op=2,rs=0,Bp=1,zp=2,kp=3,Vp=4,Hp=5,Gp=6,Wp=7,bu="attached",Xp="detached",Cc=300,os=301,Cs=302,ma=303,ga=304,Wr=306,Ai=1e3,In=1001,Oo=1002,Jt=1003,Lf=1004,N1=1004,Xr=1005,F1=1005,Wt=1006,xa=1007,O1=1007,yi=1008,qp=1008,si=1009,Uf=1010,Nf=1011,qr=1012,Rc=1013,Pi=1014,Mn=1015,Rs=1016,Pc=1017,Ic=1018,Yr=1020,Ff=35902,Of=35899,Bf=1021,zf=1022,sn=1023,Rr=1026,Zr=1027,Jr=1028,_a=1029,kf=1030,Dc=1031,B1=1032,Lc=1033,va=33776,ya=33777,Ma=33778,ba=33779,Uc=35840,Nc=35841,Fc=35842,Oc=35843,Bc=36196,zc=37492,kc=37496,Vc=37808,Hc=37809,Gc=37810,Wc=37811,Xc=37812,qc=37813,Yc=37814,Zc=37815,Jc=37816,$c=37817,Kc=37818,jc=37819,Qc=37820,eh=37821,th=36492,nh=36494,ih=36495,sh=36283,rh=36284,oh=36285,ah=36286,Yp=2200,Zp=2201,Jp=2202,Bo=2300,ul=2301,rl=2302,Xs=2400,qs=2401,zo=2402,lh=2500,Vf=2501,z1=0,k1=1,V1=2,$p=3200,Kp=3201,H1=3202,G1=3203,Ps=0,jp=1,as="",zn="srgb",Js="srgb-linear",ko="linear",Pt="srgb",W1=0,Ws=7680,X1=7681,q1=7682,Y1=7683,Z1=34055,J1=34056,$1=5386,K1=512,j1=513,Q1=514,eg=515,tg=516,ng=517,ig=518,Su=519,Qp=512,em=513,tm=514,Hf=515,nm=516,im=517,sm=518,rm=519,Vo=35044,sg=35048,rg=35040,og=35045,ag=35049,lg=35041,cg=35046,hg=35050,ug=35042,fg="100",Gf="300 es",ti=2e3,Pr=2001,dg={COMPUTE:"compute",RENDER:"render"},pg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},mg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],w0=1234567,Cr=Math.PI/180,Ir=180/Math.PI;gg={DEG2RAD:Cr,RAD2DEG:Ir,generateUUID:gi,clamp:Ze,euclideanModulo:om,mapLinear:f3,inverseLerp:d3,lerp:ol,damp:p3,pingpong:m3,smoothstep:g3,smootherstep:x3,randInt:_3,randFloat:v3,randFloatSpread:y3,seededRandom:M3,degToRad:b3,radToDeg:S3,isPowerOfTwo:w3,ceilPowerOfTwo:T3,floorPowerOfTwo:E3,setQuaternionFromProperEuler:A3,normalize:rt,denormalize:kn},j=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let T=Math.sqrt(_),S=Math.atan2(T,m*v);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}let y=a*v;if(l=l*g+f*y,c=c*g+d*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-a*d,e[t+2]=c*p+h*d+a*f-l*u,e[t+3]=h*p-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(T0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(T0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _d.copy(this).projectOnVector(e),this.sub(_d)}reflect(e){return this.sub(_d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_d=new P,T0=new vn,tt=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],v=i[1],_=i[4],y=i[7],T=i[2],S=i[5],C=i[8];return r[0]=o*x+a*v+l*T,r[3]=o*g+a*_+l*S,r[6]=o*m+a*y+l*C,r[1]=c*x+h*v+u*T,r[4]=c*g+h*_+u*S,r[7]=c*m+h*y+u*C,r[2]=f*x+d*v+p*T,r[5]=f*g+d*_+p*S,r[8]=f*m+d*y+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vd.makeScale(e,t)),this}rotate(e){return this.premultiply(vd.makeRotation(-e)),this}translate(e,t){return this.premultiply(vd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vd=new tt;C3={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};E0={};A0=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),C0=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt=R3();fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mo===void 0&&(mo=Ho("canvas")),mo.width=e.width,mo.height=e.height;let i=mo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_s(t[n]/255)*255):t[n]=_s(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P3=0,zi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P3++}),this.uuid=gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(yd(i[o].image)):r.push(yd(i[o]))}else r=yd(i);n.url=r}return t||(e.images[this.uuid]=n),n}};I3=0,Md=new P,$t=class s extends xi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=In,i=In,r=Wt,o=yi,a=sn,l=si,c=s.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I3++}),this.uuid=gi(),this.name="",this.source=new zi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new j(0,0),this.repeat=new j(1,1),this.center=new j(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ai:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ai:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=Cc;$t.DEFAULT_ANISOTROPY=1;vt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,T=(m+1)/2,S=(h+f)/4,C=(u+x)/4,R=(p+g)/4;return _>y&&_>T?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=C/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=C/r,i=R/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new $t(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zi(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wu=class extends bn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Dr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Lr=class extends $t{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tu=class extends bn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Lr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},nn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uh.copy(n.boundingBox)),Uh.applyMatrix4(e.matrixWorld),this.union(Uh)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xa),Nh.subVectors(this.max,Xa),go.subVectors(e.a,Xa),xo.subVectors(e.b,Xa),_o.subVectors(e.c,Xa),Os.subVectors(xo,go),Bs.subVectors(_o,xo),mr.subVectors(go,_o);let t=[0,-Os.z,Os.y,0,-Bs.z,Bs.y,0,-mr.z,mr.y,Os.z,0,-Os.x,Bs.z,0,-Bs.x,mr.z,0,-mr.x,-Os.y,Os.x,0,-Bs.y,Bs.x,0,-mr.y,mr.x,0];return!bd(t,go,xo,_o,Nh)||(t=[1,0,0,0,1,0,0,0,1],!bd(t,go,xo,_o,Nh))?!1:(Fh.crossVectors(Os,Bs),t=[Fh.x,Fh.y,Fh.z],bd(t,go,xo,_o,Nh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new P,new P,new P,new P,new P,new P,new P,new P],Ui=new P,Uh=new nn,go=new P,xo=new P,_o=new P,Os=new P,Bs=new P,mr=new P,Xa=new P,Nh=new P,Fh=new P,gr=new P;D3=new nn,qa=new P,Sd=new P,jt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):D3.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qa.subVectors(e,this.center);let t=qa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(qa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qa.copy(e.center).add(Sd)),this.expandByPoint(qa.copy(e.center).sub(Sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},us=new P,wd=new P,Oh=new P,zs=new P,Td=new P,Bh=new P,Ed=new P,ys=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){wd.copy(e).add(t).multiplyScalar(.5),Oh.copy(t).sub(e).normalize(),zs.copy(this.origin).sub(wd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Oh),a=zs.dot(this.direction),l=-zs.dot(Oh),c=zs.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(wd).addScaledVector(Oh,f),d}intersectSphere(e,t){us.subVectors(e.center,this.origin);let n=us.dot(this.direction),i=us.dot(us)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,i,r){Td.subVectors(t,e),Bh.subVectors(n,e),Ed.crossVectors(Td,Bh);let o=this.direction.dot(Ed),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zs.subVectors(this.origin,e);let l=a*this.direction.dot(Bh.crossVectors(zs,Bh));if(l<0)return null;let c=a*this.direction.dot(Td.cross(zs));if(c<0||l+c>o)return null;let h=-a*zs.dot(Ed);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,x,g)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/vo.setFromMatrixColumn(e,0).length(),r=1/vo.setFromMatrixColumn(e,1).length(),o=1/vo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(L3,e,U3)}lookAt(e,t,n){let i=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),ks.crossVectors(n,pi),ks.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),ks.crossVectors(n,pi)),ks.normalize(),zh.crossVectors(pi,ks),i[0]=ks.x,i[4]=zh.x,i[8]=pi.x,i[1]=ks.y,i[5]=zh.y,i[9]=pi.y,i[2]=ks.z,i[6]=zh.z,i[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],v=n[3],_=n[7],y=n[11],T=n[15],S=i[0],C=i[4],R=i[8],w=i[12],b=i[1],D=i[5],N=i[9],k=i[13],B=i[2],V=i[6],H=i[10],te=i[14],q=i[3],fe=i[7],be=i[11],Ue=i[15];return r[0]=o*S+a*b+l*B+c*q,r[4]=o*C+a*D+l*V+c*fe,r[8]=o*R+a*N+l*H+c*be,r[12]=o*w+a*k+l*te+c*Ue,r[1]=h*S+u*b+f*B+d*q,r[5]=h*C+u*D+f*V+d*fe,r[9]=h*R+u*N+f*H+d*be,r[13]=h*w+u*k+f*te+d*Ue,r[2]=p*S+x*b+g*B+m*q,r[6]=p*C+x*D+g*V+m*fe,r[10]=p*R+x*N+g*H+m*be,r[14]=p*w+x*k+g*te+m*Ue,r[3]=v*S+_*b+y*B+T*q,r[7]=v*C+_*D+y*V+T*fe,r[11]=v*R+_*N+y*H+T*be,r[15]=v*w+_*k+y*te+T*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,_=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,y=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,T=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,S=t*v+n*_+i*y+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return e[0]=v*C,e[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*m-n*f*m)*C,e[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*m+n*l*m)*C,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*C,e[4]=_*C,e[5]=(h*g*r-p*f*r+p*i*d-t*g*d-h*i*m+t*f*m)*C,e[6]=(p*l*r-o*g*r-p*i*c+t*g*c+o*i*m-t*l*m)*C,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*C,e[8]=y*C,e[9]=(p*u*r-h*x*r-p*n*d+t*x*d+h*n*m-t*u*m)*C,e[10]=(o*x*r-p*a*r+p*n*c-t*x*c-o*n*m+t*a*m)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*C,e[12]=T*C,e[13]=(h*x*i-p*u*i+p*n*f-t*x*f-h*n*g+t*u*g)*C,e[14]=(p*a*i-o*x*i-p*n*l+t*x*l+o*n*g-t*a*g)*C,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=l*c,_=l*h,y=l*u,T=n.x,S=n.y,C=n.z;return i[0]=(1-(x+m))*T,i[1]=(d+y)*T,i[2]=(p-_)*T,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(f+m))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(p+_)*C,i[9]=(g-v)*C,i[10]=(1-(f+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=vo.set(i[0],i[1],i[2]).length(),o=vo.set(i[4],i[5],i[6]).length(),a=vo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ni.copy(this);let c=1/r,h=1/o,u=1/a;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,t.setFromRotationMatrix(Ni),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ti,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ti)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Pr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ti,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ti)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Pr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vo=new P,Ni=new qe,L3=new P(0,0,0),U3=new P(1,1,1),ks=new P,zh=new P,pi=new P,R0=new qe,P0=new vn,ni=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return R0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(R0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return P0.setFromEuler(this),this.setFromQuaternion(P0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},N3=0,I0=new P,yo=new vn,fs=new qe,kh=new P,Ya=new P,F3=new P,O3=new vn,D0=new P(1,0,0),L0=new P(0,1,0),U0=new P(0,0,1),N0={type:"added"},B3={type:"removed"},Mo={type:"childadded",child:null},Ad={type:"childremoved",child:null},yt=class s extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N3++}),this.uuid=gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new ni,n=new vn,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new tt}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.multiply(yo),this}rotateOnWorldAxis(e,t){return yo.setFromAxisAngle(e,t),this.quaternion.premultiply(yo),this}rotateX(e){return this.rotateOnAxis(D0,e)}rotateY(e){return this.rotateOnAxis(L0,e)}rotateZ(e){return this.rotateOnAxis(U0,e)}translateOnAxis(e,t){return I0.copy(e).applyQuaternion(this.quaternion),this.position.add(I0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(D0,e)}translateY(e){return this.translateOnAxis(L0,e)}translateZ(e){return this.translateOnAxis(U0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?kh.copy(e):kh.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Ya,kh,this.up):fs.lookAt(kh,Ya,this.up),this.quaternion.setFromRotationMatrix(fs),i&&(fs.extractRotation(i.matrixWorld),yo.setFromRotationMatrix(fs),this.quaternion.premultiply(yo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(N0),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(B3),Ad.child=e,this.dispatchEvent(Ad),Ad.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(N0),Mo.child=e,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,F3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,O3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new P(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Fi=new P,ds=new P,Cd=new P,ps=new P,bo=new P,So=new P,F0=new P,Rd=new P,Pd=new P,Id=new P,Dd=new vt,Ld=new vt,Ud=new vt,Bi=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fi.subVectors(e,t),i.cross(Fi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fi.subVectors(i,t),ds.subVectors(n,t),Cd.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(ds),l=Fi.dot(Cd),c=ds.dot(ds),h=ds.dot(Cd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Dd.setScalar(0),Ld.setScalar(0),Ud.setScalar(0),Dd.fromBufferAttribute(e,t),Ld.fromBufferAttribute(e,n),Ud.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Dd,r.x),o.addScaledVector(Ld,r.y),o.addScaledVector(Ud,r.z),o}static isFrontFacing(e,t,n,i){return Fi.subVectors(n,t),ds.subVectors(e,t),Fi.cross(ds).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Fi.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;bo.subVectors(i,n),So.subVectors(r,n),Rd.subVectors(e,n);let l=bo.dot(Rd),c=So.dot(Rd);if(l<=0&&c<=0)return t.copy(n);Pd.subVectors(e,i);let h=bo.dot(Pd),u=So.dot(Pd);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(bo,o);Id.subVectors(e,r);let d=bo.dot(Id),p=So.dot(Id);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(So,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return F0.subVectors(r,i),a=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(F0,a);let m=1/(g+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(bo,o).addScaledVector(So,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_g={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},Vh={h:0,s:0,l:0};_e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=om(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nd(o,r,e+1/3),this.g=Nd(o,r,e),this.b=Nd(o,r,e-1/3)}return mt.colorSpaceToWorking(this,i),this}setStyle(e,t=zn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){let n=_g[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_s(e.r),this.g=_s(e.g),this.b=_s(e.b),this}copyLinearToSRGB(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return mt.workingToColorSpace(Rn.copy(this),e),Math.round(Ze(Rn.r*255,0,255))*65536+Math.round(Ze(Rn.g*255,0,255))*256+Math.round(Ze(Rn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,i=Rn.g,r=Rn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=zn){mt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,i=Rn.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Vs),this.setHSL(Vs.h+e,Vs.s+t,Vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vs),e.getHSL(Vh);let n=ol(Vs.h,Vh.h,t),i=ol(Vs.s,Vh.s,t),r=ol(Vs.l,Vh.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new _e;_e.NAMES=_g;z3=0,rn=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z3++}),this.uuid=gi(),this.name="",this.type="Material",this.blending=Ys,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==hl&&(n.blendDst=this.blendDst),this.blendEquation!==vs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Vi=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gs=k3();Eu=class{static toHalfFloat(e){return ei(e)}static fromHalfFloat(e){return il(e)}},Kt=new P,Hh=new j,V3=0,Tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V3++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vo,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hh.fromBufferAttribute(this,t),Hh.applyMatrix3(e),this.setXY(t,Hh.x,Hh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vo&&(e.usage=this.usage),e}},Au=class extends Tt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Cu=class extends Tt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Ru=class extends Tt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Pu=class extends Tt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Xo=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Iu=class extends Tt{constructor(e,t,n){super(new Int32Array(e),t,n)}},qo=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Du=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=il(this.array[e*this.itemSize]);return this.normalized&&(t=kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=ei(t),this}getY(e){let t=il(this.array[e*this.itemSize+1]);return this.normalized&&(t=kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=ei(t),this}getZ(e){let t=il(this.array[e*this.itemSize+2]);return this.normalized&&(t=kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=ei(t),this}getW(e){let t=il(this.array[e*this.itemSize+3]);return this.normalized&&(t=kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=ei(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=ei(t),this.array[e+1]=ei(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=ei(t),this.array[e+1]=ei(n),this.array[e+2]=ei(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=ei(t),this.array[e+1]=ei(n),this.array[e+2]=ei(i),this.array[e+3]=ei(r),this}},Ce=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},H3=0,Ti=new qe,Fd=new yt,wo=new P,mi=new nn,Za=new nn,dn=new P,Qe=class s extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H3++}),this.uuid=gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(am(e)?qo:Xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return Fd.lookAt(e),Fd.updateMatrix(),this.applyMatrix4(Fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Za.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(mi.min,Za.min),mi.expandByPoint(dn),dn.addVectors(mi.max,Za.max),mi.expandByPoint(dn)):(mi.expandByPoint(Za.min),mi.expandByPoint(Za.max))}mi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(wo.fromBufferAttribute(e,c),dn.add(wo)),i=Math.max(i,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;let c=new P,h=new P,u=new P,f=new j,d=new j,p=new j,x=new P,g=new P;function m(R,w,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let D=1/(d.x*p.y-p.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(D),a[R].add(x),a[w].add(x),a[b].add(x),l[R].add(g),l[w].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,w=v.length;R<w;++R){let b=v[R],D=b.start,N=b.count;for(let k=D,B=D+N;k<B;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new P,y=new P,T=new P,S=new P;function C(R){T.fromBufferAttribute(i,R),S.copy(T);let w=a[R];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),y.crossVectors(S,w);let D=y.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,D)}for(let R=0,w=v.length;R<w;++R){let b=v[R],D=b.start,N=b.count;for(let k=D,B=D+N;k<B;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Tt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},O0=new qe,xr=new ys,Gh=new jt,B0=new P,Wh=new P,Xh=new P,qh=new P,Od=new P,Yh=new P,z0=new P,Zh=new P,Ut=class extends yt{constructor(e=new Qe,t=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Yh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Od.fromBufferAttribute(u,e),o?Yh.addScaledVector(Od,h):Yh.addScaledVector(Od.sub(t),h))}t.add(Yh)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gh.copy(n.boundingSphere),Gh.applyMatrix4(r),xr.copy(e.ray).recast(e.near),!(Gh.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Gh,B0)===null||xr.origin.distanceToSquared(B0)>(e.far-e.near)**2))&&(O0.copy(r).invert(),xr.copy(e.ray).applyMatrix4(O0),!(n.boundingBox!==null&&xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,T=_;y<T;y+=3){let S=a.getX(y),C=a.getX(y+1),R=a.getX(y+2);i=Jh(this,m,e,n,c,h,u,S,C,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);i=Jh(this,o,e,n,c,h,u,v,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,T=_;y<T;y+=3){let S=y,C=y+1,R=y+2;i=Jh(this,m,e,n,c,h,u,S,C,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;i=Jh(this,o,e,n,c,h,u,v,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};ts=class s extends Qe{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function p(x,g,m,v,_,y,T,S,C,R,w){let b=y/C,D=T/R,N=y/2,k=T/2,B=S/2,V=C+1,H=R+1,te=0,q=0,fe=new P;for(let be=0;be<H;be++){let Ue=be*D-k;for(let st=0;st<V;st++){let xt=st*b-N;fe[x]=xt*v,fe[g]=Ue*_,fe[m]=B,c.push(fe.x,fe.y,fe.z),fe[x]=0,fe[g]=0,fe[m]=S>0?1:-1,h.push(fe.x,fe.y,fe.z),u.push(st/C),u.push(1-be/R),te+=1}}for(let be=0;be<R;be++)for(let Ue=0;Ue<C;Ue++){let st=f+Ue+V*be,xt=f+Ue+V*(be+1),It=f+(Ue+1)+V*(be+1),bt=f+(Ue+1)+V*be;l.push(st,xt,bt),l.push(xt,It,bt),q+=6}a.addGroup(d,q,w),d+=q,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};hm={clone:$r,merge:Dn},X3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X3,this.fragmentShader=q3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$r(e.uniforms),this.uniformsGroups=W3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hs=new P,k0=new j,V0=new j,Yt=class extends Nr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ir*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,k0,V0),t.subVectors(V0,k0)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},To=-90,Eo=1,dl=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Yt(To,Eo,e,t);i.layers=this.layers,this.add(i);let r=new Yt(To,Eo,e,t);r.layers=this.layers,this.add(r);let o=new Yt(To,Eo,e,t);o.layers=this.layers,this.add(o);let a=new Yt(To,Eo,e,t);a.layers=this.layers,this.add(a);let l=new Yt(To,Eo,e,t);l.layers=this.layers,this.add(l);let c=new Yt(To,Eo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$s=class extends $t{constructor(e=[],t=os,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new $s(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ts(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:ss});r.uniforms.tEquirect.value=t;let o=new Ut(i,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=Wt),new dl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},xs=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y3={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y3)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ml=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},gl=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new _e(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ms=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vo,this.updateRanges=[],this.version=0,this.uuid=gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new P,Ks=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yo=class extends rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ja=new P,Co=new P,Ro=new P,Po=new j,$a=new j,vg=new qe,$h=new P,Ka=new P,Kh=new P,H0=new j,Bd=new j,G0=new j,xl=class extends yt{constructor(e=new Yo){if(super(),this.isSprite=!0,this.type="Sprite",Ao===void 0){Ao=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Or(t,5);Ao.setIndex([0,1,2,0,2,3]),Ao.setAttribute("position",new Ks(n,3,0,!1)),Ao.setAttribute("uv",new Ks(n,2,3,!1))}this.geometry=Ao,this.material=e,this.center=new j(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Co.setFromMatrixScale(this.matrixWorld),vg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Co.multiplyScalar(-Ro.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;jh($h.set(-.5,-.5,0),Ro,o,Co,i,r),jh(Ka.set(.5,-.5,0),Ro,o,Co,i,r),jh(Kh.set(.5,.5,0),Ro,o,Co,i,r),H0.set(0,0),Bd.set(1,0),G0.set(1,1);let a=e.ray.intersectTriangle($h,Ka,Kh,!1,Ja);if(a===null&&(jh(Ka.set(-.5,.5,0),Ro,o,Co,i,r),Bd.set(0,1),a=e.ray.intersectTriangle($h,Kh,Ka,!1,Ja),a===null))return;let l=e.ray.origin.distanceTo(Ja);l<e.near||l>e.far||t.push({distance:l,point:Ja.clone(),uv:Bi.getInterpolation(Ja,$h,Ka,Kh,H0,Bd,G0,new j),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Qh=new P,W0=new P,_l=class extends yt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Qh.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Qh);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Qh.setFromMatrixPosition(e.matrixWorld),W0.setFromMatrixPosition(this.matrixWorld);let n=Qh.distanceTo(W0)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},X0=new P,q0=new vt,Y0=new vt,Z3=new P,Z0=new qe,eu=new P,zd=new jt,J0=new qe,kd=new ys,vl=class extends Ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bu,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,eu),this.boundingBox.expandByPoint(eu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,eu),this.boundingSphere.expandByPoint(eu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zd.copy(this.boundingSphere),zd.applyMatrix4(i),e.ray.intersectsSphere(zd)!==!1&&(J0.copy(i).invert(),kd.copy(e.ray).applyMatrix4(J0),!(this.boundingBox!==null&&kd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,kd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;q0.fromBufferAttribute(i.attributes.skinIndex,e),Y0.fromBufferAttribute(i.attributes.skinWeight,e),X0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Y0.getComponent(r);if(o!==0){let a=q0.getComponent(r);Z0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Z3.copy(X0).applyMatrix4(Z0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Zo=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},yn=class extends $t{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Jt,h=Jt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$0=new qe,J3=new qe,yl=class s{constructor(e=[],t=[]){this.uuid=gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:J3;$0.multiplyMatrices(a,t[r]),$0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yn(t,e,e,sn,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Zo),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},bs=class extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Io=new qe,K0=new qe,tu=[],j0=new nn,$3=new qe,ja=new Ut,Qa=new jt,js=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$3)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Io),j0.copy(e.boundingBox).applyMatrix4(Io),this.boundingBox.union(j0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Io),Qa.copy(e.boundingSphere).applyMatrix4(Io),this.boundingSphere.union(Qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(n),e.ray.intersectsSphere(Qa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Io),K0.multiplyMatrices(n,Io),ja.matrixWorld=K0,ja.raycast(e,tu);for(let o=0,a=tu.length;o<a;o++){let l=tu[o];l.instanceId=r,l.object=this,t.push(l)}tu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yn(new Float32Array(i*this.count),i,this.count,Jr,Mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vd=new P,K3=new P,j3=new tt,Oi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Vd.subVectors(n,t).cross(K3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vd),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||j3.getNormalMatrix(e),i=this.coplanarPoint(Vd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_r=new jt,Q3=new j(.5,.5),nu=new P,Ss=class{constructor(e=new Oi,t=new Oi,n=new Oi,i=new Oi,r=new Oi,o=new Oi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],T=r[15];if(i[0].setComponents(c-o,d-h,m-p,T-v).normalize(),i[1].setComponents(c+o,d+h,m+p,T+v).normalize(),i[2].setComponents(c+a,d+u,m+x,T+_).normalize(),i[3].setComponents(c-a,d-u,m-x,T-_).normalize(),n)i[4].setComponents(l,f,g,y).normalize(),i[5].setComponents(c-l,d-f,m-g,T-y).normalize();else if(i[4].setComponents(c-l,d-f,m-g,T-y).normalize(),t===ti)i[5].setComponents(c+l,d+f,m+g,T+y).normalize();else if(t===Pr)i[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_r.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);let t=Q3.distanceTo(e.center);return _r.radius=.7071067811865476+t,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(nu.x=i.normal.x>0?e.max.x:e.min.x,nu.y=i.normal.y>0?e.max.y:e.min.y,nu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(nu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ki=new qe,ji=new Ss,Ml=class s{constructor(){this.coordinateSystem=ti}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ki.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ji.setFromProjectionMatrix(Ki,i.coordinateSystem,i.reversedDepth),ji.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ki.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ji.setFromProjectionMatrix(Ki,i.coordinateSystem,i.reversedDepth),ji.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ki.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ji.setFromProjectionMatrix(Ki,i.coordinateSystem,i.reversedDepth),ji.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ki.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ji.setFromProjectionMatrix(Ki,i.coordinateSystem,i.reversedDepth),ji.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ki.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ji.setFromProjectionMatrix(Ki,i.coordinateSystem,i.reversedDepth),ji.containsPoint(e))return!0}return!1}clone(){return new s}};np=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},Qn=new qe,n_=new _e(1,1,1),Q0=new Ss,i_=new Ml,iu=new nn,vr=new jt,el=new P,e1=new P,s_=new P,Gd=new np,Pn=new Ut,su=[];bl=class extends Ut{constructor(e,t,n=t*2,i){super(new Qe,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new yn(t,e,e,sn,Mn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new yn(t,e,e,_a,Pi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new yn(t,e,e,sn,Mn);n.colorSpace=mt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new Tt(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Tt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Qn),this.getBoundingBoxAt(r,iu).applyMatrix4(Qn),e.union(iu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Qn),this.getBoundingSphereAt(r,vr).applyMatrix4(Qn),e.union(vr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Hd),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Qn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(n_.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Hd),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);r_(u,f,l);let d=u.itemSize;for(let p=u.count,x=c;p<x;p++){let g=l+p;for(let m=0;m<d;m++)f.setComponent(g,m,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,l+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,x=e-u;for(let g=h;g<h+f;g++)p[g]=p[g]+x;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:x,itemSize:g}=p;x.copyWithin(e*g,h*g,(h+u)*g),p.addUpdateRange(e*g,u*g)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new nn,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(el.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new jt;this.getBoundingBoxAt(e,iu),iu.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),el.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(el))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Hd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);yr(this._multiDrawCounts,i),yr(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),yr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),yr(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),yr(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Qe,this._initializeGeometry(r));let o=this.geometry;r.index&&yr(r.index.array,o.index.array);for(let a in r.attributes)yr(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Pn.material=this.material,Pn.geometry.index=o.index,Pn.geometry.attributes=o.attributes,Pn.geometry.boundingBox===null&&(Pn.geometry.boundingBox=new nn),Pn.geometry.boundingSphere===null&&(Pn.geometry.boundingSphere=new jt);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];Pn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Pn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Pn.geometry.boundingBox),this.getBoundingSphereAt(c,Pn.geometry.boundingSphere),Pn.raycast(e,su);for(let u=0,f=su.length;u<f;u++){let d=su[u];d.object=this,d.batchId=a,t.push(d)}su.length=0}Pn.material=null,Pn.geometry.index=null,Pn.geometry.attributes={},Pn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data,x=n.isArrayCamera?i_:Q0;f&&!n.isArrayCamera&&(Qn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Q0.setFromProjectionMatrix(Qn,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){Qn.copy(this.matrixWorld).invert(),el.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Qn),e1.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Qn);for(let _=0,y=l.length;_<y;_++)if(l[_].visible&&l[_].active){let T=l[_].geometryIndex;this.getMatrixAt(_,Qn),this.getBoundingSphereAt(T,vr).applyMatrix4(Qn);let S=!1;if(f&&(S=!x.intersectsSphere(vr,n)),!S){let C=u[T],R=s_.subVectors(vr.center,el).dot(e1);Gd.push(C.start,C.count,R,_)}}let m=Gd.list,v=this.customSort;v===null?m.sort(r.transparent?t_:e_):v.call(this,m,n);for(let _=0,y=m.length;_<y;_++){let T=m[_];c[g]=T.start*a,h[g]=T.count,p[g]=T.index,g++}Gd.reset()}else for(let m=0,v=l.length;m<v;m++)if(l[m].visible&&l[m].active){let _=l[m].geometryIndex,y=!1;if(f&&(this.getMatrixAt(m,Qn),this.getBoundingSphereAt(_,vr).applyMatrix4(Qn),y=!x.intersectsSphere(vr,n)),!y){let T=u[_];c[g]=T.start*a,h[g]=T.count,p[g]=m,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},mn=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Lu=new P,Uu=new P,t1=new qe,tl=new ys,ru=new jt,Wd=new P,n1=new P,Hi=class extends yt{constructor(e=new Qe,t=new mn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Lu.fromBufferAttribute(t,i-1),Uu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Lu.distanceTo(Uu);e.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ru.copy(n.boundingSphere),ru.applyMatrix4(i),ru.radius+=r,e.ray.intersectsSphere(ru)===!1)return;t1.copy(i).invert(),tl.copy(e.ray).applyMatrix4(t1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),v=h.getX(x+1),_=ou(this,e,tl,l,m,v,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=ou(this,e,tl,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=c){let m=ou(this,e,tl,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=ou(this,e,tl,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};i1=new P,s1=new P,_i=class extends Hi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)i1.fromBufferAttribute(t,i),s1.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+i1.distanceTo(s1);e.setAttribute("lineDistance",new Ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sl=class extends Hi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Jo=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},r1=new qe,ip=new ys,au=new jt,lu=new P,Qs=class extends yt{constructor(e=new Qe,t=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),au.copy(n.boundingSphere),au.applyMatrix4(i),au.radius+=r,e.ray.intersectsSphere(au)===!1)return;r1.copy(i).invert(),ip.copy(e.ray).applyMatrix4(r1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);lu.fromBufferAttribute(u,g),o1(lu,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)lu.fromBufferAttribute(u,p),o1(lu,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};wl=class extends $t{constructor(e,t,n,i,r=Wt,o=Wt,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Nu=class extends wl{constructor(e,t,n,i,r,o,a,l){super({},e,t,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Fu=class extends $t{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Jt,this.minFilter=Jt,this.generateMipmaps=!1,this.needsUpdate=!0}},Br=class extends $t{constructor(e,t,n,i,r,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ou=class extends Br{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=In,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Bu=class extends Br{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,os),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},$o=class extends $t{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},er=class extends $t{constructor(e,t,n=Pi,i,r,o,a=Jt,l=Jt,c,h=Rr,u=1){if(h!==Rr&&h!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ko=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tl=class s extends Qe{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=i+1,g=new P,m=new P;for(let v=0;v<=p;v++){let _=0,y=0,T=0,S=0;if(v<=n){let w=v/n,b=w*Math.PI/2;y=-h-e*Math.cos(b),T=e*Math.sin(b),S=-e*Math.cos(b),_=w*u}else if(v<=n+r){let w=(v-n)/r;y=-h+w*t,T=e,S=0,_=u+w*f}else{let w=(v-n-r)/n,b=w*Math.PI/2;y=h+e*Math.sin(b),T=e*Math.cos(b),S=e*Math.sin(b),_=u+f+w*u}let C=Math.max(0,Math.min(1,_/d)),R=0;v===0?R=.5/i:v===p&&(R=-.5/i);for(let w=0;w<=i;w++){let b=w/i,D=b*Math.PI*2,N=Math.sin(D),k=Math.cos(D);m.x=-T*k,m.y=y,m.z=T*N,a.push(m.x,m.y,m.z),g.set(-T*k,S,T*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(b+R,C)}if(v>0){let w=(v-1)*x;for(let b=0;b<i;b++){let D=w+b,N=w+b+1,k=v*x+b,B=v*x+b+1;o.push(D,N,k),o.push(N,B,k)}}}this.setIndex(o),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},El=class s extends Qe{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new j;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(a,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ws=class s extends Qe{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(d,2));function v(){let y=new P,T=new P,S=0,C=(t-e)/n;for(let R=0;R<=r;R++){let w=[],b=R/r,D=b*(t-e)+e;for(let N=0;N<=i;N++){let k=N/i,B=k*l+a,V=Math.sin(B),H=Math.cos(B);T.x=D*V,T.y=-b*n+g,T.z=D*H,u.push(T.x,T.y,T.z),y.set(V,C,H).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-b),w.push(p++)}x.push(w)}for(let R=0;R<i;R++)for(let w=0;w<r;w++){let b=x[w][R],D=x[w+1][R],N=x[w+1][R+1],k=x[w][R+1];(e>0||w!==0)&&(h.push(b,D,k),S+=3),(t>0||w!==r-1)&&(h.push(D,N,k),S+=3)}c.addGroup(m,S,0),m+=S}function _(y){let T=p,S=new j,C=new P,R=0,w=y===!0?e:t,b=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;let D=p;for(let N=0;N<=i;N++){let B=N/i*l+a,V=Math.cos(B),H=Math.sin(B);C.x=w*H,C.y=g*b,C.z=w*V,u.push(C.x,C.y,C.z),f.push(0,b,0),S.x=V*.5+.5,S.y=H*.5*b+.5,d.push(S.x,S.y),p++}for(let N=0;N<i;N++){let k=T+N,B=D+N;y===!0?h.push(B,B+1,k):h.push(B+1,B,k),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tr=class s extends ws{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ts=class s extends Qe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new P,y=new P,T=new P;for(let S=0;S<t.length;S+=3)d(t[S+0],_),d(t[S+1],y),d(t[S+2],T),l(_,y,T,v)}function l(v,_,y,T){let S=T+1,C=[];for(let R=0;R<=S;R++){C[R]=[];let w=v.clone().lerp(y,R/S),b=_.clone().lerp(y,R/S),D=S-R;for(let N=0;N<=D;N++)N===0&&R===S?C[R][N]=w:C[R][N]=w.clone().lerp(b,N/D)}for(let R=0;R<S;R++)for(let w=0;w<2*(S-R)-1;w++){let b=Math.floor(w/2);w%2===0?(f(C[R][b+1]),f(C[R+1][b]),f(C[R][b])):(f(C[R][b+1]),f(C[R+1][b+1]),f(C[R+1][b]))}}function c(v){let _=new P;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new P;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;o.push(y,1-T)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],T=o[v+4],S=Math.max(_,y,T),C=Math.min(_,y,T);S>.9&&C<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let v=new P,_=new P,y=new P,T=new P,S=new j,C=new j,R=new j;for(let w=0,b=0;w<r.length;w+=9,b+=6){v.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),T.copy(v).add(_).add(y).divideScalar(3);let D=g(T);x(S,b+0,v,D),x(C,b+2,_,D),x(R,b+4,y,D)}}function x(v,_,y,T){T<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Al=class s extends Ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},cu=new P,hu=new P,Xd=new P,uu=new Bi,Cl=class extends Qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Cr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:g,c:m}=uu;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),uu.getNormal(Xd),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let _=(v+1)%3,y=u[v],T=u[_],S=uu[h[v]],C=uu[h[_]],R=`${y}_${T}`,w=`${T}_${y}`;w in f&&f[w]?(Xd.dot(f[w].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(C.x,C.y,C.z)),f[w]=null):R in f||(f[R]={index0:c[v],index1:c[_],normal:Xd.clone()})}}for(let p in f)if(f[p]){let{index0:x,index1:g}=f[p];cu.fromBufferAttribute(a,x),hu.fromBufferAttribute(a,g),d.push(cu.x,cu.y,cu.z),d.push(hu.x,hu.y,hu.z)}this.setAttribute("position",new Ce(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new j:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new qe;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ze(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ze(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zr=class extends ii{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new j){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends zr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};fu=new P,qd=new um,Yd=new um,Zd=new um,Pl=class extends ii{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(fu.subVectors(i[0],i[1]).add(i[0]),c=fu);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(fu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=fu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),qd.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),Yd.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),Zd.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(qd.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Yd.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zd.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(qd.calc(l),Yd.calc(l),Zd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};jo=class extends ii{constructor(e=new j,t=new j,n=new j,i=new j){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new j){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ll(e,i.x,r.x,o.x,a.x),ll(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Il=class extends ii{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ll(e,i.x,r.x,o.x,a.x),ll(e,i.y,r.y,o.y,a.y),ll(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends ii{constructor(e=new j,t=new j){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends ii{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends ii{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(al(e,i.x,r.x,o.x),al(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends ii{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(al(e,i.x,r.x,o.x),al(e,i.y,r.y,o.y),al(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new j){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(a1(a,l.x,c.x,h.x,u.x),a1(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new j().fromArray(i))}return this}},zu=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Pl,CubicBezierCurve:jo,CubicBezierCurve3:Il,EllipseCurve:zr,LineCurve:Qo,LineCurve3:Dl,QuadraticBezierCurve:ea,QuadraticBezierCurve3:ta,SplineCurve:na}),Ll=class extends ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new zu[i.type]().fromJSON(i))}return this}},kr=class extends Ll{constructor(e){super(),this.type="Path",this.currentPoint=new j,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qo(this.currentPoint.clone(),new j(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ea(this.currentPoint.clone(),new j(e,t),new j(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new jo(this.currentPoint.clone(),new j(e,t),new j(n,i),new j(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new na(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new zr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class extends kr{constructor(e){super(e),this.uuid=gi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new kr().fromJSON(i))}return this}};op=class{static triangulate(e,t,n=2){return d_(e,t,n)}},Ei=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];c1(e),h1(n,e);let o=e.length;t.forEach(c1);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,h1(n,t[l]);let a=op.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Ol=class s extends Qe{constructor(e=new Qi([new j(.5,.5),new j(-.5,.5),new j(-.5,-.5),new j(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:P_,_,y=!1,T,S,C,R;m&&(_=m.getSpacedPoints(h),y=!0,f=!1,T=m.computeFrenetFrames(h,!1),S=new P,C=new P,R=new P),f||(g=0,d=0,p=0,x=0);let w=a.extractPoints(c),b=w.shape,D=w.holes;if(!Ei.isClockWise(b)){b=b.reverse();for(let re=0,Q=D.length;re<Q;re++){let K=D[re];Ei.isClockWise(K)&&(D[re]=K.reverse())}}function k(re){let K=10000000000000001e-36,$=re[0];for(let me=1;me<=re.length;me++){let le=me%re.length,ge=re[le],nt=ge.x-$.x,et=ge.y-$.y,I=nt*nt+et*et,E=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs($.x),Math.abs($.y)),z=K*E*E;if(I<=z){re.splice(le,1),me--;continue}$=ge}}k(b),D.forEach(k);let B=D.length,V=b;for(let re=0;re<B;re++){let Q=D[re];b=b.concat(Q)}function H(re,Q,K){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(Q,K)}let te=b.length;function q(re,Q,K){let $,me,le,ge=re.x-Q.x,nt=re.y-Q.y,et=K.x-re.x,I=K.y-re.y,E=ge*ge+nt*nt,z=ge*I-nt*et;if(Math.abs(z)>Number.EPSILON){let Y=Math.sqrt(E),se=Math.sqrt(et*et+I*I),Z=Q.x-nt/Y,Ve=Q.y+ge/Y,pe=K.x-I/se,Be=K.y+et/se,ze=((pe-Z)*I-(Be-Ve)*et)/(ge*I-nt*et);$=Z+ge*ze-re.x,me=Ve+nt*ze-re.y;let ce=$*$+me*me;if(ce<=2)return new j($,me);le=Math.sqrt(ce/2)}else{let Y=!1;ge>Number.EPSILON?et>Number.EPSILON&&(Y=!0):ge<-Number.EPSILON?et<-Number.EPSILON&&(Y=!0):Math.sign(nt)===Math.sign(I)&&(Y=!0),Y?($=-nt,me=ge,le=Math.sqrt(E)):($=ge,me=nt,le=Math.sqrt(E/2))}return new j($/le,me/le)}let fe=[];for(let re=0,Q=V.length,K=Q-1,$=re+1;re<Q;re++,K++,$++)K===Q&&(K=0),$===Q&&($=0),fe[re]=q(V[re],V[K],V[$]);let be=[],Ue,st=fe.concat();for(let re=0,Q=B;re<Q;re++){let K=D[re];Ue=[];for(let $=0,me=K.length,le=me-1,ge=$+1;$<me;$++,le++,ge++)le===me&&(le=0),ge===me&&(ge=0),Ue[$]=q(K[$],K[le],K[ge]);be.push(Ue),st=st.concat(Ue)}let xt;if(g===0)xt=Ei.triangulateShape(V,D);else{let re=[],Q=[];for(let K=0;K<g;K++){let $=K/g,me=d*Math.cos($*Math.PI/2),le=p*Math.sin($*Math.PI/2)+x;for(let ge=0,nt=V.length;ge<nt;ge++){let et=H(V[ge],fe[ge],le);Ge(et.x,et.y,-me),$===0&&re.push(et)}for(let ge=0,nt=B;ge<nt;ge++){let et=D[ge];Ue=be[ge];let I=[];for(let E=0,z=et.length;E<z;E++){let Y=H(et[E],Ue[E],le);Ge(Y.x,Y.y,-me),$===0&&I.push(Y)}$===0&&Q.push(I)}}xt=Ei.triangulateShape(re,Q)}let It=xt.length,bt=p+x;for(let re=0;re<te;re++){let Q=f?H(b[re],st[re],bt):b[re];y?(C.copy(T.normals[0]).multiplyScalar(Q.x),S.copy(T.binormals[0]).multiplyScalar(Q.y),R.copy(_[0]).add(C).add(S),Ge(R.x,R.y,R.z)):Ge(Q.x,Q.y,0)}for(let re=1;re<=h;re++)for(let Q=0;Q<te;Q++){let K=f?H(b[Q],st[Q],bt):b[Q];y?(C.copy(T.normals[re]).multiplyScalar(K.x),S.copy(T.binormals[re]).multiplyScalar(K.y),R.copy(_[re]).add(C).add(S),Ge(R.x,R.y,R.z)):Ge(K.x,K.y,u/h*re)}for(let re=g-1;re>=0;re--){let Q=re/g,K=d*Math.cos(Q*Math.PI/2),$=p*Math.sin(Q*Math.PI/2)+x;for(let me=0,le=V.length;me<le;me++){let ge=H(V[me],fe[me],$);Ge(ge.x,ge.y,u+K)}for(let me=0,le=D.length;me<le;me++){let ge=D[me];Ue=be[me];for(let nt=0,et=ge.length;nt<et;nt++){let I=H(ge[nt],Ue[nt],$);y?Ge(I.x,I.y+_[h-1].y,_[h-1].x+K):Ge(I.x,I.y,u+K)}}}J(),oe();function J(){let re=i.length/3;if(f){let Q=0,K=te*Q;for(let $=0;$<It;$++){let me=xt[$];Oe(me[2]+K,me[1]+K,me[0]+K)}Q=h+g*2,K=te*Q;for(let $=0;$<It;$++){let me=xt[$];Oe(me[0]+K,me[1]+K,me[2]+K)}}else{for(let Q=0;Q<It;Q++){let K=xt[Q];Oe(K[2],K[1],K[0])}for(let Q=0;Q<It;Q++){let K=xt[Q];Oe(K[0]+te*h,K[1]+te*h,K[2]+te*h)}}n.addGroup(re,i.length/3-re,0)}function oe(){let re=i.length/3,Q=0;Le(V,Q),Q+=V.length;for(let K=0,$=D.length;K<$;K++){let me=D[K];Le(me,Q),Q+=me.length}n.addGroup(re,i.length/3-re,1)}function Le(re,Q){let K=re.length;for(;--K>=0;){let $=K,me=K-1;me<0&&(me=re.length-1);for(let le=0,ge=h+g*2;le<ge;le++){let nt=te*le,et=te*(le+1),I=Q+$+nt,E=Q+me+nt,z=Q+me+et,Y=Q+$+et;dt(I,E,z,Y)}}}function Ge(re,Q,K){l.push(re),l.push(Q),l.push(K)}function Oe(re,Q,K){Nt(re),Nt(Q),Nt(K);let $=i.length/3,me=v.generateTopUV(n,i,$-3,$-2,$-1);L(me[0]),L(me[1]),L(me[2])}function dt(re,Q,K,$){Nt(re),Nt(Q),Nt($),Nt(Q),Nt(K),Nt($);let me=i.length/3,le=v.generateSideWallUV(n,i,me-6,me-3,me-2,me-1);L(le[0]),L(le[1]),L(le[3]),L(le[1]),L(le[2]),L(le[3])}function Nt(re){i.push(l[re*3+0]),i.push(l[re*3+1]),i.push(l[re*3+2])}function L(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return I_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new zu[i.type]().fromJSON(i)),new s(n,e.options)}},P_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new j(r,o),new j(a,l),new j(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new j(o,1-l),new j(c,1-u),new j(f,1-p),new j(x,1-m)]:[new j(a,1-l),new j(h,1-u),new j(d,1-p),new j(g,1-m)]}};Bl=class s extends Ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},zl=class s extends Qe{constructor(e=[new j(0,-.5),new j(.5,0),new j(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ze(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new P,f=new j,d=new P,p=new P,x=new P,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let _=n+v*h*i,y=Math.sin(_),T=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*T,o.push(u.x,u.y,u.z),f.x=v/t,f.y=S/(e.length-1),a.push(f.x,f.y);let C=l[3*S+0]*y,R=l[3*S+1],w=l[3*S+0]*T;c.push(C,R,w)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,T=y,S=y+e.length,C=y+e.length+1,R=y+1;r.push(T,S,R),r.push(C,R,S)}this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("uv",new Ce(a,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},sa=class s extends Ts{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ci=class s extends Qe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,y=v+c*(m+1),T=v+1+c*(m+1),S=v+1+c*m;d.push(_,y,S),d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},kl=class s extends Qe{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new P,p=new j;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let v=m+g,_=v,y=v+n+1,T=v+n+2,S=v+1;a.push(_,y,S),a.push(y,T,S)}}this.setIndex(a),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Vl=class s extends Qe{constructor(e=new Qi([new j(0,.5),new j(-.5,-.5),new j(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(o,2));function c(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;Ei.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Ei.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Ei.triangulateShape(d,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];d=d.concat(v)}for(let g=0,m=d.length;g<m;g++){let v=d[g];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],_=v[0]+u,y=v[1]+u,T=v[2]+u;n.push(_,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return D_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};Es=class s extends Qe{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let S=T/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+y,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let _=h[m][v+1],y=h[m][v],T=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&d.push(_,y,S),(m!==n-1||l<Math.PI)&&d.push(y,T,S)}this.setIndex(d),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(x,3)),this.setAttribute("uv",new Ce(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Hl=class s extends Ts{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Hr=class s extends Qe{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let x=p/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let x=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,v=(i+1)*d+p;o.push(x,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Gl=class s extends Qe{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new P,f=new P,d=new P,p=new P,x=new P,g=new P,m=new P;for(let _=0;_<=n;++_){let y=_/n*r*Math.PI*2;v(y,r,o,e,d),v(y+.01,r,o,e,p),g.subVectors(p,d),m.addVectors(p,d),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let T=0;T<=i;++T){let S=T/i*Math.PI*2,C=-t*Math.cos(S),R=t*Math.sin(S);u.x=d.x+(C*m.x+R*x.x),u.y=d.y+(C*m.y+R*x.y),u.z=d.z+(C*m.z+R*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(T/i)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let T=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),C=(i+1)*_+y,R=(i+1)*(_-1)+y;a.push(T,S,R),a.push(S,C,R)}this.setIndex(a),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2));function v(_,y,T,S,C){let R=Math.cos(_),w=Math.sin(_),b=T/y*_,D=Math.cos(b);C.x=S*(2+D)*.5*R,C.y=S*(2+D)*w*.5,C.z=S*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Wl=class s extends Qe{constructor(e=new ta(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new j,h=new P,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(d,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),v(),m()}function g(_){h=e.getPointAt(_/t,h);let y=o.normals[_],T=o.binormals[_];for(let S=0;S<=i;S++){let C=S/i*Math.PI*2,R=Math.sin(C),w=-Math.cos(C);l.x=w*y.x+R*T.x,l.y=w*y.y+R*T.y,l.z=w*y.z+R*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let y=1;y<=i;y++){let T=(i+1)*(_-1)+(y-1),S=(i+1)*_+(y-1),C=(i+1)*_+y,R=(i+1)*(_-1)+y;p.push(T,S,R),p.push(S,C,R)}}function v(){for(let _=0;_<=t;_++)for(let y=0;y<=i;y++)c.x=_/t,c.y=y/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new zu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Xl=class extends Qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,r=new P;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,x=f+d;p<x;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),v=a.getX(p+(g+1)%3);i.fromBufferAttribute(o,m),r.fromBufferAttribute(o,v),u1(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),u1(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};f1=Object.freeze({__proto__:null,BoxGeometry:ts,CapsuleGeometry:Tl,CircleGeometry:El,ConeGeometry:tr,CylinderGeometry:ws,DodecahedronGeometry:Al,EdgesGeometry:Cl,ExtrudeGeometry:Ol,IcosahedronGeometry:Bl,LatheGeometry:zl,OctahedronGeometry:sa,PlaneGeometry:Ci,PolyhedronGeometry:Ts,RingGeometry:kl,ShapeGeometry:Vl,SphereGeometry:Es,TetrahedronGeometry:Hl,TorusGeometry:Hr,TorusKnotGeometry:Gl,TubeGeometry:Wl,WireframeGeometry:Xl}),ql=class extends rn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Yl=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ra=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ps,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zl=class extends ra{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new j(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Jl=class extends rn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ps,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$l=class extends rn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new _e(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ps,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kl=class extends rn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ps,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},jl=class extends rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ps,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oa=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},aa=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ql=class extends rn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new _e(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ps,this.normalScale=new j(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},ec=class extends mn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};ku=class{static convertArray(e,t){return Ar(e,t)}static isTypedArray(e){return wg(e)}static getKeyframeOrder(e){return Tg(e)}static sortedArray(e,t,n){return ap(e,t,n)}static flattenJSON(e,t,n,i){fm(e,t,n,i)}static subclip(e,t,n,i,r=30){return L_(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return U_(e,t,n,i)}},nr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tc=class extends nr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xs,endingEnd:Xs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case qs:r=e,a=2*t-n;break;case zo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qs:o=e,l=2*n-t;break;case zo:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+v*o[c+T]+_*o[l+T]+y*o[u+T];return r}},la=class extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},nc=class extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bo:t=this.InterpolantFactoryMethodDiscrete;break;case ul:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&wg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=ul;ns=class extends Vn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Bo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;ca=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}};ca.prototype.ValueTypeName="color";ir=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}};ir.prototype.ValueTypeName="number";ic=class extends nr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},sr=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;is=class extends Vn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Bo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;rr=class extends Vn{constructor(e,t,n,i){super(e,t,n,i)}};rr.prototype.ValueTypeName="vector";or=class{constructor(e="",t=-1,n=[],i=lh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(F_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Vn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Tg(l);l=ap(l,1,h),c=ap(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ir(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,x){if(d.length!==0){let g=[],m=[];fm(d,g,m,p),g.length!==0&&x.push(new u(f,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let g=[],m=[];for(let v=0;v!==f[p].morphTargets.length;++v){let _=f[p];g.push(_.time),m.push(_.morphTarget===x?1:0)}i.push(new ir(".morphTargetInfluence["+x+"]",g,m))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(rr,d+".position",f,"pos",i),n(sr,d+".quaternion",f,"rot",i),n(rr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};ki={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ha=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dm=new ha,Sn=class{constructor(e){this.manager=e!==void 0?e:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sn.DEFAULT_MATERIAL_NAME="__DEFAULT";ms={},lp=class extends Error{constructor(e,t){super(e),this.response=t}},Ri=class extends Sn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ki.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ms[e]!==void 0){ms[e].push({onLoad:t,onProgress:n,onError:i});return}ms[e]=[],ms[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ms[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){v();function v(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{x+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,C=h.length;S<C;S++){let R=h[S];R.onProgress&&R.onProgress(T)}m.enqueue(y),v()}},_=>{m.error(_)})}}});return new Response(g)}else throw new lp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ki.add(`file:${e}`,c);let h=ms[e];delete ms[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ms[e];if(h===void 0)throw this.manager.itemError(e),c;delete ms[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vu=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ri(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=or.parse(e[n]);t.push(i)}return t}},Hu=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new Br,l=new Ri(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(f){let d=r.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(a.minFilter=Wt),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else l.load(e,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){o[p]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)o[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+x]),o[p].format=f.format,o[p].width=f.width,o[p].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Wt),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},Do=new WeakMap,ar=class extends Sn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ki.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Do.get(o);u===void 0&&(u=[],Do.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ho("img");function l(){h(),t&&t(this);let u=Do.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Do.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),ki.remove(`image:${e}`);let f=Do.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Do.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ki.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Gu=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=new $s;r.colorSpace=zn;let o=new ar(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Wu=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new yn,a=new Ri(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:In,o.wrapT=c.wrapT!==void 0?c.wrapT:In,o.magFilter=c.magFilter!==void 0?c.magFilter:Wt,o.minFilter=c.minFilter!==void 0?c.minFilter:Wt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=yi),c.mipmapCount===1&&(o.minFilter=Wt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}},Gr=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=new $t,o=new ar(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Gi=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sc=class extends Gi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jd=new qe,d1=new P,p1=new P,rc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new j(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new j(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;d1.setFromMatrixPosition(e.matrixWorld),t.position.copy(d1),p1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(p1),t.updateMatrixWorld(),Jd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cp=class extends rc{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ir*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},oc=class extends Gi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new cp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},m1=new qe,nl=new P,$d=new P,hp=class extends rc{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new j(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nl.setFromMatrixPosition(e.matrixWorld),n.position.copy(nl),$d.copy(n.position),$d.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($d),n.updateMatrixWorld(),i.makeTranslation(-nl.x,-nl.y,-nl.z),m1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(m1,n.coordinateSystem,n.reversedDepth)}},ac=class extends Gi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},As=class extends Nr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},up=class extends rc{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lc=class extends Gi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new up}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cc=class extends Gi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},hc=class extends Gi{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},uc=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new P)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},fc=class extends Gi{constructor(e=new uc,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},dc=class s extends Sn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new Ri(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new _e().setHex(o.value);break;case"v2":i.uniforms[r].value=new j().fromArray(o.value);break;case"v3":i.uniforms[r].value=new P().fromArray(o.value);break;case"v4":i.uniforms[r].value=new vt().fromArray(o.value);break;case"m3":i.uniforms[r].value=new tt().fromArray(o.value);break;case"m4":i.uniforms[r].value=new qe().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new j().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new j().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:ql,SpriteMaterial:Yo,RawShaderMaterial:Yl,ShaderMaterial:pn,PointsMaterial:Jo,MeshPhysicalMaterial:Zl,MeshStandardMaterial:ra,MeshPhongMaterial:Jl,MeshToonMaterial:$l,MeshNormalMaterial:Kl,MeshLambertMaterial:jl,MeshDepthMaterial:oa,MeshDistanceMaterial:aa,MeshBasicMaterial:Vi,MeshMatcapMaterial:Ql,LineDashedMaterial:ec,LineBasicMaterial:mn,Material:rn};return new t[e]}},ua=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},pc=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},mc=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ri(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,p){if(t[p]!==void 0)return t[p];let g=d.interleavedBuffers[p],m=r(d,g.buffer),v=No(g.type,m),_=new Or(v,g.stride);return _.uuid=g.uuid,t[p]=_,_}function r(d,p){if(n[p]!==void 0)return n[p];let g=d.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let o=e.isInstancedBufferGeometry?new pc:new Qe,a=e.data.index;if(a!==void 0){let d=No(a.type,a.array);o.setIndex(new Tt(d,1))}let l=e.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let g=i(e.data,p.data);x=new Ks(g,p.itemSize,p.offset,p.normalized)}else{let g=No(p.type,p.array),m=p.isInstancedBufferAttribute?bs:Tt;x=new m(g,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),o.setAttribute(d,x)}let c=e.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let g=0,m=p.length;g<m;g++){let v=p[g],_;if(v.isInterleavedBufferAttribute){let y=i(e.data,v.data);_=new Ks(y,v.itemSize,v.offset,v.normalized)}else{let y=No(v.type,v.array);_=new Tt(y,v.itemSize,v.normalized)}v.name!==void 0&&(_.name=v.name),x.push(_)}o.morphAttributes[d]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){let x=u[d];o.addGroup(x.start,x.count,x.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new jt().fromJSON(f)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},Xu=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?ua.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new Ri(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?ua.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new Ri(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,o),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,r,l,a,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,i,a,o,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Qi().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new yl().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new mc;for(let r=0,o=e.length;r<o;r++){let a,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in f1?a=f1[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new dc;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let l=e[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=or.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:No(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new ha(t);r=new ar(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],f=u.url;if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a(g);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new yn(m.data,m.width,m.height)))}i[u.uuid]=new zi(d)}else{let d=a(u.url);i[u.uuid]=new zi(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:No(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new ar(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let l=e[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new yn(p.data,p.width,p.height)))}n[l.uuid]=new zi(h)}else{let h=await r(l.url);n[l.uuid]=new zi(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=t[a.image],c=l.data,h;Array.isArray(c)?(h=new $s,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new yn:h=new $t,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,O_)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],g1),h.wrapT=n(a.wrap[1],g1)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,x1)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,x1)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,x=f.length;p<x;p++){let g=f[p];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":o=new Ms,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new _e(e.background):o.background=c(e.background)),e.environment!==void 0&&(o.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new gl(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new ml(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Yt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new As(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new cc(e.color,e.intensity);break;case"DirectionalLight":o=new lc(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new ac(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new hc(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new oc(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new sc(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new fc().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=l(e.material),o=new vl(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=l(e.material),o=new Ut(h,u);break;case"InstancedMesh":h=a(e.geometry),u=l(e.material);let f=e.count,d=e.instanceMatrix,p=e.instanceColor;o=new js(h,u,f),o.instanceMatrix=new bs(new Float32Array(d.array),16),p!==void 0&&(o.instanceColor=new bs(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=l(e.material),o=new bl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(x=>{let g=null,m=null;return x.boundingBox!==void 0&&(g=new nn().fromJSON(x.boundingBox)),x.boundingSphere!==void 0&&(m=new jt().fromJSON(x.boundingSphere)),{...x,boundingBox:g,boundingSphere:m}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=c(e.matricesTexture.uuid),o._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new jt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new nn().fromJSON(e.boundingBox));break;case"LOD":o=new _l;break;case"Line":o=new Hi(a(e.geometry),l(e.material));break;case"LineLoop":o=new Sl(a(e.geometry),l(e.material));break;case"LineSegments":o=new _i(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":o=new Qs(a(e.geometry),l(e.material));break;case"Sprite":o=new xl(l(e.material));break;case"Group":o=new xs;break;case"Bone":o=new Zo;break;default:o=new yt}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,r))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let p=f[d];o.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let p=f[d],x=o.getObjectByProperty("uuid",p.object);x!==void 0&&o.addLevel(x,p.distance,p.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new yt}})}},O_={UVMapping:Cc,CubeReflectionMapping:os,CubeRefractionMapping:Cs,EquirectangularReflectionMapping:ma,EquirectangularRefractionMapping:ga,CubeUVReflectionMapping:Wr},g1={RepeatWrapping:Ai,ClampToEdgeWrapping:In,MirroredRepeatWrapping:Oo},x1={NearestFilter:Jt,NearestMipmapNearestFilter:Lf,NearestMipmapLinearFilter:Xr,LinearFilter:Wt,LinearMipmapNearestFilter:xa,LinearMipmapLinearFilter:yi},Kd=new WeakMap,qu=class extends Sn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ki.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Kd.has(o)===!0)i&&i(Kd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Kd.set(l,c),ki.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ki.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},fa=class{static getContext(){return mu===void 0&&(mu=new(window.AudioContext||window.webkitAudioContext)),mu}static setContext(e){mu=e}},Yu=class extends Sn{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Ri(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{let c=l.slice(0);fa.getContext().decodeAudioData(c,function(u){t(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(e)}}},_1=new qe,v1=new qe,Mr=new qe,Zu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Yt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Yt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Mr.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(Cr*t.fov*.5)/t.zoom,a,l;v1.elements[12]=-i,_1.elements[12]=i,a=-o*t.aspect+r,l=o*t.aspect+r,Mr.elements[0]=2*t.near/(l-a),Mr.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(Mr),a=-o*t.aspect-r,l=o*t.aspect-r,Mr.elements[0]=2*t.near/(l-a),Mr.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(Mr)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(v1),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(_1)}},gc=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},xc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},br=new P,jd=new vn,B_=new P,Sr=new P,wr=new P,Ju=class extends yt{constructor(){super(),this.type="AudioListener",this.context=fa.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new xc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(br,jd,B_),Sr.set(0,0,-1).applyQuaternion(jd),wr.set(0,1,0).applyQuaternion(jd),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(br.x,n),t.positionY.linearRampToValueAtTime(br.y,n),t.positionZ.linearRampToValueAtTime(br.z,n),t.forwardX.linearRampToValueAtTime(Sr.x,n),t.forwardY.linearRampToValueAtTime(Sr.y,n),t.forwardZ.linearRampToValueAtTime(Sr.z,n),t.upX.linearRampToValueAtTime(wr.x,n),t.upY.linearRampToValueAtTime(wr.y,n),t.upZ.linearRampToValueAtTime(wr.z,n)}else t.setPosition(br.x,br.y,br.z),t.setOrientation(Sr.x,Sr.y,Sr.z,wr.x,wr.y,wr.z)}},_c=class extends yt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Tr=new P,y1=new vn,z_=new P,Er=new P,$u=class extends _c{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Tr,y1,z_),Er.set(0,0,1).applyQuaternion(y1);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Tr.x,n),t.positionY.linearRampToValueAtTime(Tr.y,n),t.positionZ.linearRampToValueAtTime(Tr.z,n),t.orientationX.linearRampToValueAtTime(Er.x,n),t.orientationY.linearRampToValueAtTime(Er.y,n),t.orientationZ.linearRampToValueAtTime(Er.z,n)}else t.setPosition(Tr.x,Tr.y,Tr.z),t.setOrientation(Er.x,Er.y,Er.z)}},Ku=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},vc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){vn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;vn.multiplyQuaternionsFlat(e,o,e,t,e,n),vn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},pm="\\[\\]\\.:\\/",k_=new RegExp("["+pm+"]","g"),mm="[^"+pm+"]",V_="[^"+pm.replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",mm),G_=/(WCOD+)?/.source.replace("WCOD",V_),W_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mm),X_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mm),q_=new RegExp("^"+H_+G_+W_+X_+"$"),Y_=["material","materials","bones","map"],fp=class{constructor(e,t,n){let i=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k_,"")}static parseTrackName(e){let t=q_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Y_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=fp;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ju=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=gi(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(f);for(let x=0,g=o;x!==g;++x)r[x].push(new Rt(f,n[x],i[x]))}else if(p<c){a=e[p];let x=--c,g=e[x];t[g.uuid]=p,e[p]=g,t[d]=x,e[x]=f;for(let m=0,v=o;m!==v;++m){let _=r[m],y=_[x],T=_[p];_[p]=y,T===void 0&&(T=new Rt(f,n[m],i[m])),_[x]=T}}else e[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,f=e[u];t[f.uuid]=h,e[h]=f,t[c]=u,e[u]=l;for(let d=0,p=i;d!==p;++d){let x=n[d],g=x[u],m=x[h];x[h]=g,x[u]=m}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let f=--r,d=e[f],p=--o,x=e[p];t[d.uuid]=u,e[u]=d,t[x.uuid]=f,e[f]=x,e.pop();for(let g=0,m=i;g!==m;++g){let v=n[g],_=v[f],y=v[p];v[u]=_,v[f]=y,v.pop()}}else{let f=--o,d=e[f];f>0&&(t[d.uuid]=u),e[u]=d,e.pop();for(let p=0,x=i;p!==x;++p){let g=n[p];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(u);for(let f=h,d=l.length;f!==d;++f){let p=l[f];u[f]=new Rt(p,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=e[a];t[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},yc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Xs,endingEnd:Xs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Zp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Vf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case lh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Jp;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Yp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=qs,i.endingEnd=qs):(e?i.endingStart=this.zeroSlopeAtStart?qs:Xs:i.endingStart=zo,t?i.endingEnd=this.zeroSlopeAtEnd?qs:Xs:i.endingEnd=zo)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Z_=new Float32Array(1),Qu=class extends xi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,o[u]=p;else{if(p=o[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new vc(Rt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[u]=p}a[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new la(new Float32Array(2),new Float32Array(2),1,Z_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?or.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=lh),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new yc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?or.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ef=class extends Wo{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new Lr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},tf=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},J_=0,nf=class extends xi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:J_++}),this.name="",this.usage=Vo,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},sf=class extends Or{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},rf=class{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},M1=new qe,of=class{constructor(e,t,n=0,i=1/0){this.ray=new ys(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return M1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(M1),this}intersectObject(e,t=!0,n=[]){return dp(e,this,n,t),n.sort(b1),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)dp(e[i],this,n,t);return n.sort(b1),n}};af=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=$_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};lf=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},cf=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},hf=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},S1=new j,uf=class{constructor(e=new j(1/0,1/0),t=new j(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=S1.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,S1).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},w1=new P,gu=new P,Lo=new P,Uo=new P,Qd=new P,K_=new P,j_=new P,ff=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){w1.subVectors(e,this.start),gu.subVectors(this.end,this.start);let n=gu.dot(gu),r=gu.dot(w1)/n;return t&&(r=Ze(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=K_,n=j_){let i=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;Lo.subVectors(c,a),Uo.subVectors(h,l),Qd.subVectors(a,l);let u=Lo.dot(Lo),f=Uo.dot(Uo),d=Uo.dot(Qd);if(u<=i&&f<=i)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(u<=i)r=0,o=d/f,o=Ze(o,0,1);else{let p=Lo.dot(Qd);if(f<=i)o=0,r=Ze(-p/u,0,1);else{let x=Lo.dot(Uo),g=u*f-x*x;g!==0?r=Ze((x*d-p*f)/g,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=Ze(-p/u,0,1)):o>1&&(o=1,r=Ze((x-p)/u,0,1))}}return t.copy(a).add(Lo.multiplyScalar(r)),n.copy(l).add(Uo.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},T1=new P,df=class extends yt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Qe,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ce(i,3));let r=new mn({fog:!1,toneMapped:!1});this.cone=new _i(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),T1.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(T1),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Gs=new P,xu=new qe,ep=new qe,pf=class extends _i{constructor(e){let t=Eg(e),n=new Qe,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ce(i,3)),n.setAttribute("color",new Ce(r,3));let o=new mn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new _e(255),l=new _e(65280);this.setColors(a,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");ep.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(xu.multiplyMatrices(ep,a.matrixWorld),Gs.setFromMatrixPosition(xu),i.setXYZ(o,Gs.x,Gs.y,Gs.z),xu.multiplyMatrices(ep,a.parent.matrixWorld),Gs.setFromMatrixPosition(xu),i.setXYZ(o+1,Gs.x,Gs.y,Gs.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};mf=class extends Ut{constructor(e,t,n){let i=new Es(t,4,2),r=new Vi({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Q_=new P,E1=new _e,A1=new _e,gf=class extends yt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new sa(t);i.rotateY(Math.PI*.5),this.material=new Vi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new Tt(o,3)),this.add(new Ut(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");E1.copy(this.light.color),A1.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?E1:A1;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Q_.setFromMatrixPosition(this.light.matrixWorld).negate())}},xf=class extends _i{constructor(e=10,t=10,n=4473924,i=8947848){n=new _e(n),i=new _e(i);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new Qe;h.setAttribute("position",new Ce(l,3)),h.setAttribute("color",new Ce(c,3));let u=new mn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},_f=class extends _i{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new _e(r),o=new _e(o);let a=[],l=[];if(t>1)for(let u=0;u<t;u++){let f=u/t*(Math.PI*2),d=Math.sin(f)*e,p=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,p);let x=u&1?r:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:o,d=e-e/n*u;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d;a.push(g,0,m),l.push(f.r,f.g,f.b),x=(p+1)/i*(Math.PI*2),g=Math.sin(x)*d,m=Math.cos(x)*d,a.push(g,0,m),l.push(f.r,f.g,f.b)}}let c=new Qe;c.setAttribute("position",new Ce(a,3)),c.setAttribute("color",new Ce(l,3));let h=new mn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},C1=new P,_u=new P,R1=new P,vf=class extends yt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Qe;i.setAttribute("position",new Ce([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new mn({fog:!1,toneMapped:!1});this.lightPlane=new Hi(i,r),this.add(this.lightPlane),i=new Qe,i.setAttribute("position",new Ce([0,0,0,0,0,1],3)),this.targetLine=new Hi(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),C1.setFromMatrixPosition(this.light.matrixWorld),_u.setFromMatrixPosition(this.light.target.matrixWorld),R1.subVectors(_u,C1),this.lightPlane.lookAt(_u),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(_u),this.targetLine.scale.z=R1.length()}},vu=new P,qt=new Nr,yf=class extends _i{constructor(e){let t=new Qe,n=new mn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}t.setAttribute("position",new Ce(i,3)),t.setAttribute("color",new Ce(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new _e(16755200),h=new _e(16711680),u=new _e(43775),f=new _e(16777215),d=new _e(3355443);this.setColors(c,h,u,f,d)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,o;if(qt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===ti)r=-1,o=1;else if(this.camera.coordinateSystem===Pr)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Zt("c",t,e,qt,0,0,r),Zt("t",t,e,qt,0,0,o),Zt("n1",t,e,qt,-n,-i,r),Zt("n2",t,e,qt,n,-i,r),Zt("n3",t,e,qt,-n,i,r),Zt("n4",t,e,qt,n,i,r),Zt("f1",t,e,qt,-n,-i,o),Zt("f2",t,e,qt,n,-i,o),Zt("f3",t,e,qt,-n,i,o),Zt("f4",t,e,qt,n,i,o),Zt("u1",t,e,qt,n*.7,i*1.1,r),Zt("u2",t,e,qt,-n*.7,i*1.1,r),Zt("u3",t,e,qt,0,i*2,r),Zt("cf1",t,e,qt,-n,0,o),Zt("cf2",t,e,qt,n,0,o),Zt("cf3",t,e,qt,0,-i,o),Zt("cf4",t,e,qt,0,i,o),Zt("cn1",t,e,qt,-n,0,r),Zt("cn2",t,e,qt,n,0,r),Zt("cn3",t,e,qt,0,-i,r),Zt("cn4",t,e,qt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};yu=new nn,Mf=class extends _i{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Qe;r.setIndex(new Tt(n,1)),r.setAttribute("position",new Tt(i,3)),super(r,new mn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&yu.setFromObject(this.object),yu.isEmpty())return;let e=yu.min,t=yu.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},bf=class extends _i{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Qe;r.setIndex(new Tt(n,1)),r.setAttribute("position",new Ce(i,3)),super(r,new mn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},Sf=class extends Hi{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Qe;o.setAttribute("position",new Ce(r,3)),o.computeBoundingSphere(),super(o,new mn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Qe;l.setAttribute("position",new Ce(a,3)),l.computeBoundingSphere(),this.add(new Ut(l,new Vi({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},P1=new P,wf=class extends yt{constructor(e=new P(0,0,1),t=new P(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Mu===void 0&&(Mu=new Qe,Mu.setAttribute("position",new Ce([0,0,0,0,1,0],3)),tp=new tr(.5,1,5,1),tp.translate(0,-.5,0)),this.position.copy(t),this.line=new Hi(Mu,new mn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ut(tp,new Vi({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{P1.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(P1,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Tf=class extends _i{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Qe;i.setAttribute("position",new Ce(t,3)),i.setAttribute("color",new Ce(n,3));let r=new mn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new _e,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Ef=class{constructor(){this.type="ShapePath",this.color=new _e,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new kr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m){let v=[];for(let _=0,y=m.length;_<y;_++){let T=m[_],S=new Qi;S.curves=T.curves,v.push(S)}return v}function n(m,v){let _=v.length,y=!1;for(let T=_-1,S=0;S<_;T=S++){let C=v[T],R=v[S],w=R.x-C.x,b=R.y-C.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(C=v[S],w=-w,R=v[T],b=-b),m.y<C.y||m.y>R.y)continue;if(m.y===C.y){if(m.x===C.x)return!0}else{let D=b*(m.x-C.x)-w*(m.y-C.y);if(D===0)return!0;if(D<0)continue;y=!y}}else{if(m.y!==C.y)continue;if(R.x<=m.x&&m.x<=C.x||C.x<=m.x&&m.x<=R.x)return!0}}return y}let i=Ei.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new Qi,l.curves=a.curves,c.push(l),c;let h=!i(r[0].getPoints());h=e?!h:h;let u=[],f=[],d=[],p=0,x;f[p]=void 0,d[p]=[];for(let m=0,v=r.length;m<v;m++)a=r[m],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!h&&f[p]&&p++,f[p]={s:new Qi,p:x},f[p].s.curves=a.curves,h&&p++,d[p]=[]):d[p].push({h:a,p:x[0]});if(!f[0])return t(r);if(f.length>1){let m=!1,v=0;for(let _=0,y=f.length;_<y;_++)u[_]=[];for(let _=0,y=f.length;_<y;_++){let T=d[_];for(let S=0;S<T.length;S++){let C=T[S],R=!0;for(let w=0;w<f.length;w++)n(C.p,f[w].p)&&(_!==w&&v++,R?(R=!1,u[w].push(C)):m=!0);R&&u[_].push(C)}}v>0&&m===!1&&(d=u)}let g;for(let m=0,v=f.length;m<v;m++){l=f[m].s,c.push(l),g=d[m];for(let _=0,y=g.length;_<y;_++)l.holes.push(g[_].h)}return c}},Af=class extends xi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};Cf=class{static contain(e,t){return ev(e,t)}static cover(e,t){return tv(e,t)}static fill(e){return nv(e)}static getByteLength(e,t,n,i){return Wf(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});var ne={};S0(ne,{ACESFilmicToneMapping:()=>Vp,AddEquation:()=>vs,AddOperation:()=>Op,AdditiveAnimationBlendMode:()=>Vf,AdditiveBlending:()=>da,AgXToneMapping:()=>Gp,AlphaFormat:()=>Bf,AlwaysCompare:()=>rm,AlwaysDepth:()=>bc,AlwaysStencilFunc:()=>Su,AmbientLight:()=>cc,AnimationAction:()=>yc,AnimationClip:()=>or,AnimationLoader:()=>Vu,AnimationMixer:()=>Qu,AnimationObjectGroup:()=>ju,AnimationUtils:()=>ku,ArcCurve:()=>Rl,ArrayCamera:()=>gc,ArrowHelper:()=>wf,AttachedBindMode:()=>bu,Audio:()=>_c,AudioAnalyser:()=>Ku,AudioContext:()=>fa,AudioListener:()=>Ju,AudioLoader:()=>Yu,AxesHelper:()=>Tf,BackSide:()=>gn,BasicDepthPacking:()=>$p,BasicShadowMap:()=>U1,BatchedMesh:()=>bl,Bone:()=>Zo,BooleanKeyframeTrack:()=>ns,Box2:()=>uf,Box3:()=>nn,Box3Helper:()=>bf,BoxGeometry:()=>ts,BoxHelper:()=>Mf,BufferAttribute:()=>Tt,BufferGeometry:()=>Qe,BufferGeometryLoader:()=>mc,ByteType:()=>Uf,Cache:()=>ki,Camera:()=>Nr,CameraHelper:()=>yf,CanvasTexture:()=>$o,CapsuleGeometry:()=>Tl,CatmullRomCurve3:()=>Pl,CineonToneMapping:()=>kp,CircleGeometry:()=>El,ClampToEdgeWrapping:()=>In,Clock:()=>xc,Color:()=>_e,ColorKeyframeTrack:()=>ca,ColorManagement:()=>mt,CompressedArrayTexture:()=>Ou,CompressedCubeTexture:()=>Bu,CompressedTexture:()=>Br,CompressedTextureLoader:()=>Hu,ConeGeometry:()=>tr,ConstantAlphaFactor:()=>Up,ConstantColorFactor:()=>Dp,Controls:()=>Af,CubeCamera:()=>dl,CubeReflectionMapping:()=>os,CubeRefractionMapping:()=>Cs,CubeTexture:()=>$s,CubeTextureLoader:()=>Gu,CubeUVReflectionMapping:()=>Wr,CubicBezierCurve:()=>jo,CubicBezierCurve3:()=>Il,CubicInterpolant:()=>tc,CullFaceBack:()=>Rf,CullFaceFront:()=>gp,CullFaceFrontBack:()=>L1,CullFaceNone:()=>mp,Curve:()=>ii,CurvePath:()=>Ll,CustomBlending:()=>_p,CustomToneMapping:()=>Hp,CylinderGeometry:()=>ws,Cylindrical:()=>cf,Data3DTexture:()=>Lr,DataArrayTexture:()=>Dr,DataTexture:()=>yn,DataTextureLoader:()=>Wu,DataUtils:()=>Eu,DecrementStencilOp:()=>Y1,DecrementWrapStencilOp:()=>J1,DefaultLoadingManager:()=>dm,DepthFormat:()=>Rr,DepthStencilFormat:()=>Zr,DepthTexture:()=>er,DetachedBindMode:()=>Xp,DirectionalLight:()=>lc,DirectionalLightHelper:()=>vf,DiscreteInterpolant:()=>nc,DodecahedronGeometry:()=>Al,DoubleSide:()=>vi,DstAlphaFactor:()=>Ap,DstColorFactor:()=>Rp,DynamicCopyUsage:()=>hg,DynamicDrawUsage:()=>sg,DynamicReadUsage:()=>ag,EdgesGeometry:()=>Cl,EllipseCurve:()=>zr,EqualCompare:()=>tm,EqualDepth:()=>wc,EqualStencilFunc:()=>Q1,EquirectangularReflectionMapping:()=>ma,EquirectangularRefractionMapping:()=>ga,Euler:()=>ni,EventDispatcher:()=>xi,ExternalTexture:()=>Ko,ExtrudeGeometry:()=>Ol,FileLoader:()=>Ri,Float16BufferAttribute:()=>Du,Float32BufferAttribute:()=>Ce,FloatType:()=>Mn,Fog:()=>gl,FogExp2:()=>ml,FramebufferTexture:()=>Fu,FrontSide:()=>es,Frustum:()=>Ss,FrustumArray:()=>Ml,GLBufferAttribute:()=>rf,GLSL1:()=>fg,GLSL3:()=>Gf,GreaterCompare:()=>nm,GreaterDepth:()=>Ec,GreaterEqualCompare:()=>sm,GreaterEqualDepth:()=>Tc,GreaterEqualStencilFunc:()=>ig,GreaterStencilFunc:()=>tg,GridHelper:()=>xf,Group:()=>xs,HalfFloatType:()=>Rs,HemisphereLight:()=>sc,HemisphereLightHelper:()=>gf,IcosahedronGeometry:()=>Bl,ImageBitmapLoader:()=>qu,ImageLoader:()=>ar,ImageUtils:()=>fl,IncrementStencilOp:()=>q1,IncrementWrapStencilOp:()=>Z1,InstancedBufferAttribute:()=>bs,InstancedBufferGeometry:()=>pc,InstancedInterleavedBuffer:()=>sf,InstancedMesh:()=>js,Int16BufferAttribute:()=>Pu,Int32BufferAttribute:()=>Iu,Int8BufferAttribute:()=>Au,IntType:()=>Rc,InterleavedBuffer:()=>Or,InterleavedBufferAttribute:()=>Ks,Interpolant:()=>nr,InterpolateDiscrete:()=>Bo,InterpolateLinear:()=>ul,InterpolateSmooth:()=>rl,InterpolationSamplingMode:()=>mg,InterpolationSamplingType:()=>pg,InvertStencilOp:()=>$1,KeepStencilOp:()=>Ws,KeyframeTrack:()=>Vn,LOD:()=>_l,LatheGeometry:()=>zl,Layers:()=>Ur,LessCompare:()=>em,LessDepth:()=>Sc,LessEqualCompare:()=>Hf,LessEqualDepth:()=>Zs,LessEqualStencilFunc:()=>eg,LessStencilFunc:()=>j1,Light:()=>Gi,LightProbe:()=>fc,Line:()=>Hi,Line3:()=>ff,LineBasicMaterial:()=>mn,LineCurve:()=>Qo,LineCurve3:()=>Dl,LineDashedMaterial:()=>ec,LineLoop:()=>Sl,LineSegments:()=>_i,LinearFilter:()=>Wt,LinearInterpolant:()=>la,LinearMipMapLinearFilter:()=>qp,LinearMipMapNearestFilter:()=>O1,LinearMipmapLinearFilter:()=>yi,LinearMipmapNearestFilter:()=>xa,LinearSRGBColorSpace:()=>Js,LinearToneMapping:()=>Bp,LinearTransfer:()=>ko,Loader:()=>Sn,LoaderUtils:()=>ua,LoadingManager:()=>ha,LoopOnce:()=>Yp,LoopPingPong:()=>Jp,LoopRepeat:()=>Zp,MOUSE:()=>I1,Material:()=>rn,MaterialLoader:()=>dc,MathUtils:()=>gg,Matrix2:()=>hf,Matrix3:()=>tt,Matrix4:()=>qe,MaxEquation:()=>bp,Mesh:()=>Ut,MeshBasicMaterial:()=>Vi,MeshDepthMaterial:()=>oa,MeshDistanceMaterial:()=>aa,MeshLambertMaterial:()=>jl,MeshMatcapMaterial:()=>Ql,MeshNormalMaterial:()=>Kl,MeshPhongMaterial:()=>Jl,MeshPhysicalMaterial:()=>Zl,MeshStandardMaterial:()=>ra,MeshToonMaterial:()=>$l,MinEquation:()=>Mp,MirroredRepeatWrapping:()=>Oo,MixOperation:()=>Fp,MultiplyBlending:()=>Df,MultiplyOperation:()=>pa,NearestFilter:()=>Jt,NearestMipMapLinearFilter:()=>F1,NearestMipMapNearestFilter:()=>N1,NearestMipmapLinearFilter:()=>Xr,NearestMipmapNearestFilter:()=>Lf,NeutralToneMapping:()=>Wp,NeverCompare:()=>Qp,NeverDepth:()=>Mc,NeverStencilFunc:()=>K1,NoBlending:()=>ss,NoColorSpace:()=>as,NoToneMapping:()=>rs,NormalAnimationBlendMode:()=>lh,NormalBlending:()=>Ys,NotEqualCompare:()=>im,NotEqualDepth:()=>Ac,NotEqualStencilFunc:()=>ng,NumberKeyframeTrack:()=>ir,Object3D:()=>yt,ObjectLoader:()=>Xu,ObjectSpaceNormalMap:()=>jp,OctahedronGeometry:()=>sa,OneFactor:()=>wp,OneMinusConstantAlphaFactor:()=>Np,OneMinusConstantColorFactor:()=>Lp,OneMinusDstAlphaFactor:()=>Cp,OneMinusDstColorFactor:()=>Pp,OneMinusSrcAlphaFactor:()=>hl,OneMinusSrcColorFactor:()=>Ep,OrthographicCamera:()=>As,PCFShadowMap:()=>Pf,PCFSoftShadowMap:()=>xp,PMREMGenerator:()=>hh,Path:()=>kr,PerspectiveCamera:()=>Yt,Plane:()=>Oi,PlaneGeometry:()=>Ci,PlaneHelper:()=>Sf,PointLight:()=>ac,PointLightHelper:()=>mf,Points:()=>Qs,PointsMaterial:()=>Jo,PolarGridHelper:()=>_f,PolyhedronGeometry:()=>Ts,PositionalAudio:()=>$u,PropertyBinding:()=>Rt,PropertyMixer:()=>vc,QuadraticBezierCurve:()=>ea,QuadraticBezierCurve3:()=>ta,Quaternion:()=>vn,QuaternionKeyframeTrack:()=>sr,QuaternionLinearInterpolant:()=>ic,RED_GREEN_RGTC2_Format:()=>oh,RED_RGTC1_Format:()=>sh,REVISION:()=>pp,RGBADepthPacking:()=>Kp,RGBAFormat:()=>sn,RGBAIntegerFormat:()=>Lc,RGBA_ASTC_10x10_Format:()=>jc,RGBA_ASTC_10x5_Format:()=>Jc,RGBA_ASTC_10x6_Format:()=>$c,RGBA_ASTC_10x8_Format:()=>Kc,RGBA_ASTC_12x10_Format:()=>Qc,RGBA_ASTC_12x12_Format:()=>eh,RGBA_ASTC_4x4_Format:()=>Vc,RGBA_ASTC_5x4_Format:()=>Hc,RGBA_ASTC_5x5_Format:()=>Gc,RGBA_ASTC_6x5_Format:()=>Wc,RGBA_ASTC_6x6_Format:()=>Xc,RGBA_ASTC_8x5_Format:()=>qc,RGBA_ASTC_8x6_Format:()=>Yc,RGBA_ASTC_8x8_Format:()=>Zc,RGBA_BPTC_Format:()=>th,RGBA_ETC2_EAC_Format:()=>kc,RGBA_PVRTC_2BPPV1_Format:()=>Oc,RGBA_PVRTC_4BPPV1_Format:()=>Fc,RGBA_S3TC_DXT1_Format:()=>ya,RGBA_S3TC_DXT3_Format:()=>Ma,RGBA_S3TC_DXT5_Format:()=>ba,RGBDepthPacking:()=>H1,RGBFormat:()=>zf,RGBIntegerFormat:()=>B1,RGB_BPTC_SIGNED_Format:()=>nh,RGB_BPTC_UNSIGNED_Format:()=>ih,RGB_ETC1_Format:()=>Bc,RGB_ETC2_Format:()=>zc,RGB_PVRTC_2BPPV1_Format:()=>Nc,RGB_PVRTC_4BPPV1_Format:()=>Uc,RGB_S3TC_DXT1_Format:()=>va,RGDepthPacking:()=>G1,RGFormat:()=>kf,RGIntegerFormat:()=>Dc,RawShaderMaterial:()=>Yl,Ray:()=>ys,Raycaster:()=>of,RectAreaLight:()=>hc,RedFormat:()=>Jr,RedIntegerFormat:()=>_a,ReinhardToneMapping:()=>zp,RenderTarget:()=>Wo,RenderTarget3D:()=>ef,RepeatWrapping:()=>Ai,ReplaceStencilOp:()=>X1,ReverseSubtractEquation:()=>yp,RingGeometry:()=>kl,SIGNED_RED_GREEN_RGTC2_Format:()=>ah,SIGNED_RED_RGTC1_Format:()=>rh,SRGBColorSpace:()=>zn,SRGBTransfer:()=>Pt,Scene:()=>Ms,ShaderChunk:()=>at,ShaderLib:()=>Xi,ShaderMaterial:()=>pn,ShadowMaterial:()=>ql,Shape:()=>Qi,ShapeGeometry:()=>Vl,ShapePath:()=>Ef,ShapeUtils:()=>Ei,ShortType:()=>Nf,Skeleton:()=>yl,SkeletonHelper:()=>pf,SkinnedMesh:()=>vl,Source:()=>zi,Sphere:()=>jt,SphereGeometry:()=>Es,Spherical:()=>lf,SphericalHarmonics3:()=>uc,SplineCurve:()=>na,SpotLight:()=>oc,SpotLightHelper:()=>df,Sprite:()=>xl,SpriteMaterial:()=>Yo,SrcAlphaFactor:()=>cl,SrcAlphaSaturateFactor:()=>Ip,SrcColorFactor:()=>Tp,StaticCopyUsage:()=>cg,StaticDrawUsage:()=>Vo,StaticReadUsage:()=>og,StereoCamera:()=>Zu,StreamCopyUsage:()=>ug,StreamDrawUsage:()=>rg,StreamReadUsage:()=>lg,StringKeyframeTrack:()=>is,SubtractEquation:()=>vp,SubtractiveBlending:()=>If,TOUCH:()=>D1,TangentSpaceNormalMap:()=>Ps,TetrahedronGeometry:()=>Hl,Texture:()=>$t,TextureLoader:()=>Gr,TextureUtils:()=>Cf,Timer:()=>af,TimestampQuery:()=>dg,TorusGeometry:()=>Hr,TorusKnotGeometry:()=>Gl,Triangle:()=>Bi,TriangleFanDrawMode:()=>V1,TriangleStripDrawMode:()=>k1,TrianglesDrawMode:()=>z1,TubeGeometry:()=>Wl,UVMapping:()=>Cc,Uint16BufferAttribute:()=>Xo,Uint32BufferAttribute:()=>qo,Uint8BufferAttribute:()=>Cu,Uint8ClampedBufferAttribute:()=>Ru,Uniform:()=>tf,UniformsGroup:()=>nf,UniformsLib:()=>ye,UniformsUtils:()=>hm,UnsignedByteType:()=>si,UnsignedInt101111Type:()=>Of,UnsignedInt248Type:()=>Yr,UnsignedInt5999Type:()=>Ff,UnsignedIntType:()=>Pi,UnsignedShort4444Type:()=>Pc,UnsignedShort5551Type:()=>Ic,UnsignedShortType:()=>qr,VSMShadowMap:()=>Wi,Vector2:()=>j,Vector3:()=>P,Vector4:()=>vt,VectorKeyframeTrack:()=>rr,VideoFrameTexture:()=>Nu,VideoTexture:()=>wl,WebGL3DRenderTarget:()=>Tu,WebGLArrayRenderTarget:()=>wu,WebGLCoordinateSystem:()=>ti,WebGLCubeRenderTarget:()=>pl,WebGLRenderTarget:()=>bn,WebGLRenderer:()=>Im,WebGLUtils:()=>t2,WebGPUCoordinateSystem:()=>Pr,WebXRController:()=>Fr,WireframeGeometry:()=>Xl,WrapAroundEnding:()=>zo,ZeroCurvatureEnding:()=>Xs,ZeroFactor:()=>Sp,ZeroSlopeEnding:()=>qs,ZeroStencilOp:()=>W1,createCanvasElement:()=>lm});function $g(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function sv(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}function zM(s,e,t,n,i,r,o){let a=new _e(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,T=p(_);T===null?m(a,l):T&&T.isColor&&(m(T,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let T=p(y);T&&(T.isCubeTexture||T.mapping===Wr)?(h===void 0&&(h=new Ut(new ts(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:$r(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Kr.copy(y.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(BM.makeRotationFromEuler(Kr)),h.material.toneMapped=mt.getTransfer(T.colorSpace)!==Pt,(u!==T||f!==T.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ut(new Ci(2,2),new pn({name:"BackgroundMaterial",uniforms:$r(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=mt.getTransfer(T.colorSpace)!==Pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(Xf,cm(s)),n.buffers.color.setClear(Xf.r,Xf.g,Xf.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:g,dispose:v}}function kM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,D,N,k,B){let V=!1,H=u(k,N,D);r!==H&&(r=H,c(r.object)),V=d(b,k,N,B),V&&p(b,k,N,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(b,D,N,k),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,D,N){let k=N.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let V=B[D.id];V===void 0&&(V={},B[D.id]=V);let H=V[k];return H===void 0&&(H=f(l()),V[k]=H),H}function f(b){let D=[],N=[],k=[];for(let B=0;B<t;B++)D[B]=0,N[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:k,object:b,attributes:{},index:null}}function d(b,D,N,k){let B=r.attributes,V=D.attributes,H=0,te=N.getAttributes();for(let q in te)if(te[q].location>=0){let be=B[q],Ue=V[q];if(Ue===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(Ue=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(Ue=b.instanceColor)),be===void 0||be.attribute!==Ue||Ue&&be.data!==Ue.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function p(b,D,N,k){let B={},V=D.attributes,H=0,te=N.getAttributes();for(let q in te)if(te[q].location>=0){let be=V[q];be===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(be=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(be=b.instanceColor));let Ue={};Ue.attribute=be,be&&be.data&&(Ue.data=be.data),B[q]=Ue,H++}r.attributes=B,r.attributesNum=H,r.index=k}function x(){let b=r.newAttributes;for(let D=0,N=b.length;D<N;D++)b[D]=0}function g(b){m(b,0)}function m(b,D){let N=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;N[b]=1,k[b]===0&&(s.enableVertexAttribArray(b),k[b]=1),B[b]!==D&&(s.vertexAttribDivisor(b,D),B[b]=D)}function v(){let b=r.newAttributes,D=r.enabledAttributes;for(let N=0,k=D.length;N<k;N++)D[N]!==b[N]&&(s.disableVertexAttribArray(N),D[N]=0)}function _(b,D,N,k,B,V,H){H===!0?s.vertexAttribIPointer(b,D,N,B,V):s.vertexAttribPointer(b,D,N,k,B,V)}function y(b,D,N,k){x();let B=k.attributes,V=N.getAttributes(),H=D.defaultAttributeValues;for(let te in V){let q=V[te];if(q.location>=0){let fe=B[te];if(fe===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor)),fe!==void 0){let be=fe.normalized,Ue=fe.itemSize,st=e.get(fe);if(st===void 0)continue;let xt=st.buffer,It=st.type,bt=st.bytesPerElement,J=It===s.INT||It===s.UNSIGNED_INT||fe.gpuType===Rc;if(fe.isInterleavedBufferAttribute){let oe=fe.data,Le=oe.stride,Ge=fe.offset;if(oe.isInstancedInterleavedBuffer){for(let Oe=0;Oe<q.locationSize;Oe++)m(q.location+Oe,oe.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Oe=0;Oe<q.locationSize;Oe++)g(q.location+Oe);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let Oe=0;Oe<q.locationSize;Oe++)_(q.location+Oe,Ue/q.locationSize,It,be,Le*bt,(Ge+Ue/q.locationSize*Oe)*bt,J)}else{if(fe.isInstancedBufferAttribute){for(let oe=0;oe<q.locationSize;oe++)m(q.location+oe,fe.meshPerAttribute);b.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let oe=0;oe<q.locationSize;oe++)g(q.location+oe);s.bindBuffer(s.ARRAY_BUFFER,xt);for(let oe=0;oe<q.locationSize;oe++)_(q.location+oe,Ue/q.locationSize,It,be,Ue*bt,Ue/q.locationSize*oe*bt,J)}}else if(H!==void 0){let be=H[te];if(be!==void 0)switch(be.length){case 2:s.vertexAttrib2fv(q.location,be);break;case 3:s.vertexAttrib3fv(q.location,be);break;case 4:s.vertexAttrib4fv(q.location,be);break;default:s.vertexAttrib1fv(q.location,be)}}}}v()}function T(){R();for(let b in n){let D=n[b];for(let N in D){let k=D[N];for(let B in k)h(k[B].object),delete k[B];delete D[N]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let N in D){let k=D[N];for(let B in k)h(k[B].object),delete k[B];delete D[N]}delete n[b.id]}function C(b){for(let D in n){let N=n[D];if(N[b.id]===void 0)continue;let k=N[b.id];for(let B in k)h(k[B].object),delete k[B];delete N[b.id]}}function R(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function VM(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function HM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==sn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===Rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==si&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Mn&&!R)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function GM(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Oi,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,y=m.clippingState||null;l.value=y,y=h(p,f,_,d);for(let T=0;T!==_;++T)y[T]=t[T];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function WM(s){let e=new WeakMap;function t(o,a){return a===ma?o.mapping=os:a===ga&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ma||a===ga)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new pl(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function qM(s){let e=[],t=[],n=[],i=s,r=s-wa+1+Ag.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-wa?l=Ag[o-s+wa-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*d),_=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let S=0;S<d;S++){let C=S%3*2/3-1,R=S>2?0:-1,w=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];v.set(w,x*p*S),_.set(f,g*p*S);let b=[S,S,S,S,S,S];y.set(b,m*p*S)}let T=new Qe;T.setAttribute("position",new Tt(v,x)),T.setAttribute("uv",new Tt(_,g)),T.setAttribute("faceIndex",new Tt(y,m)),e.push(T),i>wa&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pg(s,e,t){let n=new bn(s,e,t);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qf(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function YM(s,e,t){let n=new Float32Array(eo),i=new P(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:eo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Ig(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Dg(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Dm(){return`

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
	`}function ZM(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ma||l===ga,h=l===os||l===Cs;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new hh(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new hh(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function JM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Go("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $M(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let T=v[_+0],S=v[_+1],C=v[_+2];f.push(T,S,S,C,C,T)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let T=_+0,S=_+1,C=_+2;f.push(T,S,S,C,C,T)}}else return;let g=new(am(f)?qo:Xo)(f,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function KM(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*x[v];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function jM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function QM(s,e,t){let n=new WeakMap,i=new vt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*u),C=new Dr(S,y,T,u);C.type=Mn,C.needsUpdate=!0;let R=_*4;for(let b=0;b<u;b++){let D=g[b],N=m[b],k=v[b],B=y*T*4*b;for(let V=0;V<D.count;V++){let H=V*R;d===!0&&(i.fromBufferAttribute(D,V),S[B+H+0]=i.x,S[B+H+1]=i.y,S[B+H+2]=i.z,S[B+H+3]=0),p===!0&&(i.fromBufferAttribute(N,V),S[B+H+4]=i.x,S[B+H+5]=i.y,S[B+H+6]=i.z,S[B+H+7]=0),x===!0&&(i.fromBufferAttribute(k,V),S[B+H+8]=i.x,S[B+H+9]=i.y,S[B+H+10]=i.z,S[B+H+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new j(y,T)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function e4(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function Ea(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Ug[i];if(r===void 0&&(r=new Float32Array(i),Ug[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function on(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function an(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Zf(s,e){let t=Ng[e];t===void 0&&(t=new Int32Array(e),Ng[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function t4(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function n4(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2fv(this.addr,e),an(t,e)}}function i4(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;s.uniform3fv(this.addr,e),an(t,e)}}function s4(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4fv(this.addr,e),an(t,e)}}function r4(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Bg.set(n),s.uniformMatrix2fv(this.addr,!1,Bg),an(t,n)}}function o4(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Og.set(n),s.uniformMatrix3fv(this.addr,!1,Og),an(t,n)}}function a4(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;Fg.set(n),s.uniformMatrix4fv(this.addr,!1,Fg),an(t,n)}}function l4(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function c4(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2iv(this.addr,e),an(t,e)}}function h4(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3iv(this.addr,e),an(t,e)}}function u4(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4iv(this.addr,e),an(t,e)}}function f4(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function d4(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;s.uniform2uiv(this.addr,e),an(t,e)}}function p4(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;s.uniform3uiv(this.addr,e),an(t,e)}}function m4(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;s.uniform4uiv(this.addr,e),an(t,e)}}function g4(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Lg.compareFunction=Hf,r=Lg):r=Kg,t.setTexture2D(e||r,i)}function x4(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Qg,i)}function _4(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||e2,i)}function v4(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||jg,i)}function y4(s){switch(s){case 5126:return t4;case 35664:return n4;case 35665:return i4;case 35666:return s4;case 35674:return r4;case 35675:return o4;case 35676:return a4;case 5124:case 35670:return l4;case 35667:case 35671:return c4;case 35668:case 35672:return h4;case 35669:case 35673:return u4;case 5125:return f4;case 36294:return d4;case 36295:return p4;case 36296:return m4;case 35678:case 36198:case 36298:case 36306:case 35682:return g4;case 35679:case 36299:case 36307:return x4;case 35680:case 36300:case 36308:case 36293:return _4;case 36289:case 36303:case 36311:case 36292:return v4}}function M4(s,e){s.uniform1fv(this.addr,e)}function b4(s,e){let t=Ea(e,this.size,2);s.uniform2fv(this.addr,t)}function S4(s,e){let t=Ea(e,this.size,3);s.uniform3fv(this.addr,t)}function w4(s,e){let t=Ea(e,this.size,4);s.uniform4fv(this.addr,t)}function T4(s,e){let t=Ea(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function E4(s,e){let t=Ea(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function A4(s,e){let t=Ea(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function C4(s,e){s.uniform1iv(this.addr,e)}function R4(s,e){s.uniform2iv(this.addr,e)}function P4(s,e){s.uniform3iv(this.addr,e)}function I4(s,e){s.uniform4iv(this.addr,e)}function D4(s,e){s.uniform1uiv(this.addr,e)}function L4(s,e){s.uniform2uiv(this.addr,e)}function U4(s,e){s.uniform3uiv(this.addr,e)}function N4(s,e){s.uniform4uiv(this.addr,e)}function F4(s,e,t){let n=this.cache,i=e.length,r=Zf(t,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Kg,r[o])}function O4(s,e,t){let n=this.cache,i=e.length,r=Zf(t,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Qg,r[o])}function B4(s,e,t){let n=this.cache,i=e.length,r=Zf(t,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||e2,r[o])}function z4(s,e,t){let n=this.cache,i=e.length,r=Zf(t,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||jg,r[o])}function k4(s){switch(s){case 5126:return M4;case 35664:return b4;case 35665:return S4;case 35666:return w4;case 35674:return T4;case 35675:return E4;case 35676:return A4;case 5124:case 35670:return C4;case 35667:case 35671:return R4;case 35668:case 35672:return P4;case 35669:case 35673:return I4;case 5125:return D4;case 36294:return L4;case 36295:return U4;case 36296:return N4;case 35678:case 36198:case 36298:case 36306:case 35682:return F4;case 35679:case 36299:case 36307:return O4;case 35680:case 36300:case 36308:case 36293:return B4;case 36289:case 36303:case 36311:case 36292:return z4}}function zg(s,e){s.seq.push(e),s.map[e.id]=e}function V4(s,e,t){let n=s.name,i=n.length;for(bm.lastIndex=0;;){let r=bm.exec(n),o=bm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){zg(t,c===void 0?new Sm(a,s,e):new wm(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Tm(a),zg(t,u)),t=u}}}function kg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function W4(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function X4(s){mt._getMatrix(Vg,mt.workingColorSpace,s);let e=`mat3( ${Vg.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case ko:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+W4(s.getShaderSource(e),a)}else return r}function q4(s,e){let t=X4(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y4(s,e){let t;switch(e){case Bp:t="Linear";break;case zp:t="Reinhard";break;case kp:t="Cineon";break;case Vp:t="ACESFilmic";break;case Gp:t="AgX";break;case Wp:t="Neutral";break;case Hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Z4(){mt.getLuminanceCoefficients(Yf);let s=Yf.x.toFixed(4),e=Yf.y.toFixed(4),t=Yf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J4(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ch).join(`
`)}function $4(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K4(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ch(s){return s!==""}function Gg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Em(s){return s.replace(j4,eb)}function eb(s,e){let t=at[e];if(t===void 0){let n=Q4.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Em(t)}function Xg(s){return s.replace(tb,nb)}function nb(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qg(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ib(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Pf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===xp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function sb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case os:case Cs:e="ENVMAP_TYPE_CUBE";break;case Wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rb(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Cs:e="ENVMAP_MODE_REFRACTION";break}return e}function ob(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case pa:e="ENVMAP_BLENDING_MULTIPLY";break;case Fp:e="ENVMAP_BLENDING_MIX";break;case Op:e="ENVMAP_BLENDING_ADD";break}return e}function ab(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lb(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ib(t),c=sb(t),h=rb(t),u=ob(t),f=ab(t),d=J4(t),p=$4(r),x=i.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ch).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ch).join(`
`),m.length>0&&(m+=`
`)):(g=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ch).join(`
`),m=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?at.tonemapping_pars_fragment:"",t.toneMapping!==rs?Y4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,q4("linearToOutputTexel",t.outputColorSpace),Z4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ch).join(`
`)),o=Em(o),o=Gg(o,t),o=Wg(o,t),a=Em(a),a=Gg(a,t),a=Wg(a,t),o=Xg(o),a=Xg(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+o,y=v+m+a,T=kg(i,i.VERTEX_SHADER,_),S=kg(i,i.FRAGMENT_SHADER,y);i.attachShader(x,T),i.attachShader(x,S),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(D){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x)||"",k=i.getShaderInfoLog(T)||"",B=i.getShaderInfoLog(S)||"",V=N.trim(),H=k.trim(),te=B.trim(),q=!0,fe=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,S);else{let be=Hg(i,T,"vertex"),Ue=Hg(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+be+`
`+Ue)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||te==="")&&(fe=!1);fe&&(D.diagnostics={runnable:q,programLog:V,vertexShader:{log:H,prefix:g},fragmentShader:{log:te,prefix:m}})}i.deleteShader(T),i.deleteShader(S),R=new Ta(i,x),w=K4(i,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,H4)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G4++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}function hb(s,e,t,n,i,r,o){let a=new Ur,l=new Am,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,D,N,k){let B=N.fog,V=k.geometry,H=w.isMeshStandardMaterial?N.environment:null,te=(w.isMeshStandardMaterial?t:e).get(w.envMap||H),q=te&&te.mapping===Wr?te.image.height:null,fe=p[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ue=be!==void 0?be.length:0,st=0;V.morphAttributes.position!==void 0&&(st=1),V.morphAttributes.normal!==void 0&&(st=2),V.morphAttributes.color!==void 0&&(st=3);let xt,It,bt,J;if(fe){let Ct=Xi[fe];xt=Ct.vertexShader,It=Ct.fragmentShader}else xt=w.vertexShader,It=w.fragmentShader,l.update(w),bt=l.getVertexShaderID(w),J=l.getFragmentShaderID(w);let oe=s.getRenderTarget(),Le=s.state.buffers.depth.getReversed(),Ge=k.isInstancedMesh===!0,Oe=k.isBatchedMesh===!0,dt=!!w.map,Nt=!!w.matcap,L=!!te,re=!!w.aoMap,Q=!!w.lightMap,K=!!w.bumpMap,$=!!w.normalMap,me=!!w.displacementMap,le=!!w.emissiveMap,ge=!!w.metalnessMap,nt=!!w.roughnessMap,et=w.anisotropy>0,I=w.clearcoat>0,E=w.dispersion>0,z=w.iridescence>0,Y=w.sheen>0,se=w.transmission>0,Z=et&&!!w.anisotropyMap,Ve=I&&!!w.clearcoatMap,pe=I&&!!w.clearcoatNormalMap,Be=I&&!!w.clearcoatRoughnessMap,ze=z&&!!w.iridescenceMap,ce=z&&!!w.iridescenceThicknessMap,Ae=Y&&!!w.sheenColorMap,$e=Y&&!!w.sheenRoughnessMap,He=!!w.specularMap,we=!!w.specularColorMap,ot=!!w.specularIntensityMap,U=se&&!!w.transmissionMap,de=se&&!!w.thicknessMap,xe=!!w.gradientMap,Ne=!!w.alphaMap,he=w.alphaTest>0,ee=!!w.alphaHash,ke=!!w.extensions,it=rs;w.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(it=s.toneMapping);let Ft={shaderID:fe,shaderType:w.type,shaderName:w.name,vertexShader:xt,fragmentShader:It,defines:w.defines,customVertexShaderID:bt,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Oe,batchingColor:Oe&&k._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&k.instanceColor!==null,instancingMorph:Ge&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Js,alphaToCoverage:!!w.alphaToCoverage,map:dt,matcap:Nt,envMap:L,envMapMode:L&&te.mapping,envMapCubeUVHeight:q,aoMap:re,lightMap:Q,bumpMap:K,normalMap:$,displacementMap:f&&me,emissiveMap:le,normalMapObjectSpace:$&&w.normalMapType===jp,normalMapTangentSpace:$&&w.normalMapType===Ps,metalnessMap:ge,roughnessMap:nt,anisotropy:et,anisotropyMap:Z,clearcoat:I,clearcoatMap:Ve,clearcoatNormalMap:pe,clearcoatRoughnessMap:Be,dispersion:E,iridescence:z,iridescenceMap:ze,iridescenceThicknessMap:ce,sheen:Y,sheenColorMap:Ae,sheenRoughnessMap:$e,specularMap:He,specularColorMap:we,specularIntensityMap:ot,transmission:se,transmissionMap:U,thicknessMap:de,gradientMap:xe,opaque:w.transparent===!1&&w.blending===Ys&&w.alphaToCoverage===!1,alphaMap:Ne,alphaTest:he,alphaHash:ee,combine:w.combine,mapUv:dt&&x(w.map.channel),aoMapUv:re&&x(w.aoMap.channel),lightMapUv:Q&&x(w.lightMap.channel),bumpMapUv:K&&x(w.bumpMap.channel),normalMapUv:$&&x(w.normalMap.channel),displacementMapUv:me&&x(w.displacementMap.channel),emissiveMapUv:le&&x(w.emissiveMap.channel),metalnessMapUv:ge&&x(w.metalnessMap.channel),roughnessMapUv:nt&&x(w.roughnessMap.channel),anisotropyMapUv:Z&&x(w.anisotropyMap.channel),clearcoatMapUv:Ve&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:$e&&x(w.sheenRoughnessMap.channel),specularMapUv:He&&x(w.specularMap.channel),specularColorMapUv:we&&x(w.specularColorMap.channel),specularIntensityMapUv:ot&&x(w.specularIntensityMap.channel),transmissionMapUv:U&&x(w.transmissionMap.channel),thicknessMapUv:de&&x(w.thicknessMap.channel),alphaMapUv:Ne&&x(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&($||et),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(dt||Ne),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Le,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:st,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:dt&&w.map.isVideoTexture===!0&&mt.getTransfer(w.map.colorSpace)===Pt,decodeVideoTextureEmissive:le&&w.emissiveMap.isVideoTexture===!0&&mt.getTransfer(w.emissiveMap.colorSpace)===Pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===vi,flipSided:w.side===gn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function m(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)b.push(D),b.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(v(b,w),_(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function v(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let b=p[w.type],D;if(b){let N=Xi[b];D=hm.clone(N.uniforms)}else D=w.uniforms;return D}function T(w,b){let D;for(let N=0,k=h.length;N<k;N++){let B=h[N];if(B.cacheKey===b){D=B,++D.usedTimes;break}}return D===void 0&&(D=new lb(s,b,w,r),h.push(D)),D}function S(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:R}}function ub(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function fb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Yg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Zg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,p,x,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||fb),n.length>1&&n.sort(f||Yg),i.length>1&&i.sort(f||Yg)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function db(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Zg,s.set(n,[o])):i>=r.length?(o=new Zg,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function pb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new _e};break;case"SpotLight":t={position:new P,direction:new P,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function mb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new j,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function xb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function _b(s){let e=new pb,t=mb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new qe,o=new qe;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,T=0,S=0,C=0;c.sort(xb);for(let w=0,b=c.length;w<b;w++){let D=c[w],N=D.color,k=D.intensity,B=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=N.r*k,u+=N.g*k,f+=N.b*k;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],k);C++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let te=D.shadow,q=t.get(D);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=D.shadow.matrix,v++}n.directional[d]=H,d++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(N).multiplyScalar(k),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[x]=H;let te=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,te.updateMatrices(D),D.castShadow&&S++),n.spotLightMatrix[x]=te.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=V,y++}x++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(N).multiplyScalar(k),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=H,g++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let te=D.shadow,q=t.get(D);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,q.shadowCameraNear=te.camera.near,q.shadowCameraFar=te.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=V,n.pointShadowMatrix[p]=D.shadow.matrix,_++}n.point[p]=H,p++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(k),H.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[m]=H,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==T||R.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,R.directionalLength=d,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=T,R.numLightProbes=C,n.version=gb++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Jg(s){let e=new _b(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function vb(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Jg(s),e.set(i,[a])):r>=o.length?(a=new Jg(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function bb(s,e,t){let n=new Ss,i=new j,r=new j,o=new vt,a=new oa({depthPacking:Kp}),l=new aa,c={},h=t.maxTextureSize,u={[es]:gn,[gn]:es,[vi]:vi},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new j},radius:{value:4}},vertexShader:yb,fragmentShader:Mb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Qe;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ut(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pf;let m=this.type;this.render=function(S,C,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let w=s.getRenderTarget(),b=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ss),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=m!==Wi&&this.type===Wi,B=m===Wi&&this.type!==Wi;for(let V=0,H=S.length;V<H;V++){let te=S[V],q=te.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let fe=q.getFrameExtents();if(i.multiply(fe),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/fe.x),i.x=r.x*fe.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/fe.y),i.y=r.y*fe.y,q.mapSize.y=r.y)),q.map===null||k===!0||B===!0){let Ue=this.type!==Wi?{minFilter:Jt,magFilter:Jt}:{};q.map!==null&&q.map.dispose(),q.map=new bn(i.x,i.y,Ue),q.map.texture.name=te.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let be=q.getViewportCount();for(let Ue=0;Ue<be;Ue++){let st=q.getViewport(Ue);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),N.viewport(o),q.updateMatrices(te,Ue),n=q.getFrustum(),y(C,R,q.camera,te,this.type)}q.isPointLightShadow!==!0&&this.type===Wi&&v(q,R),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,b,D)};function v(S,C){let R=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new bn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(C,null,R,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(C,null,R,d,x,null)}function _(S,C,R,w){let b=null,D=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)b=D;else if(b=R.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=b.uuid,k=C.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let V=B[k];V===void 0&&(V=b.clone(),B[k]=V,C.addEventListener("dispose",T)),b=V}if(b.visible=C.visible,b.wireframe=C.wireframe,w===Wi?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=s.properties.get(b);N.light=R}return b}function y(S,C,R,w,b){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Wi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let k=e.update(S),B=S.material;if(Array.isArray(B)){let V=k.groups;for(let H=0,te=V.length;H<te;H++){let q=V[H],fe=B[q.materialIndex];if(fe&&fe.visible){let be=_(S,fe,w,b);S.onBeforeShadow(s,S,C,R,k,be,q),s.renderBufferDirect(R,null,k,be,S,q),S.onAfterShadow(s,S,C,R,k,be,q)}}}else if(B.visible){let V=_(S,B,w,b);S.onBeforeShadow(s,S,C,R,k,V,null),s.renderBufferDirect(R,null,k,V,S,null),S.onAfterShadow(s,S,C,R,k,V,null)}}let N=S.children;for(let k=0,B=N.length;k<B;k++)y(N[k],C,R,w,b)}function T(S){S.target.removeEventListener("dispose",T);for(let R in c){let w=c[R],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function wb(s,e){function t(){let U=!1,de=new vt,xe=null,Ne=new vt(0,0,0,0);return{setMask:function(he){xe!==he&&!U&&(s.colorMask(he,he,he,he),xe=he)},setLocked:function(he){U=he},setClear:function(he,ee,ke,it,Ft){Ft===!0&&(he*=it,ee*=it,ke*=it),de.set(he,ee,ke,it),Ne.equals(de)===!1&&(s.clearColor(he,ee,ke,it),Ne.copy(de))},reset:function(){U=!1,xe=null,Ne.set(-1,0,0,0)}}}function n(){let U=!1,de=!1,xe=null,Ne=null,he=null;return{setReversed:function(ee){if(de!==ee){let ke=e.get("EXT_clip_control");ee?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),de=ee;let it=he;he=null,this.setClear(it)}},getReversed:function(){return de},setTest:function(ee){ee?oe(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(ee){xe!==ee&&!U&&(s.depthMask(ee),xe=ee)},setFunc:function(ee){if(de&&(ee=Sb[ee]),Ne!==ee){switch(ee){case Mc:s.depthFunc(s.NEVER);break;case bc:s.depthFunc(s.ALWAYS);break;case Sc:s.depthFunc(s.LESS);break;case Zs:s.depthFunc(s.LEQUAL);break;case wc:s.depthFunc(s.EQUAL);break;case Tc:s.depthFunc(s.GEQUAL);break;case Ec:s.depthFunc(s.GREATER);break;case Ac:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ne=ee}},setLocked:function(ee){U=ee},setClear:function(ee){he!==ee&&(de&&(ee=1-ee),s.clearDepth(ee),he=ee)},reset:function(){U=!1,xe=null,Ne=null,he=null,de=!1}}}function i(){let U=!1,de=null,xe=null,Ne=null,he=null,ee=null,ke=null,it=null,Ft=null;return{setTest:function(Ct){U||(Ct?oe(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(Ct){de!==Ct&&!U&&(s.stencilMask(Ct),de=Ct)},setFunc:function(Ct,cs,$i){(xe!==Ct||Ne!==cs||he!==$i)&&(s.stencilFunc(Ct,cs,$i),xe=Ct,Ne=cs,he=$i)},setOp:function(Ct,cs,$i){(ee!==Ct||ke!==cs||it!==$i)&&(s.stencilOp(Ct,cs,$i),ee=Ct,ke=cs,it=$i)},setLocked:function(Ct){U=Ct},setClear:function(Ct){Ft!==Ct&&(s.clearStencil(Ct),Ft=Ct)},reset:function(){U=!1,de=null,xe=null,Ne=null,he=null,ee=null,ke=null,it=null,Ft=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,T=null,S=null,C=new _e(0,0,0),R=0,w=!1,b=null,D=null,N=null,k=null,B=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=te>=1):q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=te>=2);let fe=null,be={},Ue=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),xt=new vt().fromArray(Ue),It=new vt().fromArray(st);function bt(U,de,xe,Ne){let he=new Uint8Array(4),ee=s.createTexture();s.bindTexture(U,ee),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<xe;ke++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Ne,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(de+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return ee}let J={};J[s.TEXTURE_2D]=bt(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=bt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=bt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=bt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(s.DEPTH_TEST),o.setFunc(Zs),K(!1),$(Rf),oe(s.CULL_FACE),re(ss);function oe(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Le(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ge(U,de){return u[U]!==de?(s.bindFramebuffer(U,de),u[U]=de,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=de),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=de),!0):!1}function Oe(U,de){let xe=d,Ne=!1;if(U){xe=f.get(de),xe===void 0&&(xe=[],f.set(de,xe));let he=U.textures;if(xe.length!==he.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let ee=0,ke=he.length;ee<ke;ee++)xe[ee]=s.COLOR_ATTACHMENT0+ee;xe.length=he.length,Ne=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,Ne=!0);Ne&&s.drawBuffers(xe)}function dt(U){return p!==U?(s.useProgram(U),p=U,!0):!1}let Nt={[vs]:s.FUNC_ADD,[vp]:s.FUNC_SUBTRACT,[yp]:s.FUNC_REVERSE_SUBTRACT};Nt[Mp]=s.MIN,Nt[bp]=s.MAX;let L={[Sp]:s.ZERO,[wp]:s.ONE,[Tp]:s.SRC_COLOR,[cl]:s.SRC_ALPHA,[Ip]:s.SRC_ALPHA_SATURATE,[Rp]:s.DST_COLOR,[Ap]:s.DST_ALPHA,[Ep]:s.ONE_MINUS_SRC_COLOR,[hl]:s.ONE_MINUS_SRC_ALPHA,[Pp]:s.ONE_MINUS_DST_COLOR,[Cp]:s.ONE_MINUS_DST_ALPHA,[Dp]:s.CONSTANT_COLOR,[Lp]:s.ONE_MINUS_CONSTANT_COLOR,[Up]:s.CONSTANT_ALPHA,[Np]:s.ONE_MINUS_CONSTANT_ALPHA};function re(U,de,xe,Ne,he,ee,ke,it,Ft,Ct){if(U===ss){x===!0&&(Le(s.BLEND),x=!1);return}if(x===!1&&(oe(s.BLEND),x=!0),U!==_p){if(U!==g||Ct!==w){if((m!==vs||y!==vs)&&(s.blendEquation(s.FUNC_ADD),m=vs,y=vs),Ct)switch(U){case Ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case da:s.blendFunc(s.ONE,s.ONE);break;case If:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Df:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case da:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case If:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Df:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,_=null,T=null,S=null,C.set(0,0,0),R=0,g=U,w=Ct}return}he=he||de,ee=ee||xe,ke=ke||Ne,(de!==m||he!==y)&&(s.blendEquationSeparate(Nt[de],Nt[he]),m=de,y=he),(xe!==v||Ne!==_||ee!==T||ke!==S)&&(s.blendFuncSeparate(L[xe],L[Ne],L[ee],L[ke]),v=xe,_=Ne,T=ee,S=ke),(it.equals(C)===!1||Ft!==R)&&(s.blendColor(it.r,it.g,it.b,Ft),C.copy(it),R=Ft),g=U,w=!1}function Q(U,de){U.side===vi?Le(s.CULL_FACE):oe(s.CULL_FACE);let xe=U.side===gn;de&&(xe=!xe),K(xe),U.blending===Ys&&U.transparent===!1?re(ss):re(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ne=U.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(U){b!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),b=U)}function $(U){U!==mp?(oe(s.CULL_FACE),U!==D&&(U===Rf?s.cullFace(s.BACK):U===gp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),D=U}function me(U){U!==N&&(H&&s.lineWidth(U),N=U)}function le(U,de,xe){U?(oe(s.POLYGON_OFFSET_FILL),(k!==de||B!==xe)&&(s.polygonOffset(de,xe),k=de,B=xe)):Le(s.POLYGON_OFFSET_FILL)}function ge(U){U?oe(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function nt(U){U===void 0&&(U=s.TEXTURE0+V-1),fe!==U&&(s.activeTexture(U),fe=U)}function et(U,de,xe){xe===void 0&&(fe===null?xe=s.TEXTURE0+V-1:xe=fe);let Ne=be[xe];Ne===void 0&&(Ne={type:void 0,texture:void 0},be[xe]=Ne),(Ne.type!==U||Ne.texture!==de)&&(fe!==xe&&(s.activeTexture(xe),fe=xe),s.bindTexture(U,de||J[U]),Ne.type=U,Ne.texture=de)}function I(){let U=be[fe];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ve(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(U){xt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),xt.copy(U))}function $e(U){It.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),It.copy(U))}function He(U,de){let xe=c.get(de);xe===void 0&&(xe=new WeakMap,c.set(de,xe));let Ne=xe.get(U);Ne===void 0&&(Ne=s.getUniformBlockIndex(de,U.name),xe.set(U,Ne))}function we(U,de){let Ne=c.get(de).get(U);l.get(de)!==Ne&&(s.uniformBlockBinding(de,Ne,U.__bindingPointIndex),l.set(de,Ne))}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},fe=null,be={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,T=null,S=null,C=new _e(0,0,0),R=0,w=!1,b=null,D=null,N=null,k=null,B=null,xt.set(0,0,s.canvas.width,s.canvas.height),It.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:oe,disable:Le,bindFramebuffer:Ge,drawBuffers:Oe,useProgram:dt,setBlending:re,setMaterial:Q,setFlipSided:K,setCullFace:$,setLineWidth:me,setPolygonOffset:le,setScissorTest:ge,activeTexture:nt,bindTexture:et,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:z,texImage2D:ze,texImage3D:ce,updateUBOMapping:He,uniformBlockBinding:we,texStorage2D:pe,texStorage3D:Be,texSubImage2D:Y,texSubImage3D:se,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ve,scissor:Ae,viewport:$e,reset:ot}}function Tb(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new j,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return d?new OffscreenCanvas(I,E):Ho("canvas")}function x(I,E,z){let Y=1,se=et(I);if((se.width>z||se.height>z)&&(Y=z/Math.max(se.width,se.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(Y*se.width),Ve=Math.floor(Y*se.height);u===void 0&&(u=p(Z,Ve));let pe=E?p(Z,Ve):u;return pe.width=Z,pe.height=Ve,pe.getContext("2d").drawImage(I,0,0,Z,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+Ve+")."),pe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(I,E,z,Y,se=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=E;if(E===s.RED&&(z===s.FLOAT&&(Z=s.R32F),z===s.HALF_FLOAT&&(Z=s.R16F),z===s.UNSIGNED_BYTE&&(Z=s.R8)),E===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.R8UI),z===s.UNSIGNED_SHORT&&(Z=s.R16UI),z===s.UNSIGNED_INT&&(Z=s.R32UI),z===s.BYTE&&(Z=s.R8I),z===s.SHORT&&(Z=s.R16I),z===s.INT&&(Z=s.R32I)),E===s.RG&&(z===s.FLOAT&&(Z=s.RG32F),z===s.HALF_FLOAT&&(Z=s.RG16F),z===s.UNSIGNED_BYTE&&(Z=s.RG8)),E===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RG8UI),z===s.UNSIGNED_SHORT&&(Z=s.RG16UI),z===s.UNSIGNED_INT&&(Z=s.RG32UI),z===s.BYTE&&(Z=s.RG8I),z===s.SHORT&&(Z=s.RG16I),z===s.INT&&(Z=s.RG32I)),E===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),z===s.UNSIGNED_INT&&(Z=s.RGB32UI),z===s.BYTE&&(Z=s.RGB8I),z===s.SHORT&&(Z=s.RGB16I),z===s.INT&&(Z=s.RGB32I)),E===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),z===s.UNSIGNED_INT&&(Z=s.RGBA32UI),z===s.BYTE&&(Z=s.RGBA8I),z===s.SHORT&&(Z=s.RGBA16I),z===s.INT&&(Z=s.RGBA32I)),E===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),E===s.RGBA){let Ve=se?ko:mt.getTransfer(Y);z===s.FLOAT&&(Z=s.RGBA32F),z===s.HALF_FLOAT&&(Z=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Z=Ve===Pt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(I,E){let z;return I?E===null||E===Pi||E===Yr?z=s.DEPTH24_STENCIL8:E===Mn?z=s.DEPTH32F_STENCIL8:E===qr&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pi||E===Yr?z=s.DEPTH_COMPONENT24:E===Mn?z=s.DEPTH_COMPONENT32F:E===qr&&(z=s.DEPTH_COMPONENT16),z}function T(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Jt&&I.minFilter!==Wt?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=I.target;E.removeEventListener("dispose",S),R(E),E.isVideoTexture&&h.delete(E)}function C(I){let E=I.target;E.removeEventListener("dispose",C),b(E)}function R(I){let E=n.get(I);if(E.__webglInit===void 0)return;let z=I.source,Y=f.get(z);if(Y){let se=Y[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(I),Object.keys(Y).length===0&&f.delete(z)}n.remove(I)}function w(I){let E=n.get(I);s.deleteTexture(E.__webglTexture);let z=I.source,Y=f.get(z);delete Y[E.__cacheKey],o.memory.textures--}function b(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(E.__webglFramebuffer[Y]))for(let se=0;se<E.__webglFramebuffer[Y].length;se++)s.deleteFramebuffer(E.__webglFramebuffer[Y][se]);else s.deleteFramebuffer(E.__webglFramebuffer[Y]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[Y])}else{if(Array.isArray(E.__webglFramebuffer))for(let Y=0;Y<E.__webglFramebuffer.length;Y++)s.deleteFramebuffer(E.__webglFramebuffer[Y]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Y=0;Y<E.__webglColorRenderbuffer.length;Y++)E.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[Y]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let z=I.textures;for(let Y=0,se=z.length;Y<se;Y++){let Z=n.get(z[Y]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(z[Y])}n.remove(I)}let D=0;function N(){D=0}function k(){let I=D;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),D+=1,I}function B(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function V(I,E){let z=n.get(I);if(I.isVideoTexture&&ge(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,I,E);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+E)}function H(I,E){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){J(z,I,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+E)}function te(I,E){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){J(z,I,E);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+E)}function q(I,E){let z=n.get(I);if(I.version>0&&z.__version!==I.version){oe(z,I,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+E)}let fe={[Ai]:s.REPEAT,[In]:s.CLAMP_TO_EDGE,[Oo]:s.MIRRORED_REPEAT},be={[Jt]:s.NEAREST,[Lf]:s.NEAREST_MIPMAP_NEAREST,[Xr]:s.NEAREST_MIPMAP_LINEAR,[Wt]:s.LINEAR,[xa]:s.LINEAR_MIPMAP_NEAREST,[yi]:s.LINEAR_MIPMAP_LINEAR},Ue={[Qp]:s.NEVER,[rm]:s.ALWAYS,[em]:s.LESS,[Hf]:s.LEQUAL,[tm]:s.EQUAL,[sm]:s.GEQUAL,[nm]:s.GREATER,[im]:s.NOTEQUAL};function st(I,E){if(E.type===Mn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Wt||E.magFilter===xa||E.magFilter===Xr||E.magFilter===yi||E.minFilter===Wt||E.minFilter===xa||E.minFilter===Xr||E.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,fe[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,fe[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,fe[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,be[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,be[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Jt||E.minFilter!==Xr&&E.minFilter!==yi||E.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function xt(I,E){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));let Y=E.source,se=f.get(Y);se===void 0&&(se={},f.set(Y,se));let Z=B(E);if(Z!==I.__cacheKey){se[Z]===void 0&&(se[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),se[Z].usedTimes++;let Ve=se[I.__cacheKey];Ve!==void 0&&(se[I.__cacheKey].usedTimes--,Ve.usedTimes===0&&w(E)),I.__cacheKey=Z,I.__webglTexture=se[Z].texture}return z}function It(I,E,z){return Math.floor(Math.floor(I/z)/E)}function bt(I,E,z,Y){let Z=I.updateRanges;if(Z.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,z,Y,E.data);else{Z.sort((ce,Ae)=>ce.start-Ae.start);let Ve=0;for(let ce=1;ce<Z.length;ce++){let Ae=Z[Ve],$e=Z[ce],He=Ae.start+Ae.count,we=It($e.start,E.width,4),ot=It(Ae.start,E.width,4);$e.start<=He+1&&we===ot&&It($e.start+$e.count-1,E.width,4)===we?Ae.count=Math.max(Ae.count,$e.start+$e.count-Ae.start):(++Ve,Z[Ve]=$e)}Z.length=Ve+1;let pe=s.getParameter(s.UNPACK_ROW_LENGTH),Be=s.getParameter(s.UNPACK_SKIP_PIXELS),ze=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let ce=0,Ae=Z.length;ce<Ae;ce++){let $e=Z[ce],He=Math.floor($e.start/4),we=Math.ceil($e.count/4),ot=He%E.width,U=Math.floor(He/E.width),de=we,xe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,ot,U,de,xe,z,Y,E.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,pe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Be),s.pixelStorei(s.UNPACK_SKIP_ROWS,ze)}}function J(I,E,z){let Y=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Y=s.TEXTURE_3D);let se=xt(I,E),Z=E.source;t.bindTexture(Y,I.__webglTexture,s.TEXTURE0+z);let Ve=n.get(Z);if(Z.version!==Ve.__version||se===!0){t.activeTexture(s.TEXTURE0+z);let pe=mt.getPrimaries(mt.workingColorSpace),Be=E.colorSpace===as?null:mt.getPrimaries(E.colorSpace),ze=E.colorSpace===as||pe===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let ce=x(E.image,!1,i.maxTextureSize);ce=nt(E,ce);let Ae=r.convert(E.format,E.colorSpace),$e=r.convert(E.type),He=_(E.internalFormat,Ae,$e,E.colorSpace,E.isVideoTexture);st(Y,E);let we,ot=E.mipmaps,U=E.isVideoTexture!==!0,de=Ve.__version===void 0||se===!0,xe=Z.dataReady,Ne=T(E,ce);if(E.isDepthTexture)He=y(E.format===Zr,E.type),de&&(U?t.texStorage2D(s.TEXTURE_2D,1,He,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,He,ce.width,ce.height,0,Ae,$e,null));else if(E.isDataTexture)if(ot.length>0){U&&de&&t.texStorage2D(s.TEXTURE_2D,Ne,He,ot[0].width,ot[0].height);for(let he=0,ee=ot.length;he<ee;he++)we=ot[he],U?xe&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,we.width,we.height,Ae,$e,we.data):t.texImage2D(s.TEXTURE_2D,he,He,we.width,we.height,0,Ae,$e,we.data);E.generateMipmaps=!1}else U?(de&&t.texStorage2D(s.TEXTURE_2D,Ne,He,ce.width,ce.height),xe&&bt(E,ce,Ae,$e)):t.texImage2D(s.TEXTURE_2D,0,He,ce.width,ce.height,0,Ae,$e,ce.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){U&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,He,ot[0].width,ot[0].height,ce.depth);for(let he=0,ee=ot.length;he<ee;he++)if(we=ot[he],E.format!==sn)if(Ae!==null)if(U){if(xe)if(E.layerUpdates.size>0){let ke=Wf(we.width,we.height,E.format,E.type);for(let it of E.layerUpdates){let Ft=we.data.subarray(it*ke/we.data.BYTES_PER_ELEMENT,(it+1)*ke/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,it,we.width,we.height,1,Ae,Ft)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,we.width,we.height,ce.depth,Ae,we.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,He,we.width,we.height,ce.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?xe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,we.width,we.height,ce.depth,Ae,$e,we.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,He,we.width,we.height,ce.depth,0,Ae,$e,we.data)}else{U&&de&&t.texStorage2D(s.TEXTURE_2D,Ne,He,ot[0].width,ot[0].height);for(let he=0,ee=ot.length;he<ee;he++)we=ot[he],E.format!==sn?Ae!==null?U?xe&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,we.width,we.height,Ae,we.data):t.compressedTexImage2D(s.TEXTURE_2D,he,He,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?xe&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,we.width,we.height,Ae,$e,we.data):t.texImage2D(s.TEXTURE_2D,he,He,we.width,we.height,0,Ae,$e,we.data)}else if(E.isDataArrayTexture)if(U){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,He,ce.width,ce.height,ce.depth),xe)if(E.layerUpdates.size>0){let he=Wf(ce.width,ce.height,E.format,E.type);for(let ee of E.layerUpdates){let ke=ce.data.subarray(ee*he/ce.data.BYTES_PER_ELEMENT,(ee+1)*he/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,ce.width,ce.height,1,Ae,$e,ke)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ae,$e,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,ce.width,ce.height,ce.depth,0,Ae,$e,ce.data);else if(E.isData3DTexture)U?(de&&t.texStorage3D(s.TEXTURE_3D,Ne,He,ce.width,ce.height,ce.depth),xe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ae,$e,ce.data)):t.texImage3D(s.TEXTURE_3D,0,He,ce.width,ce.height,ce.depth,0,Ae,$e,ce.data);else if(E.isFramebufferTexture){if(de)if(U)t.texStorage2D(s.TEXTURE_2D,Ne,He,ce.width,ce.height);else{let he=ce.width,ee=ce.height;for(let ke=0;ke<Ne;ke++)t.texImage2D(s.TEXTURE_2D,ke,He,he,ee,0,Ae,$e,null),he>>=1,ee>>=1}}else if(ot.length>0){if(U&&de){let he=et(ot[0]);t.texStorage2D(s.TEXTURE_2D,Ne,He,he.width,he.height)}for(let he=0,ee=ot.length;he<ee;he++)we=ot[he],U?xe&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Ae,$e,we):t.texImage2D(s.TEXTURE_2D,he,He,Ae,$e,we);E.generateMipmaps=!1}else if(U){if(de){let he=et(ce);t.texStorage2D(s.TEXTURE_2D,Ne,He,he.width,he.height)}xe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,$e,ce)}else t.texImage2D(s.TEXTURE_2D,0,He,Ae,$e,ce);g(E)&&m(Y),Ve.__version=Z.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function oe(I,E,z){if(E.image.length!==6)return;let Y=xt(I,E),se=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+z);let Z=n.get(se);if(se.version!==Z.__version||Y===!0){t.activeTexture(s.TEXTURE0+z);let Ve=mt.getPrimaries(mt.workingColorSpace),pe=E.colorSpace===as?null:mt.getPrimaries(E.colorSpace),Be=E.colorSpace===as||Ve===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let ze=E.isCompressedTexture||E.image[0].isCompressedTexture,ce=E.image[0]&&E.image[0].isDataTexture,Ae=[];for(let ee=0;ee<6;ee++)!ze&&!ce?Ae[ee]=x(E.image[ee],!0,i.maxCubemapSize):Ae[ee]=ce?E.image[ee].image:E.image[ee],Ae[ee]=nt(E,Ae[ee]);let $e=Ae[0],He=r.convert(E.format,E.colorSpace),we=r.convert(E.type),ot=_(E.internalFormat,He,we,E.colorSpace),U=E.isVideoTexture!==!0,de=Z.__version===void 0||Y===!0,xe=se.dataReady,Ne=T(E,$e);st(s.TEXTURE_CUBE_MAP,E);let he;if(ze){U&&de&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,ot,$e.width,$e.height);for(let ee=0;ee<6;ee++){he=Ae[ee].mipmaps;for(let ke=0;ke<he.length;ke++){let it=he[ke];E.format!==sn?He!==null?U?xe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke,0,0,it.width,it.height,He,it.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke,ot,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke,0,0,it.width,it.height,He,we,it.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke,ot,it.width,it.height,0,He,we,it.data)}}}else{if(he=E.mipmaps,U&&de){he.length>0&&Ne++;let ee=et(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,ot,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ce){U?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ae[ee].width,Ae[ee].height,He,we,Ae[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ot,Ae[ee].width,Ae[ee].height,0,He,we,Ae[ee].data);for(let ke=0;ke<he.length;ke++){let Ft=he[ke].image[ee].image;U?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke+1,0,0,Ft.width,Ft.height,He,we,Ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke+1,ot,Ft.width,Ft.height,0,He,we,Ft.data)}}else{U?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,He,we,Ae[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ot,He,we,Ae[ee]);for(let ke=0;ke<he.length;ke++){let it=he[ke];U?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke+1,0,0,He,we,it.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ke+1,ot,He,we,it.image[ee])}}}g(E)&&m(s.TEXTURE_CUBE_MAP),Z.__version=se.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Le(I,E,z,Y,se,Z){let Ve=r.convert(z.format,z.colorSpace),pe=r.convert(z.type),Be=_(z.internalFormat,Ve,pe,z.colorSpace),ze=n.get(E),ce=n.get(z);if(ce.__renderTarget=E,!ze.__hasExternalTextures){let Ae=Math.max(1,E.width>>Z),$e=Math.max(1,E.height>>Z);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,Z,Be,Ae,$e,E.depth,0,Ve,pe,null):t.texImage2D(se,Z,Be,Ae,$e,0,Ve,pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),le(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,se,ce.__webglTexture,0,me(E)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,se,ce.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(I,E,z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let Y=E.depthTexture,se=Y&&Y.isDepthTexture?Y.type:null,Z=y(E.stencilBuffer,se),Ve=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=me(E);le(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe,Z,E.width,E.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,Z,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Z,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ve,s.RENDERBUFFER,I)}else{let Y=E.textures;for(let se=0;se<Y.length;se++){let Z=Y[se],Ve=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),Be=_(Z.internalFormat,Ve,pe,Z.colorSpace),ze=me(E);z&&le(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze,Be,E.width,E.height):le(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze,Be,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Be,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(E.depthTexture);Y.__renderTarget=E,(!Y.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);let se=Y.__webglTexture,Z=me(E);if(E.depthTexture.format===Rr)le(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(E.depthTexture.format===Zr)le(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function dt(I){let E=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Y){let se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Y.removeEventListener("dispose",se)};Y.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=Y}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?Oe(E.__webglFramebuffer[0],I):Oe(E.__webglFramebuffer,I)}else if(z){E.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[Y]),E.__webglDepthbuffer[Y]===void 0)E.__webglDepthbuffer[Y]=s.createRenderbuffer(),Ge(E.__webglDepthbuffer[Y],I,!1);else{let se=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,Z)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Ge(E.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,Z)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(I,E,z){let Y=n.get(I);E!==void 0&&Le(Y.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&dt(I)}function L(I){let E=I.texture,z=n.get(I),Y=n.get(E);I.addEventListener("dispose",C);let se=I.textures,Z=I.isWebGLCubeRenderTarget===!0,Ve=se.length>1;if(Ve||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=E.version,o.memory.textures++),Z){z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[pe]=[];for(let Be=0;Be<E.mipmaps.length;Be++)z.__webglFramebuffer[pe][Be]=s.createFramebuffer()}else z.__webglFramebuffer[pe]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let pe=0;pe<E.mipmaps.length;pe++)z.__webglFramebuffer[pe]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Ve)for(let pe=0,Be=se.length;pe<Be;pe++){let ze=n.get(se[pe]);ze.__webglTexture===void 0&&(ze.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&le(I)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pe=0;pe<se.length;pe++){let Be=se[pe];z.__webglColorRenderbuffer[pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[pe]);let ze=r.convert(Be.format,Be.colorSpace),ce=r.convert(Be.type),Ae=_(Be.internalFormat,ze,ce,Be.colorSpace,I.isXRRenderTarget===!0),$e=me(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,$e,Ae,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,z.__webglColorRenderbuffer[pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ge(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),st(s.TEXTURE_CUBE_MAP,E);for(let pe=0;pe<6;pe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Be=0;Be<E.mipmaps.length;Be++)Le(z.__webglFramebuffer[pe][Be],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be);else Le(z.__webglFramebuffer[pe],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(E)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let pe=0,Be=se.length;pe<Be;pe++){let ze=se[pe],ce=n.get(ze),Ae=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ae=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ce.__webglTexture),st(Ae,ze),Le(z.__webglFramebuffer,I,ze,s.COLOR_ATTACHMENT0+pe,Ae,0),g(ze)&&m(Ae)}t.unbindTexture()}else{let pe=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,Y.__webglTexture),st(pe,E),E.mipmaps&&E.mipmaps.length>0)for(let Be=0;Be<E.mipmaps.length;Be++)Le(z.__webglFramebuffer[Be],I,E,s.COLOR_ATTACHMENT0,pe,Be);else Le(z.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,pe,0);g(E)&&m(pe),t.unbindTexture()}I.depthBuffer&&dt(I)}function re(I){let E=I.textures;for(let z=0,Y=E.length;z<Y;z++){let se=E[z];if(g(se)){let Z=v(I),Ve=n.get(se).__webglTexture;t.bindTexture(Z,Ve),m(Z),t.unbindTexture()}}}let Q=[],K=[];function $(I){if(I.samples>0){if(le(I)===!1){let E=I.textures,z=I.width,Y=I.height,se=s.COLOR_BUFFER_BIT,Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ve=n.get(I),pe=E.length>1;if(pe)for(let ze=0;ze<E.length;ze++)t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);let Be=I.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let ze=0;ze<E.length;ze++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[ze]);let ce=n.get(E[ze]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ce,0)}s.blitFramebuffer(0,0,z,Y,0,0,z,Y,se,s.NEAREST),l===!0&&(Q.length=0,K.length=0,Q.push(s.COLOR_ATTACHMENT0+ze),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Q.push(Z),K.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,K)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pe)for(let ze=0;ze<E.length;ze++){t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[ze]);let ce=n.get(E[ze]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,ce,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function me(I){return Math.min(i.maxSamples,I.samples)}function le(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ge(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function nt(I,E){let z=I.colorSpace,Y=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Js&&z!==as&&(mt.getTransfer(z)===Pt?(Y!==sn||se!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function et(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=q,this.rebindTextures=Nt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=le}function t2(s,e){function t(n,i=as){let r,o=mt.getTransfer(i);if(n===si)return s.UNSIGNED_BYTE;if(n===Pc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ff)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Of)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uf)return s.BYTE;if(n===Nf)return s.SHORT;if(n===qr)return s.UNSIGNED_SHORT;if(n===Rc)return s.INT;if(n===Pi)return s.UNSIGNED_INT;if(n===Mn)return s.FLOAT;if(n===Rs)return s.HALF_FLOAT;if(n===Bf)return s.ALPHA;if(n===zf)return s.RGB;if(n===sn)return s.RGBA;if(n===Rr)return s.DEPTH_COMPONENT;if(n===Zr)return s.DEPTH_STENCIL;if(n===Jr)return s.RED;if(n===_a)return s.RED_INTEGER;if(n===kf)return s.RG;if(n===Dc)return s.RG_INTEGER;if(n===Lc)return s.RGBA_INTEGER;if(n===va||n===ya||n===Ma||n===ba)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Nc||n===Fc||n===Oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===zc||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===zc)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vc||n===Hc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$c)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===th||n===nh||n===ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===th)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===rh||n===oh||n===ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function Rb(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,cm(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,jr.copy(y),jr.x*=-1,jr.y*=-1,jr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),g.envMapRotation.value.setFromMatrix4(Cb.makeRotationFromEuler(jr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Pb(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=i[v.id];y===void 0&&(p(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",g));let T=_.program;n.updateUBOMapping(v,T);let S=e.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let y=s.createBuffer(),T=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,T,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=i[v.id],y=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,C=y.length;S<C;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,b=R.length;w<b;w++){let D=R[w];if(d(D,S,w,T)===!0){let N=D.__offset,k=Array.isArray(D.value)?D.value:[D.value],B=0;for(let V=0;V<k.length;V++){let H=k[V],te=x(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,N+B,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,B),B+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,_,y,T){let S=v.value,C=_+"_"+y;if(T[C]===void 0)return typeof S=="number"||typeof S=="boolean"?T[C]=S:T[C]=S.clone(),!0;{let R=T[C];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[C]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function p(v){let _=v.uniforms,y=0,T=16;for(let C=0,R=_.length;C<R;C++){let w=Array.isArray(_[C])?_[C]:[_[C]];for(let b=0,D=w.length;b<D;b++){let N=w[b],k=Array.isArray(N.value)?N.value:[N.value];for(let B=0,V=k.length;B<V;B++){let H=k[B],te=x(H),q=y%T,fe=q%te.boundary,be=q+fe;y+=fe,be!==0&&T-be<te.storage&&(y+=T-be),N.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=te.storage}}}let S=y%T;return S>0&&(y+=T-S),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}var rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,_v,vv,yv,Mv,bv,Sv,wv,Tv,Ev,Av,Cv,Rv,Pv,Iv,Dv,Lv,Uv,Nv,Fv,Ov,Bv,zv,kv,Vv,Hv,Gv,Wv,Xv,qv,Yv,Zv,Jv,$v,Kv,jv,Qv,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,_y,vy,yy,My,by,Sy,wy,Ty,Ey,Ay,Cy,Ry,Py,Iy,Dy,Ly,Uy,Ny,Fy,Oy,By,zy,ky,Vy,Hy,Gy,Wy,Xy,qy,Yy,Zy,Jy,$y,Ky,jy,Qy,eM,tM,nM,iM,sM,rM,oM,aM,lM,cM,hM,uM,fM,dM,pM,mM,gM,xM,_M,vM,yM,MM,bM,SM,wM,TM,EM,AM,CM,RM,PM,IM,DM,LM,UM,NM,FM,OM,at,ye,Xi,Xf,Kr,BM,wa,Ag,eo,xm,Cg,_m,vm,ym,Mm,Qr,Sa,Rg,XM,hh,Kg,Lg,jg,Qg,e2,Ug,Ng,Fg,Og,Bg,Sm,wm,Tm,bm,Ta,H4,G4,Vg,Yf,j4,Q4,tb,cb,Am,Cm,gb,yb,Mb,Sb,Eb,Ab,Rm,Pm,jr,Cb,Im,Jf=St(()=>{Re();gm();gm();rv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ov=`#ifdef USE_ALPHAHASH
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
#endif`,av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uv=`#ifdef USE_AOMAP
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
#endif`,fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dv=`#ifdef USE_BATCHING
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
#endif`,pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_v=`#ifdef USE_IRIDESCENCE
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
#endif`,vv=`#ifdef USE_BUMPMAP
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Av=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cv=`#define PI 3.141592653589793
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
} // validated`,Rv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pv=`vec3 transformedNormal = objectNormal;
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
#endif`,Iv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ov=`#ifdef USE_ENVMAP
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
#endif`,Bv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zv=`#ifdef USE_ENVMAP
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
#endif`,kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qv=`#ifdef USE_GRADIENTMAP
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
}`,Yv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$v=`uniform bool receiveShadow;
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
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,jv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ny=`PhysicalMaterial material;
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
#endif`,iy=`struct PhysicalMaterial {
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
}`,sy=`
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
#endif`,ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,oy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,py=`#if defined( USE_POINTS_UV )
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
#endif`,my=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_y=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ay=`#ifdef USE_NORMALMAP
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
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ry=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Py=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gy=`float getShadowMask() {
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
}`,Wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,qy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,Zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,eM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rM=`uniform sampler2D t2D;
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
}`,oM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`#include <common>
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
}`,uM=`#if DEPTH_PACKING == 3200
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
}`,fM=`#define DISTANCE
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
}`,dM=`#define DISTANCE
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
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`uniform float scale;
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
}`,xM=`uniform vec3 diffuse;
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
}`,_M=`#include <common>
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
}`,vM=`uniform vec3 diffuse;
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
}`,yM=`#define LAMBERT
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
}`,MM=`#define LAMBERT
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
}`,bM=`#define MATCAP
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
}`,SM=`#define MATCAP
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
}`,wM=`#define NORMAL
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
}`,TM=`#define NORMAL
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
}`,EM=`#define PHONG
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
}`,AM=`#define PHONG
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
}`,CM=`#define STANDARD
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
}`,RM=`#define STANDARD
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
}`,PM=`#define TOON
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
}`,IM=`#define TOON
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
}`,DM=`uniform float size;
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
}`,LM=`uniform vec3 diffuse;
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
}`,UM=`#include <common>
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
}`,NM=`uniform vec3 color;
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
}`,FM=`uniform float rotation;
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
}`,OM=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:rv,alphahash_pars_fragment:ov,alphamap_fragment:av,alphamap_pars_fragment:lv,alphatest_fragment:cv,alphatest_pars_fragment:hv,aomap_fragment:uv,aomap_pars_fragment:fv,batching_pars_vertex:dv,batching_vertex:pv,begin_vertex:mv,beginnormal_vertex:gv,bsdfs:xv,iridescence_fragment:_v,bumpmap_pars_fragment:vv,clipping_planes_fragment:yv,clipping_planes_pars_fragment:Mv,clipping_planes_pars_vertex:bv,clipping_planes_vertex:Sv,color_fragment:wv,color_pars_fragment:Tv,color_pars_vertex:Ev,color_vertex:Av,common:Cv,cube_uv_reflection_fragment:Rv,defaultnormal_vertex:Pv,displacementmap_pars_vertex:Iv,displacementmap_vertex:Dv,emissivemap_fragment:Lv,emissivemap_pars_fragment:Uv,colorspace_fragment:Nv,colorspace_pars_fragment:Fv,envmap_fragment:Ov,envmap_common_pars_fragment:Bv,envmap_pars_fragment:zv,envmap_pars_vertex:kv,envmap_physical_pars_fragment:Kv,envmap_vertex:Vv,fog_vertex:Hv,fog_pars_vertex:Gv,fog_fragment:Wv,fog_pars_fragment:Xv,gradientmap_pars_fragment:qv,lightmap_pars_fragment:Yv,lights_lambert_fragment:Zv,lights_lambert_pars_fragment:Jv,lights_pars_begin:$v,lights_toon_fragment:jv,lights_toon_pars_fragment:Qv,lights_phong_fragment:ey,lights_phong_pars_fragment:ty,lights_physical_fragment:ny,lights_physical_pars_fragment:iy,lights_fragment_begin:sy,lights_fragment_maps:ry,lights_fragment_end:oy,logdepthbuf_fragment:ay,logdepthbuf_pars_fragment:ly,logdepthbuf_pars_vertex:cy,logdepthbuf_vertex:hy,map_fragment:uy,map_pars_fragment:fy,map_particle_fragment:dy,map_particle_pars_fragment:py,metalnessmap_fragment:my,metalnessmap_pars_fragment:gy,morphinstance_vertex:xy,morphcolor_vertex:_y,morphnormal_vertex:vy,morphtarget_pars_vertex:yy,morphtarget_vertex:My,normal_fragment_begin:by,normal_fragment_maps:Sy,normal_pars_fragment:wy,normal_pars_vertex:Ty,normal_vertex:Ey,normalmap_pars_fragment:Ay,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Ry,clearcoat_pars_fragment:Py,iridescence_pars_fragment:Iy,opaque_fragment:Dy,packing:Ly,premultiplied_alpha_fragment:Uy,project_vertex:Ny,dithering_fragment:Fy,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:ky,shadowmap_pars_vertex:Vy,shadowmap_vertex:Hy,shadowmask_pars_fragment:Gy,skinbase_vertex:Wy,skinning_pars_vertex:Xy,skinning_vertex:qy,skinnormal_vertex:Yy,specularmap_fragment:Zy,specularmap_pars_fragment:Jy,tonemapping_fragment:$y,tonemapping_pars_fragment:Ky,transmission_fragment:jy,transmission_pars_fragment:Qy,uv_pars_fragment:eM,uv_pars_vertex:tM,uv_vertex:nM,worldpos_vertex:iM,background_vert:sM,background_frag:rM,backgroundCube_vert:oM,backgroundCube_frag:aM,cube_vert:lM,cube_frag:cM,depth_vert:hM,depth_frag:uM,distanceRGBA_vert:fM,distanceRGBA_frag:dM,equirect_vert:pM,equirect_frag:mM,linedashed_vert:gM,linedashed_frag:xM,meshbasic_vert:_M,meshbasic_frag:vM,meshlambert_vert:yM,meshlambert_frag:MM,meshmatcap_vert:bM,meshmatcap_frag:SM,meshnormal_vert:wM,meshnormal_frag:TM,meshphong_vert:EM,meshphong_frag:AM,meshphysical_vert:CM,meshphysical_frag:RM,meshtoon_vert:PM,meshtoon_frag:IM,points_vert:DM,points_frag:LM,shadow_vert:UM,shadow_frag:NM,sprite_vert:FM,sprite_frag:OM},ye={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new j(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new j(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Xi={basic:{uniforms:Dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new _e(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Dn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Dn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Dn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new _e(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Dn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Dn([ye.points,ye.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Dn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Dn([ye.common,ye.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Dn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Dn([ye.sprite,ye.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:Dn([ye.common,ye.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:Dn([ye.lights,ye.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Xi.physical={uniforms:Dn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new j(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new j},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new j},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};Xf={r:0,b:0,g:0},Kr=new ni,BM=new qe;wa=4,Ag=[.125,.215,.35,.446,.526,.582],eo=20,xm=new As,Cg=new _e,_m=null,vm=0,ym=0,Mm=!1,Qr=(1+Math.sqrt(5))/2,Sa=1/Qr,Rg=[new P(-Qr,Sa,0),new P(Qr,Sa,0),new P(-Sa,0,Qr),new P(Sa,0,Qr),new P(0,Qr,-Sa),new P(0,Qr,Sa),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],XM=new P,hh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=XM}=r;_m=this._renderer.getRenderTarget(),vm=this._renderer.getActiveCubeFace(),ym=this._renderer.getActiveMipmapLevel(),Mm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_m,vm,ym),this._renderer.xr.enabled=Mm,e.scissorTest=!1,qf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===os||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_m=this._renderer.getRenderTarget(),vm=this._renderer.getActiveCubeFace(),ym=this._renderer.getActiveMipmapLevel(),Mm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:Rs,format:sn,colorSpace:Js,depthBuffer:!1},i=Pg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pg(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qM(r)),this._blurMaterial=YM(r,e,t)}return i}_compileMaterial(e){let t=new Ut(this._lodPlanes[0],e);this._renderer.compile(t,xm)}_sceneToCubeUV(e,t,n,i,r){let l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Cg),u.toneMapping=rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Vi({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new Ut(new ts,x),m=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,m=!0):(x.color.copy(Cg),m=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let T=this._cubeSize;qf(i,y*T,_>2?T:0,T,T),u.setRenderTarget(i),m&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===os||e.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ig());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;qf(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,xm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rg[(i-r-1)%Rg.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ut(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*eo-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):eo;g>eo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${eo}`);let m=[],v=0;for(let C=0;C<eo;++C){let R=C/x,w=Math.exp(-R*R/2);m.push(w),C===0?v+=w:C<g&&(v+=2*w)}for(let C=0;C<m.length;C++)m[C]=m[C]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;let y=this._sizeLods[i],T=3*y*(i>_-wa?i-_+wa:0),S=4*(this._cubeSize-y);qf(t,T,S,3*y,2*y),l.setRenderTarget(t),l.render(u,xm)}};Kg=new $t,Lg=new er(1,1),jg=new Dr,Qg=new Lr,e2=new $s,Ug=[],Ng=[],Fg=new Float32Array(16),Og=new Float32Array(9),Bg=new Float32Array(4);Sm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y4(t.type)}},wm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k4(t.type)}},Tm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},bm=/(\w+)(\])?(\[|\.)?/g;Ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);V4(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};H4=37297,G4=0;Vg=new tt;Yf=new P;j4=/^[ \t]*#include +<([\w\d./]+)>/gm;Q4=new Map;tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;cb=0,Am=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cm(e),t.set(e,n)),n}},Cm=class{constructor(e){this.id=cb++,this.code=e,this.usedTimes=0}};gb=0;yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mb=`uniform sampler2D shadow_pass;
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
}`;Sb={[Mc]:bc,[Sc]:Ec,[wc]:Ac,[Zs]:Tc,[bc]:Mc,[Ec]:Sc,[Ac]:wc,[Tc]:Zs};Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ab=`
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

}`,Rm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:Eb,fragmentShader:Ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pm=class extends xi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Rm,m={},v=t.getContextAttributes(),_=null,y=null,T=[],S=[],C=new j,R=null,w=new Yt;w.viewport=new vt;let b=new Yt;b.viewport=new vt;let D=[w,b],N=new gc,k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=T[J];return oe===void 0&&(oe=new Fr,T[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=T[J];return oe===void 0&&(oe=new Fr,T[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=T[J];return oe===void 0&&(oe=new Fr,T[J]=oe),oe.getHandSpace()};function V(J){let oe=S.indexOf(J.inputSource);if(oe===-1)return;let Le=T[oe];Le!==void 0&&(Le.update(J.inputSource,J.frame,c||o),Le.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",te);for(let J=0;J<T.length;J++){let oe=S[J];oe!==null&&(S[J]=null,T[J].disconnect(oe))}k=null,B=null,g.reset();for(let J in m)delete m[J];e.setRenderTarget(_),d=null,f=null,u=null,i=null,y=null,bt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",H),i.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ge=null,Oe=null;v.depth&&(Oe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=v.stencil?Zr:Rr,Ge=v.stencil?Yr:Pi);let dt={colorFormat:t.RGBA8,depthFormat:Oe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(dt),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new bn(f.textureWidth,f.textureHeight,{format:sn,type:si,depthTexture:new er(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Le={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new bn(d.framebufferWidth,d.framebufferHeight,{format:sn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),bt.setContext(i),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(J){for(let oe=0;oe<J.removed.length;oe++){let Le=J.removed[oe],Ge=S.indexOf(Le);Ge>=0&&(S[Ge]=null,T[Ge].disconnect(Le))}for(let oe=0;oe<J.added.length;oe++){let Le=J.added[oe],Ge=S.indexOf(Le);if(Ge===-1){for(let dt=0;dt<T.length;dt++)if(dt>=S.length){S.push(Le),Ge=dt;break}else if(S[dt]===null){S[dt]=Le,Ge=dt;break}if(Ge===-1)break}let Oe=T[Ge];Oe&&Oe.connect(Le)}}let q=new P,fe=new P;function be(J,oe,Le){q.setFromMatrixPosition(oe.matrixWorld),fe.setFromMatrixPosition(Le.matrixWorld);let Ge=q.distanceTo(fe),Oe=oe.projectionMatrix.elements,dt=Le.projectionMatrix.elements,Nt=Oe[14]/(Oe[10]-1),L=Oe[14]/(Oe[10]+1),re=(Oe[9]+1)/Oe[5],Q=(Oe[9]-1)/Oe[5],K=(Oe[8]-1)/Oe[0],$=(dt[8]+1)/dt[0],me=Nt*K,le=Nt*$,ge=Ge/(-K+$),nt=ge*-K;if(oe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(nt),J.translateZ(ge),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Oe[10]===-1)J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let et=Nt+ge,I=L+ge,E=me-nt,z=le+(Ge-nt),Y=re*L/I*et,se=Q*L/I*et;J.projectionMatrix.makePerspective(E,z,Y,se,et,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Ue(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let oe=J.near,Le=J.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(Le=g.depthFar)),N.near=b.near=w.near=oe,N.far=b.far=w.far=Le,(k!==N.near||B!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,B=N.far),N.layers.mask=J.layers.mask|6,w.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let Ge=J.parent,Oe=N.cameras;Ue(N,Ge);for(let dt=0;dt<Oe.length;dt++)Ue(Oe[dt],Ge);Oe.length===2?be(N,w,b):N.projectionMatrix.copy(w.projectionMatrix),st(J,N,Ge)};function st(J,oe,Le){Le===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(Le.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ir*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(J){return m[J]};let xt=null;function It(J,oe){if(h=oe.getViewerPose(c||o),p=oe,h!==null){let Le=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ge=!1;Le.length!==N.cameras.length&&(N.cameras.length=0,Ge=!0);for(let L=0;L<Le.length;L++){let re=Le[L],Q=null;if(d!==null)Q=d.getViewport(re);else{let $=u.getViewSubImage(f,re);Q=$.viewport,L===0&&(e.setRenderTargetTextures(y,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(y))}let K=D[L];K===void 0&&(K=new Yt,K.layers.enable(L),K.viewport=new vt,D[L]=K),K.matrix.fromArray(re.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(re.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Q.x,Q.y,Q.width,Q.height),L===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ge===!0&&N.cameras.push(K)}let Oe=i.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(Le[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(Oe&&Oe.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<Le.length;L++){let re=Le[L].camera;if(re){let Q=m[re];Q||(Q=new Ko,m[re]=Q);let K=u.getCameraImage(re);Q.sourceTexture=K}}}}for(let Le=0;Le<T.length;Le++){let Ge=S[Le],Oe=T[Le];Ge!==null&&Oe!==void 0&&Oe.update(Ge,oe,c||o)}xt&&xt(J,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let bt=new $g;bt.setAnimationLoop(It),this.setAnimationLoop=function(J){xt=J},this.dispose=function(){}}},jr=new ni,Cb=new qe;Im=class{constructor(e={}){let{canvas:t=lm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=zn;let S=0,C=0,R=null,w=-1,b=null,D=new vt,N=new vt,k=null,B=new _e(0),V=0,H=t.width,te=t.height,q=1,fe=null,be=null,Ue=new vt(0,0,H,te),st=new vt(0,0,H,te),xt=!1,It=new Ss,bt=!1,J=!1,oe=new qe,Le=new P,Ge=new vt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function Nt(){return R===null?q:1}let L=n;function re(A,F){return t.getContext(A,F)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",he,!1),L===null){let F="webgl2";if(L=re(F,A),L===null)throw re(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Q,K,$,me,le,ge,nt,et,I,E,z,Y,se,Z,Ve,pe,Be,ze,ce,Ae,$e,He,we,ot;function U(){Q=new JM(L),Q.init(),He=new t2(L,Q),K=new HM(L,Q,e,He),$=new wb(L,Q),K.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),me=new jM(L),le=new ub,ge=new Tb(L,Q,$,le,K,He,me),nt=new WM(y),et=new ZM(y),I=new sv(L),we=new kM(L,I),E=new $M(L,I,me,we),z=new e4(L,E,I,me),ce=new QM(L,K,ge),pe=new GM(le),Y=new hb(y,nt,et,Q,K,we,pe),se=new Rb(y,le),Z=new db,Ve=new vb(Q),ze=new zM(y,nt,et,$,z,d,l),Be=new bb(y,z,K),ot=new Pb(L,me,K,$),Ae=new VM(L,Q,me),$e=new KM(L,Q,me),me.programs=Y.programs,y.capabilities=K,y.extensions=Q,y.properties=le,y.renderLists=Z,y.shadowMap=Be,y.state=$,y.info=me}U();let de=new Pm(y,L);this.xr=de,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=Q.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Q.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(H,te,!1))},this.getSize=function(A){return A.set(H,te)},this.setSize=function(A,F,W=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,te=F,t.width=Math.floor(A*q),t.height=Math.floor(F*q),W===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(H*q,te*q).floor()},this.setDrawingBufferSize=function(A,F,W){H=A,te=F,q=W,t.width=Math.floor(A*W),t.height=Math.floor(F*W),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(Ue)},this.setViewport=function(A,F,W,X){A.isVector4?Ue.set(A.x,A.y,A.z,A.w):Ue.set(A,F,W,X),$.viewport(D.copy(Ue).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(st)},this.setScissor=function(A,F,W,X){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,F,W,X),$.scissor(N.copy(st).multiplyScalar(q).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){$.setScissorTest(xt=A)},this.setOpaqueSort=function(A){fe=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,W=!0){let X=0;if(A){let O=!1;if(R!==null){let ue=R.texture.format;O=ue===Lc||ue===Dc||ue===_a}if(O){let ue=R.texture.type,Te=ue===si||ue===Pi||ue===qr||ue===Yr||ue===Pc||ue===Ic,Fe=ze.getClearColor(),Pe=ze.getClearAlpha(),Ye=Fe.r,je=Fe.g,We=Fe.b;Te?(p[0]=Ye,p[1]=je,p[2]=We,p[3]=Pe,L.clearBufferuiv(L.COLOR,0,p)):(x[0]=Ye,x[1]=je,x[2]=We,x[3]=Pe,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}F&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",he,!1),ze.dispose(),Z.dispose(),Ve.dispose(),le.dispose(),nt.dispose(),et.dispose(),z.dispose(),we.dispose(),ot.dispose(),Y.dispose(),de.dispose(),de.removeEventListener("sessionstart",$i),de.removeEventListener("sessionend",x0),dr.stop()};function xe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=me.autoReset,F=Be.enabled,W=Be.autoUpdate,X=Be.needsUpdate,O=Be.type;U(),me.autoReset=A,Be.enabled=F,Be.autoUpdate=W,Be.needsUpdate=X,Be.type=O}function he(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){let F=A.target;F.removeEventListener("dispose",ee),ke(F)}function ke(A){it(A),le.remove(A)}function it(A){let F=le.get(A).programs;F!==void 0&&(F.forEach(function(W){Y.releaseProgram(W)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,W,X,O,ue){F===null&&(F=Oe);let Te=O.isMesh&&O.matrixWorld.determinant()<0,Fe=s3(A,F,W,X,O);$.setMaterial(X,Te);let Pe=W.index,Ye=1;if(X.wireframe===!0){if(Pe=E.getWireframeAttribute(W),Pe===void 0)return;Ye=2}let je=W.drawRange,We=W.attributes.position,pt=je.start*Ye,Dt=(je.start+je.count)*Ye;ue!==null&&(pt=Math.max(pt,ue.start*Ye),Dt=Math.min(Dt,(ue.start+ue.count)*Ye)),Pe!==null?(pt=Math.max(pt,0),Dt=Math.min(Dt,Pe.count)):We!=null&&(pt=Math.max(pt,0),Dt=Math.min(Dt,We.count));let Xt=Dt-pt;if(Xt<0||Xt===1/0)return;we.setup(O,X,Fe,W,Pe);let Ot,Lt=Ae;if(Pe!==null&&(Ot=I.get(Pe),Lt=$e,Lt.setIndex(Ot)),O.isMesh)X.wireframe===!0?($.setLineWidth(X.wireframeLinewidth*Nt()),Lt.setMode(L.LINES)):Lt.setMode(L.TRIANGLES);else if(O.isLine){let Xe=X.linewidth;Xe===void 0&&(Xe=1),$.setLineWidth(Xe*Nt()),O.isLineSegments?Lt.setMode(L.LINES):O.isLineLoop?Lt.setMode(L.LINE_LOOP):Lt.setMode(L.LINE_STRIP)}else O.isPoints?Lt.setMode(L.POINTS):O.isSprite&&Lt.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Go("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Lt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Xe=O._multiDrawStarts,Vt=O._multiDrawCounts,wt=O._multiDrawCount,fi=Pe?I.get(Pe).bytesPerElement:1,po=le.get(X).currentProgram.getUniforms();for(let di=0;di<wt;di++)po.setValue(L,"_gl_DrawID",di),Lt.render(Xe[di]/fi,Vt[di])}else if(O.isInstancedMesh)Lt.renderInstances(pt,Xt,O.count);else if(W.isInstancedBufferGeometry){let Xe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Vt=Math.min(W.instanceCount,Xe);Lt.renderInstances(pt,Xt,Vt)}else Lt.render(pt,Xt)};function Ft(A,F,W){A.transparent===!0&&A.side===vi&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,Lh(A,F,W),A.side=es,A.needsUpdate=!0,Lh(A,F,W),A.side=vi):Lh(A,F,W)}this.compile=function(A,F,W=null){W===null&&(W=A),m=Ve.get(W),m.init(F),_.push(m),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),A!==W&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();let X=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ue=O.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){let Fe=ue[Te];Ft(Fe,W,O),X.add(Fe)}else Ft(ue,W,O),X.add(ue)}),m=_.pop(),X},this.compileAsync=function(A,F,W=null){let X=this.compile(A,F,W);return new Promise(O=>{function ue(){if(X.forEach(function(Te){le.get(Te).currentProgram.isReady()&&X.delete(Te)}),X.size===0){O(A);return}setTimeout(ue,10)}Q.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Ct=null;function cs(A){Ct&&Ct(A)}function $i(){dr.stop()}function x0(){dr.start()}let dr=new $g;dr.setAnimationLoop(cs),typeof self<"u"&&dr.setContext(self),this.setAnimationLoop=function(A){Ct=A,de.setAnimationLoop(A),A===null?dr.stop():dr.start()},de.addEventListener("sessionstart",$i),de.addEventListener("sessionend",x0),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(F),F=de.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,F,R),m=Ve.get(A,_.length),m.init(F),_.push(m),oe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),It.setFromProjectionMatrix(oe,ti,F.reversedDepth),J=this.localClippingEnabled,bt=pe.init(this.clippingPlanes,J),g=Z.get(A,v.length),g.init(),v.push(g),de.enabled===!0&&de.isPresenting===!0){let ue=y.xr.getDepthSensingMesh();ue!==null&&gd(ue,F,-1/0,y.sortObjects)}gd(A,F,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(fe,be),dt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,dt&&ze.addToRenderList(g,A),this.info.render.frame++,bt===!0&&pe.beginShadows();let W=m.state.shadowsArray;Be.render(W,A,F),bt===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,O=g.transmissive;if(m.setupLights(),F.isArrayCamera){let ue=F.cameras;if(O.length>0)for(let Te=0,Fe=ue.length;Te<Fe;Te++){let Pe=ue[Te];v0(X,O,A,Pe)}dt&&ze.render(A);for(let Te=0,Fe=ue.length;Te<Fe;Te++){let Pe=ue[Te];_0(g,A,Pe,Pe.viewport)}}else O.length>0&&v0(X,O,A,F),dt&&ze.render(A),_0(g,A,F);R!==null&&C===0&&(ge.updateMultisampleRenderTarget(R),ge.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(y,A,F),we.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],bt===!0&&pe.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function gd(A,F,W,X){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||It.intersectsSprite(A)){X&&Ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(oe);let Te=z.update(A),Fe=A.material;Fe.visible&&g.push(A,Te,Fe,W,Ge.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||It.intersectsObject(A))){let Te=z.update(A),Fe=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ge.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ge.copy(Te.boundingSphere.center)),Ge.applyMatrix4(A.matrixWorld).applyMatrix4(oe)),Array.isArray(Fe)){let Pe=Te.groups;for(let Ye=0,je=Pe.length;Ye<je;Ye++){let We=Pe[Ye],pt=Fe[We.materialIndex];pt&&pt.visible&&g.push(A,Te,pt,W,Ge.z,We)}}else Fe.visible&&g.push(A,Te,Fe,W,Ge.z,null)}}let ue=A.children;for(let Te=0,Fe=ue.length;Te<Fe;Te++)gd(ue[Te],F,W,X)}function _0(A,F,W,X){let O=A.opaque,ue=A.transmissive,Te=A.transparent;m.setupLightsView(W),bt===!0&&pe.setGlobalState(y.clippingPlanes,W),X&&$.viewport(D.copy(X)),O.length>0&&Dh(O,F,W),ue.length>0&&Dh(ue,F,W),Te.length>0&&Dh(Te,F,W),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function v0(A,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new bn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Rs:si,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let ue=m.state.transmissionRenderTarget[X.id],Te=X.viewport||D;ue.setSize(Te.z*y.transmissionResolutionScale,Te.w*y.transmissionResolutionScale);let Fe=y.getRenderTarget(),Pe=y.getActiveCubeFace(),Ye=y.getActiveMipmapLevel();y.setRenderTarget(ue),y.getClearColor(B),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),dt&&ze.render(W);let je=y.toneMapping;y.toneMapping=rs;let We=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),bt===!0&&pe.setGlobalState(y.clippingPlanes,X),Dh(A,W,X),ge.updateMultisampleRenderTarget(ue),ge.updateRenderTargetMipmap(ue),Q.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Dt=0,Xt=F.length;Dt<Xt;Dt++){let Ot=F[Dt],Lt=Ot.object,Xe=Ot.geometry,Vt=Ot.material,wt=Ot.group;if(Vt.side===vi&&Lt.layers.test(X.layers)){let fi=Vt.side;Vt.side=gn,Vt.needsUpdate=!0,y0(Lt,W,X,Xe,Vt,wt),Vt.side=fi,Vt.needsUpdate=!0,pt=!0}}pt===!0&&(ge.updateMultisampleRenderTarget(ue),ge.updateRenderTargetMipmap(ue))}y.setRenderTarget(Fe,Pe,Ye),y.setClearColor(B,V),We!==void 0&&(X.viewport=We),y.toneMapping=je}function Dh(A,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ue=A.length;O<ue;O++){let Te=A[O],Fe=Te.object,Pe=Te.geometry,Ye=Te.group,je=Te.material;je.allowOverride===!0&&X!==null&&(je=X),Fe.layers.test(W.layers)&&y0(Fe,F,W,Pe,je,Ye)}}function y0(A,F,W,X,O,ue){A.onBeforeRender(y,F,W,X,O,ue),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(y,F,W,X,A,ue),O.transparent===!0&&O.side===vi&&O.forceSinglePass===!1?(O.side=gn,O.needsUpdate=!0,y.renderBufferDirect(W,F,X,O,A,ue),O.side=es,O.needsUpdate=!0,y.renderBufferDirect(W,F,X,O,A,ue),O.side=vi):y.renderBufferDirect(W,F,X,O,A,ue),A.onAfterRender(y,F,W,X,O,ue)}function Lh(A,F,W){F.isScene!==!0&&(F=Oe);let X=le.get(A),O=m.state.lights,ue=m.state.shadowsArray,Te=O.state.version,Fe=Y.getParameters(A,O.state,ue,F,W),Pe=Y.getProgramCacheKey(Fe),Ye=X.programs;X.environment=A.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(A.isMeshStandardMaterial?et:nt).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",ee),Ye=new Map,X.programs=Ye);let je=Ye.get(Pe);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===Te)return b0(A,Fe),je}else Fe.uniforms=Y.getUniforms(A),A.onBeforeCompile(Fe,y),je=Y.acquireProgram(Fe,Pe),Ye.set(Pe,je),X.uniforms=Fe.uniforms;let We=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=pe.uniform),b0(A,Fe),X.needsLights=o3(A),X.lightsStateVersion=Te,X.needsLights&&(We.ambientLightColor.value=O.state.ambient,We.lightProbe.value=O.state.probe,We.directionalLights.value=O.state.directional,We.directionalLightShadows.value=O.state.directionalShadow,We.spotLights.value=O.state.spot,We.spotLightShadows.value=O.state.spotShadow,We.rectAreaLights.value=O.state.rectArea,We.ltc_1.value=O.state.rectAreaLTC1,We.ltc_2.value=O.state.rectAreaLTC2,We.pointLights.value=O.state.point,We.pointLightShadows.value=O.state.pointShadow,We.hemisphereLights.value=O.state.hemi,We.directionalShadowMap.value=O.state.directionalShadowMap,We.directionalShadowMatrix.value=O.state.directionalShadowMatrix,We.spotShadowMap.value=O.state.spotShadowMap,We.spotLightMatrix.value=O.state.spotLightMatrix,We.spotLightMap.value=O.state.spotLightMap,We.pointShadowMap.value=O.state.pointShadowMap,We.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=je,X.uniformsList=null,je}function M0(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Ta.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function b0(A,F){let W=le.get(A);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function s3(A,F,W,X,O){F.isScene!==!0&&(F=Oe),ge.resetTextureUnits();let ue=F.fog,Te=X.isMeshStandardMaterial?F.environment:null,Fe=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Js,Pe=(X.isMeshStandardMaterial?et:nt).get(X.envMap||Te),Ye=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,je=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),We=!!W.morphAttributes.position,pt=!!W.morphAttributes.normal,Dt=!!W.morphAttributes.color,Xt=rs;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Xt=y.toneMapping);let Ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Lt=Ot!==void 0?Ot.length:0,Xe=le.get(X),Vt=m.state.lights;if(bt===!0&&(J===!0||A!==b)){let On=A===b&&X.id===w;pe.setState(X,A,On)}let wt=!1;X.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Vt.state.version||Xe.outputColorSpace!==Fe||O.isBatchedMesh&&Xe.batching===!1||!O.isBatchedMesh&&Xe.batching===!0||O.isBatchedMesh&&Xe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Xe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Xe.instancing===!1||!O.isInstancedMesh&&Xe.instancing===!0||O.isSkinnedMesh&&Xe.skinning===!1||!O.isSkinnedMesh&&Xe.skinning===!0||O.isInstancedMesh&&Xe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Xe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Xe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Xe.instancingMorph===!1&&O.morphTexture!==null||Xe.envMap!==Pe||X.fog===!0&&Xe.fog!==ue||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==pe.numPlanes||Xe.numIntersection!==pe.numIntersection)||Xe.vertexAlphas!==Ye||Xe.vertexTangents!==je||Xe.morphTargets!==We||Xe.morphNormals!==pt||Xe.morphColors!==Dt||Xe.toneMapping!==Xt||Xe.morphTargetsCount!==Lt)&&(wt=!0):(wt=!0,Xe.__version=X.version);let fi=Xe.currentProgram;wt===!0&&(fi=Lh(X,F,O));let po=!1,di=!1,Wa=!1,Ht=fi.getUniforms(),Si=Xe.uniforms;if($.useProgram(fi.program)&&(po=!0,di=!0,Wa=!0),X.id!==w&&(w=X.id,di=!0),po||b!==A){$.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ht.setValue(L,"projectionMatrix",A.projectionMatrix),Ht.setValue(L,"viewMatrix",A.matrixWorldInverse);let jn=Ht.map.cameraPosition;jn!==void 0&&jn.setValue(L,Le.setFromMatrixPosition(A.matrixWorld)),K.logarithmicDepthBuffer&&Ht.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ht.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,di=!0,Wa=!0)}if(O.isSkinnedMesh){Ht.setOptional(L,O,"bindMatrix"),Ht.setOptional(L,O,"bindMatrixInverse");let On=O.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Ht.setValue(L,"boneTexture",On.boneTexture,ge))}O.isBatchedMesh&&(Ht.setOptional(L,O,"batchingTexture"),Ht.setValue(L,"batchingTexture",O._matricesTexture,ge),Ht.setOptional(L,O,"batchingIdTexture"),Ht.setValue(L,"batchingIdTexture",O._indirectTexture,ge),Ht.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Ht.setValue(L,"batchingColorTexture",O._colorsTexture,ge));let wi=W.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&ce.update(O,W,fi),(di||Xe.receiveShadow!==O.receiveShadow)&&(Xe.receiveShadow=O.receiveShadow,Ht.setValue(L,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Si.envMap.value=Pe,Si.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Si.envMapIntensity.value=F.environmentIntensity),di&&(Ht.setValue(L,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&r3(Si,Wa),ue&&X.fog===!0&&se.refreshFogUniforms(Si,ue),se.refreshMaterialUniforms(Si,X,q,te,m.state.transmissionRenderTarget[A.id]),Ta.upload(L,M0(Xe),Si,ge)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ta.upload(L,M0(Xe),Si,ge),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ht.setValue(L,"center",O.center),Ht.setValue(L,"modelViewMatrix",O.modelViewMatrix),Ht.setValue(L,"normalMatrix",O.normalMatrix),Ht.setValue(L,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let On=X.uniformsGroups;for(let jn=0,xd=On.length;jn<xd;jn++){let pr=On[jn];ot.update(pr,fi),ot.bind(pr,fi)}}return fi}function r3(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function o3(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,W){let X=le.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),le.get(A.texture).__webglTexture=F,le.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let W=le.get(A);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};let a3=L.createFramebuffer();this.setRenderTarget=function(A,F=0,W=0){R=A,S=F,C=W;let X=!0,O=null,ue=!1,Te=!1;if(A){let Pe=le.get(A);if(Pe.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Pe.__webglFramebuffer===void 0)ge.setupRenderTarget(A);else if(Pe.__hasExternalTextures)ge.rebindTextures(A,le.get(A.texture).__webglTexture,le.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let We=A.depthTexture;if(Pe.__boundDepthTexture!==We){if(We!==null&&le.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(A)}}let Ye=A.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Te=!0);let je=le.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(je[F])?O=je[F][W]:O=je[F],ue=!0):A.samples>0&&ge.useMultisampledRTT(A)===!1?O=le.get(A).__webglMultisampledFramebuffer:Array.isArray(je)?O=je[W]:O=je,D.copy(A.viewport),N.copy(A.scissor),k=A.scissorTest}else D.copy(Ue).multiplyScalar(q).floor(),N.copy(st).multiplyScalar(q).floor(),k=xt;if(W!==0&&(O=a3),$.bindFramebuffer(L.FRAMEBUFFER,O)&&X&&$.drawBuffers(A,O),$.viewport(D),$.scissor(N),$.setScissorTest(k),ue){let Pe=le.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pe.__webglTexture,W)}else if(Te){let Pe=F;for(let Ye=0;Ye<A.textures.length;Ye++){let je=le.get(A.textures[Ye]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ye,je.__webglTexture,W,Pe)}}else if(A!==null&&W!==0){let Pe=le.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pe.__webglTexture,W)}w=-1},this.readRenderTargetPixels=function(A,F,W,X,O,ue,Te,Fe=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe){$.bindFramebuffer(L.FRAMEBUFFER,Pe);try{let Ye=A.textures[Fe],je=Ye.format,We=Ye.type;if(!K.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-X&&W>=0&&W<=A.height-O&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe),L.readPixels(F,W,X,O,He.convert(je),He.convert(We),ue))}finally{let Ye=R!==null?le.get(R).__webglFramebuffer:null;$.bindFramebuffer(L.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,F,W,X,O,ue,Te,Fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Te!==void 0&&(Pe=Pe[Te]),Pe)if(F>=0&&F<=A.width-X&&W>=0&&W<=A.height-O){$.bindFramebuffer(L.FRAMEBUFFER,Pe);let Ye=A.textures[Fe],je=Ye.format,We=Ye.type;if(!K.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,pt),L.bufferData(L.PIXEL_PACK_BUFFER,ue.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe),L.readPixels(F,W,X,O,He.convert(je),He.convert(We),0);let Dt=R!==null?le.get(R).__webglFramebuffer:null;$.bindFramebuffer(L.FRAMEBUFFER,Dt);let Xt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await xg(L,Xt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,pt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ue),L.deleteBuffer(pt),L.deleteSync(Xt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,W=0){let X=Math.pow(2,-W),O=Math.floor(A.image.width*X),ue=Math.floor(A.image.height*X),Te=F!==null?F.x:0,Fe=F!==null?F.y:0;ge.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,Te,Fe,O,ue),$.unbindTexture()};let l3=L.createFramebuffer(),c3=L.createFramebuffer();this.copyTextureToTexture=function(A,F,W=null,X=null,O=0,ue=null){ue===null&&(O!==0?(Go("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=O,O=0):ue=0);let Te,Fe,Pe,Ye,je,We,pt,Dt,Xt,Ot=A.isCompressedTexture?A.mipmaps[ue]:A.image;if(W!==null)Te=W.max.x-W.min.x,Fe=W.max.y-W.min.y,Pe=W.isBox3?W.max.z-W.min.z:1,Ye=W.min.x,je=W.min.y,We=W.isBox3?W.min.z:0;else{let wi=Math.pow(2,-O);Te=Math.floor(Ot.width*wi),Fe=Math.floor(Ot.height*wi),A.isDataArrayTexture?Pe=Ot.depth:A.isData3DTexture?Pe=Math.floor(Ot.depth*wi):Pe=1,Ye=0,je=0,We=0}X!==null?(pt=X.x,Dt=X.y,Xt=X.z):(pt=0,Dt=0,Xt=0);let Lt=He.convert(F.format),Xe=He.convert(F.type),Vt;F.isData3DTexture?(ge.setTexture3D(F,0),Vt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ge.setTexture2DArray(F,0),Vt=L.TEXTURE_2D_ARRAY):(ge.setTexture2D(F,0),Vt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let wt=L.getParameter(L.UNPACK_ROW_LENGTH),fi=L.getParameter(L.UNPACK_IMAGE_HEIGHT),po=L.getParameter(L.UNPACK_SKIP_PIXELS),di=L.getParameter(L.UNPACK_SKIP_ROWS),Wa=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ot.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ot.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ye),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,We);let Ht=A.isDataArrayTexture||A.isData3DTexture,Si=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let wi=le.get(A),On=le.get(F),jn=le.get(wi.__renderTarget),xd=le.get(On.__renderTarget);$.bindFramebuffer(L.READ_FRAMEBUFFER,jn.__webglFramebuffer),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,xd.__webglFramebuffer);for(let pr=0;pr<Pe;pr++)Ht&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(A).__webglTexture,O,We+pr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,le.get(F).__webglTexture,ue,Xt+pr)),L.blitFramebuffer(Ye,je,Te,Fe,pt,Dt,Te,Fe,L.DEPTH_BUFFER_BIT,L.NEAREST);$.bindFramebuffer(L.READ_FRAMEBUFFER,null),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||le.has(A)){let wi=le.get(A),On=le.get(F);$.bindFramebuffer(L.READ_FRAMEBUFFER,l3),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,c3);for(let jn=0;jn<Pe;jn++)Ht?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wi.__webglTexture,O,We+jn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,wi.__webglTexture,O),Si?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,On.__webglTexture,ue,Xt+jn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,On.__webglTexture,ue),O!==0?L.blitFramebuffer(Ye,je,Te,Fe,pt,Dt,Te,Fe,L.COLOR_BUFFER_BIT,L.NEAREST):Si?L.copyTexSubImage3D(Vt,ue,pt,Dt,Xt+jn,Ye,je,Te,Fe):L.copyTexSubImage2D(Vt,ue,pt,Dt,Ye,je,Te,Fe);$.bindFramebuffer(L.READ_FRAMEBUFFER,null),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Si?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Vt,ue,pt,Dt,Xt,Te,Fe,Pe,Lt,Xe,Ot.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Vt,ue,pt,Dt,Xt,Te,Fe,Pe,Lt,Ot.data):L.texSubImage3D(Vt,ue,pt,Dt,Xt,Te,Fe,Pe,Lt,Xe,Ot):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ue,pt,Dt,Te,Fe,Lt,Xe,Ot.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ue,pt,Dt,Ot.width,Ot.height,Lt,Ot.data):L.texSubImage2D(L.TEXTURE_2D,ue,pt,Dt,Te,Fe,Lt,Xe,Ot);L.pixelStorei(L.UNPACK_ROW_LENGTH,wt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fi),L.pixelStorei(L.UNPACK_SKIP_PIXELS,po),L.pixelStorei(L.UNPACK_SKIP_ROWS,di),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Wa),ue===0&&F.generateMipmaps&&L.generateMipmap(Vt),$.unbindTexture()},this.initRenderTarget=function(A){le.get(A).__webglFramebuffer===void 0&&ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ge.setTextureCube(A,0):A.isData3DTexture?ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ge.setTexture2DArray(A,0):ge.setTexture2D(A,0),$.unbindTexture()},this.resetState=function(){S=0,C=0,R=null,$.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}});var n2={};S0(n2,{loadMaterials:()=>Um,media:()=>Aa,refineMaps:()=>Ib});async function Ib(s){let e=new Gr;for(let[t,n]of s){let i=Aa[Lm[t]];if(!i?.value)continue;let r=URL.createObjectURL(n);try{let o=await e.loadAsync(r),a=i.value;o.wrapS=a.wrapS,o.wrapT=a.wrapT,o.anisotropy=a.anisotropy,await new Promise(l=>requestAnimationFrame(l)),i.value=o,a.dispose()}finally{URL.revokeObjectURL(r)}}}async function Um(s){let e=new Gr;await Promise.all(Object.keys(localMedia).map(async t=>{let n=Lm[t];if(!n)return;let i;{let r=localMedia[t];try{i=await e.loadAsync(r)}finally{r.startsWith("blob:")&&URL.revokeObjectURL(r)}}i.wrapS=Ai,i.wrapT=n==="duskMap"?In:Ai,["branches","tendrils","twig"].includes(n)&&(i.wrapS=i.wrapT=In),i.anisotropy=Math.min(s.capabilities.getMaxAnisotropy(),n==="duskMap"?1:4),Aa[n].value=i}))}var Aa,Lm,$f=St(()=>{Re();Jf();Aa={},Lm={belfast_sunset_puresky:"duskMap",snow_01_diff:"trampled",snow_01_disp:"trackDepth",snow_01_nor_gl:"trackNorm",snow_02_diff:"newSnow",snow_02_nor_gl:"fineNorm",snow_05_diff:"tyre",asphalt_snow_diff:"asphalt",brick_pavement_02_diff:"pathStone",granite_tile_diff:"slate",granite_tile_03_diff:"granite",concrete_tile_facade_diff:"facade",wood_planks_grey_diff:"timber",red_brick_03_diff:"brick",bark_willow_diff:"bark",fir_tree_01_twig_alpha:"firMask",fir_tree_01_twig_diff:"firLeaf",terrazzo_tiles_diff:"chips",wood_table_001_diff:"oak",marble_01_diff:"sandstone",shelves:"shelves",rooms:"rooms",branches:"branches",tendrils:"tendrils",twig:"twig"};for(let s of Object.values(Lm))Aa[s]={value:null}});function ln(s=2476){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function ie(s,e,t,n,i=!1){Nm.push([s-t/2-.34,s+t/2+.34,e-n/2-.34,e+n/2+.34]),i&&to.push([s,e,t,n])}function Ii(s,e){if(s>=327&&s<=373&&Math.abs(e-ve)<2.55)return Yi(s);for(let[t,n,i,r,o,a,l=0]of Fm){if(Math.abs(s-t)>i/2||e<=n||e>=n+r)continue;let c=a-l,h=n+r-e;return o*lt((h-lt(h-c/2,0,l))/c)}return 0}function Om(s,e){let t=!1;for(let n=0,i=Ca.length-1;n<Ca.length;i=n++){let[r,o]=Ca[n],[a,l]=Ca[i];o>e!=l>e&&s<(a-r)*(e-o)/(l-o)+r&&(t=!t)}return t}function Mi(s,e){if(!Om(s,e)||s>328.7&&s<371.3&&e>588.8&&e<796.2&&Math.abs(e-ve)>1.91||s>327&&s<373&&Math.abs(e-ve)>1.91&&Math.abs(e-ve)<2.58)return!1;for(let t=0;t<Nm.length;t++){let n=Nm[t];if(s>n[0]&&s<n[1]&&e>n[2]&&e<n[3])return!1}return!0}function i2(){Ie(15,[350,967],[350,901]);for(let e of[-1,1])Ie(12,[350+e*6.8,932],[350+e*6.8,901],[350+e*31,884],[350+e*35,848],[350+e*35,570]),Ie(4,[350+e*25,801],[350+e*25,580]);Ie(6,[232,ve],[315,ve],[385,ve],[451,ve]),Ie(11,[106,524],[193,524],[245,524],[285,524],[296,564],[408,564],[440,562],[454,550]),Ie(9,[103,566],[287,566]),Ie(10,[451,565],[451,505],[441,481],[439,443]);let s=(e,t,n,i=3.7)=>Ie(i,...Array.from({length:15},(r,o)=>{let a=o/14;return e.map((l,c)=>(1-a)**2*l+2*a*(1-a)*t[c]+a*a*n[c])}));Ie(5,[444,461],[646,461],[659,461]),Ie(7,[519,446],[519,462]),Ie(6,[593,446],[593,461]);for(let e of[[451,471],[451,547],[563,562],[533,461]])s([509,506],[511+(e[0]-510)*.67,505+(e[1]-505)*.07],e);s([509,506],[563,520],[597,499]),s([597,499],[610,492],[599,461]),s([597,499],[634,480],[650,475]),s([597,499],[580,528],[604,560]),Ie(3,[456,537],[644,537]),Ie(13,[658,526],[658,355]),Ie(9,[658,319],[659,309]),Ie(13,[638,337],[204,337],[198,350]),Ie(9,...Array.from({length:41},(e,t)=>[658+18*Math.cos(ft*t/40),337+18*Math.sin(ft*t/40)])),Ie(3.7,[648.5,362],[648.5,561],[452,561]),Ie(14,[657,525],[756,525]),Ie(9,[451,569],[658,569],[658,523]),Ie(8,[315,811],[274,801],[224,782],[181,750],[146,707],[119,655],[106,604],[102,547],[103,508],[115,450],[144,397],[189,347],[205,316],[205,150],[205,51]),Ie(12,[285,805],[314,810],[350,810],[389,810],[440,803],[505,781],[552,749],[595,709],[631,658],[650,612],[657,565]),Ie(8,[205,151],[598,151]),Ie(5,[205,141],[310,141],[352,150]),Ie(5,[317,150],[317,55]),Ie(6,[210,524],[210,502]),Ie(4,[390,534],[423,534]),Ie(5,[520,482],[528,452]),Ie(9,[350,151],[350,444],[315,444],[262,475],[243,524]),Ie(7,[443,151],[443,338]),Ie(8,[522,151],[522,337]),Ie(6,[204,203],[523,203]),Ie(5,[349,247],[523,247]),Ie(5,[349,291],[520,291]),Ie(6,[196,247],[205,247],[350,247]),Ie(6,[275,338],[275,280]),Ie(7,[659,624],[730,624]),Ie(8,[504,782],[504,891],[386,891]),Ie(6,[500,816],[715,816]);for(let e of[604.5,624.5])Ie(4,[e,816],[e,867]);Ie(6,[503,867],[718,867]),Ie(6,[314,842],[237,842],[208,778]),Ie(7,[288,574],[288,790]),Ie(5,[287,697],[155,697]),Ie(6,[439,443],[439,337]),Ie(6,[489,407],[646,407]),Ie(5,[261,433],[350,433]),Ie(5,[378,402],[438,402]),Ie(5,[387,708],[483,708],[502,700]),Ie(5,[386,635],[481,635]),Ie(5,[445,586],[445,768],[438,803]),Ie(5,[180,525],[185,470],[235,423],[235,399]),Ie(5,[138,235],[204,235]),Ie(5,[202,316],[131,316],[131,258]),Ie(4,[169,326],[169,253],[104,253]),Ie(4,[161,704],[161,581],[290,581]),Ie(5,[389,584],[620,584]),Ie(6,[352,573],[352,588]),Ie(6,[350,883],[350,796]),Ie(5,[656,747],[563,747]),Ie(6,[659,624],[659,785]),Ie(4,[605,632],[605,773]),Ie(6,[385,848],[501,848]),Ie(5,[238,552],[239,521]),Ie(6,[192,395],[285,395],[312,430]),Ie(6,[189,246],[186,130])}var ft,lt,Bt,Ca,ve,Hn,Nm,Fm,Et,qi,to,Mt,Ie,Yi,kt=St(()=>{Re();ft=Math.PI*2,lt=(s,e=0,t=1)=>Math.max(e,Math.min(s,t)),Bt=(s,e,t)=>s+(e-s)*t;Ca=[[35,42],[447,42],[504,105],[624,174],[718,245],[759,391],[747,628],[718,930],[389,931],[385,965],[311,965],[308,931],[123,931],[85,525]],ve=1385/2,Hn=[["\u5357\u95E8",351.92,950.6,350.12,905,7.38,350,903,"\u4ECE\u5B66\u9662\u8DEF\u8FDB\u6821\uFF0C\u7A7F\u8FC7\u6821\u95E8\uFF0C\u6CBF\u4E3B\u8DEF\u5411\u5317\u8D70\u5230\u5927\u660E\u6E56\u3002"],["\u5415\u5B50\u6865",317.42,ve,361,ve,1.55,350,ve,"\u8D70\u4E0A\u5927\u660E\u6E56\u7684\u6865\uFF0C\u5728\u6865\u4E2D\u592E\u5411\u5DE6\u770B\u56FE\u4E66\u9986\u3002"],["\u82F1\u96C4\u5E7F\u573A",329,576,352,495,7,350,555,"\u7AD9\u5728\u65D7\u53F0\u65C1\uFF0C\u56DE\u5934\u80FD\u671B\u89C1\u6C34\u666F\u4E0E\u5357\u95E8\u3002"],["\u9038\u592B\u56FE\u4E66\u9986",294.7,550.2,335,495,8.3,350,477,"\u8D70\u4E0A\u6B63\u4E2D\u7684\u53F0\u9636\uFF0C\u9760\u8FD1\u73BB\u7483\u95E8\u5C31\u80FD\u8FDB\u5165\u4E8C\u697C\u3002"],["\u5F18\u793C\u697C",649,531,702,600,13.35,702,597,"\u4E1C\u4FA7\u6559\u5B66\u533A\uFF0C\u5411\u5357\u53EF\u4EE5\u8D70\u5230\u7BEE\u7403\u573A\u3002"],["\u5F18\u667A\u697C",692,517,702,438,13.1,702,431,"\u539F\u5DE5\u79D1\u697C\uFF0C\u5411\u897F\u53EF\u8D70\u5230\u7EFC\u5408\u6559\u5B66\u697C\u3002"],["\u827A\u672F\u697C",235.8,427.35,244,390,11.3,253,376,"\u5706\u5F27\u5F62\u7684\u5916\u5ECA\u671D\u5411\u5C0F\u5E7F\u573A\u3002"],["\u5851\u80F6\u7530\u5F84\u573A",177,159,75,155,4.8,138,154,"\u6CBF\u7EA2\u8272\u8DD1\u9053\u7ED5\u573A\u4E00\u5708\uFF0C\u4E5F\u53EF\u4EE5\u8D70\u4E0A\u8DB3\u7403\u573A\u3002"],["\u6021\u4E01\u8F69\u9910\u5385",264,353,284,296,10,275,281,"\u4ECE\u9910\u5385\u65C1\u5411\u897F\u8D70\u5C31\u80FD\u5230\u8FD0\u52A8\u533A\u3002"],["\u6587\u534E\u82D1",386,289,446,260,5,443,246,"\u5728\u5BBF\u820D\u95F4\u7684\u5C0F\u8DEF\u7A7F\u884C\uFF0C\u770B\u770B\u96EA\u4E2D\u7684\u751F\u6D3B\u533A\u3002"],["\u51E4\u51F0\u9910\u5385",586.7,324.96,590,300,5.7,596,276,"\u95E8\u5934\u4E24\u4FA7\u662F\u4E34\u8857\u5C0F\u5E97\uFF0C\u5411\u897F\u53EF\u56DE\u5230\u6021\u4E01\u8F69\u3002"],["\u5357\u7BEE\u7403\u573A",602,740,661,684,3,657,701,"\u5357\u533A\u7684 11 \u7247\u5851\u80F6\u7BEE\u7403\u573A\uFF0C\u897F\u5317\u65B9\u5411\u662F\u5927\u660E\u6E56\u3002"],["\u6587\u8FBE\u82D1",527,867,561,839,10,606,844,"\u6CBF\u516C\u5BD3\u5357\u4FA7\u5F80\u4E1C\u8D70\uFF0C\u53EF\u4EE5\u770B\u5230\u5EAD\u9662\u91CC\u7684\u7FBD\u6BDB\u7403\u573A\u3002"],["\u5F18\u535A\u697C",530.4,483.51,522,445,12.46,550,429,"\u4ECE\u697C\u524D\u8349\u576A\u6CBF\u6B65\u9053\u5411\u4E1C\u8D70\uFF0C\u53EF\u4EE5\u5230\u5F18\u667A\u697C\u3002"],["\u5F18\u6BC5\u697C",451,711,506,667,9.1,511,657,"\u5927\u660E\u6E56\u4E1C\u4FA7\u7684\u6559\u5B66\u697C\u7FA4\uFF0C\u5F80\u897F\u8D70\u80FD\u56DE\u5230\u6E56\u8FB9\u3002"],["\u5F18\u8FDC\u697C",247,710,192,663,9.1,192,659,"\u5927\u660E\u6E56\u897F\u4FA7\u7684\u5B9E\u9A8C\u697C\u7FA4\u3002"],["\u6587\u4F53\u9986",385.2,161.3,355,126,9.1,357,96,"\u6587\u4F53\u9986\u4E00\u5C42\u8BBE\u6709\u6E38\u6CF3\u9986\uFF0C\u5411\u897F\u53EF\u4EE5\u8D70\u5230\u5317\u7BEE\u7403\u573A\u3002"],["\u56FE\u4E66\u9986\u95E8\u5385",350,497.6,350,484,0,350,483,"\u4E8C\u5C42\u95E8\u5385\u4E3A\u63A8\u6D4B\u590D\u539F\uFF0C\u4E2D\u592E\u73BB\u7483\u95E8\u901A\u5411\u5E7F\u573A\u3002"],["\u5317\u7BEE\u7403\u573A",265.8,139.8,249,91,1.45,263,97,"\u5317\u533A\u7684 9 \u7247\u6CA5\u9752\u7403\u573A\uFF0C\u5411\u897F\u53EF\u4EE5\u8D70\u5230\u7530\u5F84\u573A\u3002"],["\u5F18\u4FE1\u697C",389,539,436,534,11,436,534,"\u539F\u7535\u6559\u697C\u3002\u4ECE\u767D\u8272\u95E8\u697C\u5F80\u897F\u770B\uFF0C\u662F\u82F1\u96C4\u5E7F\u573A\u548C\u65D7\u53F0\u3002"],["\u5927\u660E\u6E56\u5357\u5CB8",350,803,350,506,2.1,350,793,"\u6CBF\u6E56\u9762\u671B\u5411\u5415\u5B50\u6865\u3001\u65D7\u53F0\u548C\u56FE\u4E66\u9986\u3002"],["\u56FE\u4E66\u9986\u53F0\u9636",350,504.98,350,915,4.5,350,508,"\u4ECE\u4E8C\u697C\u5165\u53E3\u56DE\u671B\u82F1\u96C4\u5E7F\u573A\u3001\u5927\u660E\u6E56\u548C\u5357\u95E8\u5916\u7684\u697C\u7FA4\u3002"],["\u6821\u540D\u77F3",354.4,897.6,349.9,878,1.95,350,878,"\u7A7F\u8FC7\u5357\u95E8\uFF0C\u6821\u540D\u77F3\u4F4D\u4E8E\u4E24\u6761\u4E3B\u8DEF\u4E4B\u95F4\u3002"],["\u897F\u4FA7\u73AF\u5ECA",227.9,529.4,210,480,7.18,210,480,"\u56FE\u4E66\u9986\u897F\u4FA7\u7684\u5706\u5F62\u5EFA\u7B51\uFF0C\u6CBF\u67F1\u5ECA\u53EF\u4EE5\u7ED5\u5230\u53E6\u4E00\u9762\u3002"]],Nm=[],Fm=[],Et=[],qi=[],to=[],Mt=[],Ie=(s,...e)=>qi.push([s,e]);Yi=s=>.12+1.24*Math.max(0,1-((s-350)/23)**2)});var s2,r2,o2=St(()=>{Re();kt();s2=`
uniform float clock,flake,size,night;
uniform sampler2D streetlight;
varying float opacity,soft,slant,exposure;
varying vec3 tint;
void main(){
  float farLayer=step(.335,position.z);
  float seed=fract(position.z*1317.39);
  float shape=fract(position.y*5107.58);
  float s=seed*seed;
  float area=mix(31.,87.,farLayer);
  vec3 spread=vec3(area,mix(21.,51.,farLayer),area);
  vec3 p=vec3(position.x,position.y,fract(position.z*7.269))*spread;
  float t=clock;
  float wind=.289+.096*flake+.151*sin(t*.28)+.138*sin(t*.512+.92);
  float fall=.689+.66*s+.428*shape;
  float pulse=sin(t*.883+80.*seed+position.x*13.);
  float vagary=sin(t*(.283+.176*shape)+position.y*419.);
  p.x+=t*(.32+.213*seed)+.473*pulse+.46*vagary-.53*cos(t*.28)-.268*cos(t*.512+.92);
  p.z+=t*.152+.51*sin(.661*t+position.x*141.)+.516*vagary;
  p.y+=-t*fall+.179*cos(t*1.27+position.x*432.);
  vec3 pos=mod(p-cameraPosition+spread*.5,spread)-spread*.5;
  vec3 world=cameraPosition+pos;
  vec4 q=viewMatrix*vec4(world,1.);
  float d=-q.z;
  float range=length(pos);
  vec2 velocity=(mat3(viewMatrix)*vec3(wind+.256*pulse,-fall,.235)).xy;
  slant=clamp(velocity.x/(-velocity.y+.03),-.92,.92);
  soft=1.-smoothstep(.26,2.936,d);
  float radius=(mix(.013,.009,farLayer)+s*mix(.037,.021,farLayer))*(.905+flake*.254);
  exposure=clamp(.735+(.79-s)*.279-.22*soft,.425,1.);
  float pixels=(radius+soft*.046)*size/max(.22,d);
  gl_PointSize=clamp(pixels,1.237,53.);
  gl_Position=projectionMatrix*q;
  float ground=0.;
  if(abs(world.x-350.)<23.&&abs(world.z-${ve.toFixed(2)})<2.5){
    float k=(world.x-350.)/23.; ground=.12+1.24*(1.-k*k);
  }
  if(abs(world.x-350.)<14.8&&world.z>499.5&&world.z<515.05){
    float run=515.05-world.z;
    ground=clamp((run-clamp(run-3.9715,0.,1.517))/7.943,0.,1.)*4.1;
  }
  if(abs(world.x-350.)<13.4&&world.z<500.26&&world.z>482.7&&world.y<8.62)ground=8.6;
  if(abs(world.x-350.)<7.06&&world.z<504.605&&world.z>500.14&&world.y<8.172)ground=8.3;
  vec4 source=textureLod(streetlight,(world.xz+vec2(128.,32.))/1024.,0.);
  float pool=max(.0,1.-length(world-source.xyz)/max(source.w*1.39,.01))*smoothstep(.19,.67,night);
  tint=mix(vec3(.864,.91,1.037),vec3(1.012,1.024,1.03),seed)+pool*vec3(.511,.191,.03);
  float vis=1.-smoothstep(area*.36,area*.50,range);
  vis*=mix(1.,smoothstep(6.,13.,d),farLayer)*smoothstep(.24,1.28,d);
  opacity=(.49+.594*shape)*vis*(.925-.326*soft)*smoothstep(.01,.18,world.y-ground);
  opacity*=clamp(pixels*.862,.25,1.)*(1.-.187*night)+pool*.43;
}`,r2=`
varying float opacity,soft,slant,exposure;
varying vec3 tint;
void main(){
  vec2 q=(gl_PointCoord-.5)*2.;
  q.x-=q.y*slant*.61;
  q.x/=exposure;
  float d=length(q);
  float edge=mix(.349,.024,soft);
  float a=(1.-smoothstep(edge,1.,d))*opacity;
  gl_FragColor=vec4(tint,a);
}`});var a2,l2,c2,h2=St(()=>{Re();a2=`
uniform float night,clock,flake;
uniform vec3 horizon,zenith,light;
uniform sampler2D field,duskMap;
uniform sampler2D streetlight;
float N(vec2 v){return texture2D(field,v/256.).r;}
float H(vec2 p){vec3 p3 = fract(vec3(p.xyx)*.1031); p3 += dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float dusk(){return 1.-smoothstep(0.,.48,abs(night-.54));}
float late(){return smoothstep(.53,1.,night);}
float bulb(){return smoothstep(.1,.61,night);}
// \u4E3A\u6BCF\u4E2A\u5730\u9762\u7F51\u683C\u9884\u5B58\u6700\u8FD1\u7684\u706F\uFF0C\u4FDD\u8BC1\u79FB\u52A8\u65F6\u660E\u6697\u8FC7\u6E21\u8FDE\u7EED
float pool(vec3 p,vec3 n){
  vec4 source=texture2D(streetlight,(p.xz+vec2(128.,32.))/1024.);
  if(source.w<.01)return 0.;
  vec3 v=source.xyz-p;
  float d=length(v);
  v/=max(d,.0001);
  float diffuse=.256+.744*max(.0,dot(v,n));
  float cone=smoothstep(-.27,.92,v.y);
  float falloff=pow(max(0.,1.-d/(source.w*1.54)),2.);
  float radial=.29+.74*cone;
  return diffuse*radial*falloff*1.597*(.079+.98*bulb());
}
const vec3 sunlight=vec3(-.315,.578,-.752);
vec3 skyTone(vec3 ray) {
  float u=max(0.,ray.y);
  vec3 c=mix(horizon,zenith,1.-exp(-u*3.9));
  c+=vec3(.17,.077,.022)*pow(max(dot(ray,normalize(vec3(-.45,.126,-1.))),0.),7.)*(1.-late());
  return c;
}
vec3 environment(vec3 ray,float lod){
  float lat=asin(clamp(ray.y,-1.,1.))*.31831;
  vec2 uv=vec2(atan(ray.x,-ray.z)*.15915494+.614+clock*.000039,.50+max(.002,lat-.024));
  vec3 raw=textureLod(duskMap,uv,lod).rgb;
  raw=exp2(raw*9.-3.);
  vec3 d=raw*mix(vec3(2.55,3.11,3.91),vec3(.103,.222,.521),smoothstep(0.,.555,night));
  d=sqrt(max(vec3(.0001),d/(1.+d)));
  float u=clamp(ray.y,0.,1.);
  float sun=pow(max(0.,dot(ray,normalize(vec3(-.3,.125,-1.)))),4.);
  float glow=dusk()*smoothstep(.18,1.52,raw.r)*sun;
  d=d*mix(1.019,.859,smoothstep(.0,.419,u))+vec3(.162,.019,-.016)*glow;
  d*=1.-.084*dusk()*smoothstep(.43,1.,raw.r);
  d=mix(d,d*vec3(.35,.4,.53),late());
  return mix(d,skyTone(ray),.061+.069*flake);
}
vec3 air(vec3 color,vec3 p){
  vec3 d=p-cameraPosition;
  float l=length(d);
  vec3 ray=d/max(.0001,l);
  vec3 a=mix(vec3(.827,.87,.935),vec3(.273,.345,.525),night);
  vec3 fog=mix(a,skyTone(ray),.172);
  fog+=vec3(.047,.021,.015)*dusk()*max(0.,-ray.z);
  float k=clamp(1.-max(cameraPosition.y-36.,0.)*.003,.37,1.);
  float f=l*(.00146+.000536*flake)*k;
  f*=1.+.16*exp(-max(0.,p.y)*.18);
  return mix(color,fog,1.-exp(-pow(f,1.12)));
}
`,l2=`
varying vec3 P;
void main(){
  vec3 r=normalize(P-cameraPosition);
  vec3 col=environment(r,0.);
  vec2 u=r.xz/max(.065,r.y+.092)+vec2(clock*.0014,0.);
  float c=N(u*3.)*.42+N(u*9.)*.25+N(u*19.)*.19+N(u*48.)*.1+N(u*101.)*.04;
  col+=vec3(.107,.116,.12)*(c-.49)*smoothstep(.04,.23,r.y);
  vec3 veil=mix(vec3(.82,.86,.91),vec3(.284,.329,.47),night);
  col=mix(col,veil,.63*(1.-smoothstep(.0,.123,r.y))+.051*flake);
  gl_FragColor=vec4(col,1.);
}`,c2=`
varying vec3 nrm,P;
void main(){
  vec3 dir=normalize(P-cameraPosition);
  vec2 k=P.xz*.053;
  vec3 n=normalize(nrm);
  if(n.y<0.)n=-n;
  float crags=N(k)*.44+N(k*3.)*.24+N(k*7.)*.18+N(k*16.)*.14;
  float shade=.5+.35*dot(n,sunlight)+.25*n.y;
  float snow=smoothstep(.59,.956,shade*.43+crags*.36+n.y*.34);
  vec3 land=mix(vec3(.227,.253,.289),vec3(.77,.808,.864),snow*.7+crags*.2)*light;
  float d=distance(cameraPosition,P);
  float f=clamp(.56+(.14+.12*flake)*smoothstep(385.,1100.,d),.5,.92);
  vec3 haze=mix(mix(vec3(.81,.838,.901),vec3(.213,.28,.43),night),environment(dir,1.8),.52);
  gl_FragColor=vec4(mix(land,haze,f),1.);
}`});var u2,f2=St(()=>{Re();u2=`
uniform sampler2D rooms;
float rule(float x,float w){
  float px=max(.0002,fwidth(x));
  return (1.-smoothstep(w-.57*px,w+.57*px,abs(fract(x+.5)-.5)))*(1.-smoothstep(.24,.78,px));
}
vec3 windowColor(vec3 v,vec3 n,vec2 q,vec2 dim,float hue){
  float len=distance(P,cameraPosition);
  float shortPane=1.-step(3.36,dim.y);
  float horizontal=step(4.,dim.x);
  float library=step(293.,P.x)*step(P.x,408.)*step(448.,P.z)*step(P.z,505.);
  if(kind>9.5&&library>.5&&abs(n.z)>.7){
    q.x=P.x-350.;
    horizontal=1.;
  }
  vec2 panel=UV*dim;
  vec2 cell=vec2(mix(panel.x/max(1.,dim.x),q.x/5.88,horizontal),q.y/3.91);
  if(shortPane>.5)cell.y=floor(q.y/3.91)+.224+UV.y*.621;
  if(library>.5&&shortPane<.5)cell.y=(q.y-.72)/3.938;
  vec2 id=floor(cell)+vec2(mix(floor(q.x-panel.x+.021),0.,horizontal),floor((P.z+P.x*.041)/38.));
  bool lodge=abs(P.x-350.)<1.13&&abs(P.z-905.)<1.24&&P.y<2.45;
  if(lodge)id=vec2(1.,2.);
  float a=H(id+18.6),b=H(id+19.2),c=H(id+3.82);
  float on=smoothstep(.806,.856,a+night*.293+library*.223+.091*step(9.5,kind));
  if(lodge)on=1.;
  float volume=.81+.18*c;
  float roomMix=mix(.88,.97,library);
  vec2 f=fract(cell);
  if(horizontal<.5)f.x=.5+(UV.x-.5)*clamp(dim.x/5.88,.21,.98);
  vec3 u=vec3(n.z,0.,-n.x);
  vec3 r=vec3(-dot(v,u)/5.88,-v.y/3.91,abs(dot(n,v))/3.26);
  vec3 room=vec3(f,.001);
  vec3 t=(step(vec3(0.),r)-room)/(r+sign(r)*.00001+vec3(.000001));
  float depth=max(.0,min(t.x,min(t.y,t.z)));
  vec3 hit=clamp(room+r*depth,0.,1.);
  vec2 coords=vec2(hit.x,hit.y);
  vec2 atlas=vec2(step(.47,c)*(1.-library),step(.46,b));
  if(lodge)atlas=vec2(1.,0.);
  if(b<.23)coords.x=1.-coords.x;
  vec3 wall=texture2D(rooms,(atlas+vec2(.018)+clamp(coords,.0,1.)*.964)*.5).rgb;
  float lamp=0.;
  if(t.y<t.x&&t.y<t.z){
    vec2 st=hit.xz*vec2(2.,3.);
    vec2 tile=abs(fract(st)-.5);
    vec2 w=clamp((vec2(.313,.086)-tile)/max(vec2(.02),fwidth(st))+.5,.0,1.);
    float s=rule(st.x,.009)+rule(st.y,.009);
    vec3 top=vec3(.832,.684,.533)*(.91-.09*s+.057*cos(st.y*6.28));
    lamp=w.x*w.y*step(0.,r.y);
    vec3 floorMat=vec3(.45,.342,.284)*(.91-.13*rule(hit.x*7.,.025));
    wall=mix(floorMat,top,step(.0,r.y));
    wall+=vec3(1.,.946,.71)*lamp*.869;
  }else if(t.x<t.z){
    wall=mix(wall,vec3(.817,.644,.465)*(.64+.36*hit.y),.73);
    wall*=.86+.14*sin(hit.z*4.);
    wall*=1.-.235*step(.38,hit.z)*step(hit.z,.78)*step(hit.y,.61);
  }
  wall*=vec3(1.,.967,.891)*(.72+.31*hit.z);
  float slat=step(b,.29)*step(.55-hue*.55,f.y);
  wall=mix(wall,vec3(.738,.664,.55)*(.98-.23*rule(f.y*42.,.131)),slat*.87);
  float fade=smoothstep(78.,225.,len);
  wall=mix(wall,vec3(.865,.682,.457)*volume,fade*.63);
  float fresnel=pow(1.-abs(dot(n,v)),3.);
  vec3 R=reflect(-v,n);
  R.y+=(hue-.5)*.012;
  vec3 env=environment(R,2.25);
  float angle=atan(R.x,R.z);
  float ridge=.082*N(vec2(angle*18.,q.y*.01))+.034*N(vec2(angle*150.,q.x*.02));
  env=mix(vec3(.18,.217,.261)*light,env,smoothstep(.002,.055,R.y-ridge));
  vec3 darkRoom=(.113+.23*c)*wall*light+C*light*.45;
  vec3 glass=mix(darkRoom,wall*volume*vec3(1.23,1.166,1.04),on*roomMix);
  if(library>.5&&P.z>497.6&&shortPane<.5){
    vec2 bars=vec2(rule(q.x/.152,.062)*step(.15,f.y)*step(f.y,.381),rule(f.y-.381,.012));
    glass=mix(glass,vec3(.612,.59,.536)*(.57+.43*on),max(bars.x,bars.y)*.67);
    glass=mix(glass,vec3(.317,.425,.442)*light,step(f.y,.157)*.71);
    // \u4E2D\u5EAD\u4E3A\u84DD\u7EFF\u8272\u5E55\u5899\u3002\u80CC\u5149\u9762\u5728\u767D\u5929\u6BD4\u5468\u56F4\u73BB\u7483\u7684\u51B7\u8272\u66F4\u660E\u663E
    glass=glass*mix(vec3(.696,.928,.951),vec3(.90,.99,1.),night)+vec3(.0,.074,.077)*light;
  }
  float refl=mix(.49,.186,on)*(.718+.281*(1.-night))+fresnel*.55;
  glass=mix(glass,env,clamp(refl,.12,.97));
  glass+=on*lamp*vec3(.112,.083,.061);
  glass+=.038*(hue-.45)+.027*(N(q*11.)-.5);
  // \u7EC6\u7A97\u6846\u4E0E\u4E2D\u633A\u3002\u8DDD\u79BB\u8F83\u8FDC\u65F6\u6309\u50CF\u7D20\u5BBD\u5EA6\u6DE1\u51FA\uFF0C\u51CF\u5C11\u8D70\u52A8\u65F6\u7684\u95EA\u70C1
  float a1=rule(mix(UV.x*max(1.,floor(dim.x/.746+.15)),q.x/1.176,horizontal),.022);
  float a2=mix(rule((UV.y-.747)*.98,.012),rule(cell.y*2.,.023),1.-shortPane);
  float row=rule(cell.y,.04)*(1.-shortPane);
  vec2 edge=min(panel,dim-panel);
  vec2 borders=1.-smoothstep(vec2(.008),vec2(.073)+fwidth(panel)*.39,edge);
  float frame=max(max(a1,a2),max(row,max(borders.x,borders.y)));
  vec3 metal=vec3(.154,.173,.19)*light+.067*env;
  metal+=vec3(.227)*max(.0,a2-rule(cell.y*2.-.014,.02));
  if(horizontal<.5)metal+=vec3(.06,.053,.042);
  if(C.r>.75&&shortPane>.5)metal=mix(metal,C*light,.823);
  glass=mix(glass,metal,clamp(frame*.948,0.,1.));
  return glass;
}
`});var d2,p2,m2=St(()=>{Re();f2();kt();d2=`
varying vec2 UV,extent;
varying vec3 P,C,nrm;
varying float kind,unitID;
void main(){
  mat4 m=modelMatrix*instanceMatrix;
  P=(m*vec4(position,1.)).xyz;
  vec3 dim=vec3(length(m[0].xyz),length(m[1].xyz),length(m[2].xyz));
  nrm=normalize(mat3(m)*(normal/(dim*dim)));
  extent=vec2(abs(normal.x)>.65?dim.z:dim.x,dim.y);
  if(abs(normal.y)>.75)extent=vec2(dim.x,dim.z);
  C=instanceColor;
  unitID=float(gl_InstanceID);
  kind=floor(C.r*.5);
  C.r-=2.*kind;
  UV=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,p2=`
varying vec3 P,C,nrm;
varying float kind,unitID;
varying vec2 UV,extent;
uniform sampler2D granite,slate,facade,timber,brick,oak,sandstone,shelves;
`+u2+`
void main(){
  vec3 v=normalize(cameraPosition-P),n=normalize(nrm);
  float sundot=max(0.,dot(n,sunlight));
  float lamp=pool(P,n);
  vec3 irradiation=light*(vec3(.754,.794,.862)+n.y*vec3(.183,.161,.111)+vec3(.271,.209,.171)*sundot*(1.-night*.721));
  float ao=.69+.31*smoothstep(-.13,1.31,P.y);
  float vert=1.-smoothstep(.38,.92,abs(n.y));
  vec3 axis=vec3(n.z,0.,-n.x);
  vec2 q=abs(n.y)>.75?vec2(P.x,-P.z):vec2(dot(axis,P),P.y);
  float grain=N(q*34.)-.5;
  float wet=N(q*1.038)-.486;
  vec3 base=C;
  vec3 R=reflect(-v,n);
  float fresnel=pow(max(.0,1.-abs(dot(n,v))),3.);
  vec2 f=min(UV,1.-UV)*extent;
  vec2 edge=1.-smoothstep(vec2(.0),vec2(.012)+fwidth(f)*.39,f);
  float seam=max(edge.x,edge.y);
  float patina=H(floor(q*vec2(.79,.521)));
  if(kind>20.5){
    // \u505C\u8F66\u5E26\u7684\u73BB\u7483\u53CD\u5C04\u8FDC\u666F\uFF0C\u6E05\u6F06\u7559\u51FA\u6697\u90E8\uFF0C\u6321\u98CE\u73BB\u7483\u4E0B\u6CBF\u6709\u672A\u626B\u5C3D\u7684\u96EA\u7C92
    vec3 sky=environment(R,1.74);
    float ridge=.063+.106*N(R.xz*9.+P.xz*.098);
    vec3 reflected=mix(vec3(.087,.131,.157)*light,sky,smoothstep(ridge-.044,ridge+.039,R.y));
    reflected=mix(reflected,vec3(.71,.764,.783)*light,1.-smoothstep(-.27,-.044,R.y));
    if(kind>21.5){
      float rim=1.-smoothstep(.92,.995,P.y+.057*wet+.062*grain);
      base=C*light*.525+reflected*(.369+.482*fresnel);
      base=mix(base,vec3(.806,.854,.927)*light,rim*.744);
    }else{
      float edge=1.-smoothstep(.188,.392,P.y);
      base=C*irradiation*(.907+.11*wet)*ao+reflected*(.15+.346*fresnel);
      base*=1.-.34*edge;
      base+=vec3(.19,.157,.105)*lamp+.113*pow(max(0.,dot(sunlight,R)),38.);
    }
  }else if(kind>18.5){
    // \u95E8\u697C\u5E72\u6302\u77F3\u677F\u6A2A\u7F1D\u8F83\u6DF1\uFF0C\u6821\u540D\u77F3\u662F\u4E00\u6574\u5757\u6696\u767D\u82B1\u5C97\u5CA9
    vec3 rock=texture2D(granite,q/3.584).rgb;
    if(kind>19.5){
      base*=.81+.43*rock+.09*wet+.142*grain;
    }else{
      vec2 st=vec2(q.x/2.43,P.y/1.10);
      float cut=rule(st.y,.0095);
      float fleck=H(floor(st));
      base*=.79+.39*rock+.023*wet+.04*grain+.042*fleck;
      base*=1.-.39*cut-.097*rule(st.x,.0036);
      base+=.083*rule(st.y-.019,.009);
    }
    base*=irradiation*ao;
    base+=lamp*vec3(.688,.433,.231)*C;
  }else if(kind>17.5){
    vec2 st=q/vec2(3.09,3.28);
    vec2 center=abs(fract(st)-.5);
    vec2 fw=max(vec2(.004),.62*fwidth(st));
    vec2 mainPane=1.-smoothstep(vec2(.316,.314)-fw,vec2(.316,.314)+fw,center);
    float luck=H(floor(st)+vec2(3.11,.731));
    float on=smoothstep(.781,.86,luck+night*.114);
    vec3 glass=mix(vec3(.217,.256,.303)*light,vec3(.862,.632,.38)+vec3(.149*luck),on);
    glass*=.96-.21*rule(st.x*2.,.044);
    base*=irradiation*(.954+.12*wet+.07*grain-.073*rule(st.y,.069));
    base=mix(base,glass,mainPane.x*mainPane.y);
    base+=vec3(.104,.119,.14)*rule(st.y-.167,.015);
  }else if(kind>12.5){
    vec2 cell=(P.xz-vec2(350.,491.5))/vec2(3.9,3.61);
    float lampShade=1.-smoothstep(.0,.641,length(fract(cell+.5)-.5));
    float ceiling=.71+.226*lampShade;
    float wetEdge=1.-smoothstep(.0,1.,abs(P.y-4.114));
    vec3 fill=vec3(1.,.848,.687)*(.918+.072*n.y)*ceiling;
    fill+=vec3(.131,.155,.213)*smoothstep(486.,500.,P.z);
    fill*=1.-.254*wetEdge;
    if(kind<13.5)base*=.827+.174*N(q*76.)+.037*seam;
    else if(kind<14.5)base*=vec3(.56,.673,.726)+texture2D(oak,q/2.).rgb*vec3(1.316,1.82,2.066);
    else if(kind<15.5)base*=texture2D(sandstone,q*.243).rgb*1.134+.205;
    else if(kind<16.5)base=vec3(1.,.948,.82)*1.139;
    else if(kind<17.5){
      vec3 text=texture2D(shelves,vec2((mod(unitID,24.)+UV.x)/24.,UV.y)).rgb;
      base=mix(C,text,step(.73,abs(n.z)));
      base*=.671+.39*smoothstep(.0,.076,f.y);
      if(n.y>.7)base=vec3(.855,.814,.752);
    }
    base*=fill;
    base+=vec3(.048*.73*fresnel+.062*seam);
  }else if(abs(kind-2.)<.5||abs(kind-10.)<.5){
    base=windowColor(v,n,q,extent,patina);
    base+=lamp*vec3(.27,.152,.072);
  }else if(abs(kind-3.)<.5){
    base=C*(.86+.73*bulb());
  }else{
    if(kind<.5){
      base+=grain*.055+wet*.018;
      base+=seam*.032;
    }else if(kind<1.5){
      vec2 st=q/vec2(1.442,.781);
      vec3 rock=texture2D(granite,st/3.).rgb;
      vec3 grey=texture2D(slate,st/5.).rgb;
      base*=.22+1.42*rock+.421*grey;
      base*=1.+.098*(H(floor(st))-.5)+.063*wet;
      float grout=max(rule(st.x,.0051),rule(st.y,.0068));
      base*=1.-.273*grout;
      base+=grain*.055;
      base+=vec3(.103)*seam;
    }else if(kind<4.5){
      base=vec3(.921,.953,1.)*(.956+.07*wet)+.078*grain;
    }else if(kind<5.5){
      base+=vec3(.076*grain+.026*(N(q*3.)-.5));
      float powder=smoothstep(.583,.897,wet+.539+grain*.457);
      if(n.y>.96&&P.y<.114){
        float swept=.28*N(P.xz*.266)+.316*N(P.xz*.683)+.404*N(P.xz*3.42);
        powder=.086+.53*powder+.465*smoothstep(.46,.761,swept+.084*grain);
        base+=.061*(N(P.xz*22.2)-.47);
      }
      base=mix(base,vec3(.934,.97,1.)+.087*grain,min(.907,powder*.837));
    }else if(kind<6.5){
      vec3 reflection=environment(R,1.967);
      reflection=mix(vec3(.222,.253,.276)*light,reflection,smoothstep(-.23,.087,R.y));
      reflection+=vec3(.55,.637,.73)*light*(1.-smoothstep(-.98,-.16,R.y));
      base*=.62+grain*.039;
      base+=reflection*(.55+.32*fresnel);
      base+=seam*.127;
    }else if(kind<7.5){
      base*=texture2D(timber,vec2(.79,.6)*q).rgb*2.67+.113;
    }else if(kind<8.5){
      base*=texture2D(brick,vec2(.69,1.)*q).rgb*1.69+.27;
    }else if(kind<9.5){
      base*=texture2D(facade,q*vec2(.19,.249)).rgb*3.1+.296;
      base+=seam*.036;
    }else if(kind<11.5){
      base+=vec3(.055*grain+.046*wet);
      base+=pow(max(0.,dot(R,sunlight)),23.)*vec3(.33,.228,.168);
      base=mix(base,vec3(.98),smoothstep(.27,.68,n.y+wet*.303));
    }else{
      vec2 board=vec2((P.x-327.)/1.84,(P.z-${ve.toFixed(2)})/2.7);
      vec3 wood=texture2D(timber,board).rgb;
      float scuff=N(vec2(P.x*4.7,P.z*4.3))*.18+grain*.16;
      float cover=smoothstep(.23,.809,.57+wet*.431+scuff+.244*smoothstep(1.,2.,abs(P.z-${ve.toFixed(2)})));
      base=mix(wood*vec3(1.22,1.16,1.09),vec3(.954,.98,1.),cover*max(0.,n.y));
    }
    if(abs(kind-11.)<.5)irradiation+=vec3(.325,.16,.147);
    base*=irradiation*ao;
    base+=vec3(.021,.025,.026)*fresnel;
    base+=lamp*vec3(.958,.494,.164)*(.334+.834*C);
  }
  gl_FragColor=vec4(air(max(vec3(.008),base),P),1.);
}
`});function km(s){Gn.night.value=s,Gn.horizon.value.copy(Ra(16772061)).lerp(Ra(5465481),s),Gn.zenith.value.copy(Ra(6787257)).lerp(Ra(464434),s),Gn.light.value.copy(Ra(16579839)).lerp(Ra(3559296),s)}function oi(s,e=s){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d",{willReadFrequently:!1})}function ai(s,e=!1){let t=new $o(s.canvas);return e&&(t.wrapS=t.wrapT=Ai),t.anisotropy=4,t}function g2(s){let t=new Float32Array(4194304),n=new Float32Array(1024*1024).fill(25);for(let[r,o,a,l]of s){let c=r+128,h=a+32,u=l*1.65;for(let f=Math.max(0,Math.floor(h-u));f<=Math.min(1023,h+u);f++)for(let d=Math.max(0,Math.floor(c-u));d<=Math.min(1023,c+u);d++){let p=d+1024*f,x=((c-d-.5)**2+(h-f-.5)**2)/(l*l);x>2.69||n[p]<x||(n[p]=x,t.set([r,o,a,l],p*4))}}let i=new yn(t,1024,1024,sn,Mn);i.needsUpdate=!0,Gn.streetlight.value=i}function zt(s,e,t={},n={}){let i={...Gn};return Object.keys(t).forEach(r=>i[r]={value:t[r]}),new pn({uniforms:i,vertexShader:s,fragmentShader:Db+e,...n})}function wn(s,e,t=cn){let n=new Ut(s,e);return t.add(n),n}function _2(){x2.position.copy(ut.position)}function Ia(s,e,t,n,i,r,o,a,l,c=0,h=null){let u=s+"-"+Math.floor(e/150)+"-"+Math.floor(n/150),f=Kf.get(u);f||(f={geo:Lb[s],items:[]},Kf.set(u,f)),Pa.position.set(e,t,n),h?Pa.quaternion.setFromUnitVectors(Ub,h):Pa.rotation.set(0,c,0),Pa.scale.set(i,r,o),Pa.updateMatrix(),f.items.push([Pa.matrix.clone(),a,l===0&&a===ae?6:l])}function M(s,e,t,n,i,r,o,a=0,l=0){Ia("box",s,e,t,n,i,r,o,a,l)}function Me(s,e,t,n,i,r,o=0){Ia(n>1?"round":"rod",s,e,t,n,i,n,r,o)}function li(s,e,t,n,i,r,o,a=0){Ia("crown",s,e,t,n,i,r,o,a)}function y2(s,e,t,n,i,r,o=0){Ia("bud",s,e,t,n,i,n,r,o)}function jf(s,e,t,n,i,r=0){Ia("ring",s,e,t,n,n,n,i,0,r)}function De(s,e,t,n,i,r,o,a,l=0,c=!1,h=o){Bm.set(n-s,i-e,r-t);let u=Bm.length();u>.001&&Ia(c?"box":"rod",(s+n)/2,(e+i)/2,(t+r)/2,o,u,h,a,l,0,Bm.normalize())}function Is(s,e,t,n,i,r=0,o=0){return Ln(s,[[e,t,n,o]],i,r)}function Ln(s,e,t,n=0){let i=new js(s,v2,e.length),r=new qe,o=new _e(t).convertLinearToSRGB();return o.r+=n*2,e.forEach(([a,l,c,h=0],u)=>{i.setMatrixAt(u,r.makeRotationY(h).setPosition(a,l,c)),i.setColorAt(u,o)}),i.computeBoundingSphere(),cn.add(i),i}function Qf(){let s=[],e=new _e;return Kf.forEach(({geo:t,items:n})=>{let i=new js(t,v2,n.length);n.forEach(([r,o,a],l)=>{i.setMatrixAt(l,r),e.setHex(o).convertLinearToSRGB(),e.r+=2*a,i.setColorAt(l,e)}),i.computeBoundingSphere(),cn.add(i),s.push(i)}),Kf.clear(),s}function ht(s,e,t,n,i,r,o,a={}){let{vert:l=!1,yaw:c=0,font:h="STKaiti, KaiTi, serif",bg:u="",shadow:f=!0}=a,d=Math.round(l?192:192*s.length),p=Math.round(l?192*s.length:192),x=oi(d,p);u&&(x.fillStyle=u,x.fillRect(0,0,d,p)),x.textAlign="center",x.textBaseline="middle",x.font="bold 159px "+h,f&&(x.shadowColor="#150e0f99",x.shadowBlur=5,x.shadowOffsetY=5,x.shadowOffsetX=3),x.fillStyle=o;for(let v=0;v<s.length;v++)x.fillText(s[v],l?96:192*v+96,l?192*v+100:100);let g=zt(Wn,`
    uniform sampler2D art;
    varying vec2 UV;
    varying vec3 P;
    void main(){
      vec4 a=texture2D(art,UV);
      if(a.a<.17)discard;
      gl_FragColor=vec4(air(a.rgb*(1.-.14*night),P),a.a);
    }`,{art:ai(x)},{transparent:!0}),m=wn(new Ci(i,r),g);return m.position.set(e,t,n),m.rotation.y=c,m}function M2(s){let e=new Qe;e.setAttribute("position",new Ce(s.flatMap(i=>i.slice(0,3)),3)),e.setAttribute("power",new Ce(s.map(i=>i[3]),1));let t=zt(`
    attribute float power;
    varying float k;
    uniform float size;
    void main(){
      vec4 v=viewMatrix*vec4(position,1.);
      k=1.-smoothstep(10.,240.,-v.z);
      gl_PointSize=clamp(size*power/max(-v.z,.2),1.,390.);
      gl_Position=projectionMatrix*v;
    }`,`
    varying float k;
    void main(){
      float d=length(gl_PointCoord-.5)*2.;
      float a=max(0.,1.-d);
      float glow=pow(a,4.)*.56+pow(a,2.)*.18+pow(a,17.)*.87;
      gl_FragColor=vec4(vec3(1.,.57,.215),glow*k*(1.08+night*.41));
    }`,{size:innerHeight},{transparent:!0,blending:da,depthWrite:!1}),n=new Qs(e,t);return n.renderOrder=6,cn.add(n),t}function b2(){let e=new Qe,t=[];for(let r=0;r<162e3;r++)t.push(ri(),ri(),ri());e.setAttribute("position",new Ce(t,3));let n=zt(s2,r2,{size:innerHeight},{transparent:!0,depthWrite:!1}),i=new Qs(e,n);return i.frustumCulled=!1,i.renderOrder=8,cn.add(i),{m:n,set(r){e.setDrawRange(0,r)}}}function S2(){let s=ln(9373);for(let e=0;e<3;e++){let i=new Ci(1,1,704,18),r=i.attributes.position;for(let a=0;a<=18;a++)for(let l=0;l<=704;l++){let c=l/704*ft,h=820+192*e+56*Math.cos(7*c)-13*a+s()*8,u=.59+.44*Math.abs(Math.sin(c)),d=(78+39*e+Math.sin(c*6+2*e)*21+Math.cos(c*14+3*e)*14+Math.sin(c*36+e)*5+Math.sin(c*88)*3+Math.cos(c*146)*2+s()*3)*u*(1-a/18)-a*1.8+Math.sin(c*58+a*.138)*2.5+s()*3;r.setXYZ(a*705+l,350+Math.sin(c)*h,d,470+Math.cos(c)*h)}i.computeVertexNormals();let o=wn(i,zt(Wn,c2,{},{side:vi}));o.frustumCulled=!1}}var cn,ut,ri,Gn,Ra,zm,no,Db,Wn,x2,v2,Lb,Kf,Pa,Ub,Bm,G,ae,Un,At,xn=St(()=>{Re();Jf();kt();o2();h2();m2();$f();cn=new Ms,ut=new Yt(58,1,.085,2300),ri=ln(831),Gn={clock:{value:0},night:{value:0},flake:{value:1},horizon:{value:new _e},zenith:{value:new _e},light:{value:new _e}},Ra=s=>new _e(s).convertLinearToSRGB();km(.22);zm=new Uint8Array(256*256);for(let s=0;s<zm.length;s++)zm[s]=256*ri();no=new yn(zm,256,256,Jr);no.magFilter=Wt;no.minFilter=yi;no.generateMipmaps=!0;no.wrapS=no.wrapT=Ai;no.needsUpdate=!0;Gn.field={value:no};Object.assign(Gn,Aa);Gn.streetlight={value:null};Db=a2;Wn=`
varying vec3 P,nrm;
varying vec2 UV;
void main(){
  P=(modelMatrix*vec4(position,1.)).xyz;
  nrm=mat3(modelMatrix)*normal;
  UV=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,x2=wn(new Es(1850,50,28),zt(Wn,l2,{},{side:gn,depthWrite:!1}));x2.renderOrder=2;v2=zt(d2,p2),Lb={box:new ts,rod:new ws(.5,.5,1,10,1),round:new ws(.5,.5,1,32),crown:new Es(.5,10,7),bud:new tr(.5,1,12),ring:new Hr(.5,.042,6,24)},Kf=new Map,Pa=new yt,Ub=new P(0,1,0),Bm=new P;G=15923455,ae=11845576,Un=3422532,At=16768155});function io(s,e=16,t=!1){let n=[],i=[],r=[];s.forEach(([a,l,c=l,h=0],u)=>{for(let f=0;f<=e;f++){let d=f/e,p=d*ft,x=t?Math.sin(p*4)**2:0,g=1-.026*x;n.push(Math.sin(p)*l*g,a+.067*x*l**3,Math.cos(p)*c*g+h),i.push(d,u/(s.length-1));let m=u*(e+1)+f;f<e&&u+1<s.length&&r.push(m,m+1,m+e+1,m+1,m+e+2,m+e+1)}});let o=new ne.BufferGeometry;return o.setAttribute("position",new ne.Float32BufferAttribute(n,3)),o.setAttribute("uv",new ne.Float32BufferAttribute(i,2)),o.setIndex(r),o.computeVertexNormals(),o}function w2(s){let e=[[-s,.042,.024]];for(let t=0;t<=7;t++){let n=t/7,i=-s+n*(s+.471),r=.208+.023*(1-n)+.021*Math.pow(n,5);e.push([i,r,.153+n*.01]),t!==7&&e.push([i+.036,r+.011,.166+n*.01],[i+.076,r+.009,.164+n*.009])}return io([...e,[.513,.198,.158],[.539,.124,.121],[.55,.09,.071]])}function lr(s,e=0,t=0,n=0){let i=new ne.Object3D;return s&&s.add(i),i.position.set(e,t,n),i}function gt(s,e,t,n,i,r,o=1,a=1,l=1,c=0){let h=lr(s,t,n,i);return h.scale.set(o,a,l),h.tint=new ne.Color(r).convertLinearToSRGB(),h.tint.r+=c*2,h.geom=e,h}function so(s,e,t,n,i=n){let r=t.clone().sub(e);return s.position.copy(e).lerp(t,.5),s.scale.set(n,r.length()+.007,i),s.quaternion.setFromUnitVectors(Nb,r.normalize()),s}function zb(s,e=!1){let t=lr(),n=lr(t),i=lr(n,0,.494,-.019),r=T2[s%T2.length],o=E2[s%E2.length],a=s%2!==0,l=s%3===0?3553604:2697522,c=(1.665+.128*(s*71%15/15))/1.749;t.scale.setScalar(c),gt(n,a?"anorak":"jacket",0,0,0,r,1,1,1,1),gt(n,"collar",0,.525,-.033,o,1,1,1,1),gt(n,"tab",-.013,.148,-.167,2894384,.018,.583,.013),gt(n,"dot",0,.527,.082,r,.417,.188,.304,1);let h=lr(i,0,.147,-.035);gt(h,"dot",0,0,0,12288865,.204,.236,.202),gt(h,"dot",0,.047,.051,ed,.233,.251,.227),gt(h,"dot",0,-.042,-.081,8883093,.181,.091,.067);for(let d of[-1,1])gt(h,"dot",d*.039,.005,-.097,ed,.019,.009,.011),gt(h,"dot",d*.041,.025,-.093,ed,.039,.009,.009),gt(h,"dot",d*.102,-.027,.027,ed,.046,a?.268:.098,.104);if(s%3!==2?(gt(h,"dot",0,.1,.009,o,.259,.172,.258,1),gt(h,"pipe",0,.061,.001,o,.252,.042,.246,1),a&&gt(h,"dot",0,.192,.038,o,.082,.073,.078,1)):(gt(i,"hood",0,-1.372,.057,r,1,1,1,1),gt(h,"dot",0,0,-.067,11699817,.193,.211,.092),gt(h,"dot",0,-.05,-.098,6579817,.177,.082,.048)),s%4!==1){let d=a?5850432:2106931;gt(n,"backpack",0,.004,.198,d,.954,1,1,1),gt(n,"dot",0,.135,.269,d,.281,.197,.128,1),gt(n,"tab",0,.293,.282,9076587,.063,.038,.007);for(let p of[-1,1]){let x=ci(.139*p,.53,.096);so(gt(n,"pipe",0,0,0,d),x,ci(.144*p,.143,-.161),.059,.044),so(gt(n,"pipe",0,0,0,d),x,ci(.125*p,.235,.198),.059,.054)}}let u=[];for(let d of[-1,1]){let p=lr(t,.097*d,0,0),x=gt(p,"pipe",0,0,0,l),g=gt(p,"pipe",0,0,0,l),m=gt(p,"dot",0,0,0,l,.14,.172,.159),v=lr(p);gt(v,"boot",0,0,0,3617589),gt(v,"sole",0,0,0,s%2===0?9796712:1973280);let _=ci(.214*d,.451,-.007);gt(n,"dot",_.x,.451,-.007,r,.166,.158,.18,1);let y=gt(n,"pipe",0,0,0,r,1,1,1,1),T=gt(n,"dot",0,0,0,r,.159,.16,.156,1),S=gt(n,"pipe",0,0,0,r,1,1,1,1),C=gt(n,"dot",0,0,0,Bb,.092,.149,.116);u.push({s:d,thigh:x,calf:g,knee:m,foot:v,shoulder:_,sleeve:y,elbow:T,cuff:S,palm:C})}let f;if(e){f=lr(n,.156,.917,-.138);let d=s%3===0?11216956:7614532;gt(f,"canopy",0,0,0,d,1,1,1,2),gt(f,"pipe",0,-.283,0,3158072,.016,1.319,.016),gt(f,"pipe",0,.345,0,3355968,.033,.084,.033);for(let p=0;p<8;p++){let x=p*ft/8,g=ci(Math.sin(x)*.839,.012,Math.cos(x)*.839);so(gt(f,"pipe",0,0,0,4998466),ci(0,.238,0),g,.011)}}return{root:t,body:n,head:i,limbs:u,umbrella:f,id:s,scale:c}}function kb(s,e,t,n){let{id:i,body:r,head:o,limbs:a,umbrella:l}=s,c=(e*(.859+i%5*.018)+i*.676)%1,h=Math.sin(c*ft),u=.869*h,f=.904-.027*Math.cos(c*2*ft-.649)*t;r.position.set(.014*h,f,.009*h),r.rotation.set(-.036-.053*t,.081*u,.019*h),o.rotation.y=.211*Math.sin(e*.94+i)+n*.186,o.rotation.x=-.067+.046*Math.sin(c*4*Math.PI+.127),l&&l.rotation.set(.109+.036*Math.sin(e*.583+i),0,-.111);for(let{s:d,thigh:p,calf:x,knee:g,foot:m,shoulder:v,sleeve:_,elbow:y,cuff:T,palm:S}of a){let C=(c+(d===1?.5:0))%1,R=lt((C-.571)/.429),w=C<.571?-.313+C/.571*.626:.313-.626*(.5-.5*Math.cos(Math.PI*R)),b=Math.sin(R*Math.PI),D=.114*b,N=ci(0,.104+D*t,w*t),k=ci(0,f,0),B=N.clone().sub(k),V=B.length(),H=Math.sqrt(Math.max(4e-4,.441**2-.25*V*V)),te=k.clone().lerp(N,.51).addScaledVector(ci(0,-B.z,B.y),H/V);so(p,k,te,.171,.173),so(x,te,N,.132,.149),g.position.copy(te),m.position.set(0,D*t+.004,N.z),m.rotation.x=-b*.316*t;let q=l&&d===1,fe=ci(.253*d,.175,.02-w*.392*t),be=ci(.257*d,-.051,-.089-w*.655*t);q&&(fe=ci(.273,.181,-.061),be=ci(.151,.386,-.195)),y.position.copy(fe),S.position.copy(be),so(_,v,fe,.163,.177),so(T,fe,be,.146,.149)}}function Vb(){let s=oi(128),e=s.createRadialGradient(64,64,3,64,64,64);e.addColorStop(0,"rgba(26,27,42,.66)"),e.addColorStop(.5,"rgba(53,59,77,.25)"),e.addColorStop(1,"rgba(56,77,98,0)"),s.fillStyle=e,s.fillRect(0,0,128,128);let t=ai(s),n=new ne.InstancedMesh(new ne.PlaneGeometry(1.026,1.754),new ne.MeshBasicMaterial({map:t,transparent:!0,depthWrite:!1}),64);return n.frustumCulled=!1,n.renderOrder=2,cn.add(n),n}function A2(){let s=[],e=[],t=Vb(),n=new ne.Object3D;for(let[r,o,a,l,c,h,u,f]of Hb){let d=Math.hypot(r-a,o-l),p=(a-r)/d,x=(l-o)/d;u.forEach((g,m)=>{let v=zb(g,f&&m===0);v.root.traverse(_=>{if(!_.geom)return;let y=e.find(T=>T.kind===_.geom);y||(y={kind:_.geom,count:0},e.push(y)),y.count++,_.batch=y}),s.push({actor:v,x:r,z:o,dx:p,dz:x,length:d,speed:c,initial:h,side:(m-(u.length-1)/2)*.694,k:m,shy:0})})}for(let r of e){let o=new ne.InstancedMesh(Ob[r.kind],Fb,r.count);o.setColorAt(0,new ne.Color),o.instanceMatrix.setUsage(ne.DynamicDrawUsage),o.instanceColor.setUsage(ne.DynamicDrawUsage),o.frustumCulled=!1,cn.add(o),r.obj=o}let i=0;return r=>{let o=lt(r-i,0,.08);i=r;for(let a of e)a.obj.count=0;t.count=0;for(let a of s){let{actor:l,x:c,z:h,dx:u,dz:f,length:d,speed:p,initial:x,side:g,k:m}=a,v=(r*p+x)%(2*d),_=v<d?v:2*d-v,y=lt(Math.min(_,d-_)/1.25),T=lt((v-d+.876)/1.752)-lt((v-2*d+.876)/1.752)+.5*lt(1-v/.876),S=Math.atan2(-u,-f)+Math.PI*T,C=c+u*_-f*g,R=h+f*_+u*g,w=Math.hypot(ut.position.x-C,ut.position.z-R);if(w>183)continue;let b=(ut.position.x-C)*-f+(ut.position.z-R)*u,D=lt((3.6-w)*.59)*Math.max(0,.792-Math.abs(b));a.shy+=(D*(b>.03?-1:1)-a.shy)*(1-Math.exp(-o*4.8));let N=lt(a.shy,-1.68-g,1.68-g);Mi(C-f*N,R+u*N)&&(C-=f*N,R+=u*N);let k=Ii(C,R);if(l.root.position.set(C,k+.014,R),l.root.rotation.y=S,kb(l,r+.268*m,y,Math.sin(T*Math.PI)),l.root.updateMatrixWorld(),l.root.traverse(B=>{if(!B.geom)return;let V=B.batch.obj,H=V.count++;V.setMatrixAt(H,B.matrixWorld),V.setColorAt(H,B.tint)}),n.position.set(C,k+.027,R),n.rotation.set(-Math.PI*.5,0,S,"YXZ"),k>0&&Math.abs(R-ve)<3){let B=(Ii(C+.09,R)-Ii(C-.09,R))/.18;n.position.y+=.018,n.rotation.order="ZXY",n.rotation.set(-Math.PI*.5,S,Math.atan(B),"ZXY")}n.updateMatrix(),t.setMatrixAt(t.count++,n.matrix)}for(let a of e){let l=a.obj;l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=!0)}t.instanceMatrix.needsUpdate=!0}}var ci,Nb,Fb,Ob,T2,E2,Bb,ed,Hb,Vm=St(()=>{Re();xn();kt();ci=(s=0,e=0,t=0)=>new ne.Vector3(s,e,t),Nb=ci(0,1,0),Fb=zt(`
  varying vec3 P,n,C;
  varying vec2 UV;
  void main(){
    mat4 m=modelMatrix*instanceMatrix;
    vec3 scale=vec3(dot(m[0].xyz,m[0].xyz),dot(m[1].xyz,m[1].xyz),dot(m[2].xyz,m[2].xyz));
    n=normalize(mat3(m)*(normal/scale));
    C=instanceColor;
    UV=uv;
    P=(m*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
  }`,`
  varying vec3 P,n,C;
  varying vec2 UV;
  void main(){
    vec3 Nrm=normalize(n);
    float clothKind=floor(C.r*.5);
    vec3 c=C-vec3(clothKind*2.,0.,0.);
    float grain=N(UV*117.);
    float rim=1.-abs(dot(normalize(cameraPosition-P),Nrm));
    vec3 att=light*(.804+.142*Nrm.y+.238*max(0.,dot(sunlight,Nrm)));
    if(clothKind>.5){
      float crystal=N(UV*44.)+.24*grain;
      float cover=smoothstep(.796,.998,crystal)*smoothstep(.34,.886,Nrm.y);
      if(clothKind>1.5)cover*=.56;
      c=mix(c,vec3(.973,.988,1.),cover*.83);
      c+=vec3(.069*pow(rim,3.)+.033*(grain-.5));
    }
    c*=att;
    c+=vec3(.96,.61,.267)*pool(P,Nrm)*(.114+c);
    gl_FragColor=vec4(air(c,P),1.);
  }`,{},{side:ne.DoubleSide});Ob={dot:new ne.SphereGeometry(.5,12,9),pipe:new ne.CylinderGeometry(.5,.5,1,9),tab:new ne.BoxGeometry,anorak:w2(.246),jacket:w2(.107),boot:io([[.028,.045,.112,-.046],[.045,.055,.146,-.046],[.073,.056,.145,-.047],[.094,.053,.132,-.042],[.138,.051,.078,.008],[.2,.055,.067,.009]]),sole:io([[.004,.05,.143,-.05],[.018,.057,.148,-.05],[.045,.056,.148,-.05],[.048,.05,.14,-.05]]),hood:io([[1.396,.093,.071],[1.44,.164,.18,.044],[1.5,.17,.19,.036],[1.654,.151,.173,.031],[1.733,.103,.129,.034],[1.772,.046,.048,.025],[1.776,.012,.02]]),collar:io([[-.095,.118,.114],[-.084,.166,.157],[.001,.162,.145],[.041,.169,.143],[.089,.14,.103],[.104,.104,.067]]),backpack:io([[0,.131,.054],[.027,.156,.086],[.246,.153,.086],[.356,.149,.081],[.426,.098,.068],[.455,.04,.048]]),canopy:io([[0,.847],[.084,.764],[.201,.53],[.276,.247],[.303,.076],[.311,.002]],64,!0)};T2=[3226182,7754832,3160126,12236715,4339524,6120279,3419958,2700361],E2=[8660266,15720391,9598036,6898759,12827565,3814192,7356989,10191217],Bb=2630698,ed=2432539;Hb=[[323.3,ve+.884,376.6,ve+.884,1.027,13.7,[0,1],!0],[313.267,778,313.267,603,1.18,24,[3,5],!0],[381.38,620,381.38,771,1.13,20,[2],!1],[316.58,631,316.58,842,1.25,25,[7],!1],[398.4,522,297.4,522,1.038,76,[6,3],!0],[345,560,379,560,.934,6,[1],!1],[361.2,516.68,395.4,516.68,1.31,6,[0,4],!1],[345.846,935,345.846,885,1.158,24,[4],!1],[381.54,870,381.54,812,1.09,7.3,[2,5],!1],[456,461,638,461,1.18,55,[7,6],!1],[558,335,278,335,1.16,133,[1,0],!1],[445.24,598,445.24,768,1.08,31,[4],!1],[600,737,600,636,1.117,18,[2,6],!1],[262.62,322,331.56,322,1.24,4,[3],!1],[235,412,272,412,1.28,16,[7,4],!1],[96,221,144,220,1.217,24,[2],!1],[556.61,866,719,866,1.061,37,[5,3],!1],[658.21,432,658.21,605,1.099,32,[7,2],!1],[395.24,243.03,495.41,243.03,1.11,29,[6],!1],[150.18,576,289.32,576,1.16,48,[2],!1]]});function Xb(s,e,t){let n=new td(s),i=ln(e),r=t?96:142,o=t?7.96:10,a=t?1.27:1.91,l=[Ds(0,-.13,0)];for(let c=1;c<=9;c++){let h=l[c-1],u=Tn(h,c*1.864,.027+i()*.038,o/9);n.branch(h,u,.199*(1-(c-1)/9)+.008,.196*(1-c/9)+.012,.96),l.push(u)}for(let c=0;c<r;c++){let h=c/r,u=a+h*(o-a)-.18+i()*.314,f=l[Math.floor(u/o*8.73)].clone();f.y=u;let p=(t?4.66*Math.pow(Math.max(0,1-(h-.416)**2*2.666),.58):.198+2.472*(1-h)**.73)*(.829+i()*.327),x=c*2.4+.57*i(),g=t?1.03+.45*i():.39-p*(.17+.281*i()),m=Tn(f,x,p*.59,g*.7-.065*p),v=Tn(f,x,p,g),_=.814+i()*.192+h*.12,y=(.378+p*.338)*(t?1.34:1.01)*(.835+i()*.314),T=i()>.49?1:i()>.38?2:i()>.53?3:0,S=(i()-.5)*1.067;if(!(s>1&&c%3===1)){if(s===0&&!t&&(n.branch(f,m,.039,.017,.94,4),n.branch(m,v,.018,.008,.93,3)),n.spray(f,v,y,S,T,_),s<2){let C=Tn(f,x-.28,p*.969,g+.061);n.spray(f,C,y,1.04+S*.54,(T+2)%4,_*.812)}if(s===0){let C=Tn(f,x+.4,p*.885,g-.104);n.spray(f,C,y*.834,-.54-S*.36,(T+1)%4,_*.91),!t&&c%2===0&&n.spray(m,Tn(f,x+.167,p*1.095,g+.13),.58,-.42,T,_,3)}}}return n.geometry()}function qb(s,e,t){let n=new td(s),i=ln(e),r=i()*ft,o=u=>Tn(Ds(0,0,0),r,.03*u+.022*Math.sin(u*2.67),u),a=t?.263:.192,l=u=>a*(1-.095*u)+.082*Math.exp(-u*3),c=o(-.09);for(let u=0;u<10;u++){let f=u*.895+.44,d=o(f);n.branch(c,d,l(c.y),l(f),1),c=d}let h=t?16:19;for(let u=0;u<h;u++){let f=u/h,d=u*2.399+i()*.78,p=(.78+.31*i())*(t?4.25:3.01)*(.803+.23*Math.sin(f*4.1))*(1-.466*f*f),x=o(1.7+(t?4.14:5.13)*f+.12*i()),g=t?2.73+i()*1.16:1.66+.68*i()+.56*f,m=Tn(x,d,.36*p,g*.43),v=Tn(m,d-.312+i()*.624,p*.32,g*.47),_=Tn(v,d+.42*i(),p*.32,g*(t?-.016:.16)),y=(1-.61*f)*(t?.146:.097);n.branch(x,m,y,y*.72),n.branch(m,v,y*.75,y*.45),n.branch(v,_,y*.46,y*.115);let T=ln(e*197+u*187);for(let S=0;S<5;S++){let C=d+(S%2*2-1)*(.24+T()*1.09),R=S<2?m.clone().lerp(v,.46*T()+.25):v.clone().lerp(_,(S-2)/2),w=.624+T()*.85,b=Tn(R,C,w*.716,w*(t?.718:.945)),D=Tn(b,C+.768*T()-.384,.34*w,w*(t?-.146:.476)),N=.889+.197*T();if(s===2&&S%2===1)continue;if(s<2&&n.branch(R,b,y*.354,.014,1),s===0&&n.branch(b,D,.015,.004,1),t){let V=Tn(R,C+.31,1.32,.68*w),H=s===2?V:D;if(n.weep(R,H,Math.min(R.y-1.28,1.68+T()*2.89),N,S%2),s===0){let te=Tn(b,C-.92,1.26,.21);n.weep(b,te,Math.min(b.y-1.31,2.68+T()*1.61),N,!1)}}let k=T()*ft,B=s===2?R:b;if(n.fork(B,Tn(D,C,.29+T()*.73,.427+T()*.869),1.23+T()*.58,k,N),s===0&&!t){let V=Tn(R,C+.902,.87,.912);n.branch(R,V,.022,.011),n.fork(V,Tn(V,C,.746,1.15),1.62,k+1.24,N*.93)}}}return n.geometry()}function Xn(s,e,t,n,i){C2.push([s,t,n,i,Math.abs(Math.sin(s*7.41+t*.131)),e])}function R2(s,e,t,n){n=n.concat(C2);let i=zt(Gb,Wb,{},{side:ne.DoubleSide,alphaToCoverage:!0}),r=[],o=[];for(let[u,f]of[s,e,t,n].entries()){let d=u===3?2:3;for(let p=0;p<d;p++){let x=12577+p*2139+u*97,g=[];for(let m=0;m<3;m++){let v=u===1||u===2?qb(m,x,u===2):Xb(m,x,u===3),_=new ne.InstancedMesh(v,i,Math.ceil(f.length/d));_.frustumCulled=!1,_.renderOrder=1,_.instanceMatrix.setUsage(ne.DynamicDrawUsage),g.push(_),o.push(_),cn.add(_)}for(let m=p;m<f.length;m+=d){let[v,_,y,T,S,C=0]=f[m],R=new ne.Matrix4().makeRotationY(S*ft),w=y/(u===0?5.92:u===2?9.68:u===3?10.84:8.42);R.scale(Ds(w,T/(u===3?9.1:10.34),w*(.91+S*.182))),R.setPosition(v,C,_),r.push({x:v,z:_,h:T,y:C,m:R,layers:g})}}}let a=new ne.Vector3,l=new ne.Vector3(0,0,-1e3),c=new ne.Vector3;function h(){let u=ut.position;if(ut.getWorldDirection(a),u.distanceToSquared(l)<1.96&&a.dot(c)>.9962)return;c.copy(a),l.copy(u);let f=Ds(0,0,0);for(let x of o)x.count=0;let d=Math.atan(Math.tan(ut.fov*Math.PI/360)*Math.hypot(1,ut.aspect))+.17,p=Math.cos(Math.min(d,1.78));for(let x of r){let{x:g,z:m,h:v,y:_,m:y,layers:T}=x;f.set(g-u.x,v*.5+_-u.y,m-u.z);let S=f.length();if(S>545+Math.min(320,u.y*2.4)||f.dot(a)<S*p-v-5)continue;let C=23+2.55*v,R=T[S<C?0:S<C*3.28?1:2];R.setMatrixAt(R.count++,y)}for(let x of o)x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}return h}var Gb,Wb,Ds,Hm,Tn,td,C2,Da=St(()=>{Re();xn();kt();Gb=`
attribute vec3 detail;
varying vec2 UV;
varying vec3 P,nrm,D;
uniform float clock;
void main(){
  UV=uv;
  D=detail;
  P=(instanceMatrix*vec4(position,1.)).xyz;
  nrm=normalize(mat3(instanceMatrix)*normal);
  float windStrength=.62+.26*sin(clock*.48+.22*P.z)+.12*cos(clock*.86+.074*P.x);
  P.x+=D.z*windStrength*(.57+.38*sin(P.y*.828+clock*1.64+P.z*.74));
  P.z+=D.z*windStrength*.18*sin(clock*1.22);
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,Wb=`
uniform sampler2D bark,branches,tendrils,twig,firMask,firLeaf;
varying vec2 UV;
varying vec3 P,nrm,D;
void main(){
  vec3 n=normalize(nrm);
  float distanceToEye=length(P-cameraPosition);
  float ambient=.82+.12*clamp(P.y/8.,0.,1.);
  float surface=max(0.,dot(n,sunlight));
  vec3 c;
  float alpha=1.;
  if(D.x<.5){
    vec3 wood=texture2D(bark,UV*vec2(.63,.5)).rgb;
    float trunkY=P.y+.037*N(P.xz*16.);
    float lime=1.-smoothstep(1.142,1.19,trunkY);
    c=mix(wood*vec3(.916,.926,.913),wood*.38+vec3(.613,.619,.587),lime);
    float belt=1.-smoothstep(.027,.054,abs(trunkY-1.17));
    c=mix(c,wood*.27+vec3(.54,.091,.072),belt);
    float cap=smoothstep(.16,.694,n.y+.18*(N(UV*9.)-.5)+.18*(N(UV*30.)-.5));
    c=mix(c,vec3(.897,.917,.97)*(.9+.092*N(UV*39.)),cap);
    c*=.714+.19*n.y+.231*surface;
  }else{
    vec4 leaf;
    if(D.x<1.5)leaf=texture2D(branches,UV);
    else if(D.x<2.5)leaf=texture2D(tendrils,UV);
    else if(D.x>3.5)leaf=texture2D(twig,UV);
    else{
      leaf=vec4(texture2D(firLeaf,UV).rgb,texture2D(firMask,UV).r);
      leaf.rgb=leaf.rgb*vec3(.54,.61,.623)+vec3(.022,.044,.062);
      float cap=smoothstep(.535,.96,N(P.xz*4.+P.y*.972)+n.y*.31);
      leaf.rgb=mix(leaf.rgb,vec3(.782,.83,.941),cap*.745);
    }
    float cut=mix(D.x<1.5?.469:.326,.159,smoothstep(6.,83.,distanceToEye));
    if(leaf.a<cut*.69)discard;
    alpha=smoothstep(cut*.66,cut*1.46,leaf.a);
    float shade=.857+.137*abs(dot(n,sunlight));
    c=leaf.rgb*shade;
    if(D.x<1.5){
      c=c*vec3(.954,1.,1.02)+vec3(.002,.013,.022);
      float crystal=smoothstep(.55,.841,N(P.xz*4.+P.y*.46)+leaf.g*.18+leaf.r*.14);
      c=mix(c,vec3(.907,.956,1.),crystal*.71);
    }
  }
  c*=light*D.y*ambient;
  c+=pool(P,n)*vec3(.935,.524,.218)*(.413+c*.415);
  gl_FragColor=vec4(air(c,P),alpha);
}`,Ds=(s,e,t)=>new ne.Vector3(s,e,t),Hm=Ds(0,1,0),Tn=(s,e,t,n)=>s.clone().add(Ds(Math.cos(e)*t,n,Math.sin(e)*t)),td=class{constructor(e){this.level=e,this.v=[],this.n=[],this.uv=[],this.effect=[],this.idx=[]}add(e,t,n,i,r,o,a){this.v.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.uv.push(n,i),this.effect.push(r,o,a)}branch(e,t,n,i,r=1,o=0){let a=t.clone().sub(e),l=a.length();a.normalize();let c=Ds(0,0,0).crossVectors(a,Math.abs(a.y)>.895?Ds(0,0,1):Hm).normalize(),h=c.clone().cross(a).normalize(),u=o||(n>.087?10:n>.034?6:4)-this.level*2,f=Math.max(u,3),d=this.v.length/3,p=Math.max(.137,n*ft)*1.32;for(let x=0;x<=f;x++){let g=x/f,m=g*ft,v=c.clone().multiplyScalar(Math.cos(m)).addScaledVector(h,Math.sin(m));this.add(e.clone().addScaledVector(v,n),v,g*p,e.y,0,r,0),this.add(t.clone().addScaledVector(v,i),v,g*p,e.y+l,0,r,0);let _=d+x*2;x<f&&this.idx.push(_,_+1,_+2,_+2,_+1,_+3)}}spray(e,t,n,i,r,o=1,a=1){let l=t.clone().sub(e),c=l.clone().cross(Hm).normalize(),h=c.clone().cross(l).normalize().multiplyScalar(Math.cos(i)).addScaledVector(c,Math.sin(i)),u=h.clone().cross(l).normalize(),f=this.v.length/3,d=this.level>0?1:2;for(let p=0;p<=d;p++){let x=p/d,g=e.clone().lerp(t,x);g.y-=Math.sin(x*Math.PI)*n*.139;for(let m=0;m<2;m++){let v=g.clone().addScaledVector(h,(m-.5)*n),_=a===3?.148+x*.286:r%2*.5+.009+.482*x,y=a===3?.789+(m-.5)*.227:(r>1?0:.5)+.012+.477*m;this.add(v,u,_,y,a,o,.027*x)}p<d&&this.idx.push(f,f+2,f+1,f+1,f+2,f+3),f+=2}}weep(e,t,n,i,r){let o=this.v.length/3,a=t.clone().sub(e).cross(Hm).normalize(),l=this.level===0?4:2;for(let c=0;c<=l;c++){let h=c/l;for(let u=0;u<2;u++){let f=(u?t:e).clone().addScaledVector(a,.219*Math.sin(h*2.65));f.y+=n*(.084-h),this.add(f,a,r?1-u:u,1-h,2,i,.151*h*h)}c<l&&this.idx.push(o,o+1,o+2,o+2,o+1,o+3),o+=2}}fork(e,t,n,i,r){let o=t.clone().sub(e).normalize(),l=Ds(Math.cos(i),0,Math.sin(i)).clone().cross(o).normalize(),c=o.clone().cross(l).normalize(),h=this.v.length/3;this.add(e.clone().addScaledVector(c,-.5*n),l,0,0,4,r,0),this.add(e.clone().addScaledVector(c,.5*n),l,1,0,4,r,0),this.add(t.clone().addScaledVector(c,.5*n),l,1,1,4,r,.046),this.add(t.clone().addScaledVector(c,-.5*n),l,0,1,4,r,.046),this.idx.push(h,h+1,h+2,h,h+2,h+3)}geometry(){let e=new ne.BufferGeometry;for(let[t,n,i]of[["position",this.v,3],["normal",this.n,3],["uv",this.uv,2],["detail",this.effect,3]])e.setAttribute(t,new ne.Float32BufferAttribute(n,i));return e.setIndex(this.idx),e}};C2=[]});function Gm(s=!1){let e=[],t=[40,56,47,57],n=[.0257,.0252,.0257,.0249];for(let r=0;r<4;r++){let o=l=>(l-t[r])*n[r]*(s?.475:1)+(r-1.5)*(s?2.71:5.02),a=l=>s?1.728-l*.01265:15.488-l*.0256;for(let l of Yb[r]){let c=new ne.Shape;c.moveTo(o(l[0][0]),a(l[0][1]));for(let f of l.slice(1))f.length===2?c.lineTo(o(f[0]),a(f[1])):c.quadraticCurveTo(o(f[0]),a(f[1]),o(f[2]),a(f[3]));if(c.closePath(),r===1&&l[0][0]===3){let f=new ne.Path;f.moveTo(o(49),a(81)),f.lineTo(o(63),a(78)),f.lineTo(o(62),a(90)),f.lineTo(o(46),a(95)),f.closePath(),c.holes.push(f)}if(e.push(c),s)continue;let h=c.getPoints(7),u=ne.ShapeUtils.isClockWise(h)?1:-1;for(let f=1;f<h.length;f++){let d=h[f-1],p=h[f],x=d.distanceTo(p),g=u*(p.x-d.x)/Math.max(x,1e-5);if(g<.42||x<.007)continue;let m=(.049+.029*Math.sin(8*d.x+3*p.y)**2)*g;for(let v of[905.054,905.118,905.19])De(350+d.x,d.y+.017,v,350+p.x,p.y+.017,v,m,G,4)}}}if(s){let r=new ne.ExtrudeGeometry(e,{curveSegments:5,depth:.009,bevelThickness:.003,bevelSize:.003,bevelSegments:1});Is(r,349.37,0,878.855,10034720,11);return}let i=new ne.ExtrudeGeometry(e,{curveSegments:6,depth:.146,bevelThickness:.016,bevelSize:.012,bevelSegments:2});Is(i,350,0,905.054,11997208,11)}var Yb,P2=St(()=>{Re();xn();Yb=[[[[10,22],[20,23,26,46],[42,39,54,24],[49,22,44,26],[30,37,22,22],[31,11,49,11],[73,11,74,32],[65,34,46,48],[49,58,45,62],[26,69,19,61],[11,48,10,22]],[[2,72],[10,77,12,82],[31,73,45,71],[77,73,80,90],[61,95,57,105],[61,113,54,117],[44,125,34,112],[31,107,34,97],[48,91,58,86],[50,79,34,83],[16,94,12,90],[21,112,16,115],[10,116,8,109],[2,92,2,72]]],[[[44,0],[58,5,56,11],[45,17,48,26],[49,33,41,34],[37,32,36,26],[33,57,33,74],[27,72,30,34],[31,19,41,17],[48,7,44,0]],[[47,17],[66,16,74,9],[94,-2,99,21],[101,30,104,38],[97,44,93,43],[75,58,70,48],[65,38],[44,60,38,56],[53,45,64,33],[63,23,67,20],[71,27],[81,22],[76,31,71,35],[83,48,89,28],[92,20,86,12],[76,17,66,18]],[[3,85],[21,75,57,68],[64,65,66,55],[70,58,72,63],[91,61,105,62],[113,71,103,74],[91,73,72,75],[71,88],[92,82,102,86],[114,96,100,103],[93,106,84,95],[72,95],[71,117,69,121],[59,118,63,99],[37,107,33,102],[36,93,38,84],[13,93,8,93],[3,85]]],[[[28,19],[30,13,34,10],[32,20,36,25],[47,18],[40,32,34,33],[28,28,28,19]],[[45,8],[54,10,57,16],[50,23,44,17]],[[53,15],[63,2,76,5],[87,11,68,26],[59,36],[89,36,94,46],[94,59,75,55],[82,43,61,42],[31,45,14,59],[9,66,9,81],[2,90,0,81],[6,67,14,51],[15,41,20,47],[20,50],[43,43,57,30],[74,14,70,9],[61,10,57,17]],[[24,61],[40,48,59,48],[72,50,56,68],[76,66,82,70],[90,80,81,82],[68,78,62,80],[62,110,55,121],[36,122,33,104],[45,111,49,107],[55,92,54,83],[36,90,27,88],[23,81,27,77],[39,81,51,69],[60,59,57,56],[42,58,29,69],[24,61]]],[[[0,35],[17,20,29,16],[41,15,45,20],[26,39,25,48],[40,60,37,74],[31,78,22,59],[19,57],[12,104,13,107],[4,111,3,103],[9,75,12,50],[16,47,19,52],[22,34,29,24],[17,32,0,35]],[[55,2],[70,0,74,18],[92,24,95,32],[93,37,73,38],[76,31,82,31],[68,22,54,29],[44,35,37,46],[31,48,33,40],[48,20,67,19],[61,10,55,2]],[[51,39],[69,37,73,47],[63,54,51,39]],[[38,66],[54,69,71,55],[82,53,82,63],[70,66,69,69],[67,84,69,94],[80,102,96,82],[101,78,99,73],[108,75,113,86],[94,115,67,104],[58,98,61,77],[45,95,37,105],[31,103,34,94],[48,85,57,73],[44,79,38,73]]]]});function Jb(){let s="\u56FD\u5BCC\u8BBA|\u793E\u4F1A\u5951\u7EA6\u8BBA|\u53F2\u8BB0|\u8BBA\u8BED\u8BD1\u6CE8|\u8D44\u672C\u8BBA|\u5415\u6881\u82F1\u96C4\u4F20|\u4E2D\u56FD\u7ECF\u6D4E\u53F2|\u7ECF\u6D4E\u5B66\u539F\u7406|\u4E16\u754C\u5730\u7406|\u664B\u5546\u7B80\u53F2|\u5C71\u897F\u901A\u53F2|\u7EDF\u8BA1\u5B66|\u7ECF\u6D4E\u601D\u60F3\u53F2|\u793E\u4F1A\u79D1\u5B66\u5BFC\u8BBA|\u5386\u53F2\u7814\u7A76|\u53E4\u4EE3\u6C49\u8BED|\u65B0\u7F16\u7ECF\u6D4E\u5730\u7406|\u73B0\u4EE3\u7BA1\u7406\u5B66|\u533A\u57DF\u7ECF\u6D4E\u5B66|\u8D22\u653F\u5B66|\u5415\u6881\u6587\u53F2|\u5927\u5B66\u8BED\u6587|\u5FAE\u89C2\u7ECF\u6D4E\u5B66|\u9AD8\u7B49\u6570\u5B66".split("|"),e=["#923c2e","#443325","#29505e","#a3875c","#293d4b","#66594a","#b79e6b","#404438","#853a27","#334557","#8c6f50","#682d29","#30534b","#1d3446","#7d492e"],t=oi(2304,640);s.forEach((n,i)=>{t.save(),t.translate(i*96,0),t.fillStyle=e[i%e.length],t.fillRect(0,0,96,640);let r=t.createLinearGradient(0,0,96,0);for(let[o,a]of[[0,"#0c0c0c88"],[.14,"#1a0e0a17"],[.41,"#ffe3ad1e"],[.86,"#ffe4aa09"],[1,"#11111866"]])r.addColorStop(o,a);t.fillStyle=r,t.fillRect(0,0,96,640),t.textAlign="center",t.fillStyle=i%3?"#ffebc6":"#f5f1dc",t.font="bold 46px SimSun,serif";for(let o=0;o<n.length;o++)t.fillText(n[o],48,98+53*o);t.fillStyle="#cfb48b",t.fillRect(0,24,96,5),t.fillRect(0,35,96,1),t.fillRect(0,599,96,3),t.fillRect(0,608,96,5),t.fillStyle="#f3ede1",t.fillRect(0,451,96,104),t.fillStyle="#22242b",t.font="bold 25px monospace",t.fillText("F"+(i*26+107),48,484),t.fillText("B"+(i*12+29),48,514),t.fillStyle=i%3?"#3c6676":"#9c372c",t.fillRect(0,527,96,12),t.restore()}),Gn.shelves.value=ai(t)}function Wm(s,e,t=3.7){En(s,1.131,e,t,2.251,.379,Xm),Ke(s,1.174,e+.205,t-.103,1.99,.064,3417373),En(s,2.252,e,t+.075,.098,.778),En(s,.087,e,t,.174,.73);for(let n=-2;n<=2;n++)En(s+n*(t-.045)/4,1.17,e+.182,.046,2.091,.402);for(let n=0;n<6;n++){let i=.186+n*.337;En(s,i,e+.169,t,.033,.448);for(let r=-2;r<2;r++){let o=s+r*(t-.048)/4+.029,a=o+t/4-.082-.135*La();for(;o+.061<a;){let l=.032+La()*.033,c=.205+.089*La(),h=.145+.065*La();Ke(o+l/2,i+.017+c/2,e+.217+La()*.066,l,c,h,7556920,17),o+=l+.0026}}}ie(350+s,e+.128,t,.647)}function nd(s,e,t,n,i,r,o="#704533",a="Microsoft YaHei",l=""){let c=oi(120*s.length,146);l&&(c.fillStyle=l,c.fillRect(0,0,c.canvas.width,146)),c.fillStyle=o,c.textAlign="center",c.textBaseline="middle",c.font="bold 102px "+a,c.fillText(s,c.canvas.width/2,74);let h=zt(Wn,`
    varying vec2 UV;varying vec3 P;
    uniform sampler2D ink;
    void main(){vec4 t=texture2D(ink,UV);if(t.a<.3)discard;gl_FragColor=vec4(air(t.rgb*vec3(.939,.869,.812),P),t.a);}
  `,{ink:ai(c)},{transparent:!0}),u=wn(new ne.PlaneGeometry(i,r),h);return u.position.set(350+e,4.1+t,n),u}function $b(s,e,t=!1){En(s,.792,e,3.96,.079,1.176,14730907);for(let n of[-1,1]){En(s+1.835*n,.377,e,.076,.754,1.027),En(s+1.835*n,.087,e,.117,.122,1.11,Xm);for(let i of[-1,1]){let r=s+i*.916,o=e+n*.898;En(r,.431,o,.462,.047,.41),En(r,.752,o+n*.223,.465,.237,.054);for(let a of[-1,1])Ke(r+.182*a,.414,o+n*.18,.039,.824,.036,qn),Ke(r+.182*a,.213,o-n*.15,.039,.426,.036,qn);t?(Ke(r,.845,e+n*.291,.309,.027,.191,qn),Ke(r,.972,e+n*.287,.056,.303,.059,qn),Ke(r,1.178,e+n*.28,.596,.357,.054,qn),Ke(r,1.182,e+n*.312,.561,.313,.018,4412775),Ke(r,.841,e+n*.472,.412,.028,.147,5592665)):La()>.41&&(Ke(r,.846,e+n*.347,.267,.035,.192,10314578),Ke(r,.869,e+n*.361,.214,.021,.161,15000026))}}if(En(s,.531,e,3.7,.416,.066),!t)for(let n=-1;n<=1;n++)Ke(s+n*1.275,1.04,e,.031,.476,.031,qn),Ke(s+n*1.275,1.29,e,.916,.052,.097,4081983),Ke(s+n*1.275,1.264,e,.883,.019,.088,At,16);ie(350+s,e,3.993,2.224)}function Kb(){let s=new ne.WebGLRenderTarget(680,387),e=new ne.PerspectiveCamera,t=new ne.Vector2,n=zt(Wn,`
    varying vec3 P;
    uniform sampler2D reflection,chips;
    uniform vec2 viewport;
    uniform float activeMirror;
    void main(){
      vec2 p=(P.xz-vec2(350.,490.));
      vec2 uv=gl_FragCoord.xy/viewport;
      vec3 granite=texture2D(chips,p*.526).rgb;
      float mottled=N(p*74.)-.5;
      vec3 v=normalize(cameraPosition-P);
      vec3 mirror=texture2D(reflection,vec2(uv.x,1.-uv.y)+.004*mottled).rgb;
      float seam=smoothstep(.003,.008,min(abs(fract(p.x/1.2)-.5),abs(fract(p.y/1.2)-.5)));
      vec3 c=vec3(.743,.699,.658)+vec3((granite.r-.541)*.68)+(mottled*.04);
      c*=.861+.139*seam;
      c*=.948-.181*smoothstep(11.5,13.,abs(p.x))-.213*smoothstep(5.3,7.,-p.y);
      float pool=length(fract((P.xz-vec2(350.,491.5))/vec2(3.9,3.61)+.5)-.5);
      c*=1.-pool*.163;
      c+=vec3(-.057,.011,.13)*smoothstep(496.,501.,P.z);
      float k=pow(1.-abs(v.y),2.);
      c=mix(c,mirror*vec3(.864,.826,.775),activeMirror*(.157+.263*k));
      gl_FragColor=vec4(air(c,P),1.);
    }`,{reflection:s.texture,viewport:t,activeMirror:0}),i=wn(new ne.PlaneGeometry(26.11,17.39),n);return i.rotation.x=-Math.PI/2,i.position.set(350,4.111,491.585),r=>{let{x:o,y:a,z:l}=ut.position,c=lt(Math.min(507-l,l-479,16-Math.abs(o-350),9-a,(a-4.19)*3)*.42);n.uniforms.activeMirror.value=c,!(c<.001)&&(r.getDrawingBufferSize(t),e.copy(ut),e.position.y=8.222-a,e.rotation.set(-ut.rotation.x,ut.rotation.y,0,"YXZ"),i.visible=!1,r.setRenderTarget(s),r.render(cn,e),r.setRenderTarget(null),i.visible=!0)}}function jb(){let s=zt(Wn,`
    varying vec3 P;varying vec2 UV;
    void main(){
      vec3 ray=normalize(P-cameraPosition);
      float stripe=1.-smoothstep(.035,.039,abs(P.y-5.12));
      float line=1.-smoothstep(.003,.018,min(UV.y,1.-UV.y));
      vec3 c=environment(reflect(ray,vec3(0.,0.,1.)),3.)*.856+vec3(.04,.097,.092);
      c=mix(c,vec3(.805,.787,.731),stripe*.66);
      gl_FragColor=vec4(c,.162+.536*stripe+.127*line+.31*pow(1.-abs(ray.z),3.));
    }`,{},{side:ne.DoubleSide,transparent:!0,depthWrite:!1});function e(o,a,l,c){let h=wn(new ne.PlaneGeometry(l,c),s);return h.position.set(350+o,a+4.1,500.201),h}for(let o of[-1,1]){ie(350+o*7.171,500.07,11.6,.527);for(let a=0;a<=6;a++){let l=o*(1.581+a*1.289);Ke(l,1.947,500.142,.099,3.89,.144,qn),a<6&&e(l+o*.648,1.957,1.284,3.882)}for(let a of[496.21,488.13]){let l=4.419*o;Ke(l,2.239,a,.593,4.467,.593,15919059,15),Ke(l,.126,a,.668,.26,.668,5589316,15),Ke(l,4.18,a,.794,.212,.793,11112560,14),ie(350+l,a,.666,.666)}for(let a=0;a<2;a++){let l=o*(2.19+1.294*a);Ke(l,1.437,500.276,.975,.046,.039,12763842);for(let c of[-1,1])Ke(l+.434*c,1.371,500.26,.043,.196,.069,12499118)}Ke(o*2.143,1.637,499.881,.236,3.314,.792,10590601,15),Ke(o*1.693,3.482,500.084,3.276,.531,.284,qn),Ke(o*5.402,1.159,500.193,7.44,.071,.165,qn),Ke(o*5.402,.069,500.193,7.44,.095,.165,qn)}Ke(0,3.965,499.882,19.267,.286,.757,qn),Ke(0,3.283,500.206,18.566,.108,.124,qn),Ke(0,3.787,500.572,4.77,.081,.116,At,16),e(0,3.696,3.178,.501);let t=[],n=new ne.MeshBasicMaterial({color:4604738});for(let o of[-1,1]){let l=function(h,u,f,d){let p=new ne.Mesh(new ne.BoxGeometry(f,d,.057),n);p.position.set(h,u,0),a.add(p)},a=new ne.Group,c=new ne.Mesh(new ne.PlaneGeometry(1.577,3.11),s);a.add(c);for(let h of[-1,1])l(.758*h,0,.071,3.153),l(0,1.54*h,1.556,.061);l(0,-.401,1.517,.068),a.position.set(350+o*.79,5.712,500.43),cn.add(a),t.push([a,o])}let i=0,r=-1;return o=>{let a=Math.hypot(ut.position.x-350,ut.position.z-500.43),l=lt((4.97-a)*.78),c=Math.min(.16,Math.max(0,o-r));r=o,a<1.47?i=1:i+=(l-i)*(1-Math.exp(-c*6.13));for(let[h,u]of t)h.position.x=350+u*(.789+i*1.591)}}function L2(){Jb();let s=Kb(),e=jb();Ke(0,2.21,483.07,26.31,4.42,.151,16380124,15),Ke(0,4.42,491.45,26.209,.267,17.469,15197403,13);for(let t=-3;t<=3;t++)for(let n=-2;n<=2;n++){let i=t*3.9,r=491.5+n*3.61;Ke(i,4.215,r,1.35,.103,.364,6775133),Ke(i,4.128,r,1.278,.084,.326,At,16),Ke(i,4.237,r+1.656,3.89,.208,.127,13223353,15)}for(let t=-10;t<=10;t++)Ke(t*1.194,4.261,491.49,.044,.086,17.2,Zb);for(let t of[-1,1]){Ke(12.927*t,2.154,491.381,.134,4.447,16.776,D2,15),En(12.836*t,.121,491.391,.066,.242,16.714,Xm);for(let n=0;n<7;n++)En(t*12.762,2.072,484.231+n*2.411,.142,4.203,.105);for(let n of[5.326,9.986])Wm(t*n,483.469);for(let n of[7.85,11.784])Wm(n*t,490.25,3.418);for(let n of[487.041,494.071])$b(8.68*t,n,t>0);Ke(t*7.33,1.744,490.107,10.735,3.31,.143,14998470),Ke(t*7.33,.146,490.118,10.735,.297,.273,I2,14),ie(350+t*7.33,490.107,10.735,.275),nd(t>0?"\u7535\u5B50\u9605\u89C8\u533A":"\u7ECF\u6D4E\u56FE\u4E66\u9605\u89C8\u533A",t*7.33,2.932,490.212,t>0?2.61:3.51,.527),Ke(t*7.353,3.371,490.116,10.798,.077,.24,7560775),Ke(t*2.618,1.404,490.552,.811,2.731,.385,5523778,14),nd("\u9605\u89C8",t*2.618,1.856,490.77,.68,.315,"#f4e2bd"),Wm(t*7.312,490.334,3.132),Ke(t*11.91,1.093,497.05,1.112,2.206,.574,14869214,15),Ke(t*11.91,1.501,497.363,.804,.682,.061,4215903),ie(350+t*11.91,497.05,1.154,.611)}En(0,2.085,483.205,6.741,4.091,.192,10582357);for(let t=-15;t<=15;t++)En(t*.211,2.09,483.335,.027,4.083,.073,6704440);nd("\u5415\u6881\u5B66\u9662\u56FE\u4E66\u9986",0,2.697,483.421,5.026,.842,"#faebc9","KaiTi"),nd("\u8BFB\u8005\u670D\u52A1",0,1.916,483.423,1.447,.428,"#fbf2e0"),En(0,.531,485.79,5.975,1.043,.981),Ke(0,1.088,485.79,6.212,.118,1.045,16313565,15),Ke(0,.136,486.292,5.919,.162,.052,5061934,14);for(let t=-21;t<=21;t++)En(.138*t,.591,486.293,.043,.811,.036,7821374);ie(350,485.79,6.21,1.057);for(let t of[-1,1]){let n=t*1.637;Ke(n,1.208,485.974,.285,.047,.186,qn),Ke(n,1.308,485.957,.104,.183,.143,qn),Ke(n,1.535,485.962,.667,.419,.069,qn),Ke(n,1.571,486.009,.183,.079,.012,5002577)}return Ke(0,.026,498.649,4.326,.034,2.003,9582375),(t,n)=>{e(n),s(t)}}var I2,Xm,D2,qn,Zb,Ke,En,La,U2=St(()=>{Re();xn();kt();I2=11698778,Xm=9327668,D2=15921389,qn=3422524,Zb=13881799,Ke=(s,e,t,n,i,r,o=D2,a=13,l=0)=>M(350+s,4.1+e,t,n,i,r,o,a,l),En=(s,e,t,n,i,r,o=I2)=>Ke(s,e,t,n,i,r,o,14),La=ln(4288)});function Qb(){Yn(350,10.88,469.5,108,21.76,27,Ua,9),ie(350,469.5,108,27,!0);for(let s of[-1,1]){let e=350+s*33.5;Yn(e,10.88,489.5,41,21.76,13,Ua,9),ie(e,489.5,41,13,!0);for(let t=0;t<5;t++)for(let n=0;n<11;n++){let i=457.96+3.63*n,r=2.18+4.051*t;M(350+s*54.066,r,i,.167,2.18,2.42,Zi,2),M(350+s*54.14,r-1.109,i,.38,.118,2.598,G,4)}}for(let s=0;s<5;s++)for(let e=0;e<27;e++){let t=298+e*4,n=2.05+4.16*s;M(t,n,455.917,2.68,2.12,.191,Zi,2),M(t,n-1.079,455.842,2.86,.118,.428,G,4)}M(350,21.851,476,108.51,.218,40.61,G,4);for(let s=-8;s<=8;s++){let e=350+s*5.82;M(e,22.68,468.6,1.12,1.67,.986,12171448,1),M(e,23.55,468.6,1.23,.127,1.095,G,4)}for(let s of[-1,1]){let e=350+s*16.68;Yn(e,13.102,488,5.09,26.2,17.29,Ua,9),M(e,26.24,488,5.32,.14,17.69,G,4),M(e,23.37,496.71,1.11,3.27,.179,Zi,2);for(let n=-1;n<=1;n++)M(e+s*2.62,23.88,492+n*2.17,.183,3.44,.757,Zi,2),Me(e+1.69*n,27,493,.057,2.26,ae);let t=[];for(let n=0;n<19;n++){let i=350+s*(19.97+n*1.776);M(i,20.14,496.075,1.151,1.443,.182,Zi,2),t.push([i,20.757,496.16]),M(i,19.953,496.233,1.148,.071,.124,hn),M(i,19.423,496.235,1.257,.138,.34,G,4)}F2(t,1.188,.472)}}function F2(s,e,t){let n=new ne.Shape;n.moveTo(-e/2,t),n.lineTo(e/2,t),n.lineTo(e/2,0),n.quadraticCurveTo(0,t*.79,-e/2,0),n.closePath();let i=new ne.ExtrudeGeometry(n,{depth:.185,bevelEnabled:!1,curveSegments:8});Ln(i,s,15592164)}function e5(s){let e=350+s*18.282,t=r=>506.413-.0161*r*r,n=22,i=12.397;for(let r=0;r<n;r++){let o=i*((r+.5)/n-.5),a=Math.atan(.0322*o),l=i/n/Math.cos(a)+.018,c=e+o,h=t(o);if(M(c,3.578,h-2.613,l,.677,4.602,hn),M(c,3.963,h-2.613,l+.016,.105,4.602,G,4),M(c,3.824,h-.222,l,1.395,.494,15132131,0,a),M(c,4.584,h-.204,l+.039,.124,.591,G,4,a),M(c,3.157,h-.039,l,.107,.189,9342089,6,a),s>0)for(let u=0;u<5;u++){let f=o+(u-2)*i/n/5;M(e+f,3.968,t(f)+.043,.028,1.067,.055,12434359,0,a)}}for(let r of[-4.946,5.91]){let o=e+s*r;Yn(o,1.58,503.21,.568,3.236,5.212,hn),ie(o,503.21,.568,5.212)}Yn(e-s*3.127,.892,505.49,4.712,1.823,.481,hn),M(e-s*3.127,2.451,505.49,4.294,1.241,.433,2373703,2),Yn(e-s*.906,1.58,505.521,.293,3.25,.456,hn),M(e+s*2.415,1.44,500.97,6.096,2.898,.187,2638420,2),ie(e+s*2.423,500.96,6.211,.544);for(let r=0;r<5;r++)M(e+s*(r*1.32-.24),1.43,501.118,.067,2.806,.083,ae);for(let r of[-.167,5.445]){let o=e+s*r;for(let a=0;a<=9;a++)Me(o,.41,501+a*.583,.039,.824,ae);for(let a of[.109,.776])M(o,a,503.641,.054,.053,5.326,ae);ie(o,503.65,.109,5.56)}if(s>0){let r=ht("\u5415\u6881\u5E02\u56FE\u4E66\u9986\u65B0\u533A\u5206\u9986",e+.591,3.977,506.526,9.848,.96,"#b01620",{font:"STKaiti,KaiTi,serif"});r.geometry.dispose();let o=new ne.PlaneGeometry(9.848,.96,45,1),a=o.attributes.position;for(let h=0;h<a.count;h++)a.setZ(h,t(a.getX(h)+.591)-t(0));r.geometry=o;let l=e-4.952,c=t(-4.952)+.152;M(l,3.963,c,.759,.751,.104,10952745,0,-.157),ht("\u56FE",l,3.976,c+.071,.627,.621,"#fff6ed",{yaw:-.157,shadow:!1})}M(e+s*2.31,3.151,504.219,5.46,.071,.157,At,3),Mt.push([e+s*2.32,3.093,504.303,3.04])}function N2(s){let e=350+s*35.33,t=a=>500.55-.00461*a*a,n=a=>e+a;function i(a,l,c,h,u,f,d,p=1){let x=Math.atan(.00922*a);M(n(a),l,t(a)+c,h/Math.cos(x),u,f,d,p,x)}Yn(e,8.69,496.32,40.2,17.38,3.72,qm,9),ie(e,496.32,40.2,3.72,!0);for(let a=-8;a<=8;a++){let l=a*1.905;i(l,6.82,-.091,1.924,11.396,.223,Zi,10),i(l,14.967,-.611,1.927,4.891,1.484,qm,9),i(l,12.501,.079,1.959,.189,.396,11511197),i(l,17.404,-.953,1.933,.161,2.541,G,4),i(l,.594,-.531,1.966,1.215,1.684,6115401),i(l,1.165,.251,1.966,.089,.43,G,4);for(let c of[5.059,9.136])i(l,c,.027,1.95,.331,.164,3752267,6),i(l,c+.165,.093,1.95,.052,.104,8688023,6);for(let c of[17.784,18.026,18.268])i(l,c,-.322,1.927,.038,.032,ae,6);i(l,17.88,-.316,.038,.823,.046,ae,6),i(l,.107,-.78,1.968,.26,3.76,6115663),i(l-.923,6.69,.086,.076,11.49,.126,6713203,6);for(let c of[2.234,6.304,10.183])i(l,c,.082,1.952,.052,.058,ae,6)}let r=[],o=[0,1.84,3.14,4.44,5.74,7.5,9.26,10.56,11.86,13.16,15];for(let a=-10;a<=10;a++){let l=Math.sign(a)*o[Math.abs(a)];i(l,15.074,.151,.853,2.222,.104,2374215,2),i(l,14.38,.232,.839,.064,.091,hn,0),i(l,13.923,.212,.946,.095,.255,G,4);for(let c of[-1,1])i(l+c*.433,15.073,.218,.053,2.206,.103,hn,0);r.push([n(l),15.946,t(l)+.186,Math.atan(.00922*l)])}F2(r,.941,.421);for(let a=-2;a<=2;a++){let l=a*7.25;i(l,18.024,-1.754,7.46,1.413,.326,Zi,10),i(l,18.014,-1.343,.477,1.308,.766,hn,0);for(let c of[-1,1]){let h=l+c*.973;i(h,6.669,.326,.606,11.782,.745,hn,0),i(h,.61,.348,.691,1.186,.844,11250343),i(h,12.333,.335,.634,.231,.784,hn,0),i(h,12.47,.353,.674,.067,.911,G,4)}i(l,6.409,.102,.068,11.972,.186,ae,6);for(let c of[1.401,5.285,9.368])i(l,c,.133,1.13,.092,.193,ae,6)}for(let a of[-1,1]){let l=a*18.1;Yn(n(l),8.693,496.384,4.084,17.385,5.734,Ua,9),M(n(l),17.483,496.384,4.303,.176,5.883,G,4),M(n(l+1.564*a),8.366,499.321,.477,15.716,.253,Zi,2),Yn(n(l+1.901*a),8.672,499.221,.23,17.5,.463,Ua,9);for(let c of[17.76,18.01,18.26])M(n(l),c,498.95,4.05,.057,.056,ae);for(let c=-1;c<=1;c++)M(n(l+c*1.854),17.935,498.95,.064,.834,.065,ae)}e5(s);for(let a=0;a<7;a++){let l=350+s*(26.46+a*4.639),c=t(l-e)+2.731;Yn(l,.336,c,4.11,.741,2.372,7754309,8),M(l,.752,c,4.22,.133,2.529,G,4);for(let h of[.332,.633])M(l,h,c+1.249,4.236,.06,.061,hn);for(let h=-6;h<=6;h++)Me(l+h*.331,.484,c+1.242,.039,.762,hn);Xn(l,.738,c,3.886,2.291+.164*Math.sin(a*6.83)),Et.push([l,c,3.01]),ie(l,c,4.149,2.47)}ie(350+s*35.364,498.83,40.1,3.515);for(let a=-8;a<=8;a++){let l=a*1.894;i(l,18.867,-1.03,1.926,.29,2.61,7827052),i(l,19.082,-1.017,1.971,.121,2.68,G,4)}}function t5(){let s=n=>25.951-.01374*n*n,e=new ne.Shape;e.moveTo(-14.68,21.6);for(let n=-32;n<=32;n++){let i=n*14.68/32;e.lineTo(i,s(i))}e.lineTo(14.68,21.6),e.closePath();let t=new ne.ExtrudeGeometry(e,{depth:12.16,bevelEnabled:!1});Is(t,350,0,486.8,3359827,2),M(350,15.304,490.97,26.06,13.48,15.52,Ua,9);for(let n=-16;n<16;n++){let i=n*.945,r=(n+1)*.945;De(350+i,s(i),500.11,350+r,s(r),500.11,.52,hn,0,!0,3.55),De(350+i,s(i)+.34,499.98,350+r,s(r)+.34,499.98,.161,G,4,!0,3.818)}for(let n=-8;n<=8;n++){let i=350+n*1.693,r=s(i-350)-18.74;M(i,18.74+r/2,499.29,1.723,r,.259,Zi,2),M(i,18.74+r/2,499.699,Math.abs(n)<=5?.591:.137,r,.812,hn)}M(350,23.931,499.946,3.69,3.863,.428,hn);for(let n=-1;n<=1;n++){let i=350+n*1.274;Me(i,24.896,500.673,.099,12.58,11514802,6);for(let r=0;r<4;r++)Me(i,20.5+2.51*r,500.673,.184,.074,8883856,6)}for(let n of[24.921,26.698])M(350,n,500.673,2.73,.066,.072,ae);M(350,18.733,499.902,103.96,.663,1.68,hn),M(350,19.124,499.902,104.05,.122,1.83,G,4),M(350,18.361,499.957,103.8,.071,1.671,7170406),M(350,13.401,499.573,28.774,10.356,.214,Zi,10);for(let n of[-1,1]){M(350+n*11.983,4.879,499.52,5.337,7.488,.31,Zi,10);for(let i=1;i<5;i++)M(350+n*(9.37+1.16*i),4.796,499.754,.069,7.26,.104,5003618,6);for(let i of[5.29,7.281]){let r=350+n*i;M(r,11.38,499.942,.578,14.64,.973,hn);for(let o of[8.67,12.3,16.078])M(r,o,499.972,.597,.034,1.005,9409168)}M(350+n*12.891,11.13,499.831,2.398,14.49,.527,5523780,9);for(let i of[8.5,12.47,16.38])M(350+n*6.282,i,499.872,2.428,.426,.677,hn),M(350+n*6.282,i+.257,499.904,2.476,.089,.698,G,4);for(let i of[1,2,3,4]){let r=350+n*i*1.184;M(r,13.322,499.771,.08,10.03,.123,4607579,6),M(r,8.108,502.073,.081,.13,5.061,ae,6)}M(350+n*6.507,8.103,502.021,.191,.206,5.09,ae,6);for(let i of[2.52,5.714])De(350+n*4.793,11.056,499.847,350+n*i,8.138,504.47,.056,ae,6);M(350+n*1.913,9.257,499.792,.061,2.273,.071,ae)}for(let n=0;n<3;n++){let i=8.346+n*3.917;M(350,i,499.702,23.01,.495,.089,6849927);for(let r of[-.246,.247])M(350,i+r,499.765,23.032,.065,.094,3688519,6);M(350,i+.727,499.764,22.984,.046,.068,ae)}for(let n=-8;n<=8;n++)M(350+n*1.323,13.187,499.794,.054,10.142,.098,4346965,6);M(350,8.135,501.923,14.1,.079,5.296,9284782,6),M(350,8.238,501.923,14.227,.127,5.373,G,4);for(let n=1;n<=4;n++)M(350,8.052,499.455+n*1.263,14.1,.091,.102,ae);M(350,8.19,504.605,14.202,.267,.153,6648446,6);for(let n=-3;n<=3;n++)M(350+n*1.833,7.979,501.33,1.112,.066,.093,At,3),n%2===0&&Mt.push([350+n*1.833,7.89,501.37,3.05])}function n5(){let t=.3309583333333334,n=4.1/24,i=515.05-9.46/2;Yn(350,1.025,i,29.6,2.05,1.517+.014,11710376),M(350,2.055,i,29.61,.039,1.517,13816271,5);for(let r=0;r<24;r++){let o=(r+1)*n,a=515.05-(r+.5)*t-(r>=12?1.517:0);Yn(350,o/2,a,29.6,o,t+.009,12236207),M(350,o+.018,a+.063,29.612,.035,.153,G,4),M(350,o-.021,a+t/2+.025,29.632,.023,.052,7433318);for(let l of[-1,1])M(350+l*8.222,o+.023,a,2.022,.034,t*.914,14606304,4),M(350+l*3.561,o+.021,a,1.118,.04,t*.92,14674156,4)}for(let r of[-1,1]){for(let o=0;o<8;o++){let a=o%4,l=(a+1)*3*n+.195+(o>=4?2.05:0),c=350+r*(o<4?6.375:6.974),h=515.05-(o*3+1.5)*t-(o>=4?1.517:0);Yn(c,l/2,h,1.36,l,3*t,3683123),M(c,l+.014,h,1.371,.054,3*t,5985617),M(c,l+.071,h-.119,1.379,.076,.696,G,4);let u=350+r*14.514;Yn(u,l/2,h,.608,l,3*t,hn),M(u,l+.08,h,.694,.118,3*t,G,4)}ie(350+r*14.56,510.35,.682,9.57),ie(350+r*6.375,513.076,1.36,3.973),ie(350+r*6.974,507.538,1.36,3.973),ie(350+r*14.65,502,1.09,7.74)}Fm.push([350,482.48,29.6,32.57,4.1,9.46,1.517]),Yn(350,2.05,494.36,29.61,4.094,22.87,10987169),M(350,4.096,502.83,29.62,.048,5.773,12961215,1)}function Ym(){return Qb(),N2(-1),N2(1),t5(),n5(),ht("\u9038\u592B\u56FE\u4E66\u9986",296.533,9.189,499.388,2.082,12.25,"#e2a956",{vert:!0}),L2()}var qm,Ua,Zi,hn,Yn,O2=St(()=>{Re();xn();kt();Da();U2();qm=7432290,Ua=6511448,Zi=3425879,hn=15263199,Yn=(s,e,t,n,i,r,o=qm,a=1)=>M(s,e,t,n,i,r,o,a)});function B2(s,e,t,n,i,r,o,a,l,c,h){let u=new ne.BoxGeometry(1,1,1),f=u.attributes.position;for(let d=0;d<f.count;d++){let p=f.getY(d)>0;f.setXYZ(d,f.getX(d)<0?p?o:i:p?a:r,p?n:0,f.getZ(d)*l)}u.computeVertexNormals(),Is(u,s,t,e,c,h)}function s5(s,e){let t=o=>350+o*s,n=[[15.39,17.55,19.16,16.5,13.2,4.65,-.54],[17.83,20.17,21.83,13.2,9.9,5.36,.24],[20.36,22.91,26.36,9.9,3.3,5.63,1.15]];for(let[o,a,l,c,h,u,f]of n){let d=t((o+l)/2),p=l-o;M(d,h/2,e+f,p,h,u,11579053,19);let x=s>0?o:-l,g=s>0?l:-o;B2(350,e+f,h,c-h,x,g,s>0?o:-a,s>0?a:-o,u,11579053,19),M(t((o+a)/2),c+.047,e+f,a-o+.092,.105,u+.105,G,4);for(let m of[-1,1]){let v=e+f+m*(u/2+.018);M(t(o+.026),h*.5,v,.052,h,.052,6381408),M(t(o+.085),c*.5,v,.06,c,.054,13553098)}M(d,.143,e+f,p+.092,.286,u+.109,6841960,1),ie(d,e+f,p,u,!0)}M(t(33.94),1.647,e+1.53,15.37,3.3,1.18,11579053,19),M(t(33.94),3.36,e+1.53,15.46,.137,1.28,G,4),ie(t(33.94),e+1.53,15.38,1.18,!0);let i=14211543,r=t(11.72);M(r,5.94,e,1.44,11.88,1.78,5593698);for(let o=0;o<7;o++)M(r,.765+o*1.53,e,1.47,1.51,1.82,i);M(r,.21,e,1.51,.42,1.9,7828596,1),M(r,.438,e,1.54,.048,1.94,G,4),ie(r,e,1.54,1.94,!0);for(let o=0;o<3;o++)M(t(13.04+1.22*o),8.55,e,1.206,1.145,1.58,i),M(t(13.04+1.22*o),7.931,e,1.22,.111,1.605,5724765);M(t(14.26),9.172,e,3.71,.092,1.662,G,4);for(let o=0;o<6;o++)Me(t(14.13+.202*o),3.957,e,.112,7.914,ae);ie(t(14.64),e,1.16,.14);for(let o of[15.84,20.98]){let a=t(o),l=e+(o<17?2.15:4.4);M(a,.13,l,.418,.225,.36,3685187),M(a,.265,l,.332,.067,.255,At,3),Mt.push([a,.342,l,3.23])}}function r5(){B2(350,878,.04,1.978,-7.88,7.88,-7.57,7.57,1.7,15062205,20),M(350,.105,878,15.95,.21,1.83,9008481,1),M(350,2.068,878,15.27,.123,1.82,G,4),ie(350,878,15.8,1.89,!0),Gm(!0),ht("\u4E2D\u77F3",354.82,.701,878.865,.429,.798,"#862123",{vert:!0,shadow:!1}),ht("\u9898",355.26,.888,878.865,.423,.396,"#862123",{shadow:!1});for(let s of[-1,1])M(355.26+s*.131,.481,878.867,.021,.276,.01,9577251),M(355.26,.481+s*.131,878.867,.272,.021,.01,9577251);ht("\u77F3",355.26,.483,878.866,.219,.23,"#862123",{shadow:!1});for(let s of[-1,1]){for(let e=0;e<7;e++)Xn(350+s*(8.36+e*1.332),.023,878-1.054*e,1.797,.713);for(let e=1;e<=8;e++)Xn(350+s*(e-.5)*.971,.028,879.583,1.12,.35);M(350+s*4.268,.102,880.086,8.556,.208,.19,7892062,1),M(350+s*4.268,.232,880.086,8.607,.066,.2,G,4)}for(let s of[-1,1])for(let e=0;e<18;e++){let t=350+s*(4.67+.564*e),n=854.34-.072*e*e;Xn(t,.018,n,1.63,.696),e%2===0&&Et.push([t,n,.83])}}function z2(){for(let e of[-1,1]){let t=n=>350+n*e;s5(e,905);for(let n=42;n<251&&!(t(n)<124);n+=3.2){An(t(n),.35,906,3.21,.7,.5),M(t(n),1.54,906,3.25,.1,.14,cr),M(t(n),2.15,906,3.22,.11,.16,G,4);for(let i=0;i<10;i++)M(t(n-1.55+i*.32),1.26,906,.048,1.88,.055,Un);An(t(n+1.5),1.35,906,.41,2.7,.52,8618375),M(t(n+1.5),2.73,906,.57,.1,.64,G,4)}ie(t(124),906,193,.65);for(let n of[10.55,14.7]){for(let i=0;i<6;i++){let r=912-i*2;if(Me(t(n),.49,r,.074,.98,11976656),li(t(n),1.02,r,.146,.146,.146,Di),i!==5){M(t(n),.86,r-1,.072,.073,2.03,ae),M(t(n),.16,r-1,.063,.069,2.03,ae);for(let o=1;o<10;o++)M(t(n),.54,r-o*.2,.032,.68,.032,ae)}}ie(t(n),907,.12,10)}M(t(8.3),.5,904,.37,1,.38,15904585),M(t(8.3),1.07,904,.39,.165,.42,cr),M(t(8.3),1.19,904,.24,.066,.31,At,3),Mt.push([t(8.3),1.24,904.2,2.4]);for(let n=0;n<5;n++){let i=t(9.23),r=903-2.62*n;Me(i,.36,r,.14,.72,3487545),Me(i,.53,r,.152,.14,16701295),Me(i,.75,r,.16,.07,G,4),ie(i,r,.15,.15)}for(let n=0;n<8;n++)M(t(8.3-.29*n),1.06,904,.294,.11,.09,n%2?Di:13515060);ie(t(7.3),904,2.38,.42);for(let n=0;n<3;n++){let i=t(4.9+n*2.68);M(i,12.08,905,.24,.285,.19,cr),M(i,12.24,905,.2,.04,.22,At,3)}}M(350,11.334,905,24.82,1.203,1.788,5725281);for(let e=-7;e<=7;e++)M(350+e*1.658,11.346,905,1.637,1.192,1.836,14145751);M(350,12.009,905,24.936,.141,1.926,G,4);for(let e of[-1,1])M(350,10.697,905+e*.858,22.02,.113,.126,5989223),M(350,10.61,905+e*.858,21.96,.055,.114,ae);for(let e=0;e<4;e++){let t=350+(e-1.5)*5.02;for(let n of[-.86,.86])Me(t+n,13.51,905,.064,3.22,cr),De(t+n,11.94,905-.71,t+n,13.04,905,.074,cr),De(t+n,11.94,905+.71,t+n,13.04,905,.074,cr);for(let n of[12.96,14.018,15.122])M(t,n,905,1.8,.055,.061,cr)}Gm(),M(350,1.407,905,2.13,2.814,2.38,4809322),M(350,.592,905,2.174,1.128,2.423,6593959),M(350,1.846,905,2.178,1.362,2.425,3691620,2);for(let e of[-1,1]){let t=905+e*1.241;for(let n of[-1,1])M(350+n*1.056,1.379,t,.142,2.741,.135,13884125),M(350+n*.514,1.849,t,.046,1.31,.055,ae),M(350+e*1.096,1.843,905+n*.332,.075,1.32,.056,ae);M(350,1.157,t,2.303,.087,.193,11451842),M(350,1.223,t,2.338,.055,.215,G,4),M(350,2.536,t,2.071,.055,.114,At,3),Mt.push([350,2.46,t+e*.166,3.37]),M(350,2.778,905+e*1.386,2.334,.343,.051,3236203),ht("\u5415\u6881\u5B66\u9662",350,2.775,905+e*1.42,1.157,.278,"#f4faf4",{yaw:e>0?0:Math.PI})}M(350,.143,905,2.318,.285,2.597,6776684,1),M(350,2.783,905,2.52,.391,2.744,6462883),M(350,3.03,905,2.776,.124,2.926,14672859),M(350,3.128,905,2.813,.111,2.972,G,4),ie(350,905,2.32,2.59,!0);for(let e=0;e<8;e++){let t=908.21+2.777*e;M(350,.076,t,.83,.15,.866,8070176),M(350,.332,t,.729,.421,.783,11018791,11),M(350,.524,t,.856,.153,.922,11347239),M(350,.627,t,.917,.066,.976,G,4),Xn(350,.59,t,.77,.42),ie(350,t,.915,.96),Et.push([350,t,1.117])}r5()}function k2(){An(350,.084,551,15.616,.168,7.714,10394005),An(350,.47,551,11.39,.921,4.919,11973032),An(350,.982,551,11.725,.164,5.015,Di),M(350,1.101,551,11.769,.114,5.102,G,4);for(let i of[-1,1]){for(let r=0;r<6;r++){let o=.169*(r+1)+.131,a=551+i*(4.108-r*.338);An(350,o*.5,a,2.537,o,.356,14011586),M(350,o+.021,a+.097*i,2.572,.054,.14,G,4)}for(let r of[-1,1]){let o=551+2.336*r;for(let a=0;a<=2;a++){let l=350+i*(1.318+2.163*a);if(An(l,1.669,o,.229,1.243,.247,Di),An(l,1.313,o,.302,.383,.32,Di),An(l,2.235,o,.273,.129,.278,Di),M(l,2.325,o,.291,.057,.307,G,4),a===2)continue;let c=l+1.082*i;An(c,1.455,o,2.067,.548,.141,Di),An(c,1.46,o+.074*r,1.788,.399,.044,13683908),An(c,1.949,o,2.109,.147,.176,Di),M(c,2.047,o,2.094,.064,.194,G,4);for(let h of[-.83,.83])An(c+h,1.761,o,.085,.335,.128,Di)}for(let a of[1.464,1.949])An(350+i*5.639,a,551+1.16*r,.175,a<1.6?.554:.138,2.31,Di);M(350+i*5.639,2.041,551+1.16*r,.196,.068,2.28,G,4),An(350+i*3.591,.289,551+2.984*r,4.394,.344,.969,9208186);for(let a=0;a<6;a++)Xn(350+i*(1.865+.697*a),.362,551+2.982*r,.904,.426);for(let a=0;a<4;a++)Me(350+1.371*i,.61+.17*a,551+r*(4.236-.52*a),.055,.85,ae);De(350+1.371*i,1.041,551+4.252*r,350+1.371*i,1.685,551+2.378*r,.058,ae)}An(350+i*5.644,1.657,551,.234,1.232,.264,Di);for(let r=0;r<9;r++){let o=350+i*(5.864+.229*r),a=1.768-r*.174;An(o,a*.5,551,.25,a,4.385,13617854)}De(350+i*5.694,1.879,551,350+i*7.876,.383,551,.173,Di,0,!0,4.495),De(350+i*5.694,1.981,551,350+i*7.876,.484,551,.079,G,4,!0,4.51)}ie(350,551,15.93,8.529,!0),Me(350,1.29,551,.804,.278,ae),Me(350,1.602,551,.458,.612,ae),Me(350.169,13.47,551,.022,24.211,8219990),Me(350,12.84,551,.23,25.69,ae),li(350,25.67,551,.32,.42,.32,16506270);let e=oi(540,360);e.fillStyle="#d71d26",e.fillRect(0,0,540,360);function t(i,r,o,a){e.fillStyle="#ffd440",e.beginPath();for(let l=0;l<10;l++){let c=a+l*ft/10,h=l%2?o*.382:o;e.lineTo(i+Math.cos(c)*h,r+Math.sin(c)*h)}e.fill(),e.closePath()}t(90,90,54,-Math.PI/2);for(let[i,r]of[[180,36],[216,72],[216,126],[180,162]])t(i,r,18,Math.atan2(90-r,90-i));wn(new ne.PlaneGeometry(4.68,3.12,35,16),zt(`
    uniform float clock;
    varying vec3 P;
    varying vec2 UV;
    varying float shade;
    void main(){
      vec3 p=position;
      float s=uv.x;
      float a=s*12.-clock*3.2+uv.y*1.7;
      p.z+=s*(.73*sin(a*.51)+.24*sin(a));
      p.y+=s*(.145*sin(a)-.45);
      shade=.86+.125*cos(a);
      P=(modelMatrix*vec4(p,1.)).xyz;UV=uv;
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,`
    uniform sampler2D flag;
    varying float shade;
    varying vec3 P;
    varying vec2 UV;
    void main(){gl_FragColor=vec4(air(texture2D(flag,UV).rgb*shade,P),1.);}
  `,{flag:ai(e)},{side:ne.DoubleSide})).position.set(352.34,23.9,551);for(let i of[320,380])for(let r of[524,563]){Me(i,6.85,r,.31,13.7,ae),Me(i,.52,r,.69,1.04,10791601),Me(i,13.67,r,2.22,.14,ae),Me(i,13.76,r,2.127,.09,G,4);for(let o=0;o<12;o++){let a=o*ft/12;De(i,13.72,r,i+Math.cos(a)*1.81,13.36,r+Math.sin(a)*1.81,.084,ae),De(i+Math.cos(a)*1.81,13.36,r+Math.sin(a)*1.81,i+Math.cos(a+ft/12)*1.81,13.36,r+Math.sin(a+ft/12)*1.81,.083,ae)}for(let o=0;o<9;o++){let a=o*ft/9,l=i+Math.sin(a)*1.58,c=r+Math.cos(a)*1.58;Me(l,13.32,c,.57,.47,cr),Me(l,13.07,c,.48,.1,At,3)}Et.push([i,r,1.47]),Mt.push([i,13.01,r,6.4]),ie(i,r,.5,.5)}}var i5,Di,cr,An,V2=St(()=>{Re();xn();Da();P2();kt();O2();i5=6906981,Di=15263454,cr=4277332,An=(s,e,t,n,i,r,o=i5)=>M(s,e,t,n,i,r,o,1)});function l5(){let s=new ne.PlaneGeometry(46,4.966,230,22),e=s.attributes.position;for(let a=0;a<e.count;a++){let l=e.getX(a)+350,c=ve-e.getY(a),h=Yi(l)+.011+.029*lt((Math.abs(c-ve)-1.694)*1.56);e.setXYZ(a,l,h,c)}s.computeVertexNormals(),wn(s,zt(Wn,o5));let t=3752778,n=13949401,i=a=>.488-1.318*((a-350)/18.5)**2;for(let a of[-1,1]){let l=ve+a*2.262;for(let f=0;f<18;f++){let d=331.5+f*37/18,p=d+37/18,x=(d+p)/2,g=Yi(x)-.191;De(d,i(d),l,p,i(p),l,.226,t,0,!0,.247),De(d,i(d),l,x,g,l,.121,t,0,!0,.123),De(x,g,l,p,i(p),l,.121,t,0,!0,.123),a>0&&f%2===0&&(De(d,i(d),ve-2.262,d,i(d),ve+2.262,.151,t,0,!0,.179),De(d,i(d),ve-2.262,p,i(p),ve+2.262,.082,t))}for(let f of[-1,1])M(350+f*19.85,-.505,l,3.446,.942,.698,5920597,1),De(350+f*18.5,i(331.5),l,350+f*21.74,-.002,l,.217,t,0,!0);let c=46/32,h=[.217,.421,.632,.843,1.093],u=f=>.193*Math.sin(f*2.86)-.031*f;for(let f=0;f<=32;f++){let d=327+f*c,p=Yi(d);M(d,p+.077,l,.172,.096,.204,6317418,6);for(let m=0;m<3;m++){let v=.057+m*.344,_=v+.358;De(d,p+v,l+a*u(v),d,p+_,l+a*u(_),.075,n,0,!0,.142)}for(let m of h){let v=m>1?.135:.043,_=l+a*u(m);if((f===0||f===32)&&li(d,p+m,_,v,v,v,ae,6),f===32)continue;let y=d+c,T=Yi(y);De(d,p+m,_,y,T+m,_,v,n,0),m>1&&(De(d,p+m+.061,_,y,T+m+.061,_,.087,G,4),De(d,p+m-.05,_-.051*a,y,T+m-.05,_-.051*a,.039,16773079,3))}if(f===32)continue;let x=d+c,g=Yi(x);De(d,p-.183,l,x,g-.183,l,.254,t,0,!0,.291),De(d,p-.05,l+a*.126,x,g-.05,l+a*.126,.132,8611669,7,!0),De(d,p+.092,l-a*.104,x,g+.092,l-a*.104,.048,16772556,3),a>0&&(De(d,p-.196,ve-2.39,d,p-.196,ve+2.39,.144,t,0,!0,.22),De(d,p-.113,ve,x,g-.113,ve,.212,6773842,7,!0,4.957))}}let r=326.04,o=ve+2.967;M(r,.57,o,.42,1.146,.814,4605255,6),M(r,.071,o,.614,.144,.972,5593441,1),M(r-.214,.677,o,.04,.812,.724,3094595),M(r,1.176,o,.526,.122,.874,13683391),M(r,1.255,o,.539,.052,.888,G,4),ht("\u5415\u6881\u5B66\u9662",r-.244,.912,o,.576,.138,"#fcf1de",{yaw:-Math.PI/2}),ht("\u5927\u660E\u6E56",r-.244,.626,o,.457,.176,"#f0ecdb",{yaw:-Math.PI/2}),Et.push([r,o,.74]),ie(r,o,.492,.82)}function Zm(){let s=new ne.PerspectiveCamera,e=new ne.WebGLRenderTarget(896,504),t=new ne.Vector2,n=zt(Wn,a5,{lake:e.texture,screen:t,hasMirror:0}),i=wn(new ne.PlaneGeometry(42.09,207.09),n);i.rotation.x=-Math.PI/2,i.position.set(350,id,692.5);for(let l of[-1,1]){let c=350+21*l;for(let[u,f]of[[(589+ve-3)/2,ve-592],[(796+ve+3)/2,793-ve]]){M(c,-.485,u,.504,1.431,f,9932677,1),M(c,.114,u,.614,.176,f,5987425,1),M(c,.243,u,.633,.097,f,G,4),M(c,-.794,u,.621,.224,f,5132368,1);for(let d=0;d<f;d+=2.65){let p=u-f*.5+d;M(c,-.345,p,.577,1.056,.321,9275267,1)}}M(c,-.56,ve,.46,.978,6.24,5328461,1);let h=692.5+103.5*l;M(350,-.427,h,42,1.391,.534,9735303,1),M(350,.221,h,42.14,.158,.638,G,4);for(let u=600;u<795;u+=20)M(c-.346*l,-.108,u,.174,.228,.576,5065028,6),M(c-.378*l,-.237,u,.14,.055,.551,16767639,3),Mt.push([c-.466*l,-.265,u,2.49])}l5();let r=new ne.Box3(new ne.Vector3(328.9,id-.01,588.9),new ne.Vector3(371.1,id+.01,796.1)),o=new ne.Frustum,a=new ne.Matrix4;return l=>{let{x:c,y:h,z:u}=ut.position,f=Math.hypot(Math.max(0,Math.abs(c-350)-21),Math.max(0,Math.abs(u-692.5)-103.5),h),d=lt((78-f)/24);n.uniforms.hasMirror.value=d,l.getDrawingBufferSize(t),!(d<.001)&&(ut.updateMatrixWorld(),a.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),o.setFromProjectionMatrix(a).intersectsBox(r)&&(e.setSize(Math.round(Math.min(t.x*.675,1152)),Math.round(Math.min(t.y*.675,918))),s.copy(ut),s.position.y=id*2-h,s.rotation.set(-ut.rotation.x,ut.rotation.y,0,"YXZ"),i.visible=!1,l.setRenderTarget(e),l.render(cn,s),l.setRenderTarget(null),i.visible=!0))}}var id,o5,a5,H2=St(()=>{Re();xn();kt();id=-.947,o5=`
varying vec3 P;
uniform sampler2D timber,trampled,trackNorm,trackDepth,fineNorm;
void main(){
  vec2 k=P.xz-vec2(327.,${ve.toFixed(2)});
  vec2 uv=k/vec2(2.08,2.9);
  vec3 wood=texture2D(timber,uv).rgb;
  float straight=k.x/.23;
  float joint=abs(fract(straight+.5)-.5);
  float gap=1.-smoothstep(.007,.047+fwidth(straight)*.31,joint);
  float block=H(vec2(floor(straight),9.723));
  float edge=smoothstep(1.36,2.21,abs(k.y));
  float fine=N(k*122.);
  float drift=N(k*1.26)*.39+N(k*3.7)*.21+N(k*14.41)*.08+N(k*.36)*.32;
  vec2 tracks=vec2(-k.y,k.x)/2.19;
  tracks+=vec2(N(k*.458),N(k*.632))*.085;
  float crush=texture2D(trackDepth,tracks).r;
  float snowAmount=clamp(.669+edge*.38+(drift-.52)*1.042+(block-.5)*.082+(crush-.59)*.357,.09,1.);
  vec3 n=texture2D(trackNorm,tracks).rgb-.5;
  vec3 old=texture2D(trampled,tracks).rgb;
  vec3 c=vec3(.921,.943,.981)+((old.r-.72)*.638+(crush-.51)*.24+(n.y*.632-n.x*.315))*(1.-.91*edge)+.078*(fine-.5);
  vec3 board=wood*vec3(1.19,1.024,.86)+vec3(.036)*block;
  c=mix(board,c,snowAmount);
  c+=vec3(.025)*smoothstep(.97,1.,fine);
  c*=1.-gap*(.331-.225*snowAmount-.088*edge)*(1.-smoothstep(.352,1.15,fwidth(straight)));
  float radial=length(vec2(mod(k.x+1.,2.)-1.,abs(k.y)-2.28));
  c*=.66+.34*smoothstep(.03,.487,radial);
  c*=light*(.955+.063*edge);
  c+=vec3(.97,.79,.594)*(.131+.214*edge)*bulb();
  gl_FragColor=vec4(air(c,P),1.);
}`,a5=`
varying vec3 P;
uniform sampler2D lake;
uniform vec2 screen;
uniform float hasMirror;
void main(){
  vec3 view=normalize(P-cameraPosition);
  vec2 p=P.xz;
  float wind=.45*N(p*vec2(.815,3.151)+clock*.178)+.33*N(p*vec2(.163,1.26)-clock*.263)+.22*N(p*vec2(2.46,11.));
  float crossWind=.7*N(p*vec2(3.32,1.68)+clock*.156)+.3*N(p*6.5-clock*.31);
  vec3 n=normalize(vec3((wind-.5)*.121,1.,(crossWind-.5)*.096));
  vec3 R=reflect(view,n);
  float distanceToEdge=min(21.-abs(p.x-350.),103.5-abs(p.y-692.5));
  vec3 liquidColor=vec3(.141,.235,.261)*light;
  vec2 uv=gl_FragCoord.xy/screen;
  uv.y=1.-uv.y;
  uv+=vec2(crossWind-.5,wind-.5)*vec2(.0062,.0248)*(.86+.38*abs(view.y));
  vec3 reflected=texture2D(lake,clamp(uv,.002,.998)).rgb;
  vec3 surface=mix(skyTone(R),reflected,hasMirror);
  float fresnel=pow(clamp(1.+view.y,0.,1.),3.);
  vec3 c=mix(liquidColor,surface*vec3(.766,.827,.902),.31+.69*fresnel);
  c+=vec3(.086,.085,.092)*(wind-.46);
  float under=smoothstep(.53,5.2,abs(p.y-${ve.toFixed(2)}));
  c*=.53+.47*under;
  float ripple=smoothstep(.19,.816,wind);
  for(int i=0;i<2;i++){
    float side=(i==0?-1.:1.);
    vec2 toEdge=vec2(350.+side*20.66,600.+20.*floor((p.y-590.)/20.))-p;
    float spot=exp(-length(toEdge*vec2(.42,.93)));
    c+=vec3(.916,.435,.16)*(spot*(.74+.93*ripple)*bulb());
  }
  float reflectedRail=exp(-abs(abs(p.y-${ve.toFixed(2)})-2.31)*.243);
  c+=vec3(.092,.078,.05)*bulb()*ripple*reflectedRail;
  float ice=smoothstep(.0,.227,.21-distanceToEdge+.372*N(p*2.12)+.178*N(p*13.9));
  c=mix(c,vec3(.851,.901,.963)*light,ice);
  c+=vec3(.201*step(.989,N(p*5.419)));
  gl_FragColor=vec4(air(c,P),1.);
}`});var G2,W2=St(()=>{Re();G2=`
uniform sampler2D mask,trampled,trackDepth,trackNorm,fineNorm,newSnow,tyre,asphalt,pathStone,slate;
varying vec3 P;
float line(float x,float w){float d=max(fwidth(x)*.64,.0005);return 1.-smoothstep(w-d,w+d,abs(x));}
float stripe(float x,float repeatAt,float w){
  float d=max(fwidth(x)*.64,.0005);
  return (1.-smoothstep(w-d,w+d,abs(mod(x+repeatAt*.5,repeatAt)-repeatAt*.5)))*(1.-smoothstep(.16,.92,d/repeatAt));
}
void main(){
  vec2 p=P.xz;
  if(abs(p.x-350.)<21.&&abs(p.y-692.5)<103.5)discard;
  vec3 v=cameraPosition-P;
  float dist=length(v);
  v/=dist;
  vec2 offset=p-vec2(350.,905.);
  float dx=abs(offset.x),dz=offset.y;
  float coarse=N(p*.29)*.48+N(p*.87)*.36+N(p*1.61)*.16;
  float mid=N(p*5.3);
  float dust=N(p*31.);
  float grain=N(p*141.);
  vec2 uv=(p+vec2(128.,32.))*.0009765625;
  vec3 M=texture2D(mask,vec2(uv.x,1.-uv.y)+(coarse-.5)*.00063).rgb;
  float walk=1.-smoothstep(.60,.808,M.r);
  float lane=1.-smoothstep(.41,.647,M.r);
  float verge=1.-smoothstep(.015,.122,abs(M.r-.774));
  float plaza=1.-smoothstep(.98,1.02,max(abs(p.x-350.)/78.,abs(p.y-534.)/47.));
  float entrance=step(-24.,dz)*step(dx,37.);
  float road=max(entrance,(1.-smoothstep(.415,.445,M.r))*(1.-plaza));
  float drag=0.;
  vec3 roadbed=texture2D(asphalt,p/3.13).rgb*.77;
  vec3 tiles=texture2D(slate,vec2(.239,-.38)*p).rgb;
  vec3 footway=texture2D(pathStone,vec2(.492,-.5)*p).rgb;
  vec3 path=mix(mix(footway,tiles,plaza),roadbed,road);
  path*=vec3(.96,1.01,1.03);
  float cover=.979-.25*walk-.119*lane-.178*(1.-smoothstep(.235,.412,M.r));
  float wind=N(p*.117)*.355+N(p*.492)*.201+N(p*.055)*.444;
  cover=clamp(cover+(coarse-.46)*.83+.224*(mid-.48)+.158*(dust-.5)+.265*(wind-.48),.025,1.);
  // \u9053\u8DEF\u4E24\u65C1\u7A0D\u9AD8\u7684\u96EA\u810A\u548C\u8FB9\u6C9F\uFF0C\u5728\u9AD8\u5904\u4ECD\u80FD\u5206\u6E05\u73AF\u8DEF\u548C\u6B65\u9053
  cover-=.084*lane*smoothstep(66.,147.,dist);
  cover-=.145*(1.-smoothstep(.017,.066,abs(M.r-.681)));
  // \u6559\u5B66\u697C\u4E1C\u4FA7\u7EA2\u8272\u6B65\u9053\u3001\u5F27\u5F84\u4EA4\u70B9\u7684\u62FC\u82B1\u4E0E\u516C\u5BD3\u8DEF\u53E3\u6591\u9A6C\u7EBF\u90FD\u7559\u6709\u6B8B\u96EA
  if(p.x>440.&&p.x<690.&&p.y>345.&&p.y<573.){
    float belt=max(line(p.x-648.5,1.786)*step(361.,p.y)*step(p.y,562.),line(p.y-561.,1.779)*step(452.,p.x)*step(p.x,649.));
    path=mix(path,vec3(.594,.242,.204)*(.888+.22*mid),belt);
    float band=(line(p.x-658.,.066)+line(abs(p.x-658.)-5.82,.09))*step(p.y,562.);
    float cross=line(p.y-458.,2.16)*stripe(p.x,1.06,.273)*step(abs(p.x-658.),6.25);
    path=mix(path,vec3(.948,.953,.927),max(cross,min(1.,band)));
    cover-=.289*belt+.326*cross+.09*band;
    float r=length(p-vec2(509.,506.));
    if(r<11.66){
      float trim=max(line(r-10.87,.297),max(line(r-7.46,.16),line(r-6.89,.213)));
      path=mix(tiles*1.18,vec3(.491,.315,.223),trim);
      cover-=.126+.156*trim;
    }
  }
  if(p.y<295.&&p.x>193.&&p.x<532.){
    float street=min(abs(p.x-205.),min(abs(p.x-350.),min(abs(p.x-443.),abs(p.x-522.))));
    float across=min(abs(p.y-151.),min(abs(p.y-203.),abs(p.y-247.)));
    float stripes=max(line(abs(street)-7.42,1.93)*step(across,3.92)*stripe(p.y,1.,.267),line(across-7.52,1.95)*step(street,4.31)*stripe(p.x,1.,.267))*walk;
    path=mix(path,vec3(.946,.952,.921),stripes);
    cover-=stripes*.347;
  }
  if(entrance>.5){
    // \u5165\u6821\u9053\u8DEF\u7684\u4E2D\u5FC3\u5BFC\u6D41\u5E26\u3001\u53CC\u8F66\u9053\u53CA\u4E24\u4FA7\u9EC4\u8272\u7F51\u72B6\u7EBF
    float white=0.,yellow=0.;
    if(dz>0.&&dz<36.){
      float arrows=stripe(dz-dx*.52-1.5,2.777,.119)*step(dx,1.51);
      white=max(arrows,line(dx-1.5,.091));
      white=max(white,line(dx-9.94,.086)+line(dx-5.67,.076));
      float start=13.96+dz*.159,end=15.1+dz*.53;
      if(dx>start&&dx<end&&dz<29.){
        yellow=max(stripe(dx+dz*.94,3.32,.115),stripe(dx-dz*.94,3.32,.115));
        yellow=max(yellow,line(dx-start,.156)+line(dx-end,.156)+line(dz-29.,.142));
      }
    }
    if(dz<0.){
      float t=-dz;
      float island=1.47+max(0.,t-5.)*.346;
      if(t<14.7&&dx<=island+.102){
        white=max(line(dx-island,.097),stripe(t+dx*.673,1.36,.147));
      }
      if(t>=14.7&&t<22.1&&dx<19.63){
        white=max(stripe(t-dx*.57,1.84,.162),max(line(t-14.75,.129),line(t-22.,.146)));
      }
      if(t<14.7){
        float x=5.67+max(0.,t-3.)*max(0.,t-3.)*.039;
        white=max(white,line(dx-x,.078)*step(2.13,mod(t,4.8)));
        white=max(white,line(dx-x-4.46,.085)*step(2.13,mod(t,4.8)));
      }
    }
    float sx=dx-3.58+sin(dz*.069)*.27;
    float rut=mod(sx+2.015,4.03)-2.015;
    vec2 tuv=vec2(rut*.386+.50,-dz*.385);
    float tread=1.-smoothstep(.17,.76,texture2D(tyre,tuv).r);
    drag=step(1.72,dx)*step(dx,9.82)*(1.-smoothstep(1.15,1.3,abs(rut)))*(.68*tread+.32*line(abs(rut)-.85,.18));
    path=mix(path,vec3(.93,.92,.86),min(1.,white)*.88);
    path=mix(path,vec3(.95,.69,.19),min(1.,yellow));
    cover-=drag*(.224+.25*coarse)+min(1.,white+yellow)*.286;
    cover-=.128*step(dx,13.52)*step(-22.,dz)*step(dz,28.);
    cover-=.172*step(-22.,dz)*step(dz,-14.7)*step(dx,19.63);
  }
  vec2 track=p-vec2(138.,155.);
  float stadium=length(vec2(track.x,max(abs(track.y)-42.195,0.)));
  if(stadium<48.){
    if(stadium>36.5){
      path=vec3(.61,.266,.226);
      float a=stripe(stadium-36.5,1.22,.037)*step(stadium,46.5);
      a=max(a,line(track.y-42.195,.065)*step(0.,track.x));
      path=mix(path,vec3(.97),a);
    }else{
      vec2 q=abs(track);
      float side=max(q.x-33.,q.y-52.);
      path=mix(vec3(.19,.42,.34),vec3(.25,.51,.375),step(.5,fract(q.y/14.)));
      float marks=line(side,.094)+line(length(q)-9.15,.085)+line(q.y,.09)*step(side,0.);
      marks+=line(max(q.x-20.16,35.5-q.y),.088)*step(side,0.);
      marks+=line(max(q.x-9.16,46.5-q.y),.088)*step(side,0.);
      path=mix(path,vec3(.96),min(1.,marks));
    }
    path+=.107*(dust-.52)+.091*(mid-.49);
    cover=clamp(.19+.86*(coarse-.47)+.24*(mid-.5),.034,.79);
  }
  vec2 quv=vec2(p.x,-p.y);
  vec2 snowUV=mat2(.977,.216,-.216,.977)*quv/2.22;
  vec2 toughUV=(quv+vec2(.21*N(p*.321),.14*N(p*.36)))/2.27;
  float imprint=clamp(.145+(.87*walk+.037)*smoothstep(.315,.806,N(p*.47)+.43*(coarse-.486))+.31*drag,.04,1.);
  float height=texture2D(trackDepth,toughUV).r-.52;
  vec2 shift=height*.0044*vec2(v.x,-v.z)/(v.y+.16)*(1.-smoothstep(4.5,10.,dist));
  toughUV+=shift;
  vec2 normalA=texture2D(fineNorm,snowUV).rg*2.-1.;
  vec2 normalB=texture2D(trackNorm,toughUV).rg*2.-1.;
  vec2 t=mix(normalA*1.64,normalB*1.18,imprint);
  vec3 n=normalize(vec3(t.x,1.,-t.y));
  float shade=dot(n,sunlight)-sunlight.y;
  float a=texture2D(newSnow,snowUV).r;
  float b=texture2D(trampled,toughUV).r;
  float patina=mix((a-.719)*.56,(b-.74)*.97+height*.255,imprint);
  float snowLight=.978+patina+.46*shade+.038*(coarse-.47)+.032*(mid-.46)-imprint*.039;
  vec3 powder=vec3(.932,.966,1.02)*snowLight;
  powder+=.081*(grain-.50)+.032*(dust-.5);
  vec3 col=mix(path,powder,clamp(cover+patina*.39,.04,1.));
  vec2 stepUV=vec2(.000644,-.000644);
  vec2 incline=vec2(texture2D(mask,vec2(uv.x,1.-uv.y)+vec2(stepUV.x,0.)).r,
                     texture2D(mask,vec2(uv.x,1.-uv.y)+vec2(0.,stepUV.y)).r)-M.r;
  col*=1.+clamp(verge*(.097+.103*(wind-.45))-.292*dot(incline,vec2(.39,.77)),-.19,.162);
  float edge=clamp(1.-M.g,0.,1.);
  col*=light*(1.-edge*vec3(.718,.625,.465));
  // \u5316\u96EA\u540E\u94FA\u88C5\u4E0A\u7684\u4F4E\u89D2\u5EA6\u53CD\u5149\uFF0C\u706F\u4E0B\u7EC6\u5C0F\u7684\u51B0\u6676
  vec3 refl=reflect(-v,n);
  float graz=pow(1.-max(0.,dot(v,n)),4.);
  vec3 back=skyTone(refl);
  col+=back*(.032+graz*.19)*(1.-cover*.88)*walk;
  float spec=pow(max(0.,dot(refl,sunlight)),64.);
  col+=vec3(1.,.87,.7)*spec*(1.-late())*(.18+grain*.18);
  col+=vec3(.935,.965,1.)*smoothstep(.939,1.,grain)*(.54-.31*night)*.61;
  col+=vec3(.43,.224,.073)*M.b*(.08+bulb()*1.03)*clamp(.6+snowLight*.4+shade*.37,.1,1.5);
  gl_FragColor=vec4(air(col,P),1.);
}`});function X2(){let s=oi(3072);s.scale(3,3),s.translate(128,32),s.fillStyle="#ffff00",s.fillRect(-128,-32,1024,1024),s.lineCap="round",s.lineJoin="round";function e(o,a){s.fillStyle="rgb("+a+",255,0)",s.fillRect(...o)}function t(o,a,l){s.beginPath(),o.forEach(([c,h])=>s.lineTo(c,h)),s.strokeStyle="rgb("+l+",255,0)",s.lineWidth=a,s.stroke()}for(let[o,a]of qi)t(a,o+2.1,202);e([272,486,159,84],137),e([302,882,96,80],122),e([666,481,95,87],115),e([495,446,138,18],145);for(let[o,a,l]of[[509,506,11.6],[597,499,6.1]])s.fillStyle="rgb(133,255,0)",s.beginPath(),s.arc(o,a,l,0,ft),s.fill();e([204,385,72,63],132),e([39,57,158,196],144),e([224,308,104,32],134),e([260,277,30,33],141),e([209,54,102,85],146),e([329,136,57,12],154),e([183,501,52,17],141),e([403,515,25,39],139);for(let[o,a]of qi)t(a,o+.47,o>=8?170:181);for(let[o,a]of qi)t(a,o-.16,o>=8?102:146);for(let[o,a]of qi)if(o>=8)for(let l of[-1,1])for(let c of[-1,1]){let h=a.map(([u,f],d)=>{let p=a[Math.max(d-1,0)],x=a[Math.min(d+1,a.length-1)],g=x[0]-p[0],m=x[1]-p[1],v=(o*.205*l+c*.81)/Math.hypot(g,m);return[u+v*m,f-v*g]});t(h,.45,64)}e([313,927,74,35],205),e([337,907,26,60],163);for(let o of[-1,1])for(let a of[-1,1])t([[350+o*5+a*.91,906],[350+o*5+a*.91,961]],.39,97);t([[317,ve],[388,ve]],4.6,121),t([[350,584],[350,508]],9,120);for(let o=0;o<850;o++){let a=ri()*773,l=ri()*967;s.fillStyle="rgba(255,255,0,.09)",s.beginPath(),s.ellipse(a,l,1+ri()*10,.2+ri()*1.2,ri(),0,ft),s.fill()}function n(o,a,l,c,h,u=0){s.save(),s.translate(o,a),s.rotate(u),s.scale(l,c);let f=s.createRadialGradient(0,0,.01,0,0,1);f.addColorStop(0,h),f.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=f,s.fillRect(-1,-1,2,2),s.restore()}s.globalCompositeOperation="multiply";for(let[o,a,l,c]of to)for(let h=16;h>0;h--){let u=h*.641;s.fillStyle="rgba(255,0,255,"+(.016+.144/h)+")",s.fillRect(o-l/2-u,a-c/2-u,l+u*2,c+u*2)}for(let[o,a,l]of Et)n(o,a,l*1.28,l*1.28,"rgba(255,0,255,.81)"),l>1.6&&n(o+l*.75,a+l*.44,l*2.96,l*1.03,"rgba(255,0,255,.275)",.52);s.globalCompositeOperation="lighter";for(let[o,a,l,c]of Mt){let h=Math.min(c*1.29,8.2),u=s.createRadialGradient(o,l,0,o,l,h);u.addColorStop(0,"#0000ef"),u.addColorStop(.44,"#00006e"),u.addColorStop(1,"#000000"),s.fillStyle=u,s.fillRect(o-h,l-h,h*2,h*2)}let i=zt(Wn,G2,{mask:ai(s)}),r=wn(new ne.PlaneGeometry(3200,3200),i);r.rotation.x=-Math.PI/2,r.position.set(350,-.01,460)}function q2(){let s=oi(128,256),e=ln(19621);s.fillStyle="#000",s.fillRect(0,0,128,256);let t=new Path2D;t.moveTo(29,133),t.bezierCurveTo(6,49,27,12,73,14),t.bezierCurveTo(119,19,116,101,90,135),t.quadraticCurveTo(63,151,29,133),t.closePath(),t.moveTo(30,166),t.bezierCurveTo(57,160,72,162,95,166),t.bezierCurveTo(109,231,94,240,63,241),t.bezierCurveTo(24,239,19,227,30,166),t.closePath(),s.shadowColor="#009200",s.shadowBlur=11,s.shadowOffsetX=-5,s.shadowOffsetY=3,s.fillStyle="#9a0000",s.fill(t),s.shadowColor="#e70000",s.shadowBlur=8,s.shadowOffsetX=4,s.shadowOffsetY=-5,s.fillStyle="#e90000",s.fill(t),s.shadowBlur=0,s.shadowColor="transparent",s.save(),s.clip(t),s.lineCap="round",s.lineWidth=6,s.strokeStyle="#550000";for(let u=22;u<249;u+=17)s.beginPath(),s.moveTo(22,u),s.lineTo(64,u+11),s.lineTo(106,u-2),s.stroke();s.restore();for(let u=0;u<2460;u++){let f=e()*128,d=e()*256;s.fillStyle="rgba(0,0,0,"+e()*.71+")",s.fillRect(f,d,e()*5,e()*5)}let n=zt(`
    varying vec2 UV;
    varying vec3 P;
    void main(){
      P=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
      UV=vec2((gl_InstanceID&1)==0?1.-uv.x:uv.x,uv.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,`
    varying vec2 UV;
    varying vec3 P;
    uniform sampler2D printMask;
    void main(){
      vec2 stamp=texture2D(printMask,UV).rg;
      float grain=N(P.xz*179.);
      float wear=.81+.357*(grain-.5)+.483*(N(P.xz*1.35)-.43);
      wear*=1.-smoothstep(9.,32.,distance(P,cameraPosition));
      vec3 shade=vec3(1.)+(vec3(.32)*stamp.g-vec3(.369,.317,.224)*stamp.r)*wear;
      gl_FragColor=vec4(shade,1.);
    }`,{printMask:ai(s)},{transparent:!0,blending:ne.CustomBlending,blendSrc:ne.DstColorFactor,blendDst:ne.ZeroFactor,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),i=2080,r=i+190,o=new ne.InstancedMesh(new ne.PlaneGeometry(.18,.353),n,r),a=new ne.Object3D,l=0;function c(u,f,d,p){let x=(l&1)===1?.101:-.101,g=u+Math.cos(p)*x,m=f+Math.sin(p)*x,v=g>327&&g<373&&Math.abs(m-ve)<2.13;if(d>0&&!v)return;let _=v?Math.atan((Yi(g+.05)-Yi(g-.05))/.1):0;a.position.set(g,v?Yi(g)+.017:-.003,m),a.rotation.set(-Math.PI/2,-p-x*.824+(e()-.5)*.116,_,"ZYX"),a.updateMatrix(),o.setMatrixAt(l++,a.matrix),l===r&&(l=i),o.instanceMatrix.needsUpdate=!0}for(let[u,f,d,p]of[[352.36,947,352.54,902],[319.43,ve-.89,386,ve-.78],[385,ve+1.11,319.5,ve+.85],[382.87,617,383.93,791],[343,947,341,900],[345,894,320,871],[313,820,314,610],[306,568,360,516],[288,541,408,554],[326,585,332,528],[358,579,341,519],[295,525,295,563],[377,633,379,764],[485,680,521,671],[209,331,320,322],[397,575,432,569],[376,805,350,812]]){let x=Math.hypot(u-d,f-p)/.8;for(let g=0;g<x&&l<i;g++){let m=(g+.084*e())/x,v=u+(d-u)*m+Math.sin(m*5)*.358,_=f+(p-f)*m+Math.cos(m*4)*.265;Mi(v,_)&&e()>.075&&c(v,_,Ii(v,_),Math.atan2(d-u,f-p))}}let h=new ne.Matrix4().makeTranslation(0,-20,0);for(let u=l;u<r;u++)o.setMatrixAt(u,h);return l=i,o.frustumCulled=!1,o.renderOrder=1,cn.add(o),c}var Y2=St(()=>{Re();H2();xn();W2();kt()});function dh(s,e,t,n,i,r=1.48){let o=Math.max(1,Math.round(n/r));M(s,t,e,n,i,.098,sd,10);for(let a=0;a<=o;a++){let l=s-n*.5+a*n/o;M(l,t,e+.08,.078,i+.12,.094,fh,6)}for(let a of[-.5,.221,.5])M(s,t+a*i,e+.081,n+.143,.075,.117,fh,6)}function J2(s,e,t=0){dh(s,e,1.654+t,7.79,3.295,1.3);for(let n of[-1,1])for(let i of[.13,2.46,2.72]){let r=s+i*n;Me(r,t+1.17,e+.172,.038,.825,ae);for(let o of[.81,1.53])De(r,t+o,e+.081,r,t+o,e+.18,.036,ae)}}function Jm(s,e,t,n){M(s,e,t,n,.104,.146,At,3),Mt.push([s,e-.087,t,4.27]),Et.push([s,t-.9,1.633])}function $2(){M(244,8.18,391.19,26.777,16.36,1.338,8550772,1),Ls(244,16.43,391.19,27.1,1.48);for(let t=-4;t<=4;t++){let n=244+t*2.85;for(let i of[6.311,10.098])dh(n,391.907,i,1.824,1.907,1),Ls(n,i-.942,392.035,1.945,.343)}for(let t of[-1,1])for(let n of[5.72,11.46]){let i=244+t*n,r=n>10?.571:.997,o=n>10?392.901:395.486;Me(i,8.802,o,r,17.604,Na,6),Me(i,.212,o,r+.071,.42,fh,1);for(let a=1;a<14;a++)Me(i,a*1.253,o,r+.016,.019,8159621);Ls(i,17.66,o,r+.065,r+.065),ie(i,o,r,r),Et.push([i,o,r*2.18])}let e=t=>[244+18.745*Math.sin(t*.078),377.723+18.745*Math.cos(t*.078)];for(let t=-11;t<11;t++){let[n,i]=e(t),[r,o]=e(t+1),a=Math.hypot(n-r,i-o)+.021,l=(t+.5)*.078;for(let[c,h]of[[12.729,.867],[16.913,1.107]])M((n+r)/2,c,(i+o)/2,a,h,.756,Na,1,l),M((n+r)/2,c+h/2+.044,(i+o)/2,a,.102,.827,G,4,l)}M(244,14.892,395.542,10.57,4.691,1.953,14868956,1),Ls(244,17.298,395.507,10.74,2.09);for(let t=0;t<3;t++)M(244-3.238,14.289+t*.498,396.568,1.51,.29,.088,3500133);ht("\u827A\u672F\u7CFB",244+1.113,14.988,396.581,6.39,2.142,"#324354"),dh(244,394.97,11.87,10.63,1.57),M(244,4.876,392.094,9.801,1.247,.617,2696753),ht("\u827A\u672F\u7CFB\u6B22\u8FCE\u60A8",244,4.932,392.429,6.685,.946,"#f03738",{font:Z2,shadow:!1}),M(244,3.979,392.614,12.258,.35,2.693,uh,1),Ls(244,4.192,392.611,12.381,2.796);for(let t of[-1,1])Jm(244+2.04*t,3.762,393.66,2.92);for(let t=0;t<3;t++)M(244,.079+t*.158,392.596,10.621,.158,3.407-t*.672,Na,1);J2(244,392.073,.47),ie(244,391.438,26.777,1.213,!0)}function K2(){ie(590,276,102,48,!0),M(590,4.286,276,102,8.572,48,uh,1),Ls(590,8.644,276,102.3,48.37);for(let t of[-1,1]){for(let n=0;n<2;n++){M(590,2.034+n*4.127,276-24.1,99.648,2.291,.275,sd,2),M(590+t*51.08,2.034+n*4.127,276,.225,2.45,47.2,sd,2);for(let i=-5;i<=5;i++)M(590+t*51.203,2.034+n*4.127,276+i*4.251,.326,4.14,.56,Na,1)}for(let n=1;n<=6;n++){let i=590+(3.927+n*6.914)*t;if(M(i,2.311,300.222,6.61,4.608,.538,fh,6),dh(i,300.531,1.638,6.296,3.156),M(i,5.833,300.2,6.5,2.65,.42,sd,2),M(i,7.774,300.283,6.86,1.064,.568,Na,1),M(i+t*3.39,4.144,300.382,.412,8.425,.742,uh,1),Ls(i,4.74,300.748,6.855,.645),n<=3){for(let r=0;r<3;r++)M(i+r*1.824-1.824,.192,301.243,1.983,.381,.78,uh,1);Jm(i,3.497,301.041,2.9)}}}for(let t=0;t<=30;t++){let n=540+t*3.32;if(Me(n,9.237,299.898,.073,1.31,fh,6),t<30)for(let i of[8.962,9.368,9.801])M(n+1.664,i,299.898,3.38,.061,.059,ae)}M(590,5.886,300.475,15.473,3.176,.812,4408139,9),Ls(590,7.525,300.478,15.641,.937);for(let t=-4;t<=4;t++)M(590+t*1.705,5.858,300.929,.028,3.056,.087,2237744);M(590,7.424,300.884,15.5,.123,.485,Un),ht("\u51E4\u51F0\u9910\u5385",590+.724,5.924,301.003,7.884,1.894,"#eeeef2"),li(590-4.623,5.912,301.063,1.677,1.67,.17,3241594),li(590-4.623,5.923,301.088,1.425,1.43,.193,Na),ht("\u5415\u9662",590-4.633,5.968,301.209,.961,.524,"#24636c"),M(590,2.096,300.465,15.891,4.153,.815,4539467,1),dh(590,300.941,2.102,15.441,4.164,1.28),J2(590,301.04);for(let t=-4;t<=4;t++)M(590+t*.203,1.338,301.211,.215,2.659,.18,t%2?13675892:12885349,7,t%2?.243:-.26);for(let[t,n,i]of[[-9.37,"\u897F\u5B89\u8089\u5939\u998D",14340535],[6.61,"\u73B0\u70E4\u9762\u5305",10631982],[11.82,"\u575A\u679C\u884C",13732663]])M(590+t,3.521,301.24,5.21,1.174,.127,i,1),ht(n,590+t,3.482,301.316,4.291,.855,t<0?"#312d26":"#ffefdc",{font:Z2,shadow:!1});for(let t of[-1,1])Jm(590+t*2.573,4.211,301.13,3.104);ie(590,300.519,101.844,1.321),M(590,.148,302.3,98.58,.289,2.583,uh,1),Ls(590,.316,302.3,98.707,2.559),ie(590,302.169,98.77,2.831)}var Na,uh,sd,fh,Z2,Ls,j2=St(()=>{Re();xn();kt();Na=14078667,uh=9077889,sd=3690852,fh=3159876,Z2="Microsoft YaHei, sans-serif",Ls=(s,e,t,n,i)=>M(s,e,t,n,.103,i,G,4)});function Q2(){M(357,6.71,83,55.05,13.43,65.74,rd,1),ie(357,83,55.05,65.74,!0);let s=e=>16.924-.00443*(e-357)**2;for(let e=-14;e<14;e++){let t=357+2*e,n=t+2;De(t,s(t),83,n,s(n),83,.413,Nn,0,!0,66.15),De(t,s(t)+.29,83,n,s(n)+.29,83,.167,G,4,!0,66.337),M(t+1,(s(t)+s(n))*.25,50.117,2.018,(s(t)+s(n))*.5,.349,rd,1)}for(let e of[-1,1])for(let t=-6;t<=6;t++)M(357+e*27.63,7.711,83+t*4.684,.198,8.936,3.684,od,10),M(357+e*27.873,7.733,83+t*4.684+2.195,.652,10.991,.544,Nn);M(357,9.82,124.93,55.79,19.637,19.462,14075307,1),M(357,19.771,124.93,56.194,.24,19.902,G,4),ie(357,124.93,55.791,19.46,!0),M(357,10.23,134.758,44,16.637,.418,od,10);for(let e=-9;e<=9;e++)M(357+e*2.506,12.411,135.174,.606,13.858,.967,14930869,1),M(357+e*2.506,19.411,135.174,.678,.147,1.079,G,4);for(let e of[-1,1])M(357+20.157*e,2.821,134.92,7.846,5.649,1.46,rd,1),M(357+10.63*e,2.897,136.671,.761,5.8,.823,rd,1),ie(357+10.63*e,136.671,.76,.82),M(357+e*4.305,5.719,136.707,7.721,.053,.201,At,3),Mt.push([357+e*4.305,5.633,136.72,4.176]);M(357,5.99,136.437,24.52,.502,4.364,6906979),M(357,6.312,136.437,24.661,.165,4.488,G,4);for(let e=-5;e<=5;e++)M(357+e*1.72,2.849,135.12,.146,5.718,.11,ae);ht("\u6587\u4F53\u9986",357,7.719,135.902,6.693,1.975,"#a3362a"),ie(357,134.917,48.158,.926),M(89,8.286,315,42.56,16.571,112.74,13744301,1),ie(89,315,42.56,112.74,!0);for(let e of[-1,1]){let t=89+21.41*e;for(let n=-10;n<=10;n++)M(t,9.538,315+5.091*n,.26,9.447,4.553,od,10),M(t+.199*e,8.28,315+5.091*n+2.424,.728,16.576,.566,Nn);De(89,20.534,315,89+e*22.836,16.774,315,.617,11817279,0,!0,114.635),De(89,20.851,315,89+e*22.836,17.096,315,.084,G,4,!0,114.736),M(89+22.128*e,16.406,315,.302,1.357,114.57,11944492,8);for(let n=0;n<10;n++)M(89,16.722+n*.382,315+56.399*e,44-n*4.486,.389,.23,10769213)}for(let e=-4;e<=4;e++)M(89,20.957,315+e*8.704,13.88,.386,2.556,6383986,6),M(89,21.189,315+e*8.704,14.033,.096,2.723,G,4);M(110.482,3.541,315,.488,7.082,21.117,od,10),M(112.208,4.72,315,5.687,.568,19.496,11886151),M(112.211,5.08,315,5.798,.169,19.545,G,4),ht("\u7EFC\u5408\u8BAD\u7EC3\u9986",110.988,6.854,315,12.615,2.01,"#fffcdf",{yaw:Math.PI/2});for(let e of[-1,1])M(113.739,2.376,315+e*8.391,.627,4.743,.716,Nn),ie(113.739,315+e*8.391,.63,.72)}function ex(){M(614.5,.008,842.5,9.224,.05,16.885,4286546,5);for(let t of[-1,1]){for(let n of[2.59,3.05])M(614.5+t*n,.043,842.5,.047,.022,13.451,Nn);for(let n of[1.98,5.94,6.7])M(614.5,.049,842.5+t*n,6.106,.022,.047,Nn);M(614.5,.045,842.5+t*4.345,.044,.024,4.734,Nn),Me(614.5+t*3.05,.807,842.5,.057,1.55,3632216),Me(614.5+t*3.05,.064,842.5,.312,.131,3686210)}for(let t=-48;t<=48;t++){let n=t/48;M(614.5+3.05*n,1.166+.026*n*n,842.5,.009,.743,.008,4407363)}for(let t=0;t<=12;t++)M(614.5,.804+t*.061,842.5,6.069,.008,.009,4407876);M(614.5,1.552,842.5,6.14,.066,.041,Nn),ie(614.5,842.5,6.229,.101)}function tx(){M(151,.018,343,29.25,.071,47.91,3568714,5);for(let t=0;t<10;t++)M(151,.062,325+t*4,22,.036,4,t%2?4288325:5014611,5);for(let t=0;t<28;t++){let n=t*ft/28;M(151+3.2*Math.cos(n),.104,343+3.2*Math.sin(n),.739,.029,.086,Nn,0,-n+Math.PI/2)}M(151,.113,343,22,.022,.113,Nn);for(let t of[-1,1]){M(151+t*11,.101,343,.11,.037,40.031,Nn),M(151,.103,343+t*20,22.061,.033,.113,Nn),M(151,2.078,343+t*20,3.138,.117,.127,Nn);for(let n of[-1,1])M(151+n*1.505,1.08,343+t*20,.119,2.091,.117,Nn),De(151+n*1.505,2.08,343+t*20,151+n*1.505,.08,343+t*21.51,.076,ae),ie(151+n*1.505,343+t*20,.132,.134);for(let n=0;n<=11;n++)De(151-1.5+n*3/11,2.041,343+t*20,151-1.5+n*3/11,.1,343+t*21.51,.021,Nn);for(let n=0;n<8;n++)M(151,.061+n*.265,343+t*(21.51-n*.188),3.04,.023,.027,Nn)}}var Nn,rd,od,nx=St(()=>{Re();xn();kt();Nn=15065557,rd=13679520,od=3232104});function ix(){M(436,10.272,534,16.7,20.544,68.883,ad,9),M(436,20.625,534,17.112,.218,69.274,G,4),ie(436,534,16.7,68.88,!0);for(let t of[-1,1]){for(let n=0;n<5;n++){for(let i=0;i<10;i++){let r=534+t*(11.28+i*2.278);for(let o of[-1,1])M(436+o*8.401,n*3.98+2.16,r,.179,2.261,1.169,ls,2),M(436+o*8.485,n*3.98+1.021,r,.281,.079,1.349,G,4),M(436+o*8.49,n*3.98+3.308,r,.267,.098,1.293,9011835)}M(436,n*3.98+2.18,534+34.488*t,8.964,2.334,.114,ls,2),M(436,n*3.98+.98,534+34.533*t,9.221,.083,.294,G,4)}M(426.876,10.002,534+t*8.916,2.345,19.987,3.421,ls,10),ie(426.876,534+t*8.916,2.35,3.416);for(let n=0;n<=5;n++)M(425.698,n*3.946+.251,534+t*8.916,.193,.133,3.492,ae);M(425.686,12.819,534+t*7.337,5.144,15.171,.899,Qt),M(425.853,10.339,534+t*33.58,3.882,20.673,1.886,ad,9),M(425.853,20.757,534+t*33.58,4.086,.183,2.047,G,4);for(let n of[2.851,7.04])M(423.651,2.592,534+t*n,.831,5.184,.781,Qt),ie(423.651,534+t*n,.83,.78);for(let n=0;n<4;n++){let i=534+t*(13.41+5.521*n);Xn(424.678,0,i,3.77,2.695),Et.push([424.678,i,2.617])}}M(425.248,12.932,534,4.274,15.801,14.984,Qt),M(425.255,20.876,534,4.558,.16,15.317,G,4);for(let t=-5;t<=5;t++){if(!t)continue;let n=534+Math.sign(t)*(Math.abs(t)*1.129+(Math.abs(t)>3?.581:0));for(let[i,r]of[[7.28,2.411],[11.05,2.411],[15.481,4.17]])M(423.013,i,n,.239,r,.854,ls,2),M(422.885,i-r/2,n,.285,.074,.921,G,4)}ht("\u5F18\u4FE1\u697C",422.976,19.093,534,6.749,1.741,"#772726",{yaw:-Math.PI/2}),M(427.212,2.503,534,.881,4.932,15.417,ls,10),ie(427.212,534,.88,15.414);for(let t=-4;t<=4;t++)M(426.713,2.286,534+t*1.716,.12,4.672,.111,ae);for(let t=-2;t<=2;t++)M(424.421,4.967,534+t*2.81,.098,.134,2.33,At,3),Mt.push([424.418,4.837,534+t*2.81,2.942])}function sx(){Me(210,5.318,480,42.33,10.636,9405824,1),Me(210,10.668,480,52.443,.581,Qt),Me(210,11.051,480,52.5,.19,G,4),Me(210,11.57,480,43.22,1.766,8291721,6),Me(210,12.513,480,43.36,.203,G,4);for(let t=0;t<56;t++){let n=t*ft/56,i=Math.sin(n),r=Math.cos(n),o=(a,l,c,h,u,f,d=0)=>M(210+r*a,l,480+i*a,u,h,c,f,d,-n);for(let a=0;a<2;a++)o(21.157,2.626+a*4.729,2.344,3.142,.271,ls,2),o(21.271,1.044+a*4.729,2.472,.088,.321,G,4);o(21.46,5.129,2.437,1.454,.406,Qt),o(24.648,10.343,2.819,.282,3.322,Qt),o(25.912,11.142,2.983,.572,.508,Qt),o(25.912,13.026,2.986,1.019,.508,Qt),o(25.912,13.603,3.007,.167,.646,G,4),t%2===0&&(o(25.878,12.041,.679,1.432,.55,Qt),Me(210+r*25.513,5.181,480+i*25.513,.724,10.362,Qt),ie(210+r*25.513,480+i*25.513,.721,.721)),ie(210+r*20.517,480+i*20.517,2.464,2.464)}ie(210,480,29,29,!0),M(210,4.921,501.316,14.618,9.801,.822,ls,10);for(let t=-3;t<=3;t++)M(210+t*2.341,4.965,501.84,.11,9.514,.318,ae);for(let t of[-1,1])M(210+7.525*t,5.208,502.082,1.088,10.417,5.038,Qt),ie(210+7.525*t,502.082,1.08,5.04),M(210+t*3.22,9.914,503.272,4.978,.126,.226,At,3),Mt.push([210+t*3.22,9.84,503.272,4.54]);M(210,5.001,501.912,14.47,.79,.591,Qt),ie(210,501.551,14.61,1.129)}function rx(s,e,t){let n=s+t/2;M(n+.919,10.28,e,3.169,20.559,10.918,ls,10),M(n+.921,20.624,e,3.301,.169,11.079,G,4),ie(n+.918,e,3.17,10.917);for(let i=0;i<6;i++)M(n+2.52,i*3.972+.453,e,.176,.138,11.03,ae);for(let i=-3;i<=3;i++)M(n+2.525,10.325,e+i*1.758,.174,20.648,.11,ae);for(let i=0;i<=8;i++){let r=s-t*.448+t*.896*i/8;for(let o of[-1,1])M(r,21.719,e+o*7.83,.461,2.348,.46,Qt)}for(let i of[-7.8,0,7.8])M(s,22.958,e+i,t-.412,.346,.583,Qt),M(s,23.187,e+i,t-.276,.146,.643,G,4);for(let i=0;i<25;i++){let r=s-t*.46+t*.92*i/24;M(r,22.918,e,.309,.42,16.79,Qt),M(r,23.19,e,.364,.147,16.944,G,4)}}function $m(s,e,t,n){let i=s-t*.5+22.3,r=s+t*.213;M(s,10.327,e-1.068,t,20.65,.398,6708824,9),M(s,20.736,e-.956,t+.158,.171,.773,G,4),ie(s,e-1.053,t,.4);let o=Math.round(t/3.39);for(let l=0;l<o;l++){let c=s-t*.5+(l+.5)*t/o;if(Math.abs(c-i)<3.641)continue;let h=c<i||c>s+t*.5-6;for(let u=0;u<5;u++){if(u<4&&Math.abs(c-r)<9.36)continue;let f=2.122+u*3.984,d=h||u===4,p=d?1.256:2.437;M(c,f,e-.789,p+.333,2.593,.195,4143929),M(c,f,e-.682,p,2.165,.156,ls,2),M(c,f+.685,e-.555,p+.021,.065,.093,Qt),M(c,f-1.097,e-.591,p+.235,.098,.374,G,4);for(let x of[-1,1])M(c+p*x*.493,f,e-.551,.058,2.222,.124,Qt);d||M(c,f,e-.552,.068,2.183,.06,Qt)}h&&M(c-t/o*.5,8.01,e-.566,.654,16.036,.683,ad,9)}M(r,8.048,e-.316,18.56,16.113,1.107,2831684,10),M(r,15.927,e+.161,18.971,.672,2.114,ad,9),M(r,16.318,e+.166,19.084,.135,2.154,G,4);for(let l=-6;l<=6;l++)M(r+l*1.526,7.93,e+.317,.104,15.806,.143,ae);for(let l=1;l<=4;l++){let c=3.9*l;M(r,c,e+.346,18.601,.254,.365,3685702,6),M(r,c+.17,e+.401,18.651,.104,.396,G,4)}M(r,4.026,e+.876,15.929,.297,3.173,5592921,6),M(r,4.238,e+.904,16.14,.141,3.367,G,4);for(let l of[-1,1])M(r+l*8.608,8.008,e+.382,1.064,16.112,1.351,Qt,1),M(r+l*6.956,1.928,e+2.016,.285,3.919,.305,ae),ie(r+l*6.956,e+2.016,.297,.319),M(r+l*3.126,3.863,e+1.755,5.819,.086,.16,At,3),Mt.push([r+l*3.126,3.788,e+1.755,4.178]);ie(r,e-.154,18.557,1.206),M(i,10.89,e,6.277,21.773,1.977,Qt),ie(i,e,6.277,1.977),M(i,21.851,e,6.423,.171,2.185,G,4);for(let l=0;l<5;l++){let c=19.62+.192*l;De(i-2.027+l*.344,c,e+1.067,i,c+.413,e+1.067,.152,2315909,0,!0),De(i+2.027-l*.344,c,e+1.067,i,c+.413,e+1.067,.152,2315909,0,!0)}let a=new ne.Shape;for(let l=0;l<=8;l++){let c=l*ft/8,h=l%2?.239:1.244;l?a.lineTo(Math.cos(c)*h,Math.sin(c)*h):a.moveTo(h,0)}Ln(new ne.ExtrudeGeometry(a,{depth:.087,bevelEnabled:!1}),[[i,20.218,e+1.113]],14072959),ht("\u5F18\u535A\u697C"+n,i,12.953,e+1.026,2.029,9.665,"#792927",{vert:!0}),M(i,1.684,e+1.037,3.744,3.369,.119,ls,2);for(let l of[-1.816,-.91,0,.91,1.816])M(i+l,1.709,e+1.115,.068,3.383,.086,ae);M(i,2.723,e+1.131,3.764,.085,.128,ae);for(let l of[-1,1])for(let c=0;c<4;c++)Xn(i+l*(3.972+1.385*c),0,e+1.906,1.432,1.046)}var Qt,ad,ls,ox=St(()=>{Re();xn();kt();Da();Qt=14737108,ad=5590602,ls=3163223});function c5(s,e,t,n,i,r,o){let a=e<400,l=s<350||!a,c=a?10636355:9719620,h=a?12958898:12758425,u=14014676,f=Math.round(t/3.67),d=(t-2.4)/f;for(let p of[-1,1]){let x=s+p*t/2,g=e+p*n/2;M(x+p*.068,r/2,e,.164,r,n+.008,l?c:h,l?8:1),M(x+p*.155,r/2,e,.074,r,2.48,l?12563625:10392456,1);for(let v=0;v<i;v++){let _=1.962+v*o;M(x+p*.206,_,e,.093,1.697,1.468,u,2),M(x+p*.211,_-.908,e,.308,.12,1.757,G,4)}M(x-p*1.24,r/2,e,2.426,r,n+.369,l?c:h,l?8:1),M(s,r-.771,g+p*.117,t-3.94,1.513,.319,l?c:h,l?8:1);for(let v=0;v<i;v++){let _=2.018+v*o;for(let y=0;y<f;y++){let T=s+(y-(f-1)*.5)*d,S=y===0||y===f-1;if(p===1&&Math.abs(T-s)<3.3&&v<2)continue;let C=!l&&p===1&&!S&&Math.abs(T-s)>6.8,R=C?.484:.193,w=C?d-.057:1.976;C&&(M(T,_-.984,g+p*.254,d+.013,.564,.663,11248797,1),M(T,_+1.052,g+p*.254,d+.013,.342,.729,13617596,1)),M(T,_,g+p*R,w,1.863,C?.397:.266,u,2),M(T,_-.976,g+p*(R+.086),w+.219,.128,C?.553:.487,G,4)}}for(let v of[-1,1]){let _=s+v*(t/2-4.87);M(_,r/2,g+p*.197,.844,r,.604,l?c:11971227,l?8:1),M(_,r+.132,g+p*.197,.964,.206,.758,G,4)}let m=s+p*(t/2-7.45);M(m,r+.68,e,4.849,1.493,5.1,h,1),M(m,r+1.52,e,5.18,.172,5.47,G,4)}}function en(s,e,t,n,i,r=0,o="",a=!0,l=0){let c=r===1?3.25:3.91,h=i*c+.92,u=[cx,12892333,13948629,7564906,8748664,5590088][r],f=r===2?tn:u;if(ie(s,e,t,n,!0),M(s,h/2,e,t,h,n,u,r===0||r===5?9:1),M(s,h+.1,e,t+.49,.25,n+.49,G,4),M(s,.61,e,t+.24,1.22,n+.22,4803153,1),r===1)c5(s,e,t,n,i,h,c);else if(r!==4)for(let d of[-1,1]){let p=s+d*(t/2-3);M(p,h+.9,e,4.85,1.81,5.1,f,1),M(p,h+1.87,e,5.18,.16,5.47,G,4),r!==5&&(M(p,h+.91,e+n/2-2,5.2,1.91,4.57,u,1),M(p,h+1.91,e+n/2-2,5.32,.14,4.8,G,4));for(let g=0;g<i;g++){let m=g*c+c*.56;r!==2&&(M(s,m,e+d*(n/2+.055),t-4.6,2.18,.153,un,2),M(s,m-1.16,e+d*(n/2+.19),t-4.5,.108,.46,G,4),r===0&&g<i-1&&M(s,m+1.96,e+d*(n/2+.11),t-12,1.37,.23,tn)),M(s+d*(t/2+.06),m,e,.18,2.06,n-4.72,un,2)}for(let g=-1;g<=1;g++)M(s+d*(t/2+.17),h/2,e+g*(n*.25),.3,h,.73,f,1);if(r===0||r===3){let g=t*.069;M(p,h+1.902,e+n/2-2,5.61,.33,5.137,f,9),M(p,h+2.11,e+n/2-2,5.837,.126,5.226,G,4),M(p-d*g/2,h+1.749,e+d*(n/2-.208),g+.204,.318,.466,u,1),M(p-d*g,h+.842,e+d*(n/2-.208),.409,1.69,.466,u,1);for(let m=0;m<i;m++){let v=m*c+c*.56;M(s,v+.313,e+d*(n/2+.182),t-4.56,.059,.068,12829631,6)}}if(r===2){M(s,h/2,e+d*(n/2+.09),t-1,h-.9,.24,un,2);for(let g=1;g<i;g++)M(s,g*c,e+d*(n/2+.21),t,.26,.17,3948360)}let x=Math.round(t/(r===2?2.29:4.46));for(let g=1;g<x;g++){let m=s-t/2+g*t/x;M(m,h/2,e+d*(n/2+.174),r===2?.48:.73,h,.43,f,1)}(r===0||r===3)&&(M(p,h/2,e+d*(n/2+.25),3.83,h,.9,f,1),M(p,h/2,e+d*(n/2+.76),1.6,h-2.2,.24,un,2))}if(r===4){let d=[12036507,11704970,10328472,12891556][Math.floor(s+e+2800)%4];for(let p of[-1,1]){M(s,h/2,e+p*n/2,t-.2,h-.414,.447,d,18),M(s+p*t/2,h/2,e,.427,h-.44,n-.015,d,18),M(s+p*t*.296,h+.71,e,6.429,1.79,.504*n,8419181,1),M(s+p*t*.296,h+1.67,e,6.531,.171,.504*n+.17,G,4);for(let x=1;x<6;x++){let g=s-t/2+t*x/6;M(g,h/2,e+p*(n/2+.19),x===3?2.81:.904,h,.951,8549229,1)}M(s+p*(t/2+.17),h/2,e,.952,h+1.2,n*.264,7628640,1)}for(let p=h-10;p>0;p-=21.37)M(s,p,e,t+.93,.372,n+.93,7694178,1),M(s,p+.203,e,t+.98,.091,n+.98,G,4);return}if(a){if(s+=l,M(s,2,e+n/2+.4,6,3.89,.67,un,2),ie(s,e+n/2+.443,6,.73),r!==2){for(let d of[-2.86,-1.431,0,1.431,2.86])M(s+d,1.907,e+n/2+.775,.079,3.826,.084,Un,6);for(let d of[.151,2.683,3.59])M(s,d,e+n/2+.782,6.071,.096,.087,Un,6);M(s,.09,e+n/2+1.332,7.296,.18,1.37,9537416,1),M(s,.056,e+n/2+2.197,7.582,.111,.484,G,4),ie(s,e+n/2+1.19,7.296,1.57)}M(s,4.22,e+n/2+1.5,8.7,.43,3.6,tn),M(s,4.51,e+n/2+1.5,8.9,.15,3.72,G,4),M(s,3.91,e+n/2+1.31,6.56,.094,.21,At,3);for(let d of[-1,1])Me(s+d*3.9,2,e+n/2+2.97,.33,4,tn),ie(s+d*3.9,e+n/2+2.97,.341,.341),Et.push([s+d*3.9,e+n/2+2.97,1.04]);if(o){let d=o.length*(r===1?1.13:1.73);M(s,5.65,e+n/2+.66,d+1.16,2.35,.48,4275260,1),ht(o,s,5.71,e+n/2+.93,d,1.63,"#ffda82")}Mt.push([s,3.76,e+n/2+2,5.7])}}function ax(s,e,t){for(let a of[-1,1]){let l=s+a*15.46,c=l+a*6.61;M(702,35.25*.5,l,61,35.25,13.1,7569803,9),M(702,35.25+.139,l,61+.54,.277,13.53,G,4),M(702,19.59,c,61-.39,30.29,.27,un,2),M(702,2.354,c,61-1.1,4.741,.31,un,2);for(let h=0;h<=23;h++){let u=671.5+61*h/23,f=h<1||h>22;M(u,19.648,c+a*.352,f?1.27:.584,31.06,1.043,tn,1),(h%3===0||h===23)&&M(u,2.237,c+a*.07,.889,4.471,.865,tn,1)}for(let h=1;h<9;h++){let u=4.11+h*3.813;M(702,u,c+a*.143,61,.309,.217,4408652,6)}for(let h of[-1,1]){M(702+h*30.56,35.25*.5,l,.614,35.25,14.216,tn,1),M(702+h*31.008,19.63,l,.31,29.109,8.79,un,2);for(let u=-1;u<=1;u++)M(702+h*31.219,19.65,l+u*2.28,.573,29.697,.64,tn,1)}M(702,35.25-.42,c+.35*a,62,1.17,1.492,tn,1),M(702,4.177,c+.37*a,62,.857,1.496,tn,1)}M(702,35.25*.453,s,50.18,35.25*.905,24.93,un,2),M(702,31.989,s,50.36,.26,24.87,G,4);for(let a of[-1,1])for(let l=1;l<8;l++)M(702+a*25.21,4.17*l,s,.449,.227,20.34,ae,6);ie(702,s,61+1.37,45.68,!0);let o=s+23.31*e;M(702,3.509,o,16.4,6.983,2.098,un,10),M(702,6.003,o+e*1.223,16.66,.731,5.976,tn,1),M(702,6.404,o+e*1.223,16.81,.138,6.071,G,4);for(let a of[-1,1])for(let l of[6.31,7.728])M(702+a*l,2.95,o+3*e,.659,5.902,.659,tn,1),ie(702+a*l,o+3*e,.671,.671);M(702,5.165,o+2.97*e,10.764,1.73,.58,5394257,1),ht(t,702,5.149,o+3.312*e,5.831,1.281,"#eed3a2",{yaw:e>0?0:Math.PI}),ie(702,o,16.4,2.14);for(let a=-2;a<=2;a++)M(702+a*2.329,4.111,o+3.32*e,1.171,.122,.089,At,3),Mt.push([702+a*2.329,4.071,o+3.48*e,3.172])}function h5(){let s=[];function e(n,i,r,o,a){let l=o*3.15;M(n,l*.5,i,r,l,24,13219745,18);for(let h of[-1,1]){for(let u=0;u<a;u++){let f=n-r/2+(u+.5)*r/a;M(f,l*.5,i+h*12.22,9.83,l,3.331,11114373,18);for(let d of[-1,1]){M(f+d*5.1,l*.5,i+h*13.21,.933,l,1.318,14338222);let p=f+d*8.042;M(p,l*.5,i+h*12.12,3.52,l,1.213,13153948,18)}if(h<0){M(f,l+2.528,i-6.5,6.251,6.233,9.026,13154724,18),M(f,l+5.719,i-6.5,7.134,.343,9.371,15128249),s.push([f,l+8.26,i-6.5]);for(let d of[-1,1])Me(f+d*2.192,l+9.84,i-7.4,.073,4.299,ae)}}M(n+h*(r*.5-.567),l*.5,i,2.82,l,26,12036498,18)}for(let h of[l-4.5,l-.115])M(n,h,i,r+3.064,.721,28.528,12035737),M(n,h+.477,i,r+3.248,.231,28.798,G,4)}for(let n of[[288,1012,75.7,32,3],[401,1007,62.8,33,3],[474,1002,61,34,2],[552,994,63,34,2],[622,1008,62,33,3],[209,1074,57,27,3],[389,1096,47,25,2],[306,1131,49,23,2]])e(...n);let t=new ne.CylinderGeometry(2.128,5.297,5.241,4,1,!1,Math.PI/4);t.scale(1,1,1.271),Ln(t,s,5989739);for(let[n,i,r]of[[49,934,90],[112,1019,84],[32,781,95],[21,677,108],[56,616,101],[8,516,104],[84,843,94],[746,1011,88]]){M(n,r*.5,i,29.93,r,26,12956569,18);for(let o of[-1,1])M(n+o*9.13,.5*r,i,9.474,r+2.447,29.177,9789010,18),M(n,.334*r,i+o*13.118,9.792,r*.668,1.819,15720642,18),M(n+o*9.13,r+1.401,i,9.839,.512,29.833,14666944);M(n,r+1,i,11.329,4.463,17.14,9590605,18),M(n,r+3.337,i,11.664,.376,17.761,G,4)}}function hx(){for(let s of[-1,1])for(let e=0;e<3;e++){let[t,n]=(s<0?[[187,102],[203,97],[227,85]]:[[544,85],[512,98],[493,78]])[e],i=600+e*63;if(en(t,i,n,18,5,s<0?5:0,e===1?s<0?"\u5F18\u8FDC\u697C":"\u5F18\u6BC5\u697C":"",!0,e<2?-s*19.5:0),s<0&&rx(t,i,n),e!==2){let r=t+s*(e===0?-4:2);M(r,9.73,i+31.5,14.71,19.43,45.12,cx,1),M(r,19.58,i+31.5,14.92,.25,45.18,G,4);for(let o of[-1,1])for(let a=0;a<5;a++)M(r+7.43*o,a*3.91+2,i+31.5,.2,2.25,42,un,2);ie(r,i+31.5,14.7,45.1,!0)}}en(532,378,155,20,5,3,"",!1),en(564,435,137,21,5,3,"",!1),$m(564,447.423,137,"A"),$m(532,389.923,155,"B");for(let s of[518,585])M(s,11.4,407,7.5,14.5,37,un,2),M(s,18.73,407,7.8,.21,37.2,G,4);ax(438,1,"\u5F18\u667A\u697C"),ax(600,-1,"\u5F18\u793C\u697C"),ix(),en(165,463,23,49,4,3),en(244,375,84,31,4,3,"",!1);for(let s of[-1,1]){let e=244+25*s;Me(e,8.01,378,32,16.02,7828337,1),Me(e,16.11,378,32.5,.22,G,4),ie(e,378,26,31,!0);for(let t=0;t<22;t++){let n=t*ft/22;Me(e+16.34*Math.cos(n),8.91,378+16.34*Math.sin(n),.68,17.82,tn);for(let i=0;i<3;i++)M(e+16*Math.cos(n),2.29+i*3.91,378+16*Math.sin(n),.164,1.98,2.3,un,2,-n)}Me(e,17.81,378,33.2,.35,tn)}$2(),u5(),K2(),en(278,181,102,16,6,1,"\u6587\u534E\u82D1"),en(278,228,102,16,6,1);for(let s=0;s<4;s++)for(let e=0;e<2;e++)en(401+e*82,181+s*44,60,15,6,1,e===0&&s===3?"\u6587\u534E\u82D1":"");en(547,208,16,63,3,3,"",!1),en(589,231,73,15,3,3),en(579,195,58,14,3,3,"",!1);for(let s=0;s<3;s++)for(let e=0;e<2;e++)en(560+109*e,796+s*47,79,16,6,1,s===1&&e===0?"\u6587\u8FBE\u82D1":"");en(449,834,71,15,4,3),en(213,878,145,48,5,2),en(157,785,61,17,4,3),Q2(),ex(),sx(),h5();for(let s=0;s<12;s++){let e=64+64*s,t=8+Math.floor(ri()*14);s<7?en(e,14,61,19,5,4):en(e,-63-s%3*29,47,28,t,4),s%2&&en(843,60+s*72,43,32,12+Math.floor(ri()*11),4),s>3&&en(-68,130+s*64,40,32,9+Math.floor(ri()*8),4),s<5&&en(21,60+s*47,27,43,5,4)}}function u5(){for(let t of[-1,1]){let n=275+t*32.24,i=35.061,r=t<0?6:5,o=4.032*r+.53;M(n,o/2,284,i,o,50.168,11838361,1),ie(n,284,i,50.169,!0),M(n,o+.135,284,i+.328,.297,50.533,G,4);for(let l=0;l<r;l++){let c=2.118+l*4.032;for(let h=-3;h<=3;h++)for(let u of[-1,1]){let f=n+h*4.667,d=284+u*25.24;M(f,c,d,3.634,2.723,.324,6576212,9),M(f,c,d+.171*u,2.906,2.079,.106,un,2),M(f,c-1.146,d+u*.268,3.407,.125,.446,G,4),M(f,c+1.352,d+u*.22,3.738,.206,.513,11838361,1)}for(let h of[-1,1])for(let u=-5;u<=5;u++){let f=284+4.328*u,d=n+h*17.677;M(d,c,f,.337,2.857,3.453,6115921,9),M(d+h*.19,c,f,.183,2.126,2.961,un,2),M(d+h*.24,c-1.146,f,.427,.116,3.357,G,4)}}let a=275+t*14.491;M(a,2.049,294.779,.631,4.086,28.563,un,10),M(a-.621*t,4.318,294.811,2.162,.339,28.954,7563617,1),M(a-.621*t,4.566,294.811,2.267,.129,29.052,G,4),M(n,2.063,309.08+.354,33.918,4.112,.509,un,10);for(let l=-5;l<=5;l++)M(n+l*3.279,1.991,309.08+.752,.51,3.989,.494,11838361,1);for(let l=0;l<5;l++){let c=282.114+l*6.186;M(a-1.35*t,2.062,c,.421,4.123,.561,11838361,1),M(a-.799*t,4.102,c,.107,.071,2.975,At,3),ie(a-1.35*t,c,.42,.565),Mt.push([a-.866*t,4.019,c,3.161])}ie(n,309.08+.531,i,.974)}M(275,9.624,268.91,29.35,19.254,19.914,11838361,1),M(275,19.334,268.91,29.487,.184,20.179,G,4),ie(275,268.91,29.35,19.914,!0),M(275,10.316,279.255,29.33,16.975,2.253,un,10);for(let t=-8;t<=8;t++)M(275+t*1.681,10.253,280.436,.078,16.957,.103,ae);for(let t=1;t<=4;t++)M(275,t*3.957,280.471,29.547,.217,.177,7570823);M(275,2.066,280.527,27.397,4.177,.343,un,10),ie(275,279.936,29.38,1.677),M(275,4.121,281.496,28.67,.506,4.456,11705738,1),M(275,4.478,281.496,28.93,.145,4.716,G,4),ht("\u6021\u4E01\u8F69\u9910\u5385",275,5.34,280.715,8.629,1.381,"#efe4ce");for(let t=-2;t<=2;t++){let n=307.426+t*6.587;for(let i of[-.971,.971])Me(n+i,22.636,307.546,.079,4.303,ae),De(n+i,20.961,305.777,n+i,22.824,307.547,.098,ae);ht("\u6021\u4E01\u8F69\u9910\u5385"[t+2],n,23.189,307.679,3.988,4.116,"#bc2423");for(let i of[-.86,.86]){let r=287.466-6.79*t+i;Me(324.267,22.648,r,.079,4.217,ae),De(322.671,20.871,r,324.789,23.158,r,.083,ae)}ht("\u6021\u4E01\u8F69\u9910\u5385"[t+2],324.883,22.893,287.466-6.79*t,4.116,4.116,"#b82727",{yaw:Math.PI/2}),M(275+t*5.158,3.819,283.181,3.221,.094,.126,At,3),Mt.push([275+t*5.158,3.72,282.769,2.898])}}function lx(s,e){let t=e<350;M(s,.005,e,16.4,.032,29.1,t?6382954:12089188,5),M(s,.032,e,14.98,.029,27.98,t?6580072:6589588,5);for(let n of[-1,1]){M(s+n*7.46,.061,e,.09,.02,28,15855847),M(s,.06,e+n*13.98,14.98,.024,.11,G),M(s,.075,e+n*11.29,4.86,.04,5.31,t?6317158:9588554,5),M(s,.11,e+n*8.64,4.97,.02,.104,G);for(let i of[-1,1])M(s+i*2.44,.108,e+n*11.27,.09,.02,5.34,G);M(s,1.69,e+n*13.83,.21,3.38,.26,3692644),M(s,3.38,e+n*13.28,.16,.14,1.42,3692644),M(s,3.48,e+n*12.56,1.81,1.05,.07,15199723);for(let i of[-1,1])M(s+i*.89,3.48,e+n*12.511,.077,1.061,.065,3954519),M(s,3.48+i*.479,e+n*12.511,1.82,.067,.067,3954519);for(let i=0;i<12;i++){let r=ft*i/12,o=ft*(i+1)/12,a=s+Math.cos(r)*.234,l=e+n*12.255+Math.sin(r)*.234;De(a,3.114,l,s+Math.cos(o)*.234,3.114,e+n*12.255+Math.sin(o)*.234,.029,15162160),De(a,3.114,l,s+Math.cos(o)*.156,2.791,e+n*12.255+Math.sin(o)*.156,.009,15987438)}M(s,3.094,e+n*12.465,.187,.068,.178,14771767);for(let i=0;i<30;i++){let r=(i+.5)*Math.PI/30;M(s+6.73*Math.cos(r),.071,e+n*(12.015-6.73*Math.sin(r)),.729,.02,.077,tn,0,-n*r+n*Math.PI/2)}ie(s,e+n*13.83,.345,.465)}for(let n=0;n<24;n++){let i=n*ft/24;M(s+1.81*Math.sin(i),.09,e+1.81*Math.cos(i),.49,.021,.08,G,0,i)}M(s,.106,e,15,.02,.09,G)}function ux(){for(let e=0;e<19;e++){let t=87-e*1.12,n=e*.42+1.1;M(t,n/2,155,1.16,n,128,8879992,1),M(t,n+.04,155,1.15,.09,128,G,4);for(let i=0;i<8;i++){let r=99+i*16;if(Math.abs(r-155)<10&&e>8)continue;let o=Math.abs(r-155)<31?6723516:e<5?14654008:14991451;M(t,n+.244,r,.442,.478,13.745,o),M(t+.237,n+.097,r,.543,.096,13.745,o),M(t,n+.498,r,.456,.056,13.762,G,4);for(let a=-6;a<=6;a++)M(t+.242,n+.263,r+a,.046,.412,.054,Un)}}ie(76,155,23,129,!0);let s=e=>16.964+2.741*Math.cos((e-155)*Math.PI/44)+.023*Math.max(0,Math.abs(e-155)-44)**2;for(let e=0;e<=40;e++){let t=99+e*2.8,n=s(t);if(e<40){let i=s(t+2.8);De(73,n,t,73,i,t+2.8,28.32,5923437,6,!0,.236),De(73,n+.213,t,73,i+.213,t+2.8,28.54,G,4,!0,.174);for(let r of[60.571,86.8])De(r,n-.571,t,r,i-.571,t+2.8,.153,ae,6)}if(e%2===0)for(let i=0;i<8;i++){let r=60.1+i*3.32;De(r,n-.436,t,r+3.32,n-.436,t,.177,ae,0,!0),De(r,n-1.1,t,r+3.32,n-1.1,t,.109,7830914,0,!0),De(r,n-.436,t,r+1.66,n-1.1,t,.077,ae),De(r+1.66,n-1.1,t,r+3.32,n-.436,t,.077,ae)}e%4===0&&(Me(63.61,n/2,t,.563,n,ae),De(63.64,n-5.4,t,84.174,n-.386,t,.248,ae),De(60,n-.333,t,86.72,n-.333,t,.419,13814711,6,!0,.247),M(85.381,n-.521,t,1.541,.163,.397,At,3),Mt.push([85.381,n-.72,t,4.43]))}M(72.6,8.921,155,15.048,10.11,23.32,14538961,1),M(80.168,10.342,155,.243,5.543,21.852,2581403,0);for(let e=-8;e<=8;e++)M(80.341,10.342,155+e*1.28,.124,5.584,.054,3886685);M(80.361,13.936,155,.536,2.961,22.573,14868179,1);for(let e of[-1,1])for(let t of[5.261,8.796])M(80.426,10.483,155+e*t,.397,6.23,.728,tn);M(80.665,14.532,155,.189,2.039,22.619,10496044),ht("\u5415\u6881\u5B66\u9662",80.781,14.534,155,11.431,1.839,"#fffaea",{yaw:Math.PI/2}),M(78.67,6.393,155,7.483,.489,26.163,13224914,1),M(78.67,6.693,155,7.659,.147,26.381,G,4);for(let e=-28;e<=28;e++)if(Me(87.947,1.049,155+e*2.29,.071,2.09,ae),e!==28)for(let t of[1.364,1.931])M(87.947,t,155+(e+.5)*2.29,.087,.095,2.326,ae);for(let e of[-1,1]){let t=155+e*52;for(let n of[-1,1])Me(138+n*3.66,1.23,t,.11,2.46,tn),De(138+n*3.66,2.44,t,138+n*3.66,0,t+e*2.05,.082,ae);M(138,2.44,t,7.48,.116,.11,tn);for(let n=0;n<=27;n++)De(134.34+n*.271,2.44,t,134.34+n*.271,0,t+e*2.05,.019,tn);for(let n=0;n<=10;n++)M(138,n*.244,t+e*2.05*(1-n/10),7.31,.018,.018,tn);for(let n of[88,187]){Me(n,11,155+e*80,.41,22,ae);for(let i=-2;i<=2;i++)for(let r=0;r<3;r++)M(n+i*.89,22+r,155+e*80,.74,.78,.4,At,3)}}tx();for(let e=0;e<9;e++)lx(224+19*(e%5),78+36*Math.floor(e/5));for(let e=0;e<11;e++)lx(617+e%3*40,647+33*Math.floor(e/3))}var tn,cx,un,fx=St(()=>{Re();xn();kt();j2();nx();ox();tn=14606816,cx=6314067,un=3490389});function dx(s,e,t,n){let i=s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float"),r=s.getContext(),o=b=>r.getInternalformatParameter(r.RENDERBUFFER,b,r.SAMPLES)||[],a=o(r.DEPTH_COMPONENT24),l=Math.max(0,...o(i?r.RGBA16F:r.RGBA8).filter(b=>b>1&&b<=4&&a.includes(b))),c=i?Rs:si,h=new Ms,u=new As(-1,1,1,-1,0,1),f=new bn(1,1,{type:c,samples:l});f.depthTexture=new er(1,1,Pi);let d=new bn(1,1,{type:c,depthBuffer:!1,minFilter:Jt,magFilter:Jt}),p=Array.from({length:5},()=>new bn(1,1,{type:c,depthBuffer:!1})),x=new Ut(new Ci(2,2));x.frustumCulled=!1,h.add(x);let g=new j,m=new j,v={invFrame:{value:g},curve:{value:m},nearZ:{value:t.near},farZ:{value:t.far},depthMap:{value:f.depthTexture},image:{value:f.texture},aoMap:{value:d.texture},night:n.night,aoScale:{value:1}};p.forEach((b,D)=>v["glow"+D]={value:b.texture});function _(b,D=v){return new pn({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 UV;void main(){UV=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:b})}let y=_(f5),T=_(p5);i||(y.defines.PACK_DEPTH=T.defines.PACK_DEPTH=1),!l&&!window.snowCompact&&(T.defines.EDGE_AA=1);let S=p.map((b,D)=>_(d5,{image:{value:(D===0?f:p[D-1]).texture},radius:{value:new j},isolate:{value:D===0?1:0}}));function C(b,D,N){f.samples=N?0:l,v.aoScale.value=N?0:1,s.domElement.dataset.render=[i?"hdr":"sdr",N?"lite":"ao",f.samples?"msaa"+f.samples:N?"none":"edge"].join("-"),f.setSize(b,D),g.set(1/b,1/D),m.y=Math.tan(t.fov*Math.PI/360),m.x=m.y*t.aspect,d.setSize(Math.ceil(b/2),Math.ceil(D/2)),p.forEach((k,B)=>{let V=B===0?f:p[B-1];k.setSize(Math.ceil(V.width*.5),Math.ceil(V.height*.5)),S[B].uniforms.radius.value.set(1/V.width,1/V.height)})}function R(b,D){x.material=b,s.setRenderTarget(D),s.render(h,u)}function w(){m.y=Math.tan(t.fov*Math.PI/360)/t.zoom,m.x=m.y*t.aspect,s.setRenderTarget(f),s.render(e,t),v.aoScale.value&&R(y,d),p.forEach((b,D)=>R(S[D],b)),R(T,null)}return{draw:w,resize:C}}var f5,d5,p5,px=St(()=>{Re();Jf();f5=`
uniform sampler2D depthMap;
uniform vec2 invFrame,curve;
uniform float nearZ,farZ;
varying vec2 UV;
vec4 shade(float a,float z){
  #ifdef PACK_DEPTH
    float d=min(z,255.);
    return vec4(a,floor(d)/255.,fract(d),1.);
  #else
    return vec4(a,z,0.,1.);
  #endif
}
float meters(vec2 p){
  float d=textureLod(depthMap,p,0.).r;
  return nearZ/(1.-d*(1.-nearZ/farZ));
}
vec3 point(vec2 p){
  return vec3((2.*p-1.)*curve,-1.)*meters(p);
}
vec3 shorter(vec3 u,vec3 v){
  return dot(u,u)<dot(v,v)?u:v;
}
void main(){
  vec2 x=vec2(invFrame.x,0.),y=vec2(0.,invFrame.y);
  vec2 uv=(floor(UV/invFrame)+.5)*invFrame;
  vec3 origin=point(uv);
  float z=-origin.z;
  if(z>210.){gl_FragColor=shade(1.,min(z,500.));return;}
  vec3 dx=shorter(point(uv+x)-origin,origin-point(uv-x));
  vec3 dy=shorter(point(uv+y)-origin,origin-point(uv-y));
  vec3 n=normalize(cross(dx,dy));
  float angle=6.283185*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 d=vec2(cos(angle),sin(angle));
  mat2 turn=mat2(-.73737,.67549,-.67549,-.73737);
  vec2 unit=vec2(curve.y/curve.x,1.)*min(.139,.83/(z*curve.y));
  float sum=0.;
  for(int i=0;i<16;i++){
    float k=(float(i)+.84)/16.;
    vec2 p=uv+d*(unit*k*k+invFrame*2.05);
    vec3 a=point(p)-origin;
    float l2=max(.000001,dot(a,a));
    float cosine=dot(n,a)*inversesqrt(l2);
    sum+=max(.0,cosine-.132)*max(0.,1.-l2*.351)*smoothstep(.000007,.001,l2);
    d=turn*d;
  }
  float visible=clamp(1.-sum*.151,.41,1.);
  gl_FragColor=shade(mix(visible,1.,smoothstep(85.,210.,z)),z);
}
`,d5=`
uniform sampler2D image;
uniform vec2 radius;
uniform float isolate;
varying vec2 UV;
vec3 sampleAt(vec2 d){
  vec3 c=texture2D(image,UV+d*radius).rgb;
  float level=dot(c,vec3(.46,.39,.15));
  float luma=max(level,c.r*1.038);
  return c*mix(1.,smoothstep(.68,1.32,luma),isolate);
}
void main(){
  vec3 c=sampleAt(vec2(-.84,.84))+sampleAt(vec2(.84,-.84))+sampleAt(vec2(.84,.84))+sampleAt(vec2(-.84,-.84));
  c+=sampleAt(vec2(0.))*2.;
  c+=sampleAt(vec2(-1.61,0.))+sampleAt(vec2(1.61,0.))+sampleAt(vec2(0.,1.61))+sampleAt(vec2(0.,-1.61));
  gl_FragColor=vec4(c*.1,1.);
}`,p5=`
uniform sampler2D image,depthMap,aoMap,glow0,glow1,glow2,glow3,glow4;
uniform vec2 invFrame;
uniform float nearZ,farZ,night,aoScale;
varying vec2 UV;
float ambient(){
  if(aoScale<.5)return 1.;
  float z=nearZ/(1.-texture2D(depthMap,UV).r*(1.-nearZ/farZ));
  if(z>210.)return 1.;
  vec2 a=vec2(0.,0.);
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 delta=vec2(float(i),float(j));
    vec3 value=textureLod(aoMap,UV+delta*invFrame*1.82,0.).rgb;
    #ifdef PACK_DEPTH
      value.y=value.y*255.+value.z;
    #endif
    float w=1./(1.+abs(z-value.y)*98./(.5+.16*z)+dot(delta,delta)*.75);
    a+=vec2(value.x,1.)*w;
  }
  return a.x/max(a.y,.00001);
}
// \u4E0D\u652F\u6301\u591A\u91CD\u91C7\u6837\u7684\u82AF\u7247\u6CBF\u8FB9\u7F18\u65B9\u5411\u5E73\u6ED1\uFF0C\u4FDD\u7559\u96EA\u5730\u7EC6\u8282
#ifdef EDGE_AA
vec3 smoothEdge(vec3 center){
  const vec3 w=vec3(.299,.587,.114);
  vec2 dx=vec2(invFrame.x,0.),dy=vec2(0.,invFrame.y);
  float a=dot(texture2D(image,UV-dx-dy).rgb,w);
  float b=dot(texture2D(image,UV+dx-dy).rgb,w);
  float c=dot(texture2D(image,UV-dx+dy).rgb,w);
  float d=dot(texture2D(image,UV+dx+dy).rgb,w);
  float y=dot(w,center);
  float low=min(y,min(min(a,b),min(c,d)));
  float high=max(y,max(max(a,b),max(c,d)));
  if(high-low<max(.043,high*.105))return center;
  vec2 axis=vec2(c+d-a-b,a+c-b-d);
  vec2 offset=.55*invFrame*axis/(max(abs(axis.x),abs(axis.y))+.02);
  vec3 edge=.5*(texture2D(image,UV-offset).rgb+texture2D(image,UV+offset).rgb);
  return mix(center,edge,.78);
}
#endif
void main(){
  vec3 c=texture2D(image,UV).rgb;
  #ifdef EDGE_AA
    c=smoothEdge(c);
  #endif
  float ao=ambient();
  c*=mix(vec3(.33,.452,.538),vec3(1.),ao*ao);
  vec3 glow=texture2D(glow0,UV).rgb*.073+texture2D(glow1,UV).rgb*.097+texture2D(glow2,UV).rgb*.137+texture2D(glow3,UV).rgb*.175+texture2D(glow4,UV).rgb*.172;
  c+=glow*vec3(1.,.871,.814)*(.48+.53*night);
  // \u4FDD\u7559\u79EF\u96EA\u7684\u5C42\u6B21\uFF0C\u53EA\u538B\u7F29\u9AD8\u5149
  vec3 top=max(vec3(0.),c-.765);
  c=min(vec3(.765),max(c,vec3(0.)))+top/(1.+top*3.59);
  c=(c-.431)*1.078+.441;
  float l=dot(c,vec3(.238,.665,.097));
  c=mix(vec3(l),c,1.042);
  c+=vec3(.013,.027,.043)*(1.-smoothstep(0.,.326,l));
  vec2 pos=UV-.5;
  c*=1.017-.314*dot(pos,pos);
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  c+=(noise-.5)*.021;
  gl_FragColor=vec4(c,1.);
}`});function Km(s,e,t,n,i=.163){let r=(s+t)/2,o=(e+n)/2,a=Math.hypot(s-t,e-n),l=Math.atan2(e-n,t-s);M(r,.058,o,a,.161,i,m5,1,l),M(r,.157,o,a+.042,.071,i+.034,G,4,l)}function x5(s,e,t,n){let r=-t*Math.PI/2;if(M(s,1.341,e,.267,2.318,1.232,9014151,6),M(s,.107,e,.531,.214,1.522,6711656,1),M(s,2.566,e,.367,.167,1.381,G,4),M(s-.143*t,1.341,e,.061,2.092,1.031,2238251,6),M(s-.194*t,1.341,e,.054,1.975,.919,n%2?15394523:10363685,11),M(s-.201*t,.567,e,.067,.51,.928,9576480),ht("\u5415\u6881\u5B66\u9662",s-.231*t,2.147,e,.721,.183,n%2?"#a32522":"#f9e6ba",{font:"KaiTi",yaw:r,shadow:!1}),n%2){ht("\u5F18\u6BC5\u884C\u77E5",s-.246*t,.57,e,.785,.223,"#ffedcb",{yaw:r});for(let o=0;o<3;o++)M(s-.228*t,1.113+o*.278,e,.012,.023,.651,9860177)}else{for(let o=0;o<2;o++)ht(o?"\u5F00\u7269\u8FBE\u7528":"\u94F8\u5415\u67B6\u6881",s-.231*t,1.386,e+t*(.148-o*.296),.268,1.106,"#ffedcb",{vert:!0,yaw:r});M(s-.232*t,.778,e,.017,.086,.916,13079884)}ie(s,e,.376,1.285),Et.push([s,e,.796])}function Qm(s,e){M(s,.337,e,.187,.664,.151,jm,6),M(s,.625,e,.26,.172,.199,16769713,3),M(s,.728,e,.272,.071,.214,jm,6),M(s,.776,e,.284,.041,.229,G,4),Et.push([s,e,.442]),Mt.push([s,.646,e,1.73]),ie(s,e,.168,.168)}function _5(){let s=oi(1536,1024);s.scale(48,48),s.fillStyle=s.strokeStyle="#fffdf3",s.font="bold 1.148px Microsoft YaHei",s.textBaseline="middle",s.textAlign="center";for(let[i,r]of[[23.87,"\u6559\u5DE5\u8F66\u9053"],[19.54,"\u6765\u5BBE\u8F66\u9053"]])s.save(),s.translate(i,6.34),s.scale(1,1.54),Array.from(r).forEach((o,a)=>s.fillText(o,0,a*1.413)),s.restore();function e(i,r,o){s.save(),s.translate(i,r),s.scale(.86*o,1.49*o),s.lineCap=s.lineJoin="round",s.lineWidth=.093;for(let a of[-.682,.682])s.beginPath(),s.arc(a,.225,.426,0,Math.PI*2),s.stroke();s.beginPath();for(let a of[[[-.682,.225],[-.266,-.293],[.469,-.293],[.009,.225],[-.682,.225]],[[-.37,-.462],[.009,.225]],[[.682,.225],[.395,-.566],[.681,-.566]],[[-.549,-.462],[-.161,-.462]]]){s.moveTo(...a[0]);for(let l of a.slice(1))s.lineTo(...l)}s.stroke(),s.restore()}for(let i of[-1,1])e(16+i*12.57,2.35,i),e(16+i*13.41,15.74,i);let t=zt(Wn,`
    varying vec2 UV;varying vec3 P;
    uniform sampler2D words;
    void main(){
      float a=texture2D(words,UV).a;
      float worn=.42*N(P.xz*2.)+.34*N(P.xz*17.)+.24*N(P.xz*63.);
      gl_FragColor=vec4(air(vec3(.971,.927,.797)*light,P),a*smoothstep(.06,.736,worn)*.803);
    }`,{words:ai(s)},{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),n=wn(new ne.PlaneGeometry(32,1024/48),t);n.position.set(350,.003,918.3),n.rotation.x=-Math.PI/2}function v5(){for(let s of[-1,1]){for(let r=0;r<5;r++){let o=350+s*(22.07+r*1.393),a=801.76;Me(o,.078,a,.484,.155,10062722,1),li(o,.349,a,.573,.537,.573,11706776,1),li(o,.536,a,.442,.202,.441,G,4),Et.push([o,a,.711]),ie(o,a,.506,.516)}let e=350+s*27.334,t=802.41;Me(e,1.638,t,.09,3.271,ae);for(let r of[2.269,3.142]){let o=new ne.CylinderGeometry(.418,.418,.069,36);o.rotateX(Math.PI*.5),Is(o,e,r,t,12239558,6)}let n=oi(512);n.fillStyle="#d9202a",n.beginPath(),n.arc(256,256,254,0,Math.PI*2),n.fill(),n.fillStyle="#fffcf4",s>0?n.fillRect(63,220,386,72):(n.beginPath(),n.arc(256,256,202,0,Math.PI*2),n.fill(),n.strokeStyle="#161827",n.lineWidth=51,n.beginPath(),n.moveTo(306,407),n.lineTo(306,248),n.quadraticCurveTo(306,196,246,196),n.lineTo(162,196),n.stroke(),n.fillStyle="#161827",n.beginPath(),n.moveTo(92,196),n.lineTo(209,108),n.lineTo(209,284),n.fill(),n.strokeStyle="#d9202a",n.beginPath(),n.moveTo(104,97),n.lineTo(407,417),n.stroke()),wn(new ne.PlaneGeometry(.824,.824),zt(Wn,`
      uniform sampler2D face;varying vec2 UV;varying vec3 P;
      void main(){vec4 p=texture2D(face,UV);if(p.a<.5)discard;gl_FragColor=vec4(air(p.rgb*(.476+.58*light),P),1.);}
    `,{face:ai(n)})).position.set(e,3.142,t+.054),ie(e,t,.11,.11)}}function y5(){Me(658,.036,337,25.92,.172,9733238,1),Me(658,.154,337,25.62,.146,G,4);for(let[t,n]of[[11.96,48],[8.06,34],[4.39,21]])for(let i=0;i<n;i++){let r=i*2*Math.PI/n,o=658+t*Math.cos(r),a=337+t*Math.sin(r);Xn(o,.226,a,1.958,t>10?.739:.87),t>10&&ie(o,a,1.68,1.68)}ie(658,337,15.97,15.97);for(let t=0;t<8;t++){let n=t*Math.PI/4;Qm(658+10.51*Math.cos(n),337+10.51*Math.sin(n))}}function mx(){y5(),_5(),v5();for(let t of[-1,1]){let n=i=>350+t*i;for(let i of[29.058,41.106])for(let[r,o]of[[585,ve-5.15],[ve+5.14,801.81],[819.3,837.42],[846.36,873.11]]){let a=n(i);Km(a,r,a,o)}for(let i of[589.328,601.726,642.981,665.119,706.684,767.322])Math.abs(i-ve)>17&&Qm(n(28.613),i);for(let[i,r]of[609.425,677.412,747.911,784.847].entries())x5(n(26.762),r,t,i);for(let i=0;i<34;i++){let r=595+i*5.891;if(!(Math.abs(r-ve)<8.7))for(let o=0;o<3;o++)Xn(n(28.32),0,r+o*1.227,1.443,.73+g5()*.249)}for(let i=0;i<10;i++){let r=912.02+2*i;M(n(10.55),.86,r+1,.074,.075,2.03,ae),M(n(10.55),.929,r+1,.088,.056,2.03,G,4),M(n(10.55),.16,r+1,.063,.069,2.03,ae);for(let o=1;o<10;o++)M(n(10.55),.54,r+o*.2,.031,.681,.032,ae);Me(n(10.55),.49,r+2,.082,.98,ae),Me(n(10.55),.064,r+2,.287,.126,jm),li(n(10.55),1.028,r+2,.145,.145,.145,15594747,4)}ie(n(10.55),922,.122,20);for(let i=0;i<23;i++){let r=i*Math.PI/23,o=(i+1)*Math.PI/23;Km(n(24.749*Math.sin(r)),847+33.52*Math.cos(r),n(24.749*Math.sin(o)),847+33.52*Math.cos(o),.274),i%4===1&&Qm(n(23.936*Math.sin(r)),847+32.938*Math.cos(r))}Km(n(44.8),581.3,n(61.55),581.3);for(let i=0;i<5;i++)Xn(n(39.874+i*3.692),.012,578.119,2.842,1.189)}let s=358.861,e=900.861;for(let t of[-1,1]){Me(s+t*.362,1.758,e,.046,3.576,3553601,6);for(let n of[.2,.42,.64,.86])Me(s+t*.362,n,e,.068,.111,13014590)}M(s,2.339,e,.927,2.559,.103,2380170),M(s,3.656,e,.961,.087,.13,G,4),ht("\u8F66\u8F86\u6162\u884C",s-.183,2.382,e+.064,.325,2.08,"#f2f3ec",{vert:!0,shadow:!1,font:"Microsoft YaHei"}),ht("\u6CE8\u610F\u884C\u4EBA",s+.183,2.382,e+.064,.325,2.08,"#f2f3ec",{vert:!0,shadow:!1,font:"Microsoft YaHei"}),ie(s,e,1.013,.123)}var jm,m5,g5,gx=St(()=>{Re();xn();kt();Da();jm=3161421,m5=9473677,g5=ln(2371)});function ld(s){let e=[],t=[];s.forEach(([a,l,c,h,u,f=0],d)=>{for(let p=0;p<4;p++){let x=(p===1||p===2?1:-1)*(l-u),g=p<2?h-u:c+u;for(let m=0;m<=4;m++){let v=(p-1+m/4)*Math.PI/2,_=x+u*Math.sin(v),y=g+u*Math.cos(v);e.push(_,a-f*y,y)}}if(d)for(let p=0;p<20;p++){let x=20*(d-1)+p,g=20*(d-1)+(p+1)%20;t.push(x,g,g+20,x,g+20,x+20)}});let r=e.length/3-20;for(let a=1;a<19;a++)t.push(r,r+a,r+a+1,0,a+1,a);let o=new ne.BufferGeometry;return o.setAttribute("position",new ne.Float32BufferAttribute(e,3)),o.setIndex(t),o.computeVertexNormals(),o}function M5(){let s=new ne.Shape;for(let e=0;e<10;e++){let t=e*Math.PI/5,n=e%2?.055:.207;for(let i of[-.105,.105])s.lineTo(Math.cos(t+i)*n,Math.sin(t+i)*n)}return s.closePath(),new ne.ExtrudeGeometry(s,{bevelEnabled:!1,depth:.032}).translate(0,0,-.016).rotateY(Math.PI/2)}function xx(){let s=ln(622),e=[14080213,11973809,2435123,7107706,4211530,8333863],t=[],n=[],i=[],r=[],o=e.map(()=>[]);for(let l of[-1,1]){let c=l<0?[594,600,606,619,625,637,648,657,668,679,710,727,739,772,778]:[596,602,608,620,626,632,655,668,678,713,746,754,777];for(let h of c){let u=350+l*(39.59+s()*.191),f=s()<.17?l:-l,p=[u,0,h,f===1?0:Math.PI],x=Math.floor(s()**1.47*e.length),g=s()<.347,m=g?1.571:1.393,v=g?-1.661:-1.009;g?n.push(p):t.push(p),o[x].push(p);let _=S=>u+S*f,y=S=>h+S*f,T=(S,C,R,w,b,D,N,k,B,V=0)=>De(_(S*C),R,y(w),_(S*b),D,y(N),k,B,V,!0);for(let S of[-1,1]){let C=_(S*.839);for(let R of[-1.402,1.364]){i.push([C,.336,y(R)]),r.push([_(.96*S),.336,y(R)]),Et.push([C,y(R),.462]);for(let w=0;w<9;w++){let b=w*Math.PI/9,D=b+Math.PI/9;T(S,.915,.32+.359*Math.sin(b),R+.359*Math.cos(b),.915,.32+.359*Math.sin(D),R+.359*Math.cos(D),.056,2697514)}}M(_(S*.881),.897,y(-.26),.038,.042,2.925,ae),M(_(S*.907),.303,y(-.02),.055,.081,2.102,2434603),T(S,.846,.877,-.31,.718,m,-.39,.091,1449252),T(S,.801,.908,.913,.654,m,.126,.076,e[x],21),T(S,.804,.953,g?-1.871:-1.638,.632,m,v,.103,e[x],21),T(S,.689,m,-.951,.689,m,.159,.058,e[x],21);for(let R of[-.305,.914])T(S,.925,.359,R,.902,.874,R,.012,3027255);for(let R of[-.96,-.037])M(_(S*.916),.789,y(R),.045,.032,.197,ae);M(_(S*.974),1.004,y(.669),.222,.1,.146,e[x],21),M(_(S*.973),1.064,y(.662),.224,.045,.151,G,4),M(_(S*.974),1.004,y(.592),.202,.084,.021,ae,6);for(let[R,w]of[[2.143,12174541],[-2.145,10295069]]){let b=R>0?R-.037:R+.028,D=R>0?.681:.751;T(S,.409,D,R,.795,D+.071,b,.14,w,R>0?6:0),T(S,.743,D+.074,b,.847,D+.099,b-Math.sign(R)*.154,.104,w),T(S,.417,D+.027,R+Math.sign(R)*.079,.749,D+.084,b+Math.sign(R)*.079,.025,R>0?15790567:16143164)}M(_(S*.612),.399,y(2.163),.194,.063,.07,2700349),T(S,.152,.94,1.194,.729,.937,1.942,.018,15922943,4),T(S,.824,.93,1.042,.74,m,.133,.021,ae,6)}M(u,.344,y(-2.163),1.523,.086,.089,2566185),M(u,.697,y(-2.176),.891,.033,.037,ae),M(u,.569,y(2.184),.811,.304,.073,2566185);for(let S=-1;S<=1;S++)M(u,.582+.092*S,y(2.233),.747,.019,.041,ae);for(let S of[2.262,-2.201])M(u,.524,y(S),.437,.126,.03,2905730);ie(u,h,1.892,4.429);for(let S of[0,1.223,-1.223])Et.push([u,h+S,1.141])}}let a=ld([[.166,.796,-2.053,2.064,.219],[.338,.921,-2.17,2.172,.28],[.546,.927,-2.187,2.196,.329],[.671,.913,-2.165,2.176,.348],[.791,.913,-2.098,2.151,.294,.018],[.936,.858,-2.014,2.024,.332,.031]]);o.forEach((l,c)=>{l.length&&Ln(a,l,e[c],21)});for(let l of[!0,!1]){let c=l?n:t,h=l?1.571:1.393,u=l?-1.661:-1.009;c.length&&(Ln(ld([[.876,.866,l?-1.956:-1.766,1.059,.231],[h-.072,.735,u-.093,.278,.272],[h,.702,u,.146,.279]]),c,1581356,22),Ln(ld([[h-.023,.727,u-.083,.225,.175],[h+.049,.673,u+.021,.113,.234],[h+.106,.511,u+.079,.032,.225]]),c,G,4))}Ln(ld([[.934,.84,-1.974,2.019,.276,.031],[.989,.768,-1.943,1.919,.324,.04]]),[...t,...n],G,4),Ln(new ne.CylinderGeometry(.332,.332,.238,24).rotateZ(Math.PI/2),i,1842979),Ln(new ne.CylinderGeometry(.22,.22,.024,20).rotateZ(Math.PI/2),r,3817540),Ln(M5(),r,12566458,6),Ln(new ne.TorusGeometry(.216,.017,5,18).rotateY(Math.PI/2),r,ae,6)}var _x=St(()=>{Re();xn();kt()});function b5(s,e,t,n){let i=Math.cos(t),r=-Math.sin(t),o=(x,g=0)=>[s+i*x-r*g,e+r*x+i*g],a=vx[n%vx.length];function l(x,g,m,v,_,y=a,T=0,S=T){let[C,R]=o(x,T),[w,b]=o(m,S);De(C,g,R,w,v,b,_,y)}function c(x,g,m,v,_,y,T=0){let[S,C]=o(x);M(S,g,C,m,v,_,y,T,t)}let h=n%3===0,u=h?.247:.325;for(let x of[-.556,.556]){let[g,m]=o(x);jf(g,u,m,u*1.96,ph,t),jf(g,u,m,u*1.821,ro,t);for(let v=0;v<6;v++){let _=Math.PI*v/6,y=Math.cos(_)*u*.91,T=Math.sin(_)*u*.91;l(x-y,u-T,x+y,u+T,.012,ae)}l(x,u,x,u,.072,ro,-.096,.096);for(let v of[-1,1])l(x,u,x>0?.387:-.17,.744,.031,a,.059*v,.029*v),l(x,u,0,.274,.029,a,.059*v,0);h&&li(g,.466,m,.644,.157,.385,a,11)}h?(c(-.284,.526,.677,.397,.41,a,11),c(.075,.248,.746,.103,.395,Un),c(.045,.313,.525,.047,.384,G,4),c(.458,.69,.263,.495,.398,a,11),c(.52,.889,.177,.125,.327,ae)):(l(-.17,.818,-.017,.277,.043),l(-.15,.666,.401,.72,.045),l(-.142,.684,.395,.743,.019,G),l(-.002,.281,.391,.587,.049),l(-.011,.272,0,.277,.039,ph,-.165,.165),jf(s,.274,e,.216,ro,t),c(-.591,.747,.37,.051,.218,Un),c(-.59,.788,.39,.031,.219,G,4),l(-.54,.371,-.571,.716,.011,Un));let f=h?-.246:-.174,d=h?.676:.322,p=h?.414:.186;if(c(f,.817,d,.103,p,ph),c(f,.883,d,.049,p,G,4),l(.555,u,.339,1.152,.041,ro),l(.337,1.15,.337,1.15,.046,Un,-.343,.343),l(.337,1.178,.337,1.178,.022,G,-.316,.316),n%2===0){c(.645,.831,.363,.091,.385,Un);for(let x=-2;x<=2;x++)for(let g of[-1,1])l(.485+x*.079,.836,.485+x*.079,1.044,.015,ro,.183*g,.207*g);for(let x of[-1,1])l(.485,1.04,.804,1.04,.023,ph,.21*x),l(.645+.162*x,1.045,.645+.162*x,1.045,.027,ro,-.21,.21);c(.645,1.001,.311,.129,.391,G,4)}l(-.102,.353,-.261,.015,.026,ph,0,.24),Et.push([s,e,1.114])}function S5(s,e,t,n=!1){let i=t*.94+.67;for(let r=0;r<t;r++){if(cd()<.145)continue;let o=s+(r-(t-1)/2)*.94,a=e+cd()*.391-.19;b5(o,a,1.293+cd()*.552,Math.floor(cd()*18))}M(s,.149,e-.73,i,.089,.092,ae);for(let r=-1;r<=1;r++){let o=s+r*(i/2-.19);Me(o,.248,e-.73,.09,.498,ro),n&&(Me(o,1.437,e-1.229,.103,2.874,ae),De(o,1.879,e-1.224,o,2.966,e+.918,.083,ae))}if(n){M(s,2.948,e,i+.317,.181,3.14,6583424,6),M(s,3.117,e,i+.361,.162,3.212,G,4);for(let r=-1;r<=1;r++)M(s,2.803,e+r*1.393,i+.33,.138,.116,ae)}ie(s,e,i,2.184)}function yx(){for(let[s,e,t,n]of[[222.8,399.53,6],[298,319.63,11,!0],[248,318.361,9,!0],[541,451,9],[575,451,12],[589,451,7],[611,450.84,6],[413,326.73,7],[480,324.82,9],[575,857.2,9],[632,856.64,6],[474.7,677.25,6],[225.22,677.25,6],[178.41,613.83,7],[396.4,282.62,6],[436.36,849.22,8],[692.54,570.22,6],[721.45,468.18,7]])S5(s,e,t,n)}var ph,ro,vx,cd,Mx=St(()=>{Re();xn();kt();ph=2697258,ro=7895157,vx=[3294804,4406079,9655624,3699083,13025206,3753536,7627595,15382104],cd=ln(372584)});function ct(s,e,t=9,n=fn){let i=t*(n===fn?.65:n===Fn?.87:n===oo?1.01:1.37);if(n.push([s,e,i,t,Je()]),Et.push([s,e,i*.62]),n!==bi){let r=t*.031;ie(s,e,Math.max(.22,r),Math.max(.22,r))}}function mh(s,e,t=1,n=5.45){let i=s+t*.86;Me(s,.26,e,.33,.52,Li),Me(s,.67,e,.21,.34,Li),Me(s,n/2,e,.115,n,Li),Me(s,n-.32,e,.17,.09,12357716),De(s-t*.18,n-.83,e,i,n-.34,e,.107,Li),M(i,n-.31,e,1.29,.125,.38,Li),M(i,n-.226,e,1.34,.064,.415,G,4),M(i,n-.41,e,1.07,.11,.315,At,3),M(s,n+.085,e,.21,.24,.21,ae),Mt.push([i,n-.51,e,4.36]),Et.push([s,e,.78]),ie(s,e,.17,.17)}function gh(s,e){Me(s,1.64,e,.096,3.24,Li),Me(s,.31,e,.23,.62,Li),Me(s,3.16,e,.38,.12,Li),Me(s,3.54,e,.29,.7,At,3),Me(s,3.91,e,.61,.087,Li),y2(s,4.045,e,.68,.23,G,4);for(let t=0;t<4;t++)Me(s+Math.sin(t*1.57)*.17,3.56,e+Math.cos(t*1.57)*.17,.025,.68,Li);Mt.push([s,3.51,e,4.86]),Et.push([s,e,.67]),ie(s,e,.24,.24)}function bx(s,e,t){for(let n of[-.72,.72])M(s,.26,e+n,.46,.46,.091,Li),M(s+t*.22,.76,e+n,.077,.68,.062,Li);for(let n=0;n<5;n++)M(s-.221+n*.11,.53,e,.094,.07,2.02,9918521);for(let n=0;n<3;n++)M(s+t*.224,.69+n*.15,e,.094,.114,2.02,9918521);M(s,.592,e,.48,.064,2.04,G,4),M(s+t*.22,1.089,e,.15,.08,2.05,G,4),Et.push([s,e,1.54]),ie(s,e,.55,2.02)}function Sx(){for(let e of[-1,1]){let t=n=>350+e*n;for(let n=0;n<20;n++){let i=594+n*10.35;if(!(Math.abs(i-ve)<6.9)){ct(t(22.65),i,8+Je()*3.34,oo),ct(t(43+Je()*1.1),i-1.56,7.4+Je()*4.16,fn),ct(t(50+Je()*2),i+1.82,10+Je()*4.5,Fn),n%2===0?mh(t(41.6),i-3,-e):n!==5&&bx(t(27.9),i,e),n%3===0&&gh(t(28),i+1.6);for(let r=0;r<5;r++)ct(t(42.6),i+r*1.78,1.46+1.1*Je(),bi)}}for(let n=0;n<6;n++)ct(t(11.2+n*1.86),861+4*Je(),.66+Je()*.32,bi),ct(t(42.5),823+14*n,10.5+Je()*2.8,Fn),ct(t(48.4),819+14*n,7+Je()*5,fn),ct(t(23+Je()*3),814+7*n,6+Je()*3,fn);for(let n of[843,876,897])mh(t(n>890?24:29.4),n,e,6.2);for(let n of[31.1,36.5,41.9])ct(t(n),912+(n-24)*.38,7+Je()*5,fn),ct(t(n+1.2),918+(n-24)*.71,12+Je()*3.3,Fn);for(let n=0;n<17;n++)ct(t(8.94+n*.8),875+Je()*1.64,1.36+Je()*.92,bi),ct(t(15.4),835+n*1.4,1.33,bi);gh(t(29.8),911.6),gh(t(19),884),mh(t(9.85),882.45,-e,6.15);for(let n=0;n<7;n++)(e<0||n===0||n>4)&&ct(t(64+Je()*2),514+9*n,6.5+Je()*4,n%2?fn:Fn),n%2===0&&mh(t(60),513+9*n,-e);for(let n=0;n<5;n++)ct(t(42+n*7.6),579+2.5*Je(),7.6+Je()*5.1,n%2?fn:Fn),ct(t(20+n*2.18),580.87+2.2*Je(),3.2+Je()*2.59,fn);for(let n=0;n<22;n++)(e<0||n>10)&&ct(t(60),524+2.06*n,1.45+Je()*.29,bi);for(let n=0;n<3;n++)(e<0||n===2)&&bx(t(57),529+14*n,e);for(let n=0;n<5;n++)ct(t(42),566.74+n*2.91,1.64+Je()*1.13,bi)}for(let e of[-1,1]){ct(590+e*13.29,309.42,10.74,oo),ct(590+e*32.63,309.865,9.674,oo),ct(275+e*19.403,315.23,8.273,Fn);for(let t=0;t<4;t++)ct(275+e*(21.325+7.288*t),313.329,5.62+Je()*2.852,fn),ct(554+e*(10.61+t*6.815),538.95,5.245+Je()*2.187,fn),ct(554+e*(10.36+t*11.37),554.429,5.968+Je()*1.16,Fn);for(let[t,n]of[[490.5,675],[209.5,675],[702,570],[702,466]]){for(let i=0;i<6;i++)ct(t+e*(7.34+i*.94),n+1.449,1.23+Je()*.213,bi);ct(t+e*9.58,n+1.967,6.127+Je(),fn)}ct(244+e*7.869,397.71,6.516,oo);for(let t=0;t<8;t++)ct(244+e*(9.41+1.21*t),397.135,.915+Je()*.423,bi)}for(let e=0;e<4;e++){let t=194.61+e*44;for(let n of[401,483])for(let i of[-1,1]){ct(n+i*22,t,6+Je()*2.511,Fn);for(let r=0;r<6;r++)ct(n+i*(6.86+1.32*r),t-3.127,1.072+Je()*.18,bi)}}for(let e of[798,845,892])for(let t of[560,669])for(let n of[-1,1]){ct(t+n*10.06,e+8.99,7.134+Je()*1.86,fn);for(let i=0;i<7;i++)ct(t+n*(7.2+i*1.262),e+9.36,1.31+Je()*.234,bi)}for(let e of[-1,1]){for(let t=0;t<6;t++)ct(614.5+e*7.936,824+7.661*t,6.031+Je()*1.916,Fn);for(let t=0;t<3;t++)ct(646.021,414+e*(10.3+t*14.82),5.768+Je(),Fn);gh(614.5+e*6.621,842.5+e*4.809)}let s=(e,t)=>{for(let[n,i]of qi)for(let r=1;r<i.length;r++){let[o,a]=i[r-1],l=i[r][0]-o,c=i[r][1]-a,h=Math.max(0,Math.min(1,((e-o)*l+(t-a)*c)/(l*l+c*c)));if((e-o-l*h)**2+(t-a-c*h)**2<(n/2+1.6)**2)return!0}return!1};for(let e=0;e<2200;e++){let t=52+Je()*687,n=48+Je()*850;t>278&&t<429&&n>490||t<205&&n<389||t<392&&n<147||t>565&&n>620&&n<777||t>643&&n>478&&n<578||!Mi(t,n)||s(t,n)||Math.hypot(t-210,n-480)<27||Math.abs(t-210)<23&&n>502&&n<525||t>447&&t<679&&n>444&&n<568||Math.hypot(t-658,n-337)<23||t>598&&t<630&&n>811&&n<878||Math.abs(t-590)<22&&n>299&&n<338||Math.abs(t-564)<39&&n>444&&n<479||Hn.some(([,i,r,o,a])=>{let l=o-i,c=a-r,h=t-i,u=n-r,f=Math.min(1,Math.max(0,(l*h+c*u)/(l*l+c*c)));return(h-f*l)**2+(u-f*c)**2<Math.max(22,88-115*f)})||to.some(([i,r,o,a])=>Math.abs(t-i)<o/2+4.85&&Math.abs(n-r)<a/2+4.85)||t>315&&t<440&&n>363&&n<420||ct(t,n,5+Je()*7.27,Je()<.38?fn:Fn)}for(let[e,t]of qi)if(!(e<8))for(let n=1;n<t.length;n++){let[i,r]=t[n-1],o=t[n][0]-i,a=t[n][1]-r,l=Math.hypot(o,a);for(let c=16;c<l;c+=21.5){let h=i+o*c/l+a*(e/2+.52)/l,u=r+a*c/l-o*(e/2+.52)/l;h>281&&h<433&&u>469||!Mi(h,u)||mh(h,u,a>0?-1:1)}}for(let e=218;e<=414;e+=7.84)ct(e,49.2,6.5+Je()*3.12,Fn),e<316&&ct(e,53.6,.948+Je()*.2,bi);for(let e=0;e<8;e++)ct(209,66+e*9.65,6.4+Je()*3,fn);for(let e=0;e<65;e++){let t=59+e*10.6;Math.abs(t-350)>49&&ct(t,915+Je()*7,7+Je()*9,e%3===0?fn:Fn),ct(t,31,8+Je()*6,fn),ct(47+Je()*10,105+e*11.6,9+Je()*7,e%2?fn:Fn)}for(let[e,t,n,i]of[[362,890,"\u9038\u592B\u56FE\u4E66\u9986","\u82F1\u96C4\u5E7F\u573A"],[379,ve+7,"\u5F18\u793C\u697C","\u82F1\u96C4\u5E7F\u573A"],[316,584,"\u9038\u592B\u56FE\u4E66\u9986","\u827A\u672F\u697C"],[217,341,"\u6587\u534E\u82D1","\u7530\u5F84\u573A"],[463,480,"\u5F18\u667A\u697C","\u51E4\u51F0\u9910\u5385"],[322,807,"\u5415\u5B50\u6865","\u5357\u95E8"]]){M(e,1.44,t,.16,2.88,.13,Un);for(let r=0;r<2;r++)M(e,2.5-r*.46,t,2.26,.41,.11,2442578),M(e,2.73-r*.46,t,2.35,.062,.12,G,4),ht((r?i:n)+" \u2191",e,2.51-r*.46,t+.064,1.86,.338,"#ffffff",{font:"Microsoft YaHei",shadow:!1});ie(e,t,.2,.2)}for(let e of[-1,1]){ct(350+e*22.89,ve+6.61,10.54,oo);for(let[t,n]of[[22.91,ve-4.18],[22.91,ve+4.38]])gh(350+e*t,n)}return R2(fn,Fn,oo,bi)}var fn,Fn,oo,bi,Je,Li,wx=St(()=>{Re();Da();xn();kt();fn=[],Fn=[],oo=[],bi=[],Je=ln(61824);Li=3358023});function Tx(s){let[,e,t,n,i,r]=Hn[s];Object.assign(Ee,{x:e,z:t,yaw:Math.atan2(n-e,t-i),pitch:r*Math.PI/180,fly:!1,zoom:1,y:Ii(e,t)+1.66})}async function Ex(s){let e=new ne.WebGLRenderer({canvas:s,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.setClearColor(12768228),await Um(e);let t=new ne.Vector2;i2(),z2();let n=Zm(),i=Ym();k2(),hx(),ux(),mx(),xx(),Qf(),yx();let r=Qf(),o=Sx();Qf(),g2(Mt),X2(),S2();let a=q2(),l=b2(),c=M2(Mt),h=A2(),u=dx(e,cn,ut,Gn),f=window.snowView.mobile,d=!!window.snowCompact,p=!!window.fixedHD,x=[1,.85,.71,.6],g=0,m=0,v=0,_=0,y=0,T=0,S=0,C=0;function R(){let B=s.clientWidth||innerWidth,V=s.clientHeight||innerHeight,q=Math.min(devicePixelRatio,d?1.39:f?p?3:2.35:1.65,Math.sqrt((d?105e4:f&&!p?205e4:285e4)/(B*V))),fe=Math.max(Math.min(1,q),q*x[g]);m===B&&v===V&&_===fe||(m=B,v=V,_=fe,ut.aspect=B/V,ut.fov=lt(2*Math.atan(Math.tan(47*Math.PI/360)*1.76/ut.aspect)*180/Math.PI,44,82),ut.updateProjectionMatrix(),e.setDrawingBufferSize(B,V,fe),e.getDrawingBufferSize(t),u.resize(t.x,t.y,d),l.m.uniforms.size.value=t.y*.86,c.uniforms.size.value=t.y*.92,y=T=S=C=0)}function w(B){!f||d||B===p||(p=B,g=y=T=S=C=0,R())}function b(B){if(!f||d||p)return;let V=B-y;if(y=B,V>1e3||V<=0){T=S=C=0;return}if(T+=Math.min(V,150),S++,T<2600)return;let H=1e3*S/T;T=S=0,C=H>=47?C+1:0,H<23&&g<x.length-1?(g++,R()):C>=3&&g>0&&(g--,R())}R(),addEventListener("resize",R),window.ResizeObserver&&new ResizeObserver(R).observe(s);let D=2;function N(B){D=B,Gn.flake.value=B*.55}function k(B,V=0){let H=Ee;Gn.clock.value=B,ut.zoom!==H.zoom&&(ut.zoom=H.zoom,ut.updateProjectionMatrix()),ut.position.set(H.x,H.y+V,H.z),ut.rotation.set(H.pitch,-H.yaw,0,"YXZ");for(let te of r){let q=te.boundingSphere;te.visible=q.center.distanceToSquared(ut.position)<(178+q.radius)**2}_2(),o(),h(B),l.set(0),i(e,B),n(e),l.set([0,17300,66300,162e3][D]),u.draw()}return{engine:e,draw:k,resize:R,observe:b,setFixed:w,density:N,weather:km,prints:a}}var Ee,Ax=St(()=>{Re();xn();kt();V2();Y2();fx();px();$f();gx();Vm();_x();Mx();wx();Ee={x:350,z:943,y:1.66,yaw:0,pitch:.15,fly:!1,alt:68,zoom:1}});function e0(){let s,e,t,n,i,r=!1,o=-1,a=0,l=0,c=0;async function h(d){{let g=await fetch(localMedia[d]);if(!g.ok)throw new Error("\u97F3\u6548\u6682\u65F6\u65E0\u6CD5\u4E0B\u8F7D");return s.decodeAudioData(await g.arrayBuffer())}let p=atob(localMedia[d].split(",")[1]),x=new Uint8Array(p.length);for(let g=0;g<p.length;g++)x[g]=p.charCodeAt(g);return s.decodeAudioData(x.buffer)}async function u(){s=new AudioContext,e=s.createGain(),e.gain.value=0,e.connect(s.destination),t=s.createGain(),t.gain.value=.18,n=s.createBiquadFilter(),n.type="lowpass",n.frequency.value=5600,n.connect(t).connect(e);let[d,p]=await Promise.all([h("trees"),h("steps")]);i=p;let x=s.createBufferSource();x.buffer=d,x.loop=!0,x.connect(n),x.start(0)}function f(){s&&e.gain.setTargetAtTime(r&&!document.hidden?.81:0,s.currentTime,.135)}return document.addEventListener("visibilitychange",f),{async toggle(){if(!s)try{await u()}catch(d){throw s&&await s.close().catch(()=>{}),s=null,d}return s.state==="suspended"&&await s.resume(),r=!r,f(),r},update(d,p){if(!s||!r||s.currentTime<c)return;c=s.currentTime+.052,l=d.fly?0:lt(Math.min(501.19-d.z,13.13-Math.abs(d.x-350),d.z-482)*.69);let x=d.fly?lt((d.y-12)/95):0,g=lt(p/3);t.gain.setTargetAtTime((.133+.069*g+.088*x)*(1-.916*l),s.currentTime,.235),n.frequency.setTargetAtTime(5200-4680*l,s.currentTime,.22)},step(d,p){if(!r||!i)return;let x=Math.floor(6*Math.random());x===o&&(x=(x+1)%6),o=x;let g=Math.abs(d.z-ve)<2.5&&d.x>=327&&d.x<=373,m=l>.39||Math.abs(d.x-350)<14.699&&d.z>482.7&&d.z<514.94,v=x+(m?12:g?6:0),_=s.createBufferSource(),y=s.createGain(),T=s.createStereoPanner();T.pan.value=a++%2===0?.132:-.132;let S=(p?1.124:.956)+.116*Math.random();if(_.playbackRate.value=S,_.buffer=i,y.gain.value=(p?.354:.271)*(m?.846:.943),m&&l>.15){let C=s.createDelay(),R=s.createGain();C.delayTime.value=.096,R.gain.value=.103*l,C.connect(R).connect(e),y.connect(C)}_.connect(y).connect(T).connect(e),_.start(0,v*.6,.566)},ready:()=>!!i}}var Cx=St(()=>{Re();kt()});function n0([s,e]){let t=lo[lo.length-1];t&&(Us+=Math.hypot(s-t[0],e-t[1])),lo.push([s,e,Us])}function Rx(s,e){let t=Math.min(.302,4.592/Math.hypot(e[0]-s[0],e[1]-s[1]));return[Bt(s[0],e[0],t),Bt(s[1],e[1],t)]}function t0(s){let e=1,t=lo.length-1;for(s=lt(s,0,Us);e<t;){let h=e+t>>1;lo[h][2]<s?e=h+1:t=h}let[n,i,r]=lo[e],[o,a,l]=lo[e-1],c=(s-l)/(r-l);return[Bt(o,n,c),Bt(a,i,c)]}function Px(s){let[e,t]=t0(s),n=5.826;return t>898&&(n=Bt(2.883,4.548,Zn(s/21))),t>ve-7&&t<ve+16&&(n=Bt(2.824,4.626,Zn(Math.abs(e-350)/36))),t<594&&(n=Bt(3.34,5.632,Zn((t-536)/56))),t<528&&(n=Bt(1.624,3.37,Zn((t-514)/14))),t<503&&(n=1.39),n*Bt(.32,1,Zn((Us-s)/2.42))}function Ix(s,e,t){let[n,i]=t0(e),[r,o]=t0(e+7.33),a=.015,l=Math.atan2(r-n,i-o),c="\u4ECE\u5357\u95E8\u5165\u6821";if(i>906)a=Bt(.134,.035,Zn((e-6)/34.47));else if(i>ve+13){if(c=i>804?"\u7ED5\u8FC7\u6821\u540D\u77F3":"\u6CBF\u5927\u660E\u6E56\u897F\u5CB8\u5411\u5317",i>873){let h=Zn((905-i)/7)*(1-Zn((899-i)/15));l+=h*.836*xh(Math.atan2(349.63-n,i-878),l),a-=h*.052}l+=.373*Math.sin(lt((794-i)/(781-ve))*Math.PI)}else if(i>ve-8&&n<385){c=n<341?"\u8D70\u4E0A\u5415\u5B50\u6865":n<364?"\u4ECE\u6865\u4E0A\u671B\u5411\u56FE\u4E66\u9986":"\u524D\u5F80\u82F1\u96C4\u5E7F\u573A";let h=Zn((n-328)/19)*(1-Zn((n-353)/18));l+=h*xh(Math.atan2(350-n,i-492),l),a=Bt(.016,.023,h)}else if(i>591)c="\u524D\u5F80\u82F1\u96C4\u5E7F\u573A",l+=xh(Math.atan2(350-n,i-509),l)*Zn((ve-9-i)/52)*.47;else if(i>523)c="\u8D70\u8FC7\u82F1\u96C4\u5E7F\u573A",l+=xh(Math.atan2(350-n,i-494),l)*Zn((584-i)/28),a=Bt(.042,.182,Zn((588-i)/27));else{l=0,c=i>502?"\u8D70\u4E0A\u56FE\u4E66\u9986\u53F0\u9636":"\u8D70\u8FDB\u56FE\u4E66\u9986\u4E8C\u697C";let h=Zn((523-i)/8);a=Bt(.174,.275,h)*(1-Zn((515-i)/10.3))+.013*h}return s.yaw+=xh(l,s.yaw)*(1-Math.exp(-t*2.342)),s.pitch+=(a-s.pitch)*(1-Math.exp(-t*2.097)),s.x=n,s.z=i,c}function Dx(s,e,t){let n=s.fly?Om:Mi;n(s.x+e,s.z)&&(s.x+=e),n(s.x,s.z+t)&&(s.z+=t)}function Lx(s){if(!Mi(s.x,s.z)){for(let e=1;e<=99;e++)for(let t=0;t<48;t++){let n=t*Math.PI/24,i=s.x+Math.sin(n)*e,r=s.z+Math.cos(n)*e;if(Mi(i,r)){s.x=i,s.z=r;return}}s.x=350,s.z=943}}var ao,lo,Us,xh,Zn,Ux=St(()=>{Re();kt();Cx();ao=[[Hn[0][1],Hn[0][2]],[352.58,909],[352.57,901],[344,896],[323,884],[315,873],[315,ve+18],[315,ve+7],[319,ve],[350,ve-1.38],[381,ve],[385,ve-6],[385,593],[385,578],[373,573],[350,566],[336,560],[334,544],[339,533],[350,524],[350,520],[350,503.5],[350,495.73]],lo=[],Us=0;n0(ao[0]);for(let s=1;s+1<ao.length;s++){let e=ao[s],t=Rx(e,ao[s-1]),n=Rx(e,ao[s+1]);for(let i=0;i<=12;i++){let r=i/12;n0(e.map((o,a)=>Bt(Bt(t[a],o,r),Bt(o,n[a],r),r)))}}n0(ao[ao.length-1]);xh=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e)),Zn=s=>lt(s)**2*(3-2*lt(s))});function co(s){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+w5[s]+'" '+(["play","pause"].includes(s)?'style="fill:currentColor"':"")+"/></svg>"}function Ox(){document.querySelectorAll("[data-icon]").forEach(s=>s.innerHTML=co(s.dataset.icon))}function Jn(s,e=2600){let t=Se("#notice");t.textContent=s,t.hidden=!1,clearTimeout(Nx),Nx=setTimeout(()=>t.hidden=!0,e)}function hd(s){let e=1/0,t=0;return Hn.forEach(([,n,i,,,,r,o],a)=>{let l=Math.min(Math.hypot(n-s.x,i-s.z),Math.hypot(r-s.x,o-s.z));l<e&&(e=l,t=a)}),Math.abs(s.x-350)<13.87&&s.z>500.3&&s.z<515.4?[21,"\u56FE\u4E66\u9986\u53F0\u9636"]:Math.abs(s.x-350)<28&&s.z>=796&&s.z<811?[20,"\u5927\u660E\u6E56\u5357\u5CB8"]:Math.abs(s.x-350)<19&&s.z>=870&&s.z<900?[22,"\u6821\u540D\u77F3"]:s.x>=388&&s.x<447&&Math.abs(s.z-534)<18?[19,"\u5F18\u4FE1\u697C"]:Math.hypot(s.x-210,s.z-480)<55?[23,"\u897F\u4FA7\u73AF\u5ECA"]:s.x>311&&s.x<389&&s.z>587&&s.z<798?[1,Math.abs(s.z-ve)<10?"\u5415\u5B50\u6865":"\u5927\u660E\u6E56"]:s.x>337&&s.x<363&&s.z<500.24&&s.z>483?[17,"\u56FE\u4E66\u9986\u95E8\u5385 \xB7 \u793A\u610F"]:s.x>303&&s.x<413&&s.z<513&&s.z>456?[3,"\u9038\u592B\u56FE\u4E66\u9986"]:s.x>298&&s.x<416&&s.z>513&&s.z<584?[2,"\u82F1\u96C4\u5E7F\u573A"]:s.x>453&&s.x<650&&s.z>=453&&s.z<562?[13,"\u5F18\u535A\u697C\u524D\u8349\u576A"]:s.x>598&&s.x<630&&s.z>815&&s.z<870?[12,"\u6587\u8FBE\u82D1\u7FBD\u6BDB\u7403\u573A"]:s.z>165&&s.z<244&&s.x>=207&&s.x<=337?[9,"\u6587\u534E\u82D1"]:s.x<191&&s.z<245?[7,"\u5851\u80F6\u7530\u5F84\u573A"]:s.x>205&&s.x<314&&s.z<146?[18,"\u5317\u7BEE\u7403\u573A"]:s.x<125&&s.z>248&&s.z<390?[7,"\u7EFC\u5408\u8BAD\u7EC3\u9986"]:s.x<191&&s.x>=125&&s.z>313&&s.z<367?[7,"\u4E94\u4EBA\u5236\u8DB3\u7403\u573A"]:s.x>303&&s.x<396&&s.z>871?[0,"\u5357\u95E8"]:[t,e>93?"\u6821\u56ED\u73AF\u8DEF":Hn[t][0]]}function T5(){let s=document.createElement("canvas");s.width=1720,s.height=2040;let e=s.getContext("2d");e.scale(2,2),e.translate(40,20),e.fillStyle="#d4dfe5",e.fillRect(-40,-20,860,1020);function t(n,i,r,o){e.beginPath(),n.forEach(([a,l])=>e.lineTo(a,l)),o&&(e.closePath(),e.fillStyle=o,e.fill()),e.lineWidth=i,e.strokeStyle=r,e.stroke()}e.lineCap=e.lineJoin="round",t([[475,-30],[487,26],[617,138],[761,213],[807,378],[778,952]],24,"#98b9ce"),t([[-40,945],[820,945]],22,"#f5f7fa"),t([[31,34],[99,927]],15,"#f5f7fa"),t(Ca,3,"#a0babb","#d6e5e0"),e.save(),e.clip(),e.fillStyle="#f7f8f7",e.fillRect(273,485,157,84),e.fillRect(304,882,93,76),e.fillStyle="#87b9d5",e.fillRect(328,588,44,208);for(let[n,i]of qi)t(i,n+2,"#ffffff");for(let[n,i,r,o]of to)r<9||o<4||(e.fillStyle="#93a8b2",e.fillRect(n-r/2,i-o/2+2,r,o),e.fillStyle="#b5c3cd",e.fillRect(n-r/2,i-o/2,r,o));e.fillStyle="#f5f7f8";for(let[n,i,r]of[[509,506,11.6],[597,499,6.1]])e.beginPath(),e.arc(n,i,r,0,ft),e.fill();e.fillStyle="#86aa95",e.beginPath(),e.arc(658,337,12.9,0,ft),e.fill(),e.fillRect(610,834,9,17),e.fillStyle="#7898a7",e.fillRect(294,461,112,39),e.fillStyle="#a2c4b8",e.beginPath(),e.roundRect(92,66,92,178,46),e.fill(),e.strokeStyle="#be8071",e.lineWidth=10,e.stroke(),e.strokeStyle="#fff",e.lineWidth=1.6,e.strokeRect(108,101,60,108);for(let n=0;n<11;n++)e.fillStyle="#95b5ba",e.fillRect(609+n%3*40,633+33*Math.floor(n/3),16,28);e.fillStyle="#92bb9f",e.fillRect(136,319,30,48),e.strokeStyle="#eaf4ef",e.strokeRect(140,323,22,40),e.fillStyle="#849499";for(let n=0;n<9;n++)e.fillRect(216+n%5*19,64+36*Math.floor(n/5),16,28);return e.restore(),e.fillStyle="#647b8e",e.font="500 21px Microsoft YaHei",e.textAlign="center",e.fillText("\u5B66\u3000\u9662\u3000\u8DEF",529,952),e.fillStyle="#344f67",e.font="600 22px Microsoft YaHei",e.fillText("\u5317",699,49),t([[688,94],[699,60],[710,94],[699,86]],1,"#344f67","#344f67"),s}function Fx(s,e,t,n,i){s.save(),s.translate(e,t),s.rotate(i),s.beginPath(),s.moveTo(0,-n*3.2),s.lineTo(2.2*n,-n*2.2),s.lineTo(0,0),s.lineTo(-2.2*n,-n*2.2),s.closePath(),s.fillStyle="#ab352825",s.fill(),s.beginPath(),s.moveTo(0,-1.25*n),s.lineTo(.81*n,.99*n),s.lineTo(0,.65*n),s.lineTo(-.81*n,.99*n),s.closePath(),s.fillStyle="#b7372e",s.lineWidth=.19*n,s.strokeStyle="#fff",s.lineJoin="round",s.fill(),s.stroke(),s.restore()}function Bx(s,e){let t=T5(),n=Se("#mini").getContext("2d"),i=Se("#plan").getContext("2d"),r=[];Hn.forEach(([u,,,,,,f,d,p],x)=>{let g=document.createElement("button"),m=document.createElement("button");g.textContent=x===17?"\u4E8C\u697C\u95E8\u5385":u,g.title=m.title=p;let v={2:[0,9],3:[0,-8],7:[-9,22],8:[-4,6],18:[-19,3],10:[11,4],11:[3,34],14:[-13,-16],16:[31,-14],17:[201,36],19:[47,49],20:[0,-6],21:[-163,35],22:[-137,-4],23:[-14,-28]};v[x]&&(f+=v[x][0],d+=v[x][1]),x===17&&g.classList.add("interior"),g.dataset.number=m.dataset.number=x+1,g.setAttribute("aria-label",u);let _={8:[271,274],13:[532,416],14:[509,653],17:[588,515],19:[472,544],21:[187,564],23:[190,470]};if(g.style.left=(f+40)/8.6+"%",g.style.top=(d+20)/10.2+"%",_[x]){let[y,T]=_[x];g.style.setProperty("--compact-x",(y+40)/8.6+"%"),g.style.setProperty("--compact-z",(T+20)/10.2+"%"),g.classList.add("adjusted")}m.innerHTML=u+co("right"),m.onclick=g.onclick=()=>{Se("#maps").close(),e(x)},Se("#pins").appendChild(g),Se("#places").appendChild(m),r.push([m,g])});function o(){let[u]=hd(s);r.forEach((f,d)=>f.forEach(p=>p.classList.toggle("sel",u===d))),i.drawImage(t,0,0,860,1020),Fx(i,s.x+40,s.z+20,18,s.yaw),Se("#maps").showModal(),r[u][0].scrollIntoView({block:"nearest"}),Se("#maps .close").focus()}let a=Se("#radar"),l=null,c;a.onpointerdown=u=>{l=u.pointerType==="touch"?[u.clientX,u.clientY]:null},a.onpointerup=u=>{l&&Math.hypot(u.clientX-l[0],u.clientY-l[1])<9&&(clearTimeout(c),c=setTimeout(()=>{document.querySelector("dialog[open]")||o()},115)),l=null},a.onclick=()=>{clearTimeout(c),Se("#maps").open||o()};function h(){let[u,f]=hd(s);s.fly&&(f="\u6821\u56ED\u4E0A\u7A7A"),Se("#area").textContent!==f&&(Se("#area").textContent=f);let d=s.fly?330:114;n.fillStyle="#dce7ed",n.fillRect(0,0,344,344),n.drawImage(t,(s.x+40-d)*2,(s.z+20-d)*2,d*4,d*4,0,0,344,344),Fx(n,172,172,24,s.yaw)}return h(),{mapView:o,update:h}}var Se,w5,Nx,zx=St(()=>{Re();kt();Se=s=>document.querySelector(s),w5={pin:"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0",snow:"M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-.8-4M20 14l-4 1 .8 4M4 14l4 1-.8 4M20 10l-4-1 .8-4",down:"M5 9l7 7 7-7",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",sound:"M3 9h4l5-4v14l-5-4H3ZM16 9a5 5 0 0 1 0 6M19 6a9 9 0 0 1 0 12",full:"M9 4H4v5M15 4h5v5M4 15v5h5M15 20h5v-5",shrink:"M4 9h5V4M20 9h-5V4M9 20v-5H4M15 20v-5h5",camera:"M4 7h3l1.7-3h6.6L17 7h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0",help:"M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14M12 17h.01",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16M15 5v16",mouse:"M6 9a6 6 0 1 1 12 0v6a6 6 0 1 1-12 0ZM12 6v4",fly:"M2 10 12 4l10 6-10 6ZM3 15l9 5 9-5",walk:"M14 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M4 13l2-4 5-2 4 5 4 1M11 7l-2 7 5 3 2 5M9 14l-2 5-4 2",picture:"M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 17l5-5 4 4 4-5 5 5M11 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",play:"M7 4.5a1 1 0 0 1 1.6-.9l12 7.5q1.1.9 0 1.8l-12 7.5a1 1 0 0 1-1.6-.9Z",pause:"M7 5h3v14H7ZM15 5h3v14h-3Z",eye:"M2 12Q12-3 22 12 12 27 2 12ZM15.1 12a3.1 3.1 0 1 1-6.2 0 3.1 3.1 0 1 1 6.2 0",x:"M5 5l14 14M5 19 19 5",right:"M9 5l7 7-7 7",left:"M15 5l-7 7 7 7"}});var I5={};function bh(s){Ns=(s+3)%3;let e=[0,1,3][Ns];Se("#picTitle").textContent=["\u5357\u95E8 \xB7 \u521D\u96EA","\u5415\u5B50\u6865 \xB7 \u66AE\u8272","\u9038\u592B\u56FE\u4E66\u9986 \xB7 \u96EA\u66AE"][Ns],Se("#picText").textContent=Ns+1+" / 3\u3000\u53C2\u8003\u5B9E\u666F\u751F\u6210",Se("#still").src=photoSources[Ns],Se("#still").alt=Se("#picTitle").textContent,Se("#visit").onclick=()=>{Se("#album").close(),Th(e)}}function E5(){let s=hd(Ee)[0];bh(s===0?0:s===1?1:2),Se("#album").showModal()}function fo(){Sh.clear(),Ba=[0,0],_n=$n=null,yh=Mh=0,Se("#stick div").style.transform=""}function ka(s){za=s,ho=0,Hx.innerHTML=co(s?"pause":"play")+"<span>"+(s?"\u505C\u6B62\u6F2B\u6E38":"\u81EA\u52A8\u6F2B\u6E38")+"</span>",A5.hidden=!s,s&&h0()}function h0(){Se("#hints").classList.add("vanish")}function Ch(){za&&ka(!1),h0()}function u0(){o0.innerHTML=co(Ee.fly?"walk":"fly")+"<span>"+(Ee.fly?"\u843D\u5730":"\u4FEF\u77B0")+"</span>",o0.title=(Ee.fly?"\u56DE\u5230\u5730\u9762":"\u4FEF\u77B0\u6821\u56ED")+" (V)"}function f0(){if(!hi)return Ji;let s=lt(Math.hypot(Ee.x-hi.x,Ee.z-hi.z)/hi.run),e=1-s*s*(3-2*s),n=lt((Kn.clientWidth/Kn.clientHeight-.43)/.86)*(.46+.54*lt((Kn.clientWidth-565)/250));return s>=1&&(hi=null),1+(hi?.amount||0)*e*n}function Ha(){hi=null,Ji=1}function Th(s,e=!0){ui&&(fo(),ka(!1),Tx(s),u0(),_h=fd=0,Ha(),(s===0||s===1)&&(hi={x:Ee.x,z:Ee.z,run:s===0?29.5:8.86,amount:s===0?.183:.132},Ji=Ee.zoom=f0()),e&&(h0(),Jn(Hn[s][0]+"\u3000"+Hn[s][8],3100)),Eh?.update())}function C5(){let s=new URLSearchParams(location.search).get("at"),e=["gate","bridge","square","library","hongli","hongzhi","arts","stadium","yidingxuan","wenhua","phoenix","south-courts","wenda","hongbo","hongyi","hongyuan","gym","foyer","north-courts","hongxin","lake","steps","stone","rotunda"],t=Hn[1][7],i=new Map([["reflection",[350,t-1,350,500,2.062,.29]],["waterside",[327.15,t+19,346,t,-2]],["west-bank",[315,763,315,615,2]],["entrance",[350,542,350,496,12]],["aerial",[350,855,350,540,-42,0,230]],["lawn",[670,558,535,418,-18,0,48]],["badminton",[615,860,614,843,4]],["north-dorm",[214,206,308,168,9.7]]]).get(s);if(!i){Th(Math.max(0,e.indexOf(s)),!1);return}let[r,o,a,l,c,h=0,u=0]=i;if(!u&&!Mi(r,o)){Th(0,!1);return}Object.assign(Ee,{x:r,z:o,y:u||Ii(r,o)+1.66,yaw:Math.atan2(a-r,o-l),pitch:c*Math.PI/180,fly:u>0,alt:u||68}),h&&(hi={x:r,z:o,run:9,amount:h}),Ji=Ee.zoom=f0(),u0(),Eh.update()}function Gx(){Ch(),Ee.fly=!Ee.fly,Ha(),yh=Mh=0,Ee.fly?(Ee.pitch=-.6,Ee.y=Ee.alt,Jn(matchMedia("(pointer:coarse)").matches?"\u6ED1\u52A8\u73AF\u987E\uFF0C\u70B9\u300C\u843D\u5730\u300D\u56DE\u5230\u5730\u9762":"\u4FEF\u77B0\u6A21\u5F0F \xB7 \u6EDA\u8F6E\u8C03\u6574\u9AD8\u5EA6\uFF0C\u6309 V \u843D\u5730")):(Lx(Ee),Ee.y=Ii(Ee.x,Ee.z)+1.66,Ee.pitch=.038,Jn("\u56DE\u5230\u5730\u9762")),u0()}function pd(){Fs.hidden=!Fs.hidden,Se("#restore").hidden=!Fs.hidden,Fs.hidden&&(Rh(!1),Jn("\u6309 H \u6216\u70B9\u53F3\u4E0B\u89D2\u6062\u590D\u754C\u9762"))}function d0(){Se("#full").innerHTML=co(window.snowView.full?"shrink":"full")}function Xx(){ui.draw(wh),Kn.toBlob(s=>{if(!s){Jn("\u6B64\u6D4F\u89C8\u5668\u672A\u80FD\u4FDD\u5B58\u753B\u9762");return}let e=document.createElement("a");e.href=URL.createObjectURL(s),e.download="\u96EA\u843D\u5415\u9662-"+Se("#area").textContent+"-"+Date.now()+".png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e4)},"image/png"),Se("#flash").classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>Se("#flash").classList.remove("on"))),Jn("\u5DF2\u62CD\u6444\u65E0\u754C\u9762\u753B\u9762",1200)}function Rh(s){Se("#climate").hidden=!s,Se("#weather").setAttribute("aria-expanded",String(s))}function dd(){fr()&&document.exitPointerLock()}async function qx(){if(fr()){dd();return}Ch(),fo(),Rh(!1);try{if(!Kn.requestPointerLock)throw new Error;await Kn.requestPointerLock()}catch{Jn("\u6D4F\u89C8\u5668\u6CA1\u6709\u542F\u7528\u9F20\u6807\u9501\u5B9A\uFF0C\u6309\u4F4F\u5DE6\u952E\u62D6\u52A8\u4ECD\u53EF\u73AF\u987E")}}function Yx(s,e,t){if(!s&&!e)return;let[n,i]=Vx(s,e);Ch(),hi&&Ha();let r=t/Math.max(1,Ee.zoom);Ee.yaw+=n*r,Ee.pitch=lt(Ee.pitch-i*r,-1.47,1.43)}function Zx(s){let e=Va.getBoundingClientRect(),[t,n]=Vx((s.clientX-e.left)/e.width*2-1,(s.clientY-e.top)/e.height*2-1),i=Math.max(1,Math.hypot(t,n));Ba=[t/i,-n/i],Se("#stick div").style.transform="translate("+t/i*32+"px,"+n/i*32+"px)"}function Jx(s){let e=lt((s-(l0||s))/1e3,0,.064);if(l0=s,requestAnimationFrame(Jx),document.hidden||uo()){fo();return}ui.observe(s),wh+=e,hi&&hr("ArrowRight","ArrowLeft")&&Ha(),hi&&(Ji=f0()),Math.abs(Ji-Ee.zoom)>6e-4?Ee.zoom=Bt(Ee.zoom,Ji,1-Math.exp(-e*12)):Ee.zoom=Ji,Math.abs(a0-Oa)>.001&&(Oa=Bt(Oa,a0,1-Math.exp(-e*4)),ui.weather(Oa),document.body.classList.toggle("dark",Oa>.7));let t=Ee.x,n=Ee.z;if(ud=hr("ShiftLeft","ShiftRight"),za){let a="\u4ECE\u95E8\u5385\u56DE\u671B\u5E7F\u573A";if(ur<Us)ur=Math.min(Us,ur+e*Px(ur)*(ud?2.15:vh)),a=Ix(Ee,ur,e);else{ho=lt(ho+e/3.2);let l=ho*ho*(3-2*ho);Ee.yaw=Math.PI*l,Ee.pitch=Bt(.013,-.014,l)}s-i0>=70&&(Se("#tourStatus strong").textContent=a,Se("#tourStatus span").textContent=Math.round(ur/Us*100)+"%",Se(".gauge div").style.width=ur/Us*100+"%"),ho>=1&&(ka(!1),Jn("\u5DF2\u5230\u56FE\u4E66\u9986\u95E8\u5385 \xB7 \u5BA4\u5185\u4E3A\u63A8\u6D4B\u590D\u539F"))}else{Ee.yaw+=(hr("ArrowRight")-hr("ArrowLeft"))*e*1.75;let a=hr("KeyW","ArrowUp")-hr("KeyS","ArrowDown")+Ba[1],l=hr("KeyD")-hr("KeyA")+Ba[0],c=kx?1:1-Math.exp(-e*(Ee.fly?9.3:15.6));yh=Bt(yh,a,c),Mh=Bt(Mh,l,c),a=yh,l=Mh;let h=Math.hypot(a,l);if(h>.01){let u=Ee.fly?ud?58:29:ud?6.46:Math.hypot(...Ba)>.91?4.66:2.026,f=e*u/Math.max(1,h),d=(Math.sin(Ee.yaw)*a+Math.cos(Ee.yaw)*l)*f,p=(-Math.cos(Ee.yaw)*a+Math.sin(Ee.yaw)*l)*f,x=Math.ceil(Math.max(Math.abs(d),Math.abs(p))/.25);for(let g=0;g<x;g++)Dx(Ee,d/x,p/x)}}let i=Math.hypot(Ee.x-t,Ee.z-n),r=Ii(Ee.x,Ee.z);if(Ee.y=Bt(Ee.y,Ee.fly?Ee.alt:1.66+r,1-Math.exp(-e*(Ee.fly?6:26))),!Ee.fly&&i>0){_h+=i;let a=i/Math.max(.003,e),l=lt(.552+.142*a,.698,1.97);_h>l&&(_h%=l,(r<3.98||Ee.z>505.7)&&ui.prints(Ee.x,Ee.z,r,Math.atan2(Ee.x-t,n-Ee.z)),r0.step(Ee,a>3.08))}fd=Bt(fd,!Ee.fly&&!kx&&i>0?.026:0,1-Math.exp(-e*9)),s-i0>=70&&(Eh.update(),r0.update(Ee,c0),i0=s);let o=lt(.552+.142*i/Math.max(.003,e),.698,1.97);ui.draw(wh,fd*(za?.41:.71)*Math.sin(Math.PI*2*_h/o))}async function P5(){try{ui=await Ex(Kn),ui.weather(Oa),ui.density(c0),Eh=Bx(Ee,Th),C5(),ui.draw(wh),Ah=!0,requestAnimationFrame(Jx),Fa.style.opacity="0",setTimeout(()=>{Fa.hidden=!0,window.dispatchEvent(new Event("campus-ready"))},425)}catch(s){console.error(s),Fa.classList.add("unavailable"),Fa.querySelector("p").textContent="\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u5F00\u542F\u56FE\u5F62\u52A0\u901F",Fa.querySelector("i").remove(),Se("#visit").hidden=!0,Fa.appendChild(Se("#book"))}}var Vx,Kn,Fa,Fs,uo,ui,Ns,Eh,Ah,Sh,Ba,_n,$n,r0,Hx,A5,o0,za,ur,wh,_h,fd,Oa,a0,ud,ho,hi,i0,l0,c0,Ji,yh,Mh,vh,kx,Wx,R5,fr,s0,Va,hr,$x=St(()=>{Re();Vm();Ax();kt();Ux();zx();Vx=window.snowView.vector,Kn=Se("#world"),Fa=Se("#loading"),Fs=Se("#hud"),uo=()=>document.querySelector("dialog[open]"),Ns=0;Ox();Se("#book").onclick=E5;Se(".next").onclick=()=>bh(Ns+1);Se(".back").onclick=()=>bh(Ns-1);document.querySelectorAll("dialog").forEach(s=>{s.querySelector(".close").onclick=()=>s.close(),s.addEventListener("click",e=>{if(e.target!==s)return;let t=s.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&s.close()})});Ah=!1,Sh=new Set,Ba=[0,0],_n=null,$n=null,r0=e0(),Hx=Se("#auto"),A5=Se("#tourStatus"),o0=Se("#fly"),za=!1,ur=0,wh=1,_h=0,fd=0,Oa=.589,a0=.589,ud=!1,ho=0,hi=null,i0=0,l0=0,c0=2,Ji=1,yh=0,Mh=0,vh=1,kx=matchMedia("(prefers-reduced-motion:reduce)").matches;window.snowView.bind(fo,Jn);window.snowCompact&&(Se("#detailRow").hidden=!0);if(window.snowView.mobile&&!window.snowCompact){let s=Array.from(Se("#detail").children),e=t=>s.forEach((n,i)=>{let r=!!i===t;n.classList.toggle("sel",r),n.setAttribute("aria-pressed",String(r))});e(!!window.fixedHD),s.forEach((t,n)=>t.onclick=()=>{let i=!!n;if(!(!!window.fixedHD===i||!ui)){window.fixedHD=i,ui.setFixed(i),ui.draw(wh),e(i);{let r=new URL(location.href);i?r.searchParams.set("quality","full"):r.searchParams.delete("quality");try{history.replaceState(history.state,"",r)}catch{}}}})}Hx.onclick=()=>{if(za){ka(!1);return}Th(0,!1),ur=0,ka(!0),Jn("\u524D\u5F80\u9038\u592B\u56FE\u4E66\u9986 \xB7 \u79FB\u52A8\u6216\u62D6\u52A8\u5373\u53EF\u63A5\u624B",2800)};o0.onclick=Gx;Se("#help").onclick=()=>Se("#helpBox").showModal();Se("#restore").onclick=pd;Se("#hideUI").onclick=()=>{Se("#helpBox").close(),pd()};Se("#audio").onclick=async()=>{Se("#audio").disabled=!0;try{let s=await r0.toggle();Se("#audio").innerHTML=co(s?"sound":"mute"),Se("#audio").title=s?"\u5173\u95ED\u73AF\u5883\u97F3":"\u6253\u5F00\u73AF\u5883\u97F3",Se("#audio").setAttribute("aria-label",Se("#audio").title),Jn(s?"\u5DF2\u5F00\u542F\u98CE\u58F0\u4E0E\u811A\u6B65\u58F0":"\u73AF\u5883\u97F3\u5DF2\u5173\u95ED",1300)}catch{Jn("\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u73AF\u5883\u97F3")}finally{Se("#audio").disabled=!1}};Wx=window.snowView.toggleFull;Se("#full").onclick=Wx;document.addEventListener("fullscreenchange",d0);document.addEventListener("webkitfullscreenchange",d0);d0();Se("#photo").onclick=Xx;Se("#weather").onclick=()=>Rh(Se("#climate").hidden);document.addEventListener("pointerdown",s=>{s.target.closest("#climate,#weather")||Rh(!1)});for(let s of["level","time"]){let e=Se("#"+s);Array.from(e.children).forEach((t,n)=>t.onclick=()=>{e.querySelector(".sel").classList.remove("sel"),t.classList.add("sel"),s==="level"?(c0=n,ui.density(n),Se("#skytitle").textContent=t.textContent):a0=[.035,.589,.98][n]})}window.addEventListener("blur",fo);document.addEventListener("visibilitychange",()=>{fo(),l0=0});R5=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"];window.addEventListener("keydown",s=>{if(!Ah||s.ctrlKey||s.metaKey||s.altKey)return;let e=s.code;if(uo()){uo().id==="album"&&(e==="ArrowLeft"&&bh(Ns-1),e==="ArrowRight"&&bh(Ns+1)),uo().id==="maps"&&e==="KeyM"&&uo().close();return}if(R5.includes(e)&&(Ch(),s.preventDefault(),Sh.add(e)),(e==="ShiftLeft"||e==="ShiftRight")&&Sh.add(e),!s.repeat){if(e==="KeyG"){qx();return}if(e==="KeyM"&&(dd(),Eh.mapView()),e==="KeyV"&&Gx(),e==="KeyH"&&(fr()?dd():pd()),e==="KeyP"&&Xx(),e==="KeyF"&&Wx(),e==="KeyC"&&Ha(),e==="Escape"){if(fr()){dd();return}Rh(!1),za&&ka(!1),Fs.hidden&&pd()}}});window.addEventListener("keyup",s=>Sh.delete(s.code));fr=()=>document.pointerLockElement===Kn;s0=!1;document.addEventListener("pointerlockchange",()=>{fo(),fr()?(s0=!Fs.hidden,Fs.hidden=!0,Se("#restore").hidden=!0,Jn("\u79FB\u52A8\u9F20\u6807\u73AF\u987E \xB7 W A S D \u884C\u8D70 \xB7 Esc \u9000\u51FA",2e3)):(s0&&(Fs.hidden=!1),Se("#restore").hidden=!Fs.hidden,s0=!1,Se("#notice").hidden=!0)});document.addEventListener("pointerlockerror",()=>Jn("\u8BF7\u6309\u4F4F\u5DE6\u952E\u62D6\u52A8\u73AF\u987E\uFF0C\u6216\u91CD\u65B0\u6309 G"));document.addEventListener("mousemove",s=>{fr()&&Ah&&!uo()&&Yx(s.movementX,s.movementY,.00232)});Kn.onpointerdown=s=>{if(!(s.button!==0||!Ah||fr())){if(_n){if(s.pointerType!=="touch"||$n||_n.id===s.pointerId)return;$n={id:s.pointerId,x:s.clientX,y:s.clientY,span:Math.max(5,Math.hypot(_n.x-s.clientX,_n.y-s.clientY)),zoom:Ee.zoom,alt:Ee.alt},Kn.setPointerCapture(s.pointerId),hi=null;return}_n={id:s.pointerId,x:s.clientX,y:s.clientY},Kn.setPointerCapture(s.pointerId)}};Kn.onpointermove=s=>{if(!(!_n||fr())){if($n){let e=_n.id===s.pointerId?_n:$n.id===s.pointerId?$n:null;if(!e)return;e.x=s.clientX,e.y=s.clientY;let t=Math.max(.15,Math.hypot($n.x-_n.x,$n.y-_n.y)/$n.span);Ee.fly?Ee.alt=lt($n.alt/t,48,280):Ji=lt($n.zoom*t,.86,3.07);return}_n.id===s.pointerId&&(Yx(s.clientX-_n.x,s.clientY-_n.y,s.pointerType==="touch"?.0057:.0037),_n.x=s.clientX,_n.y=s.clientY)}};Kn.onlostpointercapture=s=>{$n?.id===s.pointerId&&($n=null),_n?.id===s.pointerId&&(_n=$n,$n=null)};Se("#lookToggle").onclick=()=>{Se("#helpBox").close(),qx()};Kn.addEventListener("wheel",s=>{!Ah||uo()||(s.preventDefault(),Ee.fly?Ee.alt=lt(Ee.alt+s.deltaY*.16,48,280):(hi=null,Ji=lt(Ji*Math.exp(-s.deltaY*.00129),.86,3.07)))},{passive:!1});Kn.ondblclick=Ha;Se("#speed").onclick=()=>{vh=vh===1?.5:vh===.5?2:1,Se("#speed").textContent=vh+"\xD7"};Va=Se("#stick");Va.onpointerdown=s=>{Ch(),Va.setPointerCapture(s.pointerId),Zx(s)};Va.onpointermove=s=>{Va.hasPointerCapture(s.pointerId)&&Zx(s)};Va.onlostpointercapture=()=>{Ba=[0,0],Se("#stick div").style.transform=""};hr=(...s)=>+s.some(e=>Sh.has(e));requestAnimationFrame(()=>requestAnimationFrame(P5))});Re();var Ph=_t,Qx=new URLSearchParams(location.search).get("quality"),Ih=Qx==="lite",g0=Ph.first,Kx=Ih?Ph.compact:Ph.parts,m0=document.getElementById("quality-state");m0.textContent="\u6B63\u5728\u8865\u5145\u7EC6\u8282\u3000";var D5=g0.reduce((s,e)=>s+e.size,0),p0=new Array(g0.length).fill(0),Ga=document.getElementById("loading"),md=Ga.querySelector("p"),jx=document.getElementById("retry"),e3=document.getElementById("resolution");window.snowCompact=Ih;window.fixedHD=Qx==="full";window.localMedia=Ph.sounds;window.photoSources=Ph.album;var t3=new URL(location.href);t3.searchParams.set("quality",Ih?"full":"lite");e3.href=t3.search;e3.textContent=Ih?"\u5207\u6362\u5230\u9AD8\u6E05\u7248":"\u5207\u6362\u5230\u8F7B\u91CF\u7248";function n3(s,e){if(e<p0[s])return;p0[s]=e;let t=p0.reduce((r,o)=>r+o,0),n=Math.floor(t/D5*100),i=n===100?"\u6B63\u5728\u5E03\u7F6E\u6821\u56ED\u96EA\u666F":"\u6B63\u5728\u52A0\u8F7D\u96EA\u666F\u3000"+n+"%";Ga.style.setProperty("--done",n+"%"),i!==md.textContent&&(md.textContent=i)}async function i3(s,e,t){let n=!!t,i=new Set;for(let r=0;;r++){let l=function(){clearTimeout(a),a=setTimeout(()=>o.abort(),n?52e3:3e4)},o=new AbortController,a;l();try{let g=function(m){if(h+=m.byteLength,h>s.size)throw new Error("\u6587\u4EF6\u5927\u5C0F\u4E0D\u7B26");n||n3(e,h);for(let v=0;v<m.byteLength;){let[_,y]=s.entries[u],T=Math.min(m.byteLength,v+y-f);if(i.has(_)||d.push(m.subarray(v,T)),f+=T-v,v=T,!(f<y)){if(!i.has(_)){let S=new Blob(d,{type:"image/webp"});n?x=x.then(async()=>{try{await t([[_,S]]),i.add(_)}catch{}}):p.push([_,S])}u++,f=0,d=[]}}},c=await fetch(s.url,{signal:o.signal,cache:r?"reload":"force-cache",priority:n?"low":"high"});if(!c.ok)throw new Error("\u4E0B\u8F7D\u5931\u8D25");let h=0,u=0,f=0,d=[],p=[],x=Promise.resolve();try{if(c.body?.getReader){let m=c.body.getReader();for(;;){let{done:v,value:_}=await m.read();if(v)break;l(),g(_)}}else g(new Uint8Array(await c.arrayBuffer()))}finally{clearTimeout(a),await x}if(h!==s.size||u!==s.entries.length||n&&i.size!==u)throw new Error("\u6587\u4EF6\u4E0D\u5B8C\u6574");for(let[m,v]of p)localMedia[m]=URL.createObjectURL(v);return}catch(c){if(clearTimeout(a),o.abort(),r>=(n?1:2))throw c;await new Promise(h=>setTimeout(h,650*(r+1)))}}}async function L5(){let{refineMaps:s}=await Promise.resolve().then(()=>($f(),n2)),e=["asphalt_snow_diff","twig","branches","tendrils","snow_01_nor_gl"],t=a=>e.indexOf(a.entries[0][0]),n=[...Kx].sort((a,l)=>t(a)-t(l)),i=0;async function r(){for(;n.length;){let a=n.shift();try{await i3(a,0,s),i++}catch{}}}await Promise.all([r(),r()]);let o=i===Kx.length;m0.textContent=o?Ih?"\u8F7B\u91CF\u753B\u8D28\u3000":"\u9AD8\u6E05\u753B\u8D28\u3000":"\u90E8\u5206\u7EC6\u8282\u672A\u8F7D\u5165\u3000",m0.dataset.ready=o?"complete":"reduced"}window.addEventListener("campus-ready",L5,{once:!0});async function U5(){jx.href=location.href,jx.onclick=s=>{s.preventDefault(),location.reload()},document.getElementById("world").addEventListener("webglcontextlost",()=>{Ga.hidden=!1,Ga.style.opacity="1",Ga.classList.add("unavailable"),md.textContent="\u56FE\u5F62\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u6216\u5C1D\u8BD5\u8F7B\u91CF\u7248"});try{if(window.WebGL2RenderingContext){if(n3(0,0),(await Promise.allSettled(g0.map((e,t)=>i3(e,t)))).some(e=>e.status==="rejected"))throw new Error("\u6821\u56ED\u7D20\u6750\u672A\u52A0\u8F7D\u5B8C\u6210\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5");await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)))}await Promise.resolve().then(()=>($x(),I5))}catch(s){Ga.classList.add("unavailable"),md.textContent=s.message.includes("\u6821\u56ED\u7D20\u6750")?s.message:"\u6682\u65F6\u65E0\u6CD5\u542F\u52A8\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165"}}U5();})();
