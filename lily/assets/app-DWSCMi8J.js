import{r as e}from"./three.module-Cryd0F0r.js";import{An as t,F as n,H as r,I as i,J as a,Mn as o,On as s,V as c,a as l,cn as u,ct as d,dn as f,ft as p,i as m,kn as h,s as g,st as _,un as v,ut as y}from"./three.core-CY6ybwAq.js";import{c as b}from"./index-HrbqlVxp.js";var x=[`·`,`.`,`:`,`•`,`-`,`=`,`+`,`*`,`o`,`x`,`%`,`O`,`0`,`8`,`#`,`@`];function S(){let e=document.createElement(`canvas`);e.width=64*x.length,e.height=64;let t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`600 45px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`;let n=x.map(e=>{t.fillStyle=`#000`,t.fillRect(0,0,64,64),t.fillStyle=`#fff`,t.fillText(e,32,33.92);let n=t.getImageData(0,0,64,64).data,r=0;for(let e=0;e<n.length;e+=4)r+=n[e];return{g:e,s:r}}).sort((e,t)=>e.s-t.s);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,n.forEach(({g:e},n)=>t.fillText(e,n*64+32,33.92));let i=new g(e);return i.colorSpace=``,i.minFilter=r,i.magFilter=c,i.generateMipmaps=!0,{tex:i,n:x.length,order:n.map(e=>e.g).join(``)}}function C(){let e=document.createElement(`canvas`);e.width=640,e.height=128;let t=e.getContext(`2d`),n=new g(e);n.colorSpace=``,n.minFilter=c,n.generateMipmaps=!1;let r=null;return{tex:n,aspect:e.width/e.height,set(i){if(i===r)return;r=i,t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textAlign=`left`,t.textBaseline=`middle`;let a=i.toUpperCase(),o=e=>`700 ${e}px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`,s=92,c=e=>(t.font=o(e),[...a].reduce((n,r)=>n+t.measureText(r).width+e*.22,-e*.22));for(;c(s)>e.width*.94&&s>36;)s-=4;t.font=o(s);let l=(e.width-c(s))/2;for(let n of a)t.fillText(n,l,e.height/2+s*.04),l+=t.measureText(n).width+s*.22;n.needsUpdate=!0}}}var w=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,T=`
precision highp float;
uniform sampler2D uScene;
uniform sampler2D uAtlas;
uniform vec2 uGrid;
uniform float uN;
uniform float uExpo;
uniform float uTime;
uniform float uLo, uHi, uGain, uSat, uGlow;
uniform sampler2D uText;
uniform vec4 uTextRect; // where the words sit (uv: x, y of the lower left corner, width, height)
uniform float uTextAmt;
uniform vec3 uTextCol;
varying vec2 vUv;
// three's Neutral tone mapping (the scene's own), applied here: the cells are rendered linear
vec3 neutral(vec3 color) {
  const float StartCompression = 0.8 - 0.04;
  const float Desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < StartCompression) return color;
  float d = 1. - StartCompression;
  float newPeak = 1. - d * d / (peak + d - StartCompression);
  color *= newPeak / peak;
  float g = 1. - 1. / (Desaturation * (peak - newPeak) + 1.);
  return mix(color, vec3(newPeak), g);
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// a glint can overflow the half-float target (inf), and its blurred levels then carry NaN:
// such texels read as nothing instead of grey blocks
vec3 safe(vec3 c) {
  if (any(isnan(c)) || any(isinf(c))) return vec3(0.0);
  return min(c, vec3(24.0));
}
void main() {
  vec2 g = vUv * uGrid;
  vec2 cell = floor(g);
  vec2 f = fract(g);
  vec3 c = safe(textureLod(uScene, (cell + 0.5) / uGrid, 0.0).rgb) * uExpo;
  vec3 t = pow(clamp(neutral(c), 0.0, 1.0), vec3(1.0 / 2.2)); // display values
  float L = dot(t, vec3(0.299, 0.587, 0.114));
  // the four neighbours: where the light changes (a petal's rim, a stem against the dark) the
  // glyph is bright; inside a flat bright area it is a calmer middle glyph — the shapes read
  // like drawn lines, not a block
  vec2 px = 1.0 / uGrid;
  vec3 w = vec3(0.299, 0.587, 0.114);
  float Ln = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(0.5, 1.5)) * px, 0.0).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float Ls = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(0.5, -0.5)) * px, 0.0).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float Le = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(1.5, 0.5)) * px, 0.0).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float Lw = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(-0.5, 0.5)) * px, 0.0).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float edge = clamp((abs(L - Ln) + abs(L - Ls) + abs(L - Le) + abs(L - Lw)) * 1.6, 0.0, 1.0);
  // contrast like the night pieces of code art: the dim room sinks into black, what is lit
  // (blooms, lamps, gold) becomes bright glyphs
  float v = smoothstep(uLo, uHi, L);
  v = clamp(v * mix(0.72, 1.0, edge) + edge * 0.35 * step(uLo, L), 0.0, 1.0);
  // which glyph: by brightness, a little shimmer so flat areas are not one repeated character
  float sh = hash(cell + floor(uTime * 1.5 + hash(cell) * 7.0));
  float idx = clamp(floor(v * (uN - 0.4) + sh * 0.8 - 0.3), 0.0, uN - 1.0);
  // words written in light ("Für Sila"): their cells become bright glyphs in the text's colour,
  // lit one by one from left to right with a little sparkle
  float tm = 0.0;
  if (uTextAmt > 0.0) {
    vec2 tu = ((cell + 0.5) / uGrid - uTextRect.xy) / uTextRect.zw;
    if (tu.x >= 0.0 && tu.y >= 0.0 && tu.x <= 1.0 && tu.y <= 1.0) {
      tm = step(0.5, textureLod(uText, tu, 0.0).r);
      tm *= step(tu.x * 0.82 + hash(cell * 1.7) * 0.18, uTextAmt);
    }
  }
  if (tm > 0.0) {
    idx = uN - 1.0 - floor(sh * 3.0);
    v = 1.0;
  }
  vec2 a = vec2((idx + 0.04 + f.x * 0.92) / uN, 0.04 + f.y * 0.92);
  // gradients of the continuous grid position (not of a, which jumps at every cell border:
  // that would pick a blurred mip along the borders)
  vec2 sc = vec2(0.92 / uN, 0.92);
  vec2 gx = dFdx(g) * sc, gy = dFdy(g) * sc;
  float m = textureGrad(uAtlas, a, gx, gy).r;
  // the glow round a glyph: soft and round, never the whole cell (that read as tiles)
  float r = length(f - 0.5);
  float halo = textureGrad(uAtlas, a, gx * 3.0, gy * 3.0).r * (1.0 - smoothstep(0.18, 0.5, r));
  float mx = max(max(t.r, t.g), t.b);
  // colour: the cell's hue, a little more saturated, as bright as its light
  vec3 hue = t / max(mx, 1e-3);
  hue = mix(vec3(dot(hue, vec3(0.333))), hue, uSat);
  vec3 col = hue * (0.08 + uGain * v);
  if (tm > 0.0) col = uTextCol * (0.85 + 0.3 * sh);
  // light in the air round bright things (the scene, blurred): the glyphs sit in a faint glow
  // four offset taps of a blurred level: soft, no blocks of the tiny mip
  vec2 o = 1.5 / uGrid;
  // (each tap capped: one glint of HDR light must not light a whole block of the blurred level)
  vec3 hz = min(safe(textureLod(uScene, vUv + vec2(o.x, o.y), 1.5).rgb), vec3(1.2)) + min(safe(textureLod(uScene, vUv + vec2(-o.x, o.y), 1.5).rgb), vec3(1.2))
          + min(safe(textureLod(uScene, vUv + vec2(o.x, -o.y), 1.5).rgb), vec3(1.2)) + min(safe(textureLod(uScene, vUv - o, 1.5).rgb), vec3(1.2));
  vec3 air = pow(clamp(neutral(hz * 0.25 * uExpo), 0.0, 1.0), vec3(1.6));
  gl_FragColor = vec4(col * (m + 0.5 * halo) + air * uGlow, 1.0);
}`;function E(e,{cellCss:n=4.2,lo:l=.24,hi:u=1.05,gain:d=1.6,sat:p=1.25,glow:m=.22}={}){let g=S(),b=C(),x=new o(2,2,{type:i,minFilter:r,magFilter:c,generateMipmaps:!0,depthBuffer:!0}),E=new f({vertexShader:w,fragmentShader:T,uniforms:{uScene:{value:x.texture},uAtlas:{value:g.tex},uGrid:{value:new s(1,1)},uN:{value:g.n},uExpo:{value:e.toneMappingExposure},uTime:{value:0},uLo:{value:l},uHi:{value:u},uGain:{value:d},uSat:{value:p},uGlow:{value:m},uText:{value:b.tex},uTextRect:{value:new t(0,0,1,1)},uTextAmt:{value:0},uTextCol:{value:new h(1.9,1.45,.82)}},depthTest:!1,depthWrite:!1}),D=new a(new y(2,2),E);D.frustumCulled=!1;let O=new v;O.add(D);let k=new _(-1,1,1,-1,0,1),A=new s,j={on:!0,cellCss:n,cols:1,rows:1,order:g.order,resize(){e.getSize(A),j.cols=Math.max(24,Math.round(A.x/n)),j.rows=Math.max(24,Math.round(A.y/n)),x.setSize(j.cols*2,j.rows*2),E.uniforms.uGrid.value.set(j.cols,j.rows)},words(e,t,n,r,i){b.set(e);let a=r/b.aspect*(A.x/Math.max(1,A.y));E.uniforms.uTextRect.value.set(t-r/2,n-a/2,r,a),E.uniforms.uTextAmt.value=i},render(t,n,r=0){if(!j.on)return e.render(t,n);E.uniforms.uTime.value=r,E.uniforms.uExpo.value=e.toneMappingExposure,e.setRenderTarget(x),e.render(t,n),e.setRenderTarget(null),e.render(O,k)},dispose(){x.dispose(),E.dispose(),g.tex.dispose()}};return j}var D=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),O=/(\/\/.*$|\/\*.*?\*\/|^\s*\*.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`[^`]*`)|(\b\d+\.?\d*\b)|\b(const|let|var|for|while|return|if|else|function|class|extends|new|export|import|from|of|this|true|false|null|uniform|varying|vec2|vec3|vec4|float)\b/g,k=[`c`,`s`,`n`,`k`];function A(e){let t=``,n=0;for(let r of e.matchAll(O)){t+=D(e.slice(n,r.index));let i=[1,2,3,4].find(e=>r[e]!==void 0);t+=`<i class="${k[i-1]}">${D(r[0])}</i>`,n=r.index+r[0].length}return t+D(e.slice(n))}function j(e,t=null){let n=(t||[{name:`gardenRose.js`,text:`// gardenRose.js — THE FLOWER EXPERIENCE rose: a full, lush garden rose (Rosa × hybrida).
//
// Same botany and stem as botany/Rose.js (sepals, hip, prickles, pinnate leaves, growth), but the
// corolla is rebuilt for close-up beauty:
//   petals   : 40–46 on the golden-angle spiral, broad (as wide as long), obovate with a rounded,
//              faintly notched apex and a narrow claw; finer grids (20 × 14)
//   cross    : every petal is a cupped arc; the inner petals wrap the high centre almost closed,
//              the outer ones open into a shallow bowl
//   margins  : the outer petals' margins roll back (the pointed outline of a hybrid tea seen from
//              the side), their tips curl outwards; a soft ruffle along the edge
//   colour   : a pale claw, the variant's tone, a darker or lighter margin, and depth baked in —
//              the cup darkens towards the heart and between the inner petals (ambient occlusion)
// Geometry only; the material (velvet sheen, two faces, veins, glow) is plants.js + petal.js.

import { Rose } from '../botany/Rose.js';
import { GeoBuffer } from '../botany/GeoBuffer.js';
import { mulberry32 } from '../utils/math.js';
import { bakeAO } from './vertexAO.js';

