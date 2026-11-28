import{g as e,h as t,m as n,r}from"./StageBotanical-BPwxwURX.js";import{l as i,r as a,s as o,t as s}from"./index-TDjuX4nJ.js";import{$ as c,B as l,E as u,Fn as d,I as f,L as p,N as m,Pn as h,Sn as g,V as _,W as v,_ as y,_t as b,a as x,at as S,bn as C,d as w,dt as ee,et as T,ft as E,gn as D,gt as O,hn as k,ht as te,i as A,in as j,o as M,p as ne,pn as re,pt as N,r as ie,rn as P,vn as ae,yn as F,z as oe}from"./three.core-E0_13vlq.js";import{i as se,n as I,r as ce,t as le}from"./growth-B1CZO4fm.js";var L={atlas:{value:null},ramp:{value:Array(48).fill(0)},time:{value:0},cellPx:{value:14},wave:{value:1},waveAt:{value:new d(0,6,20)},waveR:{value:40},ready:null};function R(){return L.ready||(L.ready=t({size:64}).then(e=>(L.atlas.value=e.texture,L.ramp.value=e.ramp.slice(),L.coverage=e.coverage,e))),L.ready}var ue=`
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
`,z=`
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
float aCell(vec2 st, vec2 jx, vec2 jy, float L, float dLx, float dLy, float lvl, float vis, out float tone) {
  vec2 cell = floor(st);
  // the light at the cell centre (first-order, from the screen derivatives): one glyph per cell
  vec2 d = cell + 0.5 - st;
  float det = jx.x * jy.y - jy.x * jx.y;
  vec2 p = abs(det) > 1e-12 ? vec2(jy.y * d.x - jy.x * d.y, -jx.y * d.x + jx.x * d.y) / det : vec2(0.0);
  p = clamp(p, vec2(-40.0), vec2(40.0));
  float Lc = max(L + dLx * p.x + dLy * p.y, 0.0) * uAGain;
  tone = clamp(pow(Lc / (Lc + 0.45), 0.85) * 1.12, 0.0, 0.999); // soft: shadow stays sparse, light never clips
  float h = aHash(cell + lvl * 31.7 + uASeed);
  float li = floor(tone * 16.0);
  // living pattern: each cell changes to another glyph of the same tone now and then (cross-faded)
  float ph = uATime * 0.11 + h * 9.0;
  float ep = floor(ph);
  float wv = smoothstep(0.8, 1.0, fract(ph));
  float gA = uARamp[int(li) * 3 + int(aHash(cell + ep + lvl) * 2.999)];
  float gB = uARamp[int(li) * 3 + int(aHash(cell + ep + 1.0 + lvl) * 2.999)];
  // being written: a few frames of scrambled characters at the front of the reveal
  if (vis > 0.0 && vis < 0.55) { gA = 1.0 + floor(aHash(cell + floor(uATime * 18.0)) * 93.0); wv = 0.0; }
  vec2 loc = fract(st);
  if (det < 0.0) loc.y = 1.0 - loc.y; // never mirrored
  vec2 gdx = jx * vec2(0.0625, 0.16667), gdy = jy * vec2(0.0625, 0.16667);
  float ink = aGlyph(gA, loc, gdx, gdy);
  if (wv > 0.0) ink = mix(ink, aGlyph(gB, loc, gdx, gdy), wv);
  return ink;
}
`,de=`
{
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
  float amt = min(uAAmt, uAWave * 1.35 - sp * 0.35);
  float vis = amt >= 0.999 ? 1.0 : clamp((amt - 0.04 - hr * 0.9) / 0.08, 0.0, 1.0);
  if (vis <= 0.0) discard;
  float tone;
  float ink = aCell(st * s, jx * s, jy * s, L, dLx, dLy, n, vis, tone);
  if (wl > 0.0) {
    float tone2;
    float ink2 = aCell(st * s * 2.0, jx * s * 2.0, jy * s * 2.0, L, dLx, dLy, n + 1.0, vis, tone2);
    ink = mix(ink, ink2, wl);
    tone = mix(tone, tone2, wl);
  }
  vec3 hue = outgoingLight / max(max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)), 1e-4);
  hue = mix(hue, uATint, uATintMix);
  float write = vis < 1.0 ? 1.6 : 1.0;
  // ink: the glyph in the hue of the lit surface; between the glyphs only a dim body of colour
  // (independent of the light's strength, so a bright surface never turns into a filled plane)
  outgoingLight = hue * ((0.1 + 1.3 * tone) * uAInk * ink * write + uABody * (0.25 + 0.75 * tone));
  outgoingLight *= vis;
}
`;function B(e,{mode:t=`world`,scale:n=[10,4],cell:r=.35,ink:i=1,body:a=.06,gain:o=1,seed:s=Math.random()*100,wind:c=null,tepal:l=!1,tint:u=null,tintMix:d=0,cellK:f=1}={}){var p;let m={uAAtlas:L.atlas,uARamp:L.ramp,uATime:L.time,uACellPx:L.cellPx,uAWave:L.wave,uAWaveAt:L.waveAt,uAWaveR:L.waveR,uAScale:{value:new h(n[0],n[1])},uACell:{value:r},uAInk:{value:i},uABody:{value:a},uAGain:{value:o},uAAmt:{value:1},uASeed:{value:s},uATint:{value:new w(u||`#ffffff`)},uATintMix:{value:u?d:0},uACellK:{value:f},...c?{uWindAmt:c.uWindAmt,uWindRoot:c.uWindRoot,uWindH:c.uWindH,uWindSeed:c.uWindSeed,uWindTime:L.time}:{}};e.userData.ascii=m;let g=e.onBeforeCompile,_=(p=e.customProgramCacheKey)==null?void 0:p.bind(e),v=(t===`world`?`#define ASCII_WORLD
`:``)+(c?`#define ASCII_WIND
`:``)+(l?`#define ASCII_TEPAL
`:``);return e.onBeforeCompile=(t,n)=>{g.call(e,t,n),Object.assign(t.uniforms,m);let r=t.vertexShader;r=r.replace(`#include <common>`,`${v}#include <common>\n${ue}`),c&&(r=r.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 aWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
          transformed += inverse(mat3(modelMatrix)) * asciiWind(aWp);
        }`)),r=r.replace(`#include <project_vertex>`,`#include <project_vertex>
      vAW = (modelMatrix * vec4(transformed, 1.0)).xyz;
      vAN = normalize(mat3(modelMatrix) * objectNormal);
      vAUv = uv;`),t.vertexShader=r;let i=t.fragmentShader;i=i.replace(`#include <common>`,`${v}#include <common>\n${z}`),i=i.replace(`#include <opaque_fragment>`,`${de}\n#include <opaque_fragment>`),t.fragmentShader=i},e.customProgramCacheKey=()=>`${_?_():e.type}|ascii-${t}${c?`-wind`:``}${l?`-tepal`:``}`,e}function V(e,t,n){return{uWindAmt:{value:.035},uWindRoot:{value:e.clone()},uWindH:{value:t},uWindSeed:{value:n}}}var H=.05,fe=2.39996,pe=[...o.map(e=>({id:e.id,kind:`lily`,name:e.name,latin:e.latin||e.botanical||``,species:e})),...ce.map(e=>({id:e.id,kind:`rose`,name:e.name,latin:e.latin,variant:e}))],U=e=>pe.find(t=>t.id===e)||pe[0],W=[{id:`natural`,name:`natural`,hex:null},{id:`ivory`,name:`ivory`,hex:`#f8efdc`},{id:`blush`,name:`blush`,hex:`#f4b6c6`},{id:`rose`,name:`dusty rose`,hex:`#c58d90`},{id:`burgundy`,name:`burgundy`,hex:`#8a2a42`},{id:`amber`,name:`amber`,hex:`#e2a35e`}],me=e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},he=new Map;function ge(e,t,r){let i=he.get(r);return i||(i=new n(e,512),i.bake(t),he.set(r,i)),i}function _e(e,t,n,r){let i=new S({map:e.albedo,roughness:.55,metalness:0,side:2});i.userData.tint=r,i.onBeforeCompile=e=>{e.uniforms.uTint=r.color,e.uniforms.uTintAmt=r.amt,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;
uniform float uTintAmt;`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D( map, vMapUv + ( gl_FrontFacing ? vec2( 0.0 ) : vec2( 0.0, 0.25 ) ) );
          diffuseColor *= sampledDiffuseColor;
        #endif
        diffuseColor.rgb *= mix( vec3( 1.0 ), uTint, uTintAmt );`)},i.customProgramCacheKey=()=>`reborn-tepal`;let a=t.outer.length,o=.4*(t.outer.width+t.inner.width);return B(i,{mode:`uv`,tepal:!0,scale:[a/(.56*H),o/H],body:.09,ink:1.25,gain:1.05,cellK:.85,wind:n})}function G(e,t,{body:n=.12,rough:r=.5,tint:i=null}={}){let a=new S({vertexColors:!0,roughness:r,metalness:0,side:2});return i&&(a.onBeforeCompile=e=>{e.uniforms.uTint=i.color,e.uniforms.uTintAmt=i.amt,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;
uniform float uTintAmt;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= mix( vec3( 1.0 ), uTint, uTintAmt );`)},a.customProgramCacheKey=()=>`reborn-tinted`),B(a,{mode:`uv`,scale:[t[0]/(.56*H),t[1]/H],body:n,wind:e,ink:1.15,gain:1.05,cellK:.85})}function ve(e,t,n,r){let i={tall:[[0,0],[n*.82,0],[n*.9,t*.06],[n*.86,t*.5],[n*.95,t*.9],[n*1.05,t],[n*.97,t],[n*.8,t*.88]],urn:[[0,0],[n*.6,0],[n*.66,t*.05],[n,t*.38],[n*.95,t*.62],[n*.62,t*.84],[n*.6,t*.93],[n*.74,t],[n*.68,t],[n*.5,t*.9]],bowl:[[0,0],[n*.55,0],[n*.6,t*.08],[n*.95,t*.55],[n,t*.92],[n*1.04,t],[n*.96,t],[n*.85,t*.8]],bud:[[0,0],[n*.7,0],[n,t*.3],[n*.85,t*.7],[n*.45,t*.92],[n*.5,t],[n*.42,t],[n*.32,t*.9]]}[e].map(([e,t])=>new h(e,t)),a=new v(i,48),o=0;for(let e=1;e<i.length;e++)o+=i[e].distanceTo(i[e-1]);let s=B(new S({color:r,roughness:.32,metalness:.05}),{mode:`uv`,scale:[2*Math.PI*n/(.56*.14),o/.14],body:.1,gain:1.05,tint:`#f1e2c2`,tintMix:.25,cellK:1.1}),l=new c(a,s);return l.castShadow=l.receiveShadow=!0,{mesh:l,rimY:t,rimR:{tall:n*.95,urn:n*.6,bowl:n*.95,bud:n*.4}[e],dispose:()=>(a.dispose(),s.dispose())}}function ye(e,t,n,r=1){let i=new p;i.position.copy(t);let a=new p;i.add(a);let o=ve(n.vessel.shape,n.vessel.h,n.vessel.r,n.vessel.color);i.add(o.mesh);let s=new d(t.x,t.y+o.rimY,t.z),l=V(s,3.2,r),u={color:{value:new w(1,1,1)},amt:{value:0}},f={group:i,cfg:{...n},seed:r,rim:s,wind:l,tint:u,reveal:1,model:null,mats:[],stems:[],hit:null,ves:o},m=e=>{let t=W.find(t=>t.id===e)||W[0];f.cfg.tint=t.id,t.hex&&u.color.value.set(t.hex).convertSRGBToLinear(),u.amt.value=t.hex?.85:0};function h(){var t;for(let e of f.stems)a.remove(e);f.stems=[],(t=f.model)==null||t.dispose();let n=U(f.cfg.flower);f.model=n.kind===`rose`?we(n.variant,r,l,u):Ce(e,n.species,l,u),f.mats=f.model.mats,f.model.setOpen(f.cfg.open),g(),_()}function g(){for(let e of f.stems)a.remove(e);f.stems=[];let e=me(r*977+3),t=f.cfg.count,n=o.rimR;for(let r=0;r<t;r++){let i=new p,s=r*fe+e()*.6,c=t===1?0:n*(.25+.45*Math.sqrt((r+.5)/t));i.position.set(Math.cos(s)*c,o.rimY,Math.sin(s)*c);let l=t===1?.03:.06+c/n*.2+e()*.05;i.rotation.set(0,-s,0);let u=new p;u.rotation.z=-l,i.add(u);let d=f.cfg.size*(.9+e()*.16),m=f.model.instance(),h=.15+(1-f.cfg.length)*1.4+c/Math.max(n,.001)*.35+e()*.25;m.position.y=-h*d,m.rotation.y=e()*Math.PI*2,m.scale.setScalar(d),u.add(m),a.add(i),f.stems.push(i)}i.updateMatrixWorld(!0);let s=new ie().setFromObject(i);f.bounds=s,f.hit||(f.hit=new c(new A(1,1,1),new T({visible:!1})),f.hit.userData.arrangement=f);let l=s.getCenter(new d).sub(i.position),u=s.getSize(new d);f.hit.position.copy(l),f.hit.scale.set(Math.max(u.x,1),u.y,Math.max(u.z,1)),f.hit.parent||i.add(f.hit)}function _(e=!0){for(let e of f.mats)e.userData.ascii.uAAmt.value=f.reveal;e&&(o.mesh.material.userData.ascii.uAAmt.value=f.reveal)}return f.setTint=m,f.set=e=>{let t=f.cfg;if(f.cfg={...t,...e},e.tint&&m(e.tint),e.flower&&e.flower!==t.flower)return h();e.open!=null&&f.model.setOpen(f.cfg.open),(e.count!=null||e.size!=null||e.length!=null)&&g()},f.setReveal=(e,{vessel:t=!0}={})=>{f.reveal=e,_(t)},f.update=()=>{var e,t;return(e=(t=f.model).update)==null?void 0:e.call(t)},f.dispose=()=>{var e,t;(e=f.model)==null||e.dispose(),o.dispose(),(t=f.hit)==null||t.geometry.dispose()},m(n.tint||`natural`),h(),f}function be(e,t,n,r){let i=U(t);return i.kind===`rose`?we(i.variant,7,n,r):Ce(e,i.species,n,r)}function xe(e){let t=W.find(t=>t.id===e)||W[0],n=new w(1,1,1);return t.hex&&n.set(t.hex).convertSRGBToLinear(),{color:{value:n},amt:{value:t.hex?.85:0}}}function Se(e){let t=e.index.array,n=e.attributes.position.array,r=[],i=(e,t)=>n[e*3]===n[t*3]&&n[e*3+1]===n[t*3+1]&&n[e*3+2]===n[t*3+2];for(let e=0;e<t.length;e+=3){let n=t[e],a=t[e+1],o=t[e+2];i(n,a)&&i(a,o)||r.push(n,a,o)}e.setIndex(r)}function K(e,t){let n=new c(e,t);return n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,n}function Ce(e,t,n,i){let o=a(t),c=new s(`low`);c.configure(o);let l=I(c.topY),u=new Float32Array(6),d={tepal:_e(ge(e,o,t.id),o,n,i),stem:G(n,[.6,.1],{body:.2}),leaf:G(n,[o.leaves.length,o.leaves.width],{body:.16}),stalk:G(n,[.4,.06],{body:.18}),anther:G(n,[.08,.04],{body:.2,rough:.85})},f={stem:r(c.stem),leaves:r(c.leaves),flowers:c.flowers.map(e=>({f:e,parts:[r(e.tepals,!1),r(e.stalks),r(e.anthers)]}))},m=[],h=!1,g=e=>{e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.attributes.color&&(e.attributes.color.needsUpdate=!0)},_=()=>{for(let e of m)e.fls.forEach((e,t)=>{let n=f.flowers[t].f;e.visible=n.visible,e.matrix.fromArray(n.matrix),e.matrixWorldNeedsUpdate=!0})};return{mats:Object.values(d),topY:c.topY,instance(){let e=new p;e.add(K(f.stem,d.stem),K(f.leaves,d.leaf));let t=f.flowers.map(({parts:t})=>{let n=new p;return n.matrixAutoUpdate=!1,n.add(K(t[0],d.tepal),K(t[1],d.stalk),K(t[2],d.anther)),e.add(n),n});return m.push({g:e,fls:t}),_(),e},setOpen(e){c.update(le(.62+.38*e,l),u),g(f.stem),g(f.leaves),c.changed=!1,h||(Se(f.stem),Se(f.leaves),h=!0);for(let{parts:e}of f.flowers)for(let t of e)g(t);_()},dispose(){f.stem.dispose(),f.leaves.dispose();for(let{parts:e}of f.flowers)for(let t of e)t.dispose();for(let e of Object.values(d))e.dispose()}}}function we(e,t,n,i){let a=new se(e,t);a.update(1);let o=r(a.petals),s=r(a.green),c={petal:G(n,[.32,.28],{body:.08,rough:.6,tint:i}),green:G(n,[2.3,.08],{body:.16,rough:.6})};return{mats:Object.values(c),topY:2.4,instance(){let e=new p,t=new p;return t.position.y=-.55,t.add(K(o,c.petal),K(s,c.green)),e.add(t),e},setOpen(e){if(a.update(.72+.28*e))for(let e of[o,s])e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.attributes.color.needsUpdate=!0},dispose(){o.dispose(),s.dispose();for(let e of Object.values(c))e.dispose()}}}var q={ivory:`#efe2c8`,plaster:`#d8c3a0`,champagne:`#d8bd83`,amber:`#d99854`,burgundy:`#722d40`,pine:`#2a4a3a`,pineDeep:`#203c32`,rose:`#c58d90`,copper:`#b87550`,cocoa:`#4a3326`,wood:`#7a5236`,woodDark:`#4e3322`,marble:`#e9e0d0`,brass:`#c9a35e`},J={x0:-20,x1:20,z0:-18,z1:22,h:19},Te=[{key:`table-centre`,at:[.4,4.7,-.6],cfg:{flower:`casablanca`,count:5,size:1,length:.95,open:1,vessel:{shape:`tall`,h:2.5,r:.62,color:q.ivory}}},{key:`table-left`,at:[-2.9,4.7,1.6],cfg:{flower:`rose-red`,count:9,size:1,length:.55,open:.9,vessel:{shape:`bowl`,h:1.1,r:1.05,color:q.burgundy}}},{key:`table-right`,at:[3.1,4.7,1.4],cfg:{flower:`stargazer`,count:4,size:.95,length:.7,open:.95,vessel:{shape:`bud`,h:1.9,r:.7,color:q.champagne}}},{key:`urn-window`,at:[-13.5,0,7.5],cfg:{flower:`lancifolium`,count:5,size:1.1,length:1,open:1,vessel:{shape:`urn`,h:4.6,r:1.5,color:q.copper}}},{key:`urn-counter`,at:[10.5,0,9.5],cfg:{flower:`longiflorum`,count:5,size:1.05,length:1,open:.9,vessel:{shape:`urn`,h:4.2,r:1.35,color:q.pine}}},{key:`shelf-a`,at:[-5.5,4.25,-16.6],cfg:{flower:`rose-blush`,count:7,size:.85,length:.45,open:.85,vessel:{shape:`bowl`,h:.9,r:.9,color:q.rose}}},{key:`shelf-b`,at:[5,4.25,-16.6],cfg:{flower:`martagon`,count:3,size:.85,length:.5,open:1,vessel:{shape:`bud`,h:1.4,r:.55,color:q.ivory}}},{key:`shelf-c`,at:[-4,8.85,-16.6],cfg:{flower:`muscadet`,count:3,size:.7,length:.35,open:1,vessel:{shape:`tall`,h:1.6,r:.45,color:q.champagne}}},{key:`shelf-d`,at:[4.5,8.85,-16.6],cfg:{flower:`regale`,count:3,size:.7,length:.35,open:.9,vessel:{shape:`tall`,h:1.6,r:.45,color:q.burgundy}}}],Y={establish:{pos:[0,8.6,36],target:[0,7.2,-2],fov:38},overview:{pos:[3.6,10.9,22.5],target:[-.4,7.1,-5],fov:46},gift:{pos:[8.8,9.6,5.2],target:[15.6,6.9,-3.6],fov:40}},X=new d(15.6,5.45,-3.8),Z=new Map;function Q(e,{cell:t=.5,body:n=.06,rough:r=.8,metal:i=0,emissive:a=null,ei:o=0,ink:s=1,gain:c=1,tint:l=`#ecd8ad`,tintMix:u=.55,cellK:d=1.3}={}){let f=[e,t,n,r,i,a,o,s,c,l,u,d].join(`|`),p=Z.get(f);return p||(p=B(new S({color:e,roughness:r,metalness:i,...a?{emissive:a,emissiveIntensity:o}:{}}),{mode:`world`,cell:t,body:n,ink:s,gain:c,seed:Z.size*7.7,tint:l,tintMix:u,cellK:d}),Z.set(f,p)),p}function Ee(e,t=`mid`){let n=new p,r=[],i=(e,t,i,a,o,{cast:s=!0,receive:l=!0,rx:u=0,ry:d=0,rz:f=0}={})=>{let p=new c(e,t);return p.position.set(i,a,o),p.rotation.set(u,d,f),p.castShadow=s,p.receiveShadow=l,n.add(p),r.push(e),p},a=(e,t,n,r,a,o,s,c)=>i(new A(e,t,n),r,a,o,s,c),o=(e,t,n,r,a,o,s,c=32,l)=>i(new y(e,t,n,c),r,a,o,s,l),{x0:s,x1:l,z0:f,z1:m,h:_}=J,b=l-s,x=m-f;a(b,.4,x,Q(q.woodDark,{cell:.42,body:.05,rough:.6,ink:.7}),0,-.2,(f+m)/2,{cast:!1}),o(9.5,9.5,.06,Q(q.burgundy,{cell:.3,body:.06,rough:1,ink:.75}),0,.03,.5,64,{cast:!1});let S=Q(q.plaster,{cell:.55,body:.035,ink:.42,gain:.8}),w=Q(q.pine,{cell:.38,body:.06,rough:.6,ink:.75}),T=Q(q.champagne,{cell:.3,body:.08,rough:.4,metal:.3});a(b,_,.5,S,0,_/2,f-.25,{cast:!1}),a(b,4,.3,w,0,2,f+.15,{cast:!1}),a(b,.25,.45,T,0,4.1,f+.2,{cast:!1}),a(.5,_,x,S,l+.25,_/2,(f+m)/2,{cast:!1}),a(.3,4,x,w,l-.15,2,(f+m)/2,{cast:!1}),a(.45,.25,x,T,l-.2,4.1,(f+m)/2,{cast:!1});let E=3.6,D=14.5;a(.5,_,-9-f,S,s-.25,_/2,(f+-9)/2,{cast:!1}),a(.5,_,m-7,S,s-.25,_/2,(7+m)/2,{cast:!1}),a(.5,E,16,w,s-.25,E/2,-1,{cast:!1}),a(.5,_-D,16,S,s-.25,(D+_)/2,-1,{cast:!1});let k=Q(q.woodDark,{cell:.3,body:.1,rough:.5});for(let e of[-9,-1,7])a(.5,10.9,.32,k,s,9.05,e);for(let e of[E,11.2,D])a(.5,.32,16,k,s,e,-1);a(1.4,.25,16.6,T,s+.5,3.5,-1),a(b,.4,x,Q(q.cocoa,{cell:.6,body:.03,ink:.35}),0,_+.2,(f+m)/2,{cast:!1});for(let e=f+6;e<m;e+=9)a(b,.9,.9,Q(q.woodDark,{cell:.35,body:.06}),0,_-.45,e,{cast:!1});o(5.6,5.6,.35,Q(q.wood,{cell:.25,body:.06,rough:.45,ink:.75}),0,4.52,.4,64),o(.55,.75,4.2,Q(q.woodDark,{cell:.22,body:.08}),0,2.2,.4,24),o(2.2,2.4,.3,Q(q.woodDark,{cell:.22,body:.08}),0,.15,.4,32);let te=Q(q.ivory,{cell:.12,body:.12,rough:.9}),j=Q(`#ffd59a`,{cell:.08,body:.3,emissive:`#ffb45c`,ei:6});for(let[e,t,n]of[[1.6,3.6,.9],[2.3,3,.6],[-.9,3.9,.75]])o(.16,.16,n,te,e,4.7+n/2,t,16),i(new F(.09,10,8),j,e,4.7+n+.12,t,{cast:!1}).scale.set(1,1.7,1);let M=Q(q.pineDeep,{cell:.12,body:.12,rough:.9});for(let e=0;e<6;e++){let t=.6+e*.9;i(new ne(.18,1.3,6),M,Math.cos(t)*4.4,4.8,.4+Math.sin(t)*4.4,{rz:Math.PI/2,ry:-t})}let re=Q(q.woodDark,{cell:.25,body:.05,rough:.5,ink:.7}),N=f+1.3;for(let e of[4.1,8.7,13.3])a(24,.3,2.6,re,0,e,N);for(let e of[-12,0,12])a(.35,13.6,2.6,re,e,6.8,N);for(let e of[-8,-2.5,3,8.5])o(.5,.45,.9,Q(q.champagne,{cell:.12,body:.1,rough:.3}),e,13.9,N,24),i(new F(.1,10,8),j,e,14.5,N,{cast:!1}).scale.set(1,1.6,1);i(new g(2.1,.55,14,48),Q(q.pine,{cell:.14,body:.1,rough:.9}),0,16.4,f+.5),i(new g(.42,.14,8,20),Q(q.burgundy,{cell:.08,body:.12}),0,14.6,f+.9);for(let e=0;e<14;e++){let t=e/14*Math.PI*2;i(new F(.16,10,8),Q(q.brass,{cell:.06,body:.14,rough:.25,metal:.8}),Math.cos(t)*2.1,16.4+Math.sin(t)*2.1,f+1.05,{cast:!1})}a(6.400000000000002,5.1,14,Q(q.pine,{cell:.3,body:.07,rough:.6}),16.4,2.55,-5),a(6.900000000000002,.35,14.5,Q(q.marble,{cell:.22,body:.08,rough:.25}),16.4,5.27,-5),a(.12,4.4,13.4,T,13.18,2.6,-5,{cast:!1}),o(.45,.45,4.2,Q(q.burgundy,{cell:.12,body:.1}),17.8,5.9,-9.2,24,{rx:Math.PI/2}),o(.5,.5,4.2,Q(q.ivory,{cell:.12,body:.1}),18.8,5.95,-9.2,24,{rx:Math.PI/2});for(let[e,t]of[[-.6,q.champagne],[-1.6,q.rose],[.4,q.burgundy]])o(.45,.45,.4,Q(t,{cell:.08,body:.12,rough:.35}),18.5,5.65,e,24);a(1,.7,.08,Q(q.ivory,{cell:.06,body:.14}),14.8,5.8,.6,{rx:-.3});let ie=Q(q.pineDeep,{cell:.18,body:.1,rough:.9}),P=-16.5;o(.9,1.1,1.4,Q(q.copper,{cell:.15,body:.1,rough:.4,metal:.4}),P,.7,-13,24),[[3.2,3.6,2.9],[2.5,3,5],[1.7,2.6,6.9],[.9,2,8.6]].forEach(([e,t,n])=>i(new ne(e,t,18),ie,P,n,-13)),i(new ee(.42),Q(q.champagne,{cell:.06,body:.2,emissive:`#ffcf7a`,ei:2.5}),P,10,-13,{cast:!1});let ae=[Q(q.burgundy,{cell:.06,body:.14,rough:.3,metal:.4}),Q(q.brass,{cell:.06,body:.14,rough:.25,metal:.8})],se=Q(`#ffd9a0`,{cell:.05,body:.3,emissive:`#ffb860`,ei:5});for(let e=0;e<26;e++){let t=2.2+e/26*6.6,n=3.1*(1-(t-1.6)/8.2)+.1,r=e*2.39996;i(new F(e%3==0?.12:.22,10,8),e%3==0?se:ae[e%2],P+Math.cos(r)*n,t,-13+Math.sin(r)*n,{cast:!1})}let I=[],ce=Q(q.brass,{cell:.12,body:.1,rough:.3,metal:.7}),le=Q(`#fff0d4`,{cell:.06,body:.5,emissive:`#ffd08a`,ei:8});for(let[e,t,r,a]of[[0,15.4,.4,1.45],[16.4,14.6,-5,1.25],[0,16.4,-11.5,1.2]]){o(.03,.03,_-t-.8,Q(q.cocoa,{cell:.05}),e,(_+t+.8)/2,r,6,{cast:!1});let s=[[.12,.85],[.3,.8],[a*.55,.45],[a*.95,.04],[a,0],[a*.96,.02],[a*.5,.42],[.1,.78]].map(([e,t])=>new h(e,t*a));i(new v(s,40),ce,e,t,r,{cast:!1}),i(new F(.32,14,10),le,e,t+.1,r,{cast:!1});let c=new O(0xffc98a,0,34,1.6);c.position.set(e,t-.3,r),n.add(c),I.push(c)}let L=new oe(0xffd8a8,2758672,0);n.add(L);let R=new C(0xffd8ac,0,60,.5,.6,1.5);R.position.set(3,18.3,9),R.target.position.set(0,4.6,0),R.castShadow=!0,R.shadow.mapSize.set(t===`low`?1024:2048,t===`low`?1024:2048),R.shadow.bias=-6e-4,R.shadow.normalBias=.03,R.shadow.camera.near=4,R.shadow.camera.far=40,n.add(R,R.target);let ue=new O(0xffa860,0,9,1.8);ue.position.set(1.2,6,3.4),n.add(ue);let z=new C(0xffd6a6,0,30,.42,.8,1.4);z.position.set(X.x-5,X.y+10,X.z+7),z.target.position.copy(X).add(new d(0,2.5,0)),n.add(z,z.target);let de=new u(9414864,0);de.position.set(-40,14,2),n.add(de);let B={lamps:55,key:620,candle:7,amb:.12,window:.3},V=De({x0:-34,x1:s-.6,y0:0,y1:20,z0:-12,z1:10},t===`low`?260:520);n.add(V.points);let H=Te.map((t,r)=>{let i=ye(e,new d(...t.at),t.cfg,r+1);return i.key=t.key,n.add(i.group),i});return{group:n,arrangements:H,hits:H.map(e=>e.hit),lamps:I,setLight(e){let t=(t,n)=>Math.min(1,Math.max(0,(e-t)/(n-t)));L.intensity=B.amb*(.25+.75*t(0,.6)),I[0].intensity=B.lamps*t(.05,.4),I[2].intensity=B.lamps*.8*t(.25,.6),I[1].intensity=B.lamps*.9*t(.4,.8),R.intensity=B.key*t(.1,.55),ue.intensity=B.candle*t(.3,.7),de.intensity=B.window},setGiftLight(e){z.intensity=420*e},update(e){V.mat.uniforms.uTime.value=e},dispose(){for(let e of r)e.dispose();for(let e of Z.values())e.dispose();Z.clear(),V.dispose();for(let e of H)e.dispose()}}}function De(e,t){let n=new Float32Array(t*4),r=11,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<t*4;e++)n[e]=i();let a=new M;a.setAttribute(`position`,new x(new Float32Array(t*3),3)),a.setAttribute(`aSeed`,new x(n,4)),a.boundingSphere=new ae(new d,1e5);let o=new D({uniforms:{uTime:{value:0},uAtlas:L.atlas,uCell:L.cellPx,uMin:{value:new d(e.x0,e.y0,e.z0)},uSize:{value:new d(e.x1-e.x0,e.y1-e.y0,e.z1-e.z0)}},vertexShader:`
      attribute vec4 aSeed;
      uniform float uTime; uniform float uCell; uniform vec3 uMin; uniform vec3 uSize;
      varying float vA; varying float vG;
      void main() {
        vec3 p = uMin + aSeed.xyz * uSize;
        p.y = uMin.y + mod(p.y - uMin.y - uTime * (0.7 + 0.8 * aSeed.w), uSize.y);
        p.z += sin(uTime * 0.4 + aSeed.w * 30.0) * 0.6;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = max(-mv.z, 0.1);
        gl_PointSize = uCell * clamp(14.0 / d, 0.35, 1.4);
        float ry = (p.y - uMin.y) / uSize.y;
        vA = smoothstep(0.0, 0.06, ry) * (1.0 - smoothstep(0.9, 1.0, ry)) * (0.4 + 0.6 * fract(aSeed.w * 7.0));
        vG = aSeed.w < 0.55 ? 10.0 : (aSeed.w < 0.8 ? 14.0 : 11.0);
      }`,fragmentShader:`
      uniform sampler2D uAtlas;
      varying float vA; varying float vG;
      void main() {
        vec2 pc = gl_PointCoord;
        float gx = (pc.x - 0.5) / 0.56 + 0.5;
        if (gx < 0.0 || gx > 1.0) discard;
        float gc = mod(vG, 16.0), gr = floor(vG / 16.0);
        float m = texture2D(uAtlas, vec2((gc + gx) / 16.0, 1.0 - (gr + pc.y) / 6.0)).r;
        gl_FragColor = vec4(vec3(0.82, 0.86, 0.95) * m * vA * 0.9, 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}),s=new b(a,o);return s.frustumCulled=!1,{points:s,mat:o,dispose:()=>(a.dispose(),o.dispose())}}var Oe=2.39996,$=2.2,ke=class{constructor(e,t,n){this.group=new p,this.group.position.copy(n),this.models=[],this.mats=[],this.geos=[];let r=V(new d(n.x,n.y+$,n.z),3,4.2);r.uWindAmt.value=.02;let i=[];for(let n of t){let t=be(e,n.flower,r,xe(n.tint));t.setOpen(n.open??1),this.models.push(t),this.mats.push(...t.mats);for(let e=0;e<Math.max(1,Math.min(5,n.count||3));e++)i.push({model:t,size:Math.max(.75,Math.min(1.2,n.size||1))})}i.sort((e,t)=>t.model.topY*t.size-e.model.topY*e.size);let a=Math.min(i.length,15);for(let e=0;e<a;e++){let{model:t,size:n}=i[e],r=(e+.5)/a,o=e*Oe,s=new p;s.position.set(Math.cos(o)*.1*Math.sqrt(e),$,Math.sin(o)*.1*Math.sqrt(e)),s.rotation.y=-o;let c=new p;c.rotation.z=-(.06+.42*Math.sqrt(r)),s.add(c);let l=t.instance();l.scale.setScalar(n*.92),l.position.y=-(.45+.4*Math.sqrt(r))*n,l.rotation.y=e*1.7,c.add(l),this.group.add(s)}let o=(e,t,n)=>{let i=new v(t.map(([e,t])=>new h(e,t)),56),a=B(new S({color:e,roughness:.85,side:2}),{mode:`uv`,scale:[56/.56/n,t.length*1.6/n],body:.1,wind:r}),o=new c(i,a);return o.castShadow=o.receiveShadow=!0,this.group.add(o),this.geos.push(i),this.mats.push(a),o};o(`#f1e6cf`,[[.25,.05],[.5,$*.55],[.7,$],[1.25,2.9000000000000004],[1.75,3.3000000000000003]],5.5).rotation.y=.4,o(`#7a2a40`,[[.3,0],[.56,$*.55],[.78,2.1500000000000004],[1.2,2.6500000000000004],[1.55,2.95]],5);let s=B(new S({color:`#d8bd83`,roughness:.35,metalness:.35}),{mode:`world`,cell:.08,body:.14});this.mats.push(s);let l=(e,t,n,r,i=0,a=0,o=0)=>{let l=new c(e,s);return l.position.set(t,n,r),l.rotation.set(i,a,o),l.castShadow=!0,this.group.add(l),this.geos.push(e),l};l(new g(.86,.09,8,40),0,2.1,0,Math.PI/2),l(new g(.32,.07,8,24),.55,2.1500000000000004,.75,.2,.6,.9),l(new g(.32,.07,8,24),-.05,2.1500000000000004,.95,.2,-.6,-.9),l(new A(.16,1.3,.03),.35,1.4000000000000001,.86,0,.3,.25),l(new A(.16,1.1,.03),.05,1.4500000000000002,.95,0,-.2,-.2);let u=B(new S({color:`#f6eedd`,roughness:.9}),{mode:`world`,cell:.07,body:.16});this.mats.push(u);let f=new c(new A(1.25,.82,.04),u);f.position.set(1.15,.42,1.25),f.rotation.set(-.25,-.7,0),f.castShadow=!0,this.group.add(f),this.geos.push(f.geometry),this.group.updateMatrixWorld(!0),this.bounds=new ie().setFromObject(this.group)}setReveal(e){for(let t of this.mats)t.userData.ascii.uAAmt.value=e}dispose(e){var t;e.remove(this.group);for(let e of this.models)e.dispose();for(let e of this.geos)e.dispose();for(let e of this.mats)(t=e.dispose)==null||t.call(e)}},Ae=(e,t,n,r)=>Number.isFinite(+e)?Math.min(n,Math.max(t,+e)):r,je=(e,t)=>String(e??``).replace(/[\u0000-\u001f\u007f<>]/g,``).slice(0,t);function Me({b:e,card:t}){let n={v:1,b:e.map(e=>[e.flower,e.tint,e.count,+e.size.toFixed(2),+e.open.toFixed(2),+e.length.toFixed(2)]),c:t?{t:je(t.to,40),m:je(t.msg,180)}:null},r=new TextEncoder().encode(JSON.stringify(n)),i=``;for(let e of r)i+=String.fromCharCode(e);return btoa(i).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function Ne(e){let t=/[#&]g=([A-Za-z0-9_-]{4,4000})/.exec(e||``);if(!t)return null;try{let e=atob(t[1].replace(/-/g,`+`).replace(/_/g,`/`)),n=JSON.parse(new TextDecoder().decode(Uint8Array.from(e,e=>e.charCodeAt(0))));if((n==null?void 0:n.v)!==1||!Array.isArray(n.b))return null;let r=n.b.slice(0,4).map(([e,t,n,r,i,a])=>({flower:pe.some(t=>t.id===e)?e:null,tint:W.some(e=>e.id===t)?t:`natural`,count:Math.round(Ae(n,1,5,3)),size:Ae(r,.75,1.2,1),open:Ae(i,0,1,1),length:Ae(a,0,1,.7)})).filter(e=>e.flower);return r.length?{b:r,card:n.c?{to:je(n.c.t,40),msg:je(n.c.m,180)}:null}:null}catch{return null}}var Pe=`lily-reborn-seen`,Fe=class{constructor({renderer:e,scene:t,camera:n,shop:r,ui:i,wordmark:a,reduced:o,params:s}){Object.assign(this,{renderer:e,scene:t,camera:n,shop:r,ui:i,wordmark:a,reduced:o,params:s}),this.state=`intro`,this.rig={pos:new d,target:new d,fov:40},this.focusA=null,this.bag=[],this.bouquet=null,this.tl=null,this.ray=new j,this.ndc=new h,this.W=1,this.H=1,this.light={t:0},this.look={yaw:0,pitch:0},this._shadowFrames=0,i.on({skip:()=>this.skip(),tap:(e,t)=>this.tap(e,t),back:()=>{var e;return(e=history.state)!=null&&e.lily?history.back():this.back()},change:e=>this.change(e),add:()=>this.addToBag(),bind:()=>this.toBouquet(),share:e=>this.share(e),enter:()=>this.toOverview(),drag:(e,t)=>this.drag(e,t)}),addEventListener(`popstate`,()=>this.back(!0)),addEventListener(`keydown`,e=>{e.key===`Escape`&&this.back(),(e.key===`Enter`||e.key===` `)&&this.state===`intro`&&this.skip()})}resize(e,t){var n;this.W=e,this.H=t,this.state===`focus`&&this.focusA&&!((n=this.tl)!=null&&n.isActive())&&this.rigTo(this.frameOf(this.focusA),.4)}applyShot(e){this.rig.pos.set(...e.pos),this.rig.target.set(...e.target),this.rig.fov=e.fov,this._applyRig(0)}_applyRig(e){let t=this.camera,n=this.rig,r=+!this.reduced;t.position.set(n.pos.x+Math.sin(e*.21)*.06*r,n.pos.y+Math.sin(e*.17+1)*.04*r,n.pos.z);let i=n.target.x-n.pos.x,a=n.target.z-n.pos.z,o=Math.cos(this.look.yaw),s=Math.sin(this.look.yaw),c=Math.hypot(i,a);this._tgt??(this._tgt=new d),this._tgt.set(n.pos.x+i*o-a*s,n.target.y+this.look.pitch*c,n.pos.z+i*s+a*o),t.lookAt(this._tgt),Math.abs(t.fov-this.rig.fov)>.001&&(t.fov=this.rig.fov,t.updateProjectionMatrix())}frame(e,t){var n;this._applyRig(t);let r=((n=this.tl)==null?void 0:n.isActive())||this._shadowFrames>0;this.renderer.shadowMap.needsUpdate=r||t%.5<e,this._shadowFrames>0&&this._shadowFrames--}_new(e){var t;return(t=this.tl)==null||t.kill(),this.state=e,this.tl=i.timeline({defaults:{overwrite:`auto`}}),e!==`overview`&&(this.tl.to(this.look,{yaw:0,pitch:0,duration:.9,ease:`power2.inOut`},0),this._aim&&(this._aim.yaw=this._aim.pitch=0)),this.tl}drag(e,t){if(this.state!==`overview`)return;let n=this.look;this._lookTo??(this._lookTo={yaw:i.quickTo(n,`yaw`,{duration:.6,ease:`power3.out`}),pitch:i.quickTo(n,`pitch`,{duration:.6,ease:`power3.out`})}),this._aim??(this._aim={yaw:0,pitch:0}),this._aim.yaw=Math.max(-.75,Math.min(.75,this._aim.yaw+e*1.4)),this._aim.pitch=Math.max(-.12,Math.min(.14,this._aim.pitch-t*.5)),this._lookTo.yaw(this._aim.yaw),this._lookTo.pitch(this._aim.pitch)}rigTo(e,t=1.2,n=`power3.inOut`,r=null){let a=this.rig,o=r||i,s={duration:this.reduced?Math.min(t,.35):t,ease:n},c=o.to(a.pos,{x:e.pos[0],y:e.pos[1],z:e.pos[2],...s},r?0:void 0);return o.to(a.target,{x:e.target[0],y:e.target[1],z:e.target[2],...s},r?0:void 0),o.to(a,{fov:e.fov,...s},r?0:void 0),c}start(){let e=Ne(location.hash),t=(()=>{try{return!!localStorage.getItem(Pe)}catch{return!1}})(),n=this.wordmark,r=this._new(`intro`);this.applyShot(Y.establish),L.wave.value=0,L.waveAt.value.set(...Y.establish.pos),this.shop.setLight(0),n.visible=!0,n.form=0,n.out=0,n.veilAmount=1,this.ui.intro(!0);let a=this.reduced?.01:t?.8:1.25;r.to(n,{form:1,duration:a,ease:`none`}),this.reduced||r.to(n,{shine:1,duration:.8,ease:`sine.inOut`},a*.85),r.addLabel(`out`,a+(this.reduced?.6:t?.25:.55)),r.to(n,{out:1,duration:1,ease:`power2.inOut`},`out`),r.to(n,{veilAmount:0,duration:1.3,ease:`sine.inOut`},`out+=0.1`),r.to(L.wave,{value:1,duration:this.reduced?.6:2,ease:`power1.inOut`},`out`),r.to(this.light,{t:1,duration:this.reduced?.6:2.2,ease:`sine.inOut`,onUpdate:()=>this.shop.setLight(this.light.t)},`out`),r.call(()=>this.ui.logo(!0),null,`out+=0.75`),e||(this.reduced?this.applyShot(Y.overview):r.add(this.rigTo(Y.overview,2.7,`power2.inOut`,i.timeline()),`out`)),r.call(()=>{n.visible=!1,this.ui.intro(!1);try{localStorage.setItem(Pe,`1`)}catch{}e?this._enterGift(e):(this.state=`overview`,this.ui.hint(`tap a flower`))})}skip(){this.state===`intro`&&this.tl&&this.tl.timeScale(5)}toOverview(){this.shop.setGiftLight(0),this.ui.gift(!1);let e=this._new(`overview`);this.focusA=null,this.ui.panel(null),this.ui.giftPanel(!1),this.ui.hint(`tap a flower`),e.add(this.rigTo(Y.overview,1.3,`power3.inOut`,i.timeline()),0)}tap(e,t){if(this.state===`intro`)return this.skip();if(this.state===`bouquet`||this.state===`gift`)return;this.ndc.set(e/this.W*2-1,1-t/this.H*2),this.ray.setFromCamera(this.ndc,this.camera);let n=this.ray.intersectObjects(this.shop.hits,!1)[0];n?this.focus(n.object.userData.arrangement):this.state===`focus`&&this.back()}frameOf(e){return this.frameBox(new ie().setFromObject(e.group))}frameBox(e,t=.12){let n=e.getCenter(new d),r=e.getSize(new d),i=36*Math.PI/360,a=this.W/this.H,o=this.W<720?.4:0,s=1-o,c=r.y*1.12/2/Math.tan(i)/s,l=Math.max(r.x,r.z)*1.15/2/(Math.tan(i)*a),u=Math.max(c,l,4.5),f=new d(Y.overview.pos[0]*.5,n.y,Y.overview.pos[2]*.6).sub(n).setY(0).normalize();isFinite(f.x)||f.set(0,0,1);let p=n.clone().addScaledVector(f,u).add(new d(0,r.y*t,0));p.x=Math.min(J.x1-1.5,Math.max(J.x0+1.5,p.x)),p.z=Math.min(J.z1+14,Math.max(J.z0+2,p.z));let m=n.clone().add(new d(0,-r.y*o*.62,0));return{pos:p.toArray(),target:m.toArray(),fov:36}}focus(e){if(this.focusA===e&&this.state===`focus`)return;this.state!==`focus`&&history.pushState({lily:`focus`},``);let t=this._new(`focus`);this.focusA=e,this.ui.hint(null),t.add(this.rigTo(this.frameOf(e),1.15,`power3.inOut`,i.timeline()),0),this.ui.panel(e.cfg,U(e.cfg.flower),this.bag.length)}back(e=!1){var t;this.state===`focus`?this.toOverview():this.state===`bouquet`?this.focusA?this.focus(this.focusA):this.toOverview():this.state===`gift`&&this.toOverview(),!e&&(t=history.state)!=null&&t.lily&&history.replaceState(null,``)}change(e){let t=this.focusA;if(!t)return;let n=i.timeline();if(e.flower&&e.flower!==t.cfg.flower)n.to(t,{reveal:0,duration:.3,ease:`sine.in`,onUpdate:()=>t.setReveal(t.reveal,{vessel:!1})}),n.call(()=>{t.set({flower:e.flower,tint:`natural`}),t.setReveal(0,{vessel:!1}),this.ui.panel(t.cfg,U(t.cfg.flower),this.bag.length)}),n.to(t,{reveal:1,duration:.7,ease:`sine.out`,onUpdate:()=>t.setReveal(t.reveal,{vessel:!1})}),n.call(()=>this.rigTo(this.frameOf(t),.8,`power2.inOut`));else if(e.open!=null){let r={v:t.cfg.open};n.to(r,{v:e.open,duration:.6,ease:`power2.out`,onUpdate:()=>t.set({open:r.v})})}else e.tint?t.set({tint:e.tint}):(n.to(t,{reveal:0,duration:.18,ease:`sine.in`,onUpdate:()=>t.setReveal(t.reveal,{vessel:!1})}),n.call(()=>t.set(e)),n.to(t,{reveal:1,duration:.4,ease:`sine.out`,onUpdate:()=>t.setReveal(t.reveal,{vessel:!1})}),n.call(()=>this.rigTo(this.frameOf(t),.7,`power2.inOut`)));this._shadowFrames=60}addToBag(){let e=this.focusA;if(!e)return;let t=e.cfg,n={flower:t.flower,tint:t.tint,count:Math.min(t.count,5),size:t.size,open:t.open,length:t.length},r=this.bag.findIndex(e=>e.flower===n.flower&&e.tint===n.tint);r>=0?this.bag[r]=n:this.bag.push(n),this.bag.length>4&&this.bag.shift(),this.ui.bag(this.bag.length),this.ui.toast(`${U(t.flower).name} · in the bouquet`)}toBouquet(e=this.bag,t=null,n=!1){if(!e.length)return;this.state!==`bouquet`&&!n&&history.pushState({lily:`bouquet`},``);let r=this._new(n?`gift`:`bouquet`);this.ui.panel(null),this.ui.hint(null),this.bouquet&&this.bouquet.dispose(this.scene),this.bouquet=new ke(this.renderer,e,X),this.scene.add(this.bouquet.group),this.bouquet.setReveal(0),this._shadowFrames=90;let a={v:0};this._aim&&(this._aim.yaw=this._aim.pitch=0),r.add(this.rigTo(this.frameBox(this.bouquet.bounds,.55),1.4,`power3.inOut`,i.timeline()),0);let o={t:0};r.to(o,{t:1,duration:1.2,ease:`sine.out`,onUpdate:()=>this.shop.setGiftLight(o.t)},.2),r.to(a,{v:1,duration:this.reduced?.4:1.6,ease:`sine.inOut`,onUpdate:()=>this.bouquet.setReveal(a.v)},.5),r.call(()=>n?this.ui.gift(t):this.ui.giftPanel(!0),null,.9)}_enterGift(e){this.ui.intro(!1),this.toBouquet(e.b,e.card,!0)}giftLink(e){return`${location.origin}${location.pathname}${location.search}#g=${Me({b:this.bag,card:e})}`}async share(e){if(!this.bag.length)return;let t=this.giftLink(e);try{if(navigator.share){await navigator.share({title:`LILY.exe`,text:`A bouquet for you.`,url:t});return}}catch(e){if((e==null?void 0:e.name)===`AbortError`)return}try{await navigator.clipboard.writeText(t),this.ui.toast(`link copied`)}catch{this.ui.showLink(t)}}},Ie=`
precision highp float;
in vec2 position;      // quad corner 0..1
in vec2 aTarget;       // px (CSS), y down
in vec2 aStart;
in vec4 aData;         // glyph, tone, delay, seed
uniform vec2 uRes;
uniform float uCell;   // CSS px line height
uniform float uForm;
uniform float uOut;
uniform vec2 uCenter;  // word centre (CSS px)
uniform vec2 uLogo;    // logo centre (CSS px)
uniform float uLogoScale;
uniform float uTime;
uniform float uShine;
out vec2 vUv;
out vec3 vCol;
out float vA;

float h1(float n) { return fract(sin(n * 12.9898) * 43758.5453); }

void main() {
  float glyph = aData.x, tone = aData.y, delay = aData.z, seed = aData.w;
  float p = clamp((uForm - delay * 0.4) / 0.6, 0.0, 1.0);
  float e = 1.0 - pow(1.0 - p, 3.0);
  // a curved path: start -> a swirl point -> the letter
  vec2 d = aTarget - aStart;
  vec2 n = normalize(vec2(-d.y, d.x) + 1e-4);
  vec2 ctrl = mix(aStart, aTarget, 0.55) + n * (h1(seed) - 0.5) * length(d) * 0.6;
  vec2 q = mix(mix(aStart, ctrl, e), mix(ctrl, aTarget, e), e);
  // out: the word glides into the logo
  float o = uOut * uOut * (3.0 - 2.0 * uOut);
  vec2 logoPos = uLogo + (aTarget - uCenter) * uLogoScale;
  q = mix(q, logoPos, o);
  float cell = uCell * mix(1.0, uLogoScale, o);
  // glyph: scrambled while travelling, the ramp's glyph once it has arrived
  float g = p < 0.82 ? 1.0 + floor(h1(seed + floor(uTime * 14.0 + seed * 3.0)) * 93.0) : glyph;
  vec2 corner = (position - 0.5) * vec2(cell * 0.6, cell);
  vec2 px = q + corner;
  gl_Position = vec4(px.x / uRes.x * 2.0 - 1.0, 1.0 - px.y / uRes.y * 2.0, 0.0, 1.0);
  float gc = mod(g, 16.0), gr = floor(g / 16.0);
  vUv = vec2((gc + position.x) / 16.0, 1.0 - (gr + 1.0 - position.y) / 6.0);
  // colour: champagne at the top, ivory in the heart, a warm copper foot; the sweep of light
  float v = clamp((aTarget.y - (uCenter.y - uCell * 9.0)) / (uCell * 18.0), 0.0, 1.0);
  vec3 champagne = vec3(0.85, 0.74, 0.51), ivory = vec3(0.97, 0.94, 0.86), copper = vec3(0.78, 0.5, 0.33);
  vec3 col = v < 0.5 ? mix(champagne, ivory, v * 2.0) : mix(ivory, copper, (v - 0.5) * 2.0);
  float sweep = exp(-pow((aTarget.x - mix(uCenter.x - 260.0, uCenter.x + 260.0, uShine)) / 46.0, 2.0)) * step(0.01, uShine) * step(uShine, 0.99);
  col = col * (0.85 + 0.55 * tone) + vec3(1.0, 0.9, 0.7) * sweep * 0.9;
  col *= 1.0 + 0.8 * (1.0 - smoothstep(0.75, 1.0, p)) * step(0.01, p); // the write head glows
  vCol = col;
  vA = step(0.0005, uForm) * (0.3 + 0.7 * smoothstep(0.0, 0.35, p)) * (1.0 - smoothstep(0.75, 1.0, o)); // there at once, brightening as it lands
}
`,Le=`
precision highp float;
uniform sampler2D uAtlas;
in vec2 vUv;
in vec3 vCol;
in float vA;
layout(location = 0) out vec4 fragColor;
void main() {
  float m = texture(uAtlas, vUv, -0.6).r; // a little sharper than the mip would give
  fragColor = vec4(vCol * m * vA, 1.0);
}
`,Re=`
precision highp float;
in vec3 position;
void main() { gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }
`,ze=`
precision highp float;
uniform vec3 uColor;
uniform float uVeil;
layout(location = 0) out vec4 fragColor;
void main() { fragColor = vec4(uColor, uVeil); }
`,Be=`LILY`,Ve=`"Cormorant Garamond", "Times New Roman", serif`,He=class{constructor(e,t){this.r=e,this.ascii=t,this.visible=!0,this.scene=new k,this.cam=new E(-1,1,1,-1,0,1),this.u={uRes:{value:new h(1,1)},uCell:{value:6},uForm:{value:0},uOut:{value:0},uCenter:{value:new h},uLogo:{value:new h(60,30)},uLogoScale:{value:.2},uTime:{value:0},uShine:{value:0},uAtlas:t.atlas},this.mat=new P({glslVersion:f,uniforms:this.u,vertexShader:Ie,fragmentShader:Le,transparent:!0,blending:2,depthTest:!1,depthWrite:!1,side:2}),this.veilMat=new P({glslVersion:f,uniforms:{uColor:{value:new d(.071,.047,.039)},uVeil:{value:1}},vertexShader:Re,fragmentShader:ze,transparent:!0,blending:1,depthTest:!1,depthWrite:!1}),this.veil=new c(new te(1,1),this.veilMat),this.veil.renderOrder=0,this.veil.frustumCulled=!1,this.scene.add(this.veil),this.mesh=null}async init(){try{await Promise.race([document.fonts.load(`300 160px ${Ve}`),new Promise(e=>setTimeout(e,1500))])}catch{}}get form(){return this.u.uForm.value}set form(e){this.u.uForm.value=e}get out(){return this.u.uOut.value}set out(e){this.u.uOut.value=e}get shine(){return this.u.uShine.value}set shine(e){this.u.uShine.value=e}get veilAmount(){return this.veilMat.uniforms.uVeil.value}set veilAmount(e){this.veilMat.uniforms.uVeil.value=e}resize(e,t,n){this.W=e,this.H=t,this.u.uRes.value.set(e,t);let r=Math.round(Math.min(e*.33,t*.2,250)),i=Math.max(5.6,r*.048);this.u.uCell.value=i;let a=document.createElement(`canvas`),o=a.getContext(`2d`,{willReadFrequently:!0});o.font=`300 ${r}px ${Ve}`;let s=r*.16,u=[...Be].map(e=>o.measureText(e).width),f={LI:-.02,IL:-.02,LY:-.07},p=0,m=[];[...Be].forEach((e,t)=>{m.push(p),p+=u[t]+(t<3?s+(f[e+Be[t+1]]||0)*r:0)});let h=Math.ceil(i*2);a.width=Math.ceil(p+h*2),a.height=Math.ceil(r*1.25+h*2),o.font=`300 ${r}px ${Ve}`,o.textBaseline=`alphabetic`,o.fillStyle=`#fff`;let g=h+r*.96;o.strokeStyle=`#fff`,o.lineWidth=r*.028,[...Be].forEach((e,t)=>{o.fillText(e,h+m[t],g),o.strokeText(e,h+m[t],g)});let v=o.getImageData(0,0,a.width,a.height).data,y=i*.6,b=i,S=Math.floor(a.width/y),C=Math.floor(a.height/b),w=e/2,ee=t*.44,T=w-S*y/2,E=ee-C*b/2;this.u.uCenter.value.set(w,ee);let D=this.ascii.ramp.value,O=[],k=[],te=[],A=1,j=()=>(A=A*16807%0x7fffffff)/0x7fffffff;for(let n=0;n<C;n++)for(let r=0;r<S;r++){let i=0;for(let e=0;e<3;e++)for(let t=0;t<3;t++){let o=Math.floor((r+(t+.5)/3)*y),s=Math.floor((n+(e+.5)/3)*b);i+=v[(s*a.width+o)*4+3]}let o=i/2295;if(o<.34)continue;let s=T+(r+.5)*y,c=E+(n+.5)*b,l=D[Math.min(15,8+Math.floor(o*7.99))*3+Math.floor(j()*2.999)],u=j()*Math.PI*2,d=Math.min(e,t)*(.25+j()*.55);O.push(s,c),k.push(w+Math.cos(u)*d,ee+Math.sin(u)*d*.7),te.push(l,o,Math.min(1,(s-T)/(S*y)*.6+j()*.4),j()*100)}this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose());let M=new _;M.setAttribute(`position`,new x(new Float32Array([0,0,1,0,1,1,0,1]),2)),M.setIndex([0,1,2,0,2,3]),M.setAttribute(`aTarget`,new l(new Float32Array(O),2)),M.setAttribute(`aStart`,new l(new Float32Array(k),2)),M.setAttribute(`aData`,new l(new Float32Array(te),4)),M.instanceCount=O.length/2,M.boundingSphere=new ae(new d,1e6),this.count=M.instanceCount,this.mesh=new c(M,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.scene.add(this.mesh),this.u.uLogoScale.value=24/r;let ne=24/r*p;this.u.uLogo.value.set(22+ne/2+(window.visualViewport,0),32.4),this.logoBox={x:22,y:18,w:ne,h:24,F:24}}warm(){this.render(this.r,0,!0)}render(e,t,n=!1){if(!this.visible&&!n)return;this.u.uTime.value=t;let r=e.autoClear;e.autoClear=!1,e.render(this.scene,this.cam),e.autoClear=r}dispose(){var e;(e=this.mesh)==null||e.geometry.dispose(),this.mat.dispose(),this.veil.geometry.dispose(),this.veilMat.dispose()}},Ue=(e,t,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r},We=class{constructor(e){this.h={};let t=this.root=Ue(`div`,`rb-ui`);t.innerHTML=`
      <div class="rb-logo" aria-hidden="true">LILY<span>.exe</span></div>
      <button class="rb-skip" type="button">tap to skip</button>
      <p class="rb-hint" role="status" aria-live="polite"></p>
      <button class="rb-bag" type="button" aria-label="Bind the bouquet">Bouquet <b>0</b></button>
      <section class="rb-panel" aria-label="Customise these flowers">
        <header class="rb-panel__head">
          <div><h2 class="rb-name"></h2><p class="rb-latin"></p></div>
          <button class="rb-close" type="button" aria-label="Back to the shop">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </header>
        <div class="rb-chips" role="listbox" aria-label="Flower"></div>
        <div class="rb-row"><span class="rb-label">Colour</span><div class="rb-swatches" role="radiogroup" aria-label="Colour"></div></div>
        <div class="rb-row rb-row--split">
          <div class="rb-field"><span class="rb-label">Stems</span>
            <div class="rb-step"><button type="button" data-step="-1" aria-label="Fewer stems">−</button><output class="rb-count">3</output><button type="button" data-step="1" aria-label="More stems">+</button></div>
          </div>
          <div class="rb-field"><span class="rb-label">Size</span>
            <div class="rb-seg" role="radiogroup" aria-label="Size"><button type="button" data-size="0.85">S</button><button type="button" data-size="1">M</button><button type="button" data-size="1.15">L</button></div>
          </div>
        </div>
        <div class="rb-row rb-row--split">
          <label class="rb-field"><span class="rb-label">Stem</span><input class="rb-range" type="range" min="0" max="1" step="0.01" data-key="length" aria-label="Stem length"></label>
          <label class="rb-field"><span class="rb-label">Bloom</span><input class="rb-range" type="range" min="0" max="1" step="0.01" data-key="open" aria-label="Opening"></label>
        </div>
        <button class="rb-primary rb-add" type="button">Add to bouquet</button>
      </section>
      <section class="rb-gift" aria-label="Your bouquet">
        <h2>Your bouquet</h2>
        <label class="rb-input"><span class="rb-label">To</span><input class="rb-to" maxlength="40" autocomplete="off" placeholder="a name"></label>
        <label class="rb-input"><span class="rb-label">Card</span><textarea class="rb-msg" maxlength="180" rows="2" placeholder="a few words"></textarea></label>
        <div class="rb-actions"><button class="rb-primary rb-share" type="button">Share</button><button class="rb-ghost rb-giftback" type="button">Back</button></div>
        <input class="rb-link" readonly aria-label="Link to the bouquet" hidden>
      </section>
      <section class="rb-card" aria-label="A card for you">
        <p class="rb-card__to"></p><p class="rb-card__msg"></p>
        <button class="rb-ghost rb-enter" type="button">Enter the boutique</button>
      </section>
      <p class="rb-toast" role="status" aria-live="polite"></p>`,e.appendChild(t);let n=e=>t.querySelector(e);Object.assign(this.h,{logo:n(`.rb-logo`),skip:n(`.rb-skip`),hint:n(`.rb-hint`),bag:n(`.rb-bag`),panel:n(`.rb-panel`),name:n(`.rb-name`),latin:n(`.rb-latin`),chips:n(`.rb-chips`),sw:n(`.rb-swatches`),count:n(`.rb-count`),gift:n(`.rb-gift`),card:n(`.rb-card`),toast:n(`.rb-toast`),link:n(`.rb-link`)}),this.cfg=null,this.handlers={};for(let e of pe){let t=Ue(`button`,`rb-chip`,e.name);t.type=`button`,t.dataset.flower=e.id,t.setAttribute(`role`,`option`),this.h.chips.appendChild(t)}for(let e of W){let t=Ue(`button`,`rb-swatch`);t.type=`button`,t.dataset.tint=e.id,t.setAttribute(`role`,`radio`),t.setAttribute(`aria-label`,e.name),t.style.setProperty(`--c`,e.hex||`conic-gradient(#f8efdc, #c58d90, #722d40, #d99854, #f8efdc)`),e.hex||t.classList.add(`rb-swatch--natural`),this.h.sw.appendChild(t)}let r=(e,t)=>{var n,r;return(n=(r=this.handlers)[e])==null?void 0:n.call(r,t)};t.addEventListener(`click`,e=>{var t;let i=e.target.closest(`button`);i&&(i.dataset.flower?r(`change`,{flower:i.dataset.flower}):i.dataset.tint?r(`change`,{tint:i.dataset.tint}):i.dataset.size?r(`change`,{size:+i.dataset.size}):i.dataset.step?r(`change`,{count:Math.max(1,Math.min(9,(((t=this.cfg)==null?void 0:t.count)||3)+ +i.dataset.step))}):i.classList.contains(`rb-skip`)?r(`skip`):i.classList.contains(`rb-close`)||i.classList.contains(`rb-giftback`)?r(`back`):i.classList.contains(`rb-add`)?r(`add`):i.classList.contains(`rb-bag`)?r(`bind`):i.classList.contains(`rb-share`)?r(`share`,{to:n(`.rb-to`).value,msg:n(`.rb-msg`).value}):i.classList.contains(`rb-enter`)&&r(`enter`))}),t.addEventListener(`change`,e=>{e.target.matches(`.rb-range`)&&r(`change`,{[e.target.dataset.key]:+e.target.value})});let i=document.getElementById(`stage-wrap`),a=null;i.addEventListener(`pointerdown`,e=>a={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,t:e.timeStamp,drag:!1}),i.addEventListener(`pointermove`,e=>{var t,n;a&&(!a.drag&&Math.hypot(e.clientX-a.x,e.clientY-a.y)>12&&(a.drag=!0),a.drag&&((t=(n=this.handlers).drag)==null||t.call(n,(a.lx-e.clientX)/innerWidth,(e.clientY-a.ly)/innerHeight)),a.lx=e.clientX,a.ly=e.clientY)}),i.addEventListener(`pointerup`,e=>{if(!a)return;let t=Math.hypot(e.clientX-a.x,e.clientY-a.y);if(!a.drag&&t<12&&e.timeStamp-a.t<600){var n,r;let t=i.getBoundingClientRect();(n=(r=this.handlers).tap)==null||n.call(r,e.clientX-t.left,e.clientY-t.top)}a=null})}on(e){this.handlers=e}_show(e,t){e.classList.toggle(`is-on`,!!t),e.toggleAttribute(`inert`,!t)}intro(e){this._show(this.h.skip,e)}logo(e){this._show(this.h.logo,e)}hint(e){this.h.hint.textContent=e||``,this._show(this.h.hint,!!e)}bag(e){this.h.bag.querySelector(`b`).textContent=e,this._show(this.h.bag,e>0)}toast(e){let t=this.h.toast;t.textContent=e,this._show(t,!0),clearTimeout(this._tt),this._tt=setTimeout(()=>this._show(t,!1),1800)}panel(e,t,n=0){var r;if(this.cfg=e,this._show(this.h.panel,!!e),document.documentElement.classList.toggle(`rb-panel-open`,!!e),e){this.h.name.textContent=t.name,this.h.latin.textContent=t.latin||``;for(let t of this.h.chips.children)t.setAttribute(`aria-selected`,t.dataset.flower===e.flower);(r=this.h.chips.querySelector(`[data-flower="${e.flower}"]`))==null||r.scrollIntoView({inline:`center`,block:`nearest`});for(let t of this.h.sw.children)t.setAttribute(`aria-checked`,t.dataset.tint===(e.tint||`natural`));this.h.count.textContent=e.count;for(let t of this.h.panel.querySelectorAll(`[data-size]`))t.setAttribute(`aria-checked`,Math.abs(+t.dataset.size-e.size)<.05);for(let t of this.h.panel.querySelectorAll(`.rb-range`))t.value=e[t.dataset.key];this.bag(n)}}giftPanel(e){this._show(this.h.gift,e),this.h.link.hidden=!0,e&&this._show(this.h.bag,!1)}gift(e){this._show(this.h.card,e!==!1),e!==!1&&(this.h.card.querySelector(`.rb-card__to`).textContent=e!=null&&e.to?`for ${e.to}`:``,this.h.card.querySelector(`.rb-card__msg`).textContent=(e==null?void 0:e.msg)||`A bouquet for you.`)}showLink(e){let t=this.h.link;t.hidden=!1,t.value=e,t.select()}},Ge=new w(`#120c0a`);async function Ke(){var t;document.documentElement.classList.add(`reborn`);let n=new URLSearchParams(location.search),r=matchMedia(`(prefers-reduced-motion: reduce)`).matches||n.get(`motion`)===`reduce`,a=document.getElementById(`stage`),o=new e({canvas:a,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1});if(!o.capabilities.isWebGL2)throw Error(`WebGL2 required`);let s=matchMedia(`(pointer: coarse)`).matches,c=Math.min(window.devicePixelRatio||1,s?2:1.75);o.setPixelRatio(c),o.outputColorSpace=re,o.toneMapping=7,o.toneMappingExposure=1.5,o.shadowMap.enabled=!0,o.shadowMap.type=1,o.shadowMap.autoUpdate=!1,i.ticker.remove(i.updateRoot),i.ticker.lagSmoothing(0),await R();let l=new k;l.background=Ge,l.fog=new m(Ge,42,100);let u=new N(Y.establish.fov,1,.05,140),d=Ee(o,`mid`);l.add(d.group);let f=new We(document.getElementById(`app`)),p=new He(o,L);await p.init();let h=new Fe({renderer:o,scene:l,camera:u,shop:d,ui:f,wordmark:p,reduced:r,params:n}),g=1,_=1,v=()=>{let e=document.getElementById(`stage-wrap`);g=Math.max(1,e.clientWidth||innerWidth),_=Math.max(1,e.clientHeight||innerHeight),o.setSize(g,_,!1),u.aspect=g/_,u.updateProjectionMatrix(),L.cellPx.value=(s?5.6:6.4)*o.getPixelRatio(),p.resize(g,_,o.getPixelRatio()),h.resize(g,_)};v(),addEventListener(`resize`,v),(t=window.visualViewport)==null||t.addEventListener(`resize`,v),d.setLight(1),h.applyShot(Y.overview);let y=new ke(o,[{flower:`casablanca`,count:1,size:1,open:1},{flower:`rose-red`,count:1,size:1,open:1}],X);l.add(y.group),o.shadowMap.needsUpdate=!0;try{await o.compileAsync(l,u)}catch{}o.render(l,u),l.remove(y.group),p.warm(),d.setLight(0);let b=0,x=performance.now(),S=0,C=e=>{S=requestAnimationFrame(C);let t=(e-x)/1e3;x=e,t>.25&&(t=1/60),t<0&&(t=0),b+=t,i.updateRoot(b),L.time.value=b*(r?.35:1),d.update(L.time.value),h.frame(t,b),o.render(l,u),p.render(o,b)};document.addEventListener(`visibilitychange`,()=>{document.hidden?cancelAnimationFrame(S):(x=performance.now(),S=requestAnimationFrame(C))}),S=requestAnimationFrame(C),(n.has(`debug`)||navigator.webdriver)&&(window.__REBORN={renderer:o,scene:l,camera:u,shop:d,director:h,ui:f,wordmark:p,ASCII:L,get clock(){return b}}),h.start()}export{Ke as startReborn};