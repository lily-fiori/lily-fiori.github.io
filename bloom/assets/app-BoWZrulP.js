const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./studio-BXpWwrdD.js","./StageBotanical-C5XUmY_2.js","./rolldown-runtime-P3Pd_6ND.js","./three.core-BHuZTF98.js","./index-BjG9auha.js","./index-BnVVU_cP.css","./plants-HRK8woHL.js","./growth-Ge4iCFYw.js","./BufferGeometryUtils-Bv8SiJy3.js","./experience-Da77hy_B.js","./experience-DIZ8I6hd.css"])))=>i.map(i=>d[i]);
import{fr as e,m as t,mr as n,pr as r}from"./three.core-BHuZTF98.js";import{t as i}from"./index-BjG9auha.js";var a={atlas:{value:null},ramp:{value:Array(48).fill(0)},time:{value:0},cellPx:{value:14},wave:{value:1},waveAt:{value:new r(0,6,20)},waveR:{value:40},waveK:{value:.35},expo:{value:.5},code:{value:null},codeLen:{value:1},src:{value:[new n(0,15,0,0),new n(0,0,0,0),new n(0,0,0,0),new n(0,0,0,0)]},env:null,ready:null,off:!1},o=`
uniform float uWindAmt;
uniform vec3 uWindRoot;
uniform float uWindH;
uniform float uWindTime;
uniform float uWindSeed;
vec3 asciiWind(vec3 wp) {
  float h = clamp((wp.y - uWindRoot.y) / uWindH, 0.0, 1.4);
  float t = uWindTime + uWindSeed * 7.13 - h * 0.9 + wp.x * 0.06 + wp.z * 0.04;
  float gust = 0.55 + 0.45 * smoothstep(0.2, 0.95, sin(uWindTime * 0.13 + uWindSeed) * 0.5 + 0.5);
  float gx = (sin(t * 0.61) * 0.6 + sin(t * 1.23 + 1.3) * 0.28 + sin(t * 2.71 + 0.4) * 0.12) * gust;
  float gz = (sin(t * 0.47 + 2.1) * 0.5 + sin(t * 1.71 + 0.7) * 0.22) * gust;
  float fl = sin(uWindTime * 5.3 + wp.x * 9.0 + wp.z * 7.0) * 0.06 * smoothstep(0.7, 1.0, h);
  vec3 d = vec3(gx + fl, 0.0, gz * 0.75 - fl * 0.5) * h * h * uWindAmt;
  d.y = -0.5 * dot(d.xz, d.xz) / max(h * uWindH, 0.05);
  return d;
}
`,s=`
varying vec3 vAW;
varying vec3 vAN;
varying vec2 vAUv;
#ifdef ASCII_WIND
uniform float uWindAmt;
uniform vec3 uWindRoot;
uniform float uWindH;
uniform float uWindTime;
uniform float uWindSeed;
vec3 asciiWind(vec3 wp) {
  float h = clamp((wp.y - uWindRoot.y) / uWindH, 0.0, 1.4);
  float t = uWindTime + uWindSeed * 7.13 - h * 0.6 + wp.x * 0.05; // the top lags, the field travels
  float gx = sin(t * 0.67) * 0.55 + sin(t * 1.31 + 1.3) * 0.3 + sin(t * 2.53 + 0.4) * 0.15;
  float gz = sin(t * 0.49 + 2.1) * 0.45 + sin(t * 1.87 + 0.7) * 0.2;
  vec3 d = vec3(gx, 0.0, gz * 0.7) * h * h * uWindAmt;
  d.y = -0.5 * dot(d.xz, d.xz) / max(h * uWindH, 0.05);
  return d;
}
#endif
`,c=`
varying vec3 vAW;
varying vec3 vAN;
varying vec2 vAUv;
uniform sampler2D uAAtlas;
uniform float uARamp[48];
uniform float uATime;
uniform float uACellPx;
uniform vec2 uAScale;   // uv mode: glyph cells per uv unit (x advance, y lines)
uniform float uACell;   // world mode: line height in world units at level 0
uniform float uAInk;
uniform float uABody;
uniform float uAGain;
uniform float uAAmt;    // this object's reveal 0..1
uniform float uASeed;
uniform float uAWave;
uniform vec3 uAWaveAt;
uniform float uAWaveR;
uniform vec3 uATint;     // ink colour of this material (palette), mixed into the lit hue
uniform float uATintMix;
uniform float uACellK;   // glyph size factor (architecture calmer and larger, flowers finer)
uniform sampler2D uACode; // the engine's own source, one glyph index per texel
uniform float uACodeLen;
uniform float uAFlow;    // living code: how fast the lines flow along the organ
uniform float uAEnergy;  // > 1 for a moment after an interaction: faster, re-organising
uniform float uASparse;  // density threshold: dark cells fall silent (no dithering)
uniform float uARim;     // contours: grazing surfaces (petal edges) light up
uniform float uAField;   // living field strength (the room: 1, flowers: 0)
uniform float uAAlt;     // 1: neighbouring lines flow in opposite directions
uniform float uAWaveK;
uniform vec4 uASrc[4];
uniform float uAExpo;

// the living field at a world position: x = density 0..1, y = the main front's crest 0..1,
// z = the main front's unwrapped phase (every whole number is one front that has passed)
vec3 aField(vec3 p) {
  float t = uATime;
  vec3 q = p * 0.11;
  // slow domain warp: the fronts bend and drift, they never repeat as straight bands
  q.xz += 0.9 * vec2(sin(q.z * 0.9 + t * 0.07), sin(q.x * 0.8 - t * 0.06));
  q.y += 0.5 * sin(q.x * 0.7 + q.z * 0.5 + t * 0.05);
  float P1 = dot(q, vec3(0.62, 0.48, 0.44)) - t * 0.16;
  float w1 = fract(P1);
  float w2 = fract(dot(q, vec3(-0.42, 0.55, 0.52)) - t * 0.12 + 0.37);
  float c1 = smoothstep(0.0, 0.16, w1) * (1.0 - smoothstep(0.16, 0.95, w1));
  float c2 = smoothstep(0.0, 0.22, w2) * (1.0 - smoothstep(0.22, 0.9, w2));
  float f = 0.62 * c1 + 0.45 * c2 + 0.06;
  float crest = smoothstep(0.0, 0.06, w1) * (1.0 - smoothstep(0.06, 0.24, w1)); // the narrow bright edge of the main front
  // light ripples: rings of code expanding from the light sources
  for (int i = 0; i < 4; i++) {
    float d = length(p - uASrc[i].xyz);
    float ring = 0.5 + 0.5 * sin(d * 0.9 - t * 1.6);
    f += uASrc[i].w * ring * ring * ring * exp(-d * 0.055);
  }
  return vec3(clamp(f, 0.0, 1.0), crest, P1);
}

float aCodeChar(float i) {
  i = mod(i, uACodeLen);
  return floor(texelFetch(uACode, ivec2(int(mod(i, 256.0)), int(i / 256.0)), 0).r * 255.0 + 0.5);
}

float aHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float aGlyph(float g, vec2 loc, vec2 gdx, vec2 gdy) {
  float gc = mod(g, 16.0), gr = floor(g / 16.0);
  return textureGrad(uAAtlas, vec2((gc + loc.x) / 16.0, 1.0 - (gr + 1.0 - loc.y) / 6.0), gdx, gdy).r;
}
// one level of the text mipmap: the glyph covering this pixel and its tone
float aCell(vec2 st, vec2 jx, vec2 jy, float L, float dLx, float dLy, float lvl, float vis, float rim, vec3 fld, out float tone) {
  vec2 cell = floor(st);
  // the light at the cell centre (first-order, from the screen derivatives): one glyph per cell
  vec2 d = cell + 0.5 - st;
  float det = jx.x * jy.y - jy.x * jx.y;
  vec2 p = abs(det) > 1e-12 ? vec2(jy.y * d.x - jy.x * d.y, -jx.y * d.x + jx.x * d.y) / det : vec2(0.0);
  p = clamp(p, vec2(-40.0), vec2(40.0));
  float Lc = max(L + dLx * p.x + dLy * p.y, 0.0) * uAGain;
  tone = clamp(pow(Lc / (Lc + 0.45), 0.85) * 1.12 + rim, 0.0, 0.999); // soft: light never clips; edges lit
  // the living field: where a front or a ripple passes, the surface speaks louder
  if (uAField > 0.0) tone = clamp(tone * (1.0 - 0.8 * uAField + 2.3 * uAField * fld.x) + uAField * (0.12 * fld.x + 0.22 * fld.y), 0.0, 0.999);
  float gA, gB, wv, keep;
  vec2 loc;
#ifdef ASCII_CODE
  // LIVING CODE: lines of the engine's source flow along the surface, every line at its own pace
  // (on walls neighbouring lines run against each other); passages are re-written cross-faded —
  // in the room by every front of the living field that passes, on the flowers by slow waves
  float line = floor(st.y);
  float lh = aHash(vec2(line + 0.5, uASeed + lvl * 7.0));
  float dl = uAAlt > 0.5 ? (mod(line, 2.0) < 1.0 ? 1.0 : -0.8) : 1.0;
  float x = st.x - uATime * (0.45 + 0.9 * lh) * uAFlow * dl;
  vec2 cc = vec2(floor(x), line);
  float ph, ep;
  if (uAField > 0.0) {
    ph = fld.z + lh * 0.12;
    wv = smoothstep(0.02, 0.2, fract(ph));
  } else {
    ph = uATime * 0.045 + lh * 4.0 + st.x * 0.012;
    wv = smoothstep(0.82, 1.0, fract(ph));
  }
  ep = floor(ph);
  gA = aCodeChar(floor(aHash(vec2(ep, line + uASeed)) * uACodeLen) + cc.x);
  gB = aCodeChar(floor(aHash(vec2(ep + 1.0, line + uASeed)) * uACodeLen) + cc.x);
  loc = fract(vec2(x, st.y));
  float hk = aHash(cc + lvl * 13.0 + uASeed);
  keep = smoothstep(hk - 0.12, hk + 0.12, tone * 1.35 - uASparse);
  // touched: for a moment more characters speak (a swell, never a flicker)
  if (uAEnergy > 1.0) keep = max(keep, smoothstep(hk - 0.12, hk + 0.12, tone * 1.35 - uASparse + (uAEnergy - 1.0) * 0.35));
#else
  float h = aHash(cell + lvl * 31.7 + uASeed);
  float li = floor(tone * 16.0);
  // living pattern: each cell changes to another glyph of the same tone now and then (cross-faded)
  float ph = uATime * 0.11 + h * 9.0;
  float ep = floor(ph);
  wv = smoothstep(0.8, 1.0, fract(ph));
  gA = uARamp[int(li) * 3 + int(aHash(cell + ep + lvl) * 2.999)];
  gB = uARamp[int(li) * 3 + int(aHash(cell + ep + 1.0 + lvl) * 2.999)];
  loc = fract(st);
  keep = smoothstep(h - 0.14, h + 0.14, tone * 1.4 - uASparse);
#endif
  // being written: a few frames of scrambled characters at the front of the reveal
  // (typed: a few characters in a row while the cell is written, then it settles — tied to the
  // reveal, so a written surface never changes by itself)
  if (vis > 0.0 && vis < 0.55) { gA = 1.0 + floor(aHash(cell + floor(vis * 7.0)) * 93.0); wv = 0.0; keep = 1.0; }
  if (det < 0.0) loc.y = 1.0 - loc.y; // never mirrored
  // a little sharper than the mip would give: crisp characters, not a blur
  vec2 gdx = jx * vec2(0.0625, 0.16667) * 0.7, gdy = jy * vec2(0.0625, 0.16667) * 0.7;
  float ink = wv < 1.0 ? aGlyph(gA, loc, gdx, gdy) : 0.0;
  if (wv > 0.0) ink = mix(ink, aGlyph(gB, loc, gdx, gdy), wv);
  return ink * keep;
}
`,l=`
{
#ifdef ASCII_REAL
 // the bouquet: fully written, it is the real surface — no glyph work at all. Its own exposure:
 // the room's lamps are tuned for glyph tones, real petals would wash out under them
 outgoingLight *= uAExpo;
 if (uAAmt < 0.999 || uAWave < 0.999) {
  vec3 aReal = outgoingLight;
#endif
  vec2 st;
  #ifdef ASCII_WORLD
    vec3 an = abs(normalize(vAN));
    vec2 w = an.y > max(an.x, an.z) ? vAW.xz : (an.x > an.z ? vAW.zy : vAW.xy);
    st = w / vec2(uACell * 0.56, uACell);
  #else
    vec2 auv = vAUv;
    #ifdef ASCII_TEPAL
      auv.y = (auv.y * 4.0 - (auv.y >= 0.5 ? 2.0 : 0.0) - 0.03) / 0.94; // the tepal atlas packs rows
    #endif
    st = auv * uAScale;
  #endif
  vec2 jx = dFdx(st), jy = dFdy(st);
  float L = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
  float dLx = dFdx(L), dLy = dFdy(L);
  // text mipmap level: keep a line ~uACellPx tall (the more compressed axis decides)
  float den = max(length(vec2(jx.y, jy.y)), length(vec2(jx.x, jy.x)) * 0.56);
  // rounded, not floored: cells stay within ~0.75x..1.5x of the target (a soft blend near the switch)
  float lv = log2(1.0 / max(den, 1e-7) / (uACellPx * uACellK)) + 0.42;
  float n = floor(lv);
  float s = exp2(n);
  float wl = smoothstep(0.8, 1.0, lv - n);
  // reveal: own amount + the shared wave through the room; cells appear one by one
  vec2 rc = floor(st * s);
  float hr = aHash(rc + uASeed * 3.3);
  float sp = clamp(length(vAW - uAWaveAt) / uAWaveR, 0.0, 1.0);
  float amt = min(uAAmt, uAWave * (1.0 + uAWaveK) - sp * uAWaveK);
  float vis = amt >= 0.999 ? 1.0 : clamp((amt - 0.04 - hr * 0.9) / 0.08, 0.0, 1.0);
  if (vis <= 0.0) discard;
  // contours: surfaces seen at a grazing angle (the rim of a petal) light up
  float rim = uARim * pow(1.0 - abs(dot(normalize(geometryNormal), geometryViewDir)), 2.5);
  vec3 fld = uAField > 0.0 ? aField(vAW) : vec3(0.0);
  float tone;
  float ink = aCell(st * s, jx * s, jy * s, L, dLx, dLy, n, vis, rim, fld, tone);
  if (wl > 0.0) {
    float tone2;
    float ink2 = aCell(st * s * 2.0, jx * s * 2.0, jy * s * 2.0, L, dLx, dLy, n + 1.0, vis, rim, fld, tone2);
    ink = mix(ink, ink2, wl);
    tone = mix(tone, tone2, wl);
  }
  vec3 hue = outgoingLight / max(max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)), 1e-4);
  hue = mix(hue, uATint, uATintMix);
  // the golden shimmer on the main front's edge
  hue = mix(hue, vec3(1.0, 0.7, 0.36), uAField * 0.55 * fld.y);
  float write = vis < 1.0 ? 1.6 : 1.0;
  // ink: the glyph in the hue of the lit surface; between the glyphs only a dim body of colour
  // (independent of the light's strength, so a bright surface never turns into a filled plane)
  outgoingLight = hue * ((0.1 + 1.3 * tone) * uAInk * ink * write + uABody * (0.25 + 0.75 * tone));
  outgoingLight *= vis;
#ifdef ASCII_REAL
  // each written cell turns into the real petal
  outgoingLight = mix(outgoingLight, aReal, smoothstep(0.6, 1.0, vis));
 }
#endif
}
`;function u(n,{mode:r=`world`,scale:i=[10,4],cell:o=.35,ink:u=1,body:f=.06,gain:p=1,seed:m=Math.random()*100,wind:h=null,tepal:g=!1,tint:_=null,tintMix:v=0,cellK:y=1,code:b=!1,flow:x=1,sparse:S=.12,rim:C=0,energy:w=null,field:T=0,alt:E=!1,real:D=!1}={}){var O;if(a.off)return d(n,h);D&&a.env&&`envMap`in n&&(n.envMap=a.env,n.envMapIntensity=n.envMapIntensity===1?.55:n.envMapIntensity);let k={uAAtlas:a.atlas,uARamp:a.ramp,uATime:a.time,uACellPx:a.cellPx,uAWave:a.wave,uAWaveAt:a.waveAt,uAWaveR:a.waveR,uAScale:{value:new e(i[0],i[1])},uACell:{value:o},uAInk:{value:u},uABody:{value:f},uAGain:{value:p},uAAmt:{value:1},uASeed:{value:m},uATint:{value:new t(_||`#ffffff`)},uATintMix:{value:_?v:0},uACellK:{value:y},uACode:a.code,uACodeLen:a.codeLen,uAFlow:{value:x},uAEnergy:w||{value:1},uASparse:{value:S},uARim:{value:C},uAField:{value:T},uAAlt:{value:+!!E},uAWaveK:a.waveK,uASrc:a.src,uAExpo:a.expo,...h?{uWindAmt:h.uWindAmt,uWindRoot:h.uWindRoot,uWindH:h.uWindH,uWindSeed:h.uWindSeed,uWindTime:a.time}:{}};n.userData.ascii=k;let A=n.onBeforeCompile,j=(O=n.customProgramCacheKey)==null?void 0:O.bind(n),M=(r===`world`?`#define ASCII_WORLD
`:``)+(h?`#define ASCII_WIND
`:``)+(g?`#define ASCII_TEPAL
`:``)+(b?`#define ASCII_CODE
`:``)+(D?`#define ASCII_REAL
`:``);return n.onBeforeCompile=(e,t)=>{A.call(n,e,t),Object.assign(e.uniforms,k);let r=e.vertexShader;r=r.replace(`#include <common>`,`${M}#include <common>\n${s}`),h&&(r=r.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 aWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
          transformed += inverse(mat3(modelMatrix)) * asciiWind(aWp);
        }`)),r=r.replace(`#include <project_vertex>`,`#include <project_vertex>
      vAW = (modelMatrix * vec4(transformed, 1.0)).xyz;
      vAN = normalize(mat3(modelMatrix) * objectNormal);
      vAUv = uv;`),e.vertexShader=r;let i=e.fragmentShader;i=i.replace(`#include <common>`,`${M}#include <common>\n${c}`),i=i.replace(`#include <opaque_fragment>`,`${l}\n#include <opaque_fragment>`),e.fragmentShader=i},n.customProgramCacheKey=()=>`${j?j():n.type}|ascii-${r}${h?`-wind`:``}${g?`-tepal`:``}${b?`-code`:``}${D?`-real`:``}`,n}function d(e,t){var n;if(e.userData.ascii={uAAmt:{value:1}},!t)return e;let r=e.onBeforeCompile,i=(n=e.customProgramCacheKey)==null?void 0:n.bind(e);return e.onBeforeCompile=(n,i)=>{r.call(e,n,i),Object.assign(n.uniforms,{uWindAmt:t.uWindAmt,uWindRoot:t.uWindRoot,uWindH:t.uWindH,uWindSeed:t.uWindSeed,uWindTime:a.time}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\n${o}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 aWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
          transformed += inverse(mat3(modelMatrix)) * asciiWind(aWp);
        }`)},e.customProgramCacheKey=()=>`${i?i():e.type}|bloom-wind`,e}function f(e,t,n){return{uWindAmt:{value:.035},uWindRoot:{value:e.clone()},uWindH:{value:t},uWindSeed:{value:n}}}async function p(){a.off=!0,document.documentElement.classList.add(`reborn`,`bloom`);let e=new URLSearchParams(location.search);if(e.has(`studio`)){let{startStudio:t}=await i(async()=>{let{startStudio:e}=await import(`./studio-BXpWwrdD.js`);return{startStudio:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url);return t(e)}let{startExperience:t}=await i(async()=>{let{startExperience:e}=await import(`./experience-Da77hy_B.js`);return{startExperience:e}},__vite__mapDeps([9,1,2,3,4,5,6,7,8,10]),import.meta.url);return t(e)}export{u as n,f as r,p as startBloom,a as t};