const TAU = Math.PI * 2;
const GOLDEN = (137.508 * Math.PI) / 180;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;
const lin = (h) => [1, 3, 5].map((k) => Math.pow(parseInt(h.slice(k, k + 2), 16) / 255, 2.2));

// the outer petals are seen large: finer grids; the many small inner ones need fewer cells
const RES = [20, 14];
const RES_IN = [14, 10];

/** Colours per variant (sRGB): claw, heart of the petal, body, margin. n: petals — a full, double garden rose. */
const PALETTE = {
  'rose-red': { n: 72, claw: '#e2bf98', heart: '#560513', body: '#930b21', edge: '#46040f' },
  'rose-blush': { n: 72, claw: '#f5e6c6', heart: '#e2a49f', body: '#f1c7bd', edge: '#f8e4d6' },
  'rose-ivory': { n: 72, claw: '#e9d39c', heart: '#e6cfa4', body: '#f2e4c8', edge: '#faf3e6' },
  'rose-apricot': { n: 72, claw: '#f0cf98', heart: '#de9670', body: '#e6ad8c', edge: '#f4d6bf' },
  'rose-burgundy': { n: 72, claw: '#c99a7a', heart: '#3c0612', body: '#650d22', edge: '#360510' },
};

export class GardenRose extends Rose {
  /** p: the growth state it is built at (the bouquet builds it once, directly at its opening) */
  constructor(variant, seed = 1, p = 1) {
    super(variant, seed);
    const P = PALETTE[variant.id] || PALETTE['rose-red'];
    this.pal = { claw: lin(P.claw), heart: lin(P.heart), body: lin(P.body), edge: lin(P.edge) };
    this.n = P.n;
    const rnd = mulberry32(seed * 7919 + 101);
    this.jit = Array.from({ length: this.n }, () => ({
      len: 1 + (rnd() - 0.5) * 0.14,
      wid: 1 + (rnd() - 0.5) * 0.16,
      tilt: (rnd() - 0.5) * 0.14,
      tone: 1 + (rnd() - 0.5) * 0.1,
      phase: rnd() * TAU,
      curl: 0.8 + rnd() * 0.4,
      az: (rnd() - 0.5) * 0.18,
    }));
    this.petals = new GeoBuffer();
    this.petalGrids = [];
    for (let i = 0; i < this.n; i++) {
      const [nu, nv] = i / (this.n - 1) < 0.45 ? RES : RES_IN;
      this.petalGrids.push(this.petals.addGrid(nu, nv));
    }
    this.petals.finalize();
    this.p = -1;
    this.update(p);
  }

  /** the base class must not build a first shape: this constructor builds its own */
  get deferInit() {
    return true;
  }

  update(p) {
    const changed = super.update(p);
    if (changed) this._depth = false; // the colours were rewritten: the depth must be baked again
    return changed;
  }

  /**
   * Depth: the light dies between the petals and in the heart — ambient occlusion baked into the
   * vertex colours. Once per final shape, and in its own frame (the atelier calls it the frame
   * after the stem was built). Returns true if the colours changed.
   */
  bakeDepth() {
    if (this._depth || !this.pal || this.top < 0.05) return false;
    // pale roses (ivory, apricot, blush) keep their light: the depth is gentler, never grey
    const pale = this.pal.body[0] + this.pal.body[1] + this.pal.body[2] > 1.6;
    // (30.11.: the roses now look at the viewer — a pale heart must stay light, not grey)
    bakeAO(this.petals.pos, this.petals.index, this.petals.col, pale ? { res: 44, reach: 0.15, strength: 0.42, floor: 0.56 } : { res: 44, reach: 0.16, strength: 0.82, floor: 0.22 });
    this._depth = true;
    return true;
  }

  _petal(i, top, bud, open) {
    if (!this.pal) return; // the base constructor's first pass: the real corolla is built after it
    const grid = this.petalGrids[i];
    if (bud <= 0.001) return this._collapse(grid, this.petals);
    const n = this.n;
    const t = i / (n - 1); // 0 = outermost .. 1 = innermost
    const J = this.jit[i];
    const az = i * GOLDEN + J.az;
    const r = [Math.cos(az), 0, Math.sin(az)];
    const tv = [-Math.sin(az), 0, Math.cos(az)];
    const rc = this.receptacle;
    // the outer petals open first, the heart last
    const oi = smooth(t * 0.55, t * 0.55 + 0.45, open);
    const emerge = smooth(0, 0.3, bud);
    const grow = mix(0.55, 1, bud) * emerge;
    // a full, cupped garden rose: the middle petals stay long, so the cup is filled to its rim
    const L = 0.34 * (0.88 + 0.12 * smooth(0, 0.18, t)) * (1 - 0.44 * Math.pow(t, 0.9)) * J.len * grow;
    const W = 0.37 * (1 - 0.42 * t) * J.wid * grow;
    const rb = (0.05 * (1 - 0.8 * t) + 0.006) * bud;
    const o = [rc[0] + r[0] * rb, rc[1] + 0.006 + 0.035 * t * bud, rc[2] + r[2] * rb];
    // profile along the petal: angle from the vertical
    // the outer petals open into a deep bowl (not a flat disc), the inner ones fill it as a rosette
    const tilt = mix(0.05 + 0.1 * (1 - t), mix(0.8, 0.14, Math.pow(t, 0.7)) + J.tilt, oi);
    const reflex = oi * mix(0.6, 0.34, Math.pow(t, 0.6)) * J.curl; // the tip rolls outwards
    const hug = 0.32 * Math.pow(t, 1.4) * (0.4 + 0.6 * oi); // inner petals lean in over the heart
    // the cupped cross-section, the rolled-back margins, the ruffle
    const wrapClosed = clamp(W / (rb + 0.025), 0.8, 3.0);
    const wrap = mix(wrapClosed, mix(1.2, 2.9, Math.pow(t, 1.1)), oi);
    const roll = oi * mix(0.8, 0.14, t) * J.curl;
    const ruffle = 0.055 * oi * (1 - 0.3 * t); // the many inner petals crinkle (an old garden rose)
    const { nu, nv } = grid;
    const Pp = this.petals.pos;
    const Cc = this.petals.col;
    const pal = this.pal;
    let x = 0, y = 0;
    let prevA = 0;
    for (let a = 0; a <= nu; a++) {
      const u = a / nu;
      const ang = tilt - hug * smooth(0.2, 0.75, u) + reflex * Math.pow(smooth(0.5, 1, u), 1.4);
      if (a > 0) {
        const am = 0.5 * (ang + prevA);
        x += (Math.sin(am) * L) / nu;
        y += (Math.cos(am) * L) / nu;
      }
      prevA = ang;
      const sa = Math.sin(ang), ca = Math.cos(ang);
      // tangent T = sa r + ca up ; inner normal N = -ca r + sa up
      const base = 0.18 + 0.82 * Math.pow(Math.sin((Math.min(1, u / 0.62) * Math.PI) / 2), 0.85);
      const tip = u > 0.6 ? Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.6) / 0.4, 2))) : 1;
      const hw = Math.max(1e-4, W * 0.5 * base * tip);
      const phi = wrap * (0.7 + 0.3 * smooth(0, 0.4, u));
      const R = hw / Math.max(1e-3, phi * 0.5);
      for (let b = 0; b <= nv; b++) {
        const v = (b / nv) * 2 - 1;
        const av = Math.abs(v);
        const th = v * phi * 0.5;
        let lat = phi < 1e-3 ? v * hw : R * Math.sin(th);
        let inn = phi < 1e-3 ? 0 : R * (1 - Math.cos(th));
        const mr = roll * hw * Math.pow(smooth(0.45, 1, av), 2) * smooth(0.25, 0.9, u);
        inn -= mr;
        lat *= 1 + 0.1 * (mr / hw);
        inn += ruffle * hw * Math.sin(v * 6.5 + J.phase + u * 4) * Math.pow(smooth(0.55, 1, u), 1.5) * (0.4 + 0.6 * av);
        // a faint notch at the apex
        const notch = 0.03 * L * Math.exp((-v * v) / 0.05) * smooth(0.82, 1, u);
        const cx = x - sa * notch, cy = y - ca * notch;
        const k = (grid.start + a * (nv + 1) + b) * 3;
        Pp[k] = o[0] + r[0] * cx + tv[0] * lat + -ca * r[0] * inn;
        Pp[k + 1] = o[1] + cy + sa * inn;
        Pp[k + 2] = o[2] + r[2] * cx + tv[2] * lat + -ca * r[2] * inn;
        // colour: claw -> heart -> body -> margin, with the depth of the cup baked in
        const g0 = smooth(0, 0.22, u), g1 = smooth(0.12, 0.6, u);
        const e = smooth(0.62, 1, Math.max(u, av * 0.95)) * (0.45 + 0.55 * u);
        let ao = mix(0.42, 1, smooth(0, 0.6, u));
        ao *= mix(1, 0.6, Math.pow(t, 1.5) * (1 - 0.35 * oi)) * (1 - 0.22 * (1 - u) * t);
        ao *= 1 - 0.12 * (1 - av) * (1 - u); // the midline of the claw sits deepest
        for (let c = 0; c < 3; c++) {
          let col = mix(pal.claw[c], pal.heart[c], g0);
          col = mix(col, pal.body[c], g1);
          col = mix(col, pal.edge[c], e * 0.8);
          Cc[k + c] = col * J.tone * ao;
        }
      }
    }
    this.petals.computeNormals(grid);
  }
}
`},{name:`petal.js`,text:`// petal.js — the skin of a real petal (THE FLOWER EXPERIENCE).
//
// A petal is a thin living sheet, not plastic:
//   two faces   : the inner (adaxial) face carries the full colour, the outer (abaxial) face is
//                 paler and a little cooler — every curled-back margin shows it
//   veins       : fine, irregular lines running from the claw to the margin (a few percent only)
//   light       : thin tissue glows where it is seen at a grazing angle (the curled margins, the
//                 rims of the cup) — a cheap stand-in for light passing through the petal
// Chains the material's existing onBeforeCompile (tint) and keeps its program key unique.

import { Color, Vector3, ShaderChunk } from 'three';

