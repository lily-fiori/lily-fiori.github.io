import{n as e,r as t,t as n}from"./three.module-Cryd0F0r.js";import{$ as r,A as i,C as a,F as o,H as s,I as c,J as l,Mn as u,On as d,Q as f,R as p,T as m,V as h,W as g,a as _,at as v,b as y,bn as b,cn as x,ct as ee,dn as S,dt as te,en as ne,et as C,ft as re,i as w,kn as T,nn as ie,nt as E,pn as D,r as ae,s as O,st as k,u as A,un as j,v as oe,w as se,wn as ce,y as le}from"./three.core-CY6ybwAq.js";import{n as ue,o as M}from"./index-HrbqlVxp.js";var de=class extends le{constructor(e){super(e),this.type=c}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t=t||1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},a=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},s=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=y.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=y.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=y.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=y.toHalfFloat(1)},l=new Uint8Array(e);l.pos=0;let u=r(l),d=u.width,f=u.height,p=a(l.subarray(l.pos),d,f),m,_,v;switch(this.type){case i:v=p.length/4;let e=new Float32Array(v*4);for(let t=0;t<v;t++)o(p,t*4,e,t*4);m=e,_=i;break;case c:v=p.length/4;let t=new Uint16Array(v*4);for(let e=0;e<v;e++)s(p,e*4,t,e*4);m=t,_=c;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:d,height:f,data:m,header:u.string,gamma:u.gamma,exposure:u.exposure,type:_,colorSpace:g,minFilter:h,magFilter:h,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},fe=class extends j{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new ae;e.deleteAttribute(`uv`);let t=new C({side:1}),n=new C,r=new te(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new l(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new p(e,n,6),o=new v;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new l(e,N(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new l(e,N(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new l(e,N(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new l(e,N(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new l(e,N(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let m=new l(e,N(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function N(e){return new f({color:0,emissive:0xffffff,emissiveIntensity:e})}var pe=`
uniform float uMode;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uThroat;
uniform vec3 uFlush;
uniform vec3 uEdge;
uniform vec3 uSpot;
uniform vec3 uBack;
uniform float uFlushAmt;
uniform float uSpots;
uniform float uSpotSize;
uniform float uSpotZone;
uniform float uPapillae;
uniform float uVeins;
uniform float uEdgeAmt;
uniform float uTipAmt;
uniform float uBackStripe;
varying vec2 vUv;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
// x: distance to nearest feature, y: cell id
vec2 cellular(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float md = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y));
    vec2 r = g + hash22(i + g) - f;
    float d = dot(r, r);
    if (d < md) { md = d; id = hash12(i + g + 17.7); }
  }
  return vec2(sqrt(md), id);
}

void main() {
  float region = floor(vUv.y * 4.0);
  float local = fract(vUv.y * 4.0);
  bool inner = region >= 2.0;
  bool back = mod(region, 2.0) > 0.5;
  float u = vUv.x;
  float v = clamp((local - 0.03) / 0.94, 0.0, 1.0) * 2.0 - 1.0;
  float av = abs(v);
  float seed = region * 3.7;
  // roughly physical pattern space (an 11 cm tepal, 2-2.5 cm half width)
  vec2 pc = vec2(u * 11.0, v * (inner ? 2.4 : 1.7));

  // ---------------- colour
  vec3 col = uBase;
  col = mix(col, uTip, smoothstep(0.45, 1.0, u) * uTipAmt);
  float edgeBand = smoothstep(0.5, 0.92, av + 0.12 * vnoise(pc * vec2(1.2, 3.0) + seed)) + smoothstep(0.86, 1.0, u) * 0.7;
  col = mix(col, uEdge, clamp(edgeBand, 0.0, 1.0) * uEdgeAmt);

  // central flush, feathered along the veins
  float fw = 0.3 + 0.08 * sin(u * 9.0 + seed);
  float feather = 0.65 + 0.35 * vnoise(vec2(v * 22.0, u * 5.0) + seed);
  float flush = exp(-pow(v / fw, 2.0)) * smoothstep(0.06, 0.28, u) * (1.0 - smoothstep(0.55, 0.95, u));
  col = mix(col, uFlush, clamp(flush * feather * uFlushAmt, 0.0, 1.0));

  // throat and nectary furrow
  float throat = 1.0 - smoothstep(0.0, 0.28, u);
  float nect = exp(-pow(v / 0.15, 2.0)) * (1.0 - smoothstep(0.04, 0.48, u)) * (inner ? 1.0 : 0.55);
  col = mix(col, uThroat, clamp(throat * throat * 0.95 + nect * 0.85, 0.0, 1.0));

  // veins: fine, slightly irregular lines that fan out
  float vk = v * 13.0 + 0.6 * vnoise(vec2(u * 3.0, v * 4.0) + seed);
  float vd = abs(fract(vk) - 0.5);
  float vein = (1.0 - smoothstep(0.02, 0.07, vd)) * smoothstep(0.04, 0.2, u) * (1.0 - smoothstep(0.75, 1.0, u));
  vein *= step(0.3, hash12(vec2(floor(vk), seed)));
  col *= 1.0 - vein * uVeins * 0.1;

  // spots: dense and large near the throat, thinning out towards the zone end
  vec2 sp = vec2(pc.x * 0.8, pc.y) / max(uSpotSize, 0.3) * 1.6 + seed * 5.0;
  vec2 cs = cellular(sp);
  float zone = smoothstep(0.05, 0.12, u) * (1.0 - smoothstep(uSpotZone * 0.55, uSpotZone, u)) * (1.0 - smoothstep(0.62, 0.92, av));
  float prob = uSpots * zone;
  float present = step(1.0 - prob, fract(cs.y * 7.31));
  float rad = mix(0.12, 0.3, fract(cs.y * 13.7)) * mix(1.0, 0.6, smoothstep(0.1, uSpotZone, u));
  float spot = (1.0 - smoothstep(rad - 0.03, rad + 0.03, cs.x)) * present;
  if (back) spot *= 0.12;
  col = mix(col, uSpot, spot);

  // papillae: small raised bumps around the furrow (coloured like the spots in spotted forms)
  vec2 cp = cellular(vec2(pc.x * 3.6, pc.y * 4.2) + seed * 9.0);
  float papZone = (1.0 - smoothstep(0.05, 0.38, u)) * (1.0 - smoothstep(0.35, 0.85, av));
  float pap = (1.0 - smoothstep(0.0, 0.36, cp.x)) * papZone * uPapillae * (back ? 0.0 : 1.0);
  vec3 papCol = mix(col * 1.04, uSpot, uSpots > 0.05 ? 0.55 : 0.12);
  col = mix(col, papCol, clamp(pap * 1.4, 0.0, 1.0));

  // back (abaxial) side: duller, greener midrib, optional wine stripe (L. regale)
  if (back) {
    col = mix(col, uBack, 0.75);
    float rib = exp(-pow(v / 0.12, 2.0));
    col = mix(col, uThroat * 0.85, rib * (1.0 - smoothstep(0.2, 0.9, u)) * 0.6);
    col = mix(col, uFlush, rib * uBackStripe * smoothstep(0.02, 0.2, u) * (1.0 - smoothstep(0.7, 1.0, u)));
  }

  if (uMode < 0.5) {
    gl_FragColor = vec4(col, 1.0);
  } else {
    float height = clamp(pap * 0.95 + spot * 0.25 + vein * 0.18 * uVeins + 0.04 * vnoise(pc * 6.0), 0.0, 1.0);
    float rough = clamp(0.36 + pap * 0.28 + spot * 0.08 + 0.06 * vnoise(pc * 9.0), 0.0, 1.0);
    float thin = clamp(1.0 - 0.45 * throat - 0.3 * exp(-v * v / 0.02) * (1.0 - u) + 0.25 * smoothstep(0.7, 1.0, av), 0.15, 1.0);
    gl_FragColor = vec4(height, rough, thin, 1.0);
  }
}
`,me=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,P=class{constructor(e,t=1024){this.renderer=e;let n=n=>{let r=new u(t,t,{type:b,depthBuffer:!1,generateMipmaps:!0});return r.texture.minFilter=s,r.texture.magFilter=h,r.texture.colorSpace=n?x:``,r.texture.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),r};this.albedoRT=n(!0),this.detailRT=n(!1);let r=()=>({value:new T});this.mat=new S({uniforms:{uMode:{value:0},uBase:r(),uTip:r(),uThroat:r(),uFlush:r(),uEdge:r(),uSpot:r(),uBack:r(),uFlushAmt:{value:0},uSpots:{value:0},uSpotSize:{value:1},uSpotZone:{value:.5},uPapillae:{value:.5},uVeins:{value:.4},uEdgeAmt:{value:0},uTipAmt:{value:0},uBackStripe:{value:0}},vertexShader:me,fragmentShader:pe,depthTest:!1,depthWrite:!1});let i=new _;i.setAttribute(`position`,new w(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.mesh=new l(i,this.mat),this.mesh.frustumCulled=!1,this.scene=new j,this.scene.add(this.mesh),this.cam=new k(-1,1,1,-1,0,1)}get albedo(){return this.albedoRT.texture}get detail(){return this.detailRT.texture}bake(e){let t=this.mat.uniforms,n=e.colors,r=(e,n)=>t[e].value.set(n[0],n[1],n[2]);r(`uBase`,n.base),r(`uTip`,n.tip),r(`uThroat`,n.throat),r(`uFlush`,n.flush),r(`uEdge`,n.edge),r(`uSpot`,n.spot),r(`uBack`,n.back);let i=e.pattern;t.uFlushAmt.value=i.flush,t.uSpots.value=i.spots,t.uSpotSize.value=i.spotSize,t.uSpotZone.value=i.spotZone,t.uPapillae.value=i.papillae,t.uVeins.value=i.veins,t.uEdgeAmt.value=i.edge,t.uTipAmt.value=i.tip,t.uBackStripe.value=i.backStripe||0;let a=this.renderer,o=a.getRenderTarget();t.uMode.value=0,a.setRenderTarget(this.albedoRT),a.render(this.scene,this.cam),t.uMode.value=1,a.setRenderTarget(this.detailRT),a.render(this.scene,this.cam),a.setRenderTarget(o)}dispose(){this.albedoRT.dispose(),this.detailRT.dispose(),this.mat.dispose(),this.mesh.geometry.dispose()}},he=`"IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`,ge=".,'`:;~^=+<>!i?*c{}[]xoz%s#&$8@BMW",_e=[`|`,`/`,`-`,`\\`];async function F({size:e=48}={}){try{var t;await Promise.race([(t=document.fonts)==null?void 0:t.load(`400 ${e}px "IBM Plex Mono"`),new Promise(e=>setTimeout(e,1500))])}catch{}let n=Math.ceil(e*.62),r=Math.ceil(e*1.12),i=document.createElement(`canvas`);i.width=16*n,i.height=6*r;let a=i.getContext(`2d`,{willReadFrequently:!0});a.fillStyle=`#000`,a.fillRect(0,0,i.width,i.height),a.fillStyle=`#fff`,a.font=`400 ${e}px ${he}`,a.textAlign=`center`,a.textBaseline=`middle`;for(let t=0;t<95;t++){let i=t%16*n+n/2,o=Math.floor(t/16)*r+r/2+e*.02;a.fillText(String.fromCharCode(32+t),i,o)}let o=a.getImageData(0,0,i.width,i.height).data,c=new Float32Array(95);for(let e=0;e<95;e++){let t=e%16*n,a=Math.floor(e/16)*r,s=0;for(let e=a;e<a+r;e++)for(let r=t;r<t+n;r++)s+=o[(e*i.width+r)*4];c[e]=s/(255*n*r)}let l=[...new Set(ge)].map(e=>e.charCodeAt(0)-32).filter(e=>e>0&&e<95),u=Math.min(...l.map(e=>c[e])),d=Math.max(...l.map(e=>c[e])),f=Array(48);for(let e=0;e<16;e++){let t=u+(d-u)*(e/15)**1.15,n=[...l].sort((e,n)=>Math.abs(c[e]-t)-Math.abs(c[n]-t)).slice(0,3);for(let t=0;t<3;t++)f[e*3+t]=n[t%n.length]}let p=_e.map(e=>e.charCodeAt(0)-32),m=new O(i);return m.colorSpace=``,m.minFilter=s,m.magFilter=h,m.generateMipmaps=!0,m.needsUpdate=!0,{texture:m,coverage:c,ramp:f,edges:p,rampText:f.filter((e,t)=>t%3==0).map(e=>String.fromCharCode(32+e)).join(``),dispose:()=>m.dispose()}}var ve=`// Plant — stem, inflorescence (raceme with pedicels and bracts), leaves (scattered or whorled),\r
// bulbils, and the placement of every flower. Plant space: Y up, the viewer looks from +Z.\r
// Geometry is rebuilt only while growing or when the species changes; sway is a root matrix.\r
\r
import { GeoBuffer } from './GeoBuffer.js';\r
import { Flower } from './Flower.js';\r
import { CM } from './params.js';\r
import { TAU, clamp, lerp, smoothstep, easeOutCubic, mulberry32 } from '../utils/math.js';\r
\r
export const ROOT_Y = -0.6;\r
const MAX_LEAVES = 40;\r
const MAX_FLOWERS = 8;\r
const STEM_TOP = 2.0; // height of the lowest (hero) flower node\r
const FRONT = [0, 2.45, -2.0, 1.15, -1.05, 2.9, -2.75, 0.55]; // pedicel azimuths, hero faces the viewer\r
\r
const RES = {\r
  high: { stem: [72, 12], ped: [16, 8], leaf: [18, 6], bulbil: [5, 8] },\r
  mid: { stem: [56, 10], ped: [12, 6], leaf: [14, 5], bulbil: [4, 6] },\r
  low: { stem: [40, 8], ped: [10, 5], leaf: [10, 4], bulbil: [3, 5] },\r
  flat: { stem: [24, 6], ped: [6, 4], leaf: [7, 3], bulbil: [3, 4] },\r
};\r
\r
const v3 = () => [0, 0, 0];\r
const norm = (a) => {\r
  const l = Math.hypot(a[0], a[1], a[2]) || 1;\r
  a[0] /= l; a[1] /= l; a[2] /= l;\r
  return a;\r
};\r
const cross = (a, b, o) => {\r
  o[0] = a[1] * b[2] - a[2] * b[1];\r
  o[1] = a[2] * b[0] - a[0] * b[2];\r
  o[2] = a[0] * b[1] - a[1] * b[0];\r
  return o;\r
};\r
\r
export class Plant {\r
  constructor(tier = 'high') {\r
    this.tier = tier;\r
    const R = (this.res = RES[tier] || RES.high);\r
    this.stem = new GeoBuffer();\r
    this.stemGrid = this.stem.addGrid(R.stem[0], R.stem[1], true);\r
    this.pedGrids = [];\r
    for (let i = 0; i < MAX_FLOWERS; i++) this.pedGrids.push(this.stem.addGrid(R.ped[0], R.ped[1], true));\r
    this.stem.finalize();\r
\r
    this.leaves = new GeoBuffer();\r
    this.leafGrids = [];\r
    for (let i = 0; i < MAX_LEAVES + MAX_FLOWERS; i++) this.leafGrids.push(this.leaves.addGrid(R.leaf[0], R.leaf[1]));\r
    this.leaves.finalize();\r
\r
    this.bulbils = new GeoBuffer();\r
    this.bulbilGrids = [];\r
    for (let i = 0; i < MAX_LEAVES; i++) this.bulbilGrids.push(this.bulbils.addGrid(R.bulbil[0], R.bulbil[1], true));\r
    this.bulbils.finalize();\r
\r
    this.flowers = [];\r
    for (let i = 0; i < MAX_FLOWERS; i++) {\r
      const res = tier === 'flat' ? 'flat' : i === 0 ? (tier === 'high' ? 'hero' : tier === 'mid' ? 'mid' : 'low') : tier === 'high' ? 'mid' : 'low';\r
      this.flowers.push(new Flower(res, 6, i + 1));\r
    }\r
    this.P = null;\r
    this.version = 0;\r
    this._c = v3();\r
    this._t = v3();\r
    this._pts = new Float32Array(80 * 3);\r
    this._rad = new Float32Array(80);\r
    this.heroCenter = [0, STEM_TOP, 0.5];\r
    this.heroAxis = [0, 0, 1];\r
    this.heroSize = 0.66;\r
    this.bounds = { min: [-1, ROOT_Y, -1], max: [1, 3, 1] };\r
  }\r
\r
  // ---------------------------------------------------------------------------- configure\r
  configure(P) {\r
    this.P = P;\r
    this.version++;\r
    const rnd = mulberry32(31);\r
    const jit = (a) => (rnd() * 2 - 1) * a;\r
    const N = P.flowers;\r
    const spacing = P.pedicel * 0.55 + P.L * 0.25;\r
    this.topY = STEM_TOP + (N - 1) * spacing + P.L * 0.35;\r
    // the living code on the stem and pedicels runs in 10 cm units along them (glyphs keep their size)\r
    const uvs = this.stem.uv;\r
    const along = (g, k) => {\r
      for (let i = 0; i <= g.nu; i++) for (let j = 0; j <= g.nv; j++) uvs[(g.start + i * (g.nv + 1) + j) * 2] = (i / g.nu) * k;\r
    };\r
    along(this.stemGrid, (this.topY - ROOT_Y) / CM / 10);\r
    for (const g of this.pedGrids) along(g, P.pedicel / CM / 10);\r
    this.nodes = [];\r
    for (let i = 0; i < N; i++) {\r
      const y = STEM_TOP + i * spacing;\r
      this.nodes.push({ s: (y - ROOT_Y) / (this.topY - ROOT_Y), az: FRONT[i % FRONT.length] + jit(0.15) });\r
    }\r
    // leaves: on the visible stem below the inflorescence, smaller towards the top\r
    const L = P.leaves;\r
    const sMin = (0.1 - ROOT_Y) / (this.topY - ROOT_Y);\r
    const sMax = (STEM_TOP - 0.15 - ROOT_Y) / (this.topY - ROOT_Y);\r
    this.leafSlots = [];\r
    if (L.arrangement === 'whorled') {\r
      const per = Math.max(3, Math.round(L.count / L.whorls));\r
      for (let w = 0; w < L.whorls; w++) {\r
        const s = lerp(sMin + 0.05, sMax - 0.08, L.whorls > 1 ? w / (L.whorls - 1) : 0.5);\r
        for (let k = 0; k < per && this.leafSlots.length < MAX_LEAVES; k++) {\r
          this.leafSlots.push({ s, az: (k / per) * TAU + w * 0.4, len: L.length * (1 + jit(0.08)), width: L.width * (1 + jit(0.1)), ang: 1.15 + jit(0.1), droop: 0.7 + jit(0.2), tint: 0.9 + rnd() * 0.15 });\r
        }\r
      }\r
      // a few scattered small leaves above the whorls, as in L. martagon\r
      for (let k = 0; k < 3 && this.leafSlots.length < MAX_LEAVES; k++) {\r
        const s = lerp(sMax - 0.02, sMax + 0.05, k / 2);\r
        this.leafSlots.push({ s, az: k * 2.4 + 0.6, len: L.length * 0.45, width: L.width * 0.4, ang: 0.7, droop: 0.5, tint: 0.95 });\r
      }\r
    } else {\r
      const n = Math.min(MAX_LEAVES, L.count);\r
      for (let k = 0; k < n; k++) {\r
        const t = n > 1 ? k / (n - 1) : 0;\r
        let az = 0.5 + k * 2.39996;\r
        // never point straight at (or away from) the viewer: such leaves read as blobs\r
        const z = Math.cos(az);\r
        if (Math.abs(z) > 0.82) az += Math.sign(Math.sin(az) || 1) * 0.7;\r
        this.leafSlots.push({\r
          s: lerp(sMin, sMax, Math.pow(t, 0.9)),\r
          az,\r
          len: L.length * lerp(1.05, 0.55, t) * (1 + jit(0.07)),\r
          width: L.width * lerp(1, 0.6, t) * (1 + jit(0.1)),\r
          ang: 0.5 + jit(0.12),\r
          droop: 0.9 + jit(0.25),\r
          tint: 0.9 + rnd() * 0.16,\r
        });\r
      }\r
    }\r
    // colours (static per species)\r
    const lc = P.colors.leaf;\r
    this.leafGrids.forEach((g, i) => {\r
      const t = this.leafSlots[i]?.tint ?? 1;\r
      this.leaves.setGridColor(g, [lc[0] * t, lc[1] * t, lc[2] * t]);\r
    });\r
    this.stem.setGridColor(this.stemGrid, P.colors.stem);\r
    this.pedGrids.forEach((g) => this.stem.setGridColor(g, P.colors.stem));\r
    this.bulbilGrids.forEach((g) => this.bulbils.setGridColor(g, [0.035, 0.012, 0.025]));\r
    for (const f of this.flowers) {\r
      f.paintCenter(P.colors);\r
      f.hidden = false; // re-check pedicel + bract on the next update\r
    }\r
    this._lastStem = -1;\r
  }\r
\r
  /** Stem centre line at s (0 = root, 1 = tip). */\r
  centerline(s, out) {\r
    const y = ROOT_Y + (this.topY - ROOT_Y) * s;\r
    const a = Math.max(0, (y - 0.1) / (this.topY - 0.1));\r
    out[0] = 0.04 * Math.sin(a * 2.2) - 0.03 * a;\r
    out[1] = y;\r
    out[2] = 0.025 * a;\r
    return out;\r
  }\r
\r
  tangent(s, out) {\r
    const a = this.centerline(Math.max(0, s - 0.003), [0, 0, 0]);\r
    const b = this.centerline(Math.min(1, s + 0.003), [0, 0, 0]);\r
    out[0] = b[0] - a[0];\r
    out[1] = b[1] - a[1];\r
    out[2] = b[2] - a[2];\r
    return norm(out);\r
  }\r
\r
  stemRadius(s) {\r
    return lerp(0.03, 0.017, s);\r
  }\r
\r
  // ---------------------------------------------------------------------------- update\r
  /**\r
   * st: { stem (0..1 growth), buds (0..1), bloom (0..1), mature (0..1) }\r
   * flex: per-tepal touch bend of the hero flower (Float32Array) or null\r
   * Returns true when any buffer changed this frame.\r
   */\r
  update(st, flex) {\r
    const P = this.P;\r
    let changed = false;\r
    const growKey = \`\${this.version}|\${st.stem.toFixed(4)}|\${st.buds.toFixed(4)}\`;\r
    if (growKey !== this._growKey) {\r
      this._growKey = growKey;\r
      this._writeStem(st.stem);\r
      this._writeLeaves(st.stem);\r
      changed = true;\r
    }\r
    // flowers + pedicels\r
    const N = P.flowers;\r
    for (let i = 0; i < MAX_FLOWERS; i++) {\r
      const f = this.flowers[i];\r
      if (i >= N) {\r
        f.visible = false;\r
        if (this._hideFlower(i, f)) changed = true;\r
        continue;\r
      }\r
      const node = this.nodes[i];\r
      const reached = smoothstep(node.s - 0.02, node.s + 0.01, st.stem);\r
      // buds: lower ones are older (bigger, open first)\r
      const rank = i / Math.max(1, N - 1);\r
      const budSize = st.buds * reached * lerp(1, 0.45, rank);\r
      const opens = i < P.open;\r
      const delay = i * 0.22;\r
      const o = opens ? clamp((st.bloom * (1 + delay) - delay) / 1, 0, 1.25) * (i === P.open - 1 && P.open > 1 ? 0.75 : 1) : 0;\r
      f.visible = budSize > 0.004;\r
      f.ripe = opens ? st.mature : st.mature * lerp(0.7, 0.2, rank);\r
      f.o = o;\r
      if (f.visible) {\r
        f.hidden = false;\r
        if (f.build(P, o, i === 0 ? flex : null, this.version)) changed = true;\r
        this._placeFlower(i, f, budSize);\r
      } else if (this._hideFlower(i, f)) changed = true;\r
    }\r
    if (changed) this.changed = true;\r
    return changed;\r
  }\r
\r
  /**\r
   * A flower that is not (yet) there also has no pedicel and no bract. Without this, a pose\r
   * computed earlier (e.g. the fully grown probe in FlowerController.setSpecies, or a species\r
   * with more flowers) would leave them floating in the air. Once per change, not every frame.\r
   */\r
  _hideFlower(i, f) {\r
    if (f.hidden) return false;\r
    f.hidden = true;\r
    this._collapse(this.stem, this.pedGrids[i]);\r
    this._collapse(this.leaves, this.leafGrids[MAX_LEAVES + i]);\r
    return true;\r
  }\r
\r
  // ---------------------------------------------------------------------------- stem\r
  _writeStem(g) {\r
    const grid = this.stemGrid;\r
    const Pos = this.stem.pos;\r
    const { nu, nv } = grid;\r
    const row = nv + 1;\r
    const c = this._c;\r
    const t = this._t;\r
    for (let i = 0; i <= nu; i++) {\r
      const s = (g * i) / nu;\r
      this.centerline(s, c);\r
      this.tangent(s, t);\r
      let bx = 0, by = t[2], bz = -t[1];\r
      const bl = Math.hypot(bx, by, bz) || 1;\r
      bx /= bl; by /= bl; bz /= bl;\r
      const nx = by * t[2] - bz * t[1], ny = bz * t[0] - bx * t[2], nz = bx * t[1] - by * t[0];\r
      const tip = Math.sqrt(clamp((g - s) / 0.02, 0, 1));\r
      const r = this.stemRadius(s) * Math.max(tip, 0.35);\r
      for (let j = 0; j <= nv; j++) {\r
        const th = (TAU * j) / nv;\r
        const cc = Math.cos(th), ss = Math.sin(th);\r
        const o = (grid.start + i * row + j) * 3;\r
        Pos[o] = c[0] + r * (cc * nx + ss * bx);\r
        Pos[o + 1] = c[1] + r * (cc * ny + ss * by);\r
        Pos[o + 2] = c[2] + r * (cc * nz + ss * bz);\r
      }\r
    }\r
    this.stem.computeNormals(grid);\r
  }\r
\r
  // ---------------------------------------------------------------------------- pedicel + flower frame\r
  _placeFlower(i, f, size) {\r
    const P = this.P;\r
    const node = this.nodes[i];\r
    const base = this.centerline(node.s, v3());\r
    const out = [Math.sin(node.az), 0, Math.cos(node.az)];\r
    // buds point upwards; the pedicel bends the flower into its RHS aspect while it opens\r
    const open = clamp(f.o, 0, 1);\r
    const elev = P.elevation + (1 - smoothstep(0.05, 0.75, open)) * (Math.PI / 2 - 0.35 - P.elevation) * 0.85;\r
    // flower axis from the RHS aspect\r
    const axis = norm([out[0] * Math.cos(elev), Math.sin(elev), out[2] * Math.cos(elev)]);\r
    // the pedicel grows out of the stem with its bud (it used to appear at 35 % of its length)\r
    const len = P.pedicel * lerp(0.35, 1, size) * smoothstep(0, 0.15, size);\r
    // nodding flowers hang from a longer, arched pedicel — blended, so a flower that nods while\r
    // it opens never jumps (this used to switch in one frame at elev = −0.5)\r
    const nod = smoothstep(-0.3, -0.7, elev);\r
    const reach = len * lerp(0.75, 0.85, nod);\r
    const rise = lerp(len * (0.25 + 0.35 * Math.max(0, Math.sin(elev))), len * 0.45, nod);\r
    const end = [base[0] + out[0] * reach, base[1] + rise, base[2] + out[2] * reach];\r
    // cubic Bézier: leaves the stem upwards, arrives along the flower axis\r
    const p1 = [base[0] + out[0] * len * 0.15, base[1] + len * 0.4, base[2] + out[2] * len * 0.15];\r
    const p2 = [end[0] - axis[0] * len * 0.38, end[1] - axis[1] * len * 0.38, end[2] - axis[2] * len * 0.38];\r
    const grid = this.pedGrids[i];\r
    const nu = grid.nu;\r
    const pts = this._pts;\r
    const rad = this._rad;\r
    for (let k = 0; k <= nu; k++) {\r
      const t = k / nu;\r
      const a = (1 - t) ** 3, b = 3 * (1 - t) ** 2 * t, c = 3 * (1 - t) * t * t, d = t ** 3;\r
      pts[k * 3] = a * base[0] + b * p1[0] + c * p2[0] + d * end[0];\r
      pts[k * 3 + 1] = a * base[1] + b * p1[1] + c * p2[1] + d * end[1];\r
      pts[k * 3 + 2] = a * base[2] + b * p1[2] + c * p2[2] + d * end[2];\r
      rad[k] = lerp(0.012, 0.009, t) * lerp(0.6, 1, size);\r
    }\r
    this._tube(this.stem, grid, pts, rad);\r
    // bract at the pedicel base\r
    const bi = MAX_LEAVES + i;\r
    this._leaf(bi, base, [0, 1, 0], node.az + 0.4, P.leaves.length * 0.35, P.leaves.width * 0.45, 0.35, 0.6, size, 0);\r
\r
    // flower frame: Y = axis, Z = the flower's upper side, X = Y x Z. Z is carried along the\r
    // pedicel's bend (it used to switch reference when |axis.y| passed 0.9, so a nodding lily spun\r
    // half a turn in one frame while opening). Steeply hanging species keep their final roll.\r
    const flip = Math.sin(P.elevation) < -0.9 ? -1 : 1;\r
    const se = Math.sin(elev) * flip, ce = Math.cos(elev) * flip;\r
    const Z = [-out[0] * se, ce, -out[2] * se];\r
    const X = cross(axis, Z, v3());\r
    const s = size;\r
    const m = f.matrix;\r
    m[0] = X[0] * s; m[1] = X[1] * s; m[2] = X[2] * s; m[3] = 0;\r
    m[4] = axis[0] * s; m[5] = axis[1] * s; m[6] = axis[2] * s; m[7] = 0;\r
    m[8] = Z[0] * s; m[9] = Z[1] * s; m[10] = Z[2] * s; m[11] = 0;\r
    m[12] = end[0]; m[13] = end[1]; m[14] = end[2]; m[15] = 1;\r
    f.axis = axis;\r
    f.origin = end;\r
    if (i === 0) {\r
      this.heroAxis = axis;\r
      const o = clamp(f.o, 0, 1);\r
      const lift = P.L * (0.18 + 0.12 * o) * size;\r
      this.heroCenter = [end[0] + axis[0] * lift, end[1] + axis[1] * lift, end[2] + axis[2] * lift];\r
      this.heroSize = P.L * size;\r
    }\r
  }\r
\r
  _tube(buf, grid, pts, rad) {\r
    const Pos = buf.pos;\r
    const { nu, nv } = grid;\r
    const row = nv + 1;\r
    let nx = 1, ny = 0, nz = 0;\r
    let tx = 0, ty = 1, tz = 0;\r
    for (let i = 0; i <= nu; i++) {\r
      const i0 = i > 0 ? i - 1 : 0;\r
      const i1 = i < nu ? i + 1 : nu;\r
      let dx = pts[i1 * 3] - pts[i0 * 3], dy = pts[i1 * 3 + 1] - pts[i0 * 3 + 1], dz = pts[i1 * 3 + 2] - pts[i0 * 3 + 2];\r
      const dl = Math.hypot(dx, dy, dz);\r
      if (dl > 1e-9) {\r
        tx = dx / dl; ty = dy / dl; tz = dz / dl;\r
      }\r
      const dt = nx * tx + ny * ty + nz * tz;\r
      nx -= tx * dt; ny -= ty * dt; nz -= tz * dt;\r
      let nl = Math.hypot(nx, ny, nz);\r
      if (nl < 1e-6) {\r
        nx = -tz; ny = 0; nz = tx;\r
        nl = Math.hypot(nx, ny, nz) || 1;\r
      }\r
      nx /= nl; ny /= nl; nz /= nl;\r
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;\r
      for (let j = 0; j <= nv; j++) {\r
        const th = (TAU * j) / nv;\r
        const c = Math.cos(th), s = Math.sin(th);\r
        const o = (grid.start + i * row + j) * 3;\r
        Pos[o] = pts[i * 3] + rad[i] * (c * nx + s * bx);\r
        Pos[o + 1] = pts[i * 3 + 1] + rad[i] * (c * ny + s * by);\r
        Pos[o + 2] = pts[i * 3 + 2] + rad[i] * (c * nz + s * bz);\r
      }\r
    }\r
    buf.computeNormals(grid);\r
  }\r
\r
  // ---------------------------------------------------------------------------- leaves\r
  _writeLeaves(stemGrowth) {\r
    const P = this.P;\r
    const c = v3();\r
    const t = v3();\r
    for (let i = 0; i < MAX_LEAVES; i++) {\r
      const slot = this.leafSlots[i];\r
      if (!slot) {\r
        this._collapse(this.leaves, this.leafGrids[i]);\r
        this._collapse(this.bulbils, this.bulbilGrids[i]);\r
        continue;\r
      }\r
      const g = easeOutCubic(clamp((stemGrowth - slot.s) / 0.1, 0, 1));\r
      this.centerline(Math.min(slot.s, stemGrowth), c);\r
      this.tangent(Math.min(slot.s, stemGrowth), t);\r
      this._leaf(i, c, t, slot.az, slot.len, slot.width, slot.ang, slot.droop, g, this.stemRadius(slot.s));\r
      if (P.bulbils && g > 0.05) {\r
        const r = 0.028 * g;\r
        const ox = Math.sin(slot.az) * (this.stemRadius(slot.s) + r * 0.9);\r
        const oz = Math.cos(slot.az) * (this.stemRadius(slot.s) + r * 0.9);\r
        this._bulbil(this.bulbilGrids[i], c[0] + ox, c[1] + r * 1.2, c[2] + oz, r);\r
      } else this._collapse(this.bulbils, this.bulbilGrids[i]);\r
    }\r
    if (!P.bulbils) for (const g of this.bulbilGrids) this._collapse(this.bulbils, g);\r
  }\r
\r
  _collapse(buf, grid) {\r
    const end = grid.start + (grid.nu + 1) * (grid.nv + 1);\r
    buf.pos.fill(0, grid.start * 3, end * 3);\r
  }\r
\r
  _bulbil(grid, cx, cy, cz, r) {\r
    const Pos = this.bulbils.pos;\r
    const N = this.bulbils.nrm;\r
    const { nu, nv } = grid;\r
    for (let i = 0; i <= nu; i++) {\r
      const th = (Math.PI * i) / nu;\r
      for (let j = 0; j <= nv; j++) {\r
        const ph = (TAU * j) / nv;\r
        const nx = Math.sin(th) * Math.cos(ph), ny = Math.cos(th), nz = Math.sin(th) * -Math.sin(ph);\r
        const o = (grid.start + i * (nv + 1) + j) * 3;\r
        Pos[o] = cx + nx * r;\r
        Pos[o + 1] = cy + ny * r * 1.25;\r
        Pos[o + 2] = cz + nz * r;\r
        N[o] = nx; N[o + 1] = ny; N[o + 2] = nz;\r
      }\r
    }\r
  }\r
\r
  /** One leaf (or bract) attached at point c on a stem with tangent t. */\r
  _leaf(idx, c, t, az, length, width, ang, droop, g, rStem) {\r
    const grid = this.leafGrids[idx];\r
    const Pos = this.leaves.pos;\r
    if (g <= 0.001) {\r
      this._collapse(this.leaves, grid);\r
      return;\r
    }\r
    const { nu, nv } = grid;\r
    const row = nv + 1;\r
    // frame: R outward (azimuth measured from +Z, the viewer), A along the stem, T = R x A\r
    const R = norm([Math.sin(az), 0, Math.cos(az)]);\r
    const dp = R[0] * t[0] + R[1] * t[1] + R[2] * t[2];\r
    R[0] -= t[0] * dp; R[1] -= t[1] * dp; R[2] -= t[2] * dp;\r
    norm(R);\r
    const A = t;\r
    const T = cross(R, A, v3());\r
    const ox = c[0] + R[0] * rStem * 0.8, oy = c[1] + R[1] * rStem * 0.8, oz = c[2] + R[2] * rStem * 0.8;\r
    const e = g;\r
    const len = length * lerp(0.08, 1, e);\r
    const fold = lerp(2.4, 0.28, e);\r
    const base = lerp(0.08, ang, e);\r
    let sr = 0, sa2 = 0, prev = base;\r
    for (let i = 0; i <= nu; i++) {\r
      const u = i / nu;\r
      const ph = base + droop * e * Math.pow(u, 1.7);\r
      if (i > 0) {\r
        const m = 0.5 * (ph + prev);\r
        sr += (Math.sin(m) * len) / nu;\r
        sa2 += (Math.cos(m) * len) / nu;\r
      }\r
      prev = ph;\r
      const nr = -Math.cos(ph), na = Math.sin(ph);\r
      const prof = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.62)), 0.85) + 0.1 * Math.pow(1 - u, 4);\r
      const hw = 0.5 * width * prof * lerp(0.25, 1, e);\r
      for (let j = 0; j <= nv; j++) {\r
        const v = -1 + (2 * j) / nv;\r
        const tt = v * hw;\r
        const off = fold * Math.abs(tt) + 1.1 * tt * tt;\r
        const lr = sr + nr * off;\r
        const la = sa2 + na * off;\r
        const o = (grid.start + i * row + j) * 3;\r
        Pos[o] = ox + R[0] * lr + A[0] * la + T[0] * tt;\r
        Pos[o + 1] = oy + R[1] * lr + A[1] * la + T[1] * tt;\r
        Pos[o + 2] = oz + R[2] * lr + A[2] * la + T[2] * tt;\r
      }\r
    }\r
    this.leaves.computeNormals(grid);\r
  }\r
}\r
`,ye=`// Flower — one lily bloom in its own local frame (receptacle at the origin, +Y = flower axis,
// +Z = "up" side of the flower). Geometry is rebuilt only when its state changes; motion is a
// matrix on the mesh. Anatomy:
//   • tepals (perigone): outer three narrower with a keel, inner three broader with a nectary
//     furrow flanked by papillose ridges; botanical outline (claw, widest point, acuminate tip),
//     cupping, recurving, tip hook, wavy margin, twist; bud -> open with the tips leading
//   • superior ovary with six grooves, curved style, three-lobed stigma
//   • six filaments (tapered, spreading, declinate) with versatile anthers (two pollen sacs)

import { GeoBuffer } from './GeoBuffer.js';
import { TAU, clamp, lerp, smoothstep, easeInOutSine, mulberry32 } from '../utils/math.js';

const RES = {
  hero: { tepal: [64, 24], fil: [14, 6], anther: [10, 12], style: [16, 8], ovary: [8, 24], lobe: [6, 10] },
  mid: { tepal: [40, 16], fil: [10, 5], anther: [8, 10], style: [12, 6], ovary: [6, 18], lobe: [5, 8] },
  low: { tepal: [26, 10], fil: [8, 4], anther: [6, 8], style: [8, 5], ovary: [4, 12], lobe: [4, 6] },
  flat: { tepal: [14, 6], fil: [5, 3], anther: [4, 6], style: [6, 3], ovary: [3, 8], lobe: [3, 4] },
};

export const ATLAS_ROWS = { outer: 0, inner: 0.5 }; // + 0.25 for the back (abaxial) side

function profile(u, T) {
  const m = T.widest;
  if (u < m) {
    const t = u / m;
    return T.claw + (1 - T.claw) * Math.pow(Math.sin((t * Math.PI) / 2), 1.5);
  }
  const t = (u - m) / (1 - m);
  return Math.pow(Math.max(0, Math.cos((t * Math.PI) / 2)), T.acute);
}

export class Flower {
  constructor(resKey = 'hero', tepalCount = 6, seed = 1) {
    this.resKey = resKey;
    const R = (this.res = RES[resKey] || RES.hero);
    this.n = tepalCount;
    const rnd = mulberry32(seed * 7919 + 13);
    const jit = (a) => (rnd() * 2 - 1) * a;
    this.jit = [];
    for (let k = 0; k < this.n; k++) {
      this.jit.push({
        alpha: jit(0.05),
        len: 1 + jit(0.03),
        width: 1 + jit(0.05),
        open: jit(0.05),
        curl: jit(0.08),
        phase: rnd() * TAU,
        twist: jit(1),
        mirror: rnd() < 0.5,
      });
    }

    // tepals
    this.tepals = new GeoBuffer();
    this.tepalGrids = [];
    for (let k = 0; k < this.n; k++) this.tepalGrids.push(this.tepals.addGrid(R.tepal[0], R.tepal[1]));
    this.tepals.finalize();
    this._atlasUV();

    // ovary, style, stigma lobes, filaments
    this.stalks = new GeoBuffer();
    this.ovaryGrid = this.stalks.addGrid(R.ovary[0], R.ovary[1], true);
    this.styleGrid = this.stalks.addGrid(R.style[0], R.style[1], true);
    this.lobeGrids = [0, 1, 2].map(() => this.stalks.addGrid(R.lobe[0], R.lobe[1], true));
    this.filGrids = [];
    for (let k = 0; k < this.n; k++) this.filGrids.push(this.stalks.addGrid(R.fil[0], R.fil[1], true));
    this.stalks.finalize();

    this.anthers = new GeoBuffer();
    this.antherGrids = [];
    for (let k = 0; k < this.n; k++) this.antherGrids.push(this.anthers.addGrid(R.anther[0], R.anther[1], true));
    this.anthers.finalize();

    this._pts = new Float32Array((Math.max(R.fil[0], R.style[0]) + 1) * 3);
    this._rad = new Float32Array(Math.max(R.fil[0], R.style[0]) + 1);
    this._trigCache = {};
    this.key = '';
    this.version = 0;
    this.matrix = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    this.ripe = 1;
    this.visible = true;
  }

  isOuter(k) {
    return this.n % 2 === 0 ? k % 2 === 0 : k < Math.ceil(this.n / 2);
  }

  _atlasUV() {
    const uv = this.tepals.uv;
    this.tepalGrids.forEach((g, k) => {
      const row = this.isOuter(k) ? ATLAS_ROWS.outer : ATLAS_ROWS.inner;
      const mirror = this.jit[k].mirror;
      for (let i = 0; i <= g.nu; i++) {
        for (let j = 0; j <= g.nv; j++) {
          const p = g.start + i * (g.nv + 1) + j;
          const v01 = mirror ? 1 - j / g.nv : j / g.nv;
          uv[p * 2] = 0.002 + (i / g.nu) * 0.996;
          uv[p * 2 + 1] = row + 0.25 * (0.03 + 0.94 * v01);
        }
      }
    });
  }

  _trig(nv) {
    let t = this._trigCache[nv];
    if (!t) {
      t = { c: new Float32Array(nv + 1), s: new Float32Array(nv + 1) };
      for (let j = 0; j <= nv; j++) {
        t.c[j] = Math.cos((TAU * j) / nv);
        t.s[j] = Math.sin((TAU * j) / nv);
      }
      this._trigCache[nv] = t;
    }
    return t;
  }

  /** Rebuild if anything changed. \`o\` = opening 0..1(+), \`flex\` = per-tepal touch bend. */
  build(P, o, flex, paramsVersion) {
    let key = \`\${paramsVersion}|\${o.toFixed(4)}\`;
    if (flex) for (let k = 0; k < this.n; k++) key += \`|\${flex[k].toFixed(3)}\`;
    if (key === this.key) return false;
    this.key = key;
    for (let k = 0; k < this.n; k++) this._tepal(k, this.isOuter(k) ? P.outer : P.inner, o, flex ? flex[k] : 0, P);
    this._center(P, o);
    this.version++;
    return true;
  }

  // ------------------------------------------------------------------------------ tepal
  _tepal(k, T, oRaw, flex, P) {
    const D = this.jit[k];
    const grid = this.tepalGrids[k];
    const Pos = this.tepals.pos;
    const { nu, nv } = grid;
    const row = nv + 1;
    const outer = this.isOuter(k);
    const alpha = Math.PI / 2 + (k * TAU) / this.n + D.alpha;
    const Rx = Math.cos(alpha), Rz = Math.sin(alpha);
    const Tx = -Math.sin(alpha), Tz = Math.cos(alpha);
    const Ls = T.length / 0.66; // all tuning constants were made for an 11 cm tepal
    const o = Math.max(0, oRaw);
    const len = T.length * D.len * lerp(0.86, 1, clamp(o, 0, 1));
    const width = T.width * D.width;
    const budA = outer ? 0.3 : 0.26;
    const budB = outer ? 0.71 : 0.61;
    let sr = (outer ? 0.034 : 0.026) * Ls;
    let sa = (outer ? 0.0 : 0.012) * Ls;
    let prev = 0;
    const twist = T.twist * D.twist;
    for (let i = 0; i <= nu; i++) {
      const u = i / nu;
      let ou = clamp((o - 0.35 * (1 - u)) / 0.65, 0, 1.3);
      const e = ou <= 1 ? easeInOutSine(ou) : 1 + (ou - 1) * 0.9;
      const ec = Math.min(e, 1);
      const phB = budA - budB * u;
      const phO =
        T.theta0 +
        D.open +
        (T.theta1 - T.theta0) * smoothstep(T.bendA, T.bendB, u) +
        (T.recurve + D.curl * 0.3) * Math.pow(smoothstep(0.5, 1, u), 1.3) +
        T.hook * Math.pow(smoothstep(0.84, 1, u), 2);
      const ph = phB + (phO - phB) * e + flex * Math.pow(u, 1.6) * 0.45;
      if (i > 0) {
        const m = 0.5 * (ph + prev);
        sr += (Math.sin(m) * len) / nu;
        sa += (Math.cos(m) * len) / nu;
        if (sr < 0.004 * Ls) sr = 0.004 * Ls;
      }
      prev = ph;
      const nr = -Math.cos(ph), na = Math.sin(ph);
      // trumpets: the tube behaves like the closed bud (tepals wrapped around each other),
      // only the mouth opens
      const tubeW = T.tube * (1 - smoothstep(T.bendA - 0.18, T.bendA + 0.1, u));
      const ecw = ec * (1 - tubeW);
      const hw = 0.5 * width * profile(u, T) * lerp(0.62, 1, ecw);
      const kB = 0.92 / Math.max(sr, 0.022 * Ls);
      const kO = (T.cup * (1 - u) * (1 - u) - T.reflex * u * u) / Ls;
      const kk = kB + (kO - kB) * ecw;
      const tw = twist * u * ec;
      const ctw = Math.cos(tw), stw = Math.sin(tw);
      const detail = 0.4 + 0.6 * ec;
      const waveAmt = T.wave * ec * smoothstep(0.2, 0.6, u);
      const baseZone = 1 - smoothstep(0.04, 0.5, u);
      for (let j = 0; j <= nv; j++) {
        const v = -1 + (2 * j) / nv;
        const av = Math.abs(v);
        const t = v * hw;
        let a1, a2;
        if (Math.abs(kk) < 1e-4) {
          a1 = t;
          a2 = 0.5 * kk * t * t;
        } else {
          const th = clamp(kk * t, -2.5, 2.5);
          a1 = Math.sin(th) / kk;
          a2 = (1 - Math.cos(th)) / kk;
        }
        const wave = waveAmt * Math.sin(u * T.waveFreq + D.phase + (v > 0 ? 1.9 : 0)) * av * av * av;
        const keel = -T.keel * Math.exp(-(v * v) / 0.0064) * (0.35 + 0.65 * (1 - u));
        const furrow = -T.furrow * Math.exp(-(v * v) / 0.012) * baseZone;
        const ridge = T.ridge * Math.exp(-Math.pow((av - 0.2) / 0.06, 2)) * (1 - smoothstep(0.04, 0.45, u));
        const off = a2 + wave + (keel + furrow + ridge) * detail;
        const lt = a1 * ctw - off * stw;
        const lo = a1 * stw + off * ctw;
        const lr = sr + nr * lo;
        const la = sa + na * lo;
        const q = (grid.start + i * row + j) * 3;
        Pos[q] = Rx * lr + Tx * lt;
        Pos[q + 1] = la;
        Pos[q + 2] = Rz * lr + Tz * lt;
      }
    }
    this.tepals.computeNormals(grid);
    void P;
  }

  // ------------------------------------------------------------------------------ centre
  _tube(grid, pts, rad, refx, refy, refz) {
    const Pos = this.stalks.pos;
    const { nu, nv } = grid;
    const row = nv + 1;
    const trig = this._trig(nv);
    let nx = refx, ny = refy, nz = refz;
    let tx = 0, ty = 1, tz = 0;
    for (let i = 0; i <= nu; i++) {
      const i0 = i > 0 ? i - 1 : 0;
      const i1 = i < nu ? i + 1 : nu;
      let dx = pts[i1 * 3] - pts[i0 * 3], dy = pts[i1 * 3 + 1] - pts[i0 * 3 + 1], dz = pts[i1 * 3 + 2] - pts[i0 * 3 + 2];
      const dl = Math.hypot(dx, dy, dz);
      if (dl > 1e-9) {
        tx = dx / dl; ty = dy / dl; tz = dz / dl;
      }
      const dt = nx * tx + ny * ty + nz * tz;
      nx -= tx * dt; ny -= ty * dt; nz -= tz * dt;
      let nl = Math.hypot(nx, ny, nz);
      if (nl < 1e-6) {
        nx = -tz; ny = 0; nz = tx;
        nl = Math.hypot(nx, ny, nz) || 1;
      }
      nx /= nl; ny /= nl; nz /= nl;
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
      const r = rad[i];
      for (let j = 0; j <= nv; j++) {
        const o = (grid.start + i * row + j) * 3;
        const c = trig.c[j], s = trig.s[j];
        Pos[o] = pts[i * 3] + r * (c * nx + s * bx);
        Pos[o + 1] = pts[i * 3 + 1] + r * (c * ny + s * by);
        Pos[o + 2] = pts[i * 3 + 2] + r * (c * nz + s * bz);
      }
    }
    this.stalks.computeNormals(grid);
  }

  _ellipsoid(buf, grid, cx, cy, cz, A, B, C, a, b, c, groove = 0) {
    const Pos = buf.pos;
    const N = buf.nrm;
    const { nu, nv } = grid;
    const row = nv + 1;
    const trig = this._trig(nv);
    for (let i = 0; i <= nu; i++) {
      const th = (Math.PI * i) / nu;
      const ct = Math.cos(th), st = Math.sin(th);
      for (let j = 0; j <= nv; j++) {
        const cp = trig.c[j], sp = -trig.s[j];
        // two pollen sacs: a shallow lengthwise groove on the B side
        const g = groove ? 1 - groove * Math.exp(-Math.pow((cp - 1) / 0.35, 2)) : 1;
        const o = (grid.start + i * row + j) * 3;
        Pos[o] = cx + A[0] * a * ct + (B[0] * b * cp * g + C[0] * c * sp) * st;
        Pos[o + 1] = cy + A[1] * a * ct + (B[1] * b * cp * g + C[1] * c * sp) * st;
        Pos[o + 2] = cz + A[2] * a * ct + (B[2] * b * cp * g + C[2] * c * sp) * st;
        let nx = (A[0] * ct) / a + ((B[0] * cp) / b + (C[0] * sp) / c) * st;
        let ny = (A[1] * ct) / a + ((B[1] * cp) / b + (C[1] * sp) / c) * st;
        let nz = (A[2] * ct) / a + ((B[2] * cp) / b + (C[2] * sp) / c) * st;
        const l = Math.hypot(nx, ny, nz) || 1;
        N[o] = nx / l; N[o + 1] = ny / l; N[o + 2] = nz / l;
      }
    }
  }

  _center(P, oRaw) {
    const L = P.L;
    const st = smoothstep(0.1, 0.85, clamp(oRaw, 0, 1)); // stamens emerge as the tepals part
    const pts = this._pts;
    const rad = this._rad;
    const Pos = this.stalks.pos;

    // ovary: six-grooved column
    {
      const g = this.ovaryGrid;
      const { nu, nv } = g;
      const h = 0.15 * L;
      const r0 = 0.05 * L;
      for (let i = 0; i <= nu; i++) {
        const u = i / nu;
        const y = 0.004 * L + u * h;
        const shape = 0.82 + 0.25 * Math.sin(Math.PI * Math.min(1, u * 1.15)) - 0.12 * u;
        for (let j = 0; j <= nv; j++) {
          const th = (TAU * j) / nv;
          const groove = 1 - 0.16 * Math.pow(0.5 + 0.5 * Math.cos(6 * th + Math.PI / 6), 3);
          const r = r0 * shape * groove;
          const o = (g.start + i * (nv + 1) + j) * 3;
          Pos[o] = Math.cos(th) * r;
          Pos[o + 1] = y;
          Pos[o + 2] = Math.sin(th) * r;
        }
      }
      this.stalks.computeNormals(g);
    }

    // style: rises from the ovary, declines towards the lower side, tip turns up
    const styleLen = P.style.length * lerp(0.45, 1, st);
    const base = 0.15 * L;
    let tipX = 0, tipY = 0, tipZ = 0, dY = 1, dZ = 0;
    {
      const g = this.styleGrid;
      const nu = g.nu;
      let y = base, z = 0, prevA = 0;
      for (let i = 0; i <= nu; i++) {
        const u = i / nu;
        const ang = P.style.decline * st * 1.6 * u - 0.45 * st * smoothstep(0.7, 1, u);
        if (i > 0) {
          const m = 0.5 * (ang + prevA);
          y += (Math.cos(m) * styleLen) / nu;
          z -= (Math.sin(m) * styleLen) / nu;
        }
        prevA = ang;
        pts[i * 3] = 0;
        pts[i * 3 + 1] = y;
        pts[i * 3 + 2] = z;
        rad[i] = L * lerp(0.016, 0.012, u);
        dY = Math.cos(ang);
        dZ = -Math.sin(ang);
      }
      tipY = y;
      tipZ = z;
      this._tube(g, pts, rad, 1, 0, 0);
    }

    // stigma: three swollen lobes
    {
      const s = L * 0.034 * lerp(0.6, 1, st);
      const A = [0, dY, dZ];
      for (let m = 0; m < 3; m++) {
        const ang = (m * TAU) / 3 + 0.4;
        const px = Math.cos(ang), pz = Math.sin(ang) * dY, py = -Math.sin(ang) * dZ;
        const B = [px, py, pz];
        const C = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]];
        this._ellipsoid(this.stalks, this.lobeGrids[m], tipX + px * s * 0.55, tipY + py * s * 0.55 + dY * s * 0.2, tipZ + pz * s * 0.55 + dZ * s * 0.2, A, B, C, s * 0.75, s * 0.7, s * 0.6);
      }
    }

    // filaments + anthers
    const S = P.stamen;
    for (let k = 0; k < this.n; k++) {
      const g = this.filGrids[k];
      const nu = g.nu;
      const alpha = Math.PI / 2 + (k * TAU) / this.n + this.jit[k].alpha + 0.09;
      const Rx = Math.cos(alpha), Rz = Math.sin(alpha);
      const len = S.filament * lerp(0.5, 1, st) * (this.isOuter(k) ? 1 : 0.96);
      let r = 0.042 * L, y = 0.018 * L, prevA = 0, zOff = 0;
      let lastA = 0;
      for (let i = 0; i <= nu; i++) {
        const u = i / nu;
        const ang = lerp(0.05, S.spread0, st) + lerp(0, S.spread1 - S.spread0, st) * Math.pow(u, 1.3) - 0.25 * st * smoothstep(0.75, 1, u);
        if (i > 0) {
          const m = 0.5 * (ang + prevA);
          r += (Math.sin(m) * len) / nu;
          y += (Math.cos(m) * len) / nu;
        }
        prevA = ang;
        lastA = ang;
        zOff = -S.decline * st * len * u * u; // stamens sweep towards the lower side
        pts[i * 3] = Rx * r;
        pts[i * 3 + 1] = y;
        pts[i * 3 + 2] = Rz * r + zOff;
        rad[i] = L * lerp(0.0085, 0.0045, u);
      }
      this._tube(g, pts, rad, 0, 1, 0);

      // versatile anther: lies across the filament tip
      const dR = Math.sin(lastA), dA = Math.cos(lastA);
      const fx = Rx * dR, fy = dA, fz = Rz * dR;
      let lx = -Rz, ly = 0, lz = Rx; // tangential
      lx += fx * 0.3; ly += fy * 0.3; lz += fz * 0.3;
      const ll = Math.hypot(lx, ly, lz);
      lx /= ll; ly /= ll; lz /= ll;
      // B: points away from the flower centre, orthogonal to L
      let bx = Rx, by = 0.2, bz = Rz;
      const dp = bx * lx + by * ly + bz * lz;
      bx -= lx * dp; by -= ly * dp; bz -= lz * dp;
      const bl = Math.hypot(bx, by, bz) || 1;
      bx /= bl; by /= bl; bz /= bl;
      const cx = ly * bz - lz * by, cy = lz * bx - lx * bz, cz = lx * by - ly * bx;
      const al = S.anther * lerp(0.55, 1, st);
      const tip = nu * 3;
      this._ellipsoid(
        this.anthers,
        this.antherGrids[k],
        pts[tip] + fx * al * 0.06,
        pts[tip + 1] + fy * al * 0.06,
        pts[tip + 2] + fz * al * 0.06,
        [lx, ly, lz],
        [bx, by, bz],
        [cx, cy, cz],
        al * 0.5,
        al * 0.11,
        al * 0.14,
        0.28,
      );
    }
  }

  /** Vertex colours of the centre parts (only when the species changes). */
  paintCenter(colors) {
    const set = (buf, g, c) => buf.setGridColor(g, c);
    const ov = colors.style.map((x, i) => x * 0.55 + [0.12, 0.25, 0.06][i] * 0.45);
    set(this.stalks, this.ovaryGrid, ov);
    set(this.stalks, this.styleGrid, colors.style);
    this.lobeGrids.forEach((g) => set(this.stalks, g, colors.stigma));
    this.filGrids.forEach((g) => set(this.stalks, g, colors.filament));
    this.antherGrids.forEach((g) => set(this.anthers, g, colors.pollen));
  }
}
`,be=`// Botany -> geometry. Turns a species record (RHS code, measurements in cm, colours, pattern and
// shape notes) into the numeric parameters the flower and plant builders use.
//
// RHS International Lily Register: aspect a/b/c = up/out/down-facing; form a/b/c/d =
// trumpet/bowl/flat/recurved. Ranges such as "a-b" or "b-c" are averaged.

import { hexToLinear } from '../utils/math.js';

export const CM = 0.06; // world units per centimetre (an 11 cm tepal is 0.66 units)

const ASPECT = { a: 52, b: 8, c: -70 }; // flower axis elevation in degrees

// outer-tepal profile per form: base angle, open angle, bend range, recurve, cup, claw, widest point
const FORM = {
  a: { theta0: 0.14, theta1: 0.55, bendA: 0.5, bendB: 0.95, recurve: 0.42, cup: 1.6, claw: 0.15, widest: 0.74, acute: 1.0, filament: 0.86, style: 0.95, spread0: 0.1, spread1: 0.32 },
  b: { theta0: 0.34, theta1: 1.0, bendA: 0.04, bendB: 0.72, recurve: 0.5, cup: 1.1, claw: 0.27, widest: 0.5, acute: 1.12, filament: 0.8, style: 0.88, spread0: 0.32, spread1: 0.72 },
  c: { theta0: 0.6, theta1: 1.42, bendA: 0.0, bendB: 0.6, recurve: 0.6, cup: 0.8, claw: 0.3, widest: 0.48, acute: 1.18, filament: 0.74, style: 0.82, spread0: 0.42, spread1: 0.9 },
  d: { theta0: 0.95, theta1: 1.95, bendA: 0.0, bendB: 0.5, recurve: 1.05, cup: 0.5, claw: 0.36, widest: 0.42, acute: 1.0, filament: 1.05, style: 1.1, spread0: 0.12, spread1: 0.3 },
};

function letters(range) {
  return range.split('-').map((s) => s.trim()).filter(Boolean);
}

export function parseRHS(code) {
  const m = /^([IVX]+)([a-c](?:-[a-c])?)\\/([a-d](?:-[a-d])?)$/.exec(code.replace(/\\s/g, ''));
  if (!m) return { division: '', aspect: ['b'], form: ['b'] };
  return { division: m[1], aspect: letters(m[2]), form: letters(m[3]) };
}

function avg(list, table, key) {
  return list.reduce((s, l) => s + table[l][key], 0) / list.length;
}

/** Numeric model parameters for a species (optionally with Builder overrides merged in). */
export function deriveParams(sp) {
  const rhs = parseRHS(sp.rhs);
  const f = (k) => avg(rhs.form, FORM, k);
  const elevation = (rhs.aspect.reduce((s, l) => s + ASPECT[l], 0) / rhs.aspect.length) * (Math.PI / 180);
  const shape = { wave: 1, recurve: 1, hook: 0.5, cup: 1, twist: 0.4, ...(sp.shape || {}) };
  const L = sp.tepal.length * CM;
  const pat = { flush: 0, spots: 0, spotSize: 1, spotZone: 0.5, papillae: 0.5, veins: 0.4, edge: 0, tip: 0, backStripe: 0, ...(sp.pattern || {}) };
  const col = {};
  for (const [k, v] of Object.entries(sp.colors)) col[k] = hexToLinear(v);
  const recurved = rhs.form.includes('d') ? 1 : 0;

  const tepal = (outer) => ({
    length: L * (outer ? 1 : 0.96),
    width: (outer ? sp.tepal.outerWidth : sp.tepal.innerWidth) * CM,
    widest: f('widest') + (outer ? 0 : 0.03),
    claw: f('claw') * (outer ? 1.05 : 0.85),
    acute: f('acute') * (outer ? 1.08 : 0.95),
    theta0: f('theta0') - (outer ? 0 : 0.08),
    theta1: f('theta1') * (outer ? 1 : 0.95),
    bendA: f('bendA'),
    bendB: f('bendB'),
    recurve: f('recurve') * shape.recurve * (outer ? 1 : 0.92),
    hook: 0.75 * shape.hook,
    cup: (outer ? 4.2 : 6.8) * f('cup') * shape.cup,
    reflex: (outer ? 1.4 : 2.4) * (0.6 + 0.4 * shape.recurve),
    wave: (outer ? 0.011 : 0.024) * shape.wave * (L / 0.66),
    waveFreq: outer ? 17 : 22,
    keel: (outer ? 0.006 : 0.004) * (L / 0.66),
    furrow: outer ? 0.0 : 0.009 * (L / 0.66),
    ridge: outer ? 0.0 : 0.004 * (L / 0.66) * (0.4 + 0.6 * Math.min(1, pat.papillae)),
    twist: 0.1 * shape.twist,
    tube: rhs.form.filter((l) => l === 'a').length / rhs.form.length,
  });

  return {
    id: sp.id,
    rhs,
    L,
    elevation,
    recurved,
    tepalCount: sp.tepalCount || 6,
    outer: tepal(true),
    inner: tepal(false),
    stamen: {
      filament: f('filament') * L,
      anther: (recurved ? 0.24 : rhs.form.includes('a') ? 0.13 : 0.17) * L,
      spread0: f('spread0'),
      spread1: f('spread1'),
      decline: recurved ? 0.06 : rhs.form.includes('a') ? 0.1 : 0.3,
    },
    style: { length: f('style') * L, decline: recurved ? 0.05 : 0.22 },
    flowers: Math.max(1, Math.min(12, sp.flowers || 3)),
    open: Math.max(1, Math.min(sp.flowers || 3, sp.open || 1)),
    pedicel: L * (recurved ? 1.25 : rhs.form.includes('a') ? 0.75 : 1.0),
    leaves: {
      count: sp.leaves?.count || 14,
      arrangement: sp.leaves?.arrangement || 'scattered',
      whorls: sp.leaves?.whorls || 2,
      length: (sp.leaves?.length || 12) * CM,
      width: (sp.leaves?.width || 3) * CM,
    },
    bulbils: !!sp.bulbils,
    colors: col,
    pattern: pat,
  };
}
`;function I(){let e=[ve,ye,be].join(` `).replace(/\s+/g,` `),t=Math.ceil(e.length/256),n=new Uint8Array(256*t);for(let t=0;t<e.length;t++){let r=e.charCodeAt(t)-32;n[t]=r>=0&&r<95?r:31}let r=new oe(n,256,t,ne,b);return r.minFilter=r.magFilter=E,r.generateMipmaps=!1,r.needsUpdate=!0,{texture:r,length:e.length}}var xe=typeof location<`u`&&/[?&]nocode/.test(location.search),L={w:.3,h:.54},R={atlas:{value:null},text:{value:null},len:{value:1},mean:{value:.1},time:{value:0},heroTime:{value:0},ready:null};function Se(){return R.ready||(R.ready=(async()=>{let e=await F({size:48}),t=I(),n=t.texture.image.data,r=0;for(let i=0;i<t.length;i++)r+=e.coverage[n[i]];R.atlas.value=e.texture,R.text.value=t.texture,R.len.value=t.length,R.mean.value=r/t.length})()),R.ready}function z({grid:e=[36,8],amt:t=1,glow:n=.12,seed:r=0,wind:i=!1,hero:a=!1,share:o=null}={}){let s={uCodeGrid:{value:new d(e[0],e[1])},uCodeAmt:{value:xe?0:t},uCodeGlow:{value:n},uCodeSeed:{value:r},uCodeEnergy:{value:1},uCodeModelSeed:{value:+!a},uCodeTime:a?R.heroTime:R.time,...i?{uWindAmt:{value:0},uWindRoot:{value:new T},uWindH:{value:2.5},uWindTime:R.heroTime}:{}};if(o)for(let e of Object.keys(o))e in s&&(s[e]=o[e]);return s}var Ce=`
attribute float aOrgan;
varying vec2 vCodeUv;
flat varying float vCodeSeed;
uniform float uCodeSeed;
uniform float uCodeModelSeed;
#ifdef LILY_WIND
uniform float uWindAmt;
uniform vec3 uWindRoot;
uniform float uWindH;
uniform float uWindTime;
vec3 lilyWind(vec3 wp) {
  float h = clamp((wp.y - uWindRoot.y) / uWindH, 0.0, 1.3);
  float t = uWindTime - h * 0.55; // the top follows the base with a lag
  // gusts: incommensurate frequencies, so the motion never visibly loops
  float gx = sin(t * 0.71) * 0.55 + sin(t * 1.29 + 1.3) * 0.3 + sin(t * 2.47 + 0.4) * 0.15;
  float gz = sin(t * 0.53 + 2.1) * 0.45 + sin(t * 1.81 + 0.7) * 0.2;
  vec3 d = vec3(gx, 0.0, gz * 0.7) * h * h * uWindAmt;
  d.y = -0.5 * dot(d.xz, d.xz) / max(h * uWindH, 0.05); // the stem keeps its length
  return d;
}
#endif
`,we=`
varying vec2 vCodeUv;
flat varying float vCodeSeed;
uniform sampler2D uCodeAtlas;
uniform sampler2D uCodeText;
uniform float uCodeLen;
uniform float uCodeMean;
uniform float uCodeTime;
uniform vec2 uCodeGrid;
uniform float uCodeAmt;
uniform float uCodeGlow;
uniform float uCodeEnergy;

float lilyHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float lilyNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(lilyHash(i), lilyHash(i + vec2(1.0, 0.0)), f.x), mix(lilyHash(i + vec2(0.0, 1.0)), lilyHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float lilyChar(float i) {
  i = mod(i, uCodeLen);
  return floor(texelFetch(uCodeText, ivec2(int(mod(i, 256.0)), int(i / 256.0)), 0).r * 255.0 + 0.5);
}
float lilyInk(float ch, vec2 loc, vec2 gdx, vec2 gdy) {
  float gc = mod(ch, 16.0), gr = floor(ch / 16.0);
  return textureGrad(uCodeAtlas, vec2((gc + loc.x) / 16.0, 1.0 - (gr + 1.0 - loc.y) / 6.0), gdx, gdy).r;
}
// syntax tint of the luxury palette: letters ivory, digits amber, operators champagne
vec3 lilyTint(float ch) {
  if (ch >= 16.0 && ch <= 25.0) return vec3(1.0, 0.62, 0.3);
  if ((ch >= 33.0 && ch <= 58.0) || (ch >= 65.0 && ch <= 90.0)) return vec3(1.0, 0.94, 0.84);
  return vec3(1.0, 0.8, 0.5);
}
`,Te=`
{
  vec2 cuv = vCodeUv;
  #ifdef LILY_TEPAL
    // the tepal atlas packs rows (outer 0, inner 0.5): back to 0..1 across the tepal
    cuv.y = (cuv.y * 4.0 - (cuv.y >= 0.5 ? 2.0 : 0.0) - 0.03) / 0.94;
  #endif
  vec2 st = cuv * uCodeGrid;
  // derivatives first (outside any branch); of st, not of the flowing coordinate, which jumps
  // between lines (each flows at its own pace) -> no seams
  vec2 qdx = dFdx(st), qdy = dFdy(st);
  // detail: glyph cell size on screen and how squeezed it is
  float pxX = 1.0 / max(length(vec2(qdx.x, qdy.x)), 1e-5);
  float pxY = 1.0 / max(length(vec2(qdx.y, qdy.y)), 1e-5);
  float an = pxY * 0.56 / pxX;
  float detail = smoothstep(2.2, 5.5, min(pxX, pxY * 0.56)) * smoothstep(0.3, 0.6, an) * (1.0 - smoothstep(2.0, 3.4, an)) * uCodeAmt;
  float line = floor(st.y);
  float lh = lilyHash(vec2(line + 0.5, vCodeSeed));
  float ink = 0.0;
  vec3 tint = vec3(1.0);
  float cov = uCodeMean;
  // glyphs only where they can be seen: far flowers (sub-pixel glyphs) skip the lookups
  if (detail > 0.003) {
    // the text flows towards the tip, every line at its own pace
    float x = st.x - uCodeTime * (0.18 + 0.32 * lh) * uCodeEnergy;
    // slow coherent waves re-write the lines with another passage of the source
    float ph = uCodeTime * 0.03 + lilyNoise(vec2(st.x * 0.035 + vCodeSeed * 3.1, line * 0.23)) * 1.7 + lh * 2.0;
    float ep = floor(ph);
    float w = smoothstep(0.8, 1.0, fract(ph));
    float offA = floor(lilyHash(vec2(ep, line + vCodeSeed * 17.0)) * uCodeLen);
    float offB = floor(lilyHash(vec2(ep + 1.0, line + vCodeSeed * 17.0)) * uCodeLen);
    vec2 loc = fract(vec2(x, st.y));
    if (qdx.x * qdy.y - qdx.y * qdy.x < 0.0) loc.y = 1.0 - loc.y; // never mirrored: readable from either side
    float gi = floor(x);
    float cA = lilyChar(offA + gi);
    float cB = lilyChar(offB + gi);
    vec2 gdx = qdx * vec2(0.0625, 0.16667), gdy = qdy * vec2(0.0625, 0.16667);
    ink = mix(lilyInk(cA, loc, gdx, gdy), lilyInk(cB, loc, gdx, gdy), w);
    tint = mix(lilyTint(cA), lilyTint(cB), w);
    cov = mix(uCodeMean, ink, detail);
  }
  // light travels along the lines of code (seen from afar too: the surface breathes)
  float pulse = 1.0 + 0.22 * uCodeAmt * sin(st.x * 0.3 - uCodeTime * 0.9 + lh * 6.2832) * (0.35 + 0.65 * detail);
  float ground = 1.0 - 0.32 * uCodeAmt;
  float lift = (1.0 - ground * (1.0 - uCodeMean)) / uCodeMean; // keeps the mean: far away, the flower itself
  vec3 inkCol = mix(vec3(1.0), tint, 0.4 * detail) * lift * pulse * (1.0 + 0.6 * (uCodeEnergy - 1.0));
  outgoingLight *= ground + (inkCol - ground) * cov;
  outgoingLight += uCodeGlow * uCodeEnergy * tint * diffuseColor.rgb * ink * detail;
}
`;function B(e,t,{tepal:n=!1}={}){Object.assign(e.uniforms,t,{uCodeAtlas:R.atlas,uCodeText:R.text,uCodeLen:R.len,uCodeMean:R.mean});let r=`uWindAmt`in t,i=(r?`#define LILY_WIND
`:``)+(n?`#define LILY_TEPAL
`:``),a=e.vertexShader;a=a.replace(`#include <common>`,`${i}#include <common>\n${Ce}`),a=a.replace(`#include <uv_vertex>`,`#include <uv_vertex>
    vCodeUv = uv;
    vCodeSeed = aOrgan * 7.31 + uCodeSeed + uCodeModelSeed * fract(dot(modelMatrix[3].xyz, vec3(12.9898, 78.233, 37.719)) * 0.731) * 97.0;`),r&&(a=a.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      {
        vec3 lilyWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vec3 lilyD = lilyWind(lilyWp);
        #ifdef LILY_TEPAL
          // tepal tips flutter a little, each tepal on its own phase
          float lilyU = uv.x;
          lilyD += mat3(modelMatrix) * objectNormal * (0.012 * lilyU * lilyU * uWindAmt * sin(uWindTime * 2.3 + aOrgan * 1.7 + lilyU * 2.0));
        #endif
        transformed += inverse(mat3(modelMatrix)) * lilyD;
      }`)),e.vertexShader=a;let o=e.fragmentShader;o=o.replace(`#include <common>`,`${i}#include <common>\n${we}`),o=o.replace(`#include <opaque_fragment>`,`${Te}\n#include <opaque_fragment>`),e.fragmentShader=o}var V=e=>`uWindAmt`in e?`-code-wind`:`-code`,H={leaf:[30,4],stem:[10/.45,3],stalk:[22,2],anther:[5,2],petal:[11,6],green:[140,3]};function U(t,n){let r=e.lights_fragment_begin,i=r.indexOf(`getDirectionalLightInfo( directionalLight, directLight );`),a=r.indexOf(`RE_Direct(`,i),o=r.indexOf(`;`,a)+1,s=`
    {
      float lilyThin = ${n};
      vec3 lilyL = directLight.direction;
      float lilyBack = pow( saturate( dot( geometryViewDir, -normalize( lilyL + geometryNormal * 0.3 ) ) ), 3.0 );
      float lilyThrough = saturate( -dot( geometryNormal, lilyL ) );
      vec3 lilyTint = diffuseColor.rgb * mix( vec3( 1.0 ), diffuseColor.rgb, 0.45 );
      reflectedLight.directDiffuse += lilyTint * directLight.color * ( lilyBack * 0.55 + lilyThrough * 0.8 ) * lilyThin * uTrans;
    }`,c=r.slice(0,o)+s+r.slice(o);t.fragmentShader=t.fragmentShader.replace(`#include <lights_fragment_begin>`,c),t.fragmentShader=t.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
    #ifdef USE_ENVMAP
      reflectedLight.indirectDiffuse += diffuseColor.rgb * getIBLIrradiance( -geometryNormal ) * ${n} * uTrans * 0.35 * RECIPROCAL_PI;
    #endif`)}function W(t,n,i={}){let a=n!==`low`,o=a?r:C,s={map:t.albedo,bumpMap:t.detail,bumpScale:1.6,roughnessMap:t.detail,roughness:1,metalness:0,side:2};a&&Object.assign(s,{sheen:.28,sheenRoughness:.6,sheenColor:new A(1,1,1),specularIntensity:.5,clearcoat:.05,clearcoatRoughness:.45});let c=new o(s);c.userData.uniforms={uDetail:{value:t.detail},uTrans:{value:1},uRipe:{value:1},uBud:{value:new A(.5,.65,.35)},uGlint:{value:.6}};let l=c.userData.code=z({grid:[36,9],...i});return c.userData.baker=t,c.onBeforeCompile=t=>{Object.assign(t.uniforms,c.userData.uniforms);let n=t.fragmentShader;n=n.replace(`#include <bumpmap_pars_fragment>`,`vec2 lilyUv;
uniform sampler2D uDetail;
uniform float uTrans;
uniform float uRipe;
uniform vec3 uBud;
uniform float uGlint;
`+e.bumpmap_pars_fragment.replaceAll(`vBumpMapUv`,`lilyUv`)),n=n.replace(`void main() {`,`void main() {
  lilyUv = vMapUv + ( gl_FrontFacing ? vec2( 0.0 ) : vec2( 0.0, 0.25 ) );`),n=n.replace(`#include <map_fragment>`,e.map_fragment.replaceAll(`vMapUv`,`lilyUv`)+`
  float lilyRipe = clamp( uRipe * 1.3 - ( 1.0 - lilyUv.x ) * 0.3, 0.0, 1.0 );
  diffuseColor.rgb = mix( uBud * ( 0.8 + 0.2 * lilyUv.x ), diffuseColor.rgb, lilyRipe );`),n=n.replace(`#include <roughnessmap_fragment>`,e.roughnessmap_fragment.replaceAll(`vRoughnessMapUv`,`lilyUv`)),t.fragmentShader=n,U(t,`texture2D( uDetail, lilyUv ).b`),t.fragmentShader=t.fragmentShader.replace(`#include <opaque_fragment>`,`#if NUM_DIR_LIGHTS > 0
        {
          vec2 lilyCell = floor( lilyUv * vec2( 700.0, 520.0 ) );
          float lilyH = fract( sin( dot( lilyCell, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
          vec3 lilyHv = normalize( directionalLights[ 0 ].direction + geometryViewDir );
          float lilyG = step( 0.985, lilyH ) * pow( saturate( dot( normal, lilyHv ) ), 60.0 );
          outgoingLight += directionalLights[ 0 ].color * lilyG * uGlint * lilyRipe * 2.0;
        }
      #endif
      #include <opaque_fragment>`),B(t,l,{tepal:!0})},c.customProgramCacheKey=()=>`lily-tepal-${a}${V(l)}`,c}function Ee(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#808080`,t.fillRect(0,0,128,128);for(let e=0;e<1400;e++){let e=Math.random()*128,n=Math.random()*128,r=.6+Math.random()*1.6,i=110+Math.random()*145;t.fillStyle=`rgb(${i},${i},${i})`,t.beginPath(),t.arc(e,n,r,0,Math.PI*2),t.fill()}let n=new O(e);return n.wrapS=n.wrapT=ie,n.repeat.set(3,1),n.colorSpace=``,n}function De(){let e=document.createElement(`canvas`);e.width=512,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,512,0);n.addColorStop(0,`#dfe6d6`),n.addColorStop(1,`#f4f7ee`),t.fillStyle=n,t.fillRect(0,0,512,128);for(let e=-5;e<=5;e++){t.strokeStyle=e===0?`rgba(255,255,255,0.65)`:`rgba(150,170,130,0.45)`,t.lineWidth=e===0?2.5:1,t.beginPath();for(let n=0;n<=512;n+=8){let r=n/512,i=Math.sin(Math.PI*r**.6),a=64+e*5.2*i;n===0?t.moveTo(n,a):t.lineTo(n,a)}t.stroke()}let r=new O(e);return r.colorSpace=x,r.minFilter=s,r.anisotropy=4,r}function G(e,t={}){let n=e!==`low`,i=new(n?r:C)({map:De(),vertexColors:!0,roughness:.42,metalness:0,side:2,...n?{sheen:.2,sheenRoughness:.6,sheenColor:new A(.8,1,.8),clearcoat:.15,clearcoatRoughness:.35}:{}});i.userData.uniforms={uTrans:{value:.55}};let a=i.userData.code=z({grid:H.leaf,glow:.06,seed:3,...t});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,i.userData.uniforms),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTrans;`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
  if ( !gl_FrontFacing ) diffuseColor.rgb *= vec3( 1.25, 1.3, 1.15 );`),U(e,`0.6`),B(e,a)},i.customProgramCacheKey=()=>`lily-leaf-${n}${V(a)}`,i}function K(e,t={}){let n=e!==`low`,i=new(n?r:C)({vertexColors:!0,roughness:.38,metalness:0,side:2,...n?{sheen:.25,sheenRoughness:.5,sheenColor:new A(1,1,1)}:{}});i.userData.uniforms={uTrans:{value:.7}};let a=i.userData.code=z({grid:H.stalk,seed:5,...t});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,i.userData.uniforms),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTrans;`),U(e,`0.7`),B(e,a)},i.customProgramCacheKey=()=>`lily-stalk-${n}${V(a)}`,i}function q(e,t,n,r){let i=e.userData.code=z(n);return e.onBeforeCompile=e=>B(e,i,r),e.customProgramCacheKey=()=>t+V(i),e}function J(e={}){let t=Ee();return q(new C({vertexColors:!0,roughness:.88,metalness:0,bumpMap:t,bumpScale:2.5,side:2}),`lily-anther`,{grid:H.anther,glow:.05,seed:7,...e})}function Y(e={}){return q(new C({vertexColors:!0,roughness:.48,metalness:0,side:2}),`lily-stem`,{grid:H.stem,glow:.05,seed:9,...e})}function X(e,t,n){let r=t.outer.length/n,i=.5*(t.outer.width+t.inner.width)/n;e.userData.code.uCodeGrid.value.set(Math.max(8,r/L.w),Math.max(2,i*.8/L.h))}function Oe(){return new C({vertexColors:!0,roughness:.72,metalness:0})}var ke=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Ae=`
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uPrefilter;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;
void main() {
  vec2 o = uTexel;
  vec3 s = texture2D(tSrc, vUv).rgb * 4.0;
  s += texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb;
  s += texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb;
  s += texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb;
  s += texture2D(tSrc, vUv + vec2(o.x, o.y)).rgb;
  s *= 0.125;
  if (uPrefilter > 0.5) {
    float br = max(s.r, max(s.g, s.b));
    float soft = clamp(br - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    soft = soft * soft / (4.0 * uKnee + 1e-5);
    s *= max(soft, br - uThreshold) / max(br, 1e-5);
  }
  gl_FragColor = vec4(s, 1.0);
}
`,je=`
uniform sampler2D tLow;
uniform sampler2D tHigh;
uniform vec2 uTexel;
varying vec2 vUv;
void main() {
  vec2 o = uTexel;
  vec3 s = texture2D(tLow, vUv + vec2(-o.x * 2.0, 0.0)).rgb;
  s += texture2D(tLow, vUv + vec2(o.x * 2.0, 0.0)).rgb;
  s += texture2D(tLow, vUv + vec2(0.0, -o.y * 2.0)).rgb;
  s += texture2D(tLow, vUv + vec2(0.0, o.y * 2.0)).rgb;
  s += texture2D(tLow, vUv + vec2(-o.x, -o.y)).rgb * 2.0;
  s += texture2D(tLow, vUv + vec2(o.x, -o.y)).rgb * 2.0;
  s += texture2D(tLow, vUv + vec2(-o.x, o.y)).rgb * 2.0;
  s += texture2D(tLow, vUv + vec2(o.x, o.y)).rgb * 2.0;
  s /= 12.0;
  gl_FragColor = vec4(texture2D(tHigh, vUv).rgb + s, 1.0);
}
`,Me=`
uniform sampler2D tPrev;
uniform sampler2D tCur;
uniform float uWeight;
varying vec2 vUv;
void main() {
  gl_FragColor = vec4(mix(texture2D(tPrev, vUv).rgb, texture2D(tCur, vUv).rgb, uWeight), 1.0);
}
`,Z=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform sampler2D tBlur;
uniform sampler2D tDepth;
uniform float uBloom;
uniform float uExposure;
uniform float uVignette;
uniform float uGrain;
uniform float uTime;
uniform float uDof;
uniform float uFocus;
uniform float uAperture;
uniform float uNear;
uniform float uFar;
uniform vec2 uRes;
varying vec2 vUv;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec3 neutralTM(vec3 color) {
  const float startCompression = 0.76;
  const float desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < startCompression) return color;
  float d = 1.0 - startCompression;
  float newPeak = 1.0 - d * d / (peak + d - startCompression);
  color *= newPeak / peak;
  float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
  return mix(color, vec3(newPeak), g);
}

vec3 toSRGB(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

float viewDepth(float d) {
  float z = d * 2.0 - 1.0;
  return 2.0 * uNear * uFar / (uFar + uNear - z * (uFar - uNear));
}

void main() {
  vec3 col = texture2D(tScene, vUv).rgb;
  if (uDof > 0.0) {
    float z = viewDepth(texture2D(tDepth, vUv).r);
    float coc = clamp(abs(z - uFocus) / (uFocus * uAperture), 0.0, 1.0);
    col = mix(col, texture2D(tBlur, vUv).rgb, smoothstep(0.05, 1.0, coc) * uDof);
  }
  col += texture2D(tBloom, vUv).rgb * uBloom;
  col *= uExposure;
  col = neutralTM(col);
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.18);
  vec2 d = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  col *= 1.0 - smoothstep(0.38, 1.25, length(d)) * uVignette;
  vec3 o = toSRGB(col);
  o += (hash12(gl_FragCoord.xy + fract(uTime * 13.0) * 517.0) - 0.5) * uGrain;
  gl_FragColor = vec4(o, 1.0);
}
`,Ne=`
attribute vec3 aOrigin;
attribute vec3 aVel;
attribute float aBirth;
attribute float aSeed;
uniform float uTime;
uniform float uPixelRatio;
uniform float uScale;
varying float vA;
void main() {
  float age = uTime - aBirth;
  float life = 1.6 + aSeed * 1.4;
  float k = 2.2;
  vec3 p = aOrigin + aVel * (1.0 - exp(-age * k)) / k + vec3(0.0, -0.06 * age * age * uScale, 0.0);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float t = clamp(age / life, 0.0, 1.0);
  float alive = step(0.0, age) * step(age, life);
  vA = alive * smoothstep(0.0, 0.08, age) * (1.0 - t);
  gl_PointSize = alive * min((1.4 + aSeed * 1.8) * uPixelRatio * (uScale * 6.0 / max(-mv.z, 0.05)), 24.0);
}
`,Pe=`
uniform vec3 uColor;
varying float vA;
void main() {
  float a = smoothstep(0.5, 0.2, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(uColor, a * vA);
}
`,Fe=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),Ie=48;function Q(e,t=!0){let n=new _;return n.setAttribute(`position`,new w(e.pos,3).setUsage(m)),n.setAttribute(`normal`,new w(e.nrm,3).setUsage(m)),t&&n.setAttribute(`color`,new w(e.col,3).setUsage(m)),n.setAttribute(`uv`,new w(e.uv,2)),e.organ||(e.organ=new Float32Array(e.count),e.grids.forEach((t,n)=>e.organ.fill(n,t.start,t.start+(t.nu+1)*(t.nv+1)))),n.setAttribute(`aOrgan`,new w(e.organ,1)),n.setIndex(new w(e.index,1)),n.boundingSphere=new D(new T(0,0,0),50),n}var $=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},Le=class{constructor(e,t,n,r,i){this.canvas=e,this.flower=t,this.particles=n,this.perf=r,this.cam=i,this.kind=`webgl`,this.targets=[],this.disposables=[],this.onContextLost=null,this._lost=e=>{var t;e.preventDefault(),(t=this.onContextLost)==null||t.call(this)},this._size=new d,this.samples=0,this.moodId=null,this.envCache=new Map,this.sunDir=new T(-.5,.7,.5).normalize(),this.sunColor=new A(1,.96,.9),this.done=!1}async init(e=()=>{}){let r=this.renderer=new t({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1});if(!r.capabilities.isWebGL2)throw Error(`WebGL2 required`);this.canvas.addEventListener(`webglcontextlost`,this._lost,!1),r.setPixelRatio(this.perf.dpr),r.outputColorSpace=g,r.toneMapping=0,r.shadowMap.enabled=!0,r.shadowMap.type=1;let i=r.extensions;this.hdrType=i.has(`EXT_color_buffer_float`)||i.has(`EXT_color_buffer_half_float`)?c:b;let a=this.perf.tier;this.tier={samples:a===`high`?4:a===`mid`?2:0,shadow:a===`high`?2048:1024,levels:a===`low`?4:5},this.scene=new j,this.camera=new ee(32,1,.02,60),e(.5),this.pmrem=new n(r),this.roomEnv=this.pmrem.fromScene(new fe,.04).texture,this.scene.environment=this.roomEnv,this.scene.background=new A(.03,.035,.03),this.key=new se(0xffffff,2.5),this.key.castShadow=!0,this.key.shadow.mapSize.set(this.tier.shadow,this.tier.shadow),this.key.shadow.bias=-4e-4,this.key.shadow.normalBias=.012,this.key.shadow.camera.near=.1,this.key.shadow.camera.far=20,this.scene.add(this.key,this.key.target),await Se(),this.baker=new P(r,a===`low`?512:1024),this.mats={leaf:G(a),stalk:K(a),anther:J(),stem:Y(),bulbil:Oe()},e(.6);let s=this.flower.plant;this.root=new o,this.scene.add(this.root);let u=(e,t,n=!0)=>{let r=new l(Q(e,n),t);return r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1,r};this.stemMesh=u(s.stem,this.mats.stem),this.leafMesh=u(s.leaves,this.mats.leaf),this.bulbilMesh=u(s.bulbils,this.mats.bulbil),this.root.add(this.stemMesh,this.leafMesh,this.bulbilMesh),this.tepalMats=s.flowers.map(()=>W(this.baker,a)),this.flowerGroups=s.flowers.map((e,t)=>{let n=new o;n.matrixAutoUpdate=!1;let r=u(e.tepals,this.tepalMats[t],!1);return n.add(r,u(e.stalks,this.mats.stalk),u(e.anthers,this.mats.anther)),this.root.add(n),{group:n,flower:e,version:-1,mat:this.tepalMats[t]}});let f=this.particles,p=new _;p.setAttribute(`position`,new w(new Float32Array(f.burstCount*3),3)),this.pOrigin=new w(f.origin,3).setUsage(m),this.pVel=new w(f.vel,3).setUsage(m),this.pBirth=new w(f.birth,1).setUsage(m),p.setAttribute(`aOrigin`,this.pOrigin),p.setAttribute(`aVel`,this.pVel),p.setAttribute(`aBirth`,this.pBirth),p.setAttribute(`aSeed`,new w(f.seed,1)),p.boundingSphere=new D(new T,50),this.pollenMat=new S({uniforms:{uTime:{value:0},uPixelRatio:{value:this.perf.dpr},uScale:{value:1},uColor:{value:new A(.8,.3,.1)}},vertexShader:Ne,fragmentShader:Pe,transparent:!0,depthWrite:!1,blending:1}),this.pollen=new re(p,this.pollenMat),this.pollen.frustumCulled=!1,this.scene.add(this.pollen),this.fsScene=new j,this.fsCam=new k(-1,1,1,-1,0,1);let h=new _;h.setAttribute(`position`,new w(Fe.slice(),3)),this.fsMesh=new l(h,null),this.fsMesh.frustumCulled=!1,this.fsScene.add(this.fsMesh);let v=(e,t)=>new S({uniforms:t,vertexShader:ke,fragmentShader:e,depthTest:!1,depthWrite:!1});this.downMat=v(Ae,{tSrc:{value:null},uTexel:{value:new d},uPrefilter:{value:0},uThreshold:{value:1.2},uKnee:{value:.6}}),this.upMat=v(je,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new d}}),this.accMat=v(Me,{tPrev:{value:null},tCur:{value:null},uWeight:{value:1}}),this.compMat=v(Z,{tScene:{value:null},tBloom:{value:null},tBlur:{value:null},tDepth:{value:null},uBloom:{value:.1},uExposure:{value:1},uVignette:{value:.35},uGrain:{value:.018},uTime:{value:0},uDof:{value:.85},uFocus:{value:3},uAperture:{value:.35},uNear:{value:.02},uFar:{value:60},uRes:{value:new d(1,1)}}),this.disposables.push(h,this.downMat,this.upMat,this.accMat,this.compMat,this.pollenMat,p),this.resize(this.cam.width,this.cam.height),e(.75)}setSpecies(e){this.P=e,this.baker.bake(e);let t=e.colors;for(let n of this.tepalMats)n.userData.uniforms.uBud.value.setRGB(t.bud[0],t.bud[1],t.bud[2]),X(n,e,ue);this.pollenMat.uniforms.uColor.value.setRGB(t.pollen[0],t.pollen[1],t.pollen[2]),this.pollenMat.uniforms.uScale.value=e.L/.66;for(let e of this.flowerGroups)e.version=-1;this.reset()}async setMood(e){let t=M[e]||M.garden;this.moodId=e,this.mood=t,this.compMat.uniforms.uExposure.value=t.exposure;let n=this.envCache.get(e);if(!n){let r=await new de().loadAsync(t.hdri);r.mapping=303,n={tex:r,sun:Re(r)},this.envCache.set(e,n)}if(this.moodId!==e)return;let r=this.scene;r.environment=n.tex,r.background=n.tex,r.backgroundBlurriness=t.blur,r.backgroundIntensity=t.bg,r.environmentIntensity=.6;let i=Math.atan2(-.9,.42)-Math.atan2(n.sun.dir.x,n.sun.dir.z);r.environmentRotation.y=i,r.backgroundRotation.y=i;let a=n.sun.dir.clone().applyAxisAngle(new T(0,1,0),i);a.y=Math.max(a.y,.25),this.sunDir.copy(a.normalize()),this.sunColor.copy(n.sun.color),this.key.color.copy(n.sun.color),this.key.intensity=t.sun,this.reset()}reset(){this.samples=0,this.done=!1}async warmup(){let e=this.renderer,t=this.flowerGroups.map(e=>e.group.visible);for(let e of this.flowerGroups)e.group.visible=!0;try{await e.compileAsync(this.scene,this.camera)}catch{}e.setRenderTarget(this.sceneRT),e.render(this.scene,this.camera),this.accMat.uniforms.tPrev.value=this.acc[1].texture,this.accMat.uniforms.tCur.value=this.sceneRT.texture,this._pass(this.accMat,this.acc[0]),e.setRenderTarget(null),this.flowerGroups.forEach((e,n)=>e.group.visible=t[n]),this.reset()}_makeTargets(e,t){for(let e of this.targets)e.dispose();this.targets=[];let n={type:this.hdrType,depthBuffer:!1,minFilter:h,magFilter:h,generateMipmaps:!1},r=new a(e,t);r.type=ce,r.minFilter=r.magFilter=E,this.sceneRT=new u(e,t,{...n,depthBuffer:!0,depthTexture:r,samples:this.tier.samples}),this.acc=[new u(e,t,n),new u(e,t,n)],this.targets.push(this.sceneRT,...this.acc),this.down=[],this.up=[];let i=e,o=t;for(let e=0;e<this.tier.levels;e++){i=Math.max(1,i>>1),o=Math.max(1,o>>1);let e=new u(i,o,n),t=new u(i,o,n);this.down.push(e),this.up.push(t),this.targets.push(e,t)}this.blurA=new u(Math.max(1,e>>1),Math.max(1,t>>1),n),this.blurB=new u(Math.max(1,e>>2),Math.max(1,t>>2),n),this.targets.push(this.blurA,this.blurB)}resize(e,t){this.renderer&&(this.renderer.setSize(e,t,!1),this.renderer.getDrawingBufferSize(this._size),this.W=Math.max(2,this._size.x),this.H=Math.max(2,this._size.y),this._makeTargets(this.W,this.H),this.compMat.uniforms.uRes.value.set(this.W,this.H),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.reset())}setPixelRatio(e){this.renderer.setPixelRatio(e),this.pollenMat.uniforms.uPixelRatio.value=e,this.resize(this.cam.width,this.cam.height)}setParticleFactor(){}render(e){let{still:t}=e,n=this.renderer;if(t||this.reset(),t&&this.done)return!1;if(this._prepare(e),t){let e=$(this.samples+1,2)-.5,t=$(this.samples+1,3)-.5;this.camera.setViewOffset(this.W,this.H,e,t,this.W,this.H)}else this.camera.view&&this.camera.clearViewOffset();n.setRenderTarget(this.sceneRT),n.clear(),n.render(this.scene,this.camera),this.camera.view&&this.camera.clearViewOffset();let r=this.sceneRT.texture;if(t){let e=this.acc[this.samples%2],t=this.acc[(this.samples+1)%2];this.accMat.uniforms.tPrev.value=e.texture,this.accMat.uniforms.tCur.value=this.sceneRT.texture,this.accMat.uniforms.uWeight.value=1/(this.samples+1),this._pass(this.accMat,t),r=t.texture,this.samples++,this.samples>=Ie&&(this.done=!0)}return this._post(r,e),!0}_prepare(e){let{time:t,still:n}=e,r=this.cam,i=this.flower.plant,a=r.fov*180/Math.PI;if(this.camera.fov!==a&&(this.camera.fov=a,this.camera.updateProjectionMatrix()),this.camera.position.set(r.pos[0],r.pos[1],r.pos[2]),this.camera.lookAt(r.target[0],r.target[1],r.target[2]),i.changed){for(let e of[this.stemMesh,this.leafMesh,this.bulbilMesh])e.geometry.attributes.position.needsUpdate=!0,e.geometry.attributes.normal.needsUpdate=!0,e.geometry.attributes.color.needsUpdate=!0;this.stemMesh.geometry.attributes.uv.needsUpdate=!0,i.changed=!1}for(let e of this.flowerGroups){let t=e.flower;if(e.group.visible=t.visible,t.visible){if(e.mat.userData.uniforms.uRipe.value=t.ripe,e.version!==t.version){e.version=t.version;for(let t of e.group.children)t.geometry.attributes.position.needsUpdate=!0,t.geometry.attributes.normal.needsUpdate=!0,t.geometry.attributes.color&&(t.geometry.attributes.color.needsUpdate=!0)}e.group.matrix.fromArray(t.worldMatrix||t.matrix),e.group.matrixWorldNeedsUpdate=!0}}let o=i.heroCenter,s=Math.max(.5,i.heroSize*2.4),c=this.key.shadow.camera;c.right!==s&&(c.left=-s,c.right=s,c.top=s,c.bottom=-s,c.updateProjectionMatrix());let l=this.sunDir;if(n){let e=.018;l=this._jd||(this._jd=new T),l.set(this.sunDir.x+($(this.samples+1,2)-.5)*e,this.sunDir.y+($(this.samples+1,3)-.5)*e,this.sunDir.z).normalize()}this.key.position.set(o[0]+l.x*6,o[1]+l.y*6,o[2]+l.z*6),this.key.target.position.set(o[0],o[1],o[2]),this.key.target.updateMatrixWorld(),this.particles.dirty&&(this.pOrigin.needsUpdate=!0,this.pVel.needsUpdate=!0,this.pBirth.needsUpdate=!0,this.particles.dirty=!1),this.pollenMat.uniforms.uTime.value=t,this._codeClock(e)}_codeClock(e){if(e.still)return;let t=(e.dt||0)*(this.flower.reduced?.3:1);R.time.value+=t,R.heroTime.value+=t}_post(e,t){let{time:n,still:r}=t,i=this.cam,a=this.flower.plant.heroCenter,o=this.downMat.uniforms,s=e,c=this.W,l=this.H;for(let e=0;e<this.down.length;e++)o.tSrc.value=s,o.uTexel.value.set(1/c,1/l),o.uPrefilter.value=+(e===0),this._pass(this.downMat,this.down[e]),s=this.down[e].texture,c=this.down[e].width,l=this.down[e].height;let u=this.down[this.down.length-1],d=this.upMat.uniforms;for(let e=this.down.length-2;e>=0;e--)d.tLow.value=u.texture,d.tHigh.value=this.down[e].texture,d.uTexel.value.set(1/u.width,1/u.height),this._pass(this.upMat,this.up[e]),u=this.up[e];o.uPrefilter.value=0,o.tSrc.value=e,o.uTexel.value.set(1/this.W,1/this.H),this._pass(this.downMat,this.blurA),o.tSrc.value=this.blurA.texture,o.uTexel.value.set(1/this.blurA.width,1/this.blurA.height),this._pass(this.downMat,this.blurB);let f=this.compMat.uniforms;f.tScene.value=e,f.tBloom.value=u.texture,f.tBlur.value=this.blurB.texture,f.tDepth.value=this.sceneRT.depthTexture,f.uTime.value=r?0:n,f.uNear.value=this.camera.near,f.uFar.value=this.camera.far,f.uFocus.value=Math.hypot(i.pos[0]-a[0],i.pos[1]-a[1],i.pos[2]-a[2]),f.uAperture.value=.28,this._pass(this.compMat,null)}_pass(e,t){this.fsMesh.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.fsScene,this.fsCam)}dispose(){var e,t,n,r;this.canvas.removeEventListener(`webglcontextlost`,this._lost,!1);for(let e of this.targets)e.dispose();for(let t of this.disposables)(e=t.dispose)==null||e.call(t);(t=this.baker)==null||t.dispose();for(let e of Object.values(this.mats||{}))e.dispose();for(let e of this.envCache.values())e.tex.dispose();(n=this.pmrem)==null||n.dispose(),(r=this.renderer)==null||r.dispose(),this.renderer=null}};function Re(e){let{data:t,width:n,height:r}=e.image,i=t instanceof Uint16Array,a=e=>i?y.fromHalfFloat(t[e]):t[e],o=t.length/(n*r),s=-1,c=0,l=0,u=[0,0,0];for(let e=0;e<32;e++)for(let t=0;t<64;t++){let i=Math.floor((t+.5)/64*n),d=Math.floor((e+.5)/32*r),f=(d*n+i)*o,p=.2126*a(f)+.7152*a(f+1)+.0722*a(f+2);p>s&&(s=p,c=i,l=d,u[0]=a(f),u[1]=a(f+1),u[2]=a(f+2))}let d=(c+.5)/n,f=1-(l+.5)/r,p=(d-.5)*2*Math.PI,m=(f-.5)*Math.PI,h=new T(Math.cos(p)*Math.cos(m),Math.sin(m),Math.sin(p)*Math.cos(m)).normalize(),g=Math.max(u[0],u[1],u[2])||1;return{dir:h,color:new A(u[0]/g,u[1]/g,u[2]/g)}}export{Le as StageBotanical,K as a,q as c,F as d,P as f,Q as geometryFrom,X as i,R as l,J as n,Y as o,G as r,W as s,H as t,I as u};