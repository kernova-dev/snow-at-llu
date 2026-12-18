(()=>{var H_=Object.defineProperty;var bt=(s,e)=>()=>(s&&(e=s(s=0)),e);var h0=(s,e)=>{for(var t in e)H_(s,t,{get:e[t],enumerable:!0})};var vt,Le=bt(()=>{vt={parts:[{url:"media/scene-f32b86bd2c23.bin",size:1631916,entries:[["snow_01_nor_gl",1631916]]},{url:"media/scene-75d4492b4ddf.bin",size:1458444,entries:[["twig",825818],["snow_02_nor_gl",275772],["rooms",173062],["wood_table_001_diff",118874],["snow_02_diff",64918]]},{url:"media/scene-dbfe6ef953e6.bin",size:1467132,entries:[["branches",783732],["brick_pavement_02_diff",289430],["snow_01_disp",191610],["bark_willow_diff",140938],["belfast_sunset_puresky",61422]]},{url:"media/scene-45b27023d58c.bin",size:1488954,entries:[["tendrils",656468],["granite_tile_03_diff",293914],["red_brick_03_diff",273800],["wood_planks_grey_diff",141838],["concrete_tile_facade_diff",75202],["marble_01_diff",47732]]},{url:"media/scene-062a211727f8.bin",size:1489172,entries:[["asphalt_snow_diff",404264],["terrazzo_tiles_diff",345402],["snow_01_diff",292688],["snow_05_diff",233738],["granite_tile_diff",95042],["fir_tree_01_twig_alpha",73698],["fir_tree_01_twig_diff",44340]]}],compact:[{url:"media/scene-e0f591d52fc0.bin",size:615960,entries:[["twig",390488],["snow_01_disp",74356],["terrazzo_tiles_diff",72424],["bark_willow_diff",28612],["wood_planks_grey_diff",27228],["granite_tile_diff",13910],["marble_01_diff",8942]]},{url:"media/scene-eb4980753ba4.bin",size:615480,entries:[["branches",378230],["rooms",90168],["granite_tile_03_diff",65792],["red_brick_03_diff",48462],["fir_tree_01_twig_alpha",25388],["concrete_tile_facade_diff",7440]]},{url:"media/scene-61102d5ef666.bin",size:613668,entries:[["snow_01_nor_gl",377940],["asphalt_snow_diff",90652],["belfast_sunset_puresky",61422],["snow_05_diff",58288],["fir_tree_01_twig_diff",15698],["snow_02_diff",9668]]},{url:"media/scene-c31a7f42e2ad.bin",size:609222,entries:[["tendrils",320454],["snow_01_diff",152906],["brick_pavement_02_diff",59490],["snow_02_nor_gl",54434],["wood_table_001_diff",21938]]}],first:[{url:"media/scene-1c74c64e9382.bin",size:275586,entries:[["twig",51576],["branches",48818],["tendrils",45130],["snow_01_nor_gl",32946],["belfast_sunset_puresky",14546],["rooms",11838],["snow_01_disp",10962],["snow_01_diff",9378],["asphalt_snow_diff",8874],["snow_05_diff",8236],["red_brick_03_diff",5116],["fir_tree_01_twig_alpha",4272],["granite_tile_03_diff",3804],["brick_pavement_02_diff",3144],["terrazzo_tiles_diff",2816],["fir_tree_01_twig_diff",2612],["bark_willow_diff",2556],["snow_02_nor_gl",2390],["wood_planks_grey_diff",2304],["wood_table_001_diff",1338],["snow_02_diff",1046],["marble_01_diff",846],["granite_tile_diff",834],["concrete_tile_facade_diff",204]]}],album:["media/album-1-b4c3b3cb1f8a.webp","media/album-2-3c43b50337e0.webp","media/album-3-fcbae18e595a.webp"],sounds:{steps:"media/steps-19f0d36f87f6.mp3",trees:"media/trees-6e8c3ddac9c6.mp3"}}});function ri(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Xe(s,e,t){return Math.max(e,Math.min(t,s))}function jp(s,e){return(s%e+e)%e}function W_(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function X_(s,e,t){return s!==e?(t-s)/(e-s):0}function el(s,e,t){return(1-t)*s+t*e}function q_(s,e,t,n){return el(s,e,1-Math.exp(-t*n))}function Y_(s,e=1){return e-Math.abs(jp(s,e*2)-e)}function Z_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function J_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function $_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function K_(s,e){return s+Math.random()*(e-s)}function j_(s){return s*(.5-Math.random())}function Q_(s){s!==void 0&&(u0=s);let e=u0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ev(s){return s*Mr}function tv(s){return s*wr}function nv(s){return(s&s-1)===0&&s!==0}function iv(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sv(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rv(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function st(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function Qp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Co(s,e){return new ov[s](e)}function No(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function em(){let s=No("canvas");return s.style.display="block",s}function Fo(s){s in d0||(d0[s]=!0,console.warn(s))}function sg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function av(){let s={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(i.r=Ro(i.r),i.g=Ro(i.g),i.b=Ro(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?Lo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Fo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Fo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Gs]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),s}function fs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ro(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function fd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ol.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function pd(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){cr.fromArray(s,r);let a=i.x*Math.abs(cr.x)+i.y*Math.abs(cr.y)+i.z*Math.abs(cr.z),l=e.dot(cr),c=t.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Ad(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function _v(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Wn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Xe(s,-65504,65504),hs.floatView[0]=s;let e=hs.uint32View[0],t=e>>23&511;return hs.baseTable[t]+((e&8388607)>>hs.shiftTable[t])}function Ka(s){let e=s>>10;return hs.uint32View[0]=hs.mantissaTable[hs.offsetTable[e]+(s&1023)]+hs.exponentTable[e],hs.floatView[0]}function Mv(s,e,t,n,i,r,o,a){let l;if(e.side===fn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===qi,a),l===null)return null;kh.copy(a),kh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(kh);return c<t.near||c>t.far?null:{distance:c,point:kh.clone(),object:s}}function Vh(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Fh),s.getVertexPosition(l,Oh),s.getVertexPosition(c,Bh);let h=Mv(s,e,t,n,Fh,Oh,Bh,E0);if(h){let u=new P;Ci.getBarycoord(E0,Fh,Oh,Bh,u),i&&(h.uv=Ci.getInterpolatedAttribute(i,a,l,c,u,new K)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,a,l,c,u,new K)),o&&(h.normal=Ci.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};Ci.getNormal(Fh,Oh,Bh,f.normal),h.face=f,h.barycoord=u}return h}function Gr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function En(s){let e={};for(let t=0;t<s.length;t++){let n=Gr(s[t]);for(let i in n)e[i]=n[i]}return e}function bv(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function tm(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}function Wh(s,e,t,n,i,r){So.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Wa.x=r*So.x-i*So.y,Wa.y=i*So.x+r*So.y):Wa.copy(So),s.copy(e),s.x+=Wa.x,s.y+=Wa.y,s.applyMatrix4(og)}function Ud(s,e){return s-e}function Dv(s,e){return s.z-e.z}function Lv(s,e){return e.z-s.z}function Ov(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function dr(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}function jh(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(Tu.fromBufferAttribute(a,i),Eu.fromBufferAttribute(a,r),t.distanceSqToSegment(Tu,Eu,Fd,G0)>n)return;Fd.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Fd);if(!(c<e.near||c>e.far))return{distance:c,point:G0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function Y0(s,e,t,n,i,r,o){let a=Jd.distanceSqToPoint(s);if(a<t){let l=new P;Jd.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function im(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}function Z0(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Bv(s,e){let t=1-s;return t*t*e}function zv(s,e){return 2*(1-s)*s*e}function kv(s,e){return s*s*e}function tl(s,e,t,n){return Bv(s,e)+zv(s,t)+kv(s,n)}function Vv(s,e){let t=1-s;return t*t*t*e}function Hv(s,e){let t=1-s;return 3*t*t*s*e}function Gv(s,e){return 3*(1-s)*s*s*e}function Wv(s,e){return s*s*s*e}function nl(s,e,t,n,i){return Vv(s,e)+Hv(s,t)+Gv(s,n)+Wv(s,i)}function Xv(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=ag(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$v(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=s[f],m=s[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Cl(r,o,t,a,l,c,0),o}function ag(s,e,t,n,i){let r;if(i===a2(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=J0(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=J0(o/n|0,s[o],s[o+1],r);return r&&$o(r,r.next)&&(Pl(r),r=r.next),r}function Ur(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&($o(t,t.next)||kt(t.prev,t,t.next)===0)){if(Pl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cl(s,e,t,n,i,r,o){if(!s)return;!o&&r&&t2(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Yv(s,n,i,r):qv(s)){e.push(l.i,s.i,c.i),Pl(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Zv(Ur(s),e),Cl(s,e,t,n,i,r,2)):o===2&&Jv(s,e,t,n,i,r):Cl(Ur(s),e,t,n,i,r,1);break}}}function qv(s){let e=s.prev,t=s,n=s.next;if(kt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ja(i,a,r,l,o,c,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Yv(s,e,t,n){let i=s.prev,r=s,o=s.next;if(kt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=$d(d,m,e,t,n),v=$d(x,g,e,t,n),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&ja(a,h,l,u,c,f,_.x,_.y)&&kt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ja(a,h,l,u,c,f,y.x,y.y)&&kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&ja(a,h,l,u,c,f,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ja(a,h,l,u,c,f,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Zv(s,e){let t=s;do{let n=t.prev,i=t.next.next;!$o(n,i)&&cg(n,t,t.next,i)&&Rl(n,i)&&Rl(i,n)&&(e.push(n.i,t.i,i.i),Pl(t),Pl(t.next),t=s=i),t=t.next}while(t!==s);return Ur(t)}function Jv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s2(o,a)){let l=hg(o,a);o=Ur(o,o.next),l=Ur(l,l.next),Cl(o,e,t,n,i,r,0),Cl(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function $v(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=ag(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(i2(c))}i.sort(Kv);for(let r=0;r<i.length;r++)t=jv(i[r],t);return t}function Kv(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function jv(s,e){let t=Qv(s,e);if(!t)return e;let n=hg(t,s);return Ur(n,n.next),Ur(t,t.next)}function Qv(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if($o(s,t))return t;do{if($o(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&lg(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Rl(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&e2(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function e2(s,e){return kt(s.prev,s,e.prev)<0&&kt(e.next,s,s.next)<0}function t2(s,e,t,n){let i=s;do i.z===0&&(i.z=$d(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,n2(i)}function n2(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function $d(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function i2(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function lg(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function ja(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&lg(s,e,t,n,i,r,o,a)}function s2(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!r2(s,e)&&(Rl(s,e)&&Rl(e,s)&&o2(s,e)&&(kt(s.prev,s,e.prev)||kt(s,e.prev,e))||$o(s,e)&&kt(s.prev,s,s.next)>0&&kt(e.prev,e,e.next)>0)}function kt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function $o(s,e){return s.x===e.x&&s.y===e.y}function cg(s,e,t,n){let i=ou(kt(s,e,t)),r=ou(kt(s,e,n)),o=ou(kt(t,n,s)),a=ou(kt(t,n,e));return!!(i!==r&&o!==a||i===0&&ru(s,t,e)||r===0&&ru(s,n,e)||o===0&&ru(t,s,n)||a===0&&ru(t,e,n))}function ru(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ou(s){return s>0?1:s<0?-1:0}function r2(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&cg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Rl(s,e){return kt(s.prev,s,s.next)<0?kt(s,e,s.next)>=0&&kt(s,s.prev,e)>=0:kt(s,e,s.prev)<0||kt(s,s.next,e)<0}function o2(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function hg(s,e){let t=Kd(s.i,s.x,s.y),n=Kd(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function J0(s,e,t,n){let i=Kd(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Pl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Kd(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function a2(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function $0(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function K0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function c2(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function h2(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}function j0(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}function yr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ug(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function fg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Qd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function sm(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function u2(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let m=c.times[d]*i;if(!(m<t||m>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=yr(u,c.times.constructor),c.values=yr(f,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function f2(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=a.times.length-1,x;if(r<=a.times[0]){let p=h,v=u-h;x=a.values.slice(p,v)}else if(r>=a.times[m]){let p=m*u+h,v=p+u-h;x=a.values.slice(p,v)}else{let p=a.createInterpolant(),v=h,_=u-h;p.evaluate(r),x=p.resultBuffer.slice(v,_)}l==="quaternion"&&new pn().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let p=0;p<g;++p){let v=p*d+f;if(l==="quaternion")pn.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v);else{let _=d-f*2;for(let y=0;y<_;++y)c.values[v+y]-=x[y]}}}return s.blendMode=Lf,s}function d2(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ks;case"vector":case"vector2":case"vector3":case"vector4":return Qs;case"color":return na;case"quaternion":return js;case"bool":case"boolean":return Zi;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function p2(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=d2(s.type);if(s.times===void 0){let t=[],n=[];sm(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}function c1(s,e){return s.distance-e.distance}function rp(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)rp(r[o],e,t,!0)}}function C2(){this._document.hidden===!1&&this.reset()}function dg(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...dg(s.children[t]));return e}function Yt(s,e,t,n,i,r,o){uu.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let l=t.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],uu.x,uu.y,uu.z)}}function D2(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function L2(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function U2(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Ff(s,e,t,n){let i=N2(n);switch(t){case Pf:return s*e;case Hr:return s*e/i.components*i.byteLength;case ua:return s*e/i.components*i.byteLength;case Df:return s*e*2/i.components*i.byteLength;case Ec:return s*e*2/i.components*i.byteLength;case If:return s*e*3/i.components*i.byteLength;case tn:return s*e*4/i.components*i.byteLength;case Ac:return s*e*4/i.components*i.byteLength;case fa:case da:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rc:case Ic:return Math.max(s,16)*Math.max(e,8)/4;case Cc:case Pc:return Math.max(s,8)*Math.max(e,8)/2;case Dc:case Lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case kc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case qc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Jc:case $c:case Kc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case jc:case Qc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case eh:case th:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N2(s){switch(s){case Zn:case Ef:return{byteLength:1,components:1};case zr:case Af:case Ss:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case Mi:case Sc:case gn:return{byteLength:4,components:1};case Cf:case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var op,_1,v1,ap,Mf,lp,y1,M1,bf,cp,Ui,qi,fn,li,$i,Vs,oa,Sf,wf,hp,ds,up,fp,dp,pp,mp,gp,xp,_p,il,sl,vp,yp,Mp,bp,Sp,wp,Tp,Ep,Ap,mc,gc,xc,Hs,_c,vc,yc,Mc,aa,Cp,Rp,Ki,Pp,Ip,Dp,Lp,Up,Np,Fp,pu,Op,bc,ji,bs,la,ca,Or,_i,Tn,Po,Zt,Tf,b1,Br,S1,Vt,ha,w1,ci,Bp,Zn,Ef,Af,zr,Sc,Mi,gn,Ss,wc,Tc,kr,Cf,Rf,Pf,If,tn,br,Vr,Hr,ua,Df,Ec,T1,Ac,fa,da,pa,ma,Cc,Rc,Pc,Ic,Dc,Lc,Uc,Nc,Fc,Oc,Bc,zc,kc,Vc,Hc,Gc,Wc,Xc,qc,Yc,Zc,Jc,$c,Kc,jc,Qc,eh,th,zp,kp,Vp,Io,rl,Qa,zs,ks,Do,nh,Lf,E1,A1,C1,Hp,Gp,R1,P1,ws,Wp,Qi,Dn,Gs,Lo,wt,I1,Bs,D1,L1,U1,N1,F1,O1,B1,z1,k1,V1,H1,G1,W1,mu,Xp,qp,Yp,Uf,Zp,Jp,$p,Kp,Uo,X1,q1,Y1,Z1,J1,$1,K1,j1,Q1,Nf,Xn,Sr,eg,tg,ng,oi,bn,u0,Mr,wr,ig,K,pn,P,hd,f0,je,ud,ov,d0,p0,m0,ft,ao,ol,lv,Ri,cv,dd,Jt,mt,Oo,xn,Tr,gu,Er,xu,en,ss,wi,Eh,lo,co,ho,Is,Ds,lr,za,Ah,Ch,cr,hv,ka,md,jt,rs,gd,Rh,Ls,xd,Ph,_d,ps,Ge,uo,Ti,uv,fv,Us,Ih,ii,g0,x0,qn,Ar,dv,_0,fo,os,Dh,Va,pv,mv,v0,y0,M0,b0,gv,po,vd,gt,Ei,as,yd,ls,mo,go,S0,Md,bd,Sd,wd,Td,Ed,Ci,rg,Ns,Lh,ge,Sn,xv,nn,Ii,hs,_u,Kt,Uh,vv,yt,vu,yu,Mu,bu,Bo,Su,zo,wu,Se,yv,gi,Cd,xo,si,Ha,cn,$e,w0,hr,Nh,T0,Fh,Oh,Bh,Rd,zh,E0,kh,Ct,Yi,nm,Sv,wv,hn,Cr,Fs,A0,C0,Xt,_o,vo,al,Ws,ll,us,Tv,Rr,cl,hl,ms,Pr,In,Xs,ko,yo,Ga,Mo,bo,So,Wa,og,Hh,Xa,Gh,R0,Pd,P0,ul,Xh,I0,fl,D0,L0,U0,Ev,N0,qh,Id,F0,Dd,dl,Vo,mn,O0,Av,pl,gs,wo,B0,Yh,z0,Cv,qa,Ya,qs,Ld,Rv,Pv,Ai,ur,Iv,Zh,xs,Gi,Wi,ml,Zd,Gn,Uv,k0,Nv,Jh,fr,Za,V0,Fv,Nd,wn,$h,gl,un,Tu,Eu,H0,Ja,Kh,Fd,G0,Di,W0,X0,ai,xl,Ho,q0,Jd,Qh,eu,Ys,_l,Au,Cu,Ir,Ru,Pu,Go,Zs,Wo,vl,yl,_s,Js,vs,Ml,tu,nu,Od,iu,bl,Yn,Dr,Sl,su,Bd,zd,kd,wl,Xo,Tl,qo,El,Yo,Zo,Jo,Iu,Al,Lr,Xi,jd,xi,Il,l2,Dl,Ll,Ko,vi,Ul,Nl,ys,Fl,Nr,Ol,Bl,zl,Q0,kl,Vl,jo,Hl,Gl,Wl,Xl,ql,Qo,ea,Yl,Zl,Du,$s,Jl,ta,$l,Un,Zi,na,Ks,Kl,js,Ji,Qs,er,Pi,ia,rm,_n,cs,ep,yi,Lu,Uu,To,tr,Nu,Fu,Fr,Li,jl,Vd,e1,t1,Ql,tp,ec,n1,$a,Hd,np,tc,Ms,ip,nc,ic,sc,rc,oc,ac,sa,lc,cc,Ou,m2,i1,s1,Gd,Bu,au,ra,zu,r1,o1,pr,ku,hc,uc,mr,Wd,g2,gr,xr,Vu,fc,_r,a1,x2,vr,Hu,Gu,dc,om,_2,am,v2,y2,M2,b2,S2,w2,T2,sp,St,Wu,pc,E2,Xu,qu,Yu,A2,Zu,Ju,$u,l1,Ku,ju,Qu,ef,tf,h1,nf,u1,lu,Eo,Ao,Xd,R2,P2,sf,f1,rf,Os,cu,qd,of,af,I2,d1,p1,lf,cf,hf,m1,hu,g1,uf,uu,Wt,ff,fu,df,pf,mf,x1,du,Yd,gf,xf,_f,vf,yf,lm=bt(()=>{Le();op="180",_1={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},v1={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ap=0,Mf=1,lp=2,y1=3,M1=0,bf=1,cp=2,Ui=3,qi=0,fn=1,li=2,$i=0,Vs=1,oa=2,Sf=3,wf=4,hp=5,ds=100,up=101,fp=102,dp=103,pp=104,mp=200,gp=201,xp=202,_p=203,il=204,sl=205,vp=206,yp=207,Mp=208,bp=209,Sp=210,wp=211,Tp=212,Ep=213,Ap=214,mc=0,gc=1,xc=2,Hs=3,_c=4,vc=5,yc=6,Mc=7,aa=0,Cp=1,Rp=2,Ki=0,Pp=1,Ip=2,Dp=3,Lp=4,Up=5,Np=6,Fp=7,pu="attached",Op="detached",bc=300,ji=301,bs=302,la=303,ca=304,Or=306,_i=1e3,Tn=1001,Po=1002,Zt=1003,Tf=1004,b1=1004,Br=1005,S1=1005,Vt=1006,ha=1007,w1=1007,ci=1008,Bp=1008,Zn=1009,Ef=1010,Af=1011,zr=1012,Sc=1013,Mi=1014,gn=1015,Ss=1016,wc=1017,Tc=1018,kr=1020,Cf=35902,Rf=35899,Pf=1021,If=1022,tn=1023,br=1026,Vr=1027,Hr=1028,ua=1029,Df=1030,Ec=1031,T1=1032,Ac=1033,fa=33776,da=33777,pa=33778,ma=33779,Cc=35840,Rc=35841,Pc=35842,Ic=35843,Dc=36196,Lc=37492,Uc=37496,Nc=37808,Fc=37809,Oc=37810,Bc=37811,zc=37812,kc=37813,Vc=37814,Hc=37815,Gc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,Zc=37821,Jc=36492,$c=36494,Kc=36495,jc=36283,Qc=36284,eh=36285,th=36286,zp=2200,kp=2201,Vp=2202,Io=2300,rl=2301,Qa=2302,zs=2400,ks=2401,Do=2402,nh=2500,Lf=2501,E1=0,A1=1,C1=2,Hp=3200,Gp=3201,R1=3202,P1=3203,ws=0,Wp=1,Qi="",Dn="srgb",Gs="srgb-linear",Lo="linear",wt="srgb",I1=0,Bs=7680,D1=7681,L1=7682,U1=7683,N1=34055,F1=34056,O1=5386,B1=512,z1=513,k1=514,V1=515,H1=516,G1=517,W1=518,mu=519,Xp=512,qp=513,Yp=514,Uf=515,Zp=516,Jp=517,$p=518,Kp=519,Uo=35044,X1=35048,q1=35040,Y1=35045,Z1=35049,J1=35041,$1=35046,K1=35050,j1=35042,Q1="100",Nf="300 es",Xn=2e3,Sr=2001,eg={COMPUTE:"compute",RENDER:"render"},tg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},ng={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],u0=1234567,Mr=Math.PI/180,wr=180/Math.PI;ig={DEG2RAD:Mr,RAD2DEG:wr,generateUUID:ri,clamp:Xe,euclideanModulo:jp,mapLinear:W_,inverseLerp:X_,lerp:el,damp:q_,pingpong:Y_,smoothstep:Z_,smootherstep:J_,randInt:$_,randFloat:K_,randFloatSpread:j_,seededRandom:Q_,degToRad:ev,radToDeg:tv,isPowerOfTwo:nv,ceilPowerOfTwo:iv,floorPowerOfTwo:sv,setQuaternionFromProperEuler:rv,normalize:st,denormalize:Ln},K=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let w=Math.sqrt(_),T=Math.atan2(w,p*v);g=Math.sin(g*T)/w,a=Math.sin(a*T)/w}let y=a*v;if(l=l*g+f*y,c=c*g+d*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(f0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(f0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hd.copy(this).projectOnVector(e),this.sub(hd)}reflect(e){return this.sub(hd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hd=new P,f0=new pn,je=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],v=i[1],_=i[4],y=i[7],w=i[2],T=i[5],C=i[8];return r[0]=o*x+a*v+l*w,r[3]=o*g+a*_+l*T,r[6]=o*p+a*y+l*C,r[1]=c*x+h*v+u*w,r[4]=c*g+h*_+u*T,r[7]=c*p+h*y+u*C,r[2]=f*x+d*v+m*w,r[5]=f*g+d*_+m*T,r[8]=f*p+d*y+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ud.makeScale(e,t)),this}rotate(e){return this.premultiply(ud.makeRotation(-e)),this}translate(e,t){return this.premultiply(ud.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ud=new je;ov={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};d0={};p0=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),m0=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft=av();ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ao===void 0&&(ao=No("canvas")),ao.width=e.width,ao.height=e.height;let i=ao.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ao}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=No("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lv=0,Ri=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(fd(i[o].image)):r.push(fd(i[o]))}else r=fd(i);n.url=r}return t||(e.images[this.uuid]=n),n}};cv=0,dd=new P,Jt=class s extends oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Tn,i=Tn,r=Vt,o=ci,a=tn,l=Zn,c=s.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cv++}),this.uuid=ri(),this.name="",this.source=new Ri(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(dd).x}get height(){return this.source.getSize(dd).y}get depth(){return this.source.getSize(dd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=bc;Jt.DEFAULT_ANISOTROPY=1;mt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(d+1)/2,w=(p+1)/2,T=(h+f)/4,C=(u+x)/4,R=(m+g)/4;return _>y&&_>w?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=T/n,r=C/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=R/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=C/r,i=R/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Jt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ri(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tr=class extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gu=class extends xn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Tr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Er=class extends Jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xu=class extends xn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Er(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},en=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eh.copy(n.boundingBox)),Eh.applyMatrix4(e.matrixWorld),this.union(Eh)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(za),Ah.subVectors(this.max,za),lo.subVectors(e.a,za),co.subVectors(e.b,za),ho.subVectors(e.c,za),Is.subVectors(co,lo),Ds.subVectors(ho,co),lr.subVectors(lo,ho);let t=[0,-Is.z,Is.y,0,-Ds.z,Ds.y,0,-lr.z,lr.y,Is.z,0,-Is.x,Ds.z,0,-Ds.x,lr.z,0,-lr.x,-Is.y,Is.x,0,-Ds.y,Ds.x,0,-lr.y,lr.x,0];return!pd(t,lo,co,ho,Ah)||(t=[1,0,0,0,1,0,0,0,1],!pd(t,lo,co,ho,Ah))?!1:(Ch.crossVectors(Is,Ds),t=[Ch.x,Ch.y,Ch.z],pd(t,lo,co,ho,Ah))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new P,new P,new P,new P,new P,new P,new P,new P],wi=new P,Eh=new en,lo=new P,co=new P,ho=new P,Is=new P,Ds=new P,lr=new P,za=new P,Ah=new P,Ch=new P,cr=new P;hv=new en,ka=new P,md=new P,jt=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ka.subVectors(e,this.center);let t=ka.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ka,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(md.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ka.copy(e.center).add(md)),this.expandByPoint(ka.copy(e.center).sub(md))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rs=new P,gd=new P,Rh=new P,Ls=new P,xd=new P,Ph=new P,_d=new P,ps=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){gd.copy(e).add(t).multiplyScalar(.5),Rh.copy(t).sub(e).normalize(),Ls.copy(this.origin).sub(gd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Rh),a=Ls.dot(this.direction),l=-Ls.dot(Rh),c=Ls.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(gd).addScaledVector(Rh,f),d}intersectSphere(e,t){rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),i=rs.dot(rs)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,i,r){xd.subVectors(t,e),Ph.subVectors(n,e),_d.crossVectors(xd,Ph);let o=this.direction.dot(_d),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ls.subVectors(this.origin,e);let l=a*this.direction.dot(Ph.crossVectors(Ls,Ph));if(l<0)return null;let c=a*this.direction.dot(xd.cross(Ls));if(c<0||l+c>o)return null;let h=-a*Ls.dot(_d);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/uo.setFromMatrixColumn(e,0).length(),r=1/uo.setFromMatrixColumn(e,1).length(),o=1/uo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uv,e,fv)}lookAt(e,t,n){let i=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Us.crossVectors(n,ii),Us.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Us.crossVectors(n,ii)),Us.normalize(),Ih.crossVectors(ii,Us),i[0]=Us.x,i[4]=Ih.x,i[8]=ii.x,i[1]=Us.y,i[5]=Ih.y,i[9]=ii.y,i[2]=Us.z,i[6]=Ih.z,i[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],_=n[7],y=n[11],w=n[15],T=i[0],C=i[4],R=i[8],b=i[12],M=i[1],D=i[5],N=i[9],k=i[13],B=i[2],V=i[6],H=i[10],ee=i[14],X=i[3],ce=i[7],_e=i[11],Pe=i[15];return r[0]=o*T+a*M+l*B+c*X,r[4]=o*C+a*D+l*V+c*ce,r[8]=o*R+a*N+l*H+c*_e,r[12]=o*b+a*k+l*ee+c*Pe,r[1]=h*T+u*M+f*B+d*X,r[5]=h*C+u*D+f*V+d*ce,r[9]=h*R+u*N+f*H+d*_e,r[13]=h*b+u*k+f*ee+d*Pe,r[2]=m*T+x*M+g*B+p*X,r[6]=m*C+x*D+g*V+p*ce,r[10]=m*R+x*N+g*H+p*_e,r[14]=m*b+x*k+g*ee+p*Pe,r[3]=v*T+_*M+y*B+w*X,r[7]=v*C+_*D+y*V+w*ce,r[11]=v*R+_*N+y*H+w*_e,r[15]=v*b+_*k+y*ee+w*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,_=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,y=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,w=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,T=t*v+n*_+i*y+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=v*C,e[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*C,e[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*p+n*l*p)*C,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*C,e[4]=_*C,e[5]=(h*g*r-m*f*r+m*i*d-t*g*d-h*i*p+t*f*p)*C,e[6]=(m*l*r-o*g*r-m*i*c+t*g*c+o*i*p-t*l*p)*C,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*C,e[8]=y*C,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*C,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*C,e[12]=w*C,e[13]=(h*x*i-m*u*i+m*n*f-t*x*f-h*n*g+t*u*g)*C,e[14]=(m*a*i-o*x*i-m*n*l+t*x*l+o*n*g-t*a*g)*C,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,v=l*c,_=l*h,y=l*u,w=n.x,T=n.y,C=n.z;return i[0]=(1-(x+p))*w,i[1]=(d+y)*w,i[2]=(m-_)*w,i[3]=0,i[4]=(d-y)*T,i[5]=(1-(f+p))*T,i[6]=(g+v)*T,i[7]=0,i[8]=(m+_)*C,i[9]=(g-v)*C,i[10]=(1-(f+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=uo.set(i[0],i[1],i[2]).length(),o=uo.set(i[4],i[5],i[6]).length(),a=uo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ti.copy(this);let c=1/r,h=1/o,u=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=h,Ti.elements[5]*=h,Ti.elements[6]*=h,Ti.elements[8]*=u,Ti.elements[9]*=u,Ti.elements[10]*=u,t.setFromRotationMatrix(Ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Xn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Sr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Xn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Xn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Sr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},uo=new P,Ti=new Ge,uv=new P(0,0,0),fv=new P(1,1,1),Us=new P,Ih=new P,ii=new P,g0=new Ge,x0=new pn,qn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return g0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(g0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return x0.setFromEuler(this),this.setFromQuaternion(x0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";Ar=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dv=0,_0=new P,fo=new pn,os=new Ge,Dh=new P,Va=new P,pv=new P,mv=new pn,v0=new P(1,0,0),y0=new P(0,1,0),M0=new P(0,0,1),b0={type:"added"},gv={type:"removed"},po={type:"childadded",child:null},vd={type:"childremoved",child:null},gt=class s extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new qn,n=new pn,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ge},normalMatrix:{value:new je}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(v0,e)}rotateY(e){return this.rotateOnAxis(y0,e)}rotateZ(e){return this.rotateOnAxis(M0,e)}translateOnAxis(e,t){return _0.copy(e).applyQuaternion(this.quaternion),this.position.add(_0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(v0,e)}translateY(e){return this.translateOnAxis(y0,e)}translateZ(e){return this.translateOnAxis(M0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dh.copy(e):Dh.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Va,Dh,this.up):os.lookAt(Dh,Va,this.up),this.quaternion.setFromRotationMatrix(os),i&&(os.extractRotation(i.matrixWorld),fo.setFromRotationMatrix(os),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(b0),po.child=e,this.dispatchEvent(po),po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gv),vd.child=e,this.dispatchEvent(vd),vd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(b0),po.child=e,this.dispatchEvent(po),po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};gt.DEFAULT_UP=new P(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ei=new P,as=new P,yd=new P,ls=new P,mo=new P,go=new P,S0=new P,Md=new P,bd=new P,Sd=new P,wd=new mt,Td=new mt,Ed=new mt,Ci=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ei.subVectors(e,t),i.cross(Ei);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ei.subVectors(i,t),as.subVectors(n,t),yd.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(as),l=Ei.dot(yd),c=as.dot(as),h=as.dot(yd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(o,ls.y),l.addScaledVector(a,ls.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return wd.setScalar(0),Td.setScalar(0),Ed.setScalar(0),wd.fromBufferAttribute(e,t),Td.fromBufferAttribute(e,n),Ed.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(wd,r.x),o.addScaledVector(Td,r.y),o.addScaledVector(Ed,r.z),o}static isFrontFacing(e,t,n,i){return Ei.subVectors(n,t),as.subVectors(e,t),Ei.cross(as).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Ei.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;mo.subVectors(i,n),go.subVectors(r,n),Md.subVectors(e,n);let l=mo.dot(Md),c=go.dot(Md);if(l<=0&&c<=0)return t.copy(n);bd.subVectors(e,i);let h=mo.dot(bd),u=go.dot(bd);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(mo,o);Sd.subVectors(e,r);let d=mo.dot(Sd),m=go.dot(Sd);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(go,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return S0.subVectors(r,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(S0,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(mo,o).addScaledVector(go,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},Lh={h:0,s:0,l:0};ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=jp(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ad(o,r,e+1/3),this.g=Ad(o,r,e),this.b=Ad(o,r,e-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(e,t=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let n=rg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Ro(e.r),this.g=Ro(e.g),this.b=Ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return ft.workingToColorSpace(Sn.copy(this),e),Math.round(Xe(Sn.r*255,0,255))*65536+Math.round(Xe(Sn.g*255,0,255))*256+Math.round(Xe(Sn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,i=Sn.g,r=Sn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Dn){ft.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,i=Sn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(Lh);let n=el(Ns.h,Lh.h,t),i=el(Ns.s,Lh.s,t),r=el(Ns.l,Lh.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new ge;ge.NAMES=rg;xv=0,nn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Vs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==il&&(n.blendSrc=this.blendSrc),this.blendDst!==sl&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ii=class extends nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hs=_v();_u=class{static toHalfFloat(e){return Wn(e)}static fromHalfFloat(e){return Ka(e)}},Kt=new P,Uh=new K,vv=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uo,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uh.fromBufferAttribute(this,t),Uh.applyMatrix3(e),this.setXY(t,Uh.x,Uh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uo&&(e.usage=this.usage),e}},vu=class extends yt{constructor(e,t,n){super(new Int8Array(e),t,n)}},yu=class extends yt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Mu=class extends yt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},bu=class extends yt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Bo=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Su=class extends yt{constructor(e,t,n){super(new Int32Array(e),t,n)}},zo=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},wu=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Ka(this.array[e*this.itemSize]);return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=Wn(t),this}getY(e){let t=Ka(this.array[e*this.itemSize+1]);return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=Wn(t),this}getZ(e){let t=Ka(this.array[e*this.itemSize+2]);return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=Wn(t),this}getW(e){let t=Ka(this.array[e*this.itemSize+3]);return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=Wn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=Wn(t),this.array[e+1]=Wn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=Wn(t),this.array[e+1]=Wn(n),this.array[e+2]=Wn(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.array[e+0]=Wn(t),this.array[e+1]=Wn(n),this.array[e+2]=Wn(i),this.array[e+3]=Wn(r),this}},Se=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yv=0,gi=new Ge,Cd=new gt,xo=new P,si=new en,Ha=new en,cn=new P,$e=class s extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qp(e)?zo:Bo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,n){return gi.makeTranslation(e,t,n),this.applyMatrix4(gi),this}scale(e,t,n){return gi.makeScale(e,t,n),this.applyMatrix4(gi),this}lookAt(e){return Cd.lookAt(e),Cd.updateMatrix(),this.applyMatrix4(Cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ha.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(si.min,Ha.min),si.expandByPoint(cn),cn.addVectors(si.max,Ha.max),si.expandByPoint(cn)):(si.expandByPoint(Ha.min),si.expandByPoint(Ha.max))}si.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(xo.fromBufferAttribute(e,c),cn.add(xo)),i=Math.max(i,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;let c=new P,h=new P,u=new P,f=new K,d=new K,m=new K,x=new P,g=new P;function p(R,b,M){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),a[R].add(x),a[b].add(x),a[M].add(x),l[R].add(g),l[b].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,b=v.length;R<b;++R){let M=v[R],D=M.start,N=M.count;for(let k=D,B=D+N;k<B;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new P,y=new P,w=new P,T=new P;function C(R){w.fromBufferAttribute(i,R),T.copy(w);let b=a[R];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),y.crossVectors(T,b);let D=y.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,D)}for(let R=0,b=v.length;R<b;++R){let M=v[R],D=M.start,N=M.count;for(let k=D,B=D+N;k<B;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new yt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},w0=new Ge,hr=new ps,Nh=new jt,T0=new P,Fh=new P,Oh=new P,Bh=new P,Rd=new P,zh=new P,E0=new P,kh=new P,Ct=class extends gt{constructor(e=new $e,t=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){zh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Rd.fromBufferAttribute(u,e),o?zh.addScaledVector(Rd,h):zh.addScaledVector(Rd.sub(t),h))}t.add(zh)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nh.copy(n.boundingSphere),Nh.applyMatrix4(r),hr.copy(e.ray).recast(e.near),!(Nh.containsPoint(hr.origin)===!1&&(hr.intersectSphere(Nh,T0)===null||hr.origin.distanceToSquared(T0)>(e.far-e.near)**2))&&(w0.copy(r).invert(),hr.copy(e.ray).applyMatrix4(w0),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,w=_;y<w;y+=3){let T=a.getX(y),C=a.getX(y+1),R=a.getX(y+2);i=Vh(this,p,e,n,c,h,u,T,C,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);i=Vh(this,o,e,n,c,h,u,v,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,w=_;y<w;y+=3){let T=y,C=y+1,R=y+2;i=Vh(this,p,e,n,c,h,u,T,C,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,_=g+1,y=g+2;i=Vh(this,o,e,n,c,h,u,v,_,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};Yi=class s extends $e{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function m(x,g,p,v,_,y,w,T,C,R,b){let M=y/C,D=w/R,N=y/2,k=w/2,B=T/2,V=C+1,H=R+1,ee=0,X=0,ce=new P;for(let _e=0;_e<H;_e++){let Pe=_e*D-k;for(let it=0;it<V;it++){let pt=it*M-N;ce[x]=pt*v,ce[g]=Pe*_,ce[p]=B,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[g]=0,ce[p]=T>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(it/C),u.push(1-_e/R),ee+=1}}for(let _e=0;_e<R;_e++)for(let Pe=0;Pe<C;Pe++){let it=f+Pe+V*_e,pt=f+Pe+V*(_e+1),Tt=f+(Pe+1)+V*(_e+1),xt=f+(Pe+1)+V*_e;l.push(it,pt,xt),l.push(pt,Tt,xt),X+=6}a.addGroup(d,X,b),d+=X,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};nm={clone:Gr,merge:En},Sv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sv,this.fragmentShader=wv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gr(e.uniforms),this.uniformsGroups=bv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Cr=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fs=new P,A0=new K,C0=new K,Xt=class extends Cr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(Mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,t){return this.getViewBounds(e,A0,C0),t.subVectors(C0,A0)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_o=-90,vo=1,al=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xt(_o,vo,e,t);i.layers=this.layers,this.add(i);let r=new Xt(_o,vo,e,t);r.layers=this.layers,this.add(r);let o=new Xt(_o,vo,e,t);o.layers=this.layers,this.add(o);let a=new Xt(_o,vo,e,t);a.layers=this.layers,this.add(a);let l=new Xt(_o,vo,e,t);l.layers=this.layers,this.add(l);let c=new Xt(_o,vo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ws=class extends Jt{constructor(e=[],t=ji,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ll=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ws(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Yi(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:$i});r.uniforms.tEquirect.value=t;let o=new Ct(i,r),a=t.minFilter;return t.minFilter===ci&&(t.minFilter=Vt),new al(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},us=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tv={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new us;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cl=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ge(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},hl=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ms=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uo,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new P,Xs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ko=class extends nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ga=new P,Mo=new P,bo=new P,So=new K,Wa=new K,og=new Ge,Hh=new P,Xa=new P,Gh=new P,R0=new K,Pd=new K,P0=new K,ul=class extends gt{constructor(e=new ko){if(super(),this.isSprite=!0,this.type="Sprite",yo===void 0){yo=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pr(t,5);yo.setIndex([0,1,2,0,2,3]),yo.setAttribute("position",new Xs(n,3,0,!1)),yo.setAttribute("uv",new Xs(n,2,3,!1))}this.geometry=yo,this.material=e,this.center=new K(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mo.setFromMatrixScale(this.matrixWorld),og.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mo.multiplyScalar(-bo.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Wh(Hh.set(-.5,-.5,0),bo,o,Mo,i,r),Wh(Xa.set(.5,-.5,0),bo,o,Mo,i,r),Wh(Gh.set(.5,.5,0),bo,o,Mo,i,r),R0.set(0,0),Pd.set(1,0),P0.set(1,1);let a=e.ray.intersectTriangle(Hh,Xa,Gh,!1,Ga);if(a===null&&(Wh(Xa.set(-.5,.5,0),bo,o,Mo,i,r),Pd.set(0,1),a=e.ray.intersectTriangle(Hh,Gh,Xa,!1,Ga),a===null))return;let l=e.ray.origin.distanceTo(Ga);l<e.near||l>e.far||t.push({distance:l,point:Ga.clone(),uv:Ci.getInterpolation(Ga,Hh,Xa,Gh,R0,Pd,P0,new K),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Xh=new P,I0=new P,fl=class extends gt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Xh.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Xh);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Xh.setFromMatrixPosition(e.matrixWorld),I0.setFromMatrixPosition(this.matrixWorld);let n=Xh.distanceTo(I0)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},D0=new P,L0=new mt,U0=new mt,Ev=new P,N0=new Ge,qh=new P,Id=new jt,F0=new Ge,Dd=new ps,dl=class extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pu,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new en),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qh),this.boundingBox.expandByPoint(qh)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qh),this.boundingSphere.expandByPoint(qh)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Id.copy(this.boundingSphere),Id.applyMatrix4(i),e.ray.intersectsSphere(Id)!==!1&&(F0.copy(i).invert(),Dd.copy(e.ray).applyMatrix4(F0),!(this.boundingBox!==null&&Dd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Op?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;L0.fromBufferAttribute(i.attributes.skinIndex,e),U0.fromBufferAttribute(i.attributes.skinWeight,e),D0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=U0.getComponent(r);if(o!==0){let a=L0.getComponent(r);N0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ev.copy(D0).applyMatrix4(N0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Vo=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},mn=class extends Jt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Zt,h=Zt,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},O0=new Ge,Av=new Ge,pl=class s{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Av;O0.multiplyMatrices(a,t[r]),O0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mn(t,e,e,tn,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vo),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},gs=class extends yt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wo=new Ge,B0=new Ge,Yh=[],z0=new en,Cv=new Ge,qa=new Ct,Ya=new jt,qs=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Cv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new en),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wo),z0.copy(e.boundingBox).applyMatrix4(wo),this.boundingBox.union(z0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wo),Ya.copy(e.boundingSphere).applyMatrix4(wo),this.boundingSphere.union(Ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(n),e.ray.intersectsSphere(Ya)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,wo),B0.multiplyMatrices(n,wo),qa.matrixWorld=B0,qa.raycast(e,Yh);for(let o=0,a=Yh.length;o<a;o++){let l=Yh[o];l.instanceId=r,l.object=this,t.push(l)}Yh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new mn(new Float32Array(i*this.count),i,this.count,Hr,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ld=new P,Rv=new P,Pv=new je,Ai=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ld.subVectors(n,t).cross(Rv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ld),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pv.getNormalMatrix(e),i=this.coplanarPoint(Ld).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new jt,Iv=new K(.5,.5),Zh=new P,xs=class{constructor(e=new Ai,t=new Ai,n=new Ai,i=new Ai,r=new Ai,o=new Ai){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],_=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-o,d-h,p-m,w-v).normalize(),i[1].setComponents(c+o,d+h,p+m,w+v).normalize(),i[2].setComponents(c+a,d+u,p+x,w+_).normalize(),i[3].setComponents(c-a,d-u,p-x,w-_).normalize(),n)i[4].setComponents(l,f,g,y).normalize(),i[5].setComponents(c-l,d-f,p-g,w-y).normalize();else if(i[4].setComponents(c-l,d-f,p-g,w-y).normalize(),t===Xn)i[5].setComponents(c+l,d+f,p+g,w+y).normalize();else if(t===Sr)i[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=Iv.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Zh.x=i.normal.x>0?e.max.x:e.min.x,Zh.y=i.normal.y>0?e.max.y:e.min.y,Zh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Zh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gi=new Ge,Wi=new xs,ml=class s{constructor(){this.coordinateSystem=Xn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Gi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,i.coordinateSystem,i.reversedDepth),Wi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Gi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,i.coordinateSystem,i.reversedDepth),Wi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Gi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,i.coordinateSystem,i.reversedDepth),Wi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Gi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,i.coordinateSystem,i.reversedDepth),Wi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Gi.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,i.coordinateSystem,i.reversedDepth),Wi.containsPoint(e))return!0}return!1}clone(){return new s}};Zd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},Gn=new Ge,Uv=new ge(1,1,1),k0=new xs,Nv=new ml,Jh=new en,fr=new jt,Za=new P,V0=new P,Fv=new P,Nd=new Zd,wn=new Ct,$h=[];gl=class extends Ct{constructor(e,t,n=t*2,i){super(new $e,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new mn(t,e,e,tn,gn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new mn(t,e,e,ua,Mi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new mn(t,e,e,tn,gn);n.colorSpace=ft.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new yt(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new yt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Gn),this.getBoundingBoxAt(r,Jh).applyMatrix4(Gn),e.union(Jh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Gn),this.getBoundingSphereAt(r,fr).applyMatrix4(Gn),e.union(fr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Ud),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Gn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(Uv.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Ud),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);Ov(u,f,l);let d=u.itemSize;for(let m=u.count,x=c;m<x;m++){let g=l+m;for(let p=0;p<d;p++)f.setComponent(g,p,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)r.setX(h+f,l+o.getX(f));for(let f=o.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,m=d.array,x=e-u;for(let g=h;g<h+f;g++)m[g]=m[g]+x;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let m=f[d],{array:x,itemSize:g}=m;x.copyWithin(e*g,h*g,(h+u)*g),m.addUpdateRange(e*g,u*g)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new en,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(Za.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new jt;this.getBoundingBoxAt(e,Jh),Jh.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),Za.fromBufferAttribute(a,u),l=Math.max(l,r.center.distanceToSquared(Za))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Ud);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);dr(this._multiDrawCounts,i),dr(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),dr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),dr(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),dr(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new $e,this._initializeGeometry(r));let o=this.geometry;r.index&&dr(r.index.array,o.index.array);for(let a in r.attributes)dr(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;wn.material=this.material,wn.geometry.index=o.index,wn.geometry.attributes=o.attributes,wn.geometry.boundingBox===null&&(wn.geometry.boundingBox=new en),wn.geometry.boundingSphere===null&&(wn.geometry.boundingSphere=new jt);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];wn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,wn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,wn.geometry.boundingBox),this.getBoundingSphereAt(c,wn.geometry.boundingSphere),wn.raycast(e,$h);for(let u=0,f=$h.length;u<f;u++){let d=$h[u];d.object=this,d.batchId=a,t.push(d)}$h.length=0}wn.material=null,wn.geometry.index=null,wn.geometry.attributes={},wn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data,x=n.isArrayCamera?Nv:k0;f&&!n.isArrayCamera&&(Gn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),k0.setFromProjectionMatrix(Gn,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){Gn.copy(this.matrixWorld).invert(),Za.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Gn),V0.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Gn);for(let _=0,y=l.length;_<y;_++)if(l[_].visible&&l[_].active){let w=l[_].geometryIndex;this.getMatrixAt(_,Gn),this.getBoundingSphereAt(w,fr).applyMatrix4(Gn);let T=!1;if(f&&(T=!x.intersectsSphere(fr,n)),!T){let C=u[w],R=Fv.subVectors(fr.center,Za).dot(V0);Nd.push(C.start,C.count,R,_)}}let p=Nd.list,v=this.customSort;v===null?p.sort(r.transparent?Lv:Dv):v.call(this,p,n);for(let _=0,y=p.length;_<y;_++){let w=p[_];c[g]=w.start*a,h[g]=w.count,m[g]=w.index,g++}Nd.reset()}else for(let p=0,v=l.length;p<v;p++)if(l[p].visible&&l[p].active){let _=l[p].geometryIndex,y=!1;if(f&&(this.getMatrixAt(p,Gn),this.getBoundingSphereAt(_,fr).applyMatrix4(Gn),y=!x.intersectsSphere(fr,n)),!y){let w=u[_];c[g]=w.start*a,h[g]=w.count,m[g]=p,g++}}d.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},un=class extends nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tu=new P,Eu=new P,H0=new Ge,Ja=new ps,Kh=new jt,Fd=new P,G0=new P,Di=class extends gt{constructor(e=new $e,t=new un){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Tu.fromBufferAttribute(t,i-1),Eu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Tu.distanceTo(Eu);e.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kh.copy(n.boundingSphere),Kh.applyMatrix4(i),Kh.radius+=r,e.ray.intersectsSphere(Kh)===!1)return;H0.copy(i).invert(),Ja.copy(e.ray).applyMatrix4(H0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),v=h.getX(x+1),_=jh(this,e,Ja,l,p,v,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=jh(this,e,Ja,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=jh(this,e,Ja,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=jh(this,e,Ja,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};W0=new P,X0=new P,ai=class extends Di{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)W0.fromBufferAttribute(t,i),X0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+W0.distanceTo(X0);e.setAttribute("lineDistance",new Se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xl=class extends Di{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ho=class extends nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},q0=new Ge,Jd=new ps,Qh=new jt,eu=new P,Ys=class extends gt{constructor(e=new $e,t=new Ho){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qh.copy(n.boundingSphere),Qh.applyMatrix4(i),Qh.radius+=r,e.ray.intersectsSphere(Qh)===!1)return;q0.copy(i).invert(),Jd.copy(e.ray).applyMatrix4(q0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);eu.fromBufferAttribute(u,g),Y0(eu,g,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)eu.fromBufferAttribute(u,m),Y0(eu,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};_l=class extends Jt{constructor(e,t,n,i,r=Vt,o=Vt,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Au=class extends _l{constructor(e,t,n,i,r,o,a,l){super({},e,t,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Cu=class extends Jt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Zt,this.minFilter=Zt,this.generateMipmaps=!1,this.needsUpdate=!0}},Ir=class extends Jt{constructor(e,t,n,i,r,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Ru=class extends Ir{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Tn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pu=class extends Ir{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,ji),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Go=class extends Jt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zs=class extends Jt{constructor(e,t,n=Mi,i,r,o,a=Zt,l=Zt,c,h=br,u=1){if(h!==br&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ri(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wo=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vl=class s extends $e{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+r,x=i+1,g=new P,p=new P;for(let v=0;v<=m;v++){let _=0,y=0,w=0,T=0;if(v<=n){let b=v/n,M=b*Math.PI/2;y=-h-e*Math.cos(M),w=e*Math.sin(M),T=-e*Math.cos(M),_=b*u}else if(v<=n+r){let b=(v-n)/r;y=-h+b*t,w=e,T=0,_=u+b*f}else{let b=(v-n-r)/n,M=b*Math.PI/2;y=h+e*Math.sin(M),w=e*Math.cos(M),T=e*Math.sin(M),_=u+f+b*u}let C=Math.max(0,Math.min(1,_/d)),R=0;v===0?R=.5/i:v===m&&(R=-.5/i);for(let b=0;b<=i;b++){let M=b/i,D=M*Math.PI*2,N=Math.sin(D),k=Math.cos(D);p.x=-w*k,p.y=y,p.z=w*N,a.push(p.x,p.y,p.z),g.set(-w*k,T,w*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+R,C)}if(v>0){let b=(v-1)*x;for(let M=0;M<i;M++){let D=b+M,N=b+M+1,k=v*x+M,B=v*x+M+1;o.push(D,N,k),o.push(N,B,k)}}}this.setIndex(o),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},yl=class s extends $e{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new K;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(a,3)),this.setAttribute("uv",new Se(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_s=class s extends $e{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(d,2));function v(){let y=new P,w=new P,T=0,C=(t-e)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,D=M*(t-e)+e;for(let N=0;N<=i;N++){let k=N/i,B=k*l+a,V=Math.sin(B),H=Math.cos(B);w.x=D*V,w.y=-M*n+g,w.z=D*H,u.push(w.x,w.y,w.z),y.set(V,C,H).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-M),b.push(m++)}x.push(b)}for(let R=0;R<i;R++)for(let b=0;b<r;b++){let M=x[b][R],D=x[b+1][R],N=x[b+1][R+1],k=x[b][R+1];(e>0||b!==0)&&(h.push(M,D,k),T+=3),(t>0||b!==r-1)&&(h.push(D,N,k),T+=3)}c.addGroup(p,T,0),p+=T}function _(y){let w=m,T=new K,C=new P,R=0,b=y===!0?e:t,M=y===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let D=m;for(let N=0;N<=i;N++){let B=N/i*l+a,V=Math.cos(B),H=Math.sin(B);C.x=b*H,C.y=g*M,C.z=b*V,u.push(C.x,C.y,C.z),f.push(0,M,0),T.x=V*.5+.5,T.y=H*.5*M+.5,d.push(T.x,T.y),m++}for(let N=0;N<i;N++){let k=w+N,B=D+N;y===!0?h.push(B,B+1,k):h.push(B+1,B,k),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Js=class s extends _s{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vs=class s extends $e{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new P,y=new P,w=new P;for(let T=0;T<t.length;T+=3)d(t[T+0],_),d(t[T+1],y),d(t[T+2],w),l(_,y,w,v)}function l(v,_,y,w){let T=w+1,C=[];for(let R=0;R<=T;R++){C[R]=[];let b=v.clone().lerp(y,R/T),M=_.clone().lerp(y,R/T),D=T-R;for(let N=0;N<=D;N++)N===0&&R===T?C[R][N]=b:C[R][N]=b.clone().lerp(M,N/D)}for(let R=0;R<T;R++)for(let b=0;b<2*(T-R)-1;b++){let M=Math.floor(b/2);b%2===0?(f(C[R][M+1]),f(C[R+1][M]),f(C[R][M])):(f(C[R][M+1]),f(C[R+1][M+1]),f(C[R+1][M]))}}function c(v){let _=new P;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new P;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;o.push(y,1-w)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],w=o[v+4],T=Math.max(_,y,w),C=Math.min(_,y,w);T>.9&&C<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function m(){let v=new P,_=new P,y=new P,w=new P,T=new K,C=new K,R=new K;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),T.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),w.copy(v).add(_).add(y).divideScalar(3);let D=g(w);x(T,M+0,v,D),x(C,M+2,_,D),x(R,M+4,y,D)}}function x(v,_,y,w){w<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Ml=class s extends vs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},tu=new P,nu=new P,Od=new P,iu=new Ci,bl=class extends $e{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Mr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=iu;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),iu.getNormal(Od),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let _=(v+1)%3,y=u[v],w=u[_],T=iu[h[v]],C=iu[h[_]],R=`${y}_${w}`,b=`${w}_${y}`;b in f&&f[b]?(Od.dot(f[b].normal)<=r&&(d.push(T.x,T.y,T.z),d.push(C.x,C.y,C.z)),f[b]=null):R in f||(f[R]={index0:c[v],index1:c[_],normal:Od.clone()})}}for(let m in f)if(f[m]){let{index0:x,index1:g}=f[m];tu.fromBufferAttribute(a,x),nu.fromBufferAttribute(a,g),d.push(tu.x,tu.y,tu.z),d.push(nu.x,nu.y,nu.z)}this.setAttribute("position",new Se(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new K:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new Ge;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Xe(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dr=class extends Yn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new K){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sl=class extends Dr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};su=new P,Bd=new im,zd=new im,kd=new im,wl=class extends Yn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(su.subVectors(i[0],i[1]).add(i[0]),c=su);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(su.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=su),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Bd.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),zd.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),kd.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Bd.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zd.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),kd.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bd.calc(l),zd.calc(l),kd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Xo=class extends Yn{constructor(e=new K,t=new K,n=new K,i=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new K){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nl(e,i.x,r.x,o.x,a.x),nl(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends Yn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(nl(e,i.x,r.x,o.x,a.x),nl(e,i.y,r.y,o.y,a.y),nl(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends Yn{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Yn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends Yn{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(tl(e,i.x,r.x,o.x),tl(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends Yn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(tl(e,i.x,r.x,o.x),tl(e,i.y,r.y,o.y),tl(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new K){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Z0(a,l.x,c.x,h.x,u.x),Z0(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new K().fromArray(i))}return this}},Iu=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:wl,CubicBezierCurve:Xo,CubicBezierCurve3:Tl,EllipseCurve:Dr,LineCurve:qo,LineCurve3:El,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:Zo,SplineCurve:Jo}),Al=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Iu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Iu[i.type]().fromJSON(i))}return this}},Lr=class extends Al{constructor(e){super(),this.type="Path",this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qo(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Yo(this.currentPoint.clone(),new K(e,t),new K(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Xo(this.currentPoint.clone(),new K(e,t),new K(n,i),new K(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Dr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xi=class extends Lr{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Lr().fromJSON(i))}return this}};jd=class{static triangulate(e,t,n=2){return Xv(e,t,n)}},xi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];$0(e),K0(n,e);let o=e.length;t.forEach($0);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,K0(n,t[l]);let a=jd.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Il=class s extends $e{constructor(e=new Xi([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Se(i,3)),this.setAttribute("uv",new Se(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:l2,_,y=!1,w,T,C,R;p&&(_=p.getSpacedPoints(h),y=!0,f=!1,w=p.computeFrenetFrames(h,!1),T=new P,C=new P,R=new P),f||(g=0,d=0,m=0,x=0);let b=a.extractPoints(c),M=b.shape,D=b.holes;if(!xi.isClockWise(M)){M=M.reverse();for(let ie=0,j=D.length;ie<j;ie++){let $=D[ie];xi.isClockWise($)&&(D[ie]=$.reverse())}}function k(ie){let $=10000000000000001e-36,J=ie[0];for(let de=1;de<=ie.length;de++){let re=de%ie.length,pe=ie[re],et=pe.x-J.x,Ke=pe.y-J.y,I=et*et+Ke*Ke,S=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(J.x),Math.abs(J.y)),z=$*S*S;if(I<=z){ie.splice(re,1),de--;continue}J=pe}}k(M),D.forEach(k);let B=D.length,V=M;for(let ie=0;ie<B;ie++){let j=D[ie];M=M.concat(j)}function H(ie,j,$){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(j,$)}let ee=M.length;function X(ie,j,$){let J,de,re,pe=ie.x-j.x,et=ie.y-j.y,Ke=$.x-ie.x,I=$.y-ie.y,S=pe*pe+et*et,z=pe*I-et*Ke;if(Math.abs(z)>Number.EPSILON){let q=Math.sqrt(S),ne=Math.sqrt(Ke*Ke+I*I),Y=j.x-et/q,Be=j.y+pe/q,ue=$.x-I/ne,Ne=$.y+Ke/ne,Fe=((ue-Y)*I-(Ne-Be)*Ke)/(pe*I-et*Ke);J=Y+pe*Fe-ie.x,de=Be+et*Fe-ie.y;let oe=J*J+de*de;if(oe<=2)return new K(J,de);re=Math.sqrt(oe/2)}else{let q=!1;pe>Number.EPSILON?Ke>Number.EPSILON&&(q=!0):pe<-Number.EPSILON?Ke<-Number.EPSILON&&(q=!0):Math.sign(et)===Math.sign(I)&&(q=!0),q?(J=-et,de=pe,re=Math.sqrt(S)):(J=pe,de=et,re=Math.sqrt(S/2))}return new K(J/re,de/re)}let ce=[];for(let ie=0,j=V.length,$=j-1,J=ie+1;ie<j;ie++,$++,J++)$===j&&($=0),J===j&&(J=0),ce[ie]=X(V[ie],V[$],V[J]);let _e=[],Pe,it=ce.concat();for(let ie=0,j=B;ie<j;ie++){let $=D[ie];Pe=[];for(let J=0,de=$.length,re=de-1,pe=J+1;J<de;J++,re++,pe++)re===de&&(re=0),pe===de&&(pe=0),Pe[J]=X($[J],$[re],$[pe]);_e.push(Pe),it=it.concat(Pe)}let pt;if(g===0)pt=xi.triangulateShape(V,D);else{let ie=[],j=[];for(let $=0;$<g;$++){let J=$/g,de=d*Math.cos(J*Math.PI/2),re=m*Math.sin(J*Math.PI/2)+x;for(let pe=0,et=V.length;pe<et;pe++){let Ke=H(V[pe],ce[pe],re);ke(Ke.x,Ke.y,-de),J===0&&ie.push(Ke)}for(let pe=0,et=B;pe<et;pe++){let Ke=D[pe];Pe=_e[pe];let I=[];for(let S=0,z=Ke.length;S<z;S++){let q=H(Ke[S],Pe[S],re);ke(q.x,q.y,-de),J===0&&I.push(q)}J===0&&j.push(I)}}pt=xi.triangulateShape(ie,j)}let Tt=pt.length,xt=m+x;for(let ie=0;ie<ee;ie++){let j=f?H(M[ie],it[ie],xt):M[ie];y?(C.copy(w.normals[0]).multiplyScalar(j.x),T.copy(w.binormals[0]).multiplyScalar(j.y),R.copy(_[0]).add(C).add(T),ke(R.x,R.y,R.z)):ke(j.x,j.y,0)}for(let ie=1;ie<=h;ie++)for(let j=0;j<ee;j++){let $=f?H(M[j],it[j],xt):M[j];y?(C.copy(w.normals[ie]).multiplyScalar($.x),T.copy(w.binormals[ie]).multiplyScalar($.y),R.copy(_[ie]).add(C).add(T),ke(R.x,R.y,R.z)):ke($.x,$.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let j=ie/g,$=d*Math.cos(j*Math.PI/2),J=m*Math.sin(j*Math.PI/2)+x;for(let de=0,re=V.length;de<re;de++){let pe=H(V[de],ce[de],J);ke(pe.x,pe.y,u+$)}for(let de=0,re=D.length;de<re;de++){let pe=D[de];Pe=_e[de];for(let et=0,Ke=pe.length;et<Ke;et++){let I=H(pe[et],Pe[et],J);y?ke(I.x,I.y+_[h-1].y,_[h-1].x+$):ke(I.x,I.y,u+$)}}}Z(),se();function Z(){let ie=i.length/3;if(f){let j=0,$=ee*j;for(let J=0;J<Tt;J++){let de=pt[J];Ue(de[2]+$,de[1]+$,de[0]+$)}j=h+g*2,$=ee*j;for(let J=0;J<Tt;J++){let de=pt[J];Ue(de[0]+$,de[1]+$,de[2]+$)}}else{for(let j=0;j<Tt;j++){let $=pt[j];Ue($[2],$[1],$[0])}for(let j=0;j<Tt;j++){let $=pt[j];Ue($[0]+ee*h,$[1]+ee*h,$[2]+ee*h)}}n.addGroup(ie,i.length/3-ie,0)}function se(){let ie=i.length/3,j=0;Re(V,j),j+=V.length;for(let $=0,J=D.length;$<J;$++){let de=D[$];Re(de,j),j+=de.length}n.addGroup(ie,i.length/3-ie,1)}function Re(ie,j){let $=ie.length;for(;--$>=0;){let J=$,de=$-1;de<0&&(de=ie.length-1);for(let re=0,pe=h+g*2;re<pe;re++){let et=ee*re,Ke=ee*(re+1),I=j+J+et,S=j+de+et,z=j+de+Ke,q=j+J+Ke;ct(I,S,z,q)}}}function ke(ie,j,$){l.push(ie),l.push(j),l.push($)}function Ue(ie,j,$){Pt(ie),Pt(j),Pt($);let J=i.length/3,de=v.generateTopUV(n,i,J-3,J-2,J-1);L(de[0]),L(de[1]),L(de[2])}function ct(ie,j,$,J){Pt(ie),Pt(j),Pt(J),Pt(j),Pt($),Pt(J);let de=i.length/3,re=v.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);L(re[0]),L(re[1]),L(re[3]),L(re[1]),L(re[2]),L(re[3])}function Pt(ie){i.push(l[ie*3+0]),i.push(l[ie*3+1]),i.push(l[ie*3+2])}function L(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return c2(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Iu[i.type]().fromJSON(i)),new s(n,e.options)}},l2={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new K(r,o),new K(a,l),new K(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new K(o,1-l),new K(c,1-u),new K(f,1-m),new K(x,1-p)]:[new K(a,1-l),new K(h,1-u),new K(d,1-m),new K(g,1-p)]}};Dl=class s extends vs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ll=class s extends $e{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xe(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new P,f=new K,d=new P,m=new P,x=new P,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let v=0;v<=t;v++){let _=n+v*h*i,y=Math.sin(_),w=Math.cos(_);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*y,u.y=e[T].y,u.z=e[T].x*w,o.push(u.x,u.y,u.z),f.x=v/t,f.y=T/(e.length-1),a.push(f.x,f.y);let C=l[3*T+0]*y,R=l[3*T+1],b=l[3*T+0]*w;c.push(C,R,b)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,w=y,T=y+e.length,C=y+e.length+1,R=y+1;r.push(w,T,R),r.push(C,R,T)}this.setIndex(r),this.setAttribute("position",new Se(o,3)),this.setAttribute("uv",new Se(a,2)),this.setAttribute("normal",new Se(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ko=class s extends vs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},vi=class s extends $e{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<c;_++){let y=_*u-r;m.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,y=v+c*(p+1),w=v+1+c*(p+1),T=v+1+c*p;d.push(_,y,T),d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Ul=class s extends $e{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new P,m=new K;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let v=p+g,_=v,y=v+n+1,w=v+n+2,T=v+1;a.push(_,y,T),a.push(y,w,T)}}this.setIndex(a),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Nl=class s extends $e{constructor(e=new Xi([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Se(i,3)),this.setAttribute("normal",new Se(r,3)),this.setAttribute("uv",new Se(o,2));function c(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;xi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let v=m[g];xi.isClockWise(v)===!0&&(m[g]=v.reverse())}let x=xi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let v=m[g];d=d.concat(v)}for(let g=0,p=d.length;g<p;g++){let v=d[g];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=x.length;g<p;g++){let v=x[g],_=v[0]+u,y=v[1]+u,w=v[2]+u;n.push(_,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return h2(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};ys=class s extends $e{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let T=w/t;u.x=-e*Math.cos(i+T*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+T*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+y,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],y=h[p][v],w=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&d.push(_,y,T),(p!==n-1||l<Math.PI)&&d.push(y,w,T)}this.setIndex(d),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(x,3)),this.setAttribute("uv",new Se(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Fl=class s extends vs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Nr=class s extends $e{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let x=m/i*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,v=(i+1)*d+m;o.push(x,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ol=class s extends $e{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new P,f=new P,d=new P,m=new P,x=new P,g=new P,p=new P;for(let _=0;_<=n;++_){let y=_/n*r*Math.PI*2;v(y,r,o,e,d),v(y+.01,r,o,e,m),g.subVectors(m,d),p.addVectors(m,d),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let w=0;w<=i;++w){let T=w/i*Math.PI*2,C=-t*Math.cos(T),R=t*Math.sin(T);u.x=d.x+(C*p.x+R*x.x),u.y=d.y+(C*p.y+R*x.y),u.z=d.z+(C*p.z+R*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(w/i)}}for(let _=1;_<=n;_++)for(let y=1;y<=i;y++){let w=(i+1)*(_-1)+(y-1),T=(i+1)*_+(y-1),C=(i+1)*_+y,R=(i+1)*(_-1)+y;a.push(w,T,R),a.push(T,C,R)}this.setIndex(a),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2));function v(_,y,w,T,C){let R=Math.cos(_),b=Math.sin(_),M=w/y*_,D=Math.cos(M);C.x=T*(2+D)*.5*R,C.y=T*(2+D)*b*.5,C.z=T*Math.sin(M)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Bl=class s extends $e{constructor(e=new Zo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new K,h=new P,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(d,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),v(),p()}function g(_){h=e.getPointAt(_/t,h);let y=o.normals[_],w=o.binormals[_];for(let T=0;T<=i;T++){let C=T/i*Math.PI*2,R=Math.sin(C),b=-Math.cos(C);l.x=b*y.x+R*w.x,l.y=b*y.y+R*w.y,l.z=b*y.z+R*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=i;y++){let w=(i+1)*(_-1)+(y-1),T=(i+1)*_+(y-1),C=(i+1)*_+y,R=(i+1)*(_-1)+y;m.push(w,T,R),m.push(T,C,R)}}function v(){for(let _=0;_<=t;_++)for(let y=0;y<=i;y++)c.x=_/t,c.y=y/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Iu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},zl=class extends $e{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,r=new P;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let m=f,x=f+d;m<x;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),v=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,v),j0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),j0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Se(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};Q0=Object.freeze({__proto__:null,BoxGeometry:Yi,CapsuleGeometry:vl,CircleGeometry:yl,ConeGeometry:Js,CylinderGeometry:_s,DodecahedronGeometry:Ml,EdgesGeometry:bl,ExtrudeGeometry:Il,IcosahedronGeometry:Dl,LatheGeometry:Ll,OctahedronGeometry:Ko,PlaneGeometry:vi,PolyhedronGeometry:vs,RingGeometry:Ul,ShapeGeometry:Nl,SphereGeometry:ys,TetrahedronGeometry:Fl,TorusGeometry:Nr,TorusKnotGeometry:Ol,TubeGeometry:Bl,WireframeGeometry:zl}),kl=class extends nn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ge(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Vl=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jo=class extends nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hl=class extends jo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Gl=class extends nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ge(16777215),this.specular=new ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wl=class extends nn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ge(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xl=class extends nn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},ql=class extends nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qo=class extends nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ea=class extends nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Yl=class extends nn{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ge(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ws,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zl=class extends un{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};Du=class{static convertArray(e,t){return yr(e,t)}static isTypedArray(e){return ug(e)}static getKeyframeOrder(e){return fg(e)}static sortedArray(e,t,n){return Qd(e,t,n)}static flattenJSON(e,t,n,i){sm(e,t,n,i)}static subclip(e,t,n,i,r=30){return u2(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return f2(e,t,n,i)}},$s=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jl=class extends $s{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zs,endingEnd:zs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ks:r=e,a=2*t-n;break;case Do:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ks:o=e,l=2*n-t;break;case Do:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+v*o[c+w]+_*o[l+w]+y*o[u+w];return r}},ta=class extends $s{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},$l=class extends $s{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case rl:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&ug(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=rl;Zi=class extends Un{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Io;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;na=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};na.prototype.ValueTypeName="color";Ks=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};Ks.prototype.ValueTypeName="number";Kl=class extends $s{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},js=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Kl(this.times,this.values,this.getValueSize(),e)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;Ji=class extends Un{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Io;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;Qs=class extends Un{constructor(e,t,n,i){super(e,t,n,i)}};Qs.prototype.ValueTypeName="vector";er=class{constructor(e="",t=-1,n=[],i=nh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ri(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(p2(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Un.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=fg(l);l=Qd(l,1,h),c=Qd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ks(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];sm(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let v=0;v!==f[m].morphTargets.length;++v){let _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new Ks(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Qs,d+".position",f,"pos",i),n(js,d+".quaternion",f,"rot",i),n(Qs,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};Pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},ia=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rm=new ia,_n=class{constructor(e){this.manager=e!==void 0?e:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_n.DEFAULT_MATERIAL_NAME="__DEFAULT";cs={},ep=class extends Error{constructor(e,t){super(e),this.response=t}},yi=class extends _n{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Pi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(cs[e]!==void 0){cs[e].push({onLoad:t,onProgress:n,onError:i});return}cs[e]=[],cs[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=cs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,C=h.length;T<C;T++){let R=h[T];R.onProgress&&R.onProgress(w)}p.enqueue(y),v()}},_=>{p.error(_)})}}});return new Response(g)}else throw new ep(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Pi.add(`file:${e}`,c);let h=cs[e];delete cs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=cs[e];if(h===void 0)throw this.manager.itemError(e),c;delete cs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Lu=class extends _n{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new yi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=er.parse(e[n]);t.push(i)}return t}},Uu=class extends _n{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new Ir,l=new yi(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(f){let d=r.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(a.minFilter=Vt),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else l.load(e,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){o[m]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)o[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+x]),o[m].format=f.format,o[m].width=f.width,o[m].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Vt),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},To=new WeakMap,tr=class extends _n{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=To.get(o);u===void 0&&(u=[],To.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=No("img");function l(){h(),t&&t(this);let u=To.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}To.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),Pi.remove(`image:${e}`);let f=To.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}To.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Nu=class extends _n{constructor(e){super(e)}load(e,t,n,i){let r=new Ws;r.colorSpace=Dn;let o=new tr(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Fu=class extends _n{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new mn,a=new yi(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Tn,o.wrapT=c.wrapT!==void 0?c.wrapT:Tn,o.magFilter=c.magFilter!==void 0?c.magFilter:Vt,o.minFilter=c.minFilter!==void 0?c.minFilter:Vt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=ci),c.mipmapCount===1&&(o.minFilter=Vt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}},Fr=class extends _n{constructor(e){super(e)}load(e,t,n,i){let r=new Jt,o=new tr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Li=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},jl=class extends Li{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vd=new Ge,e1=new P,t1=new P,Ql=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;e1.setFromMatrixPosition(e.matrixWorld),t.position.copy(e1),t1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(t1),t.updateMatrixWorld(),Vd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tp=class extends Ql{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=wr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ec=class extends Li{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new tp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},n1=new Ge,$a=new P,Hd=new P,np=class extends Ql{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new K(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$a.setFromMatrixPosition(e.matrixWorld),n.position.copy($a),Hd.copy(n.position),Hd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hd),n.updateMatrixWorld(),i.makeTranslation(-$a.x,-$a.y,-$a.z),n1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(n1,n.coordinateSystem,n.reversedDepth)}},tc=class extends Li{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new np}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ms=class extends Cr{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ip=class extends Ql{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nc=class extends Li{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new ip}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ic=class extends Li{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},sc=class extends Li{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},rc=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new P)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},oc=class extends Li{constructor(e=new rc,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},ac=class s extends _n{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new yi(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new ge().setHex(o.value);break;case"v2":i.uniforms[r].value=new K().fromArray(o.value);break;case"v3":i.uniforms[r].value=new P().fromArray(o.value);break;case"v4":i.uniforms[r].value=new mt().fromArray(o.value);break;case"m3":i.uniforms[r].value=new je().fromArray(o.value);break;case"m4":i.uniforms[r].value=new Ge().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new K().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:kl,SpriteMaterial:ko,RawShaderMaterial:Vl,ShaderMaterial:hn,PointsMaterial:Ho,MeshPhysicalMaterial:Hl,MeshStandardMaterial:jo,MeshPhongMaterial:Gl,MeshToonMaterial:Wl,MeshNormalMaterial:Xl,MeshLambertMaterial:ql,MeshDepthMaterial:Qo,MeshDistanceMaterial:ea,MeshBasicMaterial:Ii,MeshMatcapMaterial:Yl,LineDashedMaterial:Zl,LineBasicMaterial:un,Material:nn};return new t[e]}},sa=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},lc=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},cc=class extends _n{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new yi(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,m){if(t[m]!==void 0)return t[m];let g=d.interleavedBuffers[m],p=r(d,g.buffer),v=Co(g.type,p),_=new Pr(v,g.stride);return _.uuid=g.uuid,t[m]=_,_}function r(d,m){if(n[m]!==void 0)return n[m];let g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=e.isInstancedBufferGeometry?new lc:new $e,a=e.data.index;if(a!==void 0){let d=Co(a.type,a.array);o.setIndex(new yt(d,1))}let l=e.data.attributes;for(let d in l){let m=l[d],x;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);x=new Xs(g,m.itemSize,m.offset,m.normalized)}else{let g=Co(m.type,m.array),p=m.isInstancedBufferAttribute?gs:yt;x=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(x.name=m.name),m.usage!==void 0&&x.setUsage(m.usage),o.setAttribute(d,x)}let c=e.data.morphAttributes;if(c)for(let d in c){let m=c[d],x=[];for(let g=0,p=m.length;g<p;g++){let v=m[g],_;if(v.isInterleavedBufferAttribute){let y=i(e.data,v.data);_=new Xs(y,v.itemSize,v.offset,v.normalized)}else{let y=Co(v.type,v.array);_=new yt(y,v.itemSize,v.normalized)}v.name!==void 0&&(_.name=v.name),x.push(_)}o.morphAttributes[d]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){let x=u[d];o.addGroup(x.start,x.count,x.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new jt().fromJSON(f)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},Ou=class extends _n{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?sa.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new yi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?sa.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new yi(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,o),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,r,l,a,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,i,a,o,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Xi().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new pl().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new cc;for(let r=0,o=e.length;r<o;r++){let a,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in Q0?a=Q0[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new ac;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let l=e[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=er.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:Co(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new ia(t);r=new tr(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],f=u.url;if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new mn(p.data,p.width,p.height)))}i[u.uuid]=new Ri(d)}else{let d=a(u.url);i[u.uuid]=new Ri(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:Co(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new tr(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let l=e[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=await r(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new mn(m.data,m.width,m.height)))}n[l.uuid]=new Ri(h)}else{let h=await r(l.url);n[l.uuid]=new Ri(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=t[a.image],c=l.data,h;Array.isArray(c)?(h=new Ws,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new mn:h=new Jt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,m2)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],i1),h.wrapT=n(a.wrap[1],i1)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,s1)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,s1)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,x=f.length;m<x;m++){let g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":o=new ms,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new ge(e.background):o.background=c(e.background)),e.environment!==void 0&&(o.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new hl(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new cl(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Xt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new Ms(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new ic(e.color,e.intensity);break;case"DirectionalLight":o=new nc(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new tc(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new sc(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new ec(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new jl(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new oc().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=l(e.material),o=new dl(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=l(e.material),o=new Ct(h,u);break;case"InstancedMesh":h=a(e.geometry),u=l(e.material);let f=e.count,d=e.instanceMatrix,m=e.instanceColor;o=new qs(h,u,f),o.instanceMatrix=new gs(new Float32Array(d.array),16),m!==void 0&&(o.instanceColor=new gs(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=l(e.material),o=new gl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(x=>{let g=null,p=null;return x.boundingBox!==void 0&&(g=new en().fromJSON(x.boundingBox)),x.boundingSphere!==void 0&&(p=new jt().fromJSON(x.boundingSphere)),{...x,boundingBox:g,boundingSphere:p}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=c(e.matricesTexture.uuid),o._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new jt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new en().fromJSON(e.boundingBox));break;case"LOD":o=new fl;break;case"Line":o=new Di(a(e.geometry),l(e.material));break;case"LineLoop":o=new xl(a(e.geometry),l(e.material));break;case"LineSegments":o=new ai(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":o=new Ys(a(e.geometry),l(e.material));break;case"Sprite":o=new ul(l(e.material));break;case"Group":o=new us;break;case"Bone":o=new Vo;break;default:o=new gt}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,r))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let m=f[d];o.animations.push(r[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let m=f[d],x=o.getObjectByProperty("uuid",m.object);x!==void 0&&o.addLevel(x,m.distance,m.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new gt}})}},m2={UVMapping:bc,CubeReflectionMapping:ji,CubeRefractionMapping:bs,EquirectangularReflectionMapping:la,EquirectangularRefractionMapping:ca,CubeUVReflectionMapping:Or},i1={RepeatWrapping:_i,ClampToEdgeWrapping:Tn,MirroredRepeatWrapping:Po},s1={NearestFilter:Zt,NearestMipmapNearestFilter:Tf,NearestMipmapLinearFilter:Br,LinearFilter:Vt,LinearMipmapNearestFilter:ha,LinearMipmapLinearFilter:ci},Gd=new WeakMap,Bu=class extends _n{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Gd.has(o)===!0)i&&i(Gd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Gd.set(l,c),Pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ra=class{static getContext(){return au===void 0&&(au=new(window.AudioContext||window.webkitAudioContext)),au}static setContext(e){au=e}},zu=class extends _n{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new yi(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{let c=l.slice(0);ra.getContext().decodeAudioData(c,function(u){t(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(e)}}},r1=new Ge,o1=new Ge,pr=new Ge,ku=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Xt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Xt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,pr.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(Mr*t.fov*.5)/t.zoom,a,l;o1.elements[12]=-i,r1.elements[12]=i,a=-o*t.aspect+r,l=o*t.aspect+r,pr.elements[0]=2*t.near/(l-a),pr.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(pr),a=-o*t.aspect-r,l=o*t.aspect-r,pr.elements[0]=2*t.near/(l-a),pr.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(pr)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(o1),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(r1)}},hc=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},uc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},mr=new P,Wd=new pn,g2=new P,gr=new P,xr=new P,Vu=class extends gt{constructor(){super(),this.type="AudioListener",this.context=ra.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new uc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(mr,Wd,g2),gr.set(0,0,-1).applyQuaternion(Wd),xr.set(0,1,0).applyQuaternion(Wd),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(mr.x,n),t.positionY.linearRampToValueAtTime(mr.y,n),t.positionZ.linearRampToValueAtTime(mr.z,n),t.forwardX.linearRampToValueAtTime(gr.x,n),t.forwardY.linearRampToValueAtTime(gr.y,n),t.forwardZ.linearRampToValueAtTime(gr.z,n),t.upX.linearRampToValueAtTime(xr.x,n),t.upY.linearRampToValueAtTime(xr.y,n),t.upZ.linearRampToValueAtTime(xr.z,n)}else t.setPosition(mr.x,mr.y,mr.z),t.setOrientation(gr.x,gr.y,gr.z,xr.x,xr.y,xr.z)}},fc=class extends gt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},_r=new P,a1=new pn,x2=new P,vr=new P,Hu=class extends fc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(_r,a1,x2),vr.set(0,0,1).applyQuaternion(a1);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(_r.x,n),t.positionY.linearRampToValueAtTime(_r.y,n),t.positionZ.linearRampToValueAtTime(_r.z,n),t.orientationX.linearRampToValueAtTime(vr.x,n),t.orientationY.linearRampToValueAtTime(vr.y,n),t.orientationZ.linearRampToValueAtTime(vr.z,n)}else t.setPosition(_r.x,_r.y,_r.z),t.setOrientation(vr.x,vr.y,vr.z)}},Gu=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},dc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){pn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;pn.multiplyQuaternionsFlat(e,o,e,t,e,n),pn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},om="\\[\\]\\.:\\/",_2=new RegExp("["+om+"]","g"),am="[^"+om+"]",v2="[^"+om.replace("\\.","")+"]",y2=/((?:WC+[\/:])*)/.source.replace("WC",am),M2=/(WCOD+)?/.source.replace("WCOD",v2),b2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",am),S2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",am),w2=new RegExp("^"+y2+M2+b2+S2+"$"),T2=["material","materials","bones","map"],sp=class{constructor(e,t,n){let i=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_2,"")}static parseTrackName(e){let t=w2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);T2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=sp;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Wu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ri(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,m=t[d];if(m===void 0){m=l++,t[d]=m,e.push(f);for(let x=0,g=o;x!==g;++x)r[x].push(new St(f,n[x],i[x]))}else if(m<c){a=e[m];let x=--c,g=e[x];t[g.uuid]=m,e[m]=g,t[d]=x,e[x]=f;for(let p=0,v=o;p!==v;++p){let _=r[p],y=_[x],w=_[m];_[m]=y,w===void 0&&(w=new St(f,n[p],i[p])),_[x]=w}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,f=e[u];t[f.uuid]=h,e[h]=f,t[c]=u,e[u]=l;for(let d=0,m=i;d!==m;++d){let x=n[d],g=x[u],p=x[h];x[h]=g,x[u]=p}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let f=--r,d=e[f],m=--o,x=e[m];t[d.uuid]=u,e[u]=d,t[x.uuid]=f,e[f]=x,e.pop();for(let g=0,p=i;g!==p;++g){let v=n[g],_=v[f],y=v[m];v[u]=_,v[f]=y,v.pop()}}else{let f=--o,d=e[f];f>0&&(t[d.uuid]=u),e[u]=d,e.pop();for(let m=0,x=i;m!==x;++m){let g=n[m];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(u);for(let f=h,d=l.length;f!==d;++f){let m=l[f];u[f]=new St(m,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=e[a];t[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},pc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:zs,endingEnd:zs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=kp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Lf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case nh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Vp;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===zp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ks,i.endingEnd=ks):(e?i.endingStart=this.zeroSlopeAtStart?ks:zs:i.endingStart=Do,t?i.endingEnd=this.zeroSlopeAtEnd?ks:zs:i.endingEnd=Do)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},E2=new Float32Array(1),Xu=class extends oi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new dc(St.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ta(new Float32Array(2),new Float32Array(2),1,E2),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?er.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=nh),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new pc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?er.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},qu=class extends Oo{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new Er(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Yu=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},A2=0,Zu=class extends oi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:A2++}),this.name="",this.usage=Uo,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},Ju=class extends Pr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},$u=class{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},l1=new Ge,Ku=class{constructor(e,t,n=0,i=1/0){this.ray=new ps(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ar,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return l1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(l1),this}intersectObject(e,t=!0,n=[]){return rp(e,this,n,t),n.sort(c1),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)rp(e[i],this,n,t);return n.sort(c1),n}};ju=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=C2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Qu=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ef=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},tf=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},h1=new K,nf=class{constructor(e=new K(1/0,1/0),t=new K(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=h1.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,h1).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},u1=new P,lu=new P,Eo=new P,Ao=new P,Xd=new P,R2=new P,P2=new P,sf=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){u1.subVectors(e,this.start),lu.subVectors(this.end,this.start);let n=lu.dot(lu),r=lu.dot(u1)/n;return t&&(r=Xe(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=R2,n=P2){let i=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;Eo.subVectors(c,a),Ao.subVectors(h,l),Xd.subVectors(a,l);let u=Eo.dot(Eo),f=Ao.dot(Ao),d=Ao.dot(Xd);if(u<=i&&f<=i)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(u<=i)r=0,o=d/f,o=Xe(o,0,1);else{let m=Eo.dot(Xd);if(f<=i)o=0,r=Xe(-m/u,0,1);else{let x=Eo.dot(Ao),g=u*f-x*x;g!==0?r=Xe((x*d-m*f)/g,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=Xe(-m/u,0,1)):o>1&&(o=1,r=Xe((x-m)/u,0,1))}}return t.copy(a).add(Eo.multiplyScalar(r)),n.copy(l).add(Ao.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},f1=new P,rf=class extends gt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new $e,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Se(i,3));let r=new un({fog:!1,toneMapped:!1});this.cone=new ai(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),f1.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(f1),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Os=new P,cu=new Ge,qd=new Ge,of=class extends ai{constructor(e){let t=dg(e),n=new $e,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Se(i,3)),n.setAttribute("color",new Se(r,3));let o=new un({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new ge(255),l=new ge(65280);this.setColors(a,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");qd.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(cu.multiplyMatrices(qd,a.matrixWorld),Os.setFromMatrixPosition(cu),i.setXYZ(o,Os.x,Os.y,Os.z),cu.multiplyMatrices(qd,a.parent.matrixWorld),Os.setFromMatrixPosition(cu),i.setXYZ(o+1,Os.x,Os.y,Os.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};af=class extends Ct{constructor(e,t,n){let i=new ys(t,4,2),r=new Ii({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},I2=new P,d1=new ge,p1=new ge,lf=class extends gt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Ko(t);i.rotateY(Math.PI*.5),this.material=new Ii({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new yt(o,3)),this.add(new Ct(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");d1.copy(this.light.color),p1.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?d1:p1;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(I2.setFromMatrixPosition(this.light.matrixWorld).negate())}},cf=class extends ai{constructor(e=10,t=10,n=4473924,i=8947848){n=new ge(n),i=new ge(i);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new $e;h.setAttribute("position",new Se(l,3)),h.setAttribute("color",new Se(c,3));let u=new un({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},hf=class extends ai{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new ge(r),o=new ge(o);let a=[],l=[];if(t>1)for(let u=0;u<t;u++){let f=u/t*(Math.PI*2),d=Math.sin(f)*e,m=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,m);let x=u&1?r:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){let f=u&1?r:o,d=e-e/n*u;for(let m=0;m<i;m++){let x=m/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d;a.push(g,0,p),l.push(f.r,f.g,f.b),x=(m+1)/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d,a.push(g,0,p),l.push(f.r,f.g,f.b)}}let c=new $e;c.setAttribute("position",new Se(a,3)),c.setAttribute("color",new Se(l,3));let h=new un({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},m1=new P,hu=new P,g1=new P,uf=class extends gt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new $e;i.setAttribute("position",new Se([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new un({fog:!1,toneMapped:!1});this.lightPlane=new Di(i,r),this.add(this.lightPlane),i=new $e,i.setAttribute("position",new Se([0,0,0,0,0,1],3)),this.targetLine=new Di(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),m1.setFromMatrixPosition(this.light.matrixWorld),hu.setFromMatrixPosition(this.light.target.matrixWorld),g1.subVectors(hu,m1),this.lightPlane.lookAt(hu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(hu),this.targetLine.scale.z=g1.length()}},uu=new P,Wt=new Cr,ff=class extends ai{constructor(e){let t=new $e,n=new un({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,x){l(m),l(x)}function l(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}t.setAttribute("position",new Se(i,3)),t.setAttribute("color",new Se(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new ge(16755200),h=new ge(16711680),u=new ge(43775),f=new ge(16777215),d=new ge(3355443);this.setColors(c,h,u,f,d)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,o;if(Wt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===Xn)r=-1,o=1;else if(this.camera.coordinateSystem===Sr)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Yt("c",t,e,Wt,0,0,r),Yt("t",t,e,Wt,0,0,o),Yt("n1",t,e,Wt,-n,-i,r),Yt("n2",t,e,Wt,n,-i,r),Yt("n3",t,e,Wt,-n,i,r),Yt("n4",t,e,Wt,n,i,r),Yt("f1",t,e,Wt,-n,-i,o),Yt("f2",t,e,Wt,n,-i,o),Yt("f3",t,e,Wt,-n,i,o),Yt("f4",t,e,Wt,n,i,o),Yt("u1",t,e,Wt,n*.7,i*1.1,r),Yt("u2",t,e,Wt,-n*.7,i*1.1,r),Yt("u3",t,e,Wt,0,i*2,r),Yt("cf1",t,e,Wt,-n,0,o),Yt("cf2",t,e,Wt,n,0,o),Yt("cf3",t,e,Wt,0,-i,o),Yt("cf4",t,e,Wt,0,i,o),Yt("cn1",t,e,Wt,-n,0,r),Yt("cn2",t,e,Wt,n,0,r),Yt("cn3",t,e,Wt,0,-i,r),Yt("cn4",t,e,Wt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};fu=new en,df=class extends ai{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new $e;r.setIndex(new yt(n,1)),r.setAttribute("position",new yt(i,3)),super(r,new un({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&fu.setFromObject(this.object),fu.isEmpty())return;let e=fu.min,t=fu.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},pf=class extends ai{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new $e;r.setIndex(new yt(n,1)),r.setAttribute("position",new Se(i,3)),super(r,new un({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},mf=class extends Di{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new $e;o.setAttribute("position",new Se(r,3)),o.computeBoundingSphere(),super(o,new un({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new $e;l.setAttribute("position",new Se(a,3)),l.computeBoundingSphere(),this.add(new Ct(l,new Ii({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},x1=new P,gf=class extends gt{constructor(e=new P(0,0,1),t=new P(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",du===void 0&&(du=new $e,du.setAttribute("position",new Se([0,0,0,0,1,0],3)),Yd=new Js(.5,1,5,1),Yd.translate(0,-.5,0)),this.position.copy(t),this.line=new Di(du,new un({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ct(Yd,new Ii({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{x1.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(x1,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},xf=class extends ai{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new $e;i.setAttribute("position",new Se(t,3)),i.setAttribute("color",new Se(n,3));let r=new un({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new ge,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},_f=class{constructor(){this.type="ShapePath",this.color=new ge,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Lr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let v=[];for(let _=0,y=p.length;_<y;_++){let w=p[_],T=new Xi;T.curves=w.curves,v.push(T)}return v}function n(p,v){let _=v.length,y=!1;for(let w=_-1,T=0;T<_;w=T++){let C=v[w],R=v[T],b=R.x-C.x,M=R.y-C.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(C=v[T],b=-b,R=v[w],M=-M),p.y<C.y||p.y>R.y)continue;if(p.y===C.y){if(p.x===C.x)return!0}else{let D=M*(p.x-C.x)-b*(p.y-C.y);if(D===0)return!0;if(D<0)continue;y=!y}}else{if(p.y!==C.y)continue;if(R.x<=p.x&&p.x<=C.x||C.x<=p.x&&p.x<=R.x)return!0}}return y}let i=xi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new Xi,l.curves=a.curves,c.push(l),c;let h=!i(r[0].getPoints());h=e?!h:h;let u=[],f=[],d=[],m=0,x;f[m]=void 0,d[m]=[];for(let p=0,v=r.length;p<v;p++)a=r[p],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!h&&f[m]&&m++,f[m]={s:new Xi,p:x},f[m].s.curves=a.curves,h&&m++,d[m]=[]):d[m].push({h:a,p:x[0]});if(!f[0])return t(r);if(f.length>1){let p=!1,v=0;for(let _=0,y=f.length;_<y;_++)u[_]=[];for(let _=0,y=f.length;_<y;_++){let w=d[_];for(let T=0;T<w.length;T++){let C=w[T],R=!0;for(let b=0;b<f.length;b++)n(C.p,f[b].p)&&(_!==b&&v++,R?(R=!1,u[b].push(C)):p=!0);R&&u[_].push(C)}}v>0&&p===!1&&(d=u)}let g;for(let p=0,v=f.length;p<v;p++){l=f[p].s,c.push(l),g=d[p];for(let _=0,y=g.length;_<y;_++)l.holes.push(g[_].h)}return c}},vf=class extends oi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};yf=class{static contain(e,t){return D2(e,t)}static cover(e,t){return L2(e,t)}static fill(e){return U2(e)}static getByteLength(e,t,n,i){return Ff(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});var fe={};h0(fe,{ACESFilmicToneMapping:()=>Lp,AddEquation:()=>ds,AddOperation:()=>Rp,AdditiveAnimationBlendMode:()=>Lf,AdditiveBlending:()=>oa,AgXToneMapping:()=>Np,AlphaFormat:()=>Pf,AlwaysCompare:()=>Kp,AlwaysDepth:()=>gc,AlwaysStencilFunc:()=>mu,AmbientLight:()=>ic,AnimationAction:()=>pc,AnimationClip:()=>er,AnimationLoader:()=>Lu,AnimationMixer:()=>Xu,AnimationObjectGroup:()=>Wu,AnimationUtils:()=>Du,ArcCurve:()=>Sl,ArrayCamera:()=>hc,ArrowHelper:()=>gf,AttachedBindMode:()=>pu,Audio:()=>fc,AudioAnalyser:()=>Gu,AudioContext:()=>ra,AudioListener:()=>Vu,AudioLoader:()=>zu,AxesHelper:()=>xf,BackSide:()=>fn,BasicDepthPacking:()=>Hp,BasicShadowMap:()=>M1,BatchedMesh:()=>gl,Bone:()=>Vo,BooleanKeyframeTrack:()=>Zi,Box2:()=>nf,Box3:()=>en,Box3Helper:()=>pf,BoxGeometry:()=>Yi,BoxHelper:()=>df,BufferAttribute:()=>yt,BufferGeometry:()=>$e,BufferGeometryLoader:()=>cc,ByteType:()=>Ef,Cache:()=>Pi,Camera:()=>Cr,CameraHelper:()=>ff,CanvasTexture:()=>Go,CapsuleGeometry:()=>vl,CatmullRomCurve3:()=>wl,CineonToneMapping:()=>Dp,CircleGeometry:()=>yl,ClampToEdgeWrapping:()=>Tn,Clock:()=>uc,Color:()=>ge,ColorKeyframeTrack:()=>na,ColorManagement:()=>ft,CompressedArrayTexture:()=>Ru,CompressedCubeTexture:()=>Pu,CompressedTexture:()=>Ir,CompressedTextureLoader:()=>Uu,ConeGeometry:()=>Js,ConstantAlphaFactor:()=>Ep,ConstantColorFactor:()=>wp,Controls:()=>vf,CubeCamera:()=>al,CubeReflectionMapping:()=>ji,CubeRefractionMapping:()=>bs,CubeTexture:()=>Ws,CubeTextureLoader:()=>Nu,CubeUVReflectionMapping:()=>Or,CubicBezierCurve:()=>Xo,CubicBezierCurve3:()=>Tl,CubicInterpolant:()=>Jl,CullFaceBack:()=>Mf,CullFaceFront:()=>lp,CullFaceFrontBack:()=>y1,CullFaceNone:()=>ap,Curve:()=>Yn,CurvePath:()=>Al,CustomBlending:()=>hp,CustomToneMapping:()=>Up,CylinderGeometry:()=>_s,Cylindrical:()=>ef,Data3DTexture:()=>Er,DataArrayTexture:()=>Tr,DataTexture:()=>mn,DataTextureLoader:()=>Fu,DataUtils:()=>_u,DecrementStencilOp:()=>U1,DecrementWrapStencilOp:()=>F1,DefaultLoadingManager:()=>rm,DepthFormat:()=>br,DepthStencilFormat:()=>Vr,DepthTexture:()=>Zs,DetachedBindMode:()=>Op,DirectionalLight:()=>nc,DirectionalLightHelper:()=>uf,DiscreteInterpolant:()=>$l,DodecahedronGeometry:()=>Ml,DoubleSide:()=>li,DstAlphaFactor:()=>vp,DstColorFactor:()=>Mp,DynamicCopyUsage:()=>K1,DynamicDrawUsage:()=>X1,DynamicReadUsage:()=>Z1,EdgesGeometry:()=>bl,EllipseCurve:()=>Dr,EqualCompare:()=>Yp,EqualDepth:()=>_c,EqualStencilFunc:()=>k1,EquirectangularReflectionMapping:()=>la,EquirectangularRefractionMapping:()=>ca,Euler:()=>qn,EventDispatcher:()=>oi,ExternalTexture:()=>Wo,ExtrudeGeometry:()=>Il,FileLoader:()=>yi,Float16BufferAttribute:()=>wu,Float32BufferAttribute:()=>Se,FloatType:()=>gn,Fog:()=>hl,FogExp2:()=>cl,FramebufferTexture:()=>Cu,FrontSide:()=>qi,Frustum:()=>xs,FrustumArray:()=>ml,GLBufferAttribute:()=>$u,GLSL1:()=>Q1,GLSL3:()=>Nf,GreaterCompare:()=>Zp,GreaterDepth:()=>yc,GreaterEqualCompare:()=>$p,GreaterEqualDepth:()=>vc,GreaterEqualStencilFunc:()=>W1,GreaterStencilFunc:()=>H1,GridHelper:()=>cf,Group:()=>us,HalfFloatType:()=>Ss,HemisphereLight:()=>jl,HemisphereLightHelper:()=>lf,IcosahedronGeometry:()=>Dl,ImageBitmapLoader:()=>Bu,ImageLoader:()=>tr,ImageUtils:()=>ol,IncrementStencilOp:()=>L1,IncrementWrapStencilOp:()=>N1,InstancedBufferAttribute:()=>gs,InstancedBufferGeometry:()=>lc,InstancedInterleavedBuffer:()=>Ju,InstancedMesh:()=>qs,Int16BufferAttribute:()=>bu,Int32BufferAttribute:()=>Su,Int8BufferAttribute:()=>vu,IntType:()=>Sc,InterleavedBuffer:()=>Pr,InterleavedBufferAttribute:()=>Xs,Interpolant:()=>$s,InterpolateDiscrete:()=>Io,InterpolateLinear:()=>rl,InterpolateSmooth:()=>Qa,InterpolationSamplingMode:()=>ng,InterpolationSamplingType:()=>tg,InvertStencilOp:()=>O1,KeepStencilOp:()=>Bs,KeyframeTrack:()=>Un,LOD:()=>fl,LatheGeometry:()=>Ll,Layers:()=>Ar,LessCompare:()=>qp,LessDepth:()=>xc,LessEqualCompare:()=>Uf,LessEqualDepth:()=>Hs,LessEqualStencilFunc:()=>V1,LessStencilFunc:()=>z1,Light:()=>Li,LightProbe:()=>oc,Line:()=>Di,Line3:()=>sf,LineBasicMaterial:()=>un,LineCurve:()=>qo,LineCurve3:()=>El,LineDashedMaterial:()=>Zl,LineLoop:()=>xl,LineSegments:()=>ai,LinearFilter:()=>Vt,LinearInterpolant:()=>ta,LinearMipMapLinearFilter:()=>Bp,LinearMipMapNearestFilter:()=>w1,LinearMipmapLinearFilter:()=>ci,LinearMipmapNearestFilter:()=>ha,LinearSRGBColorSpace:()=>Gs,LinearToneMapping:()=>Pp,LinearTransfer:()=>Lo,Loader:()=>_n,LoaderUtils:()=>sa,LoadingManager:()=>ia,LoopOnce:()=>zp,LoopPingPong:()=>Vp,LoopRepeat:()=>kp,MOUSE:()=>_1,Material:()=>nn,MaterialLoader:()=>ac,MathUtils:()=>ig,Matrix2:()=>tf,Matrix3:()=>je,Matrix4:()=>Ge,MaxEquation:()=>pp,Mesh:()=>Ct,MeshBasicMaterial:()=>Ii,MeshDepthMaterial:()=>Qo,MeshDistanceMaterial:()=>ea,MeshLambertMaterial:()=>ql,MeshMatcapMaterial:()=>Yl,MeshNormalMaterial:()=>Xl,MeshPhongMaterial:()=>Gl,MeshPhysicalMaterial:()=>Hl,MeshStandardMaterial:()=>jo,MeshToonMaterial:()=>Wl,MinEquation:()=>dp,MirroredRepeatWrapping:()=>Po,MixOperation:()=>Cp,MultiplyBlending:()=>wf,MultiplyOperation:()=>aa,NearestFilter:()=>Zt,NearestMipMapLinearFilter:()=>S1,NearestMipMapNearestFilter:()=>b1,NearestMipmapLinearFilter:()=>Br,NearestMipmapNearestFilter:()=>Tf,NeutralToneMapping:()=>Fp,NeverCompare:()=>Xp,NeverDepth:()=>mc,NeverStencilFunc:()=>B1,NoBlending:()=>$i,NoColorSpace:()=>Qi,NoToneMapping:()=>Ki,NormalAnimationBlendMode:()=>nh,NormalBlending:()=>Vs,NotEqualCompare:()=>Jp,NotEqualDepth:()=>Mc,NotEqualStencilFunc:()=>G1,NumberKeyframeTrack:()=>Ks,Object3D:()=>gt,ObjectLoader:()=>Ou,ObjectSpaceNormalMap:()=>Wp,OctahedronGeometry:()=>Ko,OneFactor:()=>gp,OneMinusConstantAlphaFactor:()=>Ap,OneMinusConstantColorFactor:()=>Tp,OneMinusDstAlphaFactor:()=>yp,OneMinusDstColorFactor:()=>bp,OneMinusSrcAlphaFactor:()=>sl,OneMinusSrcColorFactor:()=>_p,OrthographicCamera:()=>Ms,PCFShadowMap:()=>bf,PCFSoftShadowMap:()=>cp,PMREMGenerator:()=>sh,Path:()=>Lr,PerspectiveCamera:()=>Xt,Plane:()=>Ai,PlaneGeometry:()=>vi,PlaneHelper:()=>mf,PointLight:()=>tc,PointLightHelper:()=>af,Points:()=>Ys,PointsMaterial:()=>Ho,PolarGridHelper:()=>hf,PolyhedronGeometry:()=>vs,PositionalAudio:()=>Hu,PropertyBinding:()=>St,PropertyMixer:()=>dc,QuadraticBezierCurve:()=>Yo,QuadraticBezierCurve3:()=>Zo,Quaternion:()=>pn,QuaternionKeyframeTrack:()=>js,QuaternionLinearInterpolant:()=>Kl,RED_GREEN_RGTC2_Format:()=>eh,RED_RGTC1_Format:()=>jc,REVISION:()=>op,RGBADepthPacking:()=>Gp,RGBAFormat:()=>tn,RGBAIntegerFormat:()=>Ac,RGBA_ASTC_10x10_Format:()=>qc,RGBA_ASTC_10x5_Format:()=>Gc,RGBA_ASTC_10x6_Format:()=>Wc,RGBA_ASTC_10x8_Format:()=>Xc,RGBA_ASTC_12x10_Format:()=>Yc,RGBA_ASTC_12x12_Format:()=>Zc,RGBA_ASTC_4x4_Format:()=>Nc,RGBA_ASTC_5x4_Format:()=>Fc,RGBA_ASTC_5x5_Format:()=>Oc,RGBA_ASTC_6x5_Format:()=>Bc,RGBA_ASTC_6x6_Format:()=>zc,RGBA_ASTC_8x5_Format:()=>kc,RGBA_ASTC_8x6_Format:()=>Vc,RGBA_ASTC_8x8_Format:()=>Hc,RGBA_BPTC_Format:()=>Jc,RGBA_ETC2_EAC_Format:()=>Uc,RGBA_PVRTC_2BPPV1_Format:()=>Ic,RGBA_PVRTC_4BPPV1_Format:()=>Pc,RGBA_S3TC_DXT1_Format:()=>da,RGBA_S3TC_DXT3_Format:()=>pa,RGBA_S3TC_DXT5_Format:()=>ma,RGBDepthPacking:()=>R1,RGBFormat:()=>If,RGBIntegerFormat:()=>T1,RGB_BPTC_SIGNED_Format:()=>$c,RGB_BPTC_UNSIGNED_Format:()=>Kc,RGB_ETC1_Format:()=>Dc,RGB_ETC2_Format:()=>Lc,RGB_PVRTC_2BPPV1_Format:()=>Rc,RGB_PVRTC_4BPPV1_Format:()=>Cc,RGB_S3TC_DXT1_Format:()=>fa,RGDepthPacking:()=>P1,RGFormat:()=>Df,RGIntegerFormat:()=>Ec,RawShaderMaterial:()=>Vl,Ray:()=>ps,Raycaster:()=>Ku,RectAreaLight:()=>sc,RedFormat:()=>Hr,RedIntegerFormat:()=>ua,ReinhardToneMapping:()=>Ip,RenderTarget:()=>Oo,RenderTarget3D:()=>qu,RepeatWrapping:()=>_i,ReplaceStencilOp:()=>D1,ReverseSubtractEquation:()=>fp,RingGeometry:()=>Ul,SIGNED_RED_GREEN_RGTC2_Format:()=>th,SIGNED_RED_RGTC1_Format:()=>Qc,SRGBColorSpace:()=>Dn,SRGBTransfer:()=>wt,Scene:()=>ms,ShaderChunk:()=>ot,ShaderLib:()=>Ni,ShaderMaterial:()=>hn,ShadowMaterial:()=>kl,Shape:()=>Xi,ShapeGeometry:()=>Nl,ShapePath:()=>_f,ShapeUtils:()=>xi,ShortType:()=>Af,Skeleton:()=>pl,SkeletonHelper:()=>of,SkinnedMesh:()=>dl,Source:()=>Ri,Sphere:()=>jt,SphereGeometry:()=>ys,Spherical:()=>Qu,SphericalHarmonics3:()=>rc,SplineCurve:()=>Jo,SpotLight:()=>ec,SpotLightHelper:()=>rf,Sprite:()=>ul,SpriteMaterial:()=>ko,SrcAlphaFactor:()=>il,SrcAlphaSaturateFactor:()=>Sp,SrcColorFactor:()=>xp,StaticCopyUsage:()=>$1,StaticDrawUsage:()=>Uo,StaticReadUsage:()=>Y1,StereoCamera:()=>ku,StreamCopyUsage:()=>j1,StreamDrawUsage:()=>q1,StreamReadUsage:()=>J1,StringKeyframeTrack:()=>Ji,SubtractEquation:()=>up,SubtractiveBlending:()=>Sf,TOUCH:()=>v1,TangentSpaceNormalMap:()=>ws,TetrahedronGeometry:()=>Fl,Texture:()=>Jt,TextureLoader:()=>Fr,TextureUtils:()=>yf,Timer:()=>ju,TimestampQuery:()=>eg,TorusGeometry:()=>Nr,TorusKnotGeometry:()=>Ol,Triangle:()=>Ci,TriangleFanDrawMode:()=>C1,TriangleStripDrawMode:()=>A1,TrianglesDrawMode:()=>E1,TubeGeometry:()=>Bl,UVMapping:()=>bc,Uint16BufferAttribute:()=>Bo,Uint32BufferAttribute:()=>zo,Uint8BufferAttribute:()=>yu,Uint8ClampedBufferAttribute:()=>Mu,Uniform:()=>Yu,UniformsGroup:()=>Zu,UniformsLib:()=>xe,UniformsUtils:()=>nm,UnsignedByteType:()=>Zn,UnsignedInt101111Type:()=>Rf,UnsignedInt248Type:()=>kr,UnsignedInt5999Type:()=>Cf,UnsignedIntType:()=>Mi,UnsignedShort4444Type:()=>wc,UnsignedShort5551Type:()=>Tc,UnsignedShortType:()=>zr,VSMShadowMap:()=>Ui,Vector2:()=>K,Vector3:()=>P,Vector4:()=>mt,VectorKeyframeTrack:()=>Qs,VideoFrameTexture:()=>Au,VideoTexture:()=>_l,WebGL3DRenderTarget:()=>xu,WebGLArrayRenderTarget:()=>gu,WebGLCoordinateSystem:()=>Xn,WebGLCubeRenderTarget:()=>ll,WebGLRenderTarget:()=>xn,WebGLRenderer:()=>Sm,WebGLUtils:()=>Hg,WebGPUCoordinateSystem:()=>Sr,WebXRController:()=>Rr,WireframeGeometry:()=>zl,WrapAroundEnding:()=>Do,ZeroCurvatureEnding:()=>zs,ZeroFactor:()=>mp,ZeroSlopeEnding:()=>ks,ZeroStencilOp:()=>I1,createCanvasElement:()=>em});function Og(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function F2(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}function xM(s,e,t,n,i,r,o){let a=new ge(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,w=m(_);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===Or)?(h===void 0&&(h=new Ct(new Yi(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Gr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Wr.copy(y.backgroundRotation),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gM.makeRotationFromEuler(Wr)),h.material.toneMapped=ft.getTransfer(w.colorSpace)!==wt,(u!==w||f!==w.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ct(new vi(2,2),new hn({name:"BackgroundMaterial",uniforms:Gr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ft.getTransfer(w.colorSpace)!==wt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,y){_.getRGB(Of,tm(s)),n.buffers.color.setClear(Of.r,Of.g,Of.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g,dispose:v}}function _M(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(M,D,N,k,B){let V=!1,H=u(k,N,D);r!==H&&(r=H,c(r.object)),V=d(M,k,N,B),V&&m(M,k,N,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(M,D,N,k),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,D,N){let k=N.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let V=B[D.id];V===void 0&&(V={},B[D.id]=V);let H=V[k];return H===void 0&&(H=f(l()),V[k]=H),H}function f(M){let D=[],N=[],k=[];for(let B=0;B<t;B++)D[B]=0,N[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,D,N,k){let B=r.attributes,V=D.attributes,H=0,ee=N.getAttributes();for(let X in ee)if(ee[X].location>=0){let _e=B[X],Pe=V[X];if(Pe===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Pe=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Pe=M.instanceColor)),_e===void 0||_e.attribute!==Pe||Pe&&_e.data!==Pe.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function m(M,D,N,k){let B={},V=D.attributes,H=0,ee=N.getAttributes();for(let X in ee)if(ee[X].location>=0){let _e=V[X];_e===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor));let Pe={};Pe.attribute=_e,_e&&_e.data&&(Pe.data=_e.data),B[X]=Pe,H++}r.attributes=B,r.attributesNum=H,r.index=k}function x(){let M=r.newAttributes;for(let D=0,N=M.length;D<N;D++)M[D]=0}function g(M){p(M,0)}function p(M,D){let N=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;N[M]=1,k[M]===0&&(s.enableVertexAttribArray(M),k[M]=1),B[M]!==D&&(s.vertexAttribDivisor(M,D),B[M]=D)}function v(){let M=r.newAttributes,D=r.enabledAttributes;for(let N=0,k=D.length;N<k;N++)D[N]!==M[N]&&(s.disableVertexAttribArray(N),D[N]=0)}function _(M,D,N,k,B,V,H){H===!0?s.vertexAttribIPointer(M,D,N,B,V):s.vertexAttribPointer(M,D,N,k,B,V)}function y(M,D,N,k){x();let B=k.attributes,V=N.getAttributes(),H=D.defaultAttributeValues;for(let ee in V){let X=V[ee];if(X.location>=0){let ce=B[ee];if(ce===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(ce=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(ce=M.instanceColor)),ce!==void 0){let _e=ce.normalized,Pe=ce.itemSize,it=e.get(ce);if(it===void 0)continue;let pt=it.buffer,Tt=it.type,xt=it.bytesPerElement,Z=Tt===s.INT||Tt===s.UNSIGNED_INT||ce.gpuType===Sc;if(ce.isInterleavedBufferAttribute){let se=ce.data,Re=se.stride,ke=ce.offset;if(se.isInstancedInterleavedBuffer){for(let Ue=0;Ue<X.locationSize;Ue++)p(X.location+Ue,se.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ue=0;Ue<X.locationSize;Ue++)g(X.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,pt);for(let Ue=0;Ue<X.locationSize;Ue++)_(X.location+Ue,Pe/X.locationSize,Tt,_e,Re*xt,(ke+Pe/X.locationSize*Ue)*xt,Z)}else{if(ce.isInstancedBufferAttribute){for(let se=0;se<X.locationSize;se++)p(X.location+se,ce.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let se=0;se<X.locationSize;se++)g(X.location+se);s.bindBuffer(s.ARRAY_BUFFER,pt);for(let se=0;se<X.locationSize;se++)_(X.location+se,Pe/X.locationSize,Tt,_e,Pe*xt,Pe/X.locationSize*se*xt,Z)}}else if(H!==void 0){let _e=H[ee];if(_e!==void 0)switch(_e.length){case 2:s.vertexAttrib2fv(X.location,_e);break;case 3:s.vertexAttrib3fv(X.location,_e);break;case 4:s.vertexAttrib4fv(X.location,_e);break;default:s.vertexAttrib1fv(X.location,_e)}}}}v()}function w(){R();for(let M in n){let D=n[M];for(let N in D){let k=D[N];for(let B in k)h(k[B].object),delete k[B];delete D[N]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let N in D){let k=D[N];for(let B in k)h(k[B].object),delete k[B];delete D[N]}delete n[M.id]}function C(M){for(let D in n){let N=n[D];if(N[M.id]===void 0)continue;let k=N[M.id];for(let B in k)h(k[B].object),delete k[B];delete N[M.id]}}function R(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function vM(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==tn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===Ss&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Zn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==gn&&!R)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function MM(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ai,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,y=p.clippingState||null;l.value=y,y=h(m,f,_,d);for(let w=0;w!==_;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function bM(s){let e=new WeakMap;function t(o,a){return a===la?o.mapping=ji:a===ca&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===la||a===ca)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ll(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function wM(s){let e=[],t=[],n=[],i=s,r=s-xa+1+pg.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-xa?l=pg[o-s+xa-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*d),_=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let T=0;T<d;T++){let C=T%3*2/3-1,R=T>2?0:-1,b=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];v.set(b,x*m*T),_.set(f,g*m*T);let M=[T,T,T,T,T,T];y.set(M,p*m*T)}let w=new $e;w.setAttribute("position",new yt(v,x)),w.setAttribute("uv",new yt(_,g)),w.setAttribute("faceIndex",new yt(y,p)),e.push(w),i>xa&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xg(s,e,t){let n=new xn(s,e,t);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bf(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function TM(s,e,t){let n=new Float32Array(Yr),i=new P(0,1,0);return new hn({name:"SphericalGaussianBlur",defines:{n:Yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:wm(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function _g(){return new hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wm(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function vg(){return new hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function wm(){return`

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
	`}function EM(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===la||l===ca,h=l===ji||l===bs;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new sh(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new sh(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function AM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Fo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function CM(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let w=v[_+0],T=v[_+1],C=v[_+2];f.push(w,T,T,C,C,w)}}else if(m!==void 0){let v=m.array;x=m.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let w=_+0,T=_+1,C=_+2;f.push(w,T,T,C,C,w)}}else return;let g=new(Qp(f)?zo:Bo)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function RM(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function PM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function IM(s,e,t){let n=new WeakMap,i=new mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*w*4*u),C=new Tr(T,y,w,u);C.type=gn,C.needsUpdate=!0;let R=_*4;for(let M=0;M<u;M++){let D=g[M],N=p[M],k=v[M],B=y*w*4*M;for(let V=0;V<D.count;V++){let H=V*R;d===!0&&(i.fromBufferAttribute(D,V),T[B+H+0]=i.x,T[B+H+1]=i.y,T[B+H+2]=i.z,T[B+H+3]=0),m===!0&&(i.fromBufferAttribute(N,V),T[B+H+4]=i.x,T[B+H+5]=i.y,T[B+H+6]=i.z,T[B+H+7]=0),x===!0&&(i.fromBufferAttribute(k,V),T[B+H+8]=i.x,T[B+H+9]=i.y,T[B+H+10]=i.z,T[B+H+11]=k.itemSize===4?i.w:1)}}f={count:u,texture:C,size:new K(y,w)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function DM(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function va(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Mg[i];if(r===void 0&&(r=new Float32Array(i),Mg[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function kf(s,e){let t=bg[e];t===void 0&&(t=new Int32Array(e),bg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function LM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function UM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function NM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function FM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function OM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Tg.set(n),s.uniformMatrix2fv(this.addr,!1,Tg),rn(t,n)}}function BM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;wg.set(n),s.uniformMatrix3fv(this.addr,!1,wg),rn(t,n)}}function zM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;Sg.set(n),s.uniformMatrix4fv(this.addr,!1,Sg),rn(t,n)}}function kM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function VM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function HM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function GM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function WM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function XM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function qM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function YM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function ZM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(yg.compareFunction=Uf,r=yg):r=Bg,t.setTexture2D(e||r,i)}function JM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||kg,i)}function $M(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Vg,i)}function KM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zg,i)}function jM(s){switch(s){case 5126:return LM;case 35664:return UM;case 35665:return NM;case 35666:return FM;case 35674:return OM;case 35675:return BM;case 35676:return zM;case 5124:case 35670:return kM;case 35667:case 35671:return VM;case 35668:case 35672:return HM;case 35669:case 35673:return GM;case 5125:return WM;case 36294:return XM;case 36295:return qM;case 36296:return YM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return KM}}function QM(s,e){s.uniform1fv(this.addr,e)}function eb(s,e){let t=va(e,this.size,2);s.uniform2fv(this.addr,t)}function tb(s,e){let t=va(e,this.size,3);s.uniform3fv(this.addr,t)}function nb(s,e){let t=va(e,this.size,4);s.uniform4fv(this.addr,t)}function ib(s,e){let t=va(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function sb(s,e){let t=va(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function rb(s,e){let t=va(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function ob(s,e){s.uniform1iv(this.addr,e)}function ab(s,e){s.uniform2iv(this.addr,e)}function lb(s,e){s.uniform3iv(this.addr,e)}function cb(s,e){s.uniform4iv(this.addr,e)}function hb(s,e){s.uniform1uiv(this.addr,e)}function ub(s,e){s.uniform2uiv(this.addr,e)}function fb(s,e){s.uniform3uiv(this.addr,e)}function db(s,e){s.uniform4uiv(this.addr,e)}function pb(s,e,t){let n=this.cache,i=e.length,r=kf(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Bg,r[o])}function mb(s,e,t){let n=this.cache,i=e.length,r=kf(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||kg,r[o])}function gb(s,e,t){let n=this.cache,i=e.length,r=kf(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Vg,r[o])}function xb(s,e,t){let n=this.cache,i=e.length,r=kf(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||zg,r[o])}function _b(s){switch(s){case 5126:return QM;case 35664:return eb;case 35665:return tb;case 35666:return nb;case 35674:return ib;case 35675:return sb;case 35676:return rb;case 5124:case 35670:return ob;case 35667:case 35671:return ab;case 35668:case 35672:return lb;case 35669:case 35673:return cb;case 5125:return hb;case 36294:return ub;case 36295:return fb;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return pb;case 35679:case 36299:case 36307:return mb;case 35680:case 36300:case 36308:case 36293:return gb;case 36289:case 36303:case 36311:case 36292:return xb}}function Eg(s,e){s.seq.push(e),s.map[e.id]=e}function vb(s,e,t){let n=s.name,i=n.length;for(pm.lastIndex=0;;){let r=pm.exec(n),o=pm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Eg(t,c===void 0?new mm(a,s,e):new gm(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new xm(a),Eg(t,u)),t=u}}}function Ag(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function bb(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Sb(s){ft._getMatrix(Cg,ft.workingColorSpace,s);let e=`mat3( ${Cg.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(s)){case Lo:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bb(s.getShaderSource(e),a)}else return r}function wb(s,e){let t=Sb(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tb(s,e){let t;switch(e){case Pp:t="Linear";break;case Ip:t="Reinhard";break;case Dp:t="Cineon";break;case Lp:t="ACESFilmic";break;case Np:t="AgX";break;case Fp:t="Neutral";break;case Up:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Eb(){ft.getLuminanceCoefficients(zf);let s=zf.x.toFixed(4),e=zf.y.toFixed(4),t=zf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ab(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ih).join(`
`)}function Cb(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rb(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ih(s){return s!==""}function Pg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ig(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function _m(s){return s.replace(Pb,Db)}function Db(s,e){let t=ot[e];if(t===void 0){let n=Ib.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _m(t)}function Dg(s){return s.replace(Lb,Ub)}function Ub(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Lg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Nb(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===cp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function Fb(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ji:case bs:e="ENVMAP_TYPE_CUBE";break;case Or:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ob(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case bs:e="ENVMAP_MODE_REFRACTION";break}return e}function Bb(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case aa:e="ENVMAP_BLENDING_MULTIPLY";break;case Cp:e="ENVMAP_BLENDING_MIX";break;case Rp:e="ENVMAP_BLENDING_ADD";break}return e}function zb(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kb(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Nb(t),c=Fb(t),h=Ob(t),u=Bb(t),f=zb(t),d=Ab(t),m=Cb(r),x=i.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ih).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ih).join(`
`),p.length>0&&(p+=`
`)):(g=[Lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ih).join(`
`),p=[Lg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?ot.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Tb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,wb("linearToOutputTexel",t.outputColorSpace),Eb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ih).join(`
`)),o=_m(o),o=Pg(o,t),o=Ig(o,t),a=_m(a),a=Pg(a,t),a=Ig(a,t),o=Dg(o),a=Dg(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+g+o,y=v+p+a,w=Ag(i,i.VERTEX_SHADER,_),T=Ag(i,i.FRAGMENT_SHADER,y);i.attachShader(x,w),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(D){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(x)||"",k=i.getShaderInfoLog(w)||"",B=i.getShaderInfoLog(T)||"",V=N.trim(),H=k.trim(),ee=B.trim(),X=!0,ce=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,T);else{let _e=Rg(i,w,"vertex"),Pe=Rg(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+V+`
`+_e+`
`+Pe)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||ee==="")&&(ce=!1);ce&&(D.diagnostics={runnable:X,programLog:V,vertexShader:{log:H,prefix:g},fragmentShader:{log:ee,prefix:p}})}i.deleteShader(w),i.deleteShader(T),R=new _a(i,x),b=Rb(i,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,yb)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}function Hb(s,e,t,n,i,r,o){let a=new Ar,l=new vm,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,D,N,k){let B=N.fog,V=k.geometry,H=b.isMeshStandardMaterial?N.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),X=ee&&ee.mapping===Or?ee.image.height:null,ce=m[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let _e=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Pe=_e!==void 0?_e.length:0,it=0;V.morphAttributes.position!==void 0&&(it=1),V.morphAttributes.normal!==void 0&&(it=2),V.morphAttributes.color!==void 0&&(it=3);let pt,Tt,xt,Z;if(ce){let Mt=Ni[ce];pt=Mt.vertexShader,Tt=Mt.fragmentShader}else pt=b.vertexShader,Tt=b.fragmentShader,l.update(b),xt=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);let se=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),ke=k.isInstancedMesh===!0,Ue=k.isBatchedMesh===!0,ct=!!b.map,Pt=!!b.matcap,L=!!ee,ie=!!b.aoMap,j=!!b.lightMap,$=!!b.bumpMap,J=!!b.normalMap,de=!!b.displacementMap,re=!!b.emissiveMap,pe=!!b.metalnessMap,et=!!b.roughnessMap,Ke=b.anisotropy>0,I=b.clearcoat>0,S=b.dispersion>0,z=b.iridescence>0,q=b.sheen>0,ne=b.transmission>0,Y=Ke&&!!b.anisotropyMap,Be=I&&!!b.clearcoatMap,ue=I&&!!b.clearcoatNormalMap,Ne=I&&!!b.clearcoatRoughnessMap,Fe=z&&!!b.iridescenceMap,oe=z&&!!b.iridescenceThicknessMap,be=q&&!!b.sheenColorMap,Ye=q&&!!b.sheenRoughnessMap,ze=!!b.specularMap,ye=!!b.specularColorMap,rt=!!b.specularIntensityMap,U=ne&&!!b.transmissionMap,he=ne&&!!b.thicknessMap,me=!!b.gradientMap,Ie=!!b.alphaMap,ae=b.alphaTest>0,Q=!!b.alphaHash,Oe=!!b.extensions,tt=Ki;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(tt=s.toneMapping);let It={shaderID:ce,shaderType:b.type,shaderName:b.name,vertexShader:pt,fragmentShader:Tt,defines:b.defines,customVertexShaderID:xt,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ue,batchingColor:Ue&&k._colorsTexture!==null,instancing:ke,instancingColor:ke&&k.instanceColor!==null,instancingMorph:ke&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Gs,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:Pt,envMap:L,envMapMode:L&&ee.mapping,envMapCubeUVHeight:X,aoMap:ie,lightMap:j,bumpMap:$,normalMap:J,displacementMap:f&&de,emissiveMap:re,normalMapObjectSpace:J&&b.normalMapType===Wp,normalMapTangentSpace:J&&b.normalMapType===ws,metalnessMap:pe,roughnessMap:et,anisotropy:Ke,anisotropyMap:Y,clearcoat:I,clearcoatMap:Be,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ne,dispersion:S,iridescence:z,iridescenceMap:Fe,iridescenceThicknessMap:oe,sheen:q,sheenColorMap:be,sheenRoughnessMap:Ye,specularMap:ze,specularColorMap:ye,specularIntensityMap:rt,transmission:ne,transmissionMap:U,thicknessMap:he,gradientMap:me,opaque:b.transparent===!1&&b.blending===Vs&&b.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ae,alphaHash:Q,combine:b.combine,mapUv:ct&&x(b.map.channel),aoMapUv:ie&&x(b.aoMap.channel),lightMapUv:j&&x(b.lightMap.channel),bumpMapUv:$&&x(b.bumpMap.channel),normalMapUv:J&&x(b.normalMap.channel),displacementMapUv:de&&x(b.displacementMap.channel),emissiveMapUv:re&&x(b.emissiveMap.channel),metalnessMapUv:pe&&x(b.metalnessMap.channel),roughnessMapUv:et&&x(b.roughnessMap.channel),anisotropyMapUv:Y&&x(b.anisotropyMap.channel),clearcoatMapUv:Be&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:be&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&x(b.sheenRoughnessMap.channel),specularMapUv:ze&&x(b.specularMap.channel),specularColorMapUv:ye&&x(b.specularColorMap.channel),specularIntensityMapUv:rt&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:he&&x(b.thicknessMap.channel),alphaMapUv:Ie&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(J||Ke),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(ct||Ie),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:it,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:tt,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&ft.getTransfer(b.map.colorSpace)===wt,decodeVideoTextureEmissive:re&&b.emissiveMap.isVideoTexture===!0&&ft.getTransfer(b.emissiveMap.colorSpace)===wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===li,flipSided:b.side===fn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Oe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&b.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)M.push(D),M.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(v(M,b),_(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=m[b.type],D;if(M){let N=Ni[M];D=nm.clone(N.uniforms)}else D=b.uniforms;return D}function w(b,M){let D;for(let N=0,k=h.length;N<k;N++){let B=h[N];if(B.cacheKey===M){D=B,++D.usedTimes;break}}return D===void 0&&(D=new kb(s,M,b,r),h.push(D)),D}function T(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:R}}function Gb(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Wb(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ug(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ng(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,x,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||Wb),n.length>1&&n.sort(f||Ug),i.length>1&&i.sort(f||Ug)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Xb(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Ng,s.set(n,[o])):i>=r.length?(o=new Ng,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function qb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new ge};break;case"SpotLight":t={position:new P,direction:new P,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function Yb(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function Jb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $b(s){let e=new qb,t=Yb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Ge,o=new Ge;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,v=0,_=0,y=0,w=0,T=0,C=0;c.sort(Jb);for(let b=0,M=c.length;b<M;b++){let D=c[b],N=D.color,k=D.intensity,B=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=N.r*k,u+=N.g*k,f+=N.b*k;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],k);C++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ee=D.shadow,X=t.get(D);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=D.shadow.matrix,v++}n.directional[d]=H,d++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(N).multiplyScalar(k),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[x]=H;let ee=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,ee.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=ee.matrix,D.castShadow){let X=t.get(D);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=V,y++}x++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(N).multiplyScalar(k),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=H,g++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let ee=D.shadow,X=t.get(D);X.shadowIntensity=ee.intensity,X.shadowBias=ee.bias,X.shadowNormalBias=ee.normalBias,X.shadowRadius=ee.radius,X.shadowMapSize=ee.mapSize,X.shadowCameraNear=ee.camera.near,X.shadowCameraFar=ee.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=D.shadow.matrix,_++}n.point[m]=H,m++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(k),H.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[p]=H,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=C,n.version=Zb++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Fg(s){let e=new $b(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Kb(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Fg(s),e.set(i,[a])):r>=o.length?(a=new Fg(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function eS(s,e,t){let n=new xs,i=new K,r=new K,o=new mt,a=new Qo({depthPacking:Gp}),l=new ea,c={},h=t.maxTextureSize,u={[qi]:fn,[fn]:qi,[li]:li},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:jb,fragmentShader:Qb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new $e;m.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ct(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let p=this.type;this.render=function(T,C,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let b=s.getRenderTarget(),M=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),N=s.state;N.setBlending($i),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=p!==Ui&&this.type===Ui,B=p===Ui&&this.type!==Ui;for(let V=0,H=T.length;V<H;V++){let ee=T[V],X=ee.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let ce=X.getFrameExtents();if(i.multiply(ce),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ce.x),i.x=r.x*ce.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ce.y),i.y=r.y*ce.y,X.mapSize.y=r.y)),X.map===null||k===!0||B===!0){let Pe=this.type!==Ui?{minFilter:Zt,magFilter:Zt}:{};X.map!==null&&X.map.dispose(),X.map=new xn(i.x,i.y,Pe),X.map.texture.name=ee.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();let _e=X.getViewportCount();for(let Pe=0;Pe<_e;Pe++){let it=X.getViewport(Pe);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),N.viewport(o),X.updateMatrices(ee,Pe),n=X.getFrustum(),y(C,R,X.camera,ee,this.type)}X.isPointLightShadow!==!0&&this.type===Ui&&v(X,R),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,M,D)};function v(T,C){let R=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new xn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,R,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,R,d,x,null)}function _(T,C,R,b){let M=null,D=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)M=D;else if(M=R.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=M.uuid,k=C.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let V=B[k];V===void 0&&(V=M.clone(),B[k]=V,C.addEventListener("dispose",w)),M=V}if(M.visible=C.visible,M.wireframe=C.wireframe,b===Ui?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=s.properties.get(M);N.light=R}return M}function y(T,C,R,b,M){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ui)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let k=e.update(T),B=T.material;if(Array.isArray(B)){let V=k.groups;for(let H=0,ee=V.length;H<ee;H++){let X=V[H],ce=B[X.materialIndex];if(ce&&ce.visible){let _e=_(T,ce,b,M);T.onBeforeShadow(s,T,C,R,k,_e,X),s.renderBufferDirect(R,null,k,_e,T,X),T.onAfterShadow(s,T,C,R,k,_e,X)}}}else if(B.visible){let V=_(T,B,b,M);T.onBeforeShadow(s,T,C,R,k,V,null),s.renderBufferDirect(R,null,k,V,T,null),T.onAfterShadow(s,T,C,R,k,V,null)}}let N=T.children;for(let k=0,B=N.length;k<B;k++)y(N[k],C,R,b,M)}function w(T){T.target.removeEventListener("dispose",w);for(let R in c){let b=c[R],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function nS(s,e){function t(){let U=!1,he=new mt,me=null,Ie=new mt(0,0,0,0);return{setMask:function(ae){me!==ae&&!U&&(s.colorMask(ae,ae,ae,ae),me=ae)},setLocked:function(ae){U=ae},setClear:function(ae,Q,Oe,tt,It){It===!0&&(ae*=tt,Q*=tt,Oe*=tt),he.set(ae,Q,Oe,tt),Ie.equals(he)===!1&&(s.clearColor(ae,Q,Oe,tt),Ie.copy(he))},reset:function(){U=!1,me=null,Ie.set(-1,0,0,0)}}}function n(){let U=!1,he=!1,me=null,Ie=null,ae=null;return{setReversed:function(Q){if(he!==Q){let Oe=e.get("EXT_clip_control");Q?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),he=Q;let tt=ae;ae=null,this.setClear(tt)}},getReversed:function(){return he},setTest:function(Q){Q?se(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(Q){me!==Q&&!U&&(s.depthMask(Q),me=Q)},setFunc:function(Q){if(he&&(Q=tS[Q]),Ie!==Q){switch(Q){case mc:s.depthFunc(s.NEVER);break;case gc:s.depthFunc(s.ALWAYS);break;case xc:s.depthFunc(s.LESS);break;case Hs:s.depthFunc(s.LEQUAL);break;case _c:s.depthFunc(s.EQUAL);break;case vc:s.depthFunc(s.GEQUAL);break;case yc:s.depthFunc(s.GREATER);break;case Mc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ie=Q}},setLocked:function(Q){U=Q},setClear:function(Q){ae!==Q&&(he&&(Q=1-Q),s.clearDepth(Q),ae=Q)},reset:function(){U=!1,me=null,Ie=null,ae=null,he=!1}}}function i(){let U=!1,he=null,me=null,Ie=null,ae=null,Q=null,Oe=null,tt=null,It=null;return{setTest:function(Mt){U||(Mt?se(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(Mt){he!==Mt&&!U&&(s.stencilMask(Mt),he=Mt)},setFunc:function(Mt,is,Hi){(me!==Mt||Ie!==is||ae!==Hi)&&(s.stencilFunc(Mt,is,Hi),me=Mt,Ie=is,ae=Hi)},setOp:function(Mt,is,Hi){(Q!==Mt||Oe!==is||tt!==Hi)&&(s.stencilOp(Mt,is,Hi),Q=Mt,Oe=is,tt=Hi)},setLocked:function(Mt){U=Mt},setClear:function(Mt){It!==Mt&&(s.clearStencil(Mt),It=Mt)},reset:function(){U=!1,he=null,me=null,Ie=null,ae=null,Q=null,Oe=null,tt=null,It=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,_=null,y=null,w=null,T=null,C=new ge(0,0,0),R=0,b=!1,M=null,D=null,N=null,k=null,B=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=ee>=2);let ce=null,_e={},Pe=s.getParameter(s.SCISSOR_BOX),it=s.getParameter(s.VIEWPORT),pt=new mt().fromArray(Pe),Tt=new mt().fromArray(it);function xt(U,he,me,Ie){let ae=new Uint8Array(4),Q=s.createTexture();s.bindTexture(U,Q),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<me;Oe++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(he,0,s.RGBA,1,1,Ie,0,s.RGBA,s.UNSIGNED_BYTE,ae):s.texImage2D(he+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ae);return Q}let Z={};Z[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(s.DEPTH_TEST),o.setFunc(Hs),$(!1),J(Mf),se(s.CULL_FACE),ie($i);function se(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function Re(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function ke(U,he){return u[U]!==he?(s.bindFramebuffer(U,he),u[U]=he,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=he),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=he),!0):!1}function Ue(U,he){let me=d,Ie=!1;if(U){me=f.get(he),me===void 0&&(me=[],f.set(he,me));let ae=U.textures;if(me.length!==ae.length||me[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,Oe=ae.length;Q<Oe;Q++)me[Q]=s.COLOR_ATTACHMENT0+Q;me.length=ae.length,Ie=!0}}else me[0]!==s.BACK&&(me[0]=s.BACK,Ie=!0);Ie&&s.drawBuffers(me)}function ct(U){return m!==U?(s.useProgram(U),m=U,!0):!1}let Pt={[ds]:s.FUNC_ADD,[up]:s.FUNC_SUBTRACT,[fp]:s.FUNC_REVERSE_SUBTRACT};Pt[dp]=s.MIN,Pt[pp]=s.MAX;let L={[mp]:s.ZERO,[gp]:s.ONE,[xp]:s.SRC_COLOR,[il]:s.SRC_ALPHA,[Sp]:s.SRC_ALPHA_SATURATE,[Mp]:s.DST_COLOR,[vp]:s.DST_ALPHA,[_p]:s.ONE_MINUS_SRC_COLOR,[sl]:s.ONE_MINUS_SRC_ALPHA,[bp]:s.ONE_MINUS_DST_COLOR,[yp]:s.ONE_MINUS_DST_ALPHA,[wp]:s.CONSTANT_COLOR,[Tp]:s.ONE_MINUS_CONSTANT_COLOR,[Ep]:s.CONSTANT_ALPHA,[Ap]:s.ONE_MINUS_CONSTANT_ALPHA};function ie(U,he,me,Ie,ae,Q,Oe,tt,It,Mt){if(U===$i){x===!0&&(Re(s.BLEND),x=!1);return}if(x===!1&&(se(s.BLEND),x=!0),U!==hp){if(U!==g||Mt!==b){if((p!==ds||y!==ds)&&(s.blendEquation(s.FUNC_ADD),p=ds,y=ds),Mt)switch(U){case Vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oa:s.blendFunc(s.ONE,s.ONE);break;case Sf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case oa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Sf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,_=null,w=null,T=null,C.set(0,0,0),R=0,g=U,b=Mt}return}ae=ae||he,Q=Q||me,Oe=Oe||Ie,(he!==p||ae!==y)&&(s.blendEquationSeparate(Pt[he],Pt[ae]),p=he,y=ae),(me!==v||Ie!==_||Q!==w||Oe!==T)&&(s.blendFuncSeparate(L[me],L[Ie],L[Q],L[Oe]),v=me,_=Ie,w=Q,T=Oe),(tt.equals(C)===!1||It!==R)&&(s.blendColor(tt.r,tt.g,tt.b,It),C.copy(tt),R=It),g=U,b=!1}function j(U,he){U.side===li?Re(s.CULL_FACE):se(s.CULL_FACE);let me=U.side===fn;he&&(me=!me),$(me),U.blending===Vs&&U.transparent===!1?ie($i):ie(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ie=U.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),re(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function $(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function J(U){U!==ap?(se(s.CULL_FACE),U!==D&&(U===Mf?s.cullFace(s.BACK):U===lp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),D=U}function de(U){U!==N&&(H&&s.lineWidth(U),N=U)}function re(U,he,me){U?(se(s.POLYGON_OFFSET_FILL),(k!==he||B!==me)&&(s.polygonOffset(he,me),k=he,B=me)):Re(s.POLYGON_OFFSET_FILL)}function pe(U){U?se(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function et(U){U===void 0&&(U=s.TEXTURE0+V-1),ce!==U&&(s.activeTexture(U),ce=U)}function Ke(U,he,me){me===void 0&&(ce===null?me=s.TEXTURE0+V-1:me=ce);let Ie=_e[me];Ie===void 0&&(Ie={type:void 0,texture:void 0},_e[me]=Ie),(Ie.type!==U||Ie.texture!==he)&&(ce!==me&&(s.activeTexture(me),ce=me),s.bindTexture(U,he||Z[U]),Ie.type=U,Ie.texture=he)}function I(){let U=_e[ce];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ue(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(U){pt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),pt.copy(U))}function Ye(U){Tt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),Tt.copy(U))}function ze(U,he){let me=c.get(he);me===void 0&&(me=new WeakMap,c.set(he,me));let Ie=me.get(U);Ie===void 0&&(Ie=s.getUniformBlockIndex(he,U.name),me.set(U,Ie))}function ye(U,he){let Ie=c.get(he).get(U);l.get(he)!==Ie&&(s.uniformBlockBinding(he,Ie,U.__bindingPointIndex),l.set(he,Ie))}function rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ce=null,_e={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,_=null,y=null,w=null,T=null,C=new ge(0,0,0),R=0,b=!1,M=null,D=null,N=null,k=null,B=null,pt.set(0,0,s.canvas.width,s.canvas.height),Tt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Re,bindFramebuffer:ke,drawBuffers:Ue,useProgram:ct,setBlending:ie,setMaterial:j,setFlipSided:$,setCullFace:J,setLineWidth:de,setPolygonOffset:re,setScissorTest:pe,activeTexture:et,bindTexture:Ke,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:z,texImage2D:Fe,texImage3D:oe,updateUBOMapping:ze,uniformBlockBinding:ye,texStorage2D:ue,texStorage3D:Ne,texSubImage2D:q,texSubImage3D:ne,compressedTexSubImage2D:Y,compressedTexSubImage3D:Be,scissor:be,viewport:Ye,reset:rt}}function iS(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new K,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,S){return d?new OffscreenCanvas(I,S):No("canvas")}function x(I,S,z){let q=1,ne=Ke(I);if((ne.width>z||ne.height>z)&&(q=z/Math.max(ne.width,ne.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Y=Math.floor(q*ne.width),Be=Math.floor(q*ne.height);u===void 0&&(u=m(Y,Be));let ue=S?m(Y,Be):u;return ue.width=Y,ue.height=Be,ue.getContext("2d").drawImage(I,0,0,Y,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Y+"x"+Be+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(I,S,z,q,ne=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=S;if(S===s.RED&&(z===s.FLOAT&&(Y=s.R32F),z===s.HALF_FLOAT&&(Y=s.R16F),z===s.UNSIGNED_BYTE&&(Y=s.R8)),S===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.R8UI),z===s.UNSIGNED_SHORT&&(Y=s.R16UI),z===s.UNSIGNED_INT&&(Y=s.R32UI),z===s.BYTE&&(Y=s.R8I),z===s.SHORT&&(Y=s.R16I),z===s.INT&&(Y=s.R32I)),S===s.RG&&(z===s.FLOAT&&(Y=s.RG32F),z===s.HALF_FLOAT&&(Y=s.RG16F),z===s.UNSIGNED_BYTE&&(Y=s.RG8)),S===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RG8UI),z===s.UNSIGNED_SHORT&&(Y=s.RG16UI),z===s.UNSIGNED_INT&&(Y=s.RG32UI),z===s.BYTE&&(Y=s.RG8I),z===s.SHORT&&(Y=s.RG16I),z===s.INT&&(Y=s.RG32I)),S===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),z===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),z===s.UNSIGNED_INT&&(Y=s.RGB32UI),z===s.BYTE&&(Y=s.RGB8I),z===s.SHORT&&(Y=s.RGB16I),z===s.INT&&(Y=s.RGB32I)),S===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),z===s.UNSIGNED_INT&&(Y=s.RGBA32UI),z===s.BYTE&&(Y=s.RGBA8I),z===s.SHORT&&(Y=s.RGBA16I),z===s.INT&&(Y=s.RGBA32I)),S===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),S===s.RGBA){let Be=ne?Lo:ft.getTransfer(q);z===s.FLOAT&&(Y=s.RGBA32F),z===s.HALF_FLOAT&&(Y=s.RGBA16F),z===s.UNSIGNED_BYTE&&(Y=Be===wt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(I,S){let z;return I?S===null||S===Mi||S===kr?z=s.DEPTH24_STENCIL8:S===gn?z=s.DEPTH32F_STENCIL8:S===zr&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Mi||S===kr?z=s.DEPTH_COMPONENT24:S===gn?z=s.DEPTH_COMPONENT32F:S===zr&&(z=s.DEPTH_COMPONENT16),z}function w(I,S){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Zt&&I.minFilter!==Vt?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function T(I){let S=I.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&h.delete(S)}function C(I){let S=I.target;S.removeEventListener("dispose",C),M(S)}function R(I){let S=n.get(I);if(S.__webglInit===void 0)return;let z=I.source,q=f.get(z);if(q){let ne=q[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&b(I),Object.keys(q).length===0&&f.delete(z)}n.remove(I)}function b(I){let S=n.get(I);s.deleteTexture(S.__webglTexture);let z=I.source,q=f.get(z);delete q[S.__cacheKey],o.memory.textures--}function M(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let ne=0;ne<S.__webglFramebuffer[q].length;ne++)s.deleteFramebuffer(S.__webglFramebuffer[q][ne]);else s.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)s.deleteFramebuffer(S.__webglFramebuffer[q]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=I.textures;for(let q=0,ne=z.length;q<ne;q++){let Y=n.get(z[q]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(z[q])}n.remove(I)}let D=0;function N(){D=0}function k(){let I=D;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),D+=1,I}function B(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function V(I,S){let z=n.get(I);if(I.isVideoTexture&&pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,I,S);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+S)}function H(I,S){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Z(z,I,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+S)}function ee(I,S){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){Z(z,I,S);return}t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+S)}function X(I,S){let z=n.get(I);if(I.version>0&&z.__version!==I.version){se(z,I,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+S)}let ce={[_i]:s.REPEAT,[Tn]:s.CLAMP_TO_EDGE,[Po]:s.MIRRORED_REPEAT},_e={[Zt]:s.NEAREST,[Tf]:s.NEAREST_MIPMAP_NEAREST,[Br]:s.NEAREST_MIPMAP_LINEAR,[Vt]:s.LINEAR,[ha]:s.LINEAR_MIPMAP_NEAREST,[ci]:s.LINEAR_MIPMAP_LINEAR},Pe={[Xp]:s.NEVER,[Kp]:s.ALWAYS,[qp]:s.LESS,[Uf]:s.LEQUAL,[Yp]:s.EQUAL,[$p]:s.GEQUAL,[Zp]:s.GREATER,[Jp]:s.NOTEQUAL};function it(I,S){if(S.type===gn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Vt||S.magFilter===ha||S.magFilter===Br||S.magFilter===ci||S.minFilter===Vt||S.minFilter===ha||S.minFilter===Br||S.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ce[S.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ce[S.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ce[S.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,_e[S.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,_e[S.minFilter]),S.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Pe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Zt||S.minFilter!==Br&&S.minFilter!==ci||S.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function pt(I,S){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",T));let q=S.source,ne=f.get(q);ne===void 0&&(ne={},f.set(q,ne));let Y=B(S);if(Y!==I.__cacheKey){ne[Y]===void 0&&(ne[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ne[Y].usedTimes++;let Be=ne[I.__cacheKey];Be!==void 0&&(ne[I.__cacheKey].usedTimes--,Be.usedTimes===0&&b(S)),I.__cacheKey=Y,I.__webglTexture=ne[Y].texture}return z}function Tt(I,S,z){return Math.floor(Math.floor(I/z)/S)}function xt(I,S,z,q){let Y=I.updateRanges;if(Y.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,z,q,S.data);else{Y.sort((oe,be)=>oe.start-be.start);let Be=0;for(let oe=1;oe<Y.length;oe++){let be=Y[Be],Ye=Y[oe],ze=be.start+be.count,ye=Tt(Ye.start,S.width,4),rt=Tt(be.start,S.width,4);Ye.start<=ze+1&&ye===rt&&Tt(Ye.start+Ye.count-1,S.width,4)===ye?be.count=Math.max(be.count,Ye.start+Ye.count-be.start):(++Be,Y[Be]=Ye)}Y.length=Be+1;let ue=s.getParameter(s.UNPACK_ROW_LENGTH),Ne=s.getParameter(s.UNPACK_SKIP_PIXELS),Fe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let oe=0,be=Y.length;oe<be;oe++){let Ye=Y[oe],ze=Math.floor(Ye.start/4),ye=Math.ceil(Ye.count/4),rt=ze%S.width,U=Math.floor(ze/S.width),he=ye,me=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,rt),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,rt,U,he,me,z,q,S.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ue),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ne),s.pixelStorei(s.UNPACK_SKIP_ROWS,Fe)}}function Z(I,S,z){let q=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=s.TEXTURE_3D);let ne=pt(I,S),Y=S.source;t.bindTexture(q,I.__webglTexture,s.TEXTURE0+z);let Be=n.get(Y);if(Y.version!==Be.__version||ne===!0){t.activeTexture(s.TEXTURE0+z);let ue=ft.getPrimaries(ft.workingColorSpace),Ne=S.colorSpace===Qi?null:ft.getPrimaries(S.colorSpace),Fe=S.colorSpace===Qi||ue===Ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let oe=x(S.image,!1,i.maxTextureSize);oe=et(S,oe);let be=r.convert(S.format,S.colorSpace),Ye=r.convert(S.type),ze=_(S.internalFormat,be,Ye,S.colorSpace,S.isVideoTexture);it(q,S);let ye,rt=S.mipmaps,U=S.isVideoTexture!==!0,he=Be.__version===void 0||ne===!0,me=Y.dataReady,Ie=w(S,oe);if(S.isDepthTexture)ze=y(S.format===Vr,S.type),he&&(U?t.texStorage2D(s.TEXTURE_2D,1,ze,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,ze,oe.width,oe.height,0,be,Ye,null));else if(S.isDataTexture)if(rt.length>0){U&&he&&t.texStorage2D(s.TEXTURE_2D,Ie,ze,rt[0].width,rt[0].height);for(let ae=0,Q=rt.length;ae<Q;ae++)ye=rt[ae],U?me&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,ye.width,ye.height,be,Ye,ye.data):t.texImage2D(s.TEXTURE_2D,ae,ze,ye.width,ye.height,0,be,Ye,ye.data);S.generateMipmaps=!1}else U?(he&&t.texStorage2D(s.TEXTURE_2D,Ie,ze,oe.width,oe.height),me&&xt(S,oe,be,Ye)):t.texImage2D(s.TEXTURE_2D,0,ze,oe.width,oe.height,0,be,Ye,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,ze,rt[0].width,rt[0].height,oe.depth);for(let ae=0,Q=rt.length;ae<Q;ae++)if(ye=rt[ae],S.format!==tn)if(be!==null)if(U){if(me)if(S.layerUpdates.size>0){let Oe=Ff(ye.width,ye.height,S.format,S.type);for(let tt of S.layerUpdates){let It=ye.data.subarray(tt*Oe/ye.data.BYTES_PER_ELEMENT,(tt+1)*Oe/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,tt,ye.width,ye.height,1,be,It)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,oe.depth,be,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,ze,ye.width,ye.height,oe.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?me&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,oe.depth,be,Ye,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,ze,ye.width,ye.height,oe.depth,0,be,Ye,ye.data)}else{U&&he&&t.texStorage2D(s.TEXTURE_2D,Ie,ze,rt[0].width,rt[0].height);for(let ae=0,Q=rt.length;ae<Q;ae++)ye=rt[ae],S.format!==tn?be!==null?U?me&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,ye.width,ye.height,be,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,ze,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?me&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,ye.width,ye.height,be,Ye,ye.data):t.texImage2D(s.TEXTURE_2D,ae,ze,ye.width,ye.height,0,be,Ye,ye.data)}else if(S.isDataArrayTexture)if(U){if(he&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,ze,oe.width,oe.height,oe.depth),me)if(S.layerUpdates.size>0){let ae=Ff(oe.width,oe.height,S.format,S.type);for(let Q of S.layerUpdates){let Oe=oe.data.subarray(Q*ae/oe.data.BYTES_PER_ELEMENT,(Q+1)*ae/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,be,Ye,Oe)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,Ye,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ze,oe.width,oe.height,oe.depth,0,be,Ye,oe.data);else if(S.isData3DTexture)U?(he&&t.texStorage3D(s.TEXTURE_3D,Ie,ze,oe.width,oe.height,oe.depth),me&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,Ye,oe.data)):t.texImage3D(s.TEXTURE_3D,0,ze,oe.width,oe.height,oe.depth,0,be,Ye,oe.data);else if(S.isFramebufferTexture){if(he)if(U)t.texStorage2D(s.TEXTURE_2D,Ie,ze,oe.width,oe.height);else{let ae=oe.width,Q=oe.height;for(let Oe=0;Oe<Ie;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,ze,ae,Q,0,be,Ye,null),ae>>=1,Q>>=1}}else if(rt.length>0){if(U&&he){let ae=Ke(rt[0]);t.texStorage2D(s.TEXTURE_2D,Ie,ze,ae.width,ae.height)}for(let ae=0,Q=rt.length;ae<Q;ae++)ye=rt[ae],U?me&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,be,Ye,ye):t.texImage2D(s.TEXTURE_2D,ae,ze,be,Ye,ye);S.generateMipmaps=!1}else if(U){if(he){let ae=Ke(oe);t.texStorage2D(s.TEXTURE_2D,Ie,ze,ae.width,ae.height)}me&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Ye,oe)}else t.texImage2D(s.TEXTURE_2D,0,ze,be,Ye,oe);g(S)&&p(q),Be.__version=Y.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function se(I,S,z){if(S.image.length!==6)return;let q=pt(I,S),ne=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+z);let Y=n.get(ne);if(ne.version!==Y.__version||q===!0){t.activeTexture(s.TEXTURE0+z);let Be=ft.getPrimaries(ft.workingColorSpace),ue=S.colorSpace===Qi?null:ft.getPrimaries(S.colorSpace),Ne=S.colorSpace===Qi||Be===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Fe=S.isCompressedTexture||S.image[0].isCompressedTexture,oe=S.image[0]&&S.image[0].isDataTexture,be=[];for(let Q=0;Q<6;Q++)!Fe&&!oe?be[Q]=x(S.image[Q],!0,i.maxCubemapSize):be[Q]=oe?S.image[Q].image:S.image[Q],be[Q]=et(S,be[Q]);let Ye=be[0],ze=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),rt=_(S.internalFormat,ze,ye,S.colorSpace),U=S.isVideoTexture!==!0,he=Y.__version===void 0||q===!0,me=ne.dataReady,Ie=w(S,Ye);it(s.TEXTURE_CUBE_MAP,S);let ae;if(Fe){U&&he&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,rt,Ye.width,Ye.height);for(let Q=0;Q<6;Q++){ae=be[Q].mipmaps;for(let Oe=0;Oe<ae.length;Oe++){let tt=ae[Oe];S.format!==tn?ze!==null?U?me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Oe,0,0,tt.width,tt.height,ze,tt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Oe,rt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Oe,0,0,tt.width,tt.height,ze,ye,tt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Oe,rt,tt.width,tt.height,0,ze,ye,tt.data)}}}else{if(ae=S.mipmaps,U&&he){ae.length>0&&Ie++;let Q=Ke(be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,rt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){U?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,be[Q].width,be[Q].height,ze,ye,be[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,rt,be[Q].width,be[Q].height,0,ze,ye,be[Q].data);for(let Oe=0;Oe<ae.length;Oe++){let It=ae[Oe].image[Q].image;U?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Oe+1,0,0,It.width,It.height,ze,ye,It.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Oe+1,rt,It.width,It.height,0,ze,ye,It.data)}}else{U?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ze,ye,be[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,rt,ze,ye,be[Q]);for(let Oe=0;Oe<ae.length;Oe++){let tt=ae[Oe];U?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Oe+1,0,0,ze,ye,tt.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Oe+1,rt,ze,ye,tt.image[Q])}}}g(S)&&p(s.TEXTURE_CUBE_MAP),Y.__version=ne.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Re(I,S,z,q,ne,Y){let Be=r.convert(z.format,z.colorSpace),ue=r.convert(z.type),Ne=_(z.internalFormat,Be,ue,z.colorSpace),Fe=n.get(S),oe=n.get(z);if(oe.__renderTarget=S,!Fe.__hasExternalTextures){let be=Math.max(1,S.width>>Y),Ye=Math.max(1,S.height>>Y);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,Y,Ne,be,Ye,S.depth,0,Be,ue,null):t.texImage2D(ne,Y,Ne,be,Ye,0,Be,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),re(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,ne,oe.__webglTexture,0,de(S)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,ne,oe.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(I,S,z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),S.depthBuffer){let q=S.depthTexture,ne=q&&q.isDepthTexture?q.type:null,Y=y(S.stencilBuffer,ne),Be=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=de(S);re(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,Y,S.width,S.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,Y,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Y,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Be,s.RENDERBUFFER,I)}else{let q=S.textures;for(let ne=0;ne<q.length;ne++){let Y=q[ne],Be=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),Ne=_(Y.internalFormat,Be,ue,Y.colorSpace),Fe=de(S);z&&re(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,Ne,S.width,S.height):re(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Fe,Ne,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Ne,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);let ne=q.__webglTexture,Y=de(S);if(S.depthTexture.format===br)re(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0);else if(S.depthTexture.format===Vr)re(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ct(I){let S=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",ne)};q.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=q}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let q=I.texture.mipmaps;q&&q.length>0?Ue(S.__webglFramebuffer[0],I):Ue(S.__webglFramebuffer,I)}else if(z){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=s.createRenderbuffer(),ke(S.__webglDepthbuffer[q],I,!1);else{let ne=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,Y)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ke(S.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,Y)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(I,S,z){let q=n.get(I);S!==void 0&&Re(q.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&ct(I)}function L(I){let S=I.texture,z=n.get(I),q=n.get(S);I.addEventListener("dispose",C);let ne=I.textures,Y=I.isWebGLCubeRenderTarget===!0,Be=ne.length>1;if(Be||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=S.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)z.__webglFramebuffer[ue][Ne]=s.createFramebuffer()}else z.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<S.mipmaps.length;ue++)z.__webglFramebuffer[ue]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(Be)for(let ue=0,Ne=ne.length;ue<Ne;ue++){let Fe=n.get(ne[ue]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&re(I)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){let Ne=ne[ue];z.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ue]);let Fe=r.convert(Ne.format,Ne.colorSpace),oe=r.convert(Ne.type),be=_(Ne.internalFormat,Fe,oe,Ne.colorSpace,I.isXRRenderTarget===!0),Ye=de(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,be,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,z.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),ke(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),it(s.TEXTURE_CUBE_MAP,S);for(let ue=0;ue<6;ue++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)Re(z.__webglFramebuffer[ue][Ne],I,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ne);else Re(z.__webglFramebuffer[ue],I,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(S)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let ue=0,Ne=ne.length;ue<Ne;ue++){let Fe=ne[ue],oe=n.get(Fe),be=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(be,oe.__webglTexture),it(be,Fe),Re(z.__webglFramebuffer,I,Fe,s.COLOR_ATTACHMENT0+ue,be,0),g(Fe)&&p(be)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,q.__webglTexture),it(ue,S),S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)Re(z.__webglFramebuffer[Ne],I,S,s.COLOR_ATTACHMENT0,ue,Ne);else Re(z.__webglFramebuffer,I,S,s.COLOR_ATTACHMENT0,ue,0);g(S)&&p(ue),t.unbindTexture()}I.depthBuffer&&ct(I)}function ie(I){let S=I.textures;for(let z=0,q=S.length;z<q;z++){let ne=S[z];if(g(ne)){let Y=v(I),Be=n.get(ne).__webglTexture;t.bindTexture(Y,Be),p(Y),t.unbindTexture()}}}let j=[],$=[];function J(I){if(I.samples>0){if(re(I)===!1){let S=I.textures,z=I.width,q=I.height,ne=s.COLOR_BUFFER_BIT,Y=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Be=n.get(I),ue=S.length>1;if(ue)for(let Fe=0;Fe<S.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer);let Ne=I.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Fe=0;Fe<S.length;Fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Be.__webglColorRenderbuffer[Fe]);let oe=n.get(S[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,oe,0)}s.blitFramebuffer(0,0,z,q,0,0,z,q,ne,s.NEAREST),l===!0&&(j.length=0,$.length=0,j.push(s.COLOR_ATTACHMENT0+Fe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(j.push(Y),$.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,$)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let Fe=0;Fe<S.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Be.__webglColorRenderbuffer[Fe]);let oe=n.get(S[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,oe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function de(I){return Math.min(i.maxSamples,I.samples)}function re(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pe(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function et(I,S){let z=I.colorSpace,q=I.format,ne=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Gs&&z!==Qi&&(ft.getTransfer(z)===wt?(q!==tn||ne!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=ee,this.setTextureCube=X,this.rebindTextures=Pt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=re}function Hg(s,e){function t(n,i=Qi){let r,o=ft.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===wc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Cf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Rf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ef)return s.BYTE;if(n===Af)return s.SHORT;if(n===zr)return s.UNSIGNED_SHORT;if(n===Sc)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===Ss)return s.HALF_FLOAT;if(n===Pf)return s.ALPHA;if(n===If)return s.RGB;if(n===tn)return s.RGBA;if(n===br)return s.DEPTH_COMPONENT;if(n===Vr)return s.DEPTH_STENCIL;if(n===Hr)return s.RED;if(n===ua)return s.RED_INTEGER;if(n===Df)return s.RG;if(n===Ec)return s.RG_INTEGER;if(n===Ac)return s.RGBA_INTEGER;if(n===fa||n===da||n===pa||n===ma)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Rc||n===Pc||n===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Lc||n===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Lc)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===$c||n===Kc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===eh||n===th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function aS(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,tm(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,Xr.copy(y),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),g.envMapRotation.value.setFromMatrix4(oS.makeRotationFromEuler(Xr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function lS(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=i[v.id];y===void 0&&(m(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(v,w);let T=e.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function h(v){let _=u();v.__bindingPointIndex=_;let y=s.createBuffer(),w=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=i[v.id],y=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,C=y.length;T<C;T++){let R=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,M=R.length;b<M;b++){let D=R[b];if(d(D,T,b,w)===!0){let N=D.__offset,k=Array.isArray(D.value)?D.value:[D.value],B=0;for(let V=0;V<k.length;V++){let H=k[V],ee=x(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,N+B,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,B),B+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,_,y,w){let T=v.value,C=_+"_"+y;if(w[C]===void 0)return typeof T=="number"||typeof T=="boolean"?w[C]=T:w[C]=T.clone(),!0;{let R=w[C];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[C]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(v){let _=v.uniforms,y=0,w=16;for(let C=0,R=_.length;C<R;C++){let b=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,D=b.length;M<D;M++){let N=b[M],k=Array.isArray(N.value)?N.value:[N.value];for(let B=0,V=k.length;B<V;B++){let H=k[B],ee=x(H),X=y%w,ce=X%ee.boundary,_e=X+ce;y+=ce,_e!==0&&w-_e<ee.storage&&(y+=w-_e),N.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=ee.storage}}}let T=y%w;return T>0&&(y+=w-T),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var O2,B2,z2,k2,V2,H2,G2,W2,X2,q2,Y2,Z2,J2,$2,K2,j2,Q2,ey,ty,ny,iy,sy,ry,oy,ay,ly,cy,hy,uy,fy,dy,py,my,gy,xy,_y,vy,yy,My,by,Sy,wy,Ty,Ey,Ay,Cy,Ry,Py,Iy,Dy,Ly,Uy,Ny,Fy,Oy,By,zy,ky,Vy,Hy,Gy,Wy,Xy,qy,Yy,Zy,Jy,$y,Ky,jy,Qy,e3,t3,n3,i3,s3,r3,o3,a3,l3,c3,h3,u3,f3,d3,p3,m3,g3,x3,_3,v3,y3,M3,b3,S3,w3,T3,E3,A3,C3,R3,P3,I3,D3,L3,U3,N3,F3,O3,B3,z3,k3,V3,H3,G3,W3,X3,q3,Y3,Z3,J3,$3,K3,j3,Q3,eM,tM,nM,iM,sM,rM,oM,aM,lM,cM,hM,uM,fM,dM,pM,mM,ot,xe,Ni,Of,Wr,gM,xa,pg,Yr,cm,mg,hm,um,fm,dm,qr,ga,gg,SM,sh,Bg,yg,zg,kg,Vg,Mg,bg,Sg,wg,Tg,mm,gm,xm,pm,_a,yb,Mb,Cg,zf,Pb,Ib,Lb,Vb,vm,ym,Zb,jb,Qb,tS,sS,rS,Mm,bm,Xr,oS,Sm,Vf=bt(()=>{Le();lm();lm();O2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B2=`#ifdef USE_ALPHAHASH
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
#endif`,z2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G2=`#ifdef USE_AOMAP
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
#endif`,W2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X2=`#ifdef USE_BATCHING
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
#endif`,q2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$2=`#ifdef USE_IRIDESCENCE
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
#endif`,K2=`#ifdef USE_BUMPMAP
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
#endif`,j2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ey=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ny=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ry=`#if defined( USE_COLOR_ALPHA )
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
#endif`,oy=`#define PI 3.141592653589793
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
} // validated`,ay=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ly=`vec3 transformedNormal = objectNormal;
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
#endif`,cy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dy="gl_FragColor = linearToOutputTexel( gl_FragColor );",py=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,My=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,by=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wy=`#ifdef USE_GRADIENTMAP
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
}`,Ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cy=`uniform bool receiveShadow;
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
#endif`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Py=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uy=`PhysicalMaterial material;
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
#endif`,Ny=`struct PhysicalMaterial {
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
}`,Fy=`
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
#endif`,Oy=`#if defined( RE_IndirectDiffuse )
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
#endif`,By=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qy=`#if defined( USE_POINTS_UV )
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
#endif`,Yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$y=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ky=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`#ifdef USE_MORPHTARGETS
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
#endif`,Qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r3=`#ifdef USE_NORMALMAP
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
#endif`,o3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M3=`float getShadowMask() {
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
}`,b3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S3=`#ifdef USE_SKINNING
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
#endif`,w3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T3=`#ifdef USE_SKINNING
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
#endif`,E3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P3=`#ifdef USE_TRANSMISSION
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
#endif`,I3=`#ifdef USE_TRANSMISSION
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
#endif`,D3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O3=`uniform sampler2D t2D;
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
}`,B3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H3=`#include <common>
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
}`,G3=`#if DEPTH_PACKING == 3200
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
}`,W3=`#define DISTANCE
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
}`,X3=`#define DISTANCE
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
}`,q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z3=`uniform float scale;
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
}`,J3=`uniform vec3 diffuse;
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
}`,$3=`#include <common>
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
}`,K3=`uniform vec3 diffuse;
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
}`,j3=`#define LAMBERT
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
}`,Q3=`#define LAMBERT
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
}`,eM=`#define MATCAP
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
}`,tM=`#define MATCAP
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
}`,nM=`#define NORMAL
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
}`,iM=`#define NORMAL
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
}`,sM=`#define PHONG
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
}`,rM=`#define PHONG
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
}`,oM=`#define STANDARD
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
}`,aM=`#define STANDARD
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
}`,lM=`#define TOON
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
}`,cM=`#define TOON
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
}`,hM=`uniform float size;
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
}`,uM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,dM=`uniform vec3 color;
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
}`,pM=`uniform float rotation;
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
}`,mM=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:O2,alphahash_pars_fragment:B2,alphamap_fragment:z2,alphamap_pars_fragment:k2,alphatest_fragment:V2,alphatest_pars_fragment:H2,aomap_fragment:G2,aomap_pars_fragment:W2,batching_pars_vertex:X2,batching_vertex:q2,begin_vertex:Y2,beginnormal_vertex:Z2,bsdfs:J2,iridescence_fragment:$2,bumpmap_pars_fragment:K2,clipping_planes_fragment:j2,clipping_planes_pars_fragment:Q2,clipping_planes_pars_vertex:ey,clipping_planes_vertex:ty,color_fragment:ny,color_pars_fragment:iy,color_pars_vertex:sy,color_vertex:ry,common:oy,cube_uv_reflection_fragment:ay,defaultnormal_vertex:ly,displacementmap_pars_vertex:cy,displacementmap_vertex:hy,emissivemap_fragment:uy,emissivemap_pars_fragment:fy,colorspace_fragment:dy,colorspace_pars_fragment:py,envmap_fragment:my,envmap_common_pars_fragment:gy,envmap_pars_fragment:xy,envmap_pars_vertex:_y,envmap_physical_pars_fragment:Ry,envmap_vertex:vy,fog_vertex:yy,fog_pars_vertex:My,fog_fragment:by,fog_pars_fragment:Sy,gradientmap_pars_fragment:wy,lightmap_pars_fragment:Ty,lights_lambert_fragment:Ey,lights_lambert_pars_fragment:Ay,lights_pars_begin:Cy,lights_toon_fragment:Py,lights_toon_pars_fragment:Iy,lights_phong_fragment:Dy,lights_phong_pars_fragment:Ly,lights_physical_fragment:Uy,lights_physical_pars_fragment:Ny,lights_fragment_begin:Fy,lights_fragment_maps:Oy,lights_fragment_end:By,logdepthbuf_fragment:zy,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:Vy,logdepthbuf_vertex:Hy,map_fragment:Gy,map_pars_fragment:Wy,map_particle_fragment:Xy,map_particle_pars_fragment:qy,metalnessmap_fragment:Yy,metalnessmap_pars_fragment:Zy,morphinstance_vertex:Jy,morphcolor_vertex:$y,morphnormal_vertex:Ky,morphtarget_pars_vertex:jy,morphtarget_vertex:Qy,normal_fragment_begin:e3,normal_fragment_maps:t3,normal_pars_fragment:n3,normal_pars_vertex:i3,normal_vertex:s3,normalmap_pars_fragment:r3,clearcoat_normal_fragment_begin:o3,clearcoat_normal_fragment_maps:a3,clearcoat_pars_fragment:l3,iridescence_pars_fragment:c3,opaque_fragment:h3,packing:u3,premultiplied_alpha_fragment:f3,project_vertex:d3,dithering_fragment:p3,dithering_pars_fragment:m3,roughnessmap_fragment:g3,roughnessmap_pars_fragment:x3,shadowmap_pars_fragment:_3,shadowmap_pars_vertex:v3,shadowmap_vertex:y3,shadowmask_pars_fragment:M3,skinbase_vertex:b3,skinning_pars_vertex:S3,skinning_vertex:w3,skinnormal_vertex:T3,specularmap_fragment:E3,specularmap_pars_fragment:A3,tonemapping_fragment:C3,tonemapping_pars_fragment:R3,transmission_fragment:P3,transmission_pars_fragment:I3,uv_pars_fragment:D3,uv_pars_vertex:L3,uv_vertex:U3,worldpos_vertex:N3,background_vert:F3,background_frag:O3,backgroundCube_vert:B3,backgroundCube_frag:z3,cube_vert:k3,cube_frag:V3,depth_vert:H3,depth_frag:G3,distanceRGBA_vert:W3,distanceRGBA_frag:X3,equirect_vert:q3,equirect_frag:Y3,linedashed_vert:Z3,linedashed_frag:J3,meshbasic_vert:$3,meshbasic_frag:K3,meshlambert_vert:j3,meshlambert_frag:Q3,meshmatcap_vert:eM,meshmatcap_frag:tM,meshnormal_vert:nM,meshnormal_frag:iM,meshphong_vert:sM,meshphong_frag:rM,meshphysical_vert:oM,meshphysical_frag:aM,meshtoon_vert:lM,meshtoon_frag:cM,points_vert:hM,points_frag:uM,shadow_vert:fM,shadow_frag:dM,sprite_vert:pM,sprite_frag:mM},xe={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ni={basic:{uniforms:En([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:En([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ge(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:En([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:En([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:En([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new ge(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:En([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:En([xe.points,xe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:En([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:En([xe.common,xe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:En([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:En([xe.sprite,xe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:En([xe.common,xe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:En([xe.lights,xe.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Ni.physical={uniforms:En([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};Of={r:0,b:0,g:0},Wr=new qn,gM=new Ge;xa=4,pg=[.125,.215,.35,.446,.526,.582],Yr=20,cm=new Ms,mg=new ge,hm=null,um=0,fm=0,dm=!1,qr=(1+Math.sqrt(5))/2,ga=1/qr,gg=[new P(-qr,ga,0),new P(qr,ga,0),new P(-ga,0,qr),new P(ga,0,qr),new P(0,qr,-ga),new P(0,qr,ga),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],SM=new P,sh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=SM}=r;hm=this._renderer.getRenderTarget(),um=this._renderer.getActiveCubeFace(),fm=this._renderer.getActiveMipmapLevel(),dm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_g(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hm,um,fm),this._renderer.xr.enabled=dm,e.scissorTest=!1,Bf(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hm=this._renderer.getRenderTarget(),um=this._renderer.getActiveCubeFace(),fm=this._renderer.getActiveMipmapLevel(),dm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Ss,format:tn,colorSpace:Gs,depthBuffer:!1},i=xg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xg(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wM(r)),this._blurMaterial=TM(r,e,t)}return i}_compileMaterial(e){let t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,cm)}_sceneToCubeUV(e,t,n,i,r){let l=new Xt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(mg),u.toneMapping=Ki,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Ii({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),g=new Ct(new Yi,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(mg),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let w=this._cubeSize;Bf(i,y*w,_>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ji||e.mapping===bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=vg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_g());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Bf(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,cm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gg[(i-r-1)%gg.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ct(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Yr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Yr;g>Yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yr}`);let p=[],v=0;for(let C=0;C<Yr;++C){let R=C/x,b=Math.exp(-R*R/2);p.push(b),C===0?v+=b:C<g&&(v+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let y=this._sizeLods[i],w=3*y*(i>_-xa?i-_+xa:0),T=4*(this._cubeSize-y);Bf(t,w,T,3*y,2*y),l.setRenderTarget(t),l.render(u,cm)}};Bg=new Jt,yg=new Zs(1,1),zg=new Tr,kg=new Er,Vg=new Ws,Mg=[],bg=[],Sg=new Float32Array(16),wg=new Float32Array(9),Tg=new Float32Array(4);mm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jM(t.type)}},gm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_b(t.type)}},xm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},pm=/(\w+)(\])?(\[|\.)?/g;_a=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);vb(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};yb=37297,Mb=0;Cg=new je;zf=new P;Pb=/^[ \t]*#include +<([\w\d./]+)>/gm;Ib=new Map;Lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Vb=0,vm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ym(e),t.set(e,n)),n}},ym=class{constructor(e){this.id=Vb++,this.code=e,this.usedTimes=0}};Zb=0;jb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qb=`uniform sampler2D shadow_pass;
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
}`;tS={[mc]:gc,[xc]:yc,[_c]:Mc,[Hs]:vc,[gc]:mc,[yc]:xc,[Mc]:_c,[vc]:Hs};sS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rS=`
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

}`,Mm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:sS,fragmentShader:rS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bm=class extends oi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Mm,p={},v=t.getContextAttributes(),_=null,y=null,w=[],T=[],C=new K,R=null,b=new Xt;b.viewport=new mt;let M=new Xt;M.viewport=new mt;let D=[b,M],N=new hc,k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=w[Z];return se===void 0&&(se=new Rr,w[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=w[Z];return se===void 0&&(se=new Rr,w[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=w[Z];return se===void 0&&(se=new Rr,w[Z]=se),se.getHandSpace()};function V(Z){let se=T.indexOf(Z.inputSource);if(se===-1)return;let Re=w[se];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,c||o),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",ee);for(let Z=0;Z<w.length;Z++){let se=T[Z];se!==null&&(T[Z]=null,w[Z].disconnect(se))}k=null,B=null,g.reset();for(let Z in p)delete p[Z];e.setRenderTarget(_),d=null,f=null,u=null,i=null,y=null,xt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",H),i.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,ke=null,Ue=null;v.depth&&(Ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=v.stencil?Vr:br,ke=v.stencil?kr:Mi);let ct={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ct),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new xn(f.textureWidth,f.textureHeight,{format:tn,type:Zn,depthTexture:new Zs(f.textureWidth,f.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new xn(d.framebufferWidth,d.framebufferHeight,{format:tn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),xt.setContext(i),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(Z){for(let se=0;se<Z.removed.length;se++){let Re=Z.removed[se],ke=T.indexOf(Re);ke>=0&&(T[ke]=null,w[ke].disconnect(Re))}for(let se=0;se<Z.added.length;se++){let Re=Z.added[se],ke=T.indexOf(Re);if(ke===-1){for(let ct=0;ct<w.length;ct++)if(ct>=T.length){T.push(Re),ke=ct;break}else if(T[ct]===null){T[ct]=Re,ke=ct;break}if(ke===-1)break}let Ue=w[ke];Ue&&Ue.connect(Re)}}let X=new P,ce=new P;function _e(Z,se,Re){X.setFromMatrixPosition(se.matrixWorld),ce.setFromMatrixPosition(Re.matrixWorld);let ke=X.distanceTo(ce),Ue=se.projectionMatrix.elements,ct=Re.projectionMatrix.elements,Pt=Ue[14]/(Ue[10]-1),L=Ue[14]/(Ue[10]+1),ie=(Ue[9]+1)/Ue[5],j=(Ue[9]-1)/Ue[5],$=(Ue[8]-1)/Ue[0],J=(ct[8]+1)/ct[0],de=Pt*$,re=Pt*J,pe=ke/(-$+J),et=pe*-$;if(se.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(et),Z.translateZ(pe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ue[10]===-1)Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let Ke=Pt+pe,I=L+pe,S=de-et,z=re+(ke-et),q=ie*L/I*Ke,ne=j*L/I*Ke;Z.projectionMatrix.makePerspective(S,z,q,ne,Ke,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Pe(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let se=Z.near,Re=Z.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),N.near=M.near=b.near=se,N.far=M.far=b.far=Re,(k!==N.near||B!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,B=N.far),N.layers.mask=Z.layers.mask|6,b.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let ke=Z.parent,Ue=N.cameras;Pe(N,ke);for(let ct=0;ct<Ue.length;ct++)Pe(Ue[ct],ke);Ue.length===2?_e(N,b,M):N.projectionMatrix.copy(b.projectionMatrix),it(Z,N,ke)};function it(Z,se,Re){Re===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Z){return p[Z]};let pt=null;function Tt(Z,se){if(h=se.getViewerPose(c||o),m=se,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ke=!1;Re.length!==N.cameras.length&&(N.cameras.length=0,ke=!0);for(let L=0;L<Re.length;L++){let ie=Re[L],j=null;if(d!==null)j=d.getViewport(ie);else{let J=u.getViewSubImage(f,ie);j=J.viewport,L===0&&(e.setRenderTargetTextures(y,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(y))}let $=D[L];$===void 0&&($=new Xt,$.layers.enable(L),$.viewport=new mt,D[L]=$),$.matrix.fromArray(ie.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ie.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(j.x,j.y,j.width,j.height),L===0&&(N.matrix.copy($.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ke===!0&&N.cameras.push($)}let Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(Re[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(Ue&&Ue.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<Re.length;L++){let ie=Re[L].camera;if(ie){let j=p[ie];j||(j=new Wo,p[ie]=j);let $=u.getCameraImage(ie);j.sourceTexture=$}}}}for(let Re=0;Re<w.length;Re++){let ke=T[Re],Ue=w[Re];ke!==null&&Ue!==void 0&&Ue.update(ke,se,c||o)}pt&&pt(Z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),m=null}let xt=new Og;xt.setAnimationLoop(Tt),this.setAnimationLoop=function(Z){pt=Z},this.dispose=function(){}}},Xr=new qn,oS=new Ge;Sm=class{constructor(e={}){let{canvas:t=em(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Dn;let T=0,C=0,R=null,b=-1,M=null,D=new mt,N=new mt,k=null,B=new ge(0),V=0,H=t.width,ee=t.height,X=1,ce=null,_e=null,Pe=new mt(0,0,H,ee),it=new mt(0,0,H,ee),pt=!1,Tt=new xs,xt=!1,Z=!1,se=new Ge,Re=new P,ke=new mt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Pt(){return R===null?X:1}let L=n;function ie(A,F){return t.getContext(A,F)}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ae,!1),L===null){let F="webgl2";if(L=ie(F,A),L===null)throw ie(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let j,$,J,de,re,pe,et,Ke,I,S,z,q,ne,Y,Be,ue,Ne,Fe,oe,be,Ye,ze,ye,rt;function U(){j=new AM(L),j.init(),ze=new Hg(L,j),$=new yM(L,j,e,ze),J=new nS(L,j),$.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),de=new PM(L),re=new Gb,pe=new iS(L,j,J,re,$,ze,de),et=new bM(y),Ke=new EM(y),I=new F2(L),ye=new _M(L,I),S=new CM(L,I,de,ye),z=new DM(L,S,I,de),oe=new IM(L,$,pe),ue=new MM(re),q=new Hb(y,et,Ke,j,$,ye,ue),ne=new aS(y,re),Y=new Xb,Be=new Kb(j),Fe=new xM(y,et,Ke,J,z,d,l),Ne=new eS(y,z,$),rt=new lS(L,de,$,J),be=new vM(L,j,de),Ye=new RM(L,j,de),de.programs=q.programs,y.capabilities=$,y.extensions=j,y.properties=re,y.renderLists=Y,y.shadowMap=Ne,y.state=J,y.info=de}U();let he=new bm(y,L);this.xr=he,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=j.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=j.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(A){A!==void 0&&(X=A,this.setSize(H,ee,!1))},this.getSize=function(A){return A.set(H,ee)},this.setSize=function(A,F,G=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,ee=F,t.width=Math.floor(A*X),t.height=Math.floor(F*X),G===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(H*X,ee*X).floor()},this.setDrawingBufferSize=function(A,F,G){H=A,ee=F,X=G,t.width=Math.floor(A*G),t.height=Math.floor(F*G),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,F,G,W){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,F,G,W),J.viewport(D.copy(Pe).multiplyScalar(X).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,F,G,W){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,F,G,W),J.scissor(N.copy(it).multiplyScalar(X).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(A){J.setScissorTest(pt=A)},this.setOpaqueSort=function(A){ce=A},this.setTransparentSort=function(A){_e=A},this.getClearColor=function(A){return A.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,G=!0){let W=0;if(A){let O=!1;if(R!==null){let le=R.texture.format;O=le===Ac||le===Ec||le===ua}if(O){let le=R.texture.type,Me=le===Zn||le===Mi||le===zr||le===kr||le===wc||le===Tc,De=Fe.getClearColor(),Ee=Fe.getClearAlpha(),We=De.r,Je=De.g,Ve=De.b;Me?(m[0]=We,m[1]=Je,m[2]=Ve,m[3]=Ee,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=We,x[1]=Je,x[2]=Ve,x[3]=Ee,L.clearBufferiv(L.COLOR,0,x))}else W|=L.COLOR_BUFFER_BIT}F&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Fe.dispose(),Y.dispose(),Be.dispose(),re.dispose(),et.dispose(),Ke.dispose(),z.dispose(),ye.dispose(),rt.dispose(),q.dispose(),he.dispose(),he.removeEventListener("sessionstart",Hi),he.removeEventListener("sessionend",s0),or.stop()};function me(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=de.autoReset,F=Ne.enabled,G=Ne.autoUpdate,W=Ne.needsUpdate,O=Ne.type;U(),de.autoReset=A,Ne.enabled=F,Ne.autoUpdate=G,Ne.needsUpdate=W,Ne.type=O}function ae(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Q(A){let F=A.target;F.removeEventListener("dispose",Q),Oe(F)}function Oe(A){tt(A),re.remove(A)}function tt(A){let F=re.get(A).programs;F!==void 0&&(F.forEach(function(G){q.releaseProgram(G)}),A.isShaderMaterial&&q.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,G,W,O,le){F===null&&(F=Ue);let Me=O.isMesh&&O.matrixWorld.determinant()<0,De=F_(A,F,G,W,O);J.setMaterial(W,Me);let Ee=G.index,We=1;if(W.wireframe===!0){if(Ee=S.getWireframeAttribute(G),Ee===void 0)return;We=2}let Je=G.drawRange,Ve=G.attributes.position,ht=Je.start*We,Et=(Je.start+Je.count)*We;le!==null&&(ht=Math.max(ht,le.start*We),Et=Math.min(Et,(le.start+le.count)*We)),Ee!==null?(ht=Math.max(ht,0),Et=Math.min(Et,Ee.count)):Ve!=null&&(ht=Math.max(ht,0),Et=Math.min(Et,Ve.count));let Gt=Et-ht;if(Gt<0||Gt===1/0)return;ye.setup(O,W,De,G,Ee);let Dt,At=be;if(Ee!==null&&(Dt=I.get(Ee),At=Ye,At.setIndex(Dt)),O.isMesh)W.wireframe===!0?(J.setLineWidth(W.wireframeLinewidth*Pt()),At.setMode(L.LINES)):At.setMode(L.TRIANGLES);else if(O.isLine){let He=W.linewidth;He===void 0&&(He=1),J.setLineWidth(He*Pt()),O.isLineSegments?At.setMode(L.LINES):O.isLineLoop?At.setMode(L.LINE_LOOP):At.setMode(L.LINE_STRIP)}else O.isPoints?At.setMode(L.POINTS):O.isSprite&&At.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Fo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))At.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let He=O._multiDrawStarts,Bt=O._multiDrawCounts,_t=O._multiDrawCount,ti=Ee?I.get(Ee).bytesPerElement:1,oo=re.get(W).currentProgram.getUniforms();for(let ni=0;ni<_t;ni++)oo.setValue(L,"_gl_DrawID",ni),At.render(He[ni]/ti,Bt[ni])}else if(O.isInstancedMesh)At.renderInstances(ht,Gt,O.count);else if(G.isInstancedBufferGeometry){let He=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Bt=Math.min(G.instanceCount,He);At.renderInstances(ht,Gt,Bt)}else At.render(ht,Gt)};function It(A,F,G){A.transparent===!0&&A.side===li&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,Th(A,F,G),A.side=qi,A.needsUpdate=!0,Th(A,F,G),A.side=li):Th(A,F,G)}this.compile=function(A,F,G=null){G===null&&(G=A),p=Be.get(G),p.init(F),_.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==G&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let W=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let le=O.material;if(le)if(Array.isArray(le))for(let Me=0;Me<le.length;Me++){let De=le[Me];It(De,G,O),W.add(De)}else It(le,G,O),W.add(le)}),p=_.pop(),W},this.compileAsync=function(A,F,G=null){let W=this.compile(A,F,G);return new Promise(O=>{function le(){if(W.forEach(function(Me){re.get(Me).currentProgram.isReady()&&W.delete(Me)}),W.size===0){O(A);return}setTimeout(le,10)}j.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Mt=null;function is(A){Mt&&Mt(A)}function Hi(){or.stop()}function s0(){or.start()}let or=new Og;or.setAnimationLoop(is),typeof self<"u"&&or.setContext(self),this.setAnimationLoop=function(A){Mt=A,he.setAnimationLoop(A),A===null?or.stop():or.start()},he.addEventListener("sessionstart",Hi),he.addEventListener("sessionend",s0),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,F,R),p=Be.get(A,_.length),p.init(F),_.push(p),se.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Tt.setFromProjectionMatrix(se,Xn,F.reversedDepth),Z=this.localClippingEnabled,xt=ue.init(this.clippingPlanes,Z),g=Y.get(A,v.length),g.init(),v.push(g),he.enabled===!0&&he.isPresenting===!0){let le=y.xr.getDepthSensingMesh();le!==null&&ld(le,F,-1/0,y.sortObjects)}ld(A,F,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ce,_e),ct=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ct&&Fe.addToRenderList(g,A),this.info.render.frame++,xt===!0&&ue.beginShadows();let G=p.state.shadowsArray;Ne.render(G,A,F),xt===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){let le=F.cameras;if(O.length>0)for(let Me=0,De=le.length;Me<De;Me++){let Ee=le[Me];o0(W,O,A,Ee)}ct&&Fe.render(A);for(let Me=0,De=le.length;Me<De;Me++){let Ee=le[Me];r0(g,A,Ee,Ee.viewport)}}else O.length>0&&o0(W,O,A,F),ct&&Fe.render(A),r0(g,A,F);R!==null&&C===0&&(pe.updateMultisampleRenderTarget(R),pe.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(y,A,F),ye.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],xt===!0&&ue.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function ld(A,F,G,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Tt.intersectsSprite(A)){W&&ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(se);let Me=z.update(A),De=A.material;De.visible&&g.push(A,Me,De,G,ke.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Tt.intersectsObject(A))){let Me=z.update(A),De=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ke.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ke.copy(Me.boundingSphere.center)),ke.applyMatrix4(A.matrixWorld).applyMatrix4(se)),Array.isArray(De)){let Ee=Me.groups;for(let We=0,Je=Ee.length;We<Je;We++){let Ve=Ee[We],ht=De[Ve.materialIndex];ht&&ht.visible&&g.push(A,Me,ht,G,ke.z,Ve)}}else De.visible&&g.push(A,Me,De,G,ke.z,null)}}let le=A.children;for(let Me=0,De=le.length;Me<De;Me++)ld(le[Me],F,G,W)}function r0(A,F,G,W){let O=A.opaque,le=A.transmissive,Me=A.transparent;p.setupLightsView(G),xt===!0&&ue.setGlobalState(y.clippingPlanes,G),W&&J.viewport(D.copy(W)),O.length>0&&wh(O,F,G),le.length>0&&wh(le,F,G),Me.length>0&&wh(Me,F,G),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function o0(A,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new xn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Ss:Zn,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let le=p.state.transmissionRenderTarget[W.id],Me=W.viewport||D;le.setSize(Me.z*y.transmissionResolutionScale,Me.w*y.transmissionResolutionScale);let De=y.getRenderTarget(),Ee=y.getActiveCubeFace(),We=y.getActiveMipmapLevel();y.setRenderTarget(le),y.getClearColor(B),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),ct&&Fe.render(G);let Je=y.toneMapping;y.toneMapping=Ki;let Ve=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),xt===!0&&ue.setGlobalState(y.clippingPlanes,W),wh(A,G,W),pe.updateMultisampleRenderTarget(le),pe.updateRenderTargetMipmap(le),j.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Et=0,Gt=F.length;Et<Gt;Et++){let Dt=F[Et],At=Dt.object,He=Dt.geometry,Bt=Dt.material,_t=Dt.group;if(Bt.side===li&&At.layers.test(W.layers)){let ti=Bt.side;Bt.side=fn,Bt.needsUpdate=!0,a0(At,G,W,He,Bt,_t),Bt.side=ti,Bt.needsUpdate=!0,ht=!0}}ht===!0&&(pe.updateMultisampleRenderTarget(le),pe.updateRenderTargetMipmap(le))}y.setRenderTarget(De,Ee,We),y.setClearColor(B,V),Ve!==void 0&&(W.viewport=Ve),y.toneMapping=Je}function wh(A,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,le=A.length;O<le;O++){let Me=A[O],De=Me.object,Ee=Me.geometry,We=Me.group,Je=Me.material;Je.allowOverride===!0&&W!==null&&(Je=W),De.layers.test(G.layers)&&a0(De,F,G,Ee,Je,We)}}function a0(A,F,G,W,O,le){A.onBeforeRender(y,F,G,W,O,le),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(y,F,G,W,A,le),O.transparent===!0&&O.side===li&&O.forceSinglePass===!1?(O.side=fn,O.needsUpdate=!0,y.renderBufferDirect(G,F,W,O,A,le),O.side=qi,O.needsUpdate=!0,y.renderBufferDirect(G,F,W,O,A,le),O.side=li):y.renderBufferDirect(G,F,W,O,A,le),A.onAfterRender(y,F,G,W,O,le)}function Th(A,F,G){F.isScene!==!0&&(F=Ue);let W=re.get(A),O=p.state.lights,le=p.state.shadowsArray,Me=O.state.version,De=q.getParameters(A,O.state,le,F,G),Ee=q.getProgramCacheKey(De),We=W.programs;W.environment=A.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(A.isMeshStandardMaterial?Ke:et).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",Q),We=new Map,W.programs=We);let Je=We.get(Ee);if(Je!==void 0){if(W.currentProgram===Je&&W.lightsStateVersion===Me)return c0(A,De),Je}else De.uniforms=q.getUniforms(A),A.onBeforeCompile(De,y),Je=q.acquireProgram(De,Ee),We.set(Ee,Je),W.uniforms=De.uniforms;let Ve=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=ue.uniform),c0(A,De),W.needsLights=B_(A),W.lightsStateVersion=Me,W.needsLights&&(Ve.ambientLightColor.value=O.state.ambient,Ve.lightProbe.value=O.state.probe,Ve.directionalLights.value=O.state.directional,Ve.directionalLightShadows.value=O.state.directionalShadow,Ve.spotLights.value=O.state.spot,Ve.spotLightShadows.value=O.state.spotShadow,Ve.rectAreaLights.value=O.state.rectArea,Ve.ltc_1.value=O.state.rectAreaLTC1,Ve.ltc_2.value=O.state.rectAreaLTC2,Ve.pointLights.value=O.state.point,Ve.pointLightShadows.value=O.state.pointShadow,Ve.hemisphereLights.value=O.state.hemi,Ve.directionalShadowMap.value=O.state.directionalShadowMap,Ve.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ve.spotShadowMap.value=O.state.spotShadowMap,Ve.spotLightMatrix.value=O.state.spotLightMatrix,Ve.spotLightMap.value=O.state.spotLightMap,Ve.pointShadowMap.value=O.state.pointShadowMap,Ve.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Je,W.uniformsList=null,Je}function l0(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=_a.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function c0(A,F){let G=re.get(A);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function F_(A,F,G,W,O){F.isScene!==!0&&(F=Ue),pe.resetTextureUnits();let le=F.fog,Me=W.isMeshStandardMaterial?F.environment:null,De=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gs,Ee=(W.isMeshStandardMaterial?Ke:et).get(W.envMap||Me),We=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Je=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ve=!!G.morphAttributes.position,ht=!!G.morphAttributes.normal,Et=!!G.morphAttributes.color,Gt=Ki;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Gt=y.toneMapping);let Dt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,At=Dt!==void 0?Dt.length:0,He=re.get(W),Bt=p.state.lights;if(xt===!0&&(Z===!0||A!==M)){let Pn=A===M&&W.id===b;ue.setState(W,A,Pn)}let _t=!1;W.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Bt.state.version||He.outputColorSpace!==De||O.isBatchedMesh&&He.batching===!1||!O.isBatchedMesh&&He.batching===!0||O.isBatchedMesh&&He.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&He.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&He.instancing===!1||!O.isInstancedMesh&&He.instancing===!0||O.isSkinnedMesh&&He.skinning===!1||!O.isSkinnedMesh&&He.skinning===!0||O.isInstancedMesh&&He.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&He.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&He.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&He.instancingMorph===!1&&O.morphTexture!==null||He.envMap!==Ee||W.fog===!0&&He.fog!==le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ue.numPlanes||He.numIntersection!==ue.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==Je||He.morphTargets!==Ve||He.morphNormals!==ht||He.morphColors!==Et||He.toneMapping!==Gt||He.morphTargetsCount!==At)&&(_t=!0):(_t=!0,He.__version=W.version);let ti=He.currentProgram;_t===!0&&(ti=Th(W,F,O));let oo=!1,ni=!1,Ba=!1,zt=ti.getUniforms(),pi=He.uniforms;if(J.useProgram(ti.program)&&(oo=!0,ni=!0,Ba=!0),W.id!==b&&(b=W.id,ni=!0),oo||M!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),zt.setValue(L,"projectionMatrix",A.projectionMatrix),zt.setValue(L,"viewMatrix",A.matrixWorldInverse);let Hn=zt.map.cameraPosition;Hn!==void 0&&Hn.setValue(L,Re.setFromMatrixPosition(A.matrixWorld)),$.logarithmicDepthBuffer&&zt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&zt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,ni=!0,Ba=!0)}if(O.isSkinnedMesh){zt.setOptional(L,O,"bindMatrix"),zt.setOptional(L,O,"bindMatrixInverse");let Pn=O.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),zt.setValue(L,"boneTexture",Pn.boneTexture,pe))}O.isBatchedMesh&&(zt.setOptional(L,O,"batchingTexture"),zt.setValue(L,"batchingTexture",O._matricesTexture,pe),zt.setOptional(L,O,"batchingIdTexture"),zt.setValue(L,"batchingIdTexture",O._indirectTexture,pe),zt.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&zt.setValue(L,"batchingColorTexture",O._colorsTexture,pe));let mi=G.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&oe.update(O,G,ti),(ni||He.receiveShadow!==O.receiveShadow)&&(He.receiveShadow=O.receiveShadow,zt.setValue(L,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(pi.envMap.value=Ee,pi.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(pi.envMapIntensity.value=F.environmentIntensity),ni&&(zt.setValue(L,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&O_(pi,Ba),le&&W.fog===!0&&ne.refreshFogUniforms(pi,le),ne.refreshMaterialUniforms(pi,W,X,ee,p.state.transmissionRenderTarget[A.id]),_a.upload(L,l0(He),pi,pe)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(_a.upload(L,l0(He),pi,pe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&zt.setValue(L,"center",O.center),zt.setValue(L,"modelViewMatrix",O.modelViewMatrix),zt.setValue(L,"normalMatrix",O.normalMatrix),zt.setValue(L,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Pn=W.uniformsGroups;for(let Hn=0,cd=Pn.length;Hn<cd;Hn++){let ar=Pn[Hn];rt.update(ar,ti),rt.bind(ar,ti)}}return ti}function O_(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function B_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,G){let W=re.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),re.get(A.texture).__webglTexture=F,re.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let G=re.get(A);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let z_=L.createFramebuffer();this.setRenderTarget=function(A,F=0,G=0){R=A,T=F,C=G;let W=!0,O=null,le=!1,Me=!1;if(A){let Ee=re.get(A);if(Ee.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Ee.__webglFramebuffer===void 0)pe.setupRenderTarget(A);else if(Ee.__hasExternalTextures)pe.rebindTextures(A,re.get(A.texture).__webglTexture,re.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ve=A.depthTexture;if(Ee.__boundDepthTexture!==Ve){if(Ve!==null&&re.has(Ve)&&(A.width!==Ve.image.width||A.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(A)}}let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Me=!0);let Je=re.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[F])?O=Je[F][G]:O=Je[F],le=!0):A.samples>0&&pe.useMultisampledRTT(A)===!1?O=re.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?O=Je[G]:O=Je,D.copy(A.viewport),N.copy(A.scissor),k=A.scissorTest}else D.copy(Pe).multiplyScalar(X).floor(),N.copy(it).multiplyScalar(X).floor(),k=pt;if(G!==0&&(O=z_),J.bindFramebuffer(L.FRAMEBUFFER,O)&&W&&J.drawBuffers(A,O),J.viewport(D),J.scissor(N),J.setScissorTest(k),le){let Ee=re.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ee.__webglTexture,G)}else if(Me){let Ee=F;for(let We=0;We<A.textures.length;We++){let Je=re.get(A.textures[We]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+We,Je.__webglTexture,G,Ee)}}else if(A!==null&&G!==0){let Ee=re.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(A,F,G,W,O,le,Me,De=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee){J.bindFramebuffer(L.FRAMEBUFFER,Ee);try{let We=A.textures[De],Je=We.format,Ve=We.type;if(!$.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&G>=0&&G<=A.height-O&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+De),L.readPixels(F,G,W,O,ze.convert(Je),ze.convert(Ve),le))}finally{let We=R!==null?re.get(R).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,F,G,W,O,le,Me,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee)if(F>=0&&F<=A.width-W&&G>=0&&G<=A.height-O){J.bindFramebuffer(L.FRAMEBUFFER,Ee);let We=A.textures[De],Je=We.format,Ve=We.type;if(!$.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ht),L.bufferData(L.PIXEL_PACK_BUFFER,le.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+De),L.readPixels(F,G,W,O,ze.convert(Je),ze.convert(Ve),0);let Et=R!==null?re.get(R).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,Et);let Gt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await sg(L,Gt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ht),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,le),L.deleteBuffer(ht),L.deleteSync(Gt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,G=0){let W=Math.pow(2,-G),O=Math.floor(A.image.width*W),le=Math.floor(A.image.height*W),Me=F!==null?F.x:0,De=F!==null?F.y:0;pe.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,Me,De,O,le),J.unbindTexture()};let k_=L.createFramebuffer(),V_=L.createFramebuffer();this.copyTextureToTexture=function(A,F,G=null,W=null,O=0,le=null){le===null&&(O!==0?(Fo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=O,O=0):le=0);let Me,De,Ee,We,Je,Ve,ht,Et,Gt,Dt=A.isCompressedTexture?A.mipmaps[le]:A.image;if(G!==null)Me=G.max.x-G.min.x,De=G.max.y-G.min.y,Ee=G.isBox3?G.max.z-G.min.z:1,We=G.min.x,Je=G.min.y,Ve=G.isBox3?G.min.z:0;else{let mi=Math.pow(2,-O);Me=Math.floor(Dt.width*mi),De=Math.floor(Dt.height*mi),A.isDataArrayTexture?Ee=Dt.depth:A.isData3DTexture?Ee=Math.floor(Dt.depth*mi):Ee=1,We=0,Je=0,Ve=0}W!==null?(ht=W.x,Et=W.y,Gt=W.z):(ht=0,Et=0,Gt=0);let At=ze.convert(F.format),He=ze.convert(F.type),Bt;F.isData3DTexture?(pe.setTexture3D(F,0),Bt=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(pe.setTexture2DArray(F,0),Bt=L.TEXTURE_2D_ARRAY):(pe.setTexture2D(F,0),Bt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let _t=L.getParameter(L.UNPACK_ROW_LENGTH),ti=L.getParameter(L.UNPACK_IMAGE_HEIGHT),oo=L.getParameter(L.UNPACK_SKIP_PIXELS),ni=L.getParameter(L.UNPACK_SKIP_ROWS),Ba=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Dt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Dt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,We),L.pixelStorei(L.UNPACK_SKIP_ROWS,Je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ve);let zt=A.isDataArrayTexture||A.isData3DTexture,pi=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let mi=re.get(A),Pn=re.get(F),Hn=re.get(mi.__renderTarget),cd=re.get(Pn.__renderTarget);J.bindFramebuffer(L.READ_FRAMEBUFFER,Hn.__webglFramebuffer),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,cd.__webglFramebuffer);for(let ar=0;ar<Ee;ar++)zt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,re.get(A).__webglTexture,O,Ve+ar),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,re.get(F).__webglTexture,le,Gt+ar)),L.blitFramebuffer(We,Je,Me,De,ht,Et,Me,De,L.DEPTH_BUFFER_BIT,L.NEAREST);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||re.has(A)){let mi=re.get(A),Pn=re.get(F);J.bindFramebuffer(L.READ_FRAMEBUFFER,k_),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,V_);for(let Hn=0;Hn<Ee;Hn++)zt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mi.__webglTexture,O,Ve+Hn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mi.__webglTexture,O),pi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pn.__webglTexture,le,Gt+Hn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pn.__webglTexture,le),O!==0?L.blitFramebuffer(We,Je,Me,De,ht,Et,Me,De,L.COLOR_BUFFER_BIT,L.NEAREST):pi?L.copyTexSubImage3D(Bt,le,ht,Et,Gt+Hn,We,Je,Me,De):L.copyTexSubImage2D(Bt,le,ht,Et,We,Je,Me,De);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else pi?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Bt,le,ht,Et,Gt,Me,De,Ee,At,He,Dt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Bt,le,ht,Et,Gt,Me,De,Ee,At,Dt.data):L.texSubImage3D(Bt,le,ht,Et,Gt,Me,De,Ee,At,He,Dt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,le,ht,Et,Me,De,At,He,Dt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,le,ht,Et,Dt.width,Dt.height,At,Dt.data):L.texSubImage2D(L.TEXTURE_2D,le,ht,Et,Me,De,At,He,Dt);L.pixelStorei(L.UNPACK_ROW_LENGTH,_t),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ti),L.pixelStorei(L.UNPACK_SKIP_PIXELS,oo),L.pixelStorei(L.UNPACK_SKIP_ROWS,ni),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ba),le===0&&F.generateMipmaps&&L.generateMipmap(Bt),J.unbindTexture()},this.initRenderTarget=function(A){re.get(A).__webglFramebuffer===void 0&&pe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pe.setTextureCube(A,0):A.isData3DTexture?pe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pe.setTexture2DArray(A,0):pe.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){T=0,C=0,R=null,J.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}});var Gg={};h0(Gg,{loadMaterials:()=>Em,media:()=>ya,refineMaps:()=>cS});async function cS(s){let e=new Fr;for(let[t,n]of s){let i=ya[Tm[t]];if(!i?.value)continue;let r=URL.createObjectURL(n);try{let o=await e.loadAsync(r),a=i.value;o.wrapS=a.wrapS,o.wrapT=a.wrapT,o.anisotropy=a.anisotropy,await new Promise(l=>requestAnimationFrame(l)),i.value=o,a.dispose()}finally{URL.revokeObjectURL(r)}}}async function Em(s){let e=new Fr;await Promise.all(Object.keys(localMedia).map(async t=>{let n=Tm[t];if(!n)return;let i;{let r=localMedia[t];try{i=await e.loadAsync(r)}finally{r.startsWith("blob:")&&URL.revokeObjectURL(r)}}i.wrapS=_i,i.wrapT=n==="duskMap"?Tn:_i,["branches","tendrils","twig"].includes(n)&&(i.wrapS=i.wrapT=Tn),i.anisotropy=Math.min(s.capabilities.getMaxAnisotropy(),n==="duskMap"?1:4),ya[n].value=i}))}var ya,Tm,Hf=bt(()=>{Le();Vf();ya={},Tm={belfast_sunset_puresky:"duskMap",snow_01_diff:"trampled",snow_01_disp:"trackDepth",snow_01_nor_gl:"trackNorm",snow_02_diff:"newSnow",snow_02_nor_gl:"fineNorm",snow_05_diff:"tyre",asphalt_snow_diff:"asphalt",brick_pavement_02_diff:"pathStone",granite_tile_diff:"slate",granite_tile_03_diff:"granite",concrete_tile_facade_diff:"facade",wood_planks_grey_diff:"timber",red_brick_03_diff:"brick",bark_willow_diff:"bark",fir_tree_01_twig_alpha:"firMask",fir_tree_01_twig_diff:"firLeaf",terrazzo_tiles_diff:"chips",wood_table_001_diff:"oak",marble_01_diff:"sandstone",shelves:"shelves",rooms:"rooms",branches:"branches",tendrils:"tendrils",twig:"twig"};for(let s of Object.values(Tm))ya[s]={value:null}});function vn(s=2476){return()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296}function Ae(s,e,t,n,i=!1){Am.push([s-t/2-.34,s+t/2+.34,e-n/2-.34,e+n/2+.34]),i&&Zr.push([s,e,t,n])}function Oi(s,e){if(s>=327&&s<=373&&Math.abs(e-653)<2.55)return es(s);for(let[t,n,i,r,o,a]of Cm)if(Math.abs(s-t)<=i/2&&e>n&&e<n+r)return o*at((n+r-e)/a);return 0}function Rm(s,e){let t=!1;for(let n=0,i=Ma.length-1;n<Ma.length;i=n++){let[r,o]=Ma[n],[a,l]=Ma[i];o>e!=l>e&&s<(a-r)*(e-o)/(l-o)+r&&(t=!t)}return t}function Bi(s,e){if(!Rm(s,e)||s>328.7&&s<371.3&&e>588.8&&e<796.2&&Math.abs(e-653)>1.91||s>327&&s<373&&Math.abs(e-653)>1.91&&Math.abs(e-653)<2.58)return!1;for(let t=0;t<Am.length;t++){let n=Am[t];if(s>n[0]&&s<n[1]&&e>n[2]&&e<n[3])return!1}return!0}function Wg(){qe(15,[350,967],[350,901]);for(let s of[-1,1])qe(12,[350+s*6.8,932],[350+s*6.8,901],[350+s*31,884],[350+s*35,848],[350+s*35,570]),qe(4,[350+s*25,801],[350+s*25,580]);qe(6,[214,653],[487,653]),qe(11,[106,524],[193,524],[245,524],[285,524],[296,564],[408,564],[440,562],[454,550]),qe(9,[103,566],[287,566]),qe(13,[451,565],[451,507],[433,479],[461,482],[643,482],[658,474],[659,337],[641,337],[204,337],[198,350]),qe(14,[657,525],[756,525]),qe(9,[451,566],[656,566],[656,459]),qe(8,[315,811],[274,801],[224,782],[181,750],[146,707],[119,655],[106,604],[102,547],[103,508],[115,450],[144,397],[189,347],[205,316],[205,150],[205,51]),qe(12,[285,805],[314,810],[350,810],[389,810],[440,803],[505,781],[552,749],[595,709],[631,658],[650,612],[657,565]),qe(8,[205,151],[598,151]),qe(9,[350,151],[350,444],[315,444],[262,475],[243,524]),qe(7,[443,151],[443,338]),qe(8,[522,151],[522,337]),qe(6,[204,203],[523,203]),qe(5,[349,247],[523,247]),qe(5,[349,291],[520,291]),qe(6,[196,247],[205,247],[350,247]),qe(6,[289,338],[289,318]),qe(7,[659,624],[730,624]),qe(8,[504,782],[504,891],[386,891]),qe(6,[500,816],[715,816]),qe(6,[503,867],[718,867]),qe(6,[314,842],[237,842],[208,778]),qe(7,[288,574],[288,790]),qe(5,[287,697],[155,697]),qe(6,[446,480],[439,443],[439,337]),qe(6,[489,407],[646,407]),qe(5,[261,433],[350,433]),qe(5,[378,402],[438,402]),qe(5,[387,708],[483,708],[502,700]),qe(5,[386,635],[481,635]),qe(5,[445,586],[445,768],[438,803]),qe(5,[180,525],[185,470],[235,423],[235,399]),qe(5,[138,235],[204,235]),qe(5,[212,335],[112,335]),qe(4,[179,334],[179,249],[102,249]),qe(4,[161,704],[161,581],[290,581]),qe(5,[389,584],[620,584]),qe(6,[352,573],[352,588]),qe(6,[350,883],[350,796]),qe(5,[656,747],[563,747]),qe(6,[659,624],[659,785]),qe(4,[605,632],[605,773]),qe(6,[385,848],[501,848]),qe(5,[238,552],[239,521]),qe(6,[192,395],[285,395],[312,430]),qe(6,[189,246],[186,130])}var Lt,at,Ut,Ma,Jn,Am,Cm,qt,Fi,Zr,Rt,qe,es,on=bt(()=>{Le();Lt=Math.PI*2,at=(s,e=0,t=1)=>Math.max(e,Math.min(s,t)),Ut=(s,e,t)=>s+(e-s)*t;Ma=[[35,42],[447,42],[504,105],[624,174],[718,245],[759,391],[747,628],[718,930],[389,931],[385,965],[311,965],[308,931],[123,931],[85,525]],Jn=[["\u5357\u95E8",351.92,950.6,351.58,905,7.7,350,903,"\u4ECE\u5B66\u9662\u8DEF\u8FDB\u6821\uFF0C\u7A7F\u8FC7\u6821\u95E8\uFF0C\u6CBF\u4E3B\u8DEF\u5411\u5317\u8D70\u5230\u5927\u660E\u6E56\u3002"],["\u5415\u5B50\u6865",317.42,653,361,653,1.55,350,653,"\u8D70\u4E0A\u5927\u660E\u6E56\u7684\u6865\uFF0C\u5728\u6865\u4E2D\u592E\u5411\u5DE6\u770B\u56FE\u4E66\u9986\u3002"],["\u82F1\u96C4\u5E7F\u573A",329,576,352,495,7,350,555,"\u7AD9\u5728\u65D7\u53F0\u65C1\uFF0C\u56DE\u5934\u80FD\u671B\u89C1\u6C34\u666F\u4E0E\u5357\u95E8\u3002"],["\u9038\u592B\u56FE\u4E66\u9986",294.7,550.2,335,495,8.3,350,477,"\u8D70\u4E0A\u6B63\u4E2D\u7684\u53F0\u9636\uFF0C\u9760\u8FD1\u73BB\u7483\u95E8\u5C31\u80FD\u8FDB\u5165\u4E8C\u697C\u3002"],["\u5F18\u793C\u697C",649,531,702,600,13.35,702,597,"\u4E1C\u4FA7\u6559\u5B66\u533A\uFF0C\u5411\u5357\u53EF\u4EE5\u8D70\u5230\u7BEE\u7403\u573A\u3002"],["\u5F18\u667A\u697C",692,517,702,438,13.1,702,431,"\u539F\u5DE5\u79D1\u697C\uFF0C\u5411\u897F\u53EF\u8D70\u5230\u7EFC\u5408\u6559\u5B66\u697C\u3002"],["\u827A\u672F\u697C",235.8,427.35,244,390,11.3,253,376,"\u5706\u5F27\u5F62\u7684\u5916\u5ECA\u671D\u5411\u5C0F\u5E7F\u573A\u3002"],["\u5851\u80F6\u7530\u5F84\u573A",169,208,75,156,3,138,154,"\u6CBF\u7EA2\u8272\u8DD1\u9053\u7ED5\u573A\u4E00\u5708\uFF0C\u4E5F\u53EF\u4EE5\u8D70\u4E0A\u8DB3\u7403\u573A\u3002"],["\u6021\u4E01\u8F69\u9910\u5385",295,366.4,275,293,9.8,275,281,"\u4ECE\u9910\u5385\u65C1\u5411\u897F\u8D70\u5C31\u80FD\u5230\u8FD0\u52A8\u533A\u3002"],["\u6587\u534E\u82D1",386,289,446,260,5,443,246,"\u5728\u5BBF\u820D\u95F4\u7684\u5C0F\u8DEF\u7A7F\u884C\uFF0C\u770B\u770B\u96EA\u4E2D\u7684\u751F\u6D3B\u533A\u3002"],["\u51E4\u51F0\u9910\u5385",586.7,324.96,590,300,5.7,596,276,"\u95E8\u5934\u4E24\u4FA7\u662F\u4E34\u8857\u5C0F\u5E97\uFF0C\u5411\u897F\u53EF\u56DE\u5230\u6021\u4E01\u8F69\u3002"],["\u5357\u7BEE\u7403\u573A",602,740,661,684,3,657,701,"\u5357\u533A\u7684 11 \u7247\u5851\u80F6\u7BEE\u7403\u573A\uFF0C\u897F\u5317\u65B9\u5411\u662F\u5927\u660E\u6E56\u3002"],["\u6587\u8FBE\u82D1",527,867,561,839,10,606,844,"\u4ECE\u516C\u5BD3\u5357\u4FA7\u7684\u5C0F\u8DEF\u5F80\u897F\u8D70\uFF0C\u5C31\u80FD\u56DE\u5230\u5357\u95E8\u3002"],["\u5F18\u535A\u697C",566.2,476.3,564,435,12.36,550,429,"\u7EFC\u5408\u6559\u5B66\u697C\uFF0C\u6CBF\u5357\u4FA7\u9053\u8DEF\u5411\u4E1C\u901A\u5F80\u5F18\u667A\u697C\u3002"],["\u5F18\u6BC5\u697C",451,711,506,667,9.1,511,657,"\u5927\u660E\u6E56\u4E1C\u4FA7\u7684\u6559\u5B66\u697C\u7FA4\uFF0C\u5F80\u897F\u8D70\u80FD\u56DE\u5230\u6E56\u8FB9\u3002"],["\u5F18\u8FDC\u697C",247,710,192,663,9.1,192,659,"\u5927\u660E\u6E56\u897F\u4FA7\u7684\u5B9E\u9A8C\u697C\u7FA4\u3002"],["\u6587\u4F53\u9986",236.1,165.2,265,97,8.6,265,95,"\u4ECE\u4F53\u80B2\u573A\u4E1C\u5317\u4FA7\u6CBF\u8DEF\u8D70\u5411\u6587\u4F53\u9986\u3002"],["\u56FE\u4E66\u9986\u95E8\u5385",350,497.6,350,484,0,350,483,"\u4E8C\u5C42\u95E8\u5385\u4E3A\u63A8\u6D4B\u590D\u539F\uFF0C\u4E2D\u592E\u73BB\u7483\u95E8\u901A\u5411\u5E7F\u573A\u3002"],["\u5317\u7BEE\u7403\u573A",161.3,314.3,119,288,-.3,126,279,"\u5317\u533A\u7684 9 \u7247\u6CA5\u9752\u7403\u573A\uFF0C\u5F80\u5317\u8D70\u5230\u7530\u5F84\u573A\u3002"]],Am=[],Cm=[],qt=[],Fi=[],Zr=[],Rt=[],qe=(s,...e)=>Fi.push([s,e]);es=s=>.12+1.24*Math.max(0,1-((s-350)/23)**2)});var Xg,qg,Yg=bt(()=>{Le();Xg=`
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
  if(abs(world.x-350.)<23.&&abs(world.z-653.)<2.5){
    float k=(world.x-350.)/23.; ground=.12+1.24*(1.-k*k);
  }
  if(abs(world.x-350.)<14.8&&world.z>499.5&&world.z<515.05)ground=clamp((515.05-world.z)/9.46,0.,1.)*4.1;
  if(abs(world.x-350.)<13.4&&world.z<500.26&&world.z>482.7&&world.y<8.62)ground=8.6;
  if(abs(world.x-350.)<7.06&&world.z<504.605&&world.z>500.14&&world.y<8.172)ground=8.3;
  vec4 source=textureLod(streetlight,(world.xz+vec2(128.,32.))/1024.,0.);
  float pool=max(.0,1.-length(world-source.xyz)/max(source.w*1.39,.01))*smoothstep(.19,.67,night);
  tint=mix(vec3(.864,.91,1.037),vec3(1.012,1.024,1.03),seed)+pool*vec3(.511,.191,.03);
  float vis=1.-smoothstep(area*.36,area*.50,range);
  vis*=mix(1.,smoothstep(6.,13.,d),farLayer)*smoothstep(.24,1.28,d);
  opacity=(.49+.594*shape)*vis*(.925-.326*soft)*smoothstep(.01,.18,world.y-ground);
  opacity*=clamp(pixels*.862,.25,1.)*(1.-.187*night)+pool*.43;
}`,qg=`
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
}`});var Zg,Jg,$g,Kg=bt(()=>{Le();Zg=`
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
`,Jg=`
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
}`,$g=`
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
}`});var jg,Qg=bt(()=>{Le();jg=`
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
    glass=mix(glass,vec3(.317,.353,.342)*light,step(f.y,.157)*.71);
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
  glass=mix(glass,metal,clamp(frame*.948,0.,1.));
  return glass;
}
`});var ex,tx,nx=bt(()=>{Le();Qg();ex=`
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
}`,tx=`
varying vec3 P,C,nrm;
varying float kind,unitID;
varying vec2 UV,extent;
uniform sampler2D granite,slate,facade,timber,brick,oak,sandstone,shelves;
`+jg+`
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
  if(kind>17.5){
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
      vec2 board=vec2((P.x-327.)/1.84,(P.z-653.)/2.7);
      vec3 wood=texture2D(timber,board).rgb;
      float scuff=N(vec2(P.x*4.7,P.z*4.3))*.18+grain*.16;
      float cover=smoothstep(.23,.809,.57+wet*.431+scuff+.244*smoothstep(1.,2.,abs(P.z-653.)));
      base=mix(wood*vec3(1.22,1.16,1.09),vec3(.954,.98,1.),cover*max(0.,n.y));
    }
    if(abs(kind-11.)<.5)irradiation+=vec3(.325,.16,.147);
    base*=irradiation*ao;
    base+=vec3(.021,.025,.026)*fresnel;
    base+=lamp*vec3(.958,.494,.164)*(.334+.834*C);
  }
  gl_FragColor=vec4(air(max(vec3(.008),base),P),1.);
}
`});function Dm(s){Nn.night.value=s,Nn.horizon.value.copy(ba(16772061)).lerp(ba(5465481),s),Nn.zenith.value.copy(ba(6787257)).lerp(ba(464434),s),Nn.light.value.copy(ba(16579839)).lerp(ba(3559296),s)}function hi(s,e=s){let t=document.createElement("canvas");return t.width=s,t.height=e,t.getContext("2d",{willReadFrequently:!1})}function ui(s,e=!1){let t=new Go(s.canvas);return e&&(t.wrapS=t.wrapT=_i),t.anisotropy=4,t}function ix(s){let t=new Float32Array(4194304),n=new Float32Array(1024*1024).fill(25);for(let[r,o,a,l]of s){let c=r+128,h=a+32,u=l*1.65;for(let f=Math.max(0,Math.floor(h-u));f<=Math.min(1023,h+u);f++)for(let d=Math.max(0,Math.floor(c-u));d<=Math.min(1023,c+u);d++){let m=d+1024*f,x=((c-d-.5)**2+(h-f-.5)**2)/(l*l);x>2.69||n[m]<x||(n[m]=x,t.set([r,o,a,l],m*4))}}let i=new mn(t,1024,1024,tn,gn);i.needsUpdate=!0,Nn.streetlight.value=i}function Ft(s,e,t={},n={}){let i={...Nn};return Object.keys(t).forEach(r=>i[r]={value:t[r]}),new hn({uniforms:i,vertexShader:s,fragmentShader:hS+e,...n})}function An(s,e,t=an){let n=new Ct(s,e);return t.add(n),n}function rx(){sx.position.copy(lt.position)}function wa(s,e,t,n,i,r,o,a,l,c=0,h=null){let u=s+"-"+Math.floor(e/150)+"-"+Math.floor(n/150),f=Gf.get(u);f||(f={geo:uS[s],items:[]},Gf.set(u,f)),Sa.position.set(e,t,n),h?Sa.quaternion.setFromUnitVectors(fS,h):Sa.rotation.set(0,c,0),Sa.scale.set(i,r,o),Sa.updateMatrix(),f.items.push([Sa.matrix.clone(),a,l===0&&a===we?6:l])}function E(s,e,t,n,i,r,o,a=0,l=0){wa("box",s,e,t,n,i,r,o,a,l)}function Ce(s,e,t,n,i,r,o=0){wa(n>1?"round":"rod",s,e,t,n,i,n,r,o)}function Cn(s,e,t,n,i,r,o,a=0){wa("crown",s,e,t,n,i,r,o,a)}function rh(s,e,t,n,i,r,o=0){wa("bud",s,e,t,n,i,n,r,o)}function Wf(s,e,t,n,i,r=0){wa("ring",s,e,t,n,n,n,i,0,r)}function nt(s,e,t,n,i,r,o,a,l=0,c=!1,h=o){Pm.set(n-s,i-e,r-t);let u=Pm.length();u>.001&&wa(c?"box":"rod",(s+n)/2,(e+i)/2,(t+r)/2,o,u,h,a,l,0,Pm.normalize())}function Xf(s,e,t,n,i,r=0,o=0){let a=new qs(s,ox,1),l=new Ge().makeRotationY(o).setPosition(e,t,n);a.setMatrixAt(0,l);let c=new ge(i).convertLinearToSRGB();return c.r+=r*2,a.setColorAt(0,c),a.computeBoundingSphere(),an.add(a),a}function qf(){let s=[],e=new ge;return Gf.forEach(({geo:t,items:n})=>{let i=new qs(t,ox,n.length);n.forEach(([r,o,a],l)=>{i.setMatrixAt(l,r),e.setHex(o).convertLinearToSRGB(),e.r+=2*a,i.setColorAt(l,e)}),i.computeBoundingSphere(),an.add(i),s.push(i)}),Gf.clear(),s}function Nt(s,e,t,n,i,r,o,a={}){let{vert:l=!1,yaw:c=0,font:h="STKaiti, KaiTi, serif",bg:u="",shadow:f=!0}=a,d=Math.round(l?192:192*s.length),m=Math.round(l?192*s.length:192),x=hi(d,m);u&&(x.fillStyle=u,x.fillRect(0,0,d,m)),x.textAlign="center",x.textBaseline="middle",x.font="bold 159px "+h,f&&(x.shadowColor="#150e0f99",x.shadowBlur=5,x.shadowOffsetY=5,x.shadowOffsetX=3),x.fillStyle=o;for(let v=0;v<s.length;v++)x.fillText(s[v],l?96:192*v+96,l?192*v+100:100);let g=Ft($n,`
    uniform sampler2D art;
    varying vec2 UV;
    varying vec3 P;
    void main(){
      vec4 a=texture2D(art,UV);
      if(a.a<.17)discard;
      gl_FragColor=vec4(air(a.rgb*(1.-.14*night),P),a.a);
    }`,{art:ui(x)},{transparent:!0}),p=An(new vi(i,r),g);return p.position.set(e,t,n),p.rotation.y=c,p}function ax(s){let e=new $e;e.setAttribute("position",new Se(s.flatMap(i=>i.slice(0,3)),3)),e.setAttribute("power",new Se(s.map(i=>i[3]),1));let t=Ft(`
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
    }`,{size:innerHeight},{transparent:!0,blending:oa,depthWrite:!1}),n=new Ys(e,t);return n.renderOrder=6,an.add(n),t}function lx(){let e=new $e,t=[];for(let r=0;r<162e3;r++)t.push(Fn(),Fn(),Fn());e.setAttribute("position",new Se(t,3));let n=Ft(Xg,qg,{size:innerHeight},{transparent:!0,depthWrite:!1}),i=new Ys(e,n);return i.frustumCulled=!1,i.renderOrder=8,an.add(i),{m:n,set(r){e.setDrawRange(0,r)}}}function cx(){let s=vn(9373);for(let e=0;e<3;e++){let i=new vi(1,1,704,18),r=i.attributes.position;for(let a=0;a<=18;a++)for(let l=0;l<=704;l++){let c=l/704*Lt,h=820+192*e+56*Math.cos(7*c)-13*a+s()*8,u=.59+.44*Math.abs(Math.sin(c)),d=(78+39*e+Math.sin(c*6+2*e)*21+Math.cos(c*14+3*e)*14+Math.sin(c*36+e)*5+Math.sin(c*88)*3+Math.cos(c*146)*2+s()*3)*u*(1-a/18)-a*1.8+Math.sin(c*58+a*.138)*2.5+s()*3;r.setXYZ(a*705+l,350+Math.sin(c)*h,d,470+Math.cos(c)*h)}i.computeVertexNormals();let o=An(i,Ft($n,$g,{},{side:li}));o.frustumCulled=!1}}var an,lt,Fn,Nn,ba,Im,Jr,hS,$n,sx,ox,uS,Gf,Sa,fS,Pm,te,we,Rn,Ot,On=bt(()=>{Le();Vf();on();Yg();Kg();nx();Hf();an=new ms,lt=new Xt(58,1,.085,2300),Fn=vn(831),Nn={clock:{value:0},night:{value:0},flake:{value:1},horizon:{value:new ge},zenith:{value:new ge},light:{value:new ge}},ba=s=>new ge(s).convertLinearToSRGB();Dm(.22);Im=new Uint8Array(256*256);for(let s=0;s<Im.length;s++)Im[s]=256*Fn();Jr=new mn(Im,256,256,Hr);Jr.magFilter=Vt;Jr.minFilter=ci;Jr.generateMipmaps=!0;Jr.wrapS=Jr.wrapT=_i;Jr.needsUpdate=!0;Nn.field={value:Jr};Object.assign(Nn,ya);Nn.streetlight={value:null};hS=Zg;$n=`
varying vec3 P,nrm;
varying vec2 UV;
void main(){
  P=(modelMatrix*vec4(position,1.)).xyz;
  nrm=mat3(modelMatrix)*normal;
  UV=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
}`,sx=An(new ys(1850,50,28),Ft($n,Jg,{},{side:fn,depthWrite:!1}));sx.renderOrder=2;ox=Ft(ex,tx),uS={box:new Yi,rod:new _s(.5,.5,1,10,1),round:new _s(.5,.5,1,32),crown:new ys(.5,10,7),bud:new Js(.5,1,12),ring:new Nr(.5,.042,6,24)},Gf=new Map,Sa=new gt,fS=new P(0,1,0),Pm=new P;te=15923455,we=11845576,Rn=3422532,Ot=16768155});function $r(s,e=16,t=!1){let n=[],i=[],r=[];s.forEach(([a,l,c=l,h=0],u)=>{for(let f=0;f<=e;f++){let d=f/e,m=d*Lt,x=t?Math.sin(m*4)**2:0,g=1-.026*x;n.push(Math.sin(m)*l*g,a+.067*x*l**3,Math.cos(m)*c*g+h),i.push(d,u/(s.length-1));let p=u*(e+1)+f;f<e&&u+1<s.length&&r.push(p,p+1,p+e+1,p+1,p+e+2,p+e+1)}});let o=new fe.BufferGeometry;return o.setAttribute("position",new fe.Float32BufferAttribute(n,3)),o.setAttribute("uv",new fe.Float32BufferAttribute(i,2)),o.setIndex(r),o.computeVertexNormals(),o}function hx(s){let e=[[-s,.042,.024]];for(let t=0;t<=7;t++){let n=t/7,i=-s+n*(s+.471),r=.208+.023*(1-n)+.021*Math.pow(n,5);e.push([i,r,.153+n*.01]),t!==7&&e.push([i+.036,r+.011,.166+n*.01],[i+.076,r+.009,.164+n*.009])}return $r([...e,[.513,.198,.158],[.539,.124,.121],[.55,.09,.071]])}function nr(s,e=0,t=0,n=0){let i=new fe.Object3D;return s&&s.add(i),i.position.set(e,t,n),i}function dt(s,e,t,n,i,r,o=1,a=1,l=1,c=0){let h=nr(s,t,n,i);return h.scale.set(o,a,l),h.tint=new fe.Color(r).convertLinearToSRGB(),h.tint.r+=c*2,h.geom=e,h}function Kr(s,e,t,n,i=n){let r=t.clone().sub(e);return s.position.copy(e).lerp(t,.5),s.scale.set(n,r.length()+.007,i),s.quaternion.setFromUnitVectors(dS,r.normalize()),s}function xS(s,e=!1){let t=nr(),n=nr(t),i=nr(n,0,.494,-.019),r=ux[s%ux.length],o=fx[s%fx.length],a=s%2!==0,l=s%3===0?3553604:2697522,c=(1.665+.128*(s*71%15/15))/1.749;t.scale.setScalar(c),dt(n,a?"anorak":"jacket",0,0,0,r,1,1,1,1),dt(n,"collar",0,.525,-.033,o,1,1,1,1),dt(n,"tab",-.013,.148,-.167,2894384,.018,.583,.013),dt(n,"dot",0,.527,.082,r,.417,.188,.304,1);let h=nr(i,0,.147,-.035);dt(h,"dot",0,0,0,12288865,.204,.236,.202),dt(h,"dot",0,.047,.051,Yf,.233,.251,.227),dt(h,"dot",0,-.042,-.081,8883093,.181,.091,.067);for(let d of[-1,1])dt(h,"dot",d*.039,.005,-.097,Yf,.019,.009,.011),dt(h,"dot",d*.041,.025,-.093,Yf,.039,.009,.009),dt(h,"dot",d*.102,-.027,.027,Yf,.046,a?.268:.098,.104);if(s%3!==2?(dt(h,"dot",0,.1,.009,o,.259,.172,.258,1),dt(h,"pipe",0,.061,.001,o,.252,.042,.246,1),a&&dt(h,"dot",0,.192,.038,o,.082,.073,.078,1)):(dt(i,"hood",0,-1.372,.057,r,1,1,1,1),dt(h,"dot",0,0,-.067,11699817,.193,.211,.092),dt(h,"dot",0,-.05,-.098,6579817,.177,.082,.048)),s%4!==1){let d=a?5850432:2106931;dt(n,"backpack",0,.004,.198,d,.954,1,1,1),dt(n,"dot",0,.135,.269,d,.281,.197,.128,1),dt(n,"tab",0,.293,.282,9076587,.063,.038,.007);for(let m of[-1,1]){let x=Kn(.139*m,.53,.096);Kr(dt(n,"pipe",0,0,0,d),x,Kn(.144*m,.143,-.161),.059,.044),Kr(dt(n,"pipe",0,0,0,d),x,Kn(.125*m,.235,.198),.059,.054)}}let u=[];for(let d of[-1,1]){let m=nr(t,.097*d,0,0),x=dt(m,"pipe",0,0,0,l),g=dt(m,"pipe",0,0,0,l),p=dt(m,"dot",0,0,0,l,.14,.172,.159),v=nr(m);dt(v,"boot",0,0,0,3617589),dt(v,"sole",0,0,0,s%2===0?9796712:1973280);let _=Kn(.214*d,.451,-.007);dt(n,"dot",_.x,.451,-.007,r,.166,.158,.18,1);let y=dt(n,"pipe",0,0,0,r,1,1,1,1),w=dt(n,"dot",0,0,0,r,.159,.16,.156,1),T=dt(n,"pipe",0,0,0,r,1,1,1,1),C=dt(n,"dot",0,0,0,gS,.092,.149,.116);u.push({s:d,thigh:x,calf:g,knee:p,foot:v,shoulder:_,sleeve:y,elbow:w,cuff:T,palm:C})}let f;if(e){f=nr(n,.156,.917,-.138);let d=s%3===0?11216956:7614532;dt(f,"canopy",0,0,0,d,1,1,1,2),dt(f,"pipe",0,-.283,0,3158072,.016,1.319,.016),dt(f,"pipe",0,.345,0,3355968,.033,.084,.033);for(let m=0;m<8;m++){let x=m*Lt/8,g=Kn(Math.sin(x)*.839,.012,Math.cos(x)*.839);Kr(dt(f,"pipe",0,0,0,4998466),Kn(0,.238,0),g,.011)}}return{root:t,body:n,head:i,limbs:u,umbrella:f,id:s,scale:c}}function _S(s,e,t,n){let{id:i,body:r,head:o,limbs:a,umbrella:l}=s,c=(e*(.859+i%5*.018)+i*.676)%1,h=Math.sin(c*Lt),u=.869*h,f=.904-.027*Math.cos(c*2*Lt-.649)*t;r.position.set(.014*h,f,.009*h),r.rotation.set(-.036-.053*t,.081*u,.019*h),o.rotation.y=.211*Math.sin(e*.94+i)+n*.186,o.rotation.x=-.067+.046*Math.sin(c*4*Math.PI+.127),l&&l.rotation.set(.109+.036*Math.sin(e*.583+i),0,-.111);for(let{s:d,thigh:m,calf:x,knee:g,foot:p,shoulder:v,sleeve:_,elbow:y,cuff:w,palm:T}of a){let C=(c+(d===1?.5:0))%1,R=at((C-.571)/.429),b=C<.571?-.313+C/.571*.626:.313-.626*(.5-.5*Math.cos(Math.PI*R)),M=Math.sin(R*Math.PI),D=.114*M,N=Kn(0,.104+D*t,b*t),k=Kn(0,f,0),B=N.clone().sub(k),V=B.length(),H=Math.sqrt(Math.max(4e-4,.441**2-.25*V*V)),ee=k.clone().lerp(N,.51).addScaledVector(Kn(0,-B.z,B.y),H/V);Kr(m,k,ee,.171,.173),Kr(x,ee,N,.132,.149),g.position.copy(ee),p.position.set(0,D*t+.004,N.z),p.rotation.x=-M*.316*t;let X=l&&d===1,ce=Kn(.253*d,.175,.02-b*.392*t),_e=Kn(.257*d,-.051,-.089-b*.655*t);X&&(ce=Kn(.273,.181,-.061),_e=Kn(.151,.386,-.195)),y.position.copy(ce),T.position.copy(_e),Kr(_,v,ce,.163,.177),Kr(w,ce,_e,.146,.149)}}function vS(){let s=hi(128),e=s.createRadialGradient(64,64,3,64,64,64);e.addColorStop(0,"rgba(26,27,42,.66)"),e.addColorStop(.5,"rgba(53,59,77,.25)"),e.addColorStop(1,"rgba(56,77,98,0)"),s.fillStyle=e,s.fillRect(0,0,128,128);let t=ui(s),n=new fe.InstancedMesh(new fe.PlaneGeometry(1.026,1.754),new fe.MeshBasicMaterial({map:t,transparent:!0,depthWrite:!1}),64);return n.frustumCulled=!1,n.renderOrder=2,an.add(n),n}function dx(){let s=[],e=[],t=vS(),n=new fe.Object3D;for(let[r,o,a,l,c,h,u,f]of yS){let d=Math.hypot(r-a,o-l),m=(a-r)/d,x=(l-o)/d;u.forEach((g,p)=>{let v=xS(g,f&&p===0);v.root.traverse(_=>{if(!_.geom)return;let y=e.find(w=>w.kind===_.geom);y||(y={kind:_.geom,count:0},e.push(y)),y.count++,_.batch=y}),s.push({actor:v,x:r,z:o,dx:m,dz:x,length:d,speed:c,initial:h,side:(p-(u.length-1)/2)*.694,k:p,shy:0})})}for(let r of e){let o=new fe.InstancedMesh(mS[r.kind],pS,r.count);o.setColorAt(0,new fe.Color),o.instanceMatrix.setUsage(fe.DynamicDrawUsage),o.instanceColor.setUsage(fe.DynamicDrawUsage),o.frustumCulled=!1,an.add(o),r.obj=o}let i=0;return r=>{let o=at(r-i,0,.08);i=r;for(let a of e)a.obj.count=0;t.count=0;for(let a of s){let{actor:l,x:c,z:h,dx:u,dz:f,length:d,speed:m,initial:x,side:g,k:p}=a,v=(r*m+x)%(2*d),_=v<d?v:2*d-v,y=at(Math.min(_,d-_)/1.25),w=at((v-d+.876)/1.752)-at((v-2*d+.876)/1.752)+.5*at(1-v/.876),T=Math.atan2(-u,-f)+Math.PI*w,C=c+u*_-f*g,R=h+f*_+u*g,b=Math.hypot(lt.position.x-C,lt.position.z-R);if(b>183)continue;let M=(lt.position.x-C)*-f+(lt.position.z-R)*u,D=at((3.6-b)*.59)*Math.max(0,.792-Math.abs(M));a.shy+=(D*(M>.03?-1:1)-a.shy)*(1-Math.exp(-o*4.8));let N=at(a.shy,-1.68-g,1.68-g);Bi(C-f*N,R+u*N)&&(C-=f*N,R+=u*N);let k=Oi(C,R);if(l.root.position.set(C,k+.014,R),l.root.rotation.y=T,_S(l,r+.268*p,y,Math.sin(w*Math.PI)),l.root.updateMatrixWorld(),l.root.traverse(B=>{if(!B.geom)return;let V=B.batch.obj,H=V.count++;V.setMatrixAt(H,B.matrixWorld),V.setColorAt(H,B.tint)}),n.position.set(C,k+.027,R),n.rotation.set(-Math.PI*.5,0,T,"YXZ"),k>0&&R>650&&R<656){let B=(Oi(C+.09,R)-Oi(C-.09,R))/.18;n.position.y+=.018,n.rotation.order="ZXY",n.rotation.set(-Math.PI*.5,T,Math.atan(B),"ZXY")}n.updateMatrix(),t.setMatrixAt(t.count++,n.matrix)}for(let a of e){let l=a.obj;l.visible=l.count>0,l.visible&&(l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=!0)}t.instanceMatrix.needsUpdate=!0}}var Kn,dS,pS,mS,ux,fx,gS,Yf,yS,Lm=bt(()=>{Le();On();on();Kn=(s=0,e=0,t=0)=>new fe.Vector3(s,e,t),dS=Kn(0,1,0),pS=Ft(`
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
  }`,{},{side:fe.DoubleSide});mS={dot:new fe.SphereGeometry(.5,12,9),pipe:new fe.CylinderGeometry(.5,.5,1,9),tab:new fe.BoxGeometry,anorak:hx(.246),jacket:hx(.107),boot:$r([[.028,.045,.112,-.046],[.045,.055,.146,-.046],[.073,.056,.145,-.047],[.094,.053,.132,-.042],[.138,.051,.078,.008],[.2,.055,.067,.009]]),sole:$r([[.004,.05,.143,-.05],[.018,.057,.148,-.05],[.045,.056,.148,-.05],[.048,.05,.14,-.05]]),hood:$r([[1.396,.093,.071],[1.44,.164,.18,.044],[1.5,.17,.19,.036],[1.654,.151,.173,.031],[1.733,.103,.129,.034],[1.772,.046,.048,.025],[1.776,.012,.02]]),collar:$r([[-.095,.118,.114],[-.084,.166,.157],[.001,.162,.145],[.041,.169,.143],[.089,.14,.103],[.104,.104,.067]]),backpack:$r([[0,.131,.054],[.027,.156,.086],[.246,.153,.086],[.356,.149,.081],[.426,.098,.068],[.455,.04,.048]]),canopy:$r([[0,.847],[.084,.764],[.201,.53],[.276,.247],[.303,.076],[.311,.002]],64,!0)};ux=[3226182,7754832,3160126,12236715,4339524,6120279,3419958,2700361],fx=[8660266,15720391,9598036,6898759,12827565,3814192,7356989,10191217],gS=2630698,Yf=2432539;yS=[[323.3,653.884,376.6,653.884,1.027,13.7,[0,1],!0],[311.96,778,311.96,603,1.18,24,[3,5],!0],[381.38,620,381.38,771,1.13,20,[2],!1],[316.58,631,316.58,842,1.25,25,[7],!1],[398.4,522,297.4,522,1.038,76,[6,3],!0],[345,560,379,560,.934,6,[1],!1],[361.2,516.68,395.4,516.68,1.31,6,[0,4],!1],[345.846,935,345.846,885,1.158,24,[4],!1],[381.54,870,381.54,812,1.09,7.3,[2,5],!1],[456,481,638,481,1.18,55,[7,6],!1],[558,335,278,335,1.16,133,[1,0],!1],[445.24,598,445.24,768,1.08,31,[4],!1],[600,737,600,636,1.117,18,[2,6],!1],[262.62,322,331.56,322,1.24,4,[3],!1],[235,412,272,412,1.28,16,[7,4],!1],[96,221,144,220,1.217,24,[2],!1],[556.61,866,719,866,1.061,37,[5,3],!1],[658.21,432,658.21,605,1.099,32,[7,2],!1],[395.24,243.03,495.41,243.03,1.11,29,[6],!1],[150.18,576,289.32,576,1.16,48,[2],!1]]});function SS(s,e,t){let n=new Zf(s),i=vn(e),r=t?96:142,o=t?7.96:10,a=t?1.27:1.91,l=[Ts(0,-.13,0)];for(let c=1;c<=9;c++){let h=l[c-1],u=yn(h,c*1.864,.027+i()*.038,o/9);n.branch(h,u,.199*(1-(c-1)/9)+.008,.196*(1-c/9)+.012,.96),l.push(u)}for(let c=0;c<r;c++){let h=c/r,u=a+h*(o-a)-.18+i()*.314,f=l[Math.floor(u/o*8.73)].clone();f.y=u;let m=(t?4.66*Math.pow(Math.max(0,1-(h-.416)**2*2.666),.58):.198+2.472*(1-h)**.73)*(.829+i()*.327),x=c*2.4+.57*i(),g=t?1.03+.45*i():.39-m*(.17+.281*i()),p=yn(f,x,m*.59,g*.7-.065*m),v=yn(f,x,m,g),_=.814+i()*.192+h*.12,y=(.378+m*.338)*(t?1.34:1.01)*(.835+i()*.314),w=i()>.49?1:i()>.38?2:i()>.53?3:0,T=(i()-.5)*1.067;if(!(s>1&&c%3===1)){if(s===0&&!t&&(n.branch(f,p,.039,.017,.94,4),n.branch(p,v,.018,.008,.93,3)),n.spray(f,v,y,T,w,_),s<2){let C=yn(f,x-.28,m*.969,g+.061);n.spray(f,C,y,1.04+T*.54,(w+2)%4,_*.812)}if(s===0){let C=yn(f,x+.4,m*.885,g-.104);n.spray(f,C,y*.834,-.54-T*.36,(w+1)%4,_*.91),!t&&c%2===0&&n.spray(p,yn(f,x+.167,m*1.095,g+.13),.58,-.42,w,_,3)}}}return n.geometry()}function wS(s,e,t){let n=new Zf(s),i=vn(e),r=i()*Lt,o=u=>yn(Ts(0,0,0),r,.03*u+.022*Math.sin(u*2.67),u),a=t?.263:.192,l=u=>a*(1-.095*u)+.082*Math.exp(-u*3),c=o(-.09);for(let u=0;u<10;u++){let f=u*.895+.44,d=o(f);n.branch(c,d,l(c.y),l(f),1),c=d}let h=t?16:19;for(let u=0;u<h;u++){let f=u/h,d=u*2.399+i()*.78,m=(.78+.31*i())*(t?4.25:3.01)*(.803+.23*Math.sin(f*4.1))*(1-.466*f*f),x=o(1.7+(t?4.14:5.13)*f+.12*i()),g=t?2.73+i()*1.16:1.66+.68*i()+.56*f,p=yn(x,d,.36*m,g*.43),v=yn(p,d-.312+i()*.624,m*.32,g*.47),_=yn(v,d+.42*i(),m*.32,g*(t?-.016:.16)),y=(1-.61*f)*(t?.146:.097);n.branch(x,p,y,y*.72),n.branch(p,v,y*.75,y*.45),n.branch(v,_,y*.46,y*.115);let w=vn(e*197+u*187);for(let T=0;T<5;T++){let C=d+(T%2*2-1)*(.24+w()*1.09),R=T<2?p.clone().lerp(v,.46*w()+.25):v.clone().lerp(_,(T-2)/2),b=.624+w()*.85,M=yn(R,C,b*.716,b*(t?.718:.945)),D=yn(M,C+.768*w()-.384,.34*b,b*(t?-.146:.476)),N=.889+.197*w();if(s===2&&T%2===1)continue;if(s<2&&n.branch(R,M,y*.354,.014,1),s===0&&n.branch(M,D,.015,.004,1),t){let V=yn(R,C+.31,1.32,.68*b),H=s===2?V:D;if(n.weep(R,H,Math.min(R.y-1.28,1.68+w()*2.89),N,T%2),s===0){let ee=yn(M,C-.92,1.26,.21);n.weep(M,ee,Math.min(M.y-1.31,2.68+w()*1.61),N,!1)}}let k=w()*Lt,B=s===2?R:M;if(n.fork(B,yn(D,C,.29+w()*.73,.427+w()*.869),1.23+w()*.58,k,N),s===0&&!t){let V=yn(R,C+.902,.87,.912);n.branch(R,V,.022,.011),n.fork(V,yn(V,C,.746,1.15),1.62,k+1.24,N*.93)}}}return n.geometry()}function Es(s,e,t,n,i){px.push([s,t,n,i,Math.abs(Math.sin(s*7.41+t*.131)),e])}function mx(s,e,t,n){n=n.concat(px);let i=Ft(MS,bS,{},{side:fe.DoubleSide,alphaToCoverage:!0}),r=[],o=[];for(let[u,f]of[s,e,t,n].entries()){let d=u===3?2:3;for(let m=0;m<d;m++){let x=12577+m*2139+u*97,g=[];for(let p=0;p<3;p++){let v=u===1||u===2?wS(p,x,u===2):SS(p,x,u===3),_=new fe.InstancedMesh(v,i,Math.ceil(f.length/d));_.frustumCulled=!1,_.renderOrder=1,_.instanceMatrix.setUsage(fe.DynamicDrawUsage),g.push(_),o.push(_),an.add(_)}for(let p=m;p<f.length;p+=d){let[v,_,y,w,T,C=0]=f[p],R=new fe.Matrix4().makeRotationY(T*Lt),b=y/(u===0?5.92:u===2?9.68:u===3?10.84:8.42);R.scale(Ts(b,w/(u===3?9.1:10.34),b*(.91+T*.182))),R.setPosition(v,C,_),r.push({x:v,z:_,h:w,y:C,m:R,layers:g})}}}let a=new fe.Vector3,l=new fe.Vector3(0,0,-1e3),c=new fe.Vector3;function h(){let u=lt.position;if(lt.getWorldDirection(a),u.distanceToSquared(l)<1.96&&a.dot(c)>.9962)return;c.copy(a),l.copy(u);let f=Ts(0,0,0);for(let x of o)x.count=0;let d=Math.atan(Math.tan(lt.fov*Math.PI/360)*Math.hypot(1,lt.aspect))+.17,m=Math.cos(Math.min(d,1.78));for(let x of r){let{x:g,z:p,h:v,y:_,m:y,layers:w}=x;f.set(g-u.x,v*.5+_-u.y,p-u.z);let T=f.length();if(T>545+Math.min(320,u.y*2.4)||f.dot(a)<T*m-v-5)continue;let C=23+2.55*v,R=w[T<C?0:T<C*3.28?1:2];R.setMatrixAt(R.count++,y)}for(let x of o)x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}return h}var MS,bS,Ts,Um,yn,Zf,px,oh=bt(()=>{Le();On();on();MS=`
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
}`,bS=`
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
    float lime=1.-smoothstep(.962,1.05,P.y+.043*N(P.xz*16.));
    c=mix(wood*vec3(.916,.926,.913),wood*.38+vec3(.59,.586,.532),lime);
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
}`,Ts=(s,e,t)=>new fe.Vector3(s,e,t),Um=Ts(0,1,0),yn=(s,e,t,n)=>s.clone().add(Ts(Math.cos(e)*t,n,Math.sin(e)*t)),Zf=class{constructor(e){this.level=e,this.v=[],this.n=[],this.uv=[],this.effect=[],this.idx=[]}add(e,t,n,i,r,o,a){this.v.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.uv.push(n,i),this.effect.push(r,o,a)}branch(e,t,n,i,r=1,o=0){let a=t.clone().sub(e),l=a.length();a.normalize();let c=Ts(0,0,0).crossVectors(a,Math.abs(a.y)>.895?Ts(0,0,1):Um).normalize(),h=c.clone().cross(a).normalize(),u=o||(n>.087?10:n>.034?6:4)-this.level*2,f=Math.max(u,3),d=this.v.length/3,m=Math.max(.137,n*Lt)*1.32;for(let x=0;x<=f;x++){let g=x/f,p=g*Lt,v=c.clone().multiplyScalar(Math.cos(p)).addScaledVector(h,Math.sin(p));this.add(e.clone().addScaledVector(v,n),v,g*m,e.y,0,r,0),this.add(t.clone().addScaledVector(v,i),v,g*m,e.y+l,0,r,0);let _=d+x*2;x<f&&this.idx.push(_,_+1,_+2,_+2,_+1,_+3)}}spray(e,t,n,i,r,o=1,a=1){let l=t.clone().sub(e),c=l.clone().cross(Um).normalize(),h=c.clone().cross(l).normalize().multiplyScalar(Math.cos(i)).addScaledVector(c,Math.sin(i)),u=h.clone().cross(l).normalize(),f=this.v.length/3,d=this.level>0?1:2;for(let m=0;m<=d;m++){let x=m/d,g=e.clone().lerp(t,x);g.y-=Math.sin(x*Math.PI)*n*.139;for(let p=0;p<2;p++){let v=g.clone().addScaledVector(h,(p-.5)*n),_=a===3?.148+x*.286:r%2*.5+.009+.482*x,y=a===3?.789+(p-.5)*.227:(r>1?0:.5)+.012+.477*p;this.add(v,u,_,y,a,o,.027*x)}m<d&&this.idx.push(f,f+2,f+1,f+1,f+2,f+3),f+=2}}weep(e,t,n,i,r){let o=this.v.length/3,a=t.clone().sub(e).cross(Um).normalize(),l=this.level===0?4:2;for(let c=0;c<=l;c++){let h=c/l;for(let u=0;u<2;u++){let f=(u?t:e).clone().addScaledVector(a,.219*Math.sin(h*2.65));f.y+=n*(.084-h),this.add(f,a,r?1-u:u,1-h,2,i,.151*h*h)}c<l&&this.idx.push(o,o+1,o+2,o+2,o+1,o+3),o+=2}}fork(e,t,n,i,r){let o=t.clone().sub(e).normalize(),l=Ts(Math.cos(i),0,Math.sin(i)).clone().cross(o).normalize(),c=o.clone().cross(l).normalize(),h=this.v.length/3;this.add(e.clone().addScaledVector(c,-.5*n),l,0,0,4,r,0),this.add(e.clone().addScaledVector(c,.5*n),l,1,0,4,r,0),this.add(t.clone().addScaledVector(c,.5*n),l,1,1,4,r,.046),this.add(t.clone().addScaledVector(c,-.5*n),l,0,1,4,r,.046),this.idx.push(h,h+1,h+2,h,h+2,h+3)}geometry(){let e=new fe.BufferGeometry;for(let[t,n,i]of[["position",this.v,3],["normal",this.n,3],["uv",this.uv,2],["detail",this.effect,3]])e.setAttribute(t,new fe.Float32BufferAttribute(n,i));return e.setIndex(this.idx),e}};px=[]});function gx(){let s=[],e=[40,56,47,57],t=[.0257,.0252,.0257,.0249];for(let i=0;i<4;i++){let r=a=>(a-e[i])*t[i]+(i-1.5)*5.02,o=a=>15.488-a*.0256;for(let a of TS[i]){let l=new fe.Shape;l.moveTo(r(a[0][0]),o(a[0][1]));for(let u of a.slice(1))u.length===2?l.lineTo(r(u[0]),o(u[1])):l.quadraticCurveTo(r(u[0]),o(u[1]),r(u[2]),o(u[3]));if(l.closePath(),i===1&&a[0][0]===3){let u=new fe.Path;u.moveTo(r(49),o(81)),u.lineTo(r(63),o(78)),u.lineTo(r(62),o(90)),u.lineTo(r(46),o(95)),u.closePath(),l.holes.push(u)}let c=l.getPoints(7),h=fe.ShapeUtils.isClockWise(c)?1:-1;for(let u=1;u<c.length;u++){let f=c[u-1],d=c[u],m=f.distanceTo(d),x=h*(d.x-f.x)/Math.max(m,1e-5);if(x<.42||m<.007)continue;let g=(.049+.029*Math.sin(8*f.x+3*d.y)**2)*x;for(let p of[905.054,905.118,905.19])nt(350+f.x,f.y+.017,p,350+d.x,d.y+.017,p,g,te,4)}s.push(l)}}let n=new fe.ExtrudeGeometry(s,{curveSegments:6,depth:.146,bevelThickness:.016,bevelSize:.012,bevelSegments:2});Xf(n,350,0,905.054,11997208,11)}var TS,xx=bt(()=>{Le();On();TS=[[[[10,22],[20,23,26,46],[42,39,54,24],[49,22,44,26],[30,37,22,22],[31,11,49,11],[73,11,74,32],[65,34,46,48],[49,58,45,62],[26,69,19,61],[11,48,10,22]],[[2,72],[10,77,12,82],[31,73,45,71],[77,73,80,90],[61,95,57,105],[61,113,54,117],[44,125,34,112],[31,107,34,97],[48,91,58,86],[50,79,34,83],[16,94,12,90],[21,112,16,115],[10,116,8,109],[2,92,2,72]]],[[[44,0],[58,5,56,11],[45,17,48,26],[49,33,41,34],[37,32,36,26],[33,57,33,74],[27,72,30,34],[31,19,41,17],[48,7,44,0]],[[47,17],[66,16,74,9],[94,-2,99,21],[101,30,104,38],[97,44,93,43],[75,58,70,48],[65,38],[44,60,38,56],[53,45,64,33],[63,23,67,20],[71,27],[81,22],[76,31,71,35],[83,48,89,28],[92,20,86,12],[76,17,66,18]],[[3,85],[21,75,57,68],[64,65,66,55],[70,58,72,63],[91,61,105,62],[113,71,103,74],[91,73,72,75],[71,88],[92,82,102,86],[114,96,100,103],[93,106,84,95],[72,95],[71,117,69,121],[59,118,63,99],[37,107,33,102],[36,93,38,84],[13,93,8,93],[3,85]]],[[[28,19],[30,13,34,10],[32,20,36,25],[47,18],[40,32,34,33],[28,28,28,19]],[[45,8],[54,10,57,16],[50,23,44,17]],[[53,15],[63,2,76,5],[87,11,68,26],[59,36],[89,36,94,46],[94,59,75,55],[82,43,61,42],[31,45,14,59],[9,66,9,81],[2,90,0,81],[6,67,14,51],[15,41,20,47],[20,50],[43,43,57,30],[74,14,70,9],[61,10,57,17]],[[24,61],[40,48,59,48],[72,50,56,68],[76,66,82,70],[90,80,81,82],[68,78,62,80],[62,110,55,121],[36,122,33,104],[45,111,49,107],[55,92,54,83],[36,90,27,88],[23,81,27,77],[39,81,51,69],[60,59,57,56],[42,58,29,69],[24,61]]],[[[0,35],[17,20,29,16],[41,15,45,20],[26,39,25,48],[40,60,37,74],[31,78,22,59],[19,57],[12,104,13,107],[4,111,3,103],[9,75,12,50],[16,47,19,52],[22,34,29,24],[17,32,0,35]],[[55,2],[70,0,74,18],[92,24,95,32],[93,37,73,38],[76,31,82,31],[68,22,54,29],[44,35,37,46],[31,48,33,40],[48,20,67,19],[61,10,55,2]],[[51,39],[69,37,73,47],[63,54,51,39]],[[38,66],[54,69,71,55],[82,53,82,63],[70,66,69,69],[67,84,69,94],[80,102,96,82],[101,78,99,73],[108,75,113,86],[94,115,67,104],[58,98,61,77],[45,95,37,105],[31,103,34,94],[48,85,57,73],[44,79,38,73]]]]});function AS(){let s="\u56FD\u5BCC\u8BBA|\u793E\u4F1A\u5951\u7EA6\u8BBA|\u53F2\u8BB0|\u8BBA\u8BED\u8BD1\u6CE8|\u8D44\u672C\u8BBA|\u5415\u6881\u82F1\u96C4\u4F20|\u4E2D\u56FD\u7ECF\u6D4E\u53F2|\u7ECF\u6D4E\u5B66\u539F\u7406|\u4E16\u754C\u5730\u7406|\u664B\u5546\u7B80\u53F2|\u5C71\u897F\u901A\u53F2|\u7EDF\u8BA1\u5B66|\u7ECF\u6D4E\u601D\u60F3\u53F2|\u793E\u4F1A\u79D1\u5B66\u5BFC\u8BBA|\u5386\u53F2\u7814\u7A76|\u53E4\u4EE3\u6C49\u8BED|\u65B0\u7F16\u7ECF\u6D4E\u5730\u7406|\u73B0\u4EE3\u7BA1\u7406\u5B66|\u533A\u57DF\u7ECF\u6D4E\u5B66|\u8D22\u653F\u5B66|\u5415\u6881\u6587\u53F2|\u5927\u5B66\u8BED\u6587|\u5FAE\u89C2\u7ECF\u6D4E\u5B66|\u9AD8\u7B49\u6570\u5B66".split("|"),e=["#923c2e","#443325","#29505e","#a3875c","#293d4b","#66594a","#b79e6b","#404438","#853a27","#334557","#8c6f50","#682d29","#30534b","#1d3446","#7d492e"],t=hi(2304,640);s.forEach((n,i)=>{t.save(),t.translate(i*96,0),t.fillStyle=e[i%e.length],t.fillRect(0,0,96,640);let r=t.createLinearGradient(0,0,96,0);for(let[o,a]of[[0,"#0c0c0c88"],[.14,"#1a0e0a17"],[.41,"#ffe3ad1e"],[.86,"#ffe4aa09"],[1,"#11111866"]])r.addColorStop(o,a);t.fillStyle=r,t.fillRect(0,0,96,640),t.textAlign="center",t.fillStyle=i%3?"#ffebc6":"#f5f1dc",t.font="bold 46px SimSun,serif";for(let o=0;o<n.length;o++)t.fillText(n[o],48,98+53*o);t.fillStyle="#cfb48b",t.fillRect(0,24,96,5),t.fillRect(0,35,96,1),t.fillRect(0,599,96,3),t.fillRect(0,608,96,5),t.fillStyle="#f3ede1",t.fillRect(0,451,96,104),t.fillStyle="#22242b",t.font="bold 25px monospace",t.fillText("F"+(i*26+107),48,484),t.fillText("B"+(i*12+29),48,514),t.fillStyle=i%3?"#3c6676":"#9c372c",t.fillRect(0,527,96,12),t.restore()}),Nn.shelves.value=ui(t)}function Nm(s,e,t=3.7){Mn(s,1.131,e,t,2.251,.379,Fm),Ze(s,1.174,e+.205,t-.103,1.99,.064,3417373),Mn(s,2.252,e,t+.075,.098,.778),Mn(s,.087,e,t,.174,.73);for(let n=-2;n<=2;n++)Mn(s+n*(t-.045)/4,1.17,e+.182,.046,2.091,.402);for(let n=0;n<6;n++){let i=.186+n*.337;Mn(s,i,e+.169,t,.033,.448);for(let r=-2;r<2;r++){let o=s+r*(t-.048)/4+.029,a=o+t/4-.082-.135*Ta();for(;o+.061<a;){let l=.032+Ta()*.033,c=.205+.089*Ta(),h=.145+.065*Ta();Ze(o+l/2,i+.017+c/2,e+.217+Ta()*.066,l,c,h,7556920,17),o+=l+.0026}}}Ae(350+s,e+.128,t,.647)}function Jf(s,e,t,n,i,r,o="#704533",a="Microsoft YaHei",l=""){let c=hi(120*s.length,146);l&&(c.fillStyle=l,c.fillRect(0,0,c.canvas.width,146)),c.fillStyle=o,c.textAlign="center",c.textBaseline="middle",c.font="bold 102px "+a,c.fillText(s,c.canvas.width/2,74);let h=Ft($n,`
    varying vec2 UV;varying vec3 P;
    uniform sampler2D ink;
    void main(){vec4 t=texture2D(ink,UV);if(t.a<.3)discard;gl_FragColor=vec4(air(t.rgb*vec3(.939,.869,.812),P),t.a);}
  `,{ink:ui(c)},{transparent:!0}),u=An(new fe.PlaneGeometry(i,r),h);return u.position.set(350+e,4.1+t,n),u}function CS(s,e,t=!1){Mn(s,.792,e,3.96,.079,1.176,14730907);for(let n of[-1,1]){Mn(s+1.835*n,.377,e,.076,.754,1.027),Mn(s+1.835*n,.087,e,.117,.122,1.11,Fm);for(let i of[-1,1]){let r=s+i*.916,o=e+n*.898;Mn(r,.431,o,.462,.047,.41),Mn(r,.752,o+n*.223,.465,.237,.054);for(let a of[-1,1])Ze(r+.182*a,.414,o+n*.18,.039,.824,.036,Bn),Ze(r+.182*a,.213,o-n*.15,.039,.426,.036,Bn);t?(Ze(r,.845,e+n*.291,.309,.027,.191,Bn),Ze(r,.972,e+n*.287,.056,.303,.059,Bn),Ze(r,1.178,e+n*.28,.596,.357,.054,Bn),Ze(r,1.182,e+n*.312,.561,.313,.018,4412775),Ze(r,.841,e+n*.472,.412,.028,.147,5592665)):Ta()>.41&&(Ze(r,.846,e+n*.347,.267,.035,.192,10314578),Ze(r,.869,e+n*.361,.214,.021,.161,15000026))}}if(Mn(s,.531,e,3.7,.416,.066),!t)for(let n=-1;n<=1;n++)Ze(s+n*1.275,1.04,e,.031,.476,.031,Bn),Ze(s+n*1.275,1.29,e,.916,.052,.097,4081983),Ze(s+n*1.275,1.264,e,.883,.019,.088,Ot,16);Ae(350+s,e,3.993,2.224)}function RS(){let s=new fe.WebGLRenderTarget(680,387),e=new fe.PerspectiveCamera,t=new fe.Vector2,n=Ft($n,`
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
    }`,{reflection:s.texture,viewport:t,activeMirror:0}),i=An(new fe.PlaneGeometry(26.11,17.39),n);return i.rotation.x=-Math.PI/2,i.position.set(350,4.111,491.585),r=>{let{x:o,y:a,z:l}=lt.position,c=at(Math.min(507-l,l-479,16-Math.abs(o-350),9-a,(a-4.19)*3)*.42);n.uniforms.activeMirror.value=c,!(c<.001)&&(r.getDrawingBufferSize(t),e.copy(lt),e.position.y=8.222-a,e.rotation.set(-lt.rotation.x,lt.rotation.y,0,"YXZ"),i.visible=!1,r.setRenderTarget(s),r.render(an,e),r.setRenderTarget(null),i.visible=!0)}}function PS(){let s=Ft($n,`
    varying vec3 P;varying vec2 UV;
    void main(){
      vec3 ray=normalize(P-cameraPosition);
      float stripe=1.-smoothstep(.035,.039,abs(P.y-5.12));
      float line=1.-smoothstep(.003,.018,min(UV.y,1.-UV.y));
      vec3 c=environment(reflect(ray,vec3(0.,0.,1.)),3.)*.856+vec3(.04,.097,.092);
      c=mix(c,vec3(.805,.787,.731),stripe*.66);
      gl_FragColor=vec4(c,.162+.536*stripe+.127*line+.31*pow(1.-abs(ray.z),3.));
    }`,{},{side:fe.DoubleSide,transparent:!0,depthWrite:!1});function e(o,a,l,c){let h=An(new fe.PlaneGeometry(l,c),s);return h.position.set(350+o,a+4.1,500.201),h}for(let o of[-1,1]){Ae(350+o*7.171,500.07,11.6,.527);for(let a=0;a<=6;a++){let l=o*(1.581+a*1.289);Ze(l,1.947,500.142,.099,3.89,.144,Bn),a<6&&e(l+o*.648,1.957,1.284,3.882)}for(let a of[496.21,488.13]){let l=4.419*o;Ze(l,2.239,a,.593,4.467,.593,15919059,15),Ze(l,.126,a,.668,.26,.668,5589316,15),Ze(l,4.18,a,.794,.212,.793,11112560,14),Ae(350+l,a,.666,.666)}for(let a=0;a<2;a++){let l=o*(2.19+1.294*a);Ze(l,1.437,500.276,.975,.046,.039,12763842);for(let c of[-1,1])Ze(l+.434*c,1.371,500.26,.043,.196,.069,12499118)}Ze(o*2.143,1.637,499.881,.236,3.314,.792,10590601,15),Ze(o*1.693,3.482,500.084,3.276,.531,.284,Bn),Ze(o*5.402,1.159,500.193,7.44,.071,.165,Bn),Ze(o*5.402,.069,500.193,7.44,.095,.165,Bn)}Ze(0,3.965,499.882,19.267,.286,.757,Bn),Ze(0,3.283,500.206,18.566,.108,.124,Bn),Ze(0,3.787,500.572,4.77,.081,.116,Ot,16),e(0,3.696,3.178,.501);let t=[],n=new fe.MeshBasicMaterial({color:4604738});for(let o of[-1,1]){let l=function(h,u,f,d){let m=new fe.Mesh(new fe.BoxGeometry(f,d,.057),n);m.position.set(h,u,0),a.add(m)},a=new fe.Group,c=new fe.Mesh(new fe.PlaneGeometry(1.577,3.11),s);a.add(c);for(let h of[-1,1])l(.758*h,0,.071,3.153),l(0,1.54*h,1.556,.061);l(0,-.401,1.517,.068),a.position.set(350+o*.79,5.712,500.43),an.add(a),t.push([a,o])}let i=0,r=-1;return o=>{let a=Math.hypot(lt.position.x-350,lt.position.z-500.43),l=at((4.97-a)*.78),c=Math.min(.16,Math.max(0,o-r));r=o,a<1.47?i=1:i+=(l-i)*(1-Math.exp(-c*6.13));for(let[h,u]of t)h.position.x=350+u*(.789+i*1.591)}}function yx(){AS();let s=RS(),e=PS();Ze(0,2.21,483.07,26.31,4.42,.151,16380124,15),Ze(0,4.42,491.45,26.209,.267,17.469,15197403,13);for(let t=-3;t<=3;t++)for(let n=-2;n<=2;n++){let i=t*3.9,r=491.5+n*3.61;Ze(i,4.215,r,1.35,.103,.364,6775133),Ze(i,4.128,r,1.278,.084,.326,Ot,16),Ze(i,4.237,r+1.656,3.89,.208,.127,13223353,15)}for(let t=-10;t<=10;t++)Ze(t*1.194,4.261,491.49,.044,.086,17.2,ES);for(let t of[-1,1]){Ze(12.927*t,2.154,491.381,.134,4.447,16.776,vx,15),Mn(12.836*t,.121,491.391,.066,.242,16.714,Fm);for(let n=0;n<7;n++)Mn(t*12.762,2.072,484.231+n*2.411,.142,4.203,.105);for(let n of[5.326,9.986])Nm(t*n,483.469);for(let n of[7.85,11.784])Nm(n*t,490.25,3.418);for(let n of[487.041,494.071])CS(8.68*t,n,t>0);Ze(t*7.33,1.744,490.107,10.735,3.31,.143,14998470),Ze(t*7.33,.146,490.118,10.735,.297,.273,_x,14),Ae(350+t*7.33,490.107,10.735,.275),Jf(t>0?"\u7535\u5B50\u9605\u89C8\u533A":"\u7ECF\u6D4E\u56FE\u4E66\u9605\u89C8\u533A",t*7.33,2.932,490.212,t>0?2.61:3.51,.527),Ze(t*7.353,3.371,490.116,10.798,.077,.24,7560775),Ze(t*2.618,1.404,490.552,.811,2.731,.385,5523778,14),Jf("\u9605\u89C8",t*2.618,1.856,490.77,.68,.315,"#f4e2bd"),Nm(t*7.312,490.334,3.132),Ze(t*11.91,1.093,497.05,1.112,2.206,.574,14869214,15),Ze(t*11.91,1.501,497.363,.804,.682,.061,4215903),Ae(350+t*11.91,497.05,1.154,.611)}Mn(0,2.085,483.205,6.741,4.091,.192,10582357);for(let t=-15;t<=15;t++)Mn(t*.211,2.09,483.335,.027,4.083,.073,6704440);Jf("\u5415\u6881\u5B66\u9662\u56FE\u4E66\u9986",0,2.697,483.421,5.026,.842,"#faebc9","KaiTi"),Jf("\u8BFB\u8005\u670D\u52A1",0,1.916,483.423,1.447,.428,"#fbf2e0"),Mn(0,.531,485.79,5.975,1.043,.981),Ze(0,1.088,485.79,6.212,.118,1.045,16313565,15),Ze(0,.136,486.292,5.919,.162,.052,5061934,14);for(let t=-21;t<=21;t++)Mn(.138*t,.591,486.293,.043,.811,.036,7821374);Ae(350,485.79,6.21,1.057);for(let t of[-1,1]){let n=t*1.637;Ze(n,1.208,485.974,.285,.047,.186,Bn),Ze(n,1.308,485.957,.104,.183,.143,Bn),Ze(n,1.535,485.962,.667,.419,.069,Bn),Ze(n,1.571,486.009,.183,.079,.012,5002577)}return Ze(0,.026,498.649,4.326,.034,2.003,9582375),(t,n)=>{e(n),s(t)}}var _x,Fm,vx,Bn,ES,Ze,Mn,Ta,Mx=bt(()=>{Le();On();on();_x=11698778,Fm=9327668,vx=15921389,Bn=3422524,ES=13881799,Ze=(s,e,t,n,i,r,o=vx,a=13,l=0)=>E(350+s,4.1+e,t,n,i,r,o,a,l),Mn=(s,e,t,n,i,r,o=_x)=>Ze(s,e,t,n,i,r,o,14),Ta=vn(4288)});function IS(){ts(350,10.88,469.5,108,21.76,27,Ea,9),Ae(350,469.5,108,27,!0);for(let s of[-1,1]){let e=350+s*33.5;ts(e,10.88,489.5,41,21.76,13,Ea,9),Ae(e,489.5,41,13,!0);for(let t=0;t<5;t++)for(let n=0;n<11;n++){let i=457.96+3.63*n,r=2.18+4.051*t;E(350+s*54.066,r,i,.167,2.18,2.42,zi,2),E(350+s*54.14,r-1.109,i,.38,.118,2.598,te,4)}}for(let s=0;s<5;s++)for(let e=0;e<27;e++){let t=298+e*4,n=2.05+4.16*s;E(t,n,455.917,2.68,2.12,.191,zi,2),E(t,n-1.079,455.842,2.86,.118,.428,te,4)}E(350,21.851,476,108.51,.218,40.61,te,4);for(let s=-8;s<=8;s++){let e=350+s*5.82;E(e,22.68,468.6,1.12,1.67,.986,12171448,1),E(e,23.55,468.6,1.23,.127,1.095,te,4)}for(let s of[-1,1]){let e=350+s*16.68;ts(e,13.102,488,5.09,26.2,17.29,Ea,9),E(e,26.24,488,5.32,.14,17.69,te,4),E(e,23.37,496.71,1.11,3.27,.179,zi,2);for(let t=-1;t<=1;t++)E(e+s*2.62,23.88,492+t*2.17,.183,3.44,.757,zi,2),Ce(e+1.69*t,27,493,.057,2.26,we);for(let t=0;t<19;t++){let n=350+s*(19.97+t*1.776);E(n,20.14,496.075,1.151,1.443,.182,zi,2),E(n,20.87,496.123,1.272,.116,.291,jn),E(n,19.423,496.235,1.257,.138,.34,te,4)}}}function bx(s){let e=350+s*35.33,t=o=>500.55-.00461*o*o,n=o=>e+o;function i(o,a,l,c,h,u,f,d=1){let m=Math.atan(.00922*o);E(n(o),a,t(o)+l,c/Math.cos(m),h,u,f,d,m)}ts(e,8.69,496.32,40.2,17.38,3.72,Om,9),Ae(e,496.32,40.2,3.72,!0);for(let o=-8;o<=8;o++){let a=o*1.905;i(a,6.82,-.091,1.924,11.396,.223,zi,10),i(a,14.967,-.611,1.927,4.891,1.484,Om,9),i(a,14.989,.157,1.116,2.075,.09,zi,2),i(a,16.089,.205,1.272,.123,.224,jn),i(a,16.17,.213,1.316,.056,.253,te,4),i(a,13.91,.182,1.24,.077,.241,te,4),i(a,15.05,.234,.048,1.921,.073,we,6);for(let l of[-1,1])i(a+l*.582,14.997,.206,.052,2.102,.112,jn,0);i(a,12.501,.079,1.959,.189,.396,11511197),i(a,17.404,-.953,1.933,.161,2.541,te,4),i(a,.594,-.531,1.966,1.215,1.684,6115401),i(a,1.165,.251,1.966,.089,.43,te,4);for(let l of[5.059,9.136])i(a,l,.027,1.95,.331,.164,3752267,6),i(a,l+.165,.093,1.95,.052,.104,8688023,6);for(let l of[17.784,18.026,18.268])i(a,l,-.322,1.927,.038,.032,we,6);i(a,17.88,-.316,.038,.823,.046,we,6),i(a,.107,-.78,1.968,.26,3.76,6115663),i(a-.923,6.69,.086,.076,11.49,.126,6713203,6);for(let l of[2.234,6.304,10.183])i(a,l,.082,1.952,.052,.058,we,6)}for(let o=-2;o<=2;o++){let a=o*7.25;for(let l of[-1,1]){let c=a+l*.69;i(c,6.669,.326,.509,11.782,.696,jn,0),i(c,.61,.348,.691,1.186,.844,11250343),i(c,12.333,.335,.634,.231,.784,jn,0),i(c,12.47,.353,.674,.067,.911,te,4)}i(a,6.409,.102,.068,11.972,.186,we,6);for(let l of[1.401,5.285,9.368])i(a,l,.133,1.13,.092,.193,we,6)}for(let o of[-1,1]){let a=o*18.1;ts(n(a),8.693,496.384,4.084,17.385,5.734,Ea,9),E(n(a),17.483,496.384,4.303,.176,5.883,te,4),E(n(a+1.564*o),8.366,499.321,.477,15.716,.253,zi,2),ts(n(a+1.901*o),8.672,499.221,.23,17.5,.463,Ea,9);for(let l of[17.76,18.01,18.26])E(n(a),l,498.95,4.05,.057,.056,we);for(let l=-1;l<=1;l++)E(n(a+l*1.854),17.935,498.95,.064,.834,.065,we)}let r=350+s*16.1;for(let o of[0,5.88])for(let a of[501.1,505.18])Ce(r+s*o,1.731,a,.563,3.541,jn),Ce(r+s*o,.197,a,.773,.394,9144969);if(E(350+s*18.34,3.61,502.57,11.272,.853,6.601,jn),E(350+s*18.34,4.067,502.57,11.392,.131,6.741,te,4),E(350+s*18.34,3.181,505.495,10.758,.097,.075,8417122,6),s===1){E(368.41,3.879,505.996,11.751,1.126,.341,15131611);for(let o=-43;o<=43;o++)E(368.41+o*.133,3.879,506.186,.026,1.101,.061,12763067);Nt("\u5415\u6881\u5E02\u56FE\u4E66\u9986\u65B0\u533A\u5206\u9986",368.44,3.922,506.282,10.784,.942,"#bf1b25"),E(368.416,4.472,505.987,11.824,.097,.526,te,4),E(368.404,3.211,503.689,8.718,.086,.143,Ot,3),Rt.push([368.4,3.083,505.221,3.45])}for(let o=0;o<7;o++){let a=350+s*(26.46+o*4.639),l=t(a-e)+2.731;ts(a,.336,l,4.11,.741,2.372,7754309,8),E(a,.752,l,4.22,.133,2.529,te,4);for(let c of[.332,.633])E(a,c,l+1.249,4.236,.06,.061,jn);for(let c=-6;c<=6;c++)Ce(a+c*.331,.484,l+1.242,.039,.762,jn);Es(a,.738,l,3.886,2.291+.164*Math.sin(o*6.83)),qt.push([a,l,3.01]),Ae(a,l,4.149,2.47)}Ae(350+s*35.364,498.83,40.1,3.515);for(let o=-8;o<=8;o++){let a=o*1.894;i(a,18.867,-1.03,1.926,.29,2.61,7827052),i(a,19.082,-1.017,1.971,.121,2.68,te,4)}}function DS(){let s=n=>25.951-.01374*n*n,e=new fe.Shape;e.moveTo(-14.68,21.6);for(let n=-32;n<=32;n++){let i=n*14.68/32;e.lineTo(i,s(i))}e.lineTo(14.68,21.6),e.closePath();let t=new fe.ExtrudeGeometry(e,{depth:12.16,bevelEnabled:!1});Xf(t,350,0,486.8,3359827,2),E(350,15.304,490.97,26.06,13.48,15.52,Ea,9);for(let n=-16;n<16;n++){let i=n*.945,r=(n+1)*.945;nt(350+i,s(i),500.11,350+r,s(r),500.11,.52,jn,0,!0,3.55),nt(350+i,s(i)+.34,499.98,350+r,s(r)+.34,499.98,.161,te,4,!0,3.818)}for(let n=-12;n<=12;n++){let i=350+n*1.163,r=s(i-350)-18.74;E(i,18.74+r/2,499.29,1.192,r,.259,zi,2),E(i,18.74+r/2,499.699,Math.abs(n)<8?.557:.187,r,.812,jn)}for(let n=-1;n<=1;n++){let i=350+n*1.274;Ce(i,24.896,500.673,.099,12.58,11514802,6);for(let r=0;r<4;r++)Ce(i,20.5+2.51*r,500.673,.184,.074,8883856,6)}for(let n of[24.921,26.698])E(350,n,500.673,2.73,.066,.072,we);E(350,18.733,499.902,103.96,.663,1.68,jn),E(350,19.124,499.902,104.05,.122,1.83,te,4),E(350,18.361,499.957,103.8,.071,1.671,7170406),E(350,13.401,499.573,28.774,10.356,.214,zi,10);for(let n of[-1,1]){E(350+n*11.983,4.879,499.52,5.337,7.488,.31,zi,10);for(let i=1;i<5;i++)E(350+n*(9.37+1.16*i),4.796,499.754,.069,7.26,.104,5003618,6);for(let i of[5.29,7.78,14.098]){let r=350+n*i;E(r,11.38,499.942,.578,14.64,.973,jn);for(let o of[8.67,12.3,16.078])E(r,o,499.972,.597,.034,1.005,9409168)}for(let i of[8.5,12.47,16.38])E(350+n*6.413,i,499.872,2.778,.426,.677,jn),E(350+n*6.413,i+.257,499.904,2.843,.089,.698,te,4);for(let i of[1,2,3,4]){let r=350+n*i*1.184;E(r,13.322,499.771,.08,10.03,.123,4607579,6),E(r,8.108,502.073,.081,.13,5.061,we,6)}E(350+n*6.507,8.103,502.021,.191,.206,5.09,we,6);for(let i of[2.87,6.137])nt(350+n*i,10.379,499.847,350+n*i,8.07,504.47,.038,we,6);E(350+n*1.913,9.257,499.792,.061,2.273,.071,we)}E(350,13.287,499.91,9.918,5.239,.57,12894124),E(350,13.287,500.242,9.462,4.848,.115,2434347,9),E(350,15.964,500.251,9.957,.127,.444,te,4),E(350,8.135,501.923,14.1,.079,5.296,9284782,6),E(350,8.238,501.923,14.227,.127,5.373,te,4);for(let n=1;n<=4;n++)E(350,8.052,499.455+n*1.263,14.1,.091,.102,we);E(350,8.19,504.605,14.202,.267,.153,6648446,6);for(let n=-3;n<=3;n++)E(350+n*1.833,7.979,501.33,1.112,.066,.093,Ot,3),n%2===0&&Rt.push([350+n*1.833,7.89,501.37,3.05])}function LS(){for(let s=0;s<24;s++){let e=s*.17+.174,t=514.85-s*.394;ts(350,e/2,t,29.6,e,.413,12236207),E(350,e+.014,t+.078,29.62,.036,.184,te,4);for(let n of[-1,1])E(350+n*8.222,e+.023,t,2.22,.034,.376,14606304,4),E(350+n*3.561,e+.021,t,1.127,.04,.387,14674156,4);for(let n of[-14.21,-5.47,5.47,14.21]){let i=(Math.floor(s/3)+1)*.51+.35;ts(350+n,i/2,t,.754,i,.416,4472638),E(350+n,i+.059,t,.776,.103,.452,te,4)}}Cm.push([350,482.48,29.6,32.57,4.1,9.46]),ts(350,2.05,494.36,29.61,4.094,22.87,10987169),E(350,4.096,502.83,29.62,.048,5.773,12961215,1);for(let s of[-14.21,-5.47,5.47,14.21])Ae(350+s,510.35,.754,9.57);for(let s of[-1,1]){Ae(350+s*14.65,502,1.09,7.74);for(let e of[13.995,22.13])Ae(350+s*e,505,.775,.81)}}function Bm(){return IS(),bx(-1),bx(1),DS(),LS(),Nt("\u9038\u592B\u56FE\u4E66\u9986",296.533,9.189,499.388,2.082,12.25,"#e2a956",{vert:!0}),yx()}var Om,Ea,zi,jn,ts,Sx=bt(()=>{Le();On();on();oh();Mx();Om=7432290,Ea=6511448,zi=3425879,jn=15263199,ts=(s,e,t,n,i,r,o=Om,a=1)=>E(s,e,t,n,i,r,o,a)});function wx(){for(let e of[-1,1]){let t=i=>350+i*e,n=[[16.1,16.08,2.78,4.52,-.45],[18.18,13.01,2.22,5.26,.245],[20.27,10.26,2.36,5.38,.79],[22.59,7.32,2.51,5.51,1.2],[25.12,4.62,2.82,5.24,1.66]];for(let i=0;i<n.length;i++){let[r,o,a,l,c]=n[i],h=t(r),u=905+c;ki(h,o/2,u,a,o,l,11775661);for(let f=.49;f<o;f+=.471)E(h,f,u,a+.018,.028,l+.06,4341314),E(h,f-.03,u,a+.03,.042,l+.078,12302004,1);E(h,o+.045,u,a+.141,.118,l+.16,te,4);for(let f=.49;f<o;f+=.471)E(h,f+.024,u+l*.5+.036,a+.027,.023,.035,te,4);if(E(h,.205,u,a+.12,.41,l+.12,7499372,1),i>0&&E(t(r-a*.5),o*.5,u-.08,.107,o,l-.06,4801343,1),i===1||i===3){let f=u+l/2,d=i===1?9.43:5.45;E(h,d+.15,f+.125,.21,.16,.32,bi),E(h,d+.15,f+.38,.37,.21,.24,bi),E(h,d+.284,f+.38,.391,.064,.261,te,4),Ce(h,d,f+.38,.245,.093,Ot,3),Rt.push([h,d-.02,f+.47,5.33])}Ae(h,u,a,l,!0)}ki(t(33.71),.74,906,16.33,1.48,.87,11973294),E(t(33.71),1.536,906,16.53,.13,.98,te,4);for(let i of[-.67,.67])for(let r of[-.72,.72])Ce(t(11.72+i),5.971,905+r,.151,11.942,we);for(let i of[-.72,.72])for(let r=0;r<9;r++){let o=r*1.326;nt(t(11.05),o,905+i,t(12.39),o,905+i,.095,we),nt(t(r%2?12.39:11.05),o,905+i,t(r%2?11.05:12.39),o+1.326,905+i,.084,we);for(let a of[-.67,.67])nt(t(11.72+a),o,905-.72,t(11.72+a),o,905+.72,.093,we),nt(t(11.72+a),o,905-.72,t(11.72+a),o+1.326,905+.72,.077,we)}Ae(t(11.72),905,1.5,1.62),ki(t(11.72),.32,905,1.75,.64,1.96),E(t(11.72),.68,905,1.82,.1,2.04,te,4);for(let i of[-.66,.66]){for(let r of[7.69,8.58])nt(t(12.39),r,905+i,t(18.6),r,905+i,.12,we);for(let r=0;r<5;r++)nt(t(12.39+r),r%2?7.69:8.58,905+i,t(13.39+r),r%2?8.58:7.69,905+i,.088,we)}for(let i=42;i<251&&!(t(i)<124);i+=3.2){ki(t(i),.35,906,3.21,.7,.5),E(t(i),1.54,906,3.25,.1,.14,bi),E(t(i),2.15,906,3.22,.11,.16,te,4);for(let r=0;r<10;r++)E(t(i-1.55+r*.32),1.26,906,.048,1.88,.055,Rn);ki(t(i+1.5),1.35,906,.41,2.7,.52,8618375),E(t(i+1.5),2.73,906,.57,.1,.64,te,4)}Ae(t(124),906,193,.65);for(let i of[10.55,14.7]){for(let r=0;r<6;r++){let o=912-r*2;if(Ce(t(i),.49,o,.074,.98,11976656),Cn(t(i),1.02,o,.146,.146,.146,Aa),r!==5){E(t(i),.86,o-1,.072,.073,2.03,we),E(t(i),.16,o-1,.063,.069,2.03,we);for(let a=1;a<10;a++)E(t(i),.54,o-a*.2,.032,.68,.032,we)}}Ae(t(i),907,.12,10)}E(t(8.3),.5,904,.37,1,.38,15904585),E(t(8.3),1.07,904,.39,.165,.42,bi),E(t(8.3),1.19,904,.24,.066,.31,Ot,3),Rt.push([t(8.3),1.24,904.2,2.4]);for(let i=0;i<5;i++){let r=t(9.23),o=903-2.62*i;Ce(r,.36,o,.14,.72,3487545),Ce(r,.53,o,.152,.14,16701295),Ce(r,.75,o,.16,.07,te,4),Ae(r,o,.15,.15)}for(let i=0;i<8;i++)E(t(8.3-.29*i),1.06,904,.294,.11,.09,i%2?Aa:13515060);Ae(t(7.3),904,2.38,.42);for(let i=0;i<3;i++){let r=t(4.9+i*2.68);E(r,12.08,905,.24,.285,.19,bi),E(r,12.24,905,.2,.04,.22,Ot,3)}}for(let e of[-.72,.72]){for(let t of[10.74,11.94])E(350,t,905+e,24.95,.13,.14,we);E(350,12.046,905+e,24.98,.098,.2,te,4),E(350,10.828,905+e,24.98,.066,.178,te,4);for(let t=0;t<=22;t++){let n=337.61+24.78*t/22;E(n,11.34,905+e,.082,1.27,.083,we);for(let i of[10.74,11.94])E(n,i,905,.103,.1,1.46,we),E(n,i,905+e,.194,.176,.157,8816005,6),Cn(n,i,905+e*1.115,.07,.07,.06,4671315,6);t<22&&(nt(n,t%2?11.94:10.74,905+e,n+1.127,t%2?10.74:11.94,905+e,.084,we),e>0&&nt(n,10.74,905-.72,n+1.127,10.74,905+.72,.065,we))}}for(let e=0;e<4;e++){let t=350+(e-1.5)*5.02;for(let n of[-.86,.86])Ce(t+n,13.51,905,.064,3.22,bi),nt(t+n,11.94,905-.71,t+n,13.04,905,.074,bi),nt(t+n,11.94,905+.71,t+n,13.04,905,.074,bi);for(let n of[12.96,14.018,15.122])E(t,n,905,1.8,.055,.061,bi)}gx(),E(350,1.29,905,1.93,2.61,2.27,6318965,1),E(350,1.74,905,2,1.2,2.31,4807272,2);for(let e of[-1,1]){E(350+e*.95,1.81,905,.13,1.68,2.45,6047040),E(350+e*.97,1.76,905.1,.15,1.17,1.99,NS,2);for(let t of[-1,1])E(350+e*.94,1.8,905+t*1.17,.133,1.55,.17,6179136);E(350,2.4,905+1.23*e,1.72,.074,.139,Ot,3),Rt.push([350,2.4,905+1.28*e,4.6])}for(let e of[-1,1]){let t=905+e*1.204;for(let n of[-1,1])E(350+.494*n,1.736,t,.051,1.224,.045,bi);E(350,1.166,t,2.177,.11,.186,12037289,6),E(350,1.181,t+e*.053,2.173,.052,.178,te,4),E(350,.684,t,1.863,.532,.043,3758191,6),Nt("\u5415\u6881\u5B66\u9662",350,.677,t+e*.037,1.491,.359,"#f0f0e6",{yaw:e>0?0:Math.PI})}for(let e=0;e<28;e++){let t=e*Lt/28;E(350+1.647*Math.cos(t),2.614,905+1.647*Math.sin(t),.136,.188,.391,9444132,11,-t)}Ce(350,2.75,905,3.42,.34,10233638),rh(350,3.21,905,3.5,.63,9972521),rh(350,3.33,905,3.42,.68,te,4),Cn(350,3.68,905,.14,.19,.14,bi),Ae(350,905,2.03,2.45,!0);for(let e=0;e<8;e++){let t=908+2.6*e;E(350,.33,t,.89,.65,1.19,8405554,1),E(350,.65,t,.98,.11,1.27,6371635);for(let n of[-1,1]){for(let i=0;i<7;i++)E(350+n*.45,.35,t-.51+i*.17,.034,.41,.021,4665127);for(let i=0;i<5;i++)E(349.66+i*.17,.35,t+n*.6,.021,.41,.034,4665127)}for(let n of[-1,1])Es(350,.59,t+n*.274,.946,.618);E(350,.664,t,.946,.048,1.26,te,4),Ae(350,t,1.04,1.41),qt.push([350,t,1.5])}ki(350,1.014,878,15.5,2.036,1.7,14142395),E(350,.139,878,15.742,.286,1.948,7563611,1),E(350,2.081,878,15.68,.132,1.88,te,4),Nt("\u5415\u6881\u5B66\u9662",350,1.115,878.873,10.592,1.643,"#9c2827"),Ae(350,878,15.5,1.89,!0);for(let e of[-1,1]){for(let t=0;t<7;t++)Es(350+e*(8.36+t*1.332),.023,878-1.054*t,1.797,.871);for(let t=1;t<=8;t++)Es(350+e*t*.964,.032,879.669,1.181,.438);E(350+e*4.268,.117,880.086,8.556,.241,.19,7892062,1),E(350+e*4.268,.251,880.086,8.607,.078,.2,te,4)}for(let e=0;e<3;e++){let t=851-e*.38,n=16.2-e*.9;ki(350,.13+e*.23,t,n,.23,6-e*.78,11773597)}for(let e=-10;e<=10;e++)E(350+e*.69,.79,851,.45,.09,4.9,te,4);Ae(350,851,16,6,!0)}function Tx(){for(let i=0;i<5;i++)ki(350,.085+i*.17,551,12.6-.72*i,.17,7.8-.71*i,12762556);for(let i of[-1,1]){for(let r=-3;r<=3;r++){let o=350+r*1.38;r!==0&&(ki(o,1.36,551+2.11*i,.32,1.06,.32,Aa),Cn(o,1.98,551+2.11*i,.42,.38,.42,Aa),Math.abs(r)>1&&ki(o-.69*Math.sign(r),1.55,551+2.11*i,1.37,.22,.22,Aa))}for(let r=-1;r<=1;r++)ki(350+i*4.18,1.36,551+r*1.29,.32,1.15,.32,Aa)}Ae(350,551,12.6,7.85,!0),Ce(350,12.84,551,.23,25.69,we),Cn(350,25.67,551,.32,.42,.32,16506270);let e=hi(540,360);e.fillStyle="#d71d26",e.fillRect(0,0,540,360);function t(i,r,o,a){e.fillStyle="#ffd440",e.beginPath();for(let l=0;l<10;l++){let c=a+l*Lt/10,h=l%2?o*.382:o;e.lineTo(i+Math.cos(c)*h,r+Math.sin(c)*h)}e.fill(),e.closePath()}t(90,90,54,-Math.PI/2);for(let[i,r]of[[180,36],[216,72],[216,126],[180,162]])t(i,r,18,Math.atan2(90-r,90-i));An(new fe.PlaneGeometry(4.68,3.12,35,16),Ft(`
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
  `,{flag:ui(e)},{side:fe.DoubleSide})).position.set(352.34,23.9,551);for(let i of[320,380])for(let r of[524,563]){Ce(i,6.85,r,.31,13.7,we),Ce(i,.52,r,.69,1.04,10791601),Ce(i,13.67,r,3.95,.14,we),Ce(i,13.76,r,3.65,.09,te,4);for(let o=0;o<9;o++){let a=o*Lt/9,l=i+Math.sin(a)*1.58,c=r+Math.cos(a)*1.58;Ce(l,13.32,c,.57,.47,bi),Ce(l,13.07,c,.48,.1,Ot,3)}qt.push([i,r,1.47]),Rt.push([i,13.01,r,6.4]),Ae(i,r,.5,.5)}}var US,NS,Aa,bi,ki,Ex=bt(()=>{Le();On();oh();xx();on();Sx();US=6906981,NS=2835799,Aa=15263454,bi=4277332,ki=(s,e,t,n,i,r,o=US)=>E(s,e,t,n,i,r,o,1)});function BS(){let s=new fe.PlaneGeometry(46,4.966,230,22),e=s.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t)+350,i=653-e.getY(t),r=es(n)+.011+.029*at((Math.abs(i-653)-1.694)*1.56);e.setXYZ(t,n,r,i)}s.computeVertexNormals(),An(s,Ft($n,FS));for(let t of[-1,1]){let n=653+t*2.305;for(let i=327;i<=373;i+=2){let r=es(i);E(i,r+.094,n,.237,.123,.219,we,6),E(i,r+.063,n,.291,.074,.267,5199456,6),E(i,r+.591,n,.106,1.098,.174,we),E(i,r+.637,n-t*.081,.141,.986,.048,8356230,6),E(i,r+1.083,n,.174,.138,.196,we);for(let a of[.262,.512,.761])E(i,r+a,n-t*.087,.21,.118,.094,8422282,6),Cn(i,r+a,n-t*.155,.04,.04,.04,3618618,6);for(let a of[-.098,.098])Ce(i+a,r+.159,n-.067*t,.046,.031,5856862,6);if(i===373)continue;let o=es(i+2);nt(i,r-.168,n,i+2,o-.168,n,.289,4739159,6,!0,.27),nt(i,r-.077,n+t*.113,i+2,o-.077,n+t*.113,.176,7758935,7,!0,.132),nt(i,r-.21,650.61,i,r-.21,655.39,.144,5264466,6,!0,.22);for(let a of[.262,.512,.761,1.083]){let l=a>1?.155:.071;nt(i,r+a,n,i+2,o+a,n,l,12567749,6),nt(i,r+a+l*.49,n,i+2,o+a+l*.49,n,l*.652,te,4)}t===1&&nt(i,r-.118,653,i+2,o-.118,653,.213,6773842,7,!0,4.957),(i-327)%10===6&&(Ce(i,(r+Ca)/2-.19,n,.38,r-Ca+.14,7566972,1),Ce(i,r-.4,n,.48,.216,4343633,6))}for(let i of[327,373]){let r=es(i);for(let o of[.262,.512,.761,1.083]){let a=o>1?.156:.072;Cn(i,r+o,n,a,a,a,we,6)}nt(i,r+.07,n,i+(i===327?.17:-.17),r+1.056,n,.118,7501696,6)}}}function zm(){let s=new fe.PerspectiveCamera,e=new fe.WebGLRenderTarget(896,504),t=new fe.Vector2,n=Ft($n,OS,{lake:e.texture,screen:t,hasMirror:0}),i=An(new fe.PlaneGeometry(42.09,207.09),n);i.rotation.x=-Math.PI/2,i.position.set(350,Ca,692.5);for(let l of[-1,1]){let c=350+21*l;for(let[u,f]of[[619.5,61],[726,140]]){E(c,-.485,u,.504,1.431,f,9932677,1),E(c,.114,u,.614,.176,f,5987425,1),E(c,.243,u,.633,.097,f,te,4),E(c,-.794,u,.621,.224,f,5132368,1);for(let d=0;d<f;d+=2.65){let m=u-f*.5+d;E(c,-.345,m,.577,1.056,.321,9275267,1)}}E(c,-.56,653,.46,.978,6.24,5328461,1);let h=692.5+103.5*l;E(350,-.427,h,42,1.391,.534,9735303,1),E(350,.221,h,42.14,.158,.638,te,4);for(let u=600;u<795;u+=20)E(c-.346*l,-.108,u,.174,.228,.576,5065028,6),E(c-.378*l,-.237,u,.14,.055,.551,16767639,3),Rt.push([c-.466*l,-.265,u,2.49])}BS();let r=new fe.Box3(new fe.Vector3(328.9,Ca-.01,588.9),new fe.Vector3(371.1,Ca+.01,796.1)),o=new fe.Frustum,a=new fe.Matrix4;return l=>{let{x:c,y:h,z:u}=lt.position,f=Math.hypot(Math.max(0,Math.abs(c-350)-21),Math.max(0,Math.abs(u-692.5)-103.5),h),d=at((78-f)/24);n.uniforms.hasMirror.value=d,l.getDrawingBufferSize(t),!(d<.001)&&(lt.updateMatrixWorld(),a.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),o.setFromProjectionMatrix(a).intersectsBox(r)&&(e.setSize(Math.round(Math.min(t.x*.675,1152)),Math.round(Math.min(t.y*.675,918))),s.copy(lt),s.position.y=Ca*2-h,s.rotation.set(-lt.rotation.x,lt.rotation.y,0,"YXZ"),i.visible=!1,l.setRenderTarget(e),l.render(an,s),l.setRenderTarget(null),i.visible=!0))}}var Ca,FS,OS,Ax=bt(()=>{Le();On();on();Ca=-.947,FS=`
varying vec3 P;
uniform sampler2D timber,trampled,trackNorm,trackDepth,fineNorm;
void main(){
  vec2 k=P.xz-vec2(327.,653.);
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
  float snowAmount=clamp(.867+edge*.32+(drift-.52)*1.042+(block-.5)*.082+(crush-.59)*.357,.09,1.);
  vec3 n=texture2D(trackNorm,tracks).rgb-.5;
  vec3 old=texture2D(trampled,tracks).rgb;
  vec3 c=vec3(.921,.943,.981)+((old.r-.72)*.638+(crush-.51)*.24+(n.y*.632-n.x*.315))*(1.-.91*edge)+.078*(fine-.5);
  c=mix(wood*.957,c,snowAmount);
  c+=vec3(.025)*smoothstep(.97,1.,fine);
  c*=1.-gap*(.331-.225*snowAmount-.088*edge)*(1.-smoothstep(.352,1.15,fwidth(straight)));
  float radial=length(vec2(mod(k.x+1.,2.)-1.,abs(k.y)-2.28));
  c*=.66+.34*smoothstep(.03,.487,radial);
  c*=light*(.955+.063*edge);
  gl_FragColor=vec4(air(c,P),1.);
}`,OS=`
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
  float under=smoothstep(.53,5.2,abs(p.y-653.));
  c*=.53+.47*under;
  float ripple=smoothstep(.19,.816,wind);
  for(int i=0;i<2;i++){
    float side=(i==0?-1.:1.);
    vec2 toEdge=vec2(350.+side*20.66,600.+20.*floor((p.y-590.)/20.))-p;
    float spot=exp(-length(toEdge*vec2(.42,.93)));
    c+=vec3(.916,.435,.16)*(spot*(.74+.93*ripple)*bulb());
  }
  float ice=smoothstep(.0,.227,.21-distanceToEdge+.372*N(p*2.12)+.178*N(p*13.9));
  c=mix(c,vec3(.851,.901,.963)*light,ice);
  c+=vec3(.201*step(.989,N(p*5.419)));
  gl_FragColor=vec4(air(c,P),1.);
}`});var Cx,Rx=bt(()=>{Le();Cx=`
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
  float entrance=step(-12.,dz)*step(dx,36.);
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
  if(entrance>.5){
    // \u5165\u6821\u9053\u8DEF\u7684\u4E2D\u5FC3\u5BFC\u6D41\u5E26\u3001\u53CC\u8F66\u9053\u53CA\u4E24\u4FA7\u9EC4\u8272\u7F51\u72B6\u7EBF
    float white=0.,yellow=0.;
    if(dz>0.&&dz<43.){
      float arrows=stripe(dz-dx*1.08,2.6,.135)*step(dx,1.52);
      white=max(arrows,line(dx-1.5,.091));
      white=max(white,line(dx-9.94,.076)+line(dx-5.67,.063)*step(1.2,mod(dz,4.7)));
      if(dx>13.56+dz*.18&&dx<16.1+dz*.52){
        yellow=max(stripe(dx+dz*.89,3.6,.086),stripe(dx-dz*.92,3.6,.086));
        yellow=max(yellow,line(dx-13.58-dz*.18,.13)+line(dx-16.07-dz*.52,.13));
      }
    }
    float sx=dx-3.58+sin(dz*.069)*.27;
    float rut=mod(sx+2.015,4.03)-2.015;
    vec2 tuv=vec2(rut*.386+.50,-dz*.385);
    float tread=1.-smoothstep(.17,.76,texture2D(tyre,tuv).r);
    drag=step(1.72,dx)*step(dx,9.82)*(1.-smoothstep(1.15,1.3,abs(rut)))*(.68*tread+.32*line(abs(rut)-.85,.18));
    path=mix(path,vec3(.93,.92,.86),min(1.,white)*.88);
    path=mix(path,vec3(.95,.69,.19),min(1.,yellow));
    cover-=drag*(.224+.25*coarse)+min(1.,white+yellow)*.19;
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
}`});function Px(){let s=hi(3072);s.scale(3,3),s.translate(128,32),s.fillStyle="#ffff00",s.fillRect(-128,-32,1024,1024),s.lineCap="round",s.lineJoin="round";function e(o,a){s.fillStyle="rgb("+a+",255,0)",s.fillRect(...o)}function t(o,a,l){s.beginPath(),o.forEach(([c,h])=>s.lineTo(c,h)),s.strokeStyle="rgb("+l+",255,0)",s.lineWidth=a,s.stroke()}for(let[o,a]of Fi)t(a,o+2.1,202);e([272,486,159,84],137),e([302,882,96,80],122),e([649,481,112,87],115),e([536,475,115,87],158),e([204,385,72,63],132),e([39,57,158,196],144),e([224,308,104,32],134);for(let[o,a]of Fi)t(a,o+.47,o>=8?170:181);for(let[o,a]of Fi)t(a,o-.16,o>=8?102:146);for(let[o,a]of Fi)if(o>=8)for(let l of[-1,1])for(let c of[-1,1]){let h=a.map(([u,f],d)=>{let m=a[Math.max(d-1,0)],x=a[Math.min(d+1,a.length-1)],g=x[0]-m[0],p=x[1]-m[1],v=(o*.205*l+c*.81)/Math.hypot(g,p);return[u+v*p,f-v*g]});t(h,.45,64)}e([313,927,74,35],205),e([337,907,26,60],163);for(let o of[-1,1])for(let a of[-1,1])t([[350+o*5+a*.91,906],[350+o*5+a*.91,961]],.39,97);t([[317,653],[388,653]],4.6,121),t([[350,584],[350,508]],9,120);for(let o=0;o<850;o++){let a=Fn()*773,l=Fn()*967;s.fillStyle="rgba(255,255,0,.09)",s.beginPath(),s.ellipse(a,l,1+Fn()*10,.2+Fn()*1.2,Fn(),0,Lt),s.fill()}function n(o,a,l,c,h,u=0){s.save(),s.translate(o,a),s.rotate(u),s.scale(l,c);let f=s.createRadialGradient(0,0,.01,0,0,1);f.addColorStop(0,h),f.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=f,s.fillRect(-1,-1,2,2),s.restore()}s.globalCompositeOperation="multiply";for(let[o,a,l,c]of Zr)for(let h=16;h>0;h--){let u=h*.641;s.fillStyle="rgba(255,0,255,"+(.016+.144/h)+")",s.fillRect(o-l/2-u,a-c/2-u,l+u*2,c+u*2)}for(let[o,a,l]of qt)n(o,a,l*1.28,l*1.28,"rgba(255,0,255,.81)"),l>1.6&&n(o+l*.75,a+l*.44,l*2.96,l*1.03,"rgba(255,0,255,.275)",.52);s.globalCompositeOperation="lighter";for(let[o,a,l,c]of Rt){let h=Math.min(c*1.29,8.2),u=s.createRadialGradient(o,l,0,o,l,h);u.addColorStop(0,"#0000ef"),u.addColorStop(.44,"#00006e"),u.addColorStop(1,"#000000"),s.fillStyle=u,s.fillRect(o-h,l-h,h*2,h*2)}let i=Ft($n,Cx,{mask:ui(s)}),r=An(new fe.PlaneGeometry(3200,3200),i);r.rotation.x=-Math.PI/2,r.position.set(350,-.01,460)}function Ix(){let s=hi(128,256),e=vn(19621);s.fillStyle="#000",s.fillRect(0,0,128,256);let t=new Path2D;t.moveTo(29,133),t.bezierCurveTo(6,49,27,12,73,14),t.bezierCurveTo(119,19,116,101,90,135),t.quadraticCurveTo(63,151,29,133),t.closePath(),t.moveTo(30,166),t.bezierCurveTo(57,160,72,162,95,166),t.bezierCurveTo(109,231,94,240,63,241),t.bezierCurveTo(24,239,19,227,30,166),t.closePath(),s.shadowColor="#009200",s.shadowBlur=11,s.shadowOffsetX=-5,s.shadowOffsetY=3,s.fillStyle="#9a0000",s.fill(t),s.shadowColor="#e70000",s.shadowBlur=8,s.shadowOffsetX=4,s.shadowOffsetY=-5,s.fillStyle="#e90000",s.fill(t),s.shadowBlur=0,s.shadowColor="transparent",s.save(),s.clip(t),s.lineCap="round",s.lineWidth=6,s.strokeStyle="#550000";for(let u=22;u<249;u+=17)s.beginPath(),s.moveTo(22,u),s.lineTo(64,u+11),s.lineTo(106,u-2),s.stroke();s.restore();for(let u=0;u<2460;u++){let f=e()*128,d=e()*256;s.fillStyle="rgba(0,0,0,"+e()*.71+")",s.fillRect(f,d,e()*5,e()*5)}let n=Ft(`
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
    }`,{printMask:ui(s)},{transparent:!0,blending:fe.CustomBlending,blendSrc:fe.DstColorFactor,blendDst:fe.ZeroFactor,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),i=2080,r=i+190,o=new fe.InstancedMesh(new fe.PlaneGeometry(.18,.353),n,r),a=new fe.Object3D,l=0;function c(u,f,d,m){let x=(l&1)===1?.101:-.101,g=u+Math.cos(m)*x,p=f+Math.sin(m)*x,v=g>327&&g<373&&Math.abs(p-653)<2.13;if(d>0&&!v)return;let _=v?Math.atan((es(g+.05)-es(g-.05))/.1):0;a.position.set(g,v?es(g)+.017:-.003,p),a.rotation.set(-Math.PI/2,-m-x*.824+(e()-.5)*.116,_,"ZYX"),a.updateMatrix(),o.setMatrixAt(l++,a.matrix),l===r&&(l=i),o.instanceMatrix.needsUpdate=!0}for(let[u,f,d,m]of[[352.36,947,352.54,902],[319.43,652.11,386,652.22],[385,654.11,319.5,653.85],[382.87,617,383.93,791],[343,947,341,900],[345,894,320,871],[313,820,314,610],[306,568,360,516],[288,541,408,554],[326,585,332,528],[358,579,341,519],[295,525,295,563],[377,633,379,764],[485,680,521,671],[209,331,320,322],[397,575,432,569],[376,805,350,812]]){let x=Math.hypot(u-d,f-m)/.8;for(let g=0;g<x&&l<i;g++){let p=(g+.084*e())/x,v=u+(d-u)*p+Math.sin(p*5)*.358,_=f+(m-f)*p+Math.cos(p*4)*.265;Bi(v,_)&&e()>.075&&c(v,_,Oi(v,_),Math.atan2(d-u,f-m))}}let h=new fe.Matrix4().makeTranslation(0,-20,0);for(let u=l;u<r;u++)o.setMatrixAt(u,h);return l=i,o.frustumCulled=!1,o.renderOrder=1,an.add(o),c}var Dx=bt(()=>{Le();Ax();On();Rx();on()});function ch(s,e,t,n,i,r=1.48){let o=Math.max(1,Math.round(n/r));E(s,t,e,n,i,.098,$f,10);for(let a=0;a<=o;a++){let l=s-n*.5+a*n/o;E(l,t,e+.08,.078,i+.12,.094,lh,6)}for(let a of[-.5,.221,.5])E(s,t+a*i,e+.081,n+.143,.075,.117,lh,6)}function Ux(s,e,t=0){ch(s,e,1.654+t,7.79,3.295,1.3);for(let n of[-1,1])for(let i of[.13,2.46,2.72]){let r=s+i*n;Ce(r,t+1.17,e+.172,.038,.825,we);for(let o of[.81,1.53])nt(r,t+o,e+.081,r,t+o,e+.18,.036,we)}}function km(s,e,t,n){E(s,e,t,n,.104,.146,Ot,3),Rt.push([s,e-.087,t,4.27]),qt.push([s,t-.9,1.633])}function Nx(){E(244,8.18,391.19,26.777,16.36,1.338,8550772,1),As(244,16.43,391.19,27.1,1.48);for(let t=-4;t<=4;t++){let n=244+t*2.85;for(let i of[6.311,10.098])ch(n,391.907,i,1.824,1.907,1),As(n,i-.942,392.035,1.945,.343)}for(let t of[-1,1])for(let n of[5.72,11.46]){let i=244+t*n,r=n>10?.571:.997,o=n>10?392.901:395.486;Ce(i,8.802,o,r,17.604,Ra,6),Ce(i,.212,o,r+.071,.42,lh,1);for(let a=1;a<14;a++)Ce(i,a*1.253,o,r+.016,.019,8159621);As(i,17.66,o,r+.065,r+.065),Ae(i,o,r,r),qt.push([i,o,r*2.18])}let e=t=>[244+18.745*Math.sin(t*.078),377.723+18.745*Math.cos(t*.078)];for(let t=-11;t<11;t++){let[n,i]=e(t),[r,o]=e(t+1),a=Math.hypot(n-r,i-o)+.021,l=(t+.5)*.078;for(let[c,h]of[[12.729,.867],[16.913,1.107]])E((n+r)/2,c,(i+o)/2,a,h,.756,Ra,1,l),E((n+r)/2,c+h/2+.044,(i+o)/2,a,.102,.827,te,4,l)}E(244,14.892,395.542,10.57,4.691,1.953,14868956,1),As(244,17.298,395.507,10.74,2.09);for(let t=0;t<3;t++)E(244-3.238,14.289+t*.498,396.568,1.51,.29,.088,3500133);Nt("\u827A\u672F\u7CFB",244+1.113,14.988,396.581,6.39,2.142,"#324354"),ch(244,394.97,11.87,10.63,1.57),E(244,4.876,392.094,9.801,1.247,.617,2696753),Nt("\u827A\u672F\u7CFB\u6B22\u8FCE\u60A8",244,4.932,392.429,6.685,.946,"#f03738",{font:Lx,shadow:!1}),E(244,3.979,392.614,12.258,.35,2.693,ah,1),As(244,4.192,392.611,12.381,2.796);for(let t of[-1,1])km(244+2.04*t,3.762,393.66,2.92);for(let t=0;t<3;t++)E(244,.079+t*.158,392.596,10.621,.158,3.407-t*.672,Ra,1);Ux(244,392.073,.47),Ae(244,391.438,26.777,1.213,!0)}function Fx(){Ae(590,276,102,48,!0),E(590,4.286,276,102,8.572,48,ah,1),As(590,8.644,276,102.3,48.37);for(let t of[-1,1]){for(let n=0;n<2;n++){E(590,2.034+n*4.127,276-24.1,99.648,2.291,.275,$f,2),E(590+t*51.08,2.034+n*4.127,276,.225,2.45,47.2,$f,2);for(let i=-5;i<=5;i++)E(590+t*51.203,2.034+n*4.127,276+i*4.251,.326,4.14,.56,Ra,1)}for(let n=1;n<=6;n++){let i=590+(3.927+n*6.914)*t;if(E(i,2.311,300.222,6.61,4.608,.538,lh,6),ch(i,300.531,1.638,6.296,3.156),E(i,5.833,300.2,6.5,2.65,.42,$f,2),E(i,7.774,300.283,6.86,1.064,.568,Ra,1),E(i+t*3.39,4.144,300.382,.412,8.425,.742,ah,1),As(i,4.74,300.748,6.855,.645),n<=3){for(let r=0;r<3;r++)E(i+r*1.824-1.824,.192,301.243,1.983,.381,.78,ah,1);km(i,3.497,301.041,2.9)}}}for(let t=0;t<=30;t++){let n=540+t*3.32;if(Ce(n,9.237,299.898,.073,1.31,lh,6),t<30)for(let i of[8.962,9.368,9.801])E(n+1.664,i,299.898,3.38,.061,.059,we)}E(590,5.886,300.475,15.473,3.176,.812,4408139,9),As(590,7.525,300.478,15.641,.937);for(let t=-4;t<=4;t++)E(590+t*1.705,5.858,300.929,.028,3.056,.087,2237744);E(590,7.424,300.884,15.5,.123,.485,Rn),Nt("\u51E4\u51F0\u9910\u5385",590+.724,5.924,301.003,7.884,1.894,"#eeeef2"),Cn(590-4.623,5.912,301.063,1.677,1.67,.17,3241594),Cn(590-4.623,5.923,301.088,1.425,1.43,.193,Ra),Nt("\u5415\u9662",590-4.633,5.968,301.209,.961,.524,"#24636c"),E(590,2.096,300.465,15.891,4.153,.815,4539467,1),ch(590,300.941,2.102,15.441,4.164,1.28),Ux(590,301.04);for(let t=-4;t<=4;t++)E(590+t*.203,1.338,301.211,.215,2.659,.18,t%2?13675892:12885349,7,t%2?.243:-.26);for(let[t,n,i]of[[-9.37,"\u897F\u5B89\u8089\u5939\u998D",14340535],[6.61,"\u73B0\u70E4\u9762\u5305",10631982],[11.82,"\u575A\u679C\u884C",13732663]])E(590+t,3.521,301.24,5.21,1.174,.127,i,1),Nt(n,590+t,3.482,301.316,4.291,.855,t<0?"#312d26":"#ffefdc",{font:Lx,shadow:!1});for(let t of[-1,1])km(590+t*2.573,4.211,301.13,3.104);Ae(590,300.519,101.844,1.321),E(590,.148,302.3,98.58,.289,2.583,ah,1),As(590,.316,302.3,98.707,2.559),Ae(590,302.169,98.77,2.831)}var Ra,ah,$f,lh,Lx,As,Ox=bt(()=>{Le();On();on();Ra=14078667,ah=9077889,$f=3690852,lh=3159876,Lx="Microsoft YaHei, sans-serif",As=(s,e,t,n,i)=>E(s,e,t,n,.103,i,te,4)});function Ht(s,e,t,n,i,r=0,o="",a=!0,l=0){let c=r===1?3.25:3.91,h=i*c+.92,u=[kx,zS,13948629,7564906,8748664][r],f=r===2?$t:r===1?12759980:u;if(Ae(s,e,t,n,!0),E(s,h/2,e,t,h,n,u,r===1?8:r===0?9:1),E(s,h+.1,e,t+.49,.25,n+.49,te,4),E(s,.61,e,t+.24,1.22,n+.22,4803153,1),r!==4)for(let d of[-1,1]){let m=s+d*(t/2-3);E(m,h+.9,e,4.85,1.81,5.1,f,1),E(m,h+1.87,e,5.18,.16,5.47,te,4),r!==1&&(E(m,h+.91,e+n/2-2,5.2,1.91,4.57,u,1),E(m,h+1.91,e+n/2-2,5.32,.14,4.8,te,4));for(let g=0;g<i;g++){let p=g*c+c*.56;r===1?(E(s,p,e+d*(n/2+.058),t-1.9,1.93,.154,4543850,2),E(s,p-1.03,e+d*(n/2+.13),t-.7,.14,.39,$t)):r!==2&&(E(s,p,e+d*(n/2+.055),t-4.6,2.18,.153,Qt,2),E(s,p-1.16,e+d*(n/2+.19),t-4.5,.108,.46,te,4),r===0&&g<i-1&&E(s,p+1.96,e+d*(n/2+.11),t-12,1.37,.23,$t)),E(s+d*(t/2+.06),p,e,.18,2.06,n-4.72,Qt,2)}for(let g=-1;g<=1;g++)E(s+d*(t/2+.17),h/2,e+g*(n*.25),.3,h,.73,f,1);if(r===0||r===3){let g=t*.069;E(m,h+1.902,e+n/2-2,5.61,.33,5.137,f,9),E(m,h+2.11,e+n/2-2,5.837,.126,5.226,te,4),E(m-d*g/2,h+1.749,e+d*(n/2-.208),g+.204,.318,.466,u,1),E(m-d*g,h+.842,e+d*(n/2-.208),.409,1.69,.466,u,1);for(let p=0;p<i;p++){let v=p*c+c*.56;E(s,v+.313,e+d*(n/2+.182),t-4.56,.059,.068,12829631,6)}}if(r===2){E(s,h/2,e+d*(n/2+.09),t-1,h-.9,.24,Qt,2);for(let g=1;g<i;g++)E(s,g*c,e+d*(n/2+.21),t,.26,.17,3948360)}let x=Math.round(t/(r===2?2.29:r===1?3.63:4.46));for(let g=1;g<x;g++){let p=s-t/2+g*t/x;E(p,h/2,e+d*(n/2+.174),r===1?1.14:r===2?.48:.73,h,.43,f,1)}(r===0||r===3)&&(E(m,h/2,e+d*(n/2+.25),3.83,h,.9,f,1),E(m,h/2,e+d*(n/2+.76),1.6,h-2.2,.24,Qt,2))}if(r===4){let d=[12036507,11704970,10328472,12891556][Math.floor(s+e+2800)%4];for(let m of[-1,1]){E(s,h/2,e+m*n/2,t-.2,h-.414,.447,d,18),E(s+m*t/2,h/2,e,.427,h-.44,n-.015,d,18),E(s+m*t*.296,h+.71,e,6.429,1.79,.504*n,8419181,1),E(s+m*t*.296,h+1.67,e,6.531,.171,.504*n+.17,te,4);for(let x=1;x<6;x++){let g=s-t/2+t*x/6;E(g,h/2,e+m*(n/2+.19),x===3?2.81:.904,h,.951,8549229,1)}E(s+m*(t/2+.17),h/2,e,.952,h+1.2,n*.264,7628640,1)}for(let m=h-10;m>0;m-=21.37)E(s,m,e,t+.93,.372,n+.93,7694178,1),E(s,m+.203,e,t+.98,.091,n+.98,te,4);return}if(a){if(s+=l,E(s,2,e+n/2+.4,6,3.89,.67,Qt,2),Ae(s,e+n/2+.443,6,.73),r!==2){for(let d of[-2.86,-1.431,0,1.431,2.86])E(s+d,1.907,e+n/2+.775,.079,3.826,.084,Rn,6);for(let d of[.151,2.683,3.59])E(s,d,e+n/2+.782,6.071,.096,.087,Rn,6);E(s,.09,e+n/2+1.332,7.296,.18,1.37,9537416,1),E(s,.056,e+n/2+2.197,7.582,.111,.484,te,4),Ae(s,e+n/2+1.19,7.296,1.57)}E(s,4.22,e+n/2+1.5,8.7,.43,3.6,$t),E(s,4.51,e+n/2+1.5,8.9,.15,3.72,te,4),E(s,3.91,e+n/2+1.31,6.56,.094,.21,Ot,3);for(let d of[-1,1])Ce(s+d*3.9,2,e+n/2+2.97,.33,4,$t),Ae(s+d*3.9,e+n/2+2.97,.341,.341),qt.push([s+d*3.9,e+n/2+2.97,1.04]);if(o){let d=o.length*(r===1?1.13:1.73);E(s,5.65,e+n/2+.66,d+1.16,2.35,.48,4275260,1),Nt(o,s,5.71,e+n/2+.93,d,1.63,"#ffda82")}Rt.push([s,3.76,e+n/2+2,5.7])}}function Bx(s,e,t){for(let a of[-1,1]){let l=s+a*15.46,c=l+a*6.61;E(702,35.25*.5,l,61,35.25,13.1,7569803,9),E(702,35.25+.139,l,61+.54,.277,13.53,te,4),E(702,19.59,c,61-.39,30.29,.27,Qt,2),E(702,2.354,c,61-1.1,4.741,.31,Qt,2);for(let h=0;h<=23;h++){let u=671.5+61*h/23,f=h<1||h>22;E(u,19.648,c+a*.352,f?1.27:.584,31.06,1.043,$t,1),(h%3===0||h===23)&&E(u,2.237,c+a*.07,.889,4.471,.865,$t,1)}for(let h=1;h<9;h++){let u=4.11+h*3.813;E(702,u,c+a*.143,61,.309,.217,4408652,6)}for(let h of[-1,1]){E(702+h*30.56,35.25*.5,l,.614,35.25,14.216,$t,1),E(702+h*31.008,19.63,l,.31,29.109,8.79,Qt,2);for(let u=-1;u<=1;u++)E(702+h*31.219,19.65,l+u*2.28,.573,29.697,.64,$t,1)}E(702,35.25-.42,c+.35*a,62,1.17,1.492,$t,1),E(702,4.177,c+.37*a,62,.857,1.496,$t,1)}E(702,35.25*.453,s,50.18,35.25*.905,24.93,Qt,2),E(702,31.989,s,50.36,.26,24.87,te,4);for(let a of[-1,1])for(let l=1;l<8;l++)E(702+a*25.21,4.17*l,s,.449,.227,20.34,we,6);Ae(702,s,61+1.37,45.68,!0);let o=s+23.31*e;E(702,3.509,o,16.4,6.983,2.098,Qt,10),E(702,6.003,o+e*1.223,16.66,.731,5.976,$t,1),E(702,6.404,o+e*1.223,16.81,.138,6.071,te,4);for(let a of[-1,1])for(let l of[6.31,7.728])E(702+a*l,2.95,o+3*e,.659,5.902,.659,$t,1),Ae(702+a*l,o+3*e,.671,.671);E(702,5.165,o+2.97*e,10.764,1.73,.58,5394257,1),Nt(t,702,5.149,o+3.312*e,5.831,1.281,"#eed3a2",{yaw:e>0?0:Math.PI}),Ae(702,o,16.4,2.14);for(let a=-2;a<=2;a++)E(702+a*2.329,4.111,o+3.32*e,1.171,.122,.089,Ot,3),Rt.push([702+a*2.329,4.071,o+3.48*e,3.172])}function Vx(){for(let s of[-1,1])for(let e=0;e<3;e++){let t=350+s*(181-e*21),n=600+e*63;if(Ht(t,n,94-e*12,18,5,0,e===1?s<0?"\u5F18\u8FDC\u697C":"\u5F18\u6BC5\u697C":"",!0,e<2?-s*19.5:0),e!==2){let i=t+s*(e===0?-4:2);E(i,9.73,n+31.5,14.71,19.43,45.12,kx,1),E(i,19.58,n+31.5,14.92,.25,45.18,te,4);for(let r of[-1,1])for(let o=0;o<5;o++)E(i+7.43*r,o*3.91+2,n+31.5,.2,2.25,42,Qt,2);Ae(i,n+31.5,14.7,45.1,!0)}}Ht(532,378,155,20,5,3),Ht(564,435,137,21,5,3,"\u5F18\u535A\u697C");for(let s of[518,585])E(s,11.4,407,7.5,14.5,37,Qt,2),E(s,18.73,407,7.8,.21,37.2,te,4);Bx(438,1,"\u5F18\u667A\u697C"),Bx(600,-1,"\u5F18\u793C\u697C"),Ht(514,524,46,44,4,2),Ht(436,534,17,66,5,3),Ht(165,463,23,49,4,3),Ht(244,375,84,31,4,3,"",!1);for(let s of[-1,1]){let e=244+25*s;Ce(e,8.01,378,32,16.02,7828337,1),Ce(e,16.11,378,32.5,.22,te,4),Ae(e,378,26,31,!0);for(let t=0;t<22;t++){let n=t*Lt/22;Ce(e+16.34*Math.cos(n),8.91,378+16.34*Math.sin(n),.68,17.82,$t);for(let i=0;i<3;i++)E(e+16*Math.cos(n),2.29+i*3.91,378+16*Math.sin(n),.164,1.98,2.3,Qt,2,-n)}Ce(e,17.81,378,33.2,.35,$t)}Nx(),kS(),Fx(),Ht(278,181,102,16,5,1,"\u6587\u534E\u82D1"),Ht(278,228,102,16,6,1);for(let s=0;s<4;s++)for(let e=0;e<2;e++)Ht(401+e*82,181+s*44,60,15,6,1,e===0&&s===3?"\u6587\u534E\u82D1":"");Ht(566,181,76,16,6,1),Ht(611,223,66,15,6,1);for(let s=0;s<3;s++)for(let e=0;e<2;e++)Ht(560+109*e,796+s*47,79,16,6,1,s===1&&e===0?"\u6587\u8FBE\u82D1":"");Ht(449,834,71,15,4,3),Ht(213,878,145,48,5,2),Ht(157,785,61,17,4,3),Ht(265,96,91,65,4,2,"\u6587\u4F53\u9986"),Ht(416,92,56,87,3,2,"\u6E38\u6CF3\u9986"),Ht(133,360,69,40,3,3,"\u7EFC\u5408\u8BAD\u7EC3\u9986"),Ce(210,8,480,48,16,7498081,1),Ce(210,16.09,480,49,.21,te,4);for(let s=0;s<32;s++){let e=s*Lt/32;E(210+24*Math.cos(e),9,480+24*Math.sin(e),.3,10.82,3.45,Qt,2,-e)}Ae(210,480,45,45,!0);for(let s=0;s<12;s++){let e=64+64*s;s!==5&&s!==4&&Ht(e,1031+s%3*37,37,26,18+Math.floor(Fn()*9),4);let t=8+Math.floor(Fn()*14);s!==4&&s!==5&&Ht(e,-17-s%3*23,47,28,t,4),s%2&&Ht(843,60+s*72,43,32,12+Math.floor(Fn()*11),4),Ht(-43,130+s*64,40,32,11+Math.floor(Fn()*11),4)}}function kS(){Ae(275,284,101,52,!0),E(275,10.461,284,99,20.922,48.97,12166555,1),E(275,21.027,284,99.487,.248,49.413,te,4),E(243.496,22.948,284,35.91,4.113,48.976,12166555,1),E(243.496,25.099,284,36.126,.201,49.222,te,4);for(let e of[-1,1]){let t=284+e*24.481;for(let n=-11;n<=11;n++){let i=275+n*4.193;for(let r=0;r<(i<261?6:5);r++){let o=2.14+r*4.03;E(i,o,t+e*.124,3.214,2.54,.28,5654852,1),E(i,o+1.181,t+e*.231,3.206,.157,.442,10523268,1),E(i,o,t+e*.157,2.809,2.019,.347,Qt,2),E(i,o-1.056,t+e*.308,2.988,.148,.468,te,4)}}for(let n=0;n<(e<0?6:5);n++)for(let i=-4;i<=4;i++){let r=284+4.991*i;E(275+e*49.73,2.211+n*4.057,r,.351,2.013,3.872,Qt,2),E(275+e*49.838,1.095+n*4.057,r,.528,.113,4.124,te,4)}for(let n of[12.628,33.534]){let i=275+e*n;E(i,9.192,284,5.398,18.384,52.541,10046526,8),E(i,18.478,284,5.512,.177,52.763,te,4),E(i,9.27,310.358,2.221,14.967,.261,Qt,2)}}E(281,13.766,309.394,23.184,5.961,.767,Qt,2);for(let e=-5;e<=5;e++)E(281+e*2.074,13.766,309.816,.088,5.977,.084,we);E(281,10.547,309.858,23.46,.459,1.764,13551287,1);for(let e=-2;e<=2;e++){let t=284.755+e*8.776;for(let n of[-1,1])Ce(t+n*1.021,23.245,306.11,.081,4.728,we),nt(t+n*1.021,21,304.32,t+n*1.021,23.471,306.11,.064,we);Nt("\u6021\u4E01\u8F69\u9910\u5385"[e+2],t,23.836,306.213,4.427,4.382,"#b32329")}E(275,3.372,309.58,17.711,6.738,2.706,Qt,10),E(275,4.178,311.41,18.47,.721,6.856,10320222,1),E(275,4.591,311.41,18.648,.143,6.934,te,4),Nt("\u6021\u4E01\u8F69\u9910\u5385",275,5.531,311.032,7.68,1.68,"#efc791"),Ae(275,310.12,17.82,2.21);for(let e of[-1,1])E(275+e*8.332,2.163,313.64,.626,4.353,.627,12166555,1),Ae(275+e*8.332,313.64,.647,.647),Rt.push([275+e*3.199,3.57,313.667,5.424]),E(275+e*3.199,3.744,313.61,5.646,.119,.23,Ot,3)}function zx(s,e){let t=e<350;E(s,.005,e,16.4,.032,29.1,t?6382954:12089188,5),E(s,.032,e,14.98,.029,27.98,t?6580072:6589588,5);for(let n of[-1,1]){E(s+n*7.46,.061,e,.09,.02,28,15855847),E(s,.06,e+n*13.98,14.98,.024,.11,te),E(s,.075,e+n*11.29,4.86,.04,5.31,t?6317158:9588554,5),E(s,.11,e+n*8.64,4.97,.02,.104,te);for(let i of[-1,1])E(s+i*2.44,.108,e+n*11.27,.09,.02,5.34,te);E(s,1.69,e+n*13.83,.21,3.38,.26,3692644),E(s,3.38,e+n*13.28,.16,.14,1.42,3692644),E(s,3.48,e+n*12.56,1.81,1.05,.07,15199723);for(let i of[-1,1])E(s+i*.89,3.48,e+n*12.511,.077,1.061,.065,3954519),E(s,3.48+i*.479,e+n*12.511,1.82,.067,.067,3954519);for(let i=0;i<12;i++){let r=Lt*i/12,o=Lt*(i+1)/12,a=s+Math.cos(r)*.234,l=e+n*12.255+Math.sin(r)*.234;nt(a,3.114,l,s+Math.cos(o)*.234,3.114,e+n*12.255+Math.sin(o)*.234,.029,15162160),nt(a,3.114,l,s+Math.cos(o)*.156,2.791,e+n*12.255+Math.sin(o)*.156,.009,15987438)}E(s,3.094,e+n*12.465,.187,.068,.178,14771767);for(let i=0;i<30;i++){let r=(i+.5)*Math.PI/30;E(s+6.73*Math.cos(r),.071,e+n*(12.015-6.73*Math.sin(r)),.729,.02,.077,$t,0,-n*r+n*Math.PI/2)}Ae(s,e+n*13.83,.345,.465)}for(let n=0;n<24;n++){let i=n*Lt/24;E(s+1.81*Math.sin(i),.09,e+1.81*Math.cos(i),.49,.021,.08,te,0,i)}E(s,.106,e,15,.02,.09,te)}function Hx(){for(let e=0;e<19;e++){let t=87-e*1.12,n=e*.42+1.1;E(t,n/2,155,1.16,n,128,8879992,1),E(t,n+.04,155,1.15,.09,128,te,4);for(let i=0;i<8;i++){let r=99+i*16;if(!(Math.abs(r-155)<10&&e>8)){E(t,n+.238,r,.463,.431,13.745,e%5<2?7314600:6321279),E(t,n+.494,r,.468,.096,13.866,te,4);for(let o=-6;o<=6;o++)E(t+.242,n+.263,r+o,.046,.412,.054,Rn)}}}Ae(76,155,23,129,!0);let s=e=>17.422+1.948*Math.cos((e-155)*Math.PI/56);for(let e=0;e<=40;e++){let t=99+e*2.8,n=s(t);if(e<40){let i=s(t+2.8);nt(73,n,t,73,i,t+2.8,28.32,5923437,6,!0,.236),nt(73,n+.213,t,73,i+.213,t+2.8,28.54,te,4,!0,.174);for(let r of[60.571,86.8])nt(r,n-.571,t,r,i-.571,t+2.8,.153,we,6)}e%4===0&&(Ce(63.61,n/2,t,.563,n,we),nt(63.64,n-5.4,t,84.174,n-.386,t,.248,we),nt(60,n-.333,t,86.72,n-.333,t,.419,13814711,6,!0,.247),E(85.381,n-.521,t,1.541,.163,.397,Ot,3),Rt.push([85.381,n-.72,t,4.43]))}E(72.6,8.921,155,15.048,10.11,23.32,14538961,1),E(80.168,10.342,155,.243,5.543,21.852,Qt,10),E(80.361,13.936,155,.536,2.961,22.573,14868179,1);for(let e of[-1,1])for(let t of[5.261,8.796])E(80.426,10.483,155+e*t,.397,6.23,.728,$t);Nt("\u5415\u6881\u5B66\u9662",80.694,14.348,155,12.421,1.965,"#b93730",{yaw:Math.PI/2}),E(78.67,6.393,155,7.483,.489,26.163,13224914,1),E(78.67,6.693,155,7.659,.147,26.381,te,4);for(let e=-28;e<=28;e++)if(Ce(87.947,1.049,155+e*2.29,.071,2.09,we),e!==28)for(let t of[1.364,1.931])E(87.947,t,155+(e+.5)*2.29,.087,.095,2.326,we);for(let e of[-1,1]){let t=155+e*52;for(let n of[-1,1])Ce(138+n*3.66,1.23,t,.11,2.46,$t),nt(138+n*3.66,2.44,t,138+n*3.66,0,t+e*2.05,.082,we);E(138,2.44,t,7.48,.116,.11,$t);for(let n=0;n<=27;n++)nt(134.34+n*.271,2.44,t,134.34+n*.271,0,t+e*2.05,.019,$t);for(let n=0;n<=10;n++)E(138,n*.244,t+e*2.05*(1-n/10),7.31,.018,.018,$t);for(let n of[88,187]){Ce(n,11,155+e*80,.41,22,we);for(let i=-2;i<=2;i++)for(let r=0;r<3;r++)E(n+i*.89,22+r,155+e*80,.74,.78,.4,Ot,3)}}for(let e=0;e<9;e++)zx(85+20*(e%5),269+36*Math.floor(e/5));for(let e=0;e<11;e++)zx(617+e%3*40,647+33*Math.floor(e/3))}var $t,kx,zS,Qt,Gx=bt(()=>{Le();On();on();Ox();$t=14606816,kx=6314067,zS=9589831,Qt=3490389});function Wx(s,e,t,n){let i=s.extensions.has("EXT_color_buffer_float")||s.extensions.has("EXT_color_buffer_half_float"),r=s.getContext(),o=M=>r.getInternalformatParameter(r.RENDERBUFFER,M,r.SAMPLES)||[],a=o(r.DEPTH_COMPONENT24),l=Math.max(0,...o(i?r.RGBA16F:r.RGBA8).filter(M=>M>1&&M<=4&&a.includes(M))),c=i?Ss:Zn,h=new ms,u=new Ms(-1,1,1,-1,0,1),f=new xn(1,1,{type:c,samples:l});f.depthTexture=new Zs(1,1,Mi);let d=new xn(1,1,{type:c,depthBuffer:!1,minFilter:Zt,magFilter:Zt}),m=Array.from({length:5},()=>new xn(1,1,{type:c,depthBuffer:!1})),x=new Ct(new vi(2,2));x.frustumCulled=!1,h.add(x);let g=new K,p=new K,v={invFrame:{value:g},curve:{value:p},nearZ:{value:t.near},farZ:{value:t.far},depthMap:{value:f.depthTexture},image:{value:f.texture},aoMap:{value:d.texture},night:n.night,aoScale:{value:1}};m.forEach((M,D)=>v["glow"+D]={value:M.texture});function _(M,D=v){return new hn({uniforms:D,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 UV;void main(){UV=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:M})}let y=_(VS),w=_(GS);i||(y.defines.PACK_DEPTH=w.defines.PACK_DEPTH=1),!l&&!window.snowCompact&&(w.defines.EDGE_AA=1);let T=m.map((M,D)=>_(HS,{image:{value:(D===0?f:m[D-1]).texture},radius:{value:new K},isolate:{value:D===0?1:0}}));function C(M,D,N){f.samples=N?0:l,v.aoScale.value=N?0:1,s.domElement.dataset.render=[i?"hdr":"sdr",N?"lite":"ao",f.samples?"msaa"+f.samples:N?"none":"edge"].join("-"),f.setSize(M,D),g.set(1/M,1/D),p.y=Math.tan(t.fov*Math.PI/360),p.x=p.y*t.aspect,d.setSize(Math.ceil(M/2),Math.ceil(D/2)),m.forEach((k,B)=>{let V=B===0?f:m[B-1];k.setSize(Math.ceil(V.width*.5),Math.ceil(V.height*.5)),T[B].uniforms.radius.value.set(1/V.width,1/V.height)})}function R(M,D){x.material=M,s.setRenderTarget(D),s.render(h,u)}function b(){p.y=Math.tan(t.fov*Math.PI/360)/t.zoom,p.x=p.y*t.aspect,s.setRenderTarget(f),s.render(e,t),v.aoScale.value&&R(y,d),m.forEach((M,D)=>R(T[D],M)),R(w,null)}return{draw:b,resize:C}}var VS,HS,GS,Xx=bt(()=>{Le();Vf();VS=`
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
`,HS=`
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
}`,GS=`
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
}`});function Vm(s,e,t,n,i=.163){let r=(s+t)/2,o=(e+n)/2,a=Math.hypot(s-t,e-n),l=Math.atan2(e-n,t-s);E(r,.058,o,a,.161,i,WS,1,l),E(r,.157,o,a+.042,.071,i+.034,te,4,l)}function qS(s,e,t,n){let r=-t*Math.PI/2;E(s,1.341,e,.267,2.318,1.232,9014151,6),E(s,.107,e,.531,.214,1.522,6711656,1),E(s,2.566,e,.367,.167,1.381,te,4),E(s-.143*t,1.341,e,.061,2.092,1.031,2238251,6),E(s-.194*t,1.341,e,.054,1.975,.919,n%2?9908269:2636883,11),Nt("\u5415\u6881\u5B66\u9662",s-.228*t,2.147,e,.637,.164,"#f9e6ba",{font:"KaiTi",yaw:r,shadow:!1}),Nt(n%2?"\u5F18\u6BC5\u884C\u77E5":"\u96EA\u843D\u5415\u9662",s-.229*t,1.296,e,.371,1.335,"#ffedcb",{vert:!0,yaw:r}),Ae(s,e,.376,1.285),qt.push([s,e,.796])}function qx(s,e){E(s,.337,e,.187,.664,.151,Hm,6),E(s,.625,e,.26,.172,.199,16769713,3),E(s,.728,e,.272,.071,.214,Hm,6),E(s,.776,e,.284,.041,.229,te,4),qt.push([s,e,.442]),Rt.push([s,.646,e,1.73]),Ae(s,e,.168,.168)}function Yx(s,e,t,n=0){let i=hi(256,1024);i.font="bold 196px Microsoft YaHei",i.textBaseline="middle",i.textAlign="center",i.fillStyle="#fff3db",Array.from(t).forEach((a,l)=>i.fillText(a,128,l*252+133));let r=Ft($n,`
    varying vec2 UV;varying vec3 P;
    uniform sampler2D words;
    void main(){
      float a=texture2D(words,UV).a;
      float snow=.42*N(P.xz*2.)+.34*N(P.xz*17.)+.24*N(P.xz*63.);
      gl_FragColor=vec4(air(vec3(.971,.927,.797)*light,P),a*smoothstep(.152,.92,snow)*.614);
    }`,{words:ui(i)},{transparent:!0,depthWrite:!1}),o=An(new fe.PlaneGeometry(1.141,8.39),r);o.position.set(s,.003,e),o.rotation.set(-Math.PI/2,n,0,"YXZ")}function Zx(){Yx(357.818,918.347,"\u6559\u5DE5\u8F66\u9053"),Yx(353.431,918.347,"\u6765\u5BBE\u8F66\u9053");for(let t of[-1,1]){let n=i=>350+t*i;for(let i of[29.058,41.106])for(let[r,o]of[[585,647.85],[658.14,801.81],[819.3,837.42],[846.36,873.11]]){let a=n(i);Vm(a,r,a,o)}for(let i of[589.328,601.726,642.981,665.119,706.684,767.322])Math.abs(i-653)>17&&qx(n(28.613),i);for(let[i,r]of[609.425,677.412,747.911,784.847].entries())qS(n(26.762),r,t,i);for(let i=0;i<34;i++){let r=595+i*5.891;if(!(Math.abs(r-653)<8.7))for(let o=0;o<3;o++)Es(n(28.32),0,r+o*1.227,1.443,.73+XS()*.249)}for(let i=0;i<10;i++){let r=912.02+2*i;E(n(10.55),.86,r+1,.074,.075,2.03,we),E(n(10.55),.929,r+1,.088,.056,2.03,te,4),E(n(10.55),.16,r+1,.063,.069,2.03,we);for(let o=1;o<10;o++)E(n(10.55),.54,r+o*.2,.031,.681,.032,we);Ce(n(10.55),.49,r+2,.082,.98,we),Ce(n(10.55),.064,r+2,.287,.126,Hm),Cn(n(10.55),1.028,r+2,.145,.145,.145,15594747,4)}Ae(n(10.55),922,.122,20);for(let i=0;i<23;i++){let r=i*Math.PI/23,o=(i+1)*Math.PI/23;Vm(n(24.749*Math.sin(r)),847+33.52*Math.cos(r),n(24.749*Math.sin(o)),847+33.52*Math.cos(o),.274),i%4===1&&qx(n(23.936*Math.sin(r)),847+32.938*Math.cos(r))}Vm(n(44.8),581.3,n(61.55),581.3);for(let i=0;i<5;i++)Es(n(39.874+i*3.692),.012,578.119,2.842,1.189)}let s=358.861,e=900.861;for(let t of[-1,1]){Ce(s+t*.362,1.758,e,.046,3.576,3553601,6);for(let n of[.2,.42,.64,.86])Ce(s+t*.362,n,e,.068,.111,13014590)}E(s,2.339,e,.927,2.559,.103,2380170),E(s,3.656,e,.961,.087,.13,te,4),Nt("\u8F66\u8F86\u6162\u884C",s-.183,2.382,e+.064,.325,2.08,"#f2f3ec",{vert:!0,shadow:!1,font:"Microsoft YaHei"}),Nt("\u6CE8\u610F\u884C\u4EBA",s+.183,2.382,e+.064,.325,2.08,"#f2f3ec",{vert:!0,shadow:!1,font:"Microsoft YaHei"}),Ae(s,e,1.013,.123)}var Hm,WS,XS,Jx=bt(()=>{Le();On();on();oh();Hm=3161421,WS=9473677,XS=vn(2371)});function YS(s,e,t,n){let i=Math.cos(t),r=-Math.sin(t),o=(x,g=0)=>[s+i*x-r*g,e+r*x+i*g],a=$x[n%$x.length];function l(x,g,p,v,_,y=a,w=0,T=w){let[C,R]=o(x,w),[b,M]=o(p,T);nt(C,g,R,b,v,M,_,y)}function c(x,g,p,v,_,y,w=0){let[T,C]=o(x);E(T,g,C,p,v,_,y,w,t)}let h=n%3===0,u=h?.247:.325;for(let x of[-.556,.556]){let[g,p]=o(x);Wf(g,u,p,u*1.96,hh,t),Wf(g,u,p,u*1.821,jr,t);for(let v=0;v<6;v++){let _=Math.PI*v/6,y=Math.cos(_)*u*.91,w=Math.sin(_)*u*.91;l(x-y,u-w,x+y,u+w,.012,we)}l(x,u,x,u,.072,jr,-.096,.096);for(let v of[-1,1])l(x,u,x>0?.387:-.17,.744,.031,a,.059*v,.029*v),l(x,u,0,.274,.029,a,.059*v,0);h&&Cn(g,.466,p,.644,.157,.385,a,11)}h?(c(-.284,.526,.677,.397,.41,a,11),c(.075,.248,.746,.103,.395,Rn),c(.045,.313,.525,.047,.384,te,4),c(.458,.69,.263,.495,.398,a,11),c(.52,.889,.177,.125,.327,we)):(l(-.17,.818,-.017,.277,.043),l(-.15,.666,.401,.72,.045),l(-.142,.684,.395,.743,.019,te),l(-.002,.281,.391,.587,.049),l(-.011,.272,0,.277,.039,hh,-.165,.165),Wf(s,.274,e,.216,jr,t),c(-.591,.747,.37,.051,.218,Rn),c(-.59,.788,.39,.031,.219,te,4),l(-.54,.371,-.571,.716,.011,Rn));let f=h?-.246:-.174,d=h?.676:.322,m=h?.414:.186;if(c(f,.817,d,.103,m,hh),c(f,.883,d,.049,m,te,4),l(.555,u,.339,1.152,.041,jr),l(.337,1.15,.337,1.15,.046,Rn,-.343,.343),l(.337,1.178,.337,1.178,.022,te,-.316,.316),n%2===0){c(.645,.831,.363,.091,.385,Rn);for(let x=-2;x<=2;x++)for(let g of[-1,1])l(.485+x*.079,.836,.485+x*.079,1.044,.015,jr,.183*g,.207*g);for(let x of[-1,1])l(.485,1.04,.804,1.04,.023,hh,.21*x),l(.645+.162*x,1.045,.645+.162*x,1.045,.027,jr,-.21,.21);c(.645,1.001,.311,.129,.391,te,4)}l(-.102,.353,-.261,.015,.026,hh,0,.24),qt.push([s,e,1.114])}function ZS(s,e,t,n=!1){let i=t*.94+.67;for(let r=0;r<t;r++){if(Kf()<.145)continue;let o=s+(r-(t-1)/2)*.94,a=e+Kf()*.391-.19;YS(o,a,1.293+Kf()*.552,Math.floor(Kf()*18))}E(s,.149,e-.73,i,.089,.092,we);for(let r=-1;r<=1;r++){let o=s+r*(i/2-.19);Ce(o,.248,e-.73,.09,.498,jr),n&&(Ce(o,1.437,e-1.229,.103,2.874,we),nt(o,1.879,e-1.224,o,2.966,e+.918,.083,we))}if(n){E(s,2.948,e,i+.317,.181,3.14,6583424,6),E(s,3.117,e,i+.361,.162,3.212,te,4);for(let r=-1;r<=1;r++)E(s,2.803,e+r*1.393,i+.33,.138,.116,we)}Ae(s,e,i,2.184)}function Kx(){for(let[s,e,t,n]of[[222.8,399.53,6],[298,319.63,11,!0],[248,318.361,9,!0],[541,451,9],[575,451,12],[589,451,7],[611,450.84,6],[413,326.73,7],[480,324.82,9],[575,857.2,9],[632,856.64,6],[474.7,677.25,6],[225.22,677.25,6],[178.41,613.83,7],[396.4,282.62,6],[436.36,849.22,8],[692.54,570.22,6],[721.45,468.18,7]])ZS(s,e,t,n)}var hh,jr,$x,Kf,jx=bt(()=>{Le();On();on();hh=2697258,jr=7895157,$x=[3294804,4406079,9655624,3699083,13025206,3753536,7627595,15382104],Kf=vn(372584)});function ut(s,e,t=9,n=ln){let i=t*(n===ln?.65:n===Qn?.87:n===Qr?1.01:1.37);if(n.push([s,e,i,t,Qe()]),qt.push([s,e,i*.62]),n!==Vi){let r=t*.031;Ae(s,e,Math.max(.22,r),Math.max(.22,r))}}function uh(s,e,t=1,n=5.45){let i=s+t*.86;Ce(s,.26,e,.33,.52,Si),Ce(s,.67,e,.21,.34,Si),Ce(s,n/2,e,.115,n,Si),Ce(s,n-.32,e,.17,.09,12357716),nt(s-t*.18,n-.83,e,i,n-.34,e,.107,Si),E(i,n-.31,e,1.29,.125,.38,Si),E(i,n-.226,e,1.34,.064,.415,te,4),E(i,n-.41,e,1.07,.11,.315,Ot,3),E(s,n+.085,e,.21,.24,.21,we),Rt.push([i,n-.51,e,4.36]),qt.push([s,e,.78]),Ae(s,e,.17,.17)}function jf(s,e){Ce(s,1.64,e,.096,3.24,Si),Ce(s,.31,e,.23,.62,Si),Ce(s,3.16,e,.38,.12,Si),Ce(s,3.54,e,.29,.7,Ot,3),Ce(s,3.91,e,.61,.087,Si),rh(s,4.045,e,.68,.23,te,4);for(let t=0;t<4;t++)Ce(s+Math.sin(t*1.57)*.17,3.56,e+Math.cos(t*1.57)*.17,.025,.68,Si);Rt.push([s,3.51,e,4.86]),qt.push([s,e,.67]),Ae(s,e,.24,.24)}function Qx(s,e,t){for(let n of[-.72,.72])E(s,.26,e+n,.46,.46,.091,Si),E(s+t*.22,.76,e+n,.077,.68,.062,Si);for(let n=0;n<5;n++)E(s-.221+n*.11,.53,e,.094,.07,2.02,9918521);for(let n=0;n<3;n++)E(s+t*.224,.69+n*.15,e,.094,.114,2.02,9918521);E(s,.592,e,.48,.064,2.04,te,4),E(s+t*.22,1.089,e,.15,.08,2.05,te,4),qt.push([s,e,1.54]),Ae(s,e,.55,2.02)}function e_(){for(let e of[-1,1]){let t=n=>350+e*n;for(let n=0;n<20;n++){let i=594+n*10.35;if(!(Math.abs(i-653)<6.9)){ut(t(22.65),i,8+Qe()*3.34,Qr),ut(t(43+Qe()*1.1),i-1.56,7.4+Qe()*4.16,ln),ut(t(50+Qe()*2),i+1.82,10+Qe()*4.5,Qn),n%2===0?uh(t(41.6),i-3,-e):n!==5&&Qx(t(27.9),i,e),n%3===0&&jf(t(28),i+1.6);for(let r=0;r<5;r++)ut(t(42.6),i+r*1.78,1.46+1.1*Qe(),Vi)}}for(let n=0;n<6;n++)ut(t(11.2+n*3.38),861+4*Qe(),6.73+Qe()*3.7,n%2?Qn:ln),ut(t(42.5),823+14*n,10.5+Qe()*2.8,Qn),ut(t(48.4),819+14*n,7+Qe()*5,ln),ut(t(23+Qe()*3),814+7*n,6+Qe()*3,ln);for(let n of[843,876,897])uh(t(n>890?24:29.4),n,e,6.2);for(let n of[22.8,29.2,34.7])ut(t(n),912+(n-24)*.38,7+Qe()*5,ln),ut(t(n+1.2),918+(n-24)*.71,12+Qe()*3.3,Qn);for(let n=0;n<17;n++)ut(t(8.94+n*.8),875+Qe()*1.64,1.36+Qe()*.92,Vi),ut(t(15.4),835+n*1.4,1.33,Vi);jf(t(16.7),911.6),jf(t(19),884),uh(t(9.85),882.45,-e,6.15);for(let n=0;n<7;n++)ut(t(64+Qe()*2),514+9*n,6.5+Qe()*4,n%2?ln:Qn),n%2===0&&uh(t(60),513+9*n,-e);for(let n=0;n<5;n++)ut(t(42+n*7.6),579+2.5*Qe(),7.6+Qe()*5.1,n%2?ln:Qn),ut(t(20+n*2.18),580.87+2.2*Qe(),3.2+Qe()*2.59,ln);for(let n=0;n<22;n++)ut(t(60),524+2.06*n,1.45+Qe()*.29,Vi);for(let n=0;n<3;n++)Qx(t(57),529+14*n,e);for(let n=0;n<5;n++)ut(t(42),566.74+n*2.91,1.64+Qe()*1.13,Vi)}for(let e of[-1,1]){ut(590+e*13.29,309.42,10.74,Qr),ut(590+e*32.63,309.865,9.674,Qr),ut(275+e*19.403,315.23,8.273,Qn);for(let t=0;t<4;t++)ut(275+e*(21.325+7.288*t),313.329,5.62+Qe()*2.852,ln),ut(564+e*(8.69+t*6.55),461.47,9.7+Qe()*2.919,ln),ut(564+e*(9.34+t*8.1),469.5,13.82+Qe()*1.16,Qn);for(let[t,n]of[[490.5,675],[209.5,675],[702,570],[702,466]]){for(let i=0;i<6;i++)ut(t+e*(7.34+i*.94),n+1.449,1.23+Qe()*.213,Vi);ut(t+e*9.58,n+1.967,6.127+Qe(),ln)}ut(244+e*7.869,397.71,6.516,Qr);for(let t=0;t<8;t++)ut(244+e*(9.41+1.21*t),397.135,.915+Qe()*.423,Vi)}for(let e=0;e<4;e++){let t=194.61+e*44;for(let n of[401,483])for(let i of[-1,1]){ut(n+i*22,t,6+Qe()*2.511,Qn);for(let r=0;r<6;r++)ut(n+i*(6.86+1.32*r),t-3.127,1.072+Qe()*.18,Vi)}}for(let e of[798,845,892])for(let t of[560,669])for(let n of[-1,1]){ut(t+n*10.06,e+8.99,7.134+Qe()*1.86,ln);for(let i=0;i<7;i++)ut(t+n*(7.2+i*1.262),e+9.36,1.31+Qe()*.234,Vi)}let s=(e,t)=>{for(let[n,i]of Fi)for(let r=1;r<i.length;r++){let[o,a]=i[r-1],l=i[r][0]-o,c=i[r][1]-a,h=Math.max(0,Math.min(1,((e-o)*l+(t-a)*c)/(l*l+c*c)));if((e-o-l*h)**2+(t-a-c*h)**2<(n/2+1.6)**2)return!0}return!1};for(let e=0;e<2200;e++){let t=52+Qe()*687,n=48+Qe()*850;t>278&&t<429&&n>490||t<211&&n<336||t>565&&n>620&&n<777||t>643&&n>478&&n<578||!Bi(t,n)||s(t,n)||Math.abs(t-590)<22&&n>299&&n<338||Math.abs(t-564)<39&&n>444&&n<479||Jn.some(([,i,r,o,a])=>{let l=o-i,c=a-r,h=t-i,u=n-r,f=Math.min(1,Math.max(0,(l*h+c*u)/(l*l+c*c)));return(h-f*l)**2+(u-f*c)**2<Math.max(22,88-115*f)})||Zr.some(([i,r,o,a])=>Math.abs(t-i)<o/2+4.85&&Math.abs(n-r)<a/2+4.85)||t>315&&t<440&&n>363&&n<420||ut(t,n,5+Qe()*7.27,Qe()<.38?ln:Qn)}for(let[e,t]of Fi)if(!(e<8))for(let n=1;n<t.length;n++){let[i,r]=t[n-1],o=t[n][0]-i,a=t[n][1]-r,l=Math.hypot(o,a);for(let c=16;c<l;c+=21.5){let h=i+o*c/l+a*(e/2+.52)/l,u=r+a*c/l-o*(e/2+.52)/l;h>281&&h<433&&u>469||!Bi(h,u)||uh(h,u,a>0?-1:1)}}for(let e=0;e<65;e++){let t=59+e*10.6;Math.abs(t-350)>49&&ut(t,915+Qe()*7,7+Qe()*9,e%3===0?ln:Qn),ut(t,31,8+Qe()*6,ln),ut(47+Qe()*10,105+e*11.6,9+Qe()*7,e%2?ln:Qn)}for(let[e,t,n,i]of[[362,890,"\u9038\u592B\u56FE\u4E66\u9986","\u82F1\u96C4\u5E7F\u573A"],[379,660,"\u5F18\u793C\u697C","\u82F1\u96C4\u5E7F\u573A"],[316,584,"\u9038\u592B\u56FE\u4E66\u9986","\u827A\u672F\u697C"],[217,341,"\u6587\u534E\u82D1","\u7530\u5F84\u573A"],[463,480,"\u5F18\u667A\u697C","\u51E4\u51F0\u9910\u5385"],[322,807,"\u5415\u5B50\u6865","\u5357\u95E8"]]){E(e,1.44,t,.16,2.88,.13,Rn);for(let r=0;r<2;r++)E(e,2.5-r*.46,t,2.26,.41,.11,2442578),E(e,2.73-r*.46,t,2.35,.062,.12,te,4),Nt((r?i:n)+" \u2191",e,2.51-r*.46,t+.064,1.86,.338,"#ffffff",{font:"Microsoft YaHei",shadow:!1});Ae(e,t,.2,.2)}for(let e of[-1,1]){ut(350+e*22.89,659.61,10.54,Qr);for(let[t,n]of[[22.91,648.82],[22.91,657.38]])jf(350+e*t,n)}return mx(ln,Qn,Qr,Vi)}var ln,Qn,Qr,Vi,Qe,Si,t_=bt(()=>{Le();oh();On();on();ln=[],Qn=[],Qr=[],Vi=[],Qe=vn(61824);Si=3358023});function n_(s){let[,e,t,n,i,r]=Jn[s];Object.assign(Te,{x:e,z:t,yaw:Math.atan2(n-e,t-i),pitch:r*Math.PI/180,fly:!1,zoom:1,y:Oi(e,t)+1.66})}async function i_(s){let e=new fe.WebGLRenderer({canvas:s,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.setClearColor(12768228),await Em(e);let t=new fe.Vector2;Wg(),wx();let n=zm(),i=Bm();Tx(),Vx(),Hx(),Zx(),qf(),Kx();let r=qf(),o=e_();qf(),ix(Rt),Px(),cx();let a=Ix(),l=lx(),c=ax(Rt),h=dx(),u=Wx(e,an,lt,Nn),f=window.snowView.mobile,d=!!window.snowCompact,m=!!window.fixedHD,x=[1,.85,.71,.6],g=0,p=0,v=0,_=0,y=0,w=0,T=0,C=0;function R(){let B=s.clientWidth||innerWidth,V=s.clientHeight||innerHeight,X=Math.min(devicePixelRatio,d?1.39:f?m?3:2.35:1.65,Math.sqrt((d?105e4:f&&!m?205e4:285e4)/(B*V))),ce=Math.max(Math.min(1,X),X*x[g]);p===B&&v===V&&_===ce||(p=B,v=V,_=ce,lt.aspect=B/V,lt.fov=at(2*Math.atan(Math.tan(47*Math.PI/360)*1.76/lt.aspect)*180/Math.PI,44,82),lt.updateProjectionMatrix(),e.setDrawingBufferSize(B,V,ce),e.getDrawingBufferSize(t),u.resize(t.x,t.y,d),l.m.uniforms.size.value=t.y*.86,c.uniforms.size.value=t.y*.92,y=w=T=C=0)}function b(B){!f||d||B===m||(m=B,g=y=w=T=C=0,R())}function M(B){if(!f||d||m)return;let V=B-y;if(y=B,V>1e3||V<=0){w=T=C=0;return}if(w+=Math.min(V,150),T++,w<2600)return;let H=1e3*T/w;w=T=0,C=H>=47?C+1:0,H<23&&g<x.length-1?(g++,R()):C>=3&&g>0&&(g--,R())}R(),addEventListener("resize",R),window.ResizeObserver&&new ResizeObserver(R).observe(s);let D=2;function N(B){D=B,Nn.flake.value=B*.55}function k(B,V=0){let H=Te;Nn.clock.value=B,lt.zoom!==H.zoom&&(lt.zoom=H.zoom,lt.updateProjectionMatrix()),lt.position.set(H.x,H.y+V,H.z),lt.rotation.set(H.pitch,-H.yaw,0,"YXZ");for(let ee of r){let X=ee.boundingSphere;ee.visible=X.center.distanceToSquared(lt.position)<(178+X.radius)**2}rx(),o(),h(B),l.set(0),i(e,B),n(e),l.set([0,17300,66300,162e3][D]),u.draw()}return{engine:e,draw:k,resize:R,observe:M,setFixed:b,density:N,weather:Dm,prints:a}}var Te,s_=bt(()=>{Le();On();on();Ex();Dx();Gx();Xx();Hf();Jx();Lm();jx();t_();Te={x:350,z:943,y:1.66,yaw:0,pitch:.15,fly:!1,alt:68,zoom:1}});function Gm(){let s,e,t,n,i,r=!1,o=-1,a=0,l=0,c=0;async function h(d){{let g=await fetch(localMedia[d]);if(!g.ok)throw new Error("\u97F3\u6548\u6682\u65F6\u65E0\u6CD5\u4E0B\u8F7D");return s.decodeAudioData(await g.arrayBuffer())}let m=atob(localMedia[d].split(",")[1]),x=new Uint8Array(m.length);for(let g=0;g<m.length;g++)x[g]=m.charCodeAt(g);return s.decodeAudioData(x.buffer)}async function u(){s=new AudioContext,e=s.createGain(),e.gain.value=0,e.connect(s.destination),t=s.createGain(),t.gain.value=.18,n=s.createBiquadFilter(),n.type="lowpass",n.frequency.value=5600,n.connect(t).connect(e);let[d,m]=await Promise.all([h("trees"),h("steps")]);i=m;let x=s.createBufferSource();x.buffer=d,x.loop=!0,x.connect(n),x.start(0)}function f(){s&&e.gain.setTargetAtTime(r&&!document.hidden?.81:0,s.currentTime,.135)}return document.addEventListener("visibilitychange",f),{async toggle(){if(!s)try{await u()}catch(d){throw s&&await s.close().catch(()=>{}),s=null,d}return s.state==="suspended"&&await s.resume(),r=!r,f(),r},update(d,m){if(!s||!r||s.currentTime<c)return;c=s.currentTime+.052,l=d.fly?0:at(Math.min(501.19-d.z,13.13-Math.abs(d.x-350),d.z-482)*.69);let x=d.fly?at((d.y-12)/95):0,g=at(m/3);t.gain.setTargetAtTime((.133+.069*g+.088*x)*(1-.916*l),s.currentTime,.235),n.frequency.setTargetAtTime(5200-4680*l,s.currentTime,.22)},step(d,m){if(!r||!i)return;let x=Math.floor(6*Math.random());x===o&&(x=(x+1)%6),o=x;let g=Math.abs(d.z-653)<2.5&&d.x>=327&&d.x<=373,p=l>.39||Math.abs(d.x-350)<14.699&&d.z>482.7&&d.z<514.94,v=x+(p?12:g?6:0),_=s.createBufferSource(),y=s.createGain(),w=s.createStereoPanner();w.pan.value=a++%2===0?.132:-.132;let T=(m?1.124:.956)+.116*Math.random();if(_.playbackRate.value=T,_.buffer=i,y.gain.value=(m?.354:.271)*(p?.846:.943),p&&l>.15){let C=s.createDelay(),R=s.createGain();C.delayTime.value=.096,R.gain.value=.103*l,C.connect(R).connect(e),y.connect(C)}_.connect(y).connect(w).connect(e),_.start(0,v*.6,.566)},ready:()=>!!i}}var r_=bt(()=>{Le();on()});function Xm([s,e]){let t=to[to.length-1];t&&(Cs+=Math.hypot(s-t[0],e-t[1])),to.push([s,e,Cs])}function o_(s,e){let t=Math.min(.302,4.592/Math.hypot(e[0]-s[0],e[1]-s[1]));return[Ut(s[0],e[0],t),Ut(s[1],e[1],t)]}function Wm(s){let e=1,t=to.length-1;for(s=at(s,0,Cs);e<t;){let h=e+t>>1;to[h][2]<s?e=h+1:t=h}let[n,i,r]=to[e],[o,a,l]=to[e-1],c=(s-l)/(r-l);return[Ut(o,n,c),Ut(a,i,c)]}function a_(s){let[e,t]=Wm(s),n=5.826;return t>898&&(n=Ut(2.883,4.548,fi(s/21))),t>646&&t<669&&(n=Ut(2.824,4.626,fi(Math.abs(e-350)/36))),t<594&&(n=Ut(3.34,5.632,fi((t-536)/56))),t<528&&(n=Ut(1.624,3.37,fi((t-514)/14))),t<503&&(n=1.39),n*Ut(.32,1,fi((Cs-s)/2.42))}function l_(s,e,t){let[n,i]=Wm(e),[r,o]=Wm(e+7.33),a=.015,l=Math.atan2(r-n,i-o),c="\u4ECE\u5357\u95E8\u5165\u6821";if(i>906)a=Ut(.134,.035,fi((e-6)/34.47));else if(i>666)c=i>804?"\u7ED5\u8FC7\u6821\u540D\u77F3":"\u6CBF\u5927\u660E\u6E56\u897F\u5CB8\u5411\u5317",l+=.373*Math.sin(at((794-i)/115)*Math.PI);else if(i>645&&n<385){c=n<341?"\u8D70\u4E0A\u5415\u5B50\u6865":n<364?"\u4ECE\u6865\u4E0A\u671B\u5411\u56FE\u4E66\u9986":"\u524D\u5F80\u82F1\u96C4\u5E7F\u573A";let h=fi((n-328)/19)*(1-fi((n-353)/18));l+=h*Qf(Math.atan2(350-n,i-492),l),a=Ut(.016,.023,h)}else if(i>591)c="\u524D\u5F80\u82F1\u96C4\u5E7F\u573A",l+=Qf(Math.atan2(350-n,i-509),l)*fi((644-i)/33)*.47;else if(i>523)c="\u8D70\u8FC7\u82F1\u96C4\u5E7F\u573A",l+=Qf(Math.atan2(350-n,i-494),l)*fi((584-i)/28),a=Ut(.042,.182,fi((588-i)/27));else{l=0,c=i>502?"\u8D70\u4E0A\u56FE\u4E66\u9986\u53F0\u9636":"\u8D70\u8FDB\u56FE\u4E66\u9986\u4E8C\u697C";let h=fi((523-i)/8);a=Ut(.174,.275,h)*(1-fi((515-i)/10.3))+.013*h}return s.yaw+=Qf(l,s.yaw)*(1-Math.exp(-t*2.342)),s.pitch+=(a-s.pitch)*(1-Math.exp(-t*2.097)),s.x=n,s.z=i,c}function c_(s,e,t){let n=s.fly?Rm:Bi;n(s.x+e,s.z)&&(s.x+=e),n(s.x,s.z+t)&&(s.z+=t)}function h_(s){if(!Bi(s.x,s.z)){for(let e=1;e<=99;e++)for(let t=0;t<48;t++){let n=t*Math.PI/24,i=s.x+Math.sin(n)*e,r=s.z+Math.cos(n)*e;if(Bi(i,r)){s.x=i,s.z=r;return}}s.x=350,s.z=943}}var eo,to,Cs,Qf,fi,u_=bt(()=>{Le();on();r_();eo=[[Jn[0][1],Jn[0][2]],[352.58,909],[352.57,901],[344,896],[323,884],[315,873],[315,671],[315,660],[319,653],[350,653],[381,653],[385,647],[385,593],[381,582],[372,574],[350,566],[336,560],[334,544],[339,533],[350,524],[350,520],[350,503.5],[350,495.73]],to=[],Cs=0;Xm(eo[0]);for(let s=1;s+1<eo.length;s++){let e=eo[s],t=o_(e,eo[s-1]),n=o_(e,eo[s+1]);for(let i=0;i<=12;i++){let r=i/12;Xm(e.map((o,a)=>Ut(Ut(t[a],o,r),Ut(o,n[a],r),r)))}}Xm(eo[eo.length-1]);Qf=(s,e)=>Math.atan2(Math.sin(s-e),Math.cos(s-e)),fi=s=>at(s)**2*(3-2*at(s))});function no(s){return'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+JS[s]+'" '+(["play","pause"].includes(s)?'style="fill:currentColor"':"")+"/></svg>"}function p_(){document.querySelectorAll("[data-icon]").forEach(s=>s.innerHTML=no(s.dataset.icon))}function zn(s,e=2600){let t=ve("#notice");t.textContent=s,t.hidden=!1,clearTimeout(f_),f_=setTimeout(()=>t.hidden=!0,e)}function ed(s){let e=1/0,t=0;return Jn.forEach(([,n,i,,,,r,o],a)=>{let l=Math.min(Math.hypot(n-s.x,i-s.z),Math.hypot(r-s.x,o-s.z));l<e&&(e=l,t=a)}),s.x>311&&s.x<389&&s.z>587&&s.z<798?[1,Math.abs(s.z-653)<10?"\u5415\u5B50\u6865":"\u5927\u660E\u6E56"]:s.x>337&&s.x<363&&s.z<500.24&&s.z>483?[17,"\u56FE\u4E66\u9986\u95E8\u5385 \xB7 \u793A\u610F"]:s.x>303&&s.x<413&&s.z<513&&s.z>456?[3,"\u9038\u592B\u56FE\u4E66\u9986"]:s.x>298&&s.x<416&&s.z>513&&s.z<584?[2,"\u82F1\u96C4\u5E7F\u573A"]:s.x<191&&s.z<245?[7,"\u5851\u80F6\u7530\u5F84\u573A"]:s.x<191&&s.z>245&&s.z<332?[18,"\u5317\u7BEE\u7403\u573A"]:s.x>303&&s.x<396&&s.z>871?[0,"\u5357\u95E8"]:[t,e>93?"\u6821\u56ED\u73AF\u8DEF":Jn[t][0]]}function $S(){let s=document.createElement("canvas");s.width=1720,s.height=2040;let e=s.getContext("2d");e.scale(2,2),e.translate(40,20),e.fillStyle="#d4dfe5",e.fillRect(-40,-20,860,1020);function t(n,i,r,o){e.beginPath(),n.forEach(([a,l])=>e.lineTo(a,l)),o&&(e.closePath(),e.fillStyle=o,e.fill()),e.lineWidth=i,e.strokeStyle=r,e.stroke()}e.lineCap=e.lineJoin="round",t([[475,-30],[487,26],[617,138],[761,213],[807,378],[778,952]],24,"#98b9ce"),t([[-40,945],[820,945]],22,"#f5f7fa"),t([[31,34],[99,927]],15,"#f5f7fa"),t(Ma,3,"#a0babb","#d6e5e0"),e.save(),e.clip(),e.fillStyle="#f7f8f7",e.fillRect(273,485,157,84),e.fillRect(304,882,93,76),e.fillStyle="#87b9d5",e.fillRect(328,588,44,208);for(let[n,i]of Fi)t(i,n+2,"#ffffff");for(let[n,i,r,o]of Zr)r<9||o<4||(e.fillStyle="#93a8b2",e.fillRect(n-r/2,i-o/2+2,r,o),e.fillStyle="#b5c3cd",e.fillRect(n-r/2,i-o/2,r,o));e.fillStyle="#7898a7",e.fillRect(294,461,112,39),e.fillStyle="#a2c4b8",e.beginPath(),e.roundRect(92,66,92,178,46),e.fill(),e.strokeStyle="#be8071",e.lineWidth=10,e.stroke(),e.strokeStyle="#fff",e.lineWidth=1.6,e.strokeRect(108,101,60,108);for(let n=0;n<11;n++)e.fillStyle="#95b5ba",e.fillRect(609+n%3*40,633+33*Math.floor(n/3),16,28);e.fillStyle="#849499";for(let n=0;n<9;n++)e.fillRect(77+n%5*20,255+36*Math.floor(n/5),16,28);return e.restore(),e.fillStyle="#647b8e",e.font="500 21px Microsoft YaHei",e.textAlign="center",e.fillText("\u5B66\u3000\u9662\u3000\u8DEF",529,952),e.fillStyle="#344f67",e.font="600 22px Microsoft YaHei",e.fillText("\u5317",699,49),t([[688,94],[699,60],[710,94],[699,86]],1,"#344f67","#344f67"),s}function d_(s,e,t,n,i){s.save(),s.translate(e,t),s.rotate(i),s.beginPath(),s.moveTo(0,-n*3.2),s.lineTo(2.2*n,-n*2.2),s.lineTo(0,0),s.lineTo(-2.2*n,-n*2.2),s.closePath(),s.fillStyle="#ab352825",s.fill(),s.beginPath(),s.moveTo(0,-1.25*n),s.lineTo(.81*n,.99*n),s.lineTo(0,.65*n),s.lineTo(-.81*n,.99*n),s.closePath(),s.fillStyle="#b7372e",s.lineWidth=.19*n,s.strokeStyle="#fff",s.lineJoin="round",s.fill(),s.stroke(),s.restore()}function m_(s,e){let t=$S(),n=ve("#mini").getContext("2d"),i=ve("#plan").getContext("2d"),r=[];Jn.forEach(([u,,,,,,f,d,m],x)=>{let g=document.createElement("button"),p=document.createElement("button");g.textContent=x===17?"\u4E8C\u697C\u95E8\u5385":u,g.title=p.title=m;let v={2:[0,9],3:[0,-8],7:[-9,22],8:[-4,6],18:[-31,6],10:[11,4],11:[3,34],14:[-13,-16],16:[5,-19],17:[205,52]};v[x]&&(f+=v[x][0],d+=v[x][1]),x===17&&g.classList.add("interior"),g.dataset.number=p.dataset.number=x+1,g.setAttribute("aria-label",u),g.style.left=(f+40)/8.6+"%",g.style.top=(d+20)/10.2+"%",p.innerHTML=u+no("right"),p.onclick=g.onclick=()=>{ve("#maps").close(),e(x)},ve("#pins").appendChild(g),ve("#places").appendChild(p),r.push([p,g])});function o(){let[u]=ed(s);r.forEach((f,d)=>f.forEach(m=>m.classList.toggle("sel",u===d))),i.drawImage(t,0,0,860,1020),d_(i,s.x+40,s.z+20,18,s.yaw),ve("#maps").showModal(),r[u][0].scrollIntoView({block:"nearest"}),ve("#maps .close").focus()}let a=ve("#radar"),l=null,c;a.onpointerdown=u=>{l=u.pointerType==="touch"?[u.clientX,u.clientY]:null},a.onpointerup=u=>{l&&Math.hypot(u.clientX-l[0],u.clientY-l[1])<9&&(clearTimeout(c),c=setTimeout(()=>{document.querySelector("dialog[open]")||o()},115)),l=null},a.onclick=()=>{clearTimeout(c),ve("#maps").open||o()};function h(){let[u,f]=ed(s);s.fly&&(f="\u6821\u56ED\u4E0A\u7A7A"),ve("#area").textContent!==f&&(ve("#area").textContent=f);let d=s.fly?330:114;n.fillStyle="#dce7ed",n.fillRect(0,0,344,344),n.drawImage(t,(s.x+40-d)*2,(s.z+20-d)*2,d*4,d*4,0,0,344,344),d_(n,172,172,24,s.yaw)}return h(),{mapView:o,update:h}}var ve,JS,f_,g_=bt(()=>{Le();on();ve=s=>document.querySelector(s),JS={pin:"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0",snow:"M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-.8-4M20 14l-4 1 .8 4M4 14l4 1-.8 4M20 10l-4-1 .8-4",down:"M5 9l7 7 7-7",mute:"M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5",sound:"M3 9h4l5-4v14l-5-4H3ZM16 9a5 5 0 0 1 0 6M19 6a9 9 0 0 1 0 12",full:"M9 4H4v5M15 4h5v5M4 15v5h5M15 20h5v-5",shrink:"M4 9h5V4M20 9h-5V4M9 20v-5H4M15 20v-5h5",camera:"M4 7h3l1.7-3h6.6L17 7h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0",help:"M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.5 2.6Q12 12.4 12 14M12 17h.01",map:"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16M15 5v16",mouse:"M6 9a6 6 0 1 1 12 0v6a6 6 0 1 1-12 0ZM12 6v4",fly:"M2 10 12 4l10 6-10 6ZM3 15l9 5 9-5",walk:"M14 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0M4 13l2-4 5-2 4 5 4 1M11 7l-2 7 5 3 2 5M9 14l-2 5-4 2",picture:"M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 17l5-5 4 4 4-5 5 5M11 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",play:"M7 4.5a1 1 0 0 1 1.6-.9l12 7.5q1.1.9 0 1.8l-12 7.5a1 1 0 0 1-1.6-.9Z",pause:"M7 5h3v14H7ZM15 5h3v14h-3Z",eye:"M2 12Q12-3 22 12 12 27 2 12ZM15.1 12a3.1 3.1 0 1 1-6.2 0 3.1 3.1 0 1 1 6.2 0",x:"M5 5l14 14M5 19 19 5",right:"M9 5l7 7-7 7",left:"M15 5l-7 7 7 7"}});var tw={};function gh(s){Rs=(s+3)%3;let e=[0,1,3][Rs];ve("#picTitle").textContent=["\u5357\u95E8 \xB7 \u521D\u96EA","\u5415\u5B50\u6865 \xB7 \u66AE\u8272","\u9038\u592B\u56FE\u4E66\u9986 \xB7 \u96EA\u66AE"][Rs],ve("#picText").textContent=Rs+1+" / 3\u3000\u53C2\u8003\u5B9E\u666F\u751F\u6210",ve("#still").src=photoSources[Rs],ve("#still").alt=ve("#picTitle").textContent,ve("#visit").onclick=()=>{ve("#album").close(),sd(e)}}function KS(){let s=ed(Te)[0];gh(s===0?0:s===1?1:2),ve("#album").showModal()}function ro(){xh.clear(),Da=[0,0],dn=kn=null,ph=mh=0,ve("#stick div").style.transform=""}function Ua(s){La=s,io=0,v_.innerHTML=no(s?"pause":"play")+"<span>"+(s?"\u505C\u6B62\u6F2B\u6E38":"\u81EA\u52A8\u6F2B\u6E38")+"</span>",jS.hidden=!s,s&&Qm()}function Qm(){ve("#hints").classList.add("vanish")}function yh(){La&&Ua(!1),Qm()}function y_(){Jm.innerHTML=no(Te.fly?"walk":"fly")+"<span>"+(Te.fly?"\u843D\u5730":"\u4FEF\u77B0")+"</span>",Jm.title=(Te.fly?"\u56DE\u5230\u5730\u9762":"\u4FEF\u77B0\u6821\u56ED")+" (V)"}function M_(){if(!di)return ns;let s=at(Math.hypot(Te.x-di.x,Te.z-di.z)/di.run),e=1-s*s*(3-2*s),n=at((Vn.clientWidth/Vn.clientHeight-.43)/.86)*(.46+.54*at((Vn.clientWidth-565)/250));return s>=1&&(di=null),1+(di?.amount||0)*e*n}function Fa(){di=null,ns=1}function sd(s,e=!0){ei&&(ro(),Ua(!1),n_(s),y_(),fh=nd=0,Fa(),(s===0||s===1)&&(di={x:Te.x,z:Te.z,run:s===0?29.5:8.86,amount:s===0?.524:.132},ns=Te.zoom=M_()),e&&(Qm(),zn(Jn[s][0]+"\u3000"+Jn[s][8],3100)),od?.update())}function b_(){yh(),Te.fly=!Te.fly,Fa(),ph=mh=0,Te.fly?(Te.pitch=-.6,Te.y=Te.alt,zn(matchMedia("(pointer:coarse)").matches?"\u6ED1\u52A8\u73AF\u987E\uFF0C\u70B9\u300C\u843D\u5730\u300D\u56DE\u5230\u5730\u9762":"\u4FEF\u77B0\u6A21\u5F0F \xB7 \u6EDA\u8F6E\u8C03\u6574\u9AD8\u5EA6\uFF0C\u6309 V \u843D\u5730")):(h_(Te),Te.y=Oi(Te.x,Te.z)+1.66,Te.pitch=.038,zn("\u56DE\u5230\u5730\u9762")),y_()}function rd(){Ps.hidden=!Ps.hidden,ve("#restore").hidden=!Ps.hidden,Ps.hidden&&(Mh(!1),zn("\u6309 H \u6216\u70B9\u53F3\u4E0B\u89D2\u6062\u590D\u754C\u9762"))}function e0(){ve("#full").innerHTML=no(window.snowView.full?"shrink":"full")}function w_(){ei.draw(_h),Vn.toBlob(s=>{if(!s){zn("\u6B64\u6D4F\u89C8\u5668\u672A\u80FD\u4FDD\u5B58\u753B\u9762");return}let e=document.createElement("a");e.href=URL.createObjectURL(s),e.download="\u96EA\u843D\u5415\u9662-"+ve("#area").textContent+"-"+Date.now()+".png",e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e4)},"image/png"),ve("#flash").classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>ve("#flash").classList.remove("on"))),zn("\u5DF2\u62CD\u6444\u65E0\u754C\u9762\u753B\u9762",1200)}function Mh(s){ve("#climate").hidden=!s,ve("#weather").setAttribute("aria-expanded",String(s))}function id(){rr()&&document.exitPointerLock()}async function T_(){if(rr()){id();return}yh(),ro(),Mh(!1);try{if(!Vn.requestPointerLock)throw new Error;await Vn.requestPointerLock()}catch{zn("\u6D4F\u89C8\u5668\u6CA1\u6709\u542F\u7528\u9F20\u6807\u9501\u5B9A\uFF0C\u6309\u4F4F\u5DE6\u952E\u62D6\u52A8\u4ECD\u53EF\u73AF\u987E")}}function E_(s,e,t){if(!s&&!e)return;let[n,i]=__(s,e);yh(),di&&Fa();let r=t/Math.max(1,Te.zoom);Te.yaw+=n*r,Te.pitch=at(Te.pitch-i*r,-1.47,1.43)}function A_(s){let e=Na.getBoundingClientRect(),[t,n]=__((s.clientX-e.left)/e.width*2-1,(s.clientY-e.top)/e.height*2-1),i=Math.max(1,Math.hypot(t,n));Da=[t/i,-n/i],ve("#stick div").style.transform="translate("+t/i*32+"px,"+n/i*32+"px)"}function C_(s){let e=at((s-(Km||s))/1e3,0,.064);if(Km=s,requestAnimationFrame(C_),document.hidden||so()){ro();return}ei.observe(s),_h+=e,di&&ir("ArrowRight","ArrowLeft")&&Fa(),di&&(ns=M_()),Math.abs(ns-Te.zoom)>6e-4?Te.zoom=Ut(Te.zoom,ns,1-Math.exp(-e*12)):Te.zoom=ns,Math.abs($m-Ia)>.001&&(Ia=Ut(Ia,$m,1-Math.exp(-e*4)),ei.weather(Ia),document.body.classList.toggle("dark",Ia>.7));let t=Te.x,n=Te.z;if(td=ir("ShiftLeft","ShiftRight"),La){let a="\u4ECE\u95E8\u5385\u56DE\u671B\u5E7F\u573A";if(sr<Cs)sr=Math.min(Cs,sr+e*a_(sr)*(td?2.15:dh)),a=l_(Te,sr,e);else{io=at(io+e/3.2);let l=io*io*(3-2*io);Te.yaw=Math.PI*l,Te.pitch=Ut(.013,-.014,l)}s-qm>=70&&(ve("#tourStatus strong").textContent=a,ve("#tourStatus span").textContent=Math.round(sr/Cs*100)+"%",ve(".gauge div").style.width=sr/Cs*100+"%"),io>=1&&(Ua(!1),zn("\u5DF2\u5230\u56FE\u4E66\u9986\u95E8\u5385 \xB7 \u5BA4\u5185\u4E3A\u63A8\u6D4B\u590D\u539F"))}else{Te.yaw+=(ir("ArrowRight")-ir("ArrowLeft"))*e*1.75;let a=ir("KeyW","ArrowUp")-ir("KeyS","ArrowDown")+Da[1],l=ir("KeyD")-ir("KeyA")+Da[0],c=x_?1:1-Math.exp(-e*(Te.fly?9.3:15.6));ph=Ut(ph,a,c),mh=Ut(mh,l,c),a=ph,l=mh;let h=Math.hypot(a,l);if(h>.01){let u=Te.fly?td?58:29:td?6.46:Math.hypot(...Da)>.91?4.66:2.026,f=e*u/Math.max(1,h),d=(Math.sin(Te.yaw)*a+Math.cos(Te.yaw)*l)*f,m=(-Math.cos(Te.yaw)*a+Math.sin(Te.yaw)*l)*f,x=Math.ceil(Math.max(Math.abs(d),Math.abs(m))/.25);for(let g=0;g<x;g++)c_(Te,d/x,m/x)}}let i=Math.hypot(Te.x-t,Te.z-n),r=Oi(Te.x,Te.z);if(Te.y=Ut(Te.y,Te.fly?Te.alt:1.66+r,1-Math.exp(-e*(Te.fly?6:26))),!Te.fly&&i>0){fh+=i;let a=i/Math.max(.003,e),l=at(.552+.142*a,.698,1.97);fh>l&&(fh%=l,(r<3.98||Te.z>505.7)&&ei.prints(Te.x,Te.z,r,Math.atan2(Te.x-t,n-Te.z)),Zm.step(Te,a>3.08))}nd=Ut(nd,!Te.fly&&!x_&&i>0?.026:0,1-Math.exp(-e*9)),s-qm>=70&&(od.update(),Zm.update(Te,jm),qm=s);let o=at(.552+.142*i/Math.max(.003,e),.698,1.97);ei.draw(_h,nd*(La?.41:.71)*Math.sin(Math.PI*2*fh/o))}async function ew(){try{ei=await i_(Vn),ei.weather(Ia),ei.density(jm),od=m_(Te,sd),sd(0,!1),ei.draw(_h),vh=!0,requestAnimationFrame(C_),Pa.style.opacity="0",setTimeout(()=>{Pa.hidden=!0,window.dispatchEvent(new Event("campus-ready"))},425)}catch(s){console.error(s),Pa.classList.add("unavailable"),Pa.querySelector("p").textContent="\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u5F00\u542F\u56FE\u5F62\u52A0\u901F",Pa.querySelector("i").remove(),ve("#visit").hidden=!0,Pa.appendChild(ve("#book"))}}var __,Vn,Pa,Ps,so,ei,Rs,od,vh,xh,Da,dn,kn,Zm,v_,jS,Jm,La,sr,_h,fh,nd,Ia,$m,td,io,di,qm,Km,jm,ns,ph,mh,dh,x_,S_,QS,rr,Ym,Na,ir,R_=bt(()=>{Le();Lm();s_();on();u_();g_();__=window.snowView.vector,Vn=ve("#world"),Pa=ve("#loading"),Ps=ve("#hud"),so=()=>document.querySelector("dialog[open]"),Rs=0;p_();ve("#book").onclick=KS;ve(".next").onclick=()=>gh(Rs+1);ve(".back").onclick=()=>gh(Rs-1);document.querySelectorAll("dialog").forEach(s=>{s.querySelector(".close").onclick=()=>s.close(),s.addEventListener("click",e=>{if(e.target!==s)return;let t=s.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&s.close()})});vh=!1,xh=new Set,Da=[0,0],dn=null,kn=null,Zm=Gm(),v_=ve("#auto"),jS=ve("#tourStatus"),Jm=ve("#fly"),La=!1,sr=0,_h=1,fh=0,nd=0,Ia=.589,$m=.589,td=!1,io=0,di=null,qm=0,Km=0,jm=3,ns=1,ph=0,mh=0,dh=1,x_=matchMedia("(prefers-reduced-motion:reduce)").matches;window.snowView.bind(ro,zn);window.snowCompact&&(ve("#detailRow").hidden=!0);if(window.snowView.mobile&&!window.snowCompact){let s=Array.from(ve("#detail").children),e=t=>s.forEach((n,i)=>{let r=!!i===t;n.classList.toggle("sel",r),n.setAttribute("aria-pressed",String(r))});e(!!window.fixedHD),s.forEach((t,n)=>t.onclick=()=>{let i=!!n;if(!(!!window.fixedHD===i||!ei)){window.fixedHD=i,ei.setFixed(i),ei.draw(_h),e(i);{let r=new URL(location.href);i?r.searchParams.set("quality","full"):r.searchParams.delete("quality");try{history.replaceState(history.state,"",r)}catch{}}}})}v_.onclick=()=>{if(La){Ua(!1);return}sd(0,!1),sr=0,Ua(!0),zn("\u524D\u5F80\u9038\u592B\u56FE\u4E66\u9986 \xB7 \u79FB\u52A8\u6216\u62D6\u52A8\u5373\u53EF\u63A5\u624B",2800)};Jm.onclick=b_;ve("#help").onclick=()=>ve("#helpBox").showModal();ve("#restore").onclick=rd;ve("#hideUI").onclick=()=>{ve("#helpBox").close(),rd()};ve("#audio").onclick=async()=>{ve("#audio").disabled=!0;try{let s=await Zm.toggle();ve("#audio").innerHTML=no(s?"sound":"mute"),ve("#audio").title=s?"\u5173\u95ED\u73AF\u5883\u97F3":"\u6253\u5F00\u73AF\u5883\u97F3",ve("#audio").setAttribute("aria-label",ve("#audio").title),zn(s?"\u5DF2\u5F00\u542F\u98CE\u58F0\u4E0E\u811A\u6B65\u58F0":"\u73AF\u5883\u97F3\u5DF2\u5173\u95ED",1300)}catch{zn("\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u73AF\u5883\u97F3")}finally{ve("#audio").disabled=!1}};S_=window.snowView.toggleFull;ve("#full").onclick=S_;document.addEventListener("fullscreenchange",e0);document.addEventListener("webkitfullscreenchange",e0);e0();ve("#photo").onclick=w_;ve("#weather").onclick=()=>Mh(ve("#climate").hidden);document.addEventListener("pointerdown",s=>{s.target.closest("#climate,#weather")||Mh(!1)});for(let s of["level","time"]){let e=ve("#"+s);Array.from(e.children).forEach((t,n)=>t.onclick=()=>{e.querySelector(".sel").classList.remove("sel"),t.classList.add("sel"),s==="level"?(jm=n,ei.density(n),ve("#skytitle").textContent=t.textContent):$m=[.035,.589,.98][n]})}window.addEventListener("blur",ro);document.addEventListener("visibilitychange",()=>{ro(),Km=0});QS=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowRight","ArrowLeft"];window.addEventListener("keydown",s=>{if(!vh||s.ctrlKey||s.metaKey||s.altKey)return;let e=s.code;if(so()){so().id==="album"&&(e==="ArrowLeft"&&gh(Rs-1),e==="ArrowRight"&&gh(Rs+1)),so().id==="maps"&&e==="KeyM"&&so().close();return}if(QS.includes(e)&&(yh(),s.preventDefault(),xh.add(e)),(e==="ShiftLeft"||e==="ShiftRight")&&xh.add(e),!s.repeat){if(e==="KeyG"){T_();return}if(e==="KeyM"&&(id(),od.mapView()),e==="KeyV"&&b_(),e==="KeyH"&&(rr()?id():rd()),e==="KeyP"&&w_(),e==="KeyF"&&S_(),e==="KeyC"&&Fa(),e==="Escape"){if(rr()){id();return}Mh(!1),La&&Ua(!1),Ps.hidden&&rd()}}});window.addEventListener("keyup",s=>xh.delete(s.code));rr=()=>document.pointerLockElement===Vn;Ym=!1;document.addEventListener("pointerlockchange",()=>{ro(),rr()?(Ym=!Ps.hidden,Ps.hidden=!0,ve("#restore").hidden=!0,zn("\u79FB\u52A8\u9F20\u6807\u73AF\u987E \xB7 W A S D \u884C\u8D70 \xB7 Esc \u9000\u51FA",2e3)):(Ym&&(Ps.hidden=!1),ve("#restore").hidden=!Ps.hidden,Ym=!1,ve("#notice").hidden=!0)});document.addEventListener("pointerlockerror",()=>zn("\u8BF7\u6309\u4F4F\u5DE6\u952E\u62D6\u52A8\u73AF\u987E\uFF0C\u6216\u91CD\u65B0\u6309 G"));document.addEventListener("mousemove",s=>{rr()&&vh&&!so()&&E_(s.movementX,s.movementY,.00232)});Vn.onpointerdown=s=>{if(!(s.button!==0||!vh||rr())){if(dn){if(s.pointerType!=="touch"||kn||dn.id===s.pointerId)return;kn={id:s.pointerId,x:s.clientX,y:s.clientY,span:Math.max(5,Math.hypot(dn.x-s.clientX,dn.y-s.clientY)),zoom:Te.zoom,alt:Te.alt},Vn.setPointerCapture(s.pointerId),di=null;return}dn={id:s.pointerId,x:s.clientX,y:s.clientY},Vn.setPointerCapture(s.pointerId)}};Vn.onpointermove=s=>{if(!(!dn||rr())){if(kn){let e=dn.id===s.pointerId?dn:kn.id===s.pointerId?kn:null;if(!e)return;e.x=s.clientX,e.y=s.clientY;let t=Math.max(.15,Math.hypot(kn.x-dn.x,kn.y-dn.y)/kn.span);Te.fly?Te.alt=at(kn.alt/t,48,280):ns=at(kn.zoom*t,.86,3.07);return}dn.id===s.pointerId&&(E_(s.clientX-dn.x,s.clientY-dn.y,s.pointerType==="touch"?.0057:.0037),dn.x=s.clientX,dn.y=s.clientY)}};Vn.onlostpointercapture=s=>{kn?.id===s.pointerId&&(kn=null),dn?.id===s.pointerId&&(dn=kn,kn=null)};ve("#lookToggle").onclick=()=>{ve("#helpBox").close(),T_()};Vn.addEventListener("wheel",s=>{!vh||so()||(s.preventDefault(),Te.fly?Te.alt=at(Te.alt+s.deltaY*.16,48,280):(di=null,ns=at(ns*Math.exp(-s.deltaY*.00129),.86,3.07)))},{passive:!1});Vn.ondblclick=Fa;ve("#speed").onclick=()=>{dh=dh===1?.5:dh===.5?2:1,ve("#speed").textContent=dh+"\xD7"};Na=ve("#stick");Na.onpointerdown=s=>{yh(),Na.setPointerCapture(s.pointerId),A_(s)};Na.onpointermove=s=>{Na.hasPointerCapture(s.pointerId)&&A_(s)};Na.onlostpointercapture=()=>{Da=[0,0],ve("#stick div").style.transform=""};ir=(...s)=>+s.some(e=>xh.has(e));requestAnimationFrame(()=>requestAnimationFrame(ew))});Le();var bh=vt,D_=new URLSearchParams(location.search).get("quality"),Sh=D_==="lite",i0=bh.first,P_=Sh?bh.compact:bh.parts,n0=document.getElementById("quality-state");n0.textContent="\u6B63\u5728\u8865\u5145\u7EC6\u8282\u3000";var nw=i0.reduce((s,e)=>s+e.size,0),t0=new Array(i0.length).fill(0),Oa=document.getElementById("loading"),ad=Oa.querySelector("p"),I_=document.getElementById("retry"),L_=document.getElementById("resolution");window.snowCompact=Sh;window.fixedHD=D_==="full";window.localMedia=bh.sounds;window.photoSources=bh.album;L_.href=Sh?"?quality=full":"?quality=lite";L_.textContent=Sh?"\u5207\u6362\u5230\u9AD8\u6E05\u7248":"\u5207\u6362\u5230\u8F7B\u91CF\u7248";function U_(s,e){if(e<t0[s])return;t0[s]=e;let t=t0.reduce((r,o)=>r+o,0),n=Math.floor(t/nw*100),i=n===100?"\u6B63\u5728\u5E03\u7F6E\u6821\u56ED\u96EA\u666F":"\u6B63\u5728\u52A0\u8F7D\u96EA\u666F\u3000"+n+"%";Oa.style.setProperty("--done",n+"%"),i!==ad.textContent&&(ad.textContent=i)}async function N_(s,e,t){let n=!!t,i=new Set;for(let r=0;;r++){let l=function(){clearTimeout(a),a=setTimeout(()=>o.abort(),n?52e3:3e4)},o=new AbortController,a;l();try{let g=function(p){if(h+=p.byteLength,h>s.size)throw new Error("\u6587\u4EF6\u5927\u5C0F\u4E0D\u7B26");n||U_(e,h);for(let v=0;v<p.byteLength;){let[_,y]=s.entries[u],w=Math.min(p.byteLength,v+y-f);if(i.has(_)||d.push(p.subarray(v,w)),f+=w-v,v=w,!(f<y)){if(!i.has(_)){let T=new Blob(d,{type:"image/webp"});n?x=x.then(async()=>{try{await t([[_,T]]),i.add(_)}catch{}}):m.push([_,T])}u++,f=0,d=[]}}},c=await fetch(s.url,{signal:o.signal,cache:r?"reload":"force-cache",priority:n?"low":"high"});if(!c.ok)throw new Error("\u4E0B\u8F7D\u5931\u8D25");let h=0,u=0,f=0,d=[],m=[],x=Promise.resolve();try{if(c.body?.getReader){let p=c.body.getReader();for(;;){let{done:v,value:_}=await p.read();if(v)break;l(),g(_)}}else g(new Uint8Array(await c.arrayBuffer()))}finally{clearTimeout(a),await x}if(h!==s.size||u!==s.entries.length||n&&i.size!==u)throw new Error("\u6587\u4EF6\u4E0D\u5B8C\u6574");for(let[p,v]of m)localMedia[p]=URL.createObjectURL(v);return}catch(c){if(clearTimeout(a),o.abort(),r>=(n?1:2))throw c;await new Promise(h=>setTimeout(h,650*(r+1)))}}}async function iw(){let{refineMaps:s}=await Promise.resolve().then(()=>(Hf(),Gg)),e=["asphalt_snow_diff","twig","branches","tendrils","snow_01_nor_gl"],t=a=>e.indexOf(a.entries[0][0]),n=[...P_].sort((a,l)=>t(a)-t(l)),i=0;async function r(){for(;n.length;){let a=n.shift();try{await N_(a,0,s),i++}catch{}}}await Promise.all([r(),r()]);let o=i===P_.length;n0.textContent=o?Sh?"\u8F7B\u91CF\u753B\u8D28\u3000":"\u9AD8\u6E05\u753B\u8D28\u3000":"\u90E8\u5206\u7EC6\u8282\u672A\u8F7D\u5165\u3000",n0.dataset.ready=o?"complete":"reduced"}window.addEventListener("campus-ready",iw,{once:!0});async function sw(){I_.href=location.href,I_.onclick=s=>{s.preventDefault(),location.reload()},document.getElementById("world").addEventListener("webglcontextlost",()=>{Oa.hidden=!1,Oa.style.opacity="1",Oa.classList.add("unavailable"),ad.textContent="\u56FE\u5F62\u8D44\u6E90\u4E0D\u8DB3\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165\u6216\u5C1D\u8BD5\u8F7B\u91CF\u7248"});try{if(window.WebGL2RenderingContext){if(U_(0,0),(await Promise.allSettled(i0.map((e,t)=>N_(e,t)))).some(e=>e.status==="rejected"))throw new Error("\u6821\u56ED\u7D20\u6750\u672A\u52A0\u8F7D\u5B8C\u6210\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5");await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)))}await Promise.resolve().then(()=>(R_(),tw))}catch(s){Oa.classList.add("unavailable"),ad.textContent=s.message.includes("\u6821\u56ED\u7D20\u6750")?s.message:"\u6682\u65F6\u65E0\u6CD5\u542F\u52A8\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165"}}sw();})();