// translucency (30.11.): a petal is a few cells thick — light falling on its back passes through
// and lights its front, tinted by the pigment. Without it every petal turned away from a lamp
// went grey (the cream roses looked like paper). In three's direct-light term, for every light.
const LIGHT_THROUGH = ShaderChunk.lights_physical_pars_fragment.replace(
  'vec3 irradiance = dotNL * directLight.color;',
  \`vec3 irradiance = dotNL * directLight.color;
  {
    float through = saturate( - dot( geometryNormal, directLight.direction ) );
    vec3 dc = material.diffuseColor;
    vec3 pigment = dc / max( 1e-3, max( max( dc.r, dc.g ), dc.b ) );
    irradiance += uPTrans * through * directLight.color * mix( vec3( 1.0 ), pigment, 0.65 );
  }\`,
);
if (LIGHT_THROUGH === ShaderChunk.lights_physical_pars_fragment) console.warn('[petal] translucency hook not found (three changed?)');

export function petalSkin(m, { back = '#ffffff', backMix = 0.35, veins = 0.05, veinCount = 18, glow = 0.35, glowColor = null, trans = 0.55 } = {}) {
  const u = {
    uPBack: { value: new Color(back).convertSRGBToLinear() },
    uPBackMix: { value: backMix },
    uPVein: { value: veins },
    uPVeinN: { value: veinCount },
    uPGlow: { value: glow },
    uPGlowC: { value: glowColor ? new Color(glowColor).convertSRGBToLinear() : new Vector3(-1, 0, 0) },
    uPTrans: { value: trans },
  };
  m.userData.petal = u;
  const prev = m.onBeforeCompile;
  const prevKey = m.customProgramCacheKey?.bind(m);
  m.onBeforeCompile = (sh, r) => {
    prev?.call(m, sh, r);
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\\nvarying vec2 vPUv;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\\nvPUv = uv;');
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        \`#include <common>
        varying vec2 vPUv;
        uniform vec3 uPBack; uniform float uPBackMix; uniform float uPVein; uniform float uPVeinN; uniform float uPGlow; uniform vec3 uPGlowC; uniform float uPTrans;
        float pHash(float n) { return fract(sin(n) * 43758.5453); }\`,
      )
      .replace('#include <lights_physical_pars_fragment>', LIGHT_THROUGH)
      .replace(
        '#include <color_fragment>',
        \`#include <color_fragment>
        {
          // veins: lines across the width that fan out from the claw, slightly wavy, uneven strength
          float a = (vPUv.y - 0.5) * (0.35 + 0.65 * vPUv.x);
          float w = a * uPVeinN + 0.6 * sin(vPUv.x * 9.0 + vPUv.y * 5.0);
          float id = floor(w);
          float line = 1.0 - smoothstep(0.0, 0.22, abs(fract(w) - 0.5) * 2.0 - 0.55);
          float v = line * (0.4 + 0.6 * pHash(id + 3.1)) * smoothstep(0.02, 0.25, vPUv.x) * (1.0 - smoothstep(0.85, 1.0, vPUv.x));
          diffuseColor.rgb *= 1.0 - uPVein * v;
          // the outer face: paler
          if (!gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uPBack * 1.25, uPBackMix);
        }\`,
      )
      .replace(
        '#include <opaque_fragment>',
        \`{
          // thin tissue glows at grazing angles (light through the curled margins)
          float g = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
          vec3 gc = uPGlowC.x < 0.0 ? diffuseColor.rgb : uPGlowC;
          outgoingLight += gc * g * uPGlow * (0.6 + 0.4 * vPUv.x);
        }
        #include <opaque_fragment>\`,
      );
  };
  m.customProgramCacheKey = () => \`\${prevKey ? prevKey() : m.type}|petal-skin\`;
  return m;
}
`},{name:`dots.js`,text:`// dots.js — THE FLOWER EXPERIENCE drawn as living code art (Maxi, 2.12.: "wo ist deine Kunst hin").
//
// The real 3D scene (room, bouquet, light) is rendered into a tiny image — one texel per cell of
// a fine character grid (~4 CSS px) — and every cell becomes one glowing glyph on black:
//   brightness -> which glyph (a tiny dot ... '@'), measured by its real ink coverage
//   colour     -> the cell's own hue at full strength (dim cells keep their colour, just smaller)
//   glow       -> a soft halo from a blurred mip of the same glyph
// The 3D scene costs almost nothing at that size; the glyph pass is two texture reads per pixel.

import { WebGLRenderTarget, HalfFloatType, LinearFilter, ShaderMaterial, Mesh, PlaneGeometry, Scene, OrthographicCamera, CanvasTexture, LinearMipmapLinearFilter, NoColorSpace, Vector2, Vector3, Vector4 } from 'three';

// from empty to full; the order is re-sorted by measured ink, so the ramp matches the font
const GLYPHS = ['·', '.', ':', '•', '-', '=', '+', '*', 'o', 'x', '%', 'O', '0', '8', '#', '@'];

function glyphAtlas() {
  const S = 64;
  const canvas = document.createElement('canvas');
  canvas.width = S * GLYPHS.length;
  canvas.height = S;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = \`600 \${Math.round(S * 0.7)}px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace\`;
  // measure each glyph alone, then lay them out from least to most ink
  const ink = GLYPHS.map((g) => {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = '#fff';
    ctx.fillText(g, S / 2, S / 2 + S * 0.03);
    const px = ctx.getImageData(0, 0, S, S).data;
    let s = 0;
    for (let i = 0; i < px.length; i += 4) s += px[i];
    return { g, s };
  }).sort((a, b) => a.s - b.s);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ink.forEach(({ g }, i) => ctx.fillText(g, i * S + S / 2, S / 2 + S * 0.03));
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = NoColorSpace;
  tex.minFilter = LinearMipmapLinearFilter;
  tex.magFilter = LinearFilter;
  tex.generateMipmaps = true;
  return { tex, n: GLYPHS.length, order: ink.map((x) => x.g).join('') };
}

/** A line of words as a mask (white on black), redrawn when the words change. */
function textMask() {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = NoColorSpace;
  tex.minFilter = LinearFilter;
  tex.generateMipmaps = false;
  let current = null;
  return {
    tex,
    aspect: canvas.width / canvas.height,
    set(words) {
      if (words === current) return;
      current = words;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      // dot-matrix lettering reads in spaced capitals (small letters' bowls and dots break up at
      // ~10 cells per letter): a plain bold sans, every letter set on its own with air between
      const caps = words.toUpperCase();
      const face = (s) => \`700 \${s}px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif\`;
      let size = 92;
      const width = (s) => {
        ctx.font = face(s);
        return [...caps].reduce((w, ch) => w + ctx.measureText(ch).width + s * 0.22, -s * 0.22);
      };
      while (width(size) > canvas.width * 0.94 && size > 36) size -= 4;
      ctx.font = face(size);
      let x = (canvas.width - width(size)) / 2;
      for (const ch of caps) {
        ctx.fillText(ch, x, canvas.height / 2 + size * 0.04);
        x += ctx.measureText(ch).width + size * 0.22;
      }
      tex.needsUpdate = true;
    },
  };
}

const VERT = /* glsl */ \`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }\`;

const FRAG = /* glsl */ \`
precision highp float;
uniform sampler2D uScene;
uniform sampler2D uAtlas;
uniform vec2 uGrid;
uniform float uN;
uniform float uExpo;
uniform float uTime;
uniform float uLo, uHi, uGain, uSat, uGlow;
uniform sampler2D uText;
uniform vec4 uTextRect; // where the words sit (uv: x, y of the lower left corner, width, height)
uniform float uTextAmt;
uniform vec3 uTextCol;
varying vec2 vUv;
// three's Neutral tone mapping (the scene's own), applied here: the cells are rendered linear
vec3 neutral(vec3 color) {
  const float StartCompression = 0.8 - 0.04;
  const float Desaturation = 0.15;
  float x = min(color.r, min(color.g, color.b));
  float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
  color -= offset;
  float peak = max(color.r, max(color.g, color.b));
  if (peak < StartCompression) return color;
  float d = 1. - StartCompression;
  float newPeak = 1. - d * d / (peak + d - StartCompression);
  color *= newPeak / peak;
  float g = 1. - 1. / (Desaturation * (peak - newPeak) + 1.);
  return mix(color, vec3(newPeak), g);
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
// a glint can overflow the half-float target (inf), and its blurred levels then carry NaN:
// such texels read as nothing instead of grey blocks
vec3 safe(vec3 c) {
  if (any(isnan(c)) || any(isinf(c))) return vec3(0.0);
  return min(c, vec3(24.0));
}
void main() {
  vec2 g = vUv * uGrid;
  vec2 cell = floor(g);
  vec2 f = fract(g);
  vec3 c = safe(textureLod(uScene, (cell + 0.5) / uGrid, 0.0).rgb) * uExpo;
  vec3 t = pow(clamp(neutral(c), 0.0, 1.0), vec3(1.0 / 2.2)); // display values
  float L = dot(t, vec3(0.299, 0.587, 0.114));
  // the four neighbours: where the light changes (a petal's rim, a stem against the dark) the
  // glyph is bright; inside a flat bright area it is a calmer middle glyph — the shapes read
  // like drawn lines, not a block
  vec2 px = 1.0 / uGrid;
  vec3 w = vec3(0.299, 0.587, 0.114);
  float Ln = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(0.5, 1.5)) * px, 0.0).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float Ls = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(0.5, -0.5)) * px, 0.0).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float Le = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(1.5, 0.5)) * px, 0.0).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float Lw = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(-0.5, 0.5)) * px, 0.0).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float edge = clamp((abs(L - Ln) + abs(L - Ls) + abs(L - Le) + abs(L - Lw)) * 1.6, 0.0, 1.0);
  // contrast like the night pieces of code art: the dim room sinks into black, what is lit
  // (blooms, lamps, gold) becomes bright glyphs
  float v = smoothstep(uLo, uHi, L);
  v = clamp(v * mix(0.72, 1.0, edge) + edge * 0.35 * step(uLo, L), 0.0, 1.0);
  // which glyph: by brightness, a little shimmer so flat areas are not one repeated character
  float sh = hash(cell + floor(uTime * 1.5 + hash(cell) * 7.0));
  float idx = clamp(floor(v * (uN - 0.4) + sh * 0.8 - 0.3), 0.0, uN - 1.0);
  // words written in light ("Für Sila"): their cells become bright glyphs in the text's colour,
  // lit one by one from left to right with a little sparkle
  float tm = 0.0;
  if (uTextAmt > 0.0) {
    vec2 tu = ((cell + 0.5) / uGrid - uTextRect.xy) / uTextRect.zw;
    if (tu.x >= 0.0 && tu.y >= 0.0 && tu.x <= 1.0 && tu.y <= 1.0) {
      tm = step(0.5, textureLod(uText, tu, 0.0).r);
      tm *= step(tu.x * 0.82 + hash(cell * 1.7) * 0.18, uTextAmt);
    }
  }
  if (tm > 0.0) {
    idx = uN - 1.0 - floor(sh * 3.0);
    v = 1.0;
  }
  vec2 a = vec2((idx + 0.04 + f.x * 0.92) / uN, 0.04 + f.y * 0.92);
  // gradients of the continuous grid position (not of a, which jumps at every cell border:
  // that would pick a blurred mip along the borders)
  vec2 sc = vec2(0.92 / uN, 0.92);
  vec2 gx = dFdx(g) * sc, gy = dFdy(g) * sc;
  float m = textureGrad(uAtlas, a, gx, gy).r;
  // the glow round a glyph: soft and round, never the whole cell (that read as tiles)
  float r = length(f - 0.5);
  float halo = textureGrad(uAtlas, a, gx * 3.0, gy * 3.0).r * (1.0 - smoothstep(0.18, 0.5, r));
  float mx = max(max(t.r, t.g), t.b);
  // colour: the cell's hue, a little more saturated, as bright as its light
  vec3 hue = t / max(mx, 1e-3);
  hue = mix(vec3(dot(hue, vec3(0.333))), hue, uSat);
  vec3 col = hue * (0.08 + uGain * v);
  if (tm > 0.0) col = uTextCol * (0.85 + 0.3 * sh);
  // light in the air round bright things (the scene, blurred): the glyphs sit in a faint glow
  // four offset taps of a blurred level: soft, no blocks of the tiny mip
  vec2 o = 1.5 / uGrid;
  // (each tap capped: one glint of HDR light must not light a whole block of the blurred level)
  vec3 hz = min(safe(textureLod(uScene, vUv + vec2(o.x, o.y), 1.5).rgb), vec3(1.2)) + min(safe(textureLod(uScene, vUv + vec2(-o.x, o.y), 1.5).rgb), vec3(1.2))
          + min(safe(textureLod(uScene, vUv + vec2(o.x, -o.y), 1.5).rgb), vec3(1.2)) + min(safe(textureLod(uScene, vUv - o, 1.5).rgb), vec3(1.2));
  vec3 air = pow(clamp(neutral(hz * 0.25 * uExpo), 0.0, 1.0), vec3(1.6));
  gl_FragColor = vec4(col * (m + 0.5 * halo) + air * uGlow, 1.0);
}\`;

/**
 * The glyph renderer. render(scene, camera) replaces renderer.render; resize() after the canvas
 * changes size. cellCss: one cell in CSS pixels.
 */
export function createDots(renderer, { cellCss = 4.2, lo = 0.24, hi = 1.05, gain = 1.6, sat = 1.25, glow = 0.22 } = {}) {
  const atlas = glyphAtlas();
  const text = textMask();
  // mipmapped: the blurred levels give the glow in the air round bright things
  const rt = new WebGLRenderTarget(2, 2, { type: HalfFloatType, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter, generateMipmaps: true, depthBuffer: true });
  const mat = new ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uScene: { value: rt.texture }, uAtlas: { value: atlas.tex }, uGrid: { value: new Vector2(1, 1) }, uN: { value: atlas.n },
      uExpo: { value: renderer.toneMappingExposure }, uTime: { value: 0 },
      uLo: { value: lo }, uHi: { value: hi }, uGain: { value: gain }, uSat: { value: sat }, uGlow: { value: glow },
      uText: { value: text.tex }, uTextRect: { value: new Vector4(0, 0, 1, 1) }, uTextAmt: { value: 0 }, uTextCol: { value: new Vector3(1.9, 1.45, 0.82) },
    },
    depthTest: false,
    depthWrite: false,
  });
  const quad = new Mesh(new PlaneGeometry(2, 2), mat);
  quad.frustumCulled = false;
  const qs = new Scene();
  qs.add(quad);
  const qc = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const size = new Vector2();
  const D = {
    on: true,
    cellCss,
    cols: 1,
    rows: 1,
    order: atlas.order,
    resize() {
      renderer.getSize(size); // CSS pixels
      D.cols = Math.max(24, Math.round(size.x / cellCss));
      D.rows = Math.max(24, Math.round(size.y / cellCss));
      // 2 x 2 texels per cell: the cell's colour is their average (calm, no shimmering edges)
      rt.setSize(D.cols * 2, D.rows * 2);
      mat.uniforms.uGrid.value.set(D.cols, D.rows);
    },
    /** Words written in light: centre (x, y in 0..1 from the lower left), width w, revealed 0..1. */
    words(words, x, y, w, amt) {
      text.set(words);
      const h = (w / text.aspect) * (size.x / Math.max(1, size.y));
      mat.uniforms.uTextRect.value.set(x - w / 2, y - h / 2, w, h);
      mat.uniforms.uTextAmt.value = amt;
    },
    render(scene, camera, time = 0) {
      if (!D.on) return renderer.render(scene, camera);
      mat.uniforms.uTime.value = time;
      mat.uniforms.uExpo.value = renderer.toneMappingExposure;
      renderer.setRenderTarget(rt);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(qs, qc);
    },
    dispose() {
      rt.dispose();
      mat.dispose();
      atlas.tex.dispose();
    },
  };
  return D;
}
`}]).map(e=>({name:e.name,lines:e.text.split(`
`)})),r=document.createElement(`div`);r.className=`lx-code`,r.innerHTML=`
    <div class="lx-hud"><span>@lily.exe</span><span class="lx-stats"></span></div>
    <div class="lx-ed">
      <div class="lx-bar"><span class="lx-file">${D(n[0].name)}</span><span class="lx-run"><b>●</b> running · <em>60</em> fps</span></div>
      <pre class="lx-lines"></pre>
    </div>`,e.appendChild(r);let i=r.querySelector(`.lx-lines`),a=r.querySelector(`.lx-file`),o=r.querySelector(`.lx-run em`),s=r.querySelector(`.lx-stats`),c=0,l=0,u=0,d=0,f=0,p=!1,m=()=>{let e=n[c];l++,l>=e.lines.length&&(c=(c+1)%n.length,l=0,a.textContent=n[c].name)},h=()=>{let e=n[c],t=Math.max(0,l-11+2),r=``;for(let n=t;n<t+11&&n<e.lines.length;n++)r+=`<span class="lx-l${n===l?` cur`:``}"><u>${String(n+1).padStart(4,` `)}</u> ${A(e.lines[n].slice(0,120))}</span>`;i.innerHTML=r};return h(),{el:r,show(e){e!==p&&(p=e,r.classList.toggle(`on`,e))},update(e,t){if(!p)return;d+=e,f++,d>.5&&(o.textContent=String(Math.round(f/d)),d=0,f=0,t&&(s.innerHTML=t.html??`blooms <b>${t.blooms}</b>&nbsp;&nbsp; petals <b>${t.petals.toLocaleString(`en`)}</b>&nbsp;&nbsp; glyphs <b>${t.glyphs.toLocaleString(`en`)}</b>`)),u+=e;let r=!1;for(;u>.11;){var i;for(u-=.11,m();!((i=n[c].lines[l])!=null&&i.trim());)m();r=!0}r&&h()}}}var M=Math.PI*2,N=(e,t,n)=>Math.max(t,Math.min(n,e)),P=(e,t,n)=>e+(t-e)*n,F=(e,t,n)=>[P(e[0],t[0],n),P(e[1],t[1],n),P(e[2],t[2],n)],I=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},L=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],R=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],z=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function B(e){let t=I(L(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));return[t,L(e,t)]}var V={stargazer:{edge:[1,.9,.93],heart:[.97,.36,.6],deep:[.72,.06,.3],spot:[.48,.02,.14],throat:[.95,.75,.55]},casablanca:{edge:[.98,.95,.86],heart:[.97,.93,.8],deep:[.86,.86,.66],spot:null,throat:[.62,.8,.36]},blush:{edge:[1,.86,.88],heart:[.98,.62,.72],deep:[.86,.36,.5],spot:[.62,.12,.28],throat:[.96,.8,.6]}};function H({seed:e=11,density:t=1}={}){let n=b(e),r=(e=0,t=1)=>e+(t-e)*n(),i=[],a=[],o=[],s=[],c=[],l=(e,t,n,r,l=0)=>{i.push(e[0],e[1],e[2]),a.push(t[0],t[1],t[2]),o.push(n[0],n[1],n[2]),s.push(r),c.push(l)},u=e=>Math.max(1,Math.round(e*t)),d=[0,-.85,0],f=(e,t,i,a,o,s)=>{let c=R(d,R(t,d,-1),.25),f=u(Math.round(260*Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])));for(let u=0;u<f;u++){let d=u/f,p=1-d,m=[0,1,2].map(n=>p*p*e[n]+2*p*d*c[n]+d*d*t[n]),[h,g]=B(I([0,1,2].map(n=>2*p*(c[n]-e[n])+2*d*(t[n]-c[n])))),_=r(0,M),v=R(z(h,Math.cos(_)*i),g,Math.sin(_)*i);l(R(m,v),F(a,[.2,.36,.16],.25*n()),I(v),P(o,s,d))}},p=(e,t,i,a,o)=>{let s=V[a],c=I(t),[d,f]=B(c),p=r(0,M);for(let t=0;t<6;t++){let a=t%2==1,m=p+t*M/6,h=R(z(d,Math.cos(m)),f,Math.sin(m)),g=R(z(d,-Math.sin(m)),f,Math.cos(m)),_=i*(a?.96:1)*r(.94,1.06),v=i*(a?.21:.17),y=r(.42,.55),b=r(1.85,2.15),x=[[0,0]],S=.035*i,C=.02*i;for(let e=1;e<=48;e++){let t=e/48,n=y+(b-y)*t**1.6;S+=Math.sin(n)*_/48,C+=Math.cos(n)*_/48,x.push([S,C,n])}x[0]=[.035*i,.02*i,y];let w=e=>v*Math.sin(Math.PI*e**.72)**.8*(1-.12*e),T=r(0,M),E=u(a?1700:1450);for(let t=0;t<E;t++){let t=r(.02,1),a=r(-1,1);if(n()<.28&&(a=Math.sign(a||1)*r(.82,1)),n()>w(t)/v&&n()>.15)continue;let[u,d,f]=x[Math.min(48,Math.floor(t*48))];R(z(h,Math.sin(f)),c,Math.cos(f));let p=R(z(h,-Math.cos(f)),c,Math.sin(f)),m=w(t),_=.07*i*Math.sin(t*23+T+a*2)*Math.abs(a)**2.4*(.35+.65*t),y=.55*a*a*m,b=R(R(e,h,u),c,d);b=R(b,g,a*m),b=R(b,p,y+_);let S=Math.exp(-((a/.62)**2))*(1-.5*t*t),C=F(s.edge,F(s.heart,s.deep,N(1.2-t*1.6,0,1)*.8),S);t<.2&&(C=F(s.throat,C,t/.2)),C=z(C,P(.42,1,t**.6)*P(.72,1,Math.abs(a)));let E=0;s.spot&&t>.12&&t<.62&&n()<.3*S?(C=s.spot,E=.012*i):!s.spot&&t>.08&&t<.42&&n()<.12*S&&(C=[1,1,.97],E=.014*i),E&&(b=R(b,p,E));let D=I(R(p,g,-a*.6));l(b,C,D,o+t*1.15+r(0,.18),+(Math.abs(a)>.9))}}for(let t=0;t<7;t++){let n=t===6,a=p+t*M/6+.5,s=R(z(d,Math.cos(a)),f,Math.sin(a)),m=i*(n?.92:.8)*r(.94,1.04),h=n?.08:.42,g=u(n?110:80),_=e;for(let t=0;t<g;t++){let r=t/g,i=R(R(e,c,m*r),s,m*h*r*r);l(i,n?[.72,.86,.6]:[.82,.9,.7],I(R(s,c)),o+.9+r*.5),_=i}let v=u(n?60:90);for(let e=0;e<v;e++){let e=I([r(-1,1),r(-1,1),r(-1,1)]),t=i*(n?.03:.025),u=n?1:2.2,p=R(z(d,-Math.sin(a)),f,Math.cos(a)),m=R(R(R(_,p,e[0]*t*u),c,e[1]*t),s,e[2]*t);l(m,n?[.55,.68,.3]:[.72,.26,.07],e,o+1.4+r(0,.2),+!n)}}},m=(e,t,n,i)=>{let a=I(t),[o,s]=B(a),c=u(700);for(let t=0;t<c;t++){let t=r(0,1),c=n*.13*Math.sin(Math.PI*t**.55)**.9,u=r(0,M),d=1+.12*Math.cos(u*6),f=R(z(o,Math.cos(u)*c*d),s,Math.sin(u)*c*d),p=R(R(e,a,n*t),f);l(p,F([.42,.62,.3],[.92,.55,.66],N((t-.35)*1.4,0,1)),I(f),i+t*.6)}},h=[],g=[`stargazer`,`casablanca`,`stargazer`,`blush`,`stargazer`],_=[[0,1.85,.2],[-1.4,1.1,.4],[1.4,1.2,.3],[-.72,.38,.95],[.82,.45,.9]];for(let e=0;e<5;e++){let[t,n,i]=_[e];h.push({p:[t+r(-.08,.08),n+r(-.08,.08),i],kind:`lily`,v:g[e],size:r(.92,1.02),t:2.6+e*.42})}for(let e=0;e<3;e++){let t=e*2.1+1.2,n=[Math.cos(t)*.6,1.65+r(0,.35),Math.sin(t)*.6];h.push({p:n,kind:`bud`,size:r(.55,.7),t:2.2+e*.25})}for(let e of h){let t=I([e.p[0],0,e.p[2]]),n=e.kind===`bud`?I(R([0,1,0],t,.25)):I(R(R([0,.55,0],t,.6),[0,0,1],.9));if(f(R(d,[r(-.08,.08),-1.25,r(-.08,.08)]),e.p,.028,[.28,.52,.22],.6,2.2+(e.t-2.2)*.3),e.kind===`lily`){for(let n=0;n<2;n++){let n=r(.35,.65),i=F(d,e.p,n),a=I(R([r(-1,1),.6,r(-1,1)],t,.6)),[o]=B(a),s=u(170);for(let e=0;e<s;e++){let e=r(0,1),t=r(-1,1),s=.05*Math.sin(Math.PI*e);l(R(R(i,a,.42*e),o,t*s),[.22,.46,.2],I(L(a,o)),1.6+n+e*.4)}}p(e.p,n,e.size,e.v,e.t)}else m(e.p,n,e.size,e.t)}for(let e=0;e<7;e++){let t=e/7*M+.25,i=[Math.cos(t),0,Math.sin(t)],a=R([0,.2+r(0,.5),0],i,1.5+r(0,.3));f(R(d,[0,-1.2,0]),a,.012,[.4,.52,.45],1.2,2.4);for(let e=0;e<7;e++){let t=.4+e*.085,o=F(d,a,t);for(let e of[-1,1]){let[s]=B(I(R(a,d,-1))),c=R(o,s,e*.09),f=.065+.03*(1-t),p=u(55);for(let e=0;e<p;e++){let e=r(0,M),a=Math.sqrt(n());l(R(R(c,s,Math.cos(e)*f*a),[0,1,0],Math.sin(e)*f*a),F([.42,.58,.52],[.62,.72,.68],n()*.5),I(R(i,[0,.4,0])),2+t*1.4)}}}}for(let e=0;e<9;e++){let t=e*2.4+.9,n=[Math.cos(t)*r(.7,1.35),r(.5,1.35),Math.sin(t)*r(.7,1.35)];f(R(d,[0,-1.2,0]),n,.008,[.5,.62,.45],1.4,3.2);for(let e=0;e<34;e++){let e=R(n,I([r(-1,1),r(-.6,1),r(-1,1)]),r(.04,.3)),t=u(7);for(let n=0;n<t;n++)l(R(e,I([r(-1,1),r(-1,1),r(-1,1)]),.014),[1,1,.98],[0,1,0],4.3+r(0,1.4),1)}}let v=e=>e<d[1]?P(.1,.33,N((e+2.1)/(d[1]+2.1),0,1)):.33+1.02*((e-d[1])/1.3)**.85;for(let[e,t,i,a]of[[0,[.95,.9,.78],.75,.02],[1,[.12,.3,.22],1,-.18]]){let o=u(5200);for(let s=0;s<o;s++){let o=r(-2.1,a),s=r(0,M),c=Math.atan2(Math.sin(s-Math.PI/2),Math.cos(s-Math.PI/2));if(Math.abs(c)<i&&o>d[1]+.15)continue;let u=v(o)*(e?1.04:.98)+.03*Math.sin(s*7+o*3)*N(o-d[1],0,1),f=[Math.cos(s)*u,o+.06*Math.sin(s*3+e)*N(o-d[1],0,1),Math.sin(s)*u];l(f,z(t,.88+.12*n()),I(e?[f[0],.2,f[2]]:[-f[0],.3,-f[2]]),.9+(o+2.1)*.55)}}let y=[1,.76,.36];for(let e=0;e<u(1400);e++){let e=r(0,M),t=r(-.98,-.8);l([Math.cos(e)*.37,t,Math.sin(e)*.37],z(y,r(.85,1.05)),[Math.cos(e),0,Math.sin(e)],5.2+r(0,.3),+(n()<.08))}let x=[0,-.88,.4];for(let e of[-1,1]){for(let t=0;t<u(700);t++){let t=r(0,M),i=r(-1,1)*.05;l(R(x,[e*(.2+.2*Math.cos(t)),.13*Math.sin(t)+i,.04*Math.sin(t)],1),z(y,r(.85,1.05)),[0,0,1],5.5+r(0,.4),+(n()<.08))}for(let t=0;t<u(380);t++){let t=r(0,1);l(R(x,[e*(.05+.18*t)+r(-.03,.03),-.62*t,.05+.08*t]),z(y,r(.8,1)),[0,0,1],5.8+t*.4)}}for(let e=0;e<u(2600);e++){let e=2.1*Math.sqrt(n()),t=r(0,M);l([Math.cos(t)*e,-2.15+r(-.02,.02),Math.sin(t)*e*.75],z([.7,.76,.9],r(.12,.32)*(1-.6*e/2.1)),[0,1,0],e*.3)}let S=h.filter(e=>e.kind===`lily`).length,C=0;for(let e of s)e>C&&(C=e);return{count:i.length/3,position:new Float32Array(i),color:new Float32Array(a),normal:new Float32Array(o),t0:new Float32Array(s),glint:new Float32Array(c),lilies:S,buds:h.length-S,built:C+.5}}var U=[[`O Sila, Bestie, nimm dies kleine Blatt`,`und lies es gnädig, doch zugleich genau:`,`Mein Reim ist schief, mein Versmaß manchmal matt,`,`doch ohne dich wär mancher Tag nur grau.`],[`Du bist wie deine Lilien, lang und schön,`,`exotisch, stolz und dennoch sanft und echt;`,`wer dich nur einmal lachen hat gesehn,`,`dem ist die Welt danach gleich doppelt recht.`],[`Du hörst mir zu um drei Uhr in der Nacht,`,`du kennst mein Chaos und du bleibst doch da;`,`hast über jeden Unsinn mitgelacht`,`und warst, wenn's ernst wurd', immer einfach nah.`],[`Drum schrieb ich dir zur Weihnacht diesen Strauß`,`aus Licht und Code, aus Zeichen ganz allein;`,`er welkt dir nicht, er geht dir niemals aus –`,`so soll auch unsre Freundschaft immer sein.`],[`Bleib, wie du bist, das wünsch ich dir von Herzen,`,`mit Lachen, Lilien und mit Weihnachtskerzen.`]],W=`— dein alter Freund`,G=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function K(e,{name:t=`Sila`,onOpen:n=null,onClose:r=null}={}){let i=document.createElement(`button`);i.type=`button`,i.className=`ax-env`,i.setAttribute(`aria-label`,`Ein Brief für ${t} — öffnen`),i.innerHTML=`<span class="ax-env__back"></span><span class="ax-env__paper"></span><span class="ax-env__front"></span><span class="ax-env__flap"></span><span class="ax-env__seal">✶</span>`;let a=document.createElement(`div`);a.className=`ax-letter`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-label`,`Ein Brief für ${t}`);let o=0,s=U.map(e=>`<p class="ax-st">${e.map(e=>`<span class="ax-ln" style="--i:${o++}">${G(e)}</span>`).join(``)}</p>`).join(``);a.innerHTML=`
    <div class="ax-paper">
      <button class="ax-close" type="button" aria-label="Brief schließen">×</button>
      <h2 class="ax-to">Für ${G(t)}</h2>
      ${s}
      <p class="ax-sign" style="--i:${o+1}">${G(W)}</p>
    </div>`,e.append(i,a);let c=()=>{i.classList.add(`is-open`),setTimeout(()=>{a.classList.add(`on`),a.querySelector(`.ax-close`).focus({preventScroll:!0}),n==null||n()},650)},l=()=>{a.classList.remove(`on`),i.classList.remove(`is-open`),i.focus({preventScroll:!0}),r==null||r()};return i.addEventListener(`click`,c),a.addEventListener(`click`,e=>{(e.target===a||e.target.closest(`.ax-close`))&&l()}),addEventListener(`keydown`,e=>{e.key===`Escape`&&a.classList.contains(`on`)&&l()}),{show(e){i.classList.toggle(`on`,e)},get isOpen(){return a.classList.contains(`on`)},open:c,close:l}}var q=`// lilyCloud.js — LILY.exe · the bouquet as a cloud of points (each one becomes a glowing glyph).
//
// Her favourite flowers are lilies — long, exotic, fluffy. Everything here is parametric:
//   lily      : six long tepals on the golden spiral of a lily's whorls, rising then curling back
//               (Oriental form), cupped, with ruffled margins (the fluff), a pink heart and crimson
//               spots ('Stargazer') or pure white with a green throat ('Casa Blanca'), papillae
//               standing off the surface, six stamens with rust anthers, a long pistil
//   bud       : a long closed bud, green into pink, six ridges
//   greens    : lily stems and leaves, eucalyptus sprigs (round leaves), baby's breath clouds
//   wrap      : two sheets of paper (pine outside, cream inside) open in front, a gold ribbon
//               round the binding with a bow; a faint ground of snow under it
// Every point has a colour, a normal (for its light) and the moment it appears (t0): the
// bouquet grows — stems, then buds, then each lily opens from its heart to the tips.

import { mulberry32 } from '../utils/math.js';

const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const mix = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const norm = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const scl = (a, k) => [a[0] * k, a[1] * k, a[2] * k];

/** An orthonormal frame around axis a. */
function frame(a) {
  const ref = Math.abs(a[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  const b1 = norm(cross(a, ref));
  return [b1, cross(a, b1)];
}

export const VARIANTS = {
  stargazer: { edge: [1.0, 0.9, 0.93], heart: [0.97, 0.36, 0.6], deep: [0.72, 0.06, 0.3], spot: [0.48, 0.02, 0.14], throat: [0.95, 0.75, 0.55] },
  casablanca: { edge: [0.98, 0.95, 0.86], heart: [0.97, 0.93, 0.8], deep: [0.86, 0.86, 0.66], spot: null, throat: [0.62, 0.8, 0.36] },
  blush: { edge: [1.0, 0.86, 0.88], heart: [0.98, 0.62, 0.72], deep: [0.86, 0.36, 0.5], spot: [0.62, 0.12, 0.28], throat: [0.96, 0.8, 0.6] },
};

export function buildBouquet({ seed = 11, density = 1 } = {}) {
  const rnd = mulberry32(seed);
  const R = (a = 0, b = 1) => a + (b - a) * rnd();
  const pos = [], col = [], nrm = [], t0 = [], glint = [];
  const put = (p, c, n, t, g = 0) => {
    pos.push(p[0], p[1], p[2]);
    col.push(c[0], c[1], c[2]);
    nrm.push(n[0], n[1], n[2]);
    t0.push(t);
    glint.push(g);
  };
  const D = (n) => Math.max(1, Math.round(n * density));

  const BIND = [0, -0.85, 0];

  // ------------------------------------------------------------------ a stem (quadratic curve)
  const stem = (foot, tip, w, colr, ta, tb) => {
    const ctrl = add(BIND, add(tip, BIND, -1), 0.25);
    const n = D(Math.round(260 * Math.hypot(tip[0] - foot[0], tip[1] - foot[1], tip[2] - foot[2])));
    for (let i = 0; i < n; i++) {
      const s = i / n;
      const s1 = 1 - s;
      const p = [0, 1, 2].map((k) => s1 * s1 * foot[k] + 2 * s1 * s * ctrl[k] + s * s * tip[k]);
      const tg = norm([0, 1, 2].map((k) => 2 * s1 * (ctrl[k] - foot[k]) + 2 * s * (tip[k] - ctrl[k])));
      const [b1, b2] = frame(tg);
      const a = R(0, TAU);
      const off = add(scl(b1, Math.cos(a) * w), b2, Math.sin(a) * w);
      put(add(p, off), lerp3(colr, [0.2, 0.36, 0.16], 0.25 * rnd()), norm(off), mix(ta, tb, s));
    }
  };

  // ------------------------------------------------------------------ one lily flower
  const lily = (base, axis, size, variant, tStart) => {
    const V = VARIANTS[variant];
    const a = norm(axis);
    const [b1, b2] = frame(a);
    const roll = R(0, TAU);
    for (let k = 0; k < 6; k++) {
      const inner = k % 2 === 1;
      const phi = roll + (k * TAU) / 6;
      const d = add(scl(b1, Math.cos(phi)), b2, Math.sin(phi)); // radial
      const s = add(scl(b1, -Math.sin(phi)), b2, Math.cos(phi)); // across the tepal
      const L = size * (inner ? 0.96 : 1.0) * R(0.94, 1.06);
      const W = size * (inner ? 0.21 : 0.17);
      const a0 = R(0.42, 0.55), a1 = R(1.85, 2.15); // rises, then curls back (Oriental)
      // centreline, integrated
      const STEPS = 48;
      const cl = [[0, 0]];
      let r = 0.035 * size, h = 0.02 * size;
      for (let i = 1; i <= STEPS; i++) {
        const u = i / STEPS;
        const al = a0 + (a1 - a0) * Math.pow(u, 1.6);
        r += (Math.sin(al) * L) / STEPS;
        h += (Math.cos(al) * L) / STEPS;
        cl.push([r, h, al]);
      }
      cl[0] = [0.035 * size, 0.02 * size, a0];
      const width = (u) => W * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.8) * (1 - 0.12 * u);
      const phase = R(0, TAU);
      const n = D(inner ? 1700 : 1450);
      for (let i = 0; i < n; i++) {
        let u = R(0.02, 1), v = R(-1, 1);
        // denser margins: the ruffled edge is what reads as fluff
        if (rnd() < 0.28) v = Math.sign(v || 1) * R(0.82, 1);
        if (rnd() > width(u) / W && rnd() > 0.15) continue;
        const ci = Math.min(STEPS, Math.floor(u * STEPS));
        const [cr, chh, al] = cl[ci];
        const T = add(scl(d, Math.sin(al)), a, Math.cos(al));
        const N0 = add(scl(d, -Math.cos(al)), a, Math.sin(al)); // the inner face
        const w = width(u);
        const ruffle = 0.07 * size * Math.sin(u * 23 + phase + v * 2) * Math.pow(Math.abs(v), 2.4) * (0.35 + 0.65 * u);
        const cup = 0.55 * v * v * w;
        let p = add(add(base, d, cr), a, chh);
        p = add(p, s, v * w);
        p = add(p, N0, cup + ruffle);
        // colour: white margins, a coloured heart running down the middle, spots near the throat
        const cw = Math.exp(-((v / 0.62) ** 2)) * (1 - 0.5 * u * u);
        let c = lerp3(V.edge, lerp3(V.heart, V.deep, clamp(1.2 - u * 1.6, 0, 1) * 0.8), cw);
        if (u < 0.2) c = lerp3(V.throat, c, u / 0.2);
        // the cup holds its shade: darker towards the throat and the midline, light on the
        // margins and the curled-back tips — as glyphs, the star of each lily reads by this
        c = scl(c, mix(0.42, 1, Math.pow(u, 0.6)) * mix(0.72, 1, Math.abs(v)));
        let lift = 0;
        if (V.spot && u > 0.12 && u < 0.62 && rnd() < 0.3 * cw) {
          c = V.spot;
          lift = 0.012 * size; // papillae stand off the tepal
        } else if (!V.spot && u > 0.08 && u < 0.42 && rnd() < 0.12 * cw) {
          c = [1, 1, 0.97];
          lift = 0.014 * size;
        }
        if (lift) p = add(p, N0, lift);
        const nn = norm(add(N0, s, -v * 0.6));
        // a tepal opens from its heart to its tip
        put(p, c, nn, tStart + u * 1.15 + R(0, 0.18), Math.abs(v) > 0.9 ? 1 : 0);
        void T;
      }
    }
    // stamens: six filaments arching out, rust anthers; the pistil longer, with a three-lobed stigma
    for (let k = 0; k < 7; k++) {
      const pistil = k === 6;
      const phi = roll + (k * TAU) / 6 + 0.5;
      const d = add(scl(b1, Math.cos(phi)), b2, Math.sin(phi));
      const len = size * (pistil ? 0.92 : 0.8) * R(0.94, 1.04);
      const spread = pistil ? 0.08 : 0.42;
      const n = D(pistil ? 110 : 80);
      let tip = base;
      for (let i = 0; i < n; i++) {
        const u = i / n;
        const p = add(add(base, a, len * u), d, len * spread * u * u);
        put(p, pistil ? [0.72, 0.86, 0.6] : [0.82, 0.9, 0.7], norm(add(d, a)), tStart + 0.9 + u * 0.5);
        tip = p;
      }
      const m = D(pistil ? 60 : 90);
      for (let i = 0; i < m; i++) {
        const q = norm([R(-1, 1), R(-1, 1), R(-1, 1)]);
        const rr = size * (pistil ? 0.03 : 0.025);
        const stretch = pistil ? 1 : 2.2; // anthers are long and lie across the filament's end
        const sideways = add(scl(b1, -Math.sin(phi)), b2, Math.cos(phi));
        const p = add(add(add(tip, sideways, q[0] * rr * stretch), a, q[1] * rr), d, q[2] * rr);
        put(p, pistil ? [0.55, 0.68, 0.3] : [0.72, 0.26, 0.07], q, tStart + 1.4 + R(0, 0.2), pistil ? 0 : 1);
      }
    }
  };

  // ------------------------------------------------------------------ a closed bud
  const bud = (base, axis, size, tStart) => {
    const a = norm(axis);
    const [b1, b2] = frame(a);
    const n = D(700);
    for (let i = 0; i < n; i++) {
      const u = R(0, 1);
      const rr = size * 0.13 * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.55)), 0.9);
      const ang = R(0, TAU);
      const ridge = 1 + 0.12 * Math.cos(ang * 6);
      const off = add(scl(b1, Math.cos(ang) * rr * ridge), b2, Math.sin(ang) * rr * ridge);
      const p = add(add(base, a, size * u), off);
      put(p, lerp3([0.42, 0.62, 0.3], [0.92, 0.55, 0.66], clamp((u - 0.35) * 1.4, 0, 1)), norm(off), tStart + u * 0.6);
    }
  };

  // ------------------------------------------------------------------ the bouquet
  // six open lilies and three buds on a low dome, all facing out and up — towards whoever looks
  const heads = [];
  // five big lilies, spread wide so every star stands apart: one high in the middle, four round it
  const VARS = ['stargazer', 'casablanca', 'stargazer', 'blush', 'stargazer'];
  const SPOTS = [[0, 1.85, 0.2], [-1.4, 1.1, 0.4], [1.4, 1.2, 0.3], [-0.72, 0.38, 0.95], [0.82, 0.45, 0.9]];
  for (let i = 0; i < 5; i++) {
    const [x, y, z] = SPOTS[i];
    heads.push({ p: [x + R(-0.08, 0.08), y + R(-0.08, 0.08), z], kind: 'lily', v: VARS[i], size: R(0.92, 1.02), t: 2.6 + i * 0.42 });
  }
  for (let i = 0; i < 3; i++) {
    const az = i * 2.1 + 1.2;
    const p = [Math.cos(az) * 0.6, 1.65 + R(0, 0.35), Math.sin(az) * 0.6];
    heads.push({ p, kind: 'bud', size: R(0.55, 0.7), t: 2.2 + i * 0.25 });
  }
  for (const H of heads) {
    const out = norm([H.p[0], 0, H.p[2]]);
    // the lilies look out and towards the room: we look into their stars
    const axis = H.kind === 'bud' ? norm(add([0, 1, 0], out, 0.25)) : norm(add(add([0, 0.55, 0], out, 0.6), [0, 0, 1], 0.9));
    const foot = add(BIND, [R(-0.08, 0.08), -1.25, R(-0.08, 0.08)]);
    stem(foot, H.p, 0.028, [0.28, 0.52, 0.22], 0.6, 2.2 + (H.t - 2.2) * 0.3);
    // a couple of long leaves on each lily stem, above the binding
    if (H.kind === 'lily') {
      for (let k = 0; k < 2; k++) {
        const s = R(0.35, 0.65);
        const at = lerp3(BIND, H.p, s);
        const dir = norm(add([R(-1, 1), 0.6, R(-1, 1)], out, 0.6));
        const [lb1] = frame(dir);
        const n = D(170);
        for (let i = 0; i < n; i++) {
          const u = R(0, 1), v = R(-1, 1);
          const w = 0.05 * Math.sin(Math.PI * u);
          const p = add(add(at, dir, 0.42 * u), lb1, v * w);
          put(p, [0.22, 0.46, 0.2], norm(cross(dir, lb1)), 1.6 + s + u * 0.4);
        }
      }
      lily(H.p, axis, H.size, H.v, H.t);
    } else bud(H.p, axis, H.size, H.t);
  }

  // eucalyptus: sprigs fanning out between the lilies, pairs of round leaves
  for (let i = 0; i < 7; i++) {
    const az = (i / 7) * TAU + 0.25;
    const out = [Math.cos(az), 0, Math.sin(az)];
    const tip = add([0, 0.2 + R(0, 0.5), 0], out, 1.5 + R(0, 0.3));
    stem(add(BIND, [0, -1.2, 0]), tip, 0.012, [0.4, 0.52, 0.45], 1.2, 2.4);
    for (let k = 0; k < 7; k++) {
      const s = 0.4 + k * 0.085;
      const c0 = lerp3(BIND, tip, s);
      for (const side of [-1, 1]) {
        const [b1] = frame(norm(add(tip, BIND, -1)));
        const ctr = add(c0, b1, side * 0.09);
        const rr = 0.065 + 0.03 * (1 - s);
        const n = D(55);
        for (let j = 0; j < n; j++) {
          const ang = R(0, TAU), q = Math.sqrt(rnd());
          const p = add(add(ctr, b1, Math.cos(ang) * rr * q), [0, 1, 0], Math.sin(ang) * rr * q);
          put(p, lerp3([0.42, 0.58, 0.52], [0.62, 0.72, 0.68], rnd() * 0.5), norm(add(out, [0, 0.4, 0])), 2.0 + s * 1.4);
        }
      }
    }
  }

  // baby's breath: clouds of tiny white stars — the fluff between the lilies
  for (let i = 0; i < 9; i++) {
    const az = i * 2.4 + 0.9;
    const ctr = [Math.cos(az) * R(0.7, 1.35), R(0.5, 1.35), Math.sin(az) * R(0.7, 1.35)];
    stem(add(BIND, [0, -1.2, 0]), ctr, 0.008, [0.5, 0.62, 0.45], 1.4, 3.2);
    for (let f = 0; f < 34; f++) {
      const fc = add(ctr, norm([R(-1, 1), R(-0.6, 1), R(-1, 1)]), R(0.04, 0.3));
      const n = D(7);
      for (let j = 0; j < n; j++) put(add(fc, norm([R(-1, 1), R(-1, 1), R(-1, 1)]), 0.014), [1, 1, 0.98], [0, 1, 0], 4.3 + R(0, 1.4), 1);
    }
  }

  // the paper: pine outside, cream inside, open towards the front; rolled out above the binding
  const radius = (y) => (y < BIND[1] ? mix(0.1, 0.33, clamp((y + 2.1) / (BIND[1] + 2.1), 0, 1)) : 0.33 + 1.02 * Math.pow((y - BIND[1]) / 1.3, 0.85));
  // (low: the paper holds the stems, the lilies stand far above it)
  for (const [layer, colr, open, top] of [[0, [0.95, 0.9, 0.78], 0.75, 0.02], [1, [0.12, 0.3, 0.22], 1.0, -0.18]]) {
    const n = D(5200);
    for (let i = 0; i < n; i++) {
      const y = R(-2.1, top);
      let ang = R(0, TAU);
      // the front (towards +z) stays open so the flowers show
      const front = Math.atan2(Math.sin(ang - Math.PI / 2), Math.cos(ang - Math.PI / 2));
      if (Math.abs(front) < open && y > BIND[1] + 0.15) continue;
      const rr = radius(y) * (layer ? 1.04 : 0.98) + 0.03 * Math.sin(ang * 7 + y * 3) * clamp(y - BIND[1], 0, 1);
      const p = [Math.cos(ang) * rr, y + 0.06 * Math.sin(ang * 3 + layer) * clamp(y - BIND[1], 0, 1), Math.sin(ang) * rr];
      const shade = 0.88 + 0.12 * rnd();
      put(p, scl(colr, shade), layer ? norm([p[0], 0.2, p[2]]) : norm([-p[0], 0.3, -p[2]]), 0.9 + (y + 2.1) * 0.55);
    }
  }

  // the gold ribbon round the binding, and a bow in front with two tails
  const GOLD = [1.0, 0.76, 0.36];
  for (let i = 0; i < D(1400); i++) {
    const ang = R(0, TAU), y = R(-0.98, -0.8);
    put([Math.cos(ang) * 0.37, y, Math.sin(ang) * 0.37], scl(GOLD, R(0.85, 1.05)), [Math.cos(ang), 0, Math.sin(ang)], 5.2 + R(0, 0.3), rnd() < 0.08 ? 1 : 0);
  }
  const bowC = [0, -0.88, 0.4];
  for (const side of [-1, 1]) {
    for (let i = 0; i < D(700); i++) {
      const ang = R(0, TAU), w = R(-1, 1) * 0.05;
      const p = add(bowC, [side * (0.2 + 0.2 * Math.cos(ang)), 0.13 * Math.sin(ang) + w, 0.04 * Math.sin(ang)], 1);
      put(p, scl(GOLD, R(0.85, 1.05)), [0, 0, 1], 5.5 + R(0, 0.4), rnd() < 0.08 ? 1 : 0);
    }
    for (let i = 0; i < D(380); i++) {
      const u = R(0, 1);
      const p = add(bowC, [side * (0.05 + 0.18 * u) + R(-0.03, 0.03), -0.62 * u, 0.05 + 0.08 * u]);
      put(p, scl(GOLD, R(0.8, 1.0)), [0, 0, 1], 5.8 + u * 0.4);
    }
  }

  // a faint ground of snow
  for (let i = 0; i < D(2600); i++) {
    const r = 2.1 * Math.sqrt(rnd()), ang = R(0, TAU);
    put([Math.cos(ang) * r, -2.15 + R(-0.02, 0.02), Math.sin(ang) * r * 0.75], scl([0.7, 0.76, 0.9], R(0.12, 0.32) * (1 - 0.6 * r / 2.1)), [0, 1, 0], r * 0.3);
  }

  const lilies = heads.filter((h) => h.kind === 'lily').length;
  let last = 0;
  for (const t of t0) if (t > last) last = t; // (no spread: ~100k arguments would overflow the stack)
  return {
    count: pos.length / 3,
    position: new Float32Array(pos),
    color: new Float32Array(col),
    normal: new Float32Array(nrm),
    t0: new Float32Array(t0),
    glint: new Float32Array(glint),
    lilies,
    buds: heads.length - lilies,
    built: last + 0.5,
  };
}
`,J=`// letter.js — the envelope under the bouquet, and the poem inside it (Maxi's own manner:
// "O …, sei gnädig doch zugleich …", a little old-fashioned, warm — best friends, not lovers).

export const POEM = [
  ['O Sila, Bestie, nimm dies kleine Blatt', 'und lies es gnädig, doch zugleich genau:', 'Mein Reim ist schief, mein Versmaß manchmal matt,', 'doch ohne dich wär mancher Tag nur grau.'],
  ['Du bist wie deine Lilien, lang und schön,', 'exotisch, stolz und dennoch sanft und echt;', 'wer dich nur einmal lachen hat gesehn,', 'dem ist die Welt danach gleich doppelt recht.'],
  ['Du hörst mir zu um drei Uhr in der Nacht,', 'du kennst mein Chaos und du bleibst doch da;', 'hast über jeden Unsinn mitgelacht', "und warst, wenn's ernst wurd', immer einfach nah."],
  ['Drum schrieb ich dir zur Weihnacht diesen Strauß', 'aus Licht und Code, aus Zeichen ganz allein;', 'er welkt dir nicht, er geht dir niemals aus –', 'so soll auch unsre Freundschaft immer sein.'],
  ['Bleib, wie du bist, das wünsch ich dir von Herzen,', 'mit Lachen, Lilien und mit Weihnachtskerzen.'],
];
export const SIGN = '— dein alter Freund';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** The envelope (hidden until show()) and the letter it opens into. */
export function createLetter(root, { name = 'Sila', onOpen = null, onClose = null } = {}) {
  const env = document.createElement('button');
  env.type = 'button';
  env.className = 'ax-env';
  env.setAttribute('aria-label', \`Ein Brief für \${name} — öffnen\`);
  env.innerHTML = '<span class="ax-env__back"></span><span class="ax-env__paper"></span><span class="ax-env__front"></span><span class="ax-env__flap"></span><span class="ax-env__seal">✶</span>';
  const box = document.createElement('div');
  box.className = 'ax-letter';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', \`Ein Brief für \${name}\`);
  let n = 0;
  const stanzas = POEM.map((st) => \`<p class="ax-st">\${st.map((l) => \`<span class="ax-ln" style="--i:\${n++}">\${esc(l)}</span>\`).join('')}</p>\`).join('');
  box.innerHTML = \`
    <div class="ax-paper">
      <button class="ax-close" type="button" aria-label="Brief schließen">×</button>
      <h2 class="ax-to">Für \${esc(name)}</h2>
      \${stanzas}
      <p class="ax-sign" style="--i:\${n + 1}">\${esc(SIGN)}</p>
    </div>\`;
  root.append(env, box);
  const open = () => {
    env.classList.add('is-open');
    setTimeout(() => {
      box.classList.add('on');
      box.querySelector('.ax-close').focus({ preventScroll: true });
      onOpen?.();
    }, 650);
  };
  const close = () => {
    box.classList.remove('on');
    env.classList.remove('is-open');
    env.focus({ preventScroll: true });
    onClose?.();
  };
  env.addEventListener('click', open);
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.closest('.ax-close')) close();
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && box.classList.contains('on')) close();
  });
  return {
    show(on) {
      env.classList.toggle('on', on);
    },
    get isOpen() {
      return box.classList.contains('on');
    },
    open,
    close,
  };
}
`,Y=`// app.js — LILY.exe · the code bouquet (?art). A gift for Sila, Christmas 2026.
//
// A bouquet of her favourite flowers — long, exotic, fluffy lilies — grows point by point out of
// the dark, every point a glowing character (2D glyphs with a little 3D: the bouquet sways and
// turns under a finger). Snow falls, "FÜR SILA" writes itself in light, the code that draws it
// all runs underneath, and an envelope waits with a poem.
//
// Pipeline: points (lilyCloud.js) -> a tiny target, one cell per glyph -> bloom/dots.js draws
// every cell as a glyph. Nothing here needs a texture or a model file.

import { WebGLRenderer, Scene, PerspectiveCamera, Points, BufferGeometry, BufferAttribute, ShaderMaterial, Group, Vector3, SRGBColorSpace, AdditiveBlending } from 'three';
import { createDots } from '../bloom/dots.js';
import { createCodePanel } from '../bloom/codepanel.js';
import { buildBouquet } from './lilyCloud.js';
import { createLetter } from './letter.js';
import cloudSrc from './lilyCloud.js?raw';
import letterSrc from './letter.js?raw';
import appSrc from './app.js?raw';
import '../bloom/bloom.css';
import './art.css';

const POINT_VERT = /* glsl */ \`
attribute vec3 pcol;
attribute float t0;
attribute float glint;
uniform float uTime;
uniform float uPx;
uniform vec3 uLight;
uniform float uDist;
varying vec3 vC;
void main() {
  float age = uTime - t0;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  if (age < 0.0) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vC = vec3(0.0); return; }
  vec3 n = normalize(normalMatrix * normal);
  if (n.z < 0.0) n = -n; // thin things: lit from either side
  float lam = max(dot(n, uLight), 0.0);
  float rim = pow(1.0 - n.z, 2.0);
  float lit = 0.34 + 0.72 * lam + 0.22 * rim;
  // depth: what stands in front glows, what stands behind sinks back — the lilies in front come
  // apart from those behind them (as glyphs, a white mass would otherwise read as one)
  float rel = -mv.z - uDist;
  lit *= mix(1.15, 0.42, smoothstep(-1.6, 1.6, rel));
  // every point arrives with a spark, then settles
  float spark = 1.0 + 2.2 * exp(-age * 5.0);
  float tw = glint > 0.5 ? 0.85 + 0.7 * pow(0.5 + 0.5 * sin(uTime * 2.6 + t0 * 37.0), 8.0) : 1.0;
  vC = pcol * lit * spark * tw;
  gl_PointSize = uPx;
}\`;
const POINT_FRAG = /* glsl */ \`
varying vec3 vC;
void main() { gl_FragColor = vec4(vC, 1.0); }\`;

// snow and stars: positions move in the shader, one glyph each
const SKY_VERT = /* glsl */ \`
attribute float seed;
uniform float uTime;
uniform float uPx;
uniform float uFall;
varying vec3 vC;
void main() {
  vec3 p = position;
  float k = fract(seed * 7.13);
  if (uFall > 0.5) {
    float speed = 0.28 + 0.4 * k;
    p.y = mod(p.y - uTime * speed + 3.2, 9.0) - 3.2;
    p.x += 0.12 * sin(uTime * 0.7 + seed * 6.28);
    vC = vec3(0.86, 0.9, 1.0) * (0.55 + 0.45 * k);
  } else {
    float tw = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * (0.6 + k) + seed * 40.0), 3.0);
    vC = mix(vec3(0.7, 0.78, 1.0), vec3(1.0, 0.92, 0.8), k) * tw * 0.75;
  }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uPx;
}\`;

export async function startArt(q = new URLSearchParams(location.search)) {
  document.documentElement.classList.add('art');
  const name = (q.get('to') || 'Sila').trim().slice(0, 24) || 'Sila';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const capture = q.has('capture');
  const canvas = document.getElementById('stage');
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x000000, 1);
  const num = (k, d) => (q.has(k) ? Number(q.get(k)) : d);
  const dots = createDots(renderer, { cellCss: num('cell', 4.6), lo: num('dlo', 0.05), hi: num('dhi', 1.5), gain: num('dgain', 2.0), sat: num('dsat', 1.15), glow: num('dglow', 0.1) });

  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.1, 120);
  camera.position.set(0, 0.7, 8.2);
  camera.lookAt(0, 0.15, 0);

  // ---------------------------------------------------------------- the bouquet
  const B = buildBouquet({ seed: num('seed', 11), density: num('density', 1) });
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(B.position, 3));
  geo.setAttribute('normal', new BufferAttribute(B.normal, 3));
  geo.setAttribute('pcol', new BufferAttribute(B.color, 3));
  geo.setAttribute('t0', new BufferAttribute(B.t0, 1));
  geo.setAttribute('glint', new BufferAttribute(B.glint, 1));
  const U = { uTime: { value: 0 }, uPx: { value: 2 }, uLight: { value: new Vector3(-0.45, 0.6, 0.66).normalize() }, uDist: { value: 10 } };
  const bouquet = new Points(geo, new ShaderMaterial({ vertexShader: POINT_VERT, fragmentShader: POINT_FRAG, uniforms: U }));
  bouquet.frustumCulled = false;
  const turn = new Group();
  turn.add(bouquet);
  scene.add(turn);

  // ---------------------------------------------------------------- sky: stars behind, snow
  const sky = (n, fill, fall) => {
    const p = new Float32Array(n * 3), s = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      fill(p, i);
      s[i] = Math.random();
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(p, 3));
    g.setAttribute('seed', new BufferAttribute(s, 1));
    const m = new ShaderMaterial({ vertexShader: SKY_VERT, fragmentShader: POINT_FRAG, uniforms: { uTime: U.uTime, uPx: U.uPx, uFall: { value: fall ? 1 : 0 } }, depthWrite: !fall, blending: fall ? AdditiveBlending : undefined, transparent: !!fall });
    const pts = new Points(g, m);
    pts.frustumCulled = false;
    scene.add(pts);
  };
  sky(900, (p, i) => {
    const a = Math.random() * Math.PI * 2, e = Math.random() * 1.3 - 0.35;
    p.set([Math.sin(a) * 40 * Math.cos(e), Math.sin(e) * 40, -Math.abs(Math.cos(a)) * 40 * Math.cos(e) - 6], i * 3);
  }, false);
  sky(reduced ? 180 : 520, (p, i) => p.set([(Math.random() - 0.5) * 12, Math.random() * 9 - 3.2, (Math.random() - 0.5) * 8 - 1], i * 3), true);

  // ---------------------------------------------------------------- page furniture
  const app = document.getElementById('app');
  const logo = document.createElement('div');
  logo.className = 'ax-logo';
  logo.innerHTML = 'LILY<span>.exe</span>';
  app.appendChild(logo);
  const code = createCodePanel(app, [
    { name: 'lilyCloud.js', text: cloudSrc },
    { name: 'app.js', text: appSrc },
    { name: 'letter.js', text: letterSrc },
  ]);
  const letter = createLetter(app, { name, onOpen: () => code.show(false), onClose: () => code.show(true) });

  // ---------------------------------------------------------------- size, turn by finger
  let W = 1, H = 1, compact = false;
  const resize = () => {
    const wrap = document.getElementById('stage-wrap') || canvas.parentElement;
    W = Math.max(1, wrap.clientWidth || innerWidth);
    H = Math.max(1, wrap.clientHeight || innerHeight);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    // a low screen (a phone held sideways): no room for the code — the picture takes it all
    compact = H < 560;
    // the whole bouquet (~5.2 wide, ~5.4 tall) in the free upper part (~60 % of the height)
    const th = Math.tan((camera.fov * Math.PI) / 360);
    const dist = Math.max(5.4 / (2 * th * (compact ? 0.86 : 0.6)), 5.2 / (2 * th * camera.aspect));
    camera.position.set(0, 0.35 + dist * 0.14, dist);
    camera.lookAt(0, 0.35, 0);
    U.uDist.value = camera.position.length();
    camera.updateProjectionMatrix();
    dots.resize();
  };
  resize();
  addEventListener('resize', resize);
  const spin = { yaw: 0, vel: 0, drag: null };
  canvas.addEventListener('pointerdown', (e) => (spin.drag = { x: e.clientX, t: e.timeStamp }));
  addEventListener('pointermove', (e) => {
    if (!spin.drag) return;
    const dx = e.clientX - spin.drag.x;
    spin.drag.x = e.clientX;
    spin.yaw += dx * 0.008;
    spin.vel = dx * 0.008;
  });
  addEventListener('pointerup', () => (spin.drag = null));

  // ---------------------------------------------------------------- the clock
  let clock = 0, lift = 0, wordsAmt = 0, shownLetter = false;
  const stats = () => ({ html: \`lilies <b>\${B.lilies}</b>&nbsp;&nbsp; points <b>\${B.count.toLocaleString('en')}</b>&nbsp;&nbsp; glyphs <b>\${(dots.cols * dots.rows).toLocaleString('en')}</b>\` });
  const step = (dt) => {
    clock += dt;
    U.uTime.value = reduced ? Math.max(clock, B.built) : clock;
    // a slow sway, a little life — and whatever a finger gave it, easing out
    if (!spin.drag) {
      spin.yaw += spin.vel;
      spin.vel *= 0.94;
      spin.yaw *= 0.995;
    }
    turn.rotation.y = (reduced ? 0 : 0.42 * Math.sin(clock * 0.21)) + spin.yaw;
    turn.rotation.x = 0.06 + (reduced ? 0 : 0.03 * Math.sin(clock * 0.17));
    // the picture above, the code below
    const panel = !letter.isOpen && !compact;
    lift += ((panel ? 0.17 : 0.03) - lift) * Math.min(1, dt * 2);
    camera.setViewOffset(W, H, 0, lift * H, W, H);
    code.show(panel);
    code.update(dt, stats());
    // her name, written in light once the bouquet stands — never wider than a phone's column
    const done = U.uTime.value > B.built - 0.3;
    wordsAmt += ((done ? 1 : 0) - wordsAmt) * Math.min(1, dt * 0.9);
    dots.words(\`Für \${name}\`, 0.5, W > H ? 0.925 : 0.875, Math.min(0.66, (Math.min(H, 900) * 0.3) / W), wordsAmt);
    if (!shownLetter && U.uTime.value > B.built + 1.6) {
      shownLetter = true;
      letter.show(true);
    }
    dots.render(scene, camera, clock);
  };

  // ---------------------------------------------------------------- run
  let last = performance.now();
  const loop = (now) => {
    requestAnimationFrame(loop);
    let dt = (now - last) / 1000;
    last = now;
    if (dt > 0.25) dt = 1 / 60;
    step(Math.max(0, dt));
  };
  if (!capture) requestAnimationFrame(loop);
  else step(0);
  if (q.has('debug') || navigator.webdriver)
    window.__ART = {
      renderer, scene, camera, dots, letter, B,
      get clock() { return clock; },
      advance(n = 1, dt = 1 / 30) {
        for (let i = 0; i < n; i++) step(dt);
      },
    };
}
`,X=`
attribute vec3 pcol;
attribute float t0;
attribute float glint;
uniform float uTime;
uniform float uPx;
uniform vec3 uLight;
uniform float uDist;
varying vec3 vC;
void main() {
  float age = uTime - t0;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  if (age < 0.0) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vC = vec3(0.0); return; }
  vec3 n = normalize(normalMatrix * normal);
  if (n.z < 0.0) n = -n; // thin things: lit from either side
  float lam = max(dot(n, uLight), 0.0);
  float rim = pow(1.0 - n.z, 2.0);
  float lit = 0.34 + 0.72 * lam + 0.22 * rim;
  // depth: what stands in front glows, what stands behind sinks back — the lilies in front come
  // apart from those behind them (as glyphs, a white mass would otherwise read as one)
  float rel = -mv.z - uDist;
  lit *= mix(1.15, 0.42, smoothstep(-1.6, 1.6, rel));
  // every point arrives with a spark, then settles
  float spark = 1.0 + 2.2 * exp(-age * 5.0);
  float tw = glint > 0.5 ? 0.85 + 0.7 * pow(0.5 + 0.5 * sin(uTime * 2.6 + t0 * 37.0), 8.0) : 1.0;
  vC = pcol * lit * spark * tw;
  gl_PointSize = uPx;
}`,Z=`
varying vec3 vC;
void main() { gl_FragColor = vec4(vC, 1.0); }`,Q=`
attribute float seed;
uniform float uTime;
uniform float uPx;
uniform float uFall;
varying vec3 vC;
void main() {
  vec3 p = position;
  float k = fract(seed * 7.13);
  if (uFall > 0.5) {
    float speed = 0.28 + 0.4 * k;
    p.y = mod(p.y - uTime * speed + 3.2, 9.0) - 3.2;
    p.x += 0.12 * sin(uTime * 0.7 + seed * 6.28);
    vC = vec3(0.86, 0.9, 1.0) * (0.55 + 0.45 * k);
  } else {
    float tw = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(uTime * (0.6 + k) + seed * 40.0), 3.0);
    vC = mix(vec3(0.7, 0.78, 1.0), vec3(1.0, 0.92, 0.8), k) * tw * 0.75;
  }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uPx;
}`;async function $(t=new URLSearchParams(location.search)){document.documentElement.classList.add(`art`);let r=(t.get(`to`)||`Sila`).trim().slice(0,24)||`Sila`,i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=t.has(`capture`),o=document.getElementById(`stage`),s=new e({canvas:o,antialias:!1,alpha:!1,powerPreference:`high-performance`});s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.outputColorSpace=u,s.setClearColor(0,1);let c=(e,n)=>t.has(e)?Number(t.get(e)):n,g=E(s,{cellCss:c(`cell`,4.6),lo:c(`dlo`,.05),hi:c(`dhi`,1.5),gain:c(`dgain`,2),sat:c(`dsat`,1.15),glow:c(`dglow`,.1)}),_=new v,y=new d(36,1,.1,120);y.position.set(0,.7,8.2),y.lookAt(0,.15,0);let b=H({seed:c(`seed`,11),density:c(`density`,1)}),x=new l;x.setAttribute(`position`,new m(b.position,3)),x.setAttribute(`normal`,new m(b.normal,3)),x.setAttribute(`pcol`,new m(b.color,3)),x.setAttribute(`t0`,new m(b.t0,1)),x.setAttribute(`glint`,new m(b.glint,1));let S={uTime:{value:0},uPx:{value:2},uLight:{value:new h(-.45,.6,.66).normalize()},uDist:{value:10}},C=new p(x,new f({vertexShader:X,fragmentShader:Z,uniforms:S}));C.frustumCulled=!1;let w=new n;w.add(C),_.add(w);let T=(e,t,n)=>{let r=new Float32Array(e*3),i=new Float32Array(e);for(let n=0;n<e;n++)t(r,n),i[n]=Math.random();let a=new l;a.setAttribute(`position`,new m(r,3)),a.setAttribute(`seed`,new m(i,1));let o=new f({vertexShader:Q,fragmentShader:Z,uniforms:{uTime:S.uTime,uPx:S.uPx,uFall:{value:+!!n}},depthWrite:!n,blending:n?2:void 0,transparent:!!n}),s=new p(a,o);s.frustumCulled=!1,_.add(s)};T(900,(e,t)=>{let n=Math.random()*Math.PI*2,r=Math.random()*1.3-.35;e.set([Math.sin(n)*40*Math.cos(r),Math.sin(r)*40,-Math.abs(Math.cos(n))*40*Math.cos(r)-6],t*3)},!1),T(i?180:520,(e,t)=>e.set([(Math.random()-.5)*12,Math.random()*9-3.2,(Math.random()-.5)*8-1],t*3),!0);let D=document.getElementById(`app`),O=document.createElement(`div`);O.className=`ax-logo`,O.innerHTML=`LILY<span>.exe</span>`,D.appendChild(O);let k=j(D,[{name:`lilyCloud.js`,text:q},{name:`app.js`,text:Y},{name:`letter.js`,text:J}]),A=K(D,{name:r,onOpen:()=>k.show(!1),onClose:()=>k.show(!0)}),M=1,N=1,P=!1,F=()=>{let e=document.getElementById(`stage-wrap`)||o.parentElement;M=Math.max(1,e.clientWidth||innerWidth),N=Math.max(1,e.clientHeight||innerHeight),s.setSize(M,N,!1),y.aspect=M/N,P=N<560;let t=Math.tan(y.fov*Math.PI/360),n=Math.max(5.4/(2*t*(P?.86:.6)),5.2/(2*t*y.aspect));y.position.set(0,.35+n*.14,n),y.lookAt(0,.35,0),S.uDist.value=y.position.length(),y.updateProjectionMatrix(),g.resize()};F(),addEventListener(`resize`,F);let I={yaw:0,vel:0,drag:null};o.addEventListener(`pointerdown`,e=>I.drag={x:e.clientX,t:e.timeStamp}),addEventListener(`pointermove`,e=>{if(!I.drag)return;let t=e.clientX-I.drag.x;I.drag.x=e.clientX,I.yaw+=t*.008,I.vel=t*.008}),addEventListener(`pointerup`,()=>I.drag=null);let L=0,R=0,z=0,B=!1,V=()=>({html:`lilies <b>${b.lilies}</b>&nbsp;&nbsp; points <b>${b.count.toLocaleString(`en`)}</b>&nbsp;&nbsp; glyphs <b>${(g.cols*g.rows).toLocaleString(`en`)}</b>`}),U=e=>{L+=e,S.uTime.value=i?Math.max(L,b.built):L,I.drag||(I.yaw+=I.vel,I.vel*=.94,I.yaw*=.995),w.rotation.y=(i?0:.42*Math.sin(L*.21))+I.yaw,w.rotation.x=.06+(i?0:.03*Math.sin(L*.17));let t=!A.isOpen&&!P;R+=((t?.17:.03)-R)*Math.min(1,e*2),y.setViewOffset(M,N,0,R*N,M,N),k.show(t),k.update(e,V());let n=S.uTime.value>b.built-.3;z+=(+!!n-z)*Math.min(1,e*.9),g.words(`Für ${r}`,.5,M>N?.925:.875,Math.min(.66,Math.min(N,900)*.3/M),z),!B&&S.uTime.value>b.built+1.6&&(B=!0,A.show(!0)),g.render(_,y,L)},W=performance.now(),G=e=>{requestAnimationFrame(G);let t=(e-W)/1e3;W=e,t>.25&&(t=1/60),U(Math.max(0,t))};a?U(0):requestAnimationFrame(G),(t.has(`debug`)||navigator.webdriver)&&(window.__ART={renderer:s,scene:_,camera:y,dots:g,letter:A,B:b,get clock(){return L},advance(e=1,t=1/30){for(let n=0;n<e;n++)U(t)}})}export{$ as startArt};