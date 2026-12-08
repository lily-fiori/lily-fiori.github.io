import{r as e}from"./three.module-Cryd0F0r.js";import{An as t,F as n,H as r,I as i,J as a,Mn as o,On as s,V as c,a as l,cn as u,ct as d,dn as f,ft as p,i as m,kn as h,s as g,st as _,un as v,ut as y}from"./three.core-CY6ybwAq.js";import{c as b}from"./index-ks90WOtH.js";var x=[`·`,`.`,`:`,`•`,`-`,`=`,`+`,`*`,`o`,`x`,`%`,`O`,`0`,`8`,`#`,`@`];function S(){let e=document.createElement(`canvas`);e.width=64*x.length,e.height=64;let t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`600 45px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`;let n=x.map(e=>{t.fillStyle=`#000`,t.fillRect(0,0,64,64),t.fillStyle=`#fff`,t.fillText(e,32,33.92);let n=t.getImageData(0,0,64,64).data,r=0;for(let e=0;e<n.length;e+=4)r+=n[e];return{g:e,s:r}}).sort((e,t)=>e.s-t.s);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,n.forEach(({g:e},n)=>t.fillText(e,n*64+32,33.92));let i=new g(e);return i.colorSpace=``,i.minFilter=r,i.magFilter=c,i.generateMipmaps=!0,{tex:i,n:x.length,order:n.map(e=>e.g).join(``)}}function C(){let e=document.createElement(`canvas`);e.width=640,e.height=128;let t=e.getContext(`2d`),n=new g(e);n.colorSpace=``,n.minFilter=c,n.generateMipmaps=!1;let r=null;return{tex:n,aspect:e.width/e.height,set(i){if(i===r)return;r=i,t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textAlign=`left`,t.textBaseline=`middle`;let a=i.toUpperCase(),o=e=>`700 ${e}px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`,s=92,c=e=>(t.font=o(e),[...a].reduce((n,r)=>n+t.measureText(r).width+e*.22,-e*.22));for(;c(s)>e.width*.94&&s>36;)s-=4;t.font=o(s);let l=(e.width-c(s))/2;for(let n of a)t.fillText(n,l,e.height/2+s*.04),l+=t.measureText(n).width+s*.22;n.needsUpdate=!0}}}var w=`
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
}`;function E(e,{cellCss:n=4.2,lo:l=.24,hi:u=1.05,gain:d=1.6,sat:p=1.25,glow:m=.22}={}){let g=S(),b=C(),x=new o(2,2,{type:i,minFilter:r,magFilter:c,generateMipmaps:!0,depthBuffer:!0}),E=new f({vertexShader:w,fragmentShader:T,uniforms:{uScene:{value:x.texture},uAtlas:{value:g.tex},uGrid:{value:new s(1,1)},uN:{value:g.n},uExpo:{value:e.toneMappingExposure},uTime:{value:0},uLo:{value:l},uHi:{value:u},uGain:{value:d},uSat:{value:p},uGlow:{value:m},uText:{value:b.tex},uTextRect:{value:new t(0,0,1,1)},uTextAmt:{value:0},uTextCol:{value:new h(1.9,1.45,.82)}},depthTest:!1,depthWrite:!1}),D=new a(new y(2,2),E);D.frustumCulled=!1;let ee=new v;ee.add(D);let O=new _(-1,1,1,-1,0,1),k=new s,A={on:!0,cellCss:n,cols:1,rows:1,order:g.order,resize(){e.getSize(k),A.cols=Math.max(24,Math.round(k.x/n)),A.rows=Math.max(24,Math.round(k.y/n)),x.setSize(A.cols*2,A.rows*2),E.uniforms.uGrid.value.set(A.cols,A.rows)},words(e,t,n,r,i){b.set(e);let a=r/b.aspect*(k.x/Math.max(1,k.y));E.uniforms.uTextRect.value.set(t-r/2,n-a/2,r,a),E.uniforms.uTextAmt.value=i},render(t,n,r=0){if(!A.on)return e.render(t,n);E.uniforms.uTime.value=r,E.uniforms.uExpo.value=e.toneMappingExposure,e.setRenderTarget(x),e.render(t,n),e.setRenderTarget(null),e.render(ee,O)},dispose(){x.dispose(),E.dispose(),g.tex.dispose()}};return A}var D=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`),ee=/(\/\/.*$|\/\*.*?\*\/|^\s*\*.*$)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"|`[^`]*`)|(\b\d+\.?\d*\b)|\b(const|let|var|for|while|return|if|else|function|class|extends|new|export|import|from|of|this|true|false|null|uniform|varying|vec2|vec3|vec4|float)\b/g,O=[`c`,`s`,`n`,`k`];function k(e){let t=``,n=0;for(let r of e.matchAll(ee)){t+=D(e.slice(n,r.index));let i=[1,2,3,4].find(e=>r[e]!==void 0);t+=`<i class="${O[i-1]}">${D(r[0])}</i>`,n=r.index+r[0].length}return t+D(e.slice(n))}function A(e,t=null,{rows:n=11}={}){let r=(t||[{name:`gardenRose.js`,text:`// gardenRose.js — THE FLOWER EXPERIENCE rose: a full, lush garden rose (Rosa × hybrida).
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
`)})),i=document.createElement(`div`);i.className=`lx-code`,i.innerHTML=`
    <div class="lx-hud"><span>@lily.exe</span><span class="lx-stats"></span></div>
    <div class="lx-ed">
      <div class="lx-bar"><span class="lx-file">${D(r[0].name)}</span><span class="lx-run"><b>●</b> running · <em>60</em> fps</span></div>
      <pre class="lx-lines"></pre>
    </div>`,e.appendChild(i);let a=i.querySelector(`.lx-lines`),o=i.querySelector(`.lx-file`),s=i.querySelector(`.lx-run em`),c=i.querySelector(`.lx-stats`),l=n,u=0,d=0,f=0,p=0,m=0,h=!1,g=()=>{let e=r[u];d++,d>=e.lines.length&&(u=(u+1)%r.length,d=0,o.textContent=r[u].name)},_=()=>{let e=r[u],t=Math.max(0,d-l+2),n=``;for(let r=t;r<t+l&&r<e.lines.length;r++)n+=`<span class="lx-l${r===d?` cur`:``}"><u>${String(r+1).padStart(4,` `)}</u> ${k(e.lines[r].slice(0,120))}</span>`;a.innerHTML=n};return _(),{el:i,show(e){e!==h&&(h=e,i.classList.toggle(`on`,e))},update(e,t){if(!h)return;p+=e,m++,p>.5&&(s.textContent=String(Math.round(m/p)),p=0,m=0,t&&(c.innerHTML=t.html??`blooms <b>${t.blooms}</b>&nbsp;&nbsp; petals <b>${t.petals.toLocaleString(`en`)}</b>&nbsp;&nbsp; glyphs <b>${t.glyphs.toLocaleString(`en`)}</b>`)),f+=e;let n=!1;for(;f>.11;){var i;for(f-=.11,g();!((i=r[u].lines[d])!=null&&i.trim());)g();n=!0}n&&_()}}}var j=Math.PI*2,M=(e,t,n)=>Math.max(t,Math.min(n,e)),N=(e,t,n)=>e+(t-e)*n,P=(e,t,n)=>[N(e[0],t[0],n),N(e[1],t[1],n),N(e[2],t[2],n)],F=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},I=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],L=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],R=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function z(e){let t=F(I(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));return[t,I(e,t)]}var B={stargazer:{edge:[1,.9,.93],heart:[.97,.36,.6],deep:[.72,.06,.3],spot:[.48,.02,.14],throat:[.95,.75,.55]},casablanca:{edge:[.98,.95,.86],heart:[.97,.93,.8],deep:[.86,.86,.66],spot:null,throat:[.62,.8,.36]},blush:{edge:[1,.86,.88],heart:[.98,.62,.72],deep:[.86,.36,.5],spot:[.62,.12,.28],throat:[.96,.8,.6]}};function te({seed:e=11,density:t=1}={}){let n=b(e),r=(e=0,t=1)=>e+(t-e)*n(),i=[],a=[],o=[],s=[],c=[],l=(e,t,n,r,l=0)=>{i.push(e[0],e[1],e[2]),a.push(t[0],t[1],t[2]),o.push(n[0],n[1],n[2]),s.push(r),c.push(l)},u=e=>Math.max(1,Math.round(e*t)),d=[0,-.85,0],f=(e,t,i,a,o,s)=>{let c=L(d,L(t,d,-1),.25),f=u(Math.round(260*Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])));for(let u=0;u<f;u++){let d=u/f,p=1-d,m=[0,1,2].map(n=>p*p*e[n]+2*p*d*c[n]+d*d*t[n]),[h,g]=z(F([0,1,2].map(n=>2*p*(c[n]-e[n])+2*d*(t[n]-c[n])))),_=r(0,j),v=L(R(h,Math.cos(_)*i),g,Math.sin(_)*i);l(L(m,v),P(a,[.2,.36,.16],.25*n()),F(v),N(o,s,d))}},p=(e,t,i,a,o)=>{let s=B[a],c=F(t),[d,f]=z(c),p=r(0,j);for(let t=0;t<6;t++){let a=t%2==1,m=p+t*j/6,h=L(R(d,Math.cos(m)),f,Math.sin(m)),g=L(R(d,-Math.sin(m)),f,Math.cos(m)),_=i*(a?.96:1)*r(.94,1.06),v=i*(a?.21:.17),y=r(.42,.55),b=r(1.85,2.15),x=[[0,0]],S=.035*i,C=.02*i;for(let e=1;e<=48;e++){let t=e/48,n=y+(b-y)*t**1.6;S+=Math.sin(n)*_/48,C+=Math.cos(n)*_/48,x.push([S,C,n])}x[0]=[.035*i,.02*i,y];let w=e=>v*Math.sin(Math.PI*e**.72)**.8*(1-.12*e),T=r(0,j),E=u(a?1700:1450);for(let t=0;t<E;t++){let t=r(.02,1),a=r(-1,1);if(n()<.28&&(a=Math.sign(a||1)*r(.82,1)),n()>w(t)/v&&n()>.15)continue;let[u,d,f]=x[Math.min(48,Math.floor(t*48))];L(R(h,Math.sin(f)),c,Math.cos(f));let p=L(R(h,-Math.cos(f)),c,Math.sin(f)),m=w(t),_=.07*i*Math.sin(t*23+T+a*2)*Math.abs(a)**2.4*(.35+.65*t),y=.55*a*a*m,b=L(L(e,h,u),c,d);b=L(b,g,a*m),b=L(b,p,y+_);let S=Math.exp(-((a/.62)**2))*(1-.5*t*t),C=P(s.edge,P(s.heart,s.deep,M(1.2-t*1.6,0,1)*.8),S);t<.2&&(C=P(s.throat,C,t/.2)),C=R(C,N(.42,1,t**.6)*N(.72,1,Math.abs(a)));let E=0;s.spot&&t>.12&&t<.62&&n()<.3*S?(C=s.spot,E=.012*i):!s.spot&&t>.08&&t<.42&&n()<.12*S&&(C=[1,1,.97],E=.014*i),E&&(b=L(b,p,E));let D=F(L(p,g,-a*.6));l(b,C,D,o+t*1.15+r(0,.18),+(Math.abs(a)>.9))}}for(let t=0;t<7;t++){let n=t===6,a=p+t*j/6+.5,s=L(R(d,Math.cos(a)),f,Math.sin(a)),m=i*(n?.92:.8)*r(.94,1.04),h=n?.08:.42,g=u(n?110:80),_=e;for(let t=0;t<g;t++){let r=t/g,i=L(L(e,c,m*r),s,m*h*r*r);l(i,n?[.72,.86,.6]:[.82,.9,.7],F(L(s,c)),o+.9+r*.5),_=i}let v=u(n?60:90);for(let e=0;e<v;e++){let e=F([r(-1,1),r(-1,1),r(-1,1)]),t=i*(n?.03:.025),u=n?1:2.2,p=L(R(d,-Math.sin(a)),f,Math.cos(a)),m=L(L(L(_,p,e[0]*t*u),c,e[1]*t),s,e[2]*t);l(m,n?[.55,.68,.3]:[.72,.26,.07],e,o+1.4+r(0,.2),+!n)}}},m=(e,t,n,i)=>{let a=F(t),[o,s]=z(a),c=u(700);for(let t=0;t<c;t++){let t=r(0,1),c=n*.13*Math.sin(Math.PI*t**.55)**.9,u=r(0,j),d=1+.12*Math.cos(u*6),f=L(R(o,Math.cos(u)*c*d),s,Math.sin(u)*c*d),p=L(L(e,a,n*t),f);l(p,P([.42,.62,.3],[.92,.55,.66],M((t-.35)*1.4,0,1)),F(f),i+t*.6)}},h=[],g=[`stargazer`,`casablanca`,`blush`],_=[[0,1.95,.3],[-1.58,.92,.5],[1.58,1,.45]];for(let e=0;e<3;e++){let[t,n,i]=_[e];h.push({p:[t+r(-.05,.05),n+r(-.05,.05),i],kind:`lily`,v:g[e],size:e?r(1.12,1.18):1.28,t:2.6+e*.55})}for(let[e,t,n]of[[-.95,2.35,-.2],[.92,2.5,-.25],[.05,.55,.9]])h.push({p:[e,t+r(0,.12),n],kind:`bud`,size:r(.6,.72),t:2.2+r(0,.5)});for(let e of h){let t=F([e.p[0],0,e.p[2]]),n=e.kind===`bud`?F(L([0,1,0],t,.25)):F(L(L([0,.55,0],t,.6),[0,0,1],.9));if(f(L(d,[r(-.08,.08),-1.25,r(-.08,.08)]),e.p,.028,[.28,.52,.22],.6,2.2+(e.t-2.2)*.3),e.kind===`lily`){for(let n=0;n<2;n++){let n=r(.35,.65),i=P(d,e.p,n),a=F(L([r(-1,1),.6,r(-1,1)],t,.6)),[o]=z(a),s=u(170);for(let e=0;e<s;e++){let e=r(0,1),t=r(-1,1),s=.05*Math.sin(Math.PI*e);l(L(L(i,a,.42*e),o,t*s),[.22,.46,.2],F(I(a,o)),1.6+n+e*.4)}}p(e.p,n,e.size,e.v,e.t)}else m(e.p,n,e.size,e.t)}for(let e=0;e<6;e++){let t=e/6*j+.25,i=[Math.cos(t),0,Math.sin(t)],a=L([0,-.35+r(0,.45),0],i,1.35+r(0,.3));f(L(d,[0,-1.2,0]),a,.012,[.4,.52,.45],1.2,2.4);for(let e=0;e<7;e++){let t=.4+e*.085,o=P(d,a,t);for(let e of[-1,1]){let[s]=z(F(L(a,d,-1))),c=L(o,s,e*.09),f=.065+.03*(1-t),p=u(55);for(let e=0;e<p;e++){let e=r(0,j),a=Math.sqrt(n());l(L(L(c,s,Math.cos(e)*f*a),[0,1,0],Math.sin(e)*f*a),P([.42,.58,.52],[.62,.72,.68],n()*.5),F(L(i,[0,.4,0])),2+t*1.4)}}}}for(let e=0;e<7;e++){let t=e*2.4+.9,n=[Math.cos(t)*r(.75,1.2),r(-.1,.45),Math.sin(t)*r(.75,1.2)];f(L(d,[0,-1.2,0]),n,.008,[.5,.62,.45],1.4,3.2);for(let e=0;e<26;e++){let e=L(n,F([r(-1,1),r(-.6,1),r(-1,1)]),r(.04,.28)),t=u(5);for(let n=0;n<t;n++)l(L(e,F([r(-1,1),r(-1,1),r(-1,1)]),.014),[.78,.78,.74],[0,1,0],4.3+r(0,1.4),1)}}let v=e=>e<d[1]?N(.1,.33,M((e+2.1)/(d[1]+2.1),0,1)):.33+1.02*((e-d[1])/1.3)**.85;for(let[e,t,i,a]of[[0,[.95,.9,.78],.75,.02],[1,[.12,.3,.22],1,-.18]]){let o=u(5200);for(let s=0;s<o;s++){let o=r(-2.1,a),s=r(0,j),c=Math.atan2(Math.sin(s-Math.PI/2),Math.cos(s-Math.PI/2));if(Math.abs(c)<i&&o>d[1]+.15)continue;let u=v(o)*(e?1.04:.98)+.03*Math.sin(s*7+o*3)*M(o-d[1],0,1),f=[Math.cos(s)*u,o+.06*Math.sin(s*3+e)*M(o-d[1],0,1),Math.sin(s)*u];l(f,R(t,.88+.12*n()),F(e?[f[0],.2,f[2]]:[-f[0],.3,-f[2]]),.9+(o+2.1)*.55)}}let y=[1,.76,.36];for(let e=0;e<u(1400);e++){let e=r(0,j),t=r(-.98,-.8);l([Math.cos(e)*.37,t,Math.sin(e)*.37],R(y,r(.85,1.05)),[Math.cos(e),0,Math.sin(e)],5.2+r(0,.3),+(n()<.08))}let x=[0,-.88,.4];for(let e of[-1,1]){for(let t=0;t<u(700);t++){let t=r(0,j),i=r(-1,1)*.05;l(L(x,[e*(.2+.2*Math.cos(t)),.13*Math.sin(t)+i,.04*Math.sin(t)],1),R(y,r(.85,1.05)),[0,0,1],5.5+r(0,.4),+(n()<.08))}for(let t=0;t<u(380);t++){let t=r(0,1);l(L(x,[e*(.05+.18*t)+r(-.03,.03),-.62*t,.05+.08*t]),R(y,r(.8,1)),[0,0,1],5.8+t*.4)}}let S=h.filter(e=>e.kind===`lily`).length,C=0;for(let e of s)e>C&&(C=e);return{count:i.length/3,position:new Float32Array(i),color:new Float32Array(a),normal:new Float32Array(o),t0:new Float32Array(s),glint:new Float32Array(c),lilies:S,buds:h.length-S,built:C+.5}}var V=Math.PI*2,H=(e,t,n)=>Math.max(t,Math.min(n,e)),U=(e,t,n)=>e+(t-e)*n,W=(e,t,n)=>[U(e[0],t[0],n),U(e[1],t[1],n),U(e[2],t[2],n)],G=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],K=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],q=e=>{let t=Math.sin(e)*43758.5453;return t-Math.floor(t)},J={still:0,light:1,flame:2,smoke:3,window:4,snow:5,star:6,meteor:7},ne=3.9,Y=[[2.4,1.6,.75],[2.4,1.6,.75],[2.3,1.25,.32],[2.2,.32,.26],[.75,1.15,2.4],[2.2,.62,1.05]];function X(){let e=[],t=[],n=[],r=[],i=[],a=[];return{put(o,s,c,l=J.still,u=0,d=0){e.push(o[0],o[1],o[2]),t.push(s[0],s[1],s[2]),n.push(c),r.push(l),i.push(u),a.push(d)},done(o={}){return{position:new Float32Array(e),color:new Float32Array(t),t0:new Float32Array(n),anim:new Float32Array(r),seed:new Float32Array(i),amp:new Float32Array(a),count:n.length,...o}}}}function re({seed:e=7,density:t=1}={}){let n=b(e),r=(e=0,t=1)=>e+(t-e)*n(),i=e=>Math.max(1,Math.round(e*t)),a=e=>e[Math.floor(n()*e.length)%e.length],o=(e,t,i,a,o,s,c=0)=>{for(let l=0;l<a;l++){let a=n(),l=r(-1,1),[u,d,f,p]=t(a);e.put([u+f*l*i*.5,d+p*l*i*.5,c],o(a,l),s(a))}},s=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t)||1;return a=>[U(e,n,a),U(t,r,a),-(r-t)/i,(n-e)/i]},c=(e,t,i,a,o)=>{for(let s=0;s<a;s++)e.put(t,[1,1,1],o+r(0,.25),J.flame,n(),i)},l=(e,t,a,o,s,c=[.45,.55,.7])=>{let l=i(Math.round(900*a*a*40)+24);for(let i=0;i<l;i++){let i=r(0,V),l=Math.sqrt(n()),u=Math.cos(i)*l,d=Math.sin(i)*l,f=Math.sqrt(Math.max(0,1-l*l)),p=Math.max(0,u*c[0]+d*c[1]+f*c[2]),m=l**6*.35;e.put([t[0]+u*a,t[1]+d*a,t[2]+f*a],G(o,.28+.9*p+m),s)}for(let i=0;i<3;i++)e.put([t[0]+a*.38+r(-.01,.01),t[1]+a*.42+r(-.01,.01),t[2]+a*.85],[2.2,2.1,1.9],s+.3,J.light,n())};return{window:(()=>{let e=X(),t=2.5,a=4.1,l=.14,u=e=>a+Math.sqrt(Math.max(0,t*t-e*e)),d=1.12;for(let t=0;t<i(110);t++){let t=r(-2.3,2.3),i=r(2.2,u(t)-.2),a=n();e.put([t*d,i*d,-3],W([.55,.62,.9],[.95,.85,.7],a),r(.1,1.1),J.star,n())}let f=[1.62,4.4],p=.44,m=[[-.18,.12,.2],[.16,.2,.13],[.05,-.16,.17],[-.22,-.18,.09]];for(let t=0;t<i(1300);t++){let t=r(0,V),i=Math.sqrt(n())*p,a=Math.cos(t)*i,o=Math.sin(t)*i,s=G([1,.95,.82],1.75-.5*(i/p)**3);for(let[e,t,n]of m)Math.hypot(a-e*p*2,o-t*p*2)<n*p*2&&(s=G(s,.62));e.put([(f[0]+a)*d,(f[1]+o)*d,-3.5],s,.15+i/p*.5)}for(let t=0;t<i(420);t++){let t=r(0,V),i=p*(1.08+n()**1.6*1.1),a=1-(i-p)/(p*1.2);e.put([(f[0]+Math.cos(t)*i)*d,(f[1]+Math.sin(t)*i)*d,-3.5],G([.32,.34,.45],.22*a*a),.6+n()*.5)}for(let a=0;a<i(700);a++){let i=r(-2.5,t),a=.6+.22*Math.sin(i*1.3+1)+.08*Math.sin(i*4.1),o=n();e.put([i*d,(a-o*.35)*d,-4.2],G([.42,.46,.6],.16*(1-o*.7)),.35+n()*.4)}let h=[];for(let e=-2.6;e<2.6;){let t=r(.42,.78);h.push({x0:e,x1:e+t,h:r(.3,.75),gable:n()<.72,chimney:n()<.55}),e+=t+r(.02,.08)}let g=0;h.forEach((e,t)=>{Math.abs((e.x0+e.x1)/2+.8)<Math.abs((h[g].x0+h[g].x1)/2+.8)&&(g=t)}),Object.assign(h[g],{x1:h[g].x0+.4,h:1.25,gable:!0,chimney:!1,tower:!0});let _=[.78,.82,.95];for(let a of h){let{x0:o,x1:s,h:c}=a,l=s-o,u=a.tower?c+.75:c+l*.42,f=.5+(o+t)*.12,p=e=>a.gable?c+(u-c)*(1-Math.abs((e-(o+s)/2)/(l/2))):c+.06;for(let t=0;t<i(Math.round(150*l));t++){let t=r(o-.03,s+.03),n=p(H(t,o,s))-r(0,.07);e.put([t*d,n*d,-2.98],G(_,r(.55,.8)),f+.35)}let m=a.tower?2:1,h=a.tower?1:Math.max(1,Math.round(l/.3));for(let t=0;t<m;t++)for(let s=0;s<h;s++){if(n()<.35&&!a.tower)continue;let u=o+l*(s+.5)/h,p=a.tower?c*(.45+t*.3):c*.5,m=n(),g=a.tower&&t===1?[1.5,1.35,.9]:W([1.6,.95,.38],[1.4,.7,.25],n());for(let t=0;t<i(10);t++)e.put([(u+r(-.05,.05))*d,(p+r(-.06,.06))*d,-2.99],g,f+.5+r(0,.4),J.window,m)}if(a.chimney){let t=o+l*r(.2,.75),a=p(t);for(let n=0;n<i(30);n++)e.put([(t+r(-.04,.04))*d,(a+r(0,.18))*d,-3],G([.12,.1,.16],.5),f+.3);for(let o=0;o<i(46);o++)e.put([t*d,(a+.2)*d,-3.05],[.3,.31,.4],f+.6+r(0,.3),J.smoke,n(),r(1,1.6))}}for(let a=0;a<i(600);a++){let i=r(-2.5,t),a=r(0,.12)+.03*Math.sin(i*9);e.put([i*d,a*d,-2.7],G(_,r(.32,.5)),.4+n()*.3)}for(let t=0;t<i(150);t++){let t=r(-2.38,2.38),i=u(t)-.12;e.put([t,r(.1,i),-.9],G([.85,.9,1],r(.45,.85)),r(.6,1.6),J.snow,n(),i)}for(let t=0,n=i(90);t<n;t++)e.put([-2.25,5.15,-1],G([2.4,2.25,1.9],1.4),0,J.meteor,t/n);for(let a=0;a<i(520);a++){let i=r(-2.5,t),a=.12+.1*Math.sin(i*2.3+.7)+.05*Math.sin(i*7.1);e.put([i,r(0,a),-.12],G(_,r(.5,.75)*(.7+.3*n())),1.2+n()*.4)}for(let[a,o,s]of[[-2.5,0,1],[t,0,-1]])for(let t=0;t<i(150);t++){let t=n()**2.2*.9,i=r(0,Math.PI/2);e.put([a+s*Math.cos(i)*t,o+Math.sin(i)*t+.08,-.05],G([.55,.68,.9],.3*(1-t)),1.6+n()*.4)}let v=()=>G([.95,.6,.27],.72+.06*n()),y=(e,t)=>n=>.8+(U(e,t,n)+.2)/7,b=(t,n,r,a,c)=>o(e,s(t,n,r,a),c,i(Math.round(140*Math.hypot(r-t,a-n)*c*8)),v,y(n,a));b(-2.5-l/2,-.1,-2.5-l/2,a,l),b(2.57,-.1,2.57,a,l),o(e,(e=>t=>{let n=t*Math.PI;return[Math.cos(n)*e,a+Math.sin(n)*e,Math.cos(n),Math.sin(n)]})(2.57),l,i(Math.round(140*Math.PI*t*l*8)),v,e=>1.5+Math.sin(e*Math.PI)*.4);for(let t=0;t<i(520);t++)e.put([r(-2.8,2.8),r(-.12,0),.4],v(),.8+n()*.2);for(let t of[-1.65,1.65]){for(let n=0;n<i(70);n++){let n=r(0,V);e.put([t+Math.cos(n)*.065,r(0,.34),.2+Math.sin(n)*.065],G([.75,.68,.55],.35+.4*Math.max(0,Math.cos(n-1))),1.9)}c(e,[t,.36,.2],.16,i(36),3)}return e.done({width:5.98,height:6.739999999999999})})(),tree:(()=>{let e=X(),t=6.4,o=1.65,s=.6,c=Array.from({length:6},(e,t)=>({yb:s+t*4.800000000000001/6,wb:o*(1-t/6*.88)})),u=[];c.forEach((e,t)=>{u.push([e.wb,e.yb]);let n=c[t+1];n&&u.push([n.wb*.52,n.yb+.16])}),u.push([0,t]);let d=e=>{let t=0;for(let n=0;n+1<u.length;n++){let[r,i]=u[n],[a,o]=u[n+1];(e-i)*(e-o)<=0&&i!==o&&(t=Math.max(t,U(r,a,(e-i)/(o-i))))}return t},f=e=>.9+e/t*1.4;for(let t=0;t+1<u.length;t++){let[a,o]=u[t],[s,c]=u[t+1],l=i(Math.round(130*Math.hypot(s-a,c-o)));for(let t=0;t<l;t++){let t=n(),i=U(a,s,t)+r(-.04,.04),l=U(o,c,t)+r(-.04,.04),u=o>c&&n()<.3?G([.7,.76,.88],.5):G([.1,.36,.14],.8+.4*n());for(let t of[-1,1])e.put([t*i,l,r(-.04,.04)],u,f(l)+r(0,.1))}}c.forEach((t,a)=>{if(a)for(let a=0;a<i(Math.round(70*t.wb));a++){let i=r(-t.wb,t.wb)*.96,a=t.yb+.16-.12*Math.abs(Math.sin(i*6));e.put([i,a,.02],G([.06,.22,.09],.7+.4*n()),f(a))}});for(let t=0;t<i(1300);t++){let t=r(s,6.2),i=d(t);i<=.05||e.put([r(-i,i)*.95,t,r(-.1,.05)],G([.025,.1,.045],.5+.7*n()),f(t)+r(0,.2))}for(let t=0;t<i(160);t++)e.put([r(-.2,.2),r(0,.65),-.02],G([.22,.11,.05],.5+.3*n()),.8);for(let s=0;s<4;s++){let c=1.25+s*1.22,l=c-.55;for(let s=-1.65;s<=o;s+=.27){let u=(s+o)/(2*o),f=U(c,l,u)-1.12*u*(1-u);if(Math.abs(s)>d(f)*.9)continue;let p=a(Y),m=n();for(let n=0;n<i(5);n++)e.put([s+r(-.035,.035),f+r(-.035,.035),.12],p,2.35+f/t*1.15,J.light,m)}}let p=[[.62,.04,.07],[.85,.58,.16],[.72,.74,.8],[.85,.28,.45]];for(let n=0;n<i(11);n++){let i=r(1,5.1000000000000005),a=d(i);l(e,[r(-a,a)*.7,i,.1],r(.11,.15),p[n%p.length],2+i/t*.8)}for(let t=0;t<i(480);t++){let t=r(0,V),i=Math.abs(Math.cos(t*5/2))**3,a=Math.sqrt(n())*(.12+.32*i);e.put([Math.sin(t)*a,6.7+Math.cos(t)*a,.15],G([2.2,1.6,.6],.8+.6*(1-a/.44)),3.65+n()*.15,J.light,n()*.15)}for(let t of[{x:-.95,z:1,w:.8,h:.55,d:.55,c:[.42,.03,.06],rib:[.95,.72,.3]},{x:.25,z:1.35,w:.62,h:.42,d:.5,c:[.62,.58,.5],rib:[.55,.05,.1]},{x:1.05,z:.85,w:.7,h:.66,d:.6,c:[.05,.22,.13],rib:[.95,.72,.3]}]){let a=2+t.x*.1,o=(e,t)=>Math.abs(e-.5)*t<.05;for(let r=0;r<i(Math.round(900*t.w*t.h));r++){let r=n(),i=n();e.put([t.x+(r-.5)*t.w,i*t.h,t.z+t.d/2],o(r,t.w)?G(t.rib,.7):G(t.c,.55+.15*n()),a)}for(let r=0;r<i(Math.round(700*t.w*t.d));r++){let r=n(),i=n();e.put([t.x+(r-.5)*t.w,t.h,t.z+(i-.5)*t.d],o(r,t.w)||o(i,t.d)?G(t.rib,.9):G(t.c,.8+.15*n()),a+.1)}for(let r=0;r<i(Math.round(600*t.h*t.d));r++){let r=n(),i=n();e.put([t.x+t.w/2,r*t.h,t.z+(i-.5)*t.d],G(t.c,.32),a)}for(let n of[-1,1])for(let o=0;o<i(60);o++){let i=r(0,V);e.put([t.x+n*(.08+.07*Math.cos(i)),t.h+.06+.06*Math.sin(i),t.z],G(t.rib,1),a+.3)}}return e.done({width:2*o,height:7.15})})(),hearth:(()=>{let e=X(),t=1.7,a=1.02,l=1.72,u=2.55;for(let n=0;n<i(2600);n++){let n=r(-1.7,t),i=r(0,u);if(Math.abs(n)<a&&i<l)continue;let o=Math.floor(i/.16),s=(n+o%2*.18)/.36;if(i-o*.16<.03||s-Math.floor(s)<.08)continue;let c=.75+.45*q(Math.floor(s)*12.9+o*78.2),d=Math.exp(-Math.max(0,Math.hypot(n/1.4,(i-.6)/1.6)-.55)*2.4);e.put([n,i,0],G([.24,.075,.04],c*(.3+.8*d)),1+i/u*.8+r(0,.1))}let d=(t,r,a,c,l)=>o(e,s(t,r,a,c),.07,i(Math.round(110*Math.hypot(a-t,c-r))),()=>G(l,.8+.3*n()),e=>1+U(r,c,e)*.3,.02),f=[.5,.36,.24],p=[.75,.3,.08];d(-1.7,0,-1.7,u,f),d(t,0,t,u,f),d(-1.02,0,-1.02,l,p),d(a,0,a,l,p),d(-1.02,l,a,l,p);for(let t=0;t<i(1500);t++){let t=r(-1.02,a),n=r(0,l),i=Math.exp(-((t/.7)**2)-((n-.55)/.8)**2);e.put([t*.9,n,-.55],G([.3,.07,.015],.15+.9*i),1.4)}for(let t=0;t<i(1800);t++){let t=r(-1.98,1.98),i=r(u,2.75),a=i>2.71;e.put([t,i,.18],G([.5,.42,.33],a?.75:.42+.08*n()),1.9+n()*.15)}for(let t=0;t<i(900);t++){let t=r(-1.7-.15,1.8499999999999999),n=r(0,.75),i=Math.exp(-((t/1.1)**2)-(n/.8)**2);e.put([t,.02,n],G([.32,.26,.2],.25+.55*i),1)}for(let[t,a,o,s,c]of[[-.6,.2,.5,.14,-.12],[-.45,.16,.65,.16,.12],[-.25,.36,.35,.4,.05]])for(let l=0;l<i(420);l++){let i=n(),l=r(-.2,Math.PI+.2),u=[U(t,o,i),U(a,s,i)+Math.sin(l)*.09,-.28+c+Math.cos(l)*.09],d=Math.sin(l)>.6&&n()<.18;e.put(u,d?[1.8,.42,.06]:G([.16,.07,.03],.5+.5*n()),d?2.9+r(0,.4):1.2,d?J.light:J.still,n())}for(let t=0;t<9;t++){let n=U(-.62,.62,t/8)+r(-.05,.05),a=.62+.75*Math.exp(-((n/.42)**2))*r(.8,1.1);c(e,[n,.36,-.3+r(-.08,.08)],a,i(150),2.9+Math.abs(n)*.3)}let m=[[.5,.03,.06],[.05,.25,.12],[.7,.64,.55]];[-1.12,0,1.12].forEach((t,a)=>{let o=2.53;for(let s=0;s<i(900);s++){let i=n()<.62,s=i?r(-.17,.17):r(-.17,.32),c=i?r(1.7499999999999998,2.4099999999999997):r(1.5099999999999998,1.8099999999999998);if(!i&&Math.hypot((s-.06)/.27,(c-1.6599999999999997)/.16)>1)continue;let l=m[a];a===2&&Math.floor((c-o)/.11)%2==0&&(l=[.5,.04,.07]),e.put([t+s,c,.25],G(l,.42+.35*(.5+s)),2.2+a*.1)}for(let n=0;n<i(260);n++)e.put([t+r(-.2,.2),r(2.36,o)+r(-.02,.02),.27],G([.85,.85,.82],r(.5,.7)),2.3+a*.1)});for(let[t,n]of[[-1.62,.52],[-1.38,.36],[1.5,.44]]){for(let a=0;a<i(110);a++){let i=r(-.4,Math.PI+.4);e.put([t+Math.cos(i)*.07,2.75+r(0,n),.12+Math.sin(i)*.07],G([.82,.74,.6],.35+.45*Math.max(0,Math.cos(i-1.2))),2)}c(e,[t,2.77+n,.12],.16,i(36),3.1)}for(let t=0;t<i(900);t++){let t=r(-1.2,1.2),i=2.75+Math.abs(r(-.12,.12))*(1-Math.abs(t)/1.4),a=n()<.06;e.put([t,i+r(0,.06),.1+r(-.08,.1)],a?[.7,.05,.06]:G([.05,.19,.08],.6+.6*n()),2.1)}let h=[0,3.8];for(let t=0;t<i(2e3);t++){let t=r(0,V),i=.5+r(-.13,.13),a=n()<.05;e.put([h[0]+Math.cos(t)*i,h[1]+Math.sin(t)*i,.08+r(0,.06)],a?[.75,.05,.06]:G([.04,.17,.07],.55+.7*n()*(i>.5?1.2:.8)),2.3+t*.05)}for(let t=0;t<i(14);t++){let i=t/14*V+.2;for(let a=0;a<4;a++)e.put([h[0]+Math.cos(i)*.52+r(-.02,.02),h[1]+Math.sin(i)*.52+r(-.02,.02),.16],Y[t%3],3.3+t*.03,J.light,n())}for(let t of[-1,1]){for(let a=0;a<i(220);a++){let i=r(0,V),a=Math.sqrt(n());e.put([h[0]+t*(.13+.12*Math.cos(i)*a),h[1]-.52+.09*Math.sin(i)*a,.2],G([.62,.04,.07],.6+.4*a),2.6)}for(let r=0;r<i(90);r++){let r=n();e.put([h[0]+t*(.04+.12*r),h[1]-.56-.38*r,.2],G([.55,.04,.06],.7),2.7)}}return e.done({width:4,height:h[1]+.7})})(),garland:(()=>{let e=X(),t=.75,a=[t,.4,t],o=Array.from({length:4},(e,t)=>-5+10*t/3),s=e=>{let t=H(Math.floor((e+5)/10*3),0,2),n=o[t],r=o[t+1],i=(e-n)/(r-n);return-a[t]*4*i*(1-i)};for(let t=0;t<i(5200);t++){let t=r(-5.2,5.2),i=s(H(t,-5,5)),a=n()**.6*.2,o=r(0,V),c=G(W([.025,.1,.05],[.07,.22,.1],a/.2),.7+.6*n());e.put([t,i+Math.sin(o)*a,Math.cos(o)*a],n()<.04?[.7,.05,.06]:c,1.4+(t+5)/10*.8)}for(let t=-4.84;t<5;t+=.32){let a=Y[Math.floor(n()*Y.length)],o=n();for(let n=0;n<i(6);n++)e.put([t+r(-.03,.03),s(t)-.12+r(-.04,.02),.2],a,2.5+(t+5)/10*.9,J.light,o)}for(let t of o)for(let a of[-1,1]){for(let o=0;o<i(160);o++){let i=r(0,V),o=Math.sqrt(n());e.put([t+a*(.15+.13*Math.cos(i)*o),-.05+.1*Math.sin(i)*o,.25],G([.62,.04,.07],.55+.45*o),2.2)}for(let r=0;r<i(70);r++){let r=n();e.put([t+a*(.04+.1*r),-.1-.4*r,.25],G([.55,.04,.06],.7),2.3)}}for(let t=0;t<3;t++){if(t===1)continue;let n=(o[t]+o[t+1])/2,r=.35+t%2*.2;for(let o=0;o<i(26);o++)e.put([n,-a[t]-o/26*r,.05],[.45,.34,.14],2.4);l(e,[n,-a[t]-r-.14,.05],.14,[[.85,.58,.16],[.62,.04,.07],[.72,.74,.8]][t%3],2.5)}return e.done({width:10,height:1.55})})(),table:(()=>{let e=X(),t=-2.15,a=1.95,o=1.1,s=-4.2;for(let s=0;s<i(4200);s++){let i=r(0,V),s=Math.sqrt(n()),c=Math.cos(i)*s*a,l=Math.sin(i)*s*o+.1,u=.8+.2*Math.sin(c*9+Math.sin(l*3)*2),d=.5+.6*Math.exp(-(((Math.abs(c)-1.3)/.55)**2)-((l-.6)/.5)**2);e.put([c,t,l],G([.24,.12,.05],.35*u*d),.5+s*.4)}for(let n=0;n<i(1500);n++){let n=r(.05,Math.PI-.05);e.put([Math.cos(n)*a,t-r(0,.14),Math.sin(n)*o+.1],G([.36,.19,.08],.55+.3*Math.sin(n)),.6)}for(let t=0;t<i(700);t++){let t=r(s,-2.29),n=r(-.2,Math.PI+.2),i=.22+.3*H((-3.7-t)/.5,0,1)**2;e.put([Math.cos(n)*i,t,Math.sin(n)*i],G([.2,.1,.045],.3+.3*Math.max(0,Math.cos(n-1.3))),.45)}for(let n of[-1.4,1.4]){for(let a=0;a<i(60);a++){let i=r(0,V);e.put([n+Math.cos(i)*.11,t+r(0,.07),.6+Math.sin(i)*.11],G([.8,.78,.75],.5),1)}c(e,[n,-2.07,.6],.13,i(32),3)}for(let t=0;t<i(40);t++){let a=t/40*V,o=1+.15*Math.sin(a*3),s=[Math.cos(a)*o*.95,-2.12,Math.sin(a)*o*.55+.12];for(let a=0;a<i(2);a++)e.put(K(s,[r(-.02,.02),0,r(-.02,.02)]),[2.2,1.45,.62],3.2+t*.014,J.light,n())}return l(e,[-.85,-2.03,.75],.12,[.85,.58,.16],1.6),l(e,[.95,-2.05,.8],.1,[.62,.04,.07],1.6),e.done({floor:s,top:t})})(),built:ne}}var ie=[[`O Sila, Bestie, nimm dies kleine Blatt`,`und lies es gnädig, doch zugleich genau:`,`Mein Reim ist schief, mein Versmaß manchmal matt,`,`doch ohne dich wär mancher Tag nur grau.`],[`Du bist wie deine Lilien, lang und schön,`,`exotisch, stolz und dennoch sanft und echt;`,`wer dich nur einmal lachen hat gesehn,`,`dem ist die Welt danach gleich doppelt recht.`],[`Du hörst mir zu um drei Uhr in der Nacht,`,`du kennst mein Chaos und du bleibst doch da;`,`hast über jeden Unsinn mitgelacht`,`und warst, wenn's ernst wurd', immer einfach nah.`],[`Drum schrieb ich dir zur Weihnacht diesen Strauß`,`aus Licht und Code, aus Zeichen ganz allein;`,`er welkt dir nicht, er geht dir niemals aus –`,`so soll auch unsre Freundschaft immer sein.`],[`Bleib, wie du bist, das wünsch ich dir von Herzen,`,`mit Lachen, Lilien und mit Weihnachtskerzen.`]],Z=`— dein alter Freund`,ae=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function oe(e,{name:t=`Sila`,onOpen:n=null,onClose:r=null}={}){let i=document.createElement(`button`);i.type=`button`,i.className=`ax-env`,i.setAttribute(`aria-label`,`Ein Brief für ${t} — öffnen`),i.innerHTML=`<span class="ax-env__back"></span><span class="ax-env__paper"></span><span class="ax-env__front"></span><span class="ax-env__flap"></span><span class="ax-env__seal">✶</span>`;let a=document.createElement(`div`);a.className=`ax-letter`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-label`,`Ein Brief für ${t}`);let o=0,s=ie.map(e=>`<p class="ax-st">${e.map(e=>`<span class="ax-ln" style="--i:${o++}">${ae(e)}</span>`).join(``)}</p>`).join(``);a.innerHTML=`
    <div class="ax-paper">
      <button class="ax-close" type="button" aria-label="Brief schließen">×</button>
      <h2 class="ax-to">Für ${ae(t)}</h2>
      ${s}
      <p class="ax-sign" style="--i:${o+1}">${ae(Z)}</p>
    </div>`,e.append(i,a);let c=()=>{i.classList.add(`is-open`),setTimeout(()=>{a.classList.add(`on`),a.querySelector(`.ax-close`).focus({preventScroll:!0}),n==null||n()},650)},l=()=>{a.classList.remove(`on`),i.classList.remove(`is-open`),i.focus({preventScroll:!0}),r==null||r()};return i.addEventListener(`click`,c),a.addEventListener(`click`,e=>{(e.target===a||e.target.closest(`.ax-close`))&&l()}),addEventListener(`keydown`,e=>{e.key===`Escape`&&a.classList.contains(`on`)&&l()}),{show(e){i.classList.toggle(`on`,e)},get isOpen(){return a.classList.contains(`on`)},open:c,close:l}}var se=`// lilyCloud.js — LILY.exe · the bouquet as a cloud of points (each one becomes a glowing glyph).
//
// Her favourite flowers are lilies — long, exotic, fluffy. Everything here is parametric:
//   lily      : six long tepals on the golden spiral of a lily's whorls, rising then curling back
//               (Oriental form), cupped, with ruffled margins (the fluff), a pink heart and crimson
//               spots ('Stargazer') or pure white with a green throat ('Casa Blanca'), papillae
//               standing off the surface, six stamens with rust anthers, a long pistil
//   bud       : a long closed bud, green into pink, six ridges
//   greens    : lily stems and leaves, eucalyptus sprigs (round leaves), baby's breath clouds
//   wrap      : two sheets of paper (pine outside, cream inside) open in front, a gold ribbon
//               round the binding with a bow (it stands on the table of christmasRoom.js)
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
  // three big open lilies and three buds, all facing out and up — towards whoever looks
  const heads = [];
  // three big lilies in a wide triangle, so every star stands apart on the dark (five overlapped
  // into one white mass at a phone's ~90 glyphs across): Stargazer high in the middle, Casa
  // Blanca on the left, Blush on the right
  const VARS = ['stargazer', 'casablanca', 'blush'];
  const SPOTS = [[0, 1.95, 0.3], [-1.58, 0.92, 0.5], [1.58, 1.0, 0.45]];
  for (let i = 0; i < 3; i++) {
    const [x, y, z] = SPOTS[i];
    heads.push({ p: [x + R(-0.05, 0.05), y + R(-0.05, 0.05), z], kind: 'lily', v: VARS[i], size: i ? R(1.12, 1.18) : 1.28, t: 2.6 + i * 0.55 });
  }
  // the buds rise in the gaps between the stars
  for (const [x, y, z] of [[-0.95, 2.35, -0.2], [0.92, 2.5, -0.25], [0.05, 0.55, 0.9]]) heads.push({ p: [x, y + R(0, 0.12), z], kind: 'bud', size: R(0.6, 0.72), t: 2.2 + R(0, 0.5) });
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

  // eucalyptus: sprigs fanning out low round the paper's rim, under the lilies, pairs of round leaves
  for (let i = 0; i < 6; i++) {
    const az = (i / 6) * TAU + 0.25;
    const out = [Math.cos(az), 0, Math.sin(az)];
    const tip = add([0, -0.35 + R(0, 0.45), 0], out, 1.35 + R(0, 0.3));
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

  // baby's breath: clouds of tiny stars low round the rim — the fluff under the lilies (soft and
  // sparse: between the blooms it would fill the dark that lets each lily read)
  for (let i = 0; i < 7; i++) {
    const az = i * 2.4 + 0.9;
    const ctr = [Math.cos(az) * R(0.75, 1.2), R(-0.1, 0.45), Math.sin(az) * R(0.75, 1.2)];
    stem(add(BIND, [0, -1.2, 0]), ctr, 0.008, [0.5, 0.62, 0.45], 1.4, 3.2);
    for (let f = 0; f < 26; f++) {
      const fc = add(ctr, norm([R(-1, 1), R(-0.6, 1), R(-1, 1)]), R(0.04, 0.28));
      const n = D(5);
      for (let j = 0; j < n; j++) put(add(fc, norm([R(-1, 1), R(-1, 1), R(-1, 1)]), 0.014), [0.78, 0.78, 0.74], [0, 1, 0], 4.3 + R(0, 1.4), 1);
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

  // (it stands on the table of the Christmas room: christmasRoom.js)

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
`,ce=`// christmasRoom.js — LILY.exe · the Christmas set round the code bouquet, as points (each one becomes
// a glowing glyph, like the bouquet itself). A room at night, built like a stage set in layers:
//   window  : a tall arched window; outside a full moon, stars, a snowed-in old town with lit
//             windows and smoking chimneys, and snow falling (only outside the glass)
//   tree    : a fir in tiers, a spiral of lights that switch on from the bottom up, baubles,
//             a star on top, presents under it
//   hearth  : a brick fireplace under a stone mantel, logs, a living fire, three stockings,
//             candles and greenery on the mantel, a wreath above it
//   garland : fir swags with bulbs and bows along the top of the picture
//   table   : the round table the bouquet stands on, tea lights, a string of fairy lights
//             (no rug, no floorboards: the room stands on black)
// Every point carries a colour (its light baked in), the moment it appears (t0) and an animation
// kind (ANIM) the shader plays: lights twinkle, flames rise, smoke drifts, snow falls. Each layer
// is built round its own anchor (see the notes on each) — app.js places them by the screen's edges.

import { mulberry32 } from '../utils/math.js';

const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const mix = (a, b, t) => a + (b - a) * t;
const lerp3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const scl = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const hash = (n) => {
  const s = Math.sin(n) * 43758.5453;
  return s - Math.floor(s);
};

/** What the shader does with a point (attribute \`anim\`). */
export const ANIM = { still: 0, light: 1, flame: 2, smoke: 3, window: 4, snow: 5, star: 6, meteor: 7 };

/** When the room has written itself, its lights are on and the fire burns (seconds). */
export const ROOM_BUILT = 3.9;

// warm bulbs, a few coloured ones (the tree, the garland): HDR, they glow in the glyph pass
const BULBS = [
  [2.4, 1.6, 0.75], // warm white
  [2.4, 1.6, 0.75],
  [2.3, 1.25, 0.32], // gold
  [2.2, 0.32, 0.26], // red
  [0.75, 1.15, 2.4], // ice blue
  [2.2, 0.62, 1.05], // lily pink
];

function makeLayer() {
  const pos = [], col = [], t0 = [], anim = [], seed = [], amp = [];
  return {
    /** p position, c colour, t appears at, a ANIM kind, s seed 0..1, m amplitude (flame/smoke/snow height) */
    put(p, c, t, a = ANIM.still, s = 0, m = 0) {
      pos.push(p[0], p[1], p[2]);
      col.push(c[0], c[1], c[2]);
      t0.push(t);
      anim.push(a);
      seed.push(s);
      amp.push(m);
    },
    done(extra = {}) {
      return {
        position: new Float32Array(pos),
        color: new Float32Array(col),
        t0: new Float32Array(t0),
        anim: new Float32Array(anim),
        seed: new Float32Array(seed),
        amp: new Float32Array(amp),
        count: t0.length,
        ...extra,
      };
    },
  };
}

export function buildRoom({ seed = 7, density = 1 } = {}) {
  const rnd = mulberry32(seed);
  const R = (a = 0, b = 1) => a + (b - a) * rnd();
  const D = (n) => Math.max(1, Math.round(n * density));
  const pick = (arr) => arr[Math.floor(rnd() * arr.length) % arr.length];

  // ---- shared pieces ---------------------------------------------------------------------------
  /** a flat band along a 2D path (x, y at depth z): width w, n points, colour by (s, across) */
  const band = (L, path, w, n, colour, t, z = 0) => {
    for (let i = 0; i < n; i++) {
      const s = rnd(), v = R(-1, 1);
      const [x, y, nx, ny] = path(s);
      L.put([x + nx * v * w * 0.5, y + ny * v * w * 0.5, z], colour(s, v), t(s));
    }
  };
  /** a straight segment as a path: point + unit normal */
  const seg = (x0, y0, x1, y1) => {
    const l = Math.hypot(x1 - x0, y1 - y0) || 1;
    return (s) => [mix(x0, x1, s), mix(y0, y1, s), -(y1 - y0) / l, (x1 - x0) / l];
  };
  /** a little flame on a wick or a log: particles that rise and fade (the shader moves them) */
  const flame = (L, at, height, n, t) => {
    for (let i = 0; i < n; i++) L.put(at, [1, 1, 1], t + R(0, 0.25), ANIM.flame, rnd(), height);
  };
  /** a shaded sphere seen from the front (+z), light from the upper right; a glint on top */
  const ball = (L, c, r, colour, t, lightDir = [0.45, 0.55, 0.7]) => {
    const n = D(Math.round(900 * r * r * 40) + 24);
    for (let i = 0; i < n; i++) {
      const a = R(0, TAU), q = Math.sqrt(rnd());
      const nx = Math.cos(a) * q, ny = Math.sin(a) * q, nz = Math.sqrt(Math.max(0, 1 - q * q));
      const lam = Math.max(0, nx * lightDir[0] + ny * lightDir[1] + nz * lightDir[2]);
      const rim = Math.pow(q, 6) * 0.35;
      L.put([c[0] + nx * r, c[1] + ny * r, c[2] + nz * r], scl(colour, 0.28 + 0.9 * lam + rim), t);
    }
    // the glint: a couple of bright points where the light sits
    for (let i = 0; i < 3; i++) L.put([c[0] + r * 0.38 + R(-0.01, 0.01), c[1] + r * 0.42 + R(-0.01, 0.01), c[2] + r * 0.85], [2.2, 2.1, 1.9], t + 0.3, ANIM.light, rnd());
  };

  // =============================================================================== the window
  // Anchor: the middle of the sill, at the glass. 5.0 wide, 6.6 to the top of the arch. The world
  // outside lies 3 units behind the glass (it moves a little against the frame: depth).
  const windowLayer = (() => {
    const L = makeLayer();
    const RA = 2.5, SPRING = 4.1, FRAME = 0.14;
    const top = (x) => SPRING + Math.sqrt(Math.max(0, RA * RA - x * x));
    const OUT = -3, K = 1.12; // outside: depth and the scale that keeps it filling the glass

    // stars
    for (let i = 0; i < D(110); i++) {
      const x = R(-RA + 0.2, RA - 0.2);
      const y = R(2.2, top(x) - 0.2);
      const warm = rnd();
      L.put([x * K, y * K, OUT], lerp3([0.55, 0.62, 0.9], [0.95, 0.85, 0.7], warm), R(0.1, 1.1), ANIM.star, rnd());
    }
    // the full moon: pale, with its seas, a soft halo round it — low on the right, where neither
    // her name (up in the arch) nor the lilies cover it
    const MC = [1.62, 4.4], MR = 0.44;
    const seas = [[-0.18, 0.12, 0.2], [0.16, 0.2, 0.13], [0.05, -0.16, 0.17], [-0.22, -0.18, 0.09]];
    for (let i = 0; i < D(1300); i++) {
      const a = R(0, TAU), q = Math.sqrt(rnd()) * MR;
      const x = Math.cos(a) * q, y = Math.sin(a) * q;
      // (bright: far back, the room's depth dims it by half)
      let c = scl([1.0, 0.95, 0.82], 1.75 - 0.5 * Math.pow(q / MR, 3));
      for (const [sx, sy, sr] of seas) if (Math.hypot(x - sx * MR * 2, y - sy * MR * 2) < sr * MR * 2) c = scl(c, 0.62);
      L.put([(MC[0] + x) * K, (MC[1] + y) * K, OUT - 0.5], c, 0.15 + (q / MR) * 0.5);
    }
    for (let i = 0; i < D(420); i++) {
      const a = R(0, TAU), q = MR * (1.08 + Math.pow(rnd(), 1.6) * 1.1);
      const f = 1 - (q - MR) / (MR * 1.2);
      L.put([(MC[0] + Math.cos(a) * q) * K, (MC[1] + Math.sin(a) * q) * K, OUT - 0.5], scl([0.32, 0.34, 0.45], 0.22 * f * f), 0.6 + rnd() * 0.5);
    }
    // a far snowy hill, then the old town: houses with snowed roofs, lit windows, chimney smoke,
    // a church tower in the middle of it
    for (let i = 0; i < D(700); i++) {
      const x = R(-RA, RA);
      const y = 0.6 + 0.22 * Math.sin(x * 1.3 + 1) + 0.08 * Math.sin(x * 4.1);
      const v = rnd();
      L.put([x * K, (y - v * 0.35) * K, OUT - 1.2], scl([0.42, 0.46, 0.6], 0.16 * (1 - v * 0.7)), 0.35 + rnd() * 0.4);
    }
    const houses = [];
    for (let x = -RA - 0.1; x < RA + 0.1; ) {
      const w = R(0.42, 0.78);
      houses.push({ x0: x, x1: x + w, h: R(0.3, 0.75), gable: rnd() < 0.72, chimney: rnd() < 0.55 });
      x += w + R(0.02, 0.08);
    }
    // the church: the house nearest x = -0.8 becomes a tower
    let ci = 0;
    houses.forEach((h, i) => {
      if (Math.abs((h.x0 + h.x1) / 2 + 0.8) < Math.abs((houses[ci].x0 + houses[ci].x1) / 2 + 0.8)) ci = i;
    });
    Object.assign(houses[ci], { x1: houses[ci].x0 + 0.4, h: 1.25, gable: true, chimney: false, tower: true });
    const roofSnow = [0.78, 0.82, 0.95];
    for (const H of houses) {
      const { x0, x1, h } = H;
      const w = x1 - x0;
      const peak = H.tower ? h + 0.75 : h + w * 0.42;
      const t = 0.5 + (x0 + RA) * 0.12;
      // (no walls: the town is its snowy roofs and its lit windows — low, so it stays behind)
      // the roof: a thick line of snow along its edges
      const roofY = (x) => (H.gable ? h + (peak - h) * (1 - Math.abs((x - (x0 + x1) / 2) / (w / 2))) : h + 0.06);
      for (let i = 0; i < D(Math.round(150 * w)); i++) {
        const x = R(x0 - 0.03, x1 + 0.03), y = roofY(clamp(x, x0, x1)) - R(0, 0.07);
        L.put([x * K, y * K, OUT + 0.02], scl(roofSnow, R(0.55, 0.8)), t + 0.35);
      }
      // windows: some lit (warm, they come and go now and then), a few dark
      const rows = H.tower ? 2 : 1;
      const cols = H.tower ? 1 : Math.max(1, Math.round(w / 0.3));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (rnd() < 0.35 && !H.tower) continue;
          const cx = x0 + (w * (c + 0.5)) / cols, cy = H.tower ? h * (0.45 + r * 0.3) : h * 0.5;
          const s = rnd();
          const warm = H.tower && r === 1 ? [1.5, 1.35, 0.9] : lerp3([1.6, 0.95, 0.38], [1.4, 0.7, 0.25], rnd());
          for (let i = 0; i < D(10); i++) L.put([(cx + R(-0.05, 0.05)) * K, (cy + R(-0.06, 0.06)) * K, OUT + 0.01], warm, t + 0.5 + R(0, 0.4), ANIM.window, s);
        }
      }
      // a chimney with smoke drifting up
      if (H.chimney) {
        const cx = x0 + w * R(0.2, 0.75), cy = roofY(cx);
        for (let i = 0; i < D(30); i++) L.put([(cx + R(-0.04, 0.04)) * K, (cy + R(0, 0.18)) * K, OUT], scl([0.12, 0.1, 0.16], 0.5), t + 0.3);
        for (let i = 0; i < D(46); i++) L.put([cx * K, (cy + 0.2) * K, OUT - 0.05], [0.3, 0.31, 0.4], t + 0.6 + R(0, 0.3), ANIM.smoke, rnd(), R(1.0, 1.6));
      }
    }
    // the snowy ground in front of the town
    for (let i = 0; i < D(600); i++) {
      const x = R(-RA, RA), y = R(0, 0.12) + 0.03 * Math.sin(x * 9);
      L.put([x * K, y * K, OUT + 0.3], scl(roofSnow, R(0.32, 0.5)), 0.4 + rnd() * 0.3);
    }
    // snow falling — between the glass and the town, never in the room
    for (let i = 0; i < D(150); i++) {
      const x = R(-RA + 0.12, RA - 0.12);
      const m = top(x) - 0.12;
      L.put([x, R(0.1, m), -0.9], scl([0.85, 0.9, 1.0], R(0.45, 0.85)), R(0.6, 1.6), ANIM.snow, rnd(), m);
    }
    // a shooting star, unseen until the window is touched (app.js plays it: from here down to the
    // right, through the free sky left of the lilies). Its points line up head to tail (seed).
    for (let i = 0, n = D(90); i < n; i++) L.put([-2.25, 5.15, -1.0], scl([2.4, 2.25, 1.9], 1.4), 0, ANIM.meteor, i / n);
    // a soft drift of snow on the outer sill, against the bottom of the glass
    for (let i = 0; i < D(520); i++) {
      const x = R(-RA, RA);
      const hh = 0.12 + 0.1 * Math.sin(x * 2.3 + 0.7) + 0.05 * Math.sin(x * 7.1);
      L.put([x, R(0, hh), -0.12], scl(roofSnow, R(0.5, 0.75) * (0.7 + 0.3 * rnd())), 1.2 + rnd() * 0.4);
    }
    // frost in the lower corners of the glass
    for (const [cx, cy, dx] of [[-RA, 0, 1], [RA, 0, -1]]) {
      for (let i = 0; i < D(150); i++) {
        const q = Math.pow(rnd(), 2.2) * 0.9, a = R(0, Math.PI / 2);
        L.put([cx + dx * Math.cos(a) * q, cy + Math.sin(a) * q + 0.08, -0.05], scl([0.55, 0.68, 0.9], 0.3 * (1 - q)), 1.6 + rnd() * 0.4);
      }
    }
    // the frame: wood lit warm from the room — one even line, drawn from the sill up. (No glazing
    // bars: so far back, thin bars come out as broken rows of faint dashes all over the sky —
    // noise behind the lilies. One clear arch says "window" better.)
    const wood = () => scl([0.95, 0.6, 0.27], 0.72 + 0.06 * rnd());
    const tUp = (y0, y1) => (s) => 0.8 + ((mix(y0, y1, s) + 0.2) / 7) * 1.0;
    const DEN = 140; // points per unit of length and unit of width
    const bar = (x0, y0, x1, y1, w) => band(L, seg(x0, y0, x1, y1), w, D(Math.round(DEN * Math.hypot(x1 - x0, y1 - y0) * w * 8)), wood, tUp(y0, y1));
    bar(-RA - FRAME / 2, -0.1, -RA - FRAME / 2, SPRING, FRAME);
    bar(RA + FRAME / 2, -0.1, RA + FRAME / 2, SPRING, FRAME);
    const arch = (r) => (s) => {
      const a = s * Math.PI;
      return [Math.cos(a) * r, SPRING + Math.sin(a) * r, Math.cos(a), Math.sin(a)];
    };
    band(L, arch(RA + FRAME / 2), FRAME, D(Math.round(DEN * Math.PI * RA * FRAME * 8)), wood, (s) => 1.5 + Math.sin(s * Math.PI) * 0.4);
    // the inner sill: just its lit front edge, one line like the frame (its top, seen from above,
    // was a dull band right across the picture), and two candles on it
    for (let i = 0; i < D(520); i++) {
      L.put([R(-RA - 0.3, RA + 0.3), R(-0.12, 0), 0.4], wood(), 0.8 + rnd() * 0.2);
    }
    for (const x of [-1.65, 1.65]) {
      for (let i = 0; i < D(70); i++) {
        const a = R(0, TAU);
        L.put([x + Math.cos(a) * 0.065, R(0, 0.34), 0.2 + Math.sin(a) * 0.065], scl([0.75, 0.68, 0.55], 0.35 + 0.4 * Math.max(0, Math.cos(a - 1))), 1.9);
      }
      flame(L, [x, 0.36, 0.2], 0.16, D(36), 3.0);
    }
    return L.done({ width: 2 * RA + 2 * FRAME + 0.7, height: SPRING + RA + FRAME });
  })();

  // =============================================================================== the tree
  // Anchor: the floor at the middle of the trunk. 6.4 high, 3.3 wide at the bottom. Drawn like a
  // painted flat of a stage set, facing the room: its saw-tooth outline in green, a little needle
  // green inside, garlands of lights swinging across it, baubles, a star on top. (A tree in
  // perspective — tiers as ellipses — reads as a blob at a phone's size; the flat reads as a tree.)
  const treeLayer = (() => {
    const L = makeLayer();
    const H = 6.4, HW = 1.65, NT = 6, BASE = 0.6;
    // the tiers' corners (half-width wb at height yb), bottom to top
    const tiers = Array.from({ length: NT }, (_, i) => ({ yb: BASE + (i * (H - BASE - 1.0)) / NT, wb: HW * (1 - (i / NT) * 0.88) }));
    // the right half of the outline: corner -> in and up -> the next corner (a drooping tip) …
    // up to the top; the left half is its mirror
    const outline = [];
    tiers.forEach((T, i) => {
      outline.push([T.wb, T.yb]);
      const N = tiers[i + 1];
      if (N) outline.push([N.wb * 0.52, N.yb + 0.16]);
    });
    outline.push([0, H]);
    const halfWidth = (y) => {
      let w = 0;
      for (let i = 0; i + 1 < outline.length; i++) {
        const [x0, y0] = outline[i], [x1, y1] = outline[i + 1];
        if ((y - y0) * (y - y1) <= 0 && y0 !== y1) w = Math.max(w, mix(x0, x1, (y - y0) / (y1 - y0)));
      }
      return w;
    };
    const tOf = (y) => 0.9 + (y / H) * 1.4;
    // the outline: a clear line, snow on some of the tips
    for (let i = 0; i + 1 < outline.length; i++) {
      const [x0, y0] = outline[i], [x1, y1] = outline[i + 1];
      const n = D(Math.round(130 * Math.hypot(x1 - x0, y1 - y0)));
      for (let k = 0; k < n; k++) {
        const s = rnd(), x = mix(x0, x1, s) + R(-0.04, 0.04), y = mix(y0, y1, s) + R(-0.04, 0.04);
        const snow = y0 > y1 && rnd() < 0.3; // the drooping tips carry snow
        const c = snow ? scl([0.7, 0.76, 0.88], 0.5) : scl([0.1, 0.36, 0.14], 0.8 + 0.4 * rnd());
        for (const side of [-1, 1]) L.put([side * x, y, R(-0.04, 0.04)], c, tOf(y) + R(0, 0.1));
      }
    }
    // each tier's hem: a scalloped line across the tree, the layers of branches
    tiers.forEach((T, i) => {
      if (!i) return;
      for (let k = 0; k < D(Math.round(70 * T.wb)); k++) {
        const x = R(-T.wb, T.wb) * 0.96;
        const y = T.yb + 0.16 - 0.12 * Math.abs(Math.sin(x * 6));
        L.put([x, y, 0.02], scl([0.06, 0.22, 0.09], 0.7 + 0.4 * rnd()), tOf(y));
      }
    });
    // needle green inside, sparse and dim
    for (let k = 0; k < D(1300); k++) {
      const y = R(BASE, H - 0.2), w = halfWidth(y);
      if (w <= 0.05) continue;
      L.put([R(-w, w) * 0.95, y, R(-0.1, 0.05)], scl([0.025, 0.1, 0.045], 0.5 + 0.7 * rnd()), tOf(y) + R(0, 0.2));
    }
    // the trunk
    for (let i = 0; i < D(160); i++) L.put([R(-0.2, 0.2), R(0, BASE + 0.05), -0.02], scl([0.22, 0.11, 0.05], 0.5 + 0.3 * rnd()), 0.8);
    // garlands of lights swinging across the tree, switching on from the bottom up
    for (let g = 0; g < 4; g++) {
      const yl = 1.25 + g * 1.22, yr = yl - 0.55, sag = 0.28;
      for (let x = -HW; x <= HW; x += 0.27) {
        const u = (x + HW) / (2 * HW);
        const y = mix(yl, yr, u) - sag * 4 * u * (1 - u);
        if (Math.abs(x) > halfWidth(y) * 0.9) continue;
        const c = pick(BULBS), s = rnd();
        for (let k = 0; k < D(5); k++) L.put([x + R(-0.035, 0.035), y + R(-0.035, 0.035), 0.12], c, 2.35 + (y / H) * 1.15, ANIM.light, s);
      }
    }
    // baubles hanging in the branches
    const BAUBLE = [[0.62, 0.04, 0.07], [0.85, 0.58, 0.16], [0.72, 0.74, 0.8], [0.85, 0.28, 0.45]];
    for (let i = 0; i < D(11); i++) {
      const y = R(BASE + 0.4, H - 1.3), w = halfWidth(y);
      ball(L, [R(-w, w) * 0.7, y, 0.1], R(0.11, 0.15), BAUBLE[i % BAUBLE.length], 2.0 + (y / H) * 0.8);
    }
    // the star on top: five points, gold, it lights up last
    // (small and bright: as glyphs a big star is a yellow block wider than the tree's tip)
    for (let i = 0; i < D(480); i++) {
      const a = R(0, TAU);
      const lobe = Math.pow(Math.abs(Math.cos((a * 5) / 2)), 3);
      const r = Math.sqrt(rnd()) * (0.12 + 0.32 * lobe);
      L.put([Math.sin(a) * r, H + 0.3 + Math.cos(a) * r, 0.15], scl([2.2, 1.6, 0.6], 0.8 + 0.6 * (1 - r / 0.44)), 3.65 + rnd() * 0.15, ANIM.light, rnd() * 0.15);
    }
    // presents under the tree: three boxes, ribbons, a bow
    const BOX = [
      { x: -0.95, z: 1.0, w: 0.8, h: 0.55, d: 0.55, c: [0.42, 0.03, 0.06], rib: [0.95, 0.72, 0.3] },
      { x: 0.25, z: 1.35, w: 0.62, h: 0.42, d: 0.5, c: [0.62, 0.58, 0.5], rib: [0.55, 0.05, 0.1] },
      { x: 1.05, z: 0.85, w: 0.7, h: 0.66, d: 0.6, c: [0.05, 0.22, 0.13], rib: [0.95, 0.72, 0.3] },
    ];
    for (const B of BOX) {
      const t = 2.0 + B.x * 0.1;
      const ribbon = (u, w) => Math.abs(u - 0.5) * w < 0.05;
      for (let i = 0; i < D(Math.round(900 * B.w * B.h)); i++) {
        const u = rnd(), v = rnd();
        L.put([B.x + (u - 0.5) * B.w, v * B.h, B.z + B.d / 2], ribbon(u, B.w) ? scl(B.rib, 0.7) : scl(B.c, 0.55 + 0.15 * rnd()), t);
      }
      for (let i = 0; i < D(Math.round(700 * B.w * B.d)); i++) {
        const u = rnd(), v = rnd();
        L.put([B.x + (u - 0.5) * B.w, B.h, B.z + (v - 0.5) * B.d], ribbon(u, B.w) || ribbon(v, B.d) ? scl(B.rib, 0.9) : scl(B.c, 0.8 + 0.15 * rnd()), t + 0.1);
      }
      for (let i = 0; i < D(Math.round(600 * B.h * B.d)); i++) {
        const v = rnd(), u = rnd();
        L.put([B.x + B.w / 2, v * B.h, B.z + (u - 0.5) * B.d], scl(B.c, 0.32), t);
      }
      for (const side of [-1, 1]) {
        for (let i = 0; i < D(60); i++) {
          const a = R(0, TAU);
          L.put([B.x + side * (0.08 + 0.07 * Math.cos(a)), B.h + 0.06 + 0.06 * Math.sin(a), B.z], scl(B.rib, 1.0), t + 0.3);
        }
      }
    }
    return L.done({ width: 2 * HW, height: H + 0.75 });
  })();

  // =============================================================================== the fireplace
  // Anchor: the floor at the middle of the hearth. 3.4 wide, the mantel at 2.6, the wreath to 4.2.
  const hearthLayer = (() => {
    const L = makeLayer();
    const W = 1.7, OPEN = 1.02, OPEN_H = 1.72, MANTEL = 2.55;
    // bricks round the opening, faint, lit from inside by the fire; the surround's edges and the
    // opening drawn as clear lines
    for (let i = 0; i < D(2600); i++) {
      const x = R(-W, W), y = R(0, MANTEL);
      if (Math.abs(x) < OPEN && y < OPEN_H) continue;
      const row = Math.floor(y / 0.16);
      const bx = (x + (row % 2) * 0.18) / 0.36;
      if (y - row * 0.16 < 0.03 || bx - Math.floor(bx) < 0.08) continue; // the mortar stays dark
      const brick = 0.75 + 0.45 * hash(Math.floor(bx) * 12.9 + row * 78.2); // every brick its own shade
      const near = Math.exp(-Math.max(0, Math.hypot(x / 1.4, (y - 0.6) / 1.6) - 0.55) * 2.4);
      L.put([x, y, 0], scl([0.24, 0.075, 0.04], brick * (0.3 + 0.8 * near)), 1.0 + (y / MANTEL) * 0.8 + R(0, 0.1));
    }
    const edge = (x0, y0, x1, y1, c) => band(L, seg(x0, y0, x1, y1), 0.07, D(Math.round(110 * Math.hypot(x1 - x0, y1 - y0))), () => scl(c, 0.8 + 0.3 * rnd()), (s) => 1.0 + mix(y0, y1, s) * 0.3, 0.02);
    const STONE = [0.5, 0.36, 0.24], GLOW = [0.75, 0.3, 0.08];
    edge(-W, 0, -W, MANTEL, STONE);
    edge(W, 0, W, MANTEL, STONE);
    edge(-OPEN, 0, -OPEN, OPEN_H, GLOW);
    edge(OPEN, 0, OPEN, OPEN_H, GLOW);
    edge(-OPEN, OPEN_H, OPEN, OPEN_H, GLOW);
    // inside: the back of the firebox, glowing where the fire is
    for (let i = 0; i < D(1500); i++) {
      const x = R(-OPEN, OPEN), y = R(0, OPEN_H);
      const g = Math.exp(-((x / 0.7) ** 2) - ((y - 0.55) / 0.8) ** 2);
      L.put([x * 0.9, y, -0.55], scl([0.3, 0.07, 0.015], 0.15 + 0.9 * g), 1.4);
    }
    // the mantel: a stone shelf with a lit edge
    for (let i = 0; i < D(1800); i++) {
      const x = R(-W - 0.28, W + 0.28), y = R(MANTEL, MANTEL + 0.2);
      const edge = y > MANTEL + 0.16;
      L.put([x, y, 0.18], scl([0.5, 0.42, 0.33], edge ? 0.75 : 0.42 + 0.08 * rnd()), 1.9 + rnd() * 0.15);
    }
    // the hearth stone in front
    for (let i = 0; i < D(900); i++) {
      const x = R(-W - 0.15, W + 0.15), z = R(0, 0.75);
      const g = Math.exp(-((x / 1.1) ** 2) - (z / 0.8) ** 2);
      L.put([x, 0.02, z], scl([0.32, 0.26, 0.2], 0.25 + 0.55 * g), 1.0);
    }
    // logs, crossed, embers glowing on them
    const logs = [[-0.6, 0.2, 0.5, 0.14, -0.12], [-0.45, 0.16, 0.65, 0.16, 0.12], [-0.25, 0.36, 0.35, 0.4, 0.05]];
    for (const [x0, y0, x1, y1, z] of logs) {
      for (let i = 0; i < D(420); i++) {
        const s = rnd(), a = R(-0.2, Math.PI + 0.2);
        const p = [mix(x0, x1, s), mix(y0, y1, s) + Math.sin(a) * 0.09, -0.28 + z + Math.cos(a) * 0.09];
        const ember = Math.sin(a) > 0.6 && rnd() < 0.18;
        L.put(p, ember ? [1.8, 0.42, 0.06] : scl([0.16, 0.07, 0.03], 0.5 + 0.5 * rnd()), ember ? 2.9 + R(0, 0.4) : 1.2, ember ? ANIM.light : ANIM.still, rnd());
      }
    }
    // the fire: tongues of rising particles, tallest in the middle
    for (let k = 0; k < 9; k++) {
      const x = mix(-0.62, 0.62, k / 8) + R(-0.05, 0.05);
      const h = 0.62 + 0.75 * Math.exp(-((x / 0.42) ** 2)) * R(0.8, 1.1);
      flame(L, [x, 0.36, -0.3 + R(-0.08, 0.08)], h, D(150), 2.9 + Math.abs(x) * 0.3);
    }
    // three stockings hung from the mantel: red, green, cream with red stripes
    const SOCK = [[0.5, 0.03, 0.06], [0.05, 0.25, 0.12], [0.7, 0.64, 0.55]];
    [-1.12, 0, 1.12].forEach((sx, k) => {
      const top = MANTEL - 0.02;
      for (let i = 0; i < D(900); i++) {
        // the leg, then the foot turned to the right
        const leg = rnd() < 0.62;
        const x = leg ? R(-0.17, 0.17) : R(-0.17, 0.32);
        const y = leg ? R(top - 0.78, top - 0.12) : R(top - 1.02, top - 0.72);
        if (!leg && Math.hypot((x - 0.06) / 0.27, (y - (top - 0.87)) / 0.16) > 1) continue;
        let c = SOCK[k];
        if (k === 2 && Math.floor((y - top) / 0.11) % 2 === 0) c = [0.5, 0.04, 0.07];
        L.put([sx + x, y, 0.25], scl(c, 0.42 + 0.35 * (0.5 + x)), 2.2 + k * 0.1);
      }
      // the cuff: white and fluffy
      for (let i = 0; i < D(260); i++) L.put([sx + R(-0.2, 0.2), R(top - 0.17, top) + R(-0.02, 0.02), 0.27], scl([0.85, 0.85, 0.82], R(0.5, 0.7)), 2.3 + k * 0.1);
    });
    // candles and greenery on the mantel
    for (const [x, h] of [[-1.62, 0.52], [-1.38, 0.36], [1.5, 0.44]]) {
      for (let i = 0; i < D(110); i++) {
        const a = R(-0.4, Math.PI + 0.4);
        L.put([x + Math.cos(a) * 0.07, MANTEL + 0.2 + R(0, h), 0.12 + Math.sin(a) * 0.07], scl([0.82, 0.74, 0.6], 0.35 + 0.45 * Math.max(0, Math.cos(a - 1.2))), 2.0);
      }
      flame(L, [x, MANTEL + 0.22 + h, 0.12], 0.16, D(36), 3.1);
    }
    for (let i = 0; i < D(900); i++) {
      const x = R(-1.2, 1.2), y = MANTEL + 0.2 + Math.abs(R(-0.12, 0.12)) * (1 - Math.abs(x) / 1.4);
      const berry = rnd() < 0.06;
      L.put([x, y + R(0, 0.06), 0.1 + R(-0.08, 0.1)], berry ? [0.7, 0.05, 0.06] : scl([0.05, 0.19, 0.08], 0.6 + 0.6 * rnd()), 2.1);
    }
    // the wreath above the mantel: a ring of fir, berries, small lights, a red bow
    const WC = [0, MANTEL + 1.25];
    for (let i = 0; i < D(2000); i++) {
      const a = R(0, TAU), r = 0.5 + R(-0.13, 0.13);
      const berry = rnd() < 0.05;
      L.put([WC[0] + Math.cos(a) * r, WC[1] + Math.sin(a) * r, 0.08 + R(0, 0.06)], berry ? [0.75, 0.05, 0.06] : scl([0.04, 0.17, 0.07], 0.55 + 0.7 * rnd() * (r > 0.5 ? 1.2 : 0.8)), 2.3 + a * 0.05);
    }
    for (let i = 0; i < D(14); i++) {
      const a = (i / 14) * TAU + 0.2;
      for (let k = 0; k < 4; k++) L.put([WC[0] + Math.cos(a) * 0.52 + R(-0.02, 0.02), WC[1] + Math.sin(a) * 0.52 + R(-0.02, 0.02), 0.16], BULBS[i % 3], 3.3 + i * 0.03, ANIM.light, rnd());
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < D(220); i++) {
        const a = R(0, TAU), q = Math.sqrt(rnd());
        L.put([WC[0] + side * (0.13 + 0.12 * Math.cos(a) * q), WC[1] - 0.52 + 0.09 * Math.sin(a) * q, 0.2], scl([0.62, 0.04, 0.07], 0.6 + 0.4 * q), 2.6);
      }
      for (let i = 0; i < D(90); i++) {
        const u = rnd();
        L.put([WC[0] + side * (0.04 + 0.12 * u), WC[1] - 0.56 - 0.38 * u, 0.2], scl([0.55, 0.04, 0.06], 0.7), 2.7);
      }
    }
    return L.done({ width: 2 * W + 0.6, height: WC[1] + 0.7 });
  })();

  // =============================================================================== the garland
  // Anchor: the middle of the top edge; 10 wide (app.js stretches it to the screen's width), the
  // swags hang 0.8 down.
  const garlandLayer = (() => {
    const L = makeLayer();
    const HALF = 5, SWAGS = 3, SAG = 0.75;
    const SAGS = [SAG, 0.4, SAG]; // the middle swag hangs shallow: her name is written under it
    const hooks = Array.from({ length: SWAGS + 1 }, (_, i) => -HALF + (2 * HALF * i) / SWAGS);
    const swagY = (x) => {
      const i = clamp(Math.floor(((x + HALF) / (2 * HALF)) * SWAGS), 0, SWAGS - 1);
      const a = hooks[i], b = hooks[i + 1], u = (x - a) / (b - a);
      return -SAGS[i] * 4 * u * (1 - u);
    };
    for (let i = 0; i < D(5200); i++) {
      const x = R(-HALF - 0.2, HALF + 0.2);
      const y = swagY(clamp(x, -HALF, HALF));
      const q = Math.pow(rnd(), 0.6) * 0.2, a = R(0, TAU);
      const c = scl(lerp3([0.025, 0.1, 0.05], [0.07, 0.22, 0.1], q / 0.2), 0.7 + 0.6 * rnd());
      L.put([x, y + Math.sin(a) * q, Math.cos(a) * q], rnd() < 0.04 ? [0.7, 0.05, 0.06] : c, 1.4 + ((x + HALF) / (2 * HALF)) * 0.8);
    }
    // bulbs along the swags, every ~0.32, switching on left to right
    for (let x = -HALF + 0.16; x < HALF; x += 0.32) {
      const c = BULBS[Math.floor(rnd() * BULBS.length)];
      const s = rnd();
      for (let k = 0; k < D(6); k++) L.put([x + R(-0.03, 0.03), swagY(x) - 0.12 + R(-0.04, 0.02), 0.2], c, 2.5 + ((x + HALF) / (2 * HALF)) * 0.9, ANIM.light, s);
    }
    // a red bow at every hook, with two tails
    for (const hx of hooks) {
      for (const side of [-1, 1]) {
        for (let i = 0; i < D(160); i++) {
          const a = R(0, TAU), q = Math.sqrt(rnd());
          L.put([hx + side * (0.15 + 0.13 * Math.cos(a) * q), -0.05 + 0.1 * Math.sin(a) * q, 0.25], scl([0.62, 0.04, 0.07], 0.55 + 0.45 * q), 2.2);
        }
        for (let i = 0; i < D(70); i++) {
          const u = rnd();
          L.put([hx + side * (0.04 + 0.1 * u), -0.1 - 0.4 * u, 0.25], scl([0.55, 0.04, 0.06], 0.7), 2.3);
        }
      }
    }
    // an ornament hanging from the low point of each swag on a thin gold thread
    for (let i = 0; i < SWAGS; i++) {
      if (i === Math.floor(SWAGS / 2)) continue; // the middle one would hang into her name
      const x = (hooks[i] + hooks[i + 1]) / 2;
      const len = 0.35 + 0.2 * (i % 2);
      for (let k = 0; k < D(26); k++) L.put([x, -SAGS[i] - (k / 26) * len, 0.05], [0.45, 0.34, 0.14], 2.4);
      ball(L, [x, -SAGS[i] - len - 0.14, 0.05], 0.14, [[0.85, 0.58, 0.16], [0.62, 0.04, 0.07], [0.72, 0.74, 0.8]][i % 3], 2.5);
    }
    return L.done({ width: 2 * HALF, height: SAG + 0.8 });
  })();

  // =============================================================================== table, rug, floor
  // Anchor: the bouquet's own origin (the table top is at y = -2.15, where the bouquet stands).
  const tableLayer = (() => {
    const L = makeLayer();
    // narrower than the bouquet: on a phone the tree and the fireplace stand on either side of it
    const TOP = -2.15, RX = 1.95, RZ = 1.1, FLOOR = -4.2;
    // the table top: warm wood with a grain, lit by the tea lights; a bright front edge
    for (let i = 0; i < D(4200); i++) {
      const a = R(0, TAU), q = Math.sqrt(rnd());
      const x = Math.cos(a) * q * RX, z = Math.sin(a) * q * RZ + 0.1;
      const grain = 0.8 + 0.2 * Math.sin(x * 9 + Math.sin(z * 3) * 2);
      const lit = 0.5 + 0.6 * Math.exp(-(((Math.abs(x) - 1.3) / 0.55) ** 2) - ((z - 0.6) / 0.5) ** 2);
      L.put([x, TOP, z], scl([0.24, 0.12, 0.05], 0.35 * grain * lit), 0.5 + q * 0.4);
    }
    for (let i = 0; i < D(1500); i++) {
      const a = R(0.05, Math.PI - 0.05);
      L.put([Math.cos(a) * RX, TOP - R(0, 0.14), Math.sin(a) * RZ + 0.1], scl([0.36, 0.19, 0.08], 0.55 + 0.3 * Math.sin(a)), 0.6);
    }
    // the pedestal down to the floor
    for (let i = 0; i < D(700); i++) {
      const y = R(FLOOR, TOP - 0.14), a = R(-0.2, Math.PI + 0.2);
      const r = 0.22 + 0.3 * Math.pow(clamp((FLOOR + 0.5 - y) / 0.5, 0, 1), 2);
      L.put([Math.cos(a) * r, y, Math.sin(a) * r], scl([0.2, 0.1, 0.045], 0.3 + 0.3 * Math.max(0, Math.cos(a - 1.3))), 0.45);
    }
    // two tea lights, a string of fairy lights round the bouquet's foot, two baubles lying there
    for (const x of [-1.4, 1.4]) {
      for (let i = 0; i < D(60); i++) {
        const a = R(0, TAU);
        L.put([x + Math.cos(a) * 0.11, TOP + R(0, 0.07), 0.6 + Math.sin(a) * 0.11], scl([0.8, 0.78, 0.75], 0.5), 1.0);
      }
      flame(L, [x, TOP + 0.08, 0.6], 0.13, D(32), 3.0);
    }
    for (let i = 0; i < D(40); i++) {
      const a = (i / 40) * TAU;
      const r = 1.0 + 0.15 * Math.sin(a * 3);
      const p = [Math.cos(a) * r * 0.95, TOP + 0.03, Math.sin(a) * r * 0.55 + 0.12];
      for (let k = 0; k < D(2); k++) L.put(add3(p, [R(-0.02, 0.02), 0, R(-0.02, 0.02)]), [2.2, 1.45, 0.62], 3.2 + i * 0.014, ANIM.light, rnd());
    }
    ball(L, [-0.85, TOP + 0.12, 0.75], 0.12, [0.85, 0.58, 0.16], 1.6);
    ball(L, [0.95, TOP + 0.1, 0.8], 0.1, [0.62, 0.04, 0.07], 1.6);
    // (no floorboards, no rug: as glyphs a floor is a field of noise under everything — the
    // room stands on black, held by the table, the presents and the hearth)
    return L.done({ floor: FLOOR, top: TOP });
  })();

  return { window: windowLayer, tree: treeLayer, hearth: hearthLayer, garland: garlandLayer, table: tableLayer, built: ROOM_BUILT };
}
`,le=`// letter.js — the envelope under the bouquet, and the poem inside it (Maxi's own manner:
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
`,ue=`// app.js — LILY.exe · the code bouquet (?art). A gift for Sila, Christmas 2026.
//
// A Christmas room at night writes itself first (christmasRoom.js: the window with the moon and a
// snowy town, the tree, the fireplace, a garland, the table), then a bouquet of her favourite
// flowers — long, exotic, fluffy lilies — grows on the table point by point, every point a
// glowing character (2D glyphs with a little 3D: the bouquet sways and turns under a finger).
// "FÜR SILA" writes itself in light, the code that draws it all runs underneath, and an envelope
// waits with a poem.
//
// Pipeline, per frame: the bouquet's silhouette -> a small mask (the room goes dark behind it);
// then room + bouquet as points -> a tiny target, one cell per glyph -> bloom/dots.js draws every
// cell as a glyph. Nothing here needs a texture or a model file.

import { WebGLRenderer, WebGLRenderTarget, Scene, PerspectiveCamera, Points, BufferGeometry, BufferAttribute, ShaderMaterial, Group, Vector2, Vector4, Vector3, LinearFilter, SRGBColorSpace } from 'three';
import { createDots } from '../bloom/dots.js';
import { createCodePanel } from '../bloom/codepanel.js';
import { buildBouquet } from './lilyCloud.js';
import { buildRoom } from './christmasRoom.js';
import { createLetter } from './letter.js';
import cloudSrc from './lilyCloud.js?raw';
import roomSrc from './christmasRoom.js?raw';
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
uniform float uTapB;  // when a finger touched the bouquet (its clock)
uniform vec3 uTapAt;  // … and where (its own space)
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
  // (kept under white: overexposed, every tepal turns the same white glyph and the pink is gone)
  float lit = 0.3 + 0.62 * lam + 0.2 * rim;
  // depth: what stands in front glows, what stands behind sinks back — the lilies in front come
  // apart from those behind them (as glyphs, a white mass would otherwise read as one)
  float rel = -mv.z - uDist;
  lit *= mix(1.08, 0.42, smoothstep(-1.6, 1.6, rel));
  // every point arrives with a spark, then settles
  float spark = 1.0 + 2.2 * exp(-age * 5.0);
  float tw = glint > 0.5 ? 0.85 + 0.7 * pow(0.5 + 0.5 * sin(uTime * 2.6 + t0 * 37.0), 8.0) : 1.0;
  vC = pcol * lit * spark * tw;
  // a touch: a ring of warm light runs out from the finger through the flowers
  float sb = uTime - uTapB;
  if (sb > 0.0 && sb < 3.5) {
    float ring = exp(-pow((distance(position, uTapAt) - sb * 2.4) / 0.32, 2.0)) * (1.0 - sb / 3.5);
    vC = vC * (1.0 + 1.2 * ring) + vec3(0.42, 0.3, 0.1) * ring;
  }
  gl_PointSize = uPx;
}\`;
const POINT_FRAG = /* glsl */ \`
varying vec3 vC;
void main() { gl_FragColor = vec4(vC, 1.0); }\`;

// flat shapes in one colour, every point that has already appeared: the bouquet's silhouette (white,
// into a target at half the glyph grid — the room reads it to step back exactly behind the
// flowers), and on a tap each layer in a colour of its own (what is under the finger)
const MASK_VERT = /* glsl */ \`
attribute float t0;
uniform float uTime;
uniform float uSize;
void main() {
  if (uTime < t0) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize;
}\`;
const MASK_FRAG = /* glsl */ \`
uniform vec3 uCol;
void main() { gl_FragColor = vec4(uCol, 1.0); }\`;

// the Christmas room (christmasRoom.js): every point plays its ANIM kind — lights twinkle, flames
// rise, smoke drifts, the town's windows come and go, snow falls outside, stars twinkle
const ROOM_VERT = /* glsl */ \`
attribute vec3 pcol;
attribute float t0;
attribute float anim;
attribute float seed;
attribute float amp;
uniform float uTime;
uniform float uPx;
uniform float uMotion; // 0 with reduced motion: everything stands still, the lights just glow
uniform float uDist;   // the camera's distance to the bouquet
uniform sampler2D uMask; // the bouquet's silhouette on screen (MASK_VERT)
uniform vec2 uMaskTx;  // one texel of it
uniform vec4 uHaloB;   // on screen (NDC): centre xy, radii zw — her name
// a finger on this layer (app.js, TAP): what it does here — 1 a wave of gold runs up the tree to
// the star, 2 a shooting star, a gust of snow and the whole town lit, 3 the fire flares up,
// 4 the wave runs along from the finger, 5 both (the table: its tea lights and the wave)
uniform float uFx;
uniform float uTap;    // when it was touched (the room's clock)
uniform float uTapX;   // … and where along the layer (its own x)
uniform float uFlare;  // 1 at the touch, easing back to 0 (app.js)
uniform float uDrift;  // how much further the snow has fallen in gusts (app.js)
varying vec3 vC;
void main() {
  float age = uTime - t0;
  if (age < 0.0) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vC = vec3(0.0); return; }
  vec3 p = position;
  vec3 c = pcol;
  float tm = uTime * uMotion;
  float flare = (uFx > 1.5 && uFx < 3.5) || uFx > 4.5 ? uFlare : 0.0;
  if (anim < 0.5) {
    c *= 1.0 + 1.6 * exp(-age * 5.0); // every point arrives with a spark
  } else if (anim < 1.5) {
    // a light: switches on at t0 with a flash, then twinkles; a slow wave runs through them all
    float tw = 0.74 + 0.26 * sin(tm * (1.3 + seed * 2.1) + seed * 40.0);
    float wave = 0.85 + 0.35 * pow(0.5 + 0.5 * sin(tm * 1.4 - seed * 9.0), 6.0);
    c *= tw * wave * (1.0 + 2.0 * exp(-age * 4.0));
  } else if (anim < 2.5) {
    // a flame particle: rises from its seat, draws in, turns from white-yellow to red and fades
    float f = fract(tm * (0.9 + 0.8 * fract(seed * 7.31)) + seed * 3.7);
    float side = (fract(seed * 13.7) - 0.5) * amp * 0.55 * (1.0 + 0.4 * flare);
    p.x += side * pow(1.0 - f, 1.4) + 0.07 * amp * f * sin(tm * 6.0 + seed * 30.0);
    p.y += f * amp * (0.75 + 0.5 * fract(seed * 5.3)) * (1.0 + 0.9 * flare); // a touch: it flares up
    p.z += (fract(seed * 2.9) - 0.5) * 0.1 * amp;
    vec3 hot = vec3(2.6, 2.1, 1.0), mid = vec3(2.2, 0.85, 0.16), cool = vec3(0.9, 0.16, 0.03);
    c = f < 0.35 ? mix(hot, mid, f / 0.35) : mix(mid, cool, (f - 0.35) / 0.65);
    c *= (1.0 - smoothstep(0.7, 1.0, f)) * min(1.0, age * 2.0) * (1.0 + 0.5 * flare);
  } else if (anim < 3.5) {
    // chimney smoke: drifts up and away, thinning out
    float f = fract(tm * 0.06 * (0.7 + 0.6 * fract(seed * 5.1)) + seed);
    p.y += f * amp;
    p.x += (0.35 * f + 0.08 * sin(tm * 0.5 + seed * 20.0)) * amp;
    c *= (1.0 - f) * smoothstep(0.0, 0.12, f) * 0.9;
  } else if (anim < 4.5) {
    // a lit window in the town: now and then one goes dark, another comes on
    float k = floor(uTime * 0.08 + seed * 17.0);
    float on = max(step(0.16, fract(sin(k * 91.7 + seed * 311.0) * 43758.5)), step(0.08, flare)); // a touch: all lit
    c *= mix(1.0, on, uMotion) * (0.92 + 0.08 * uMotion * sin(uTime * 3.0 + seed * 50.0)) * (1.0 + 0.4 * flare);
  } else if (anim < 5.5) {
    // snow outside: from the top of the glass down to the sill, again and again — a touch: a gust
    // (it falls further, uDrift, and swirls; only the swirl's size changes, never its speed, so
    // nothing jumps)
    p.y = mod(p.y - tm * (0.22 + 0.3 * fract(seed * 3.7)) - uDrift * (0.6 + 0.8 * fract(seed * 5.7)), amp);
    p.x += uMotion * ((0.07 + 0.16 * flare) * sin(tm * 0.8 + seed * 6.28) + 0.1 * flare * sin(tm * 2.3 + seed * 17.0));
    c *= 1.0 + 0.7 * flare;
  } else if (anim < 6.5) {
    // a star
    c *= (0.4 + 0.6 * pow(0.5 + 0.5 * sin(tm * (0.6 + seed) + seed * 40.0), 3.0)) * (1.0 + 0.8 * flare);
  } else {
    // a shooting star, only when the window is touched: its head runs down across the sky, the
    // points behind it (seed: 0 head … 1 end of the tail) follow later and fainter
    float u = (uTime - uTap) / 1.2 - seed * 0.4;
    p.xy += vec2(1.5, -2.1) * u;
    c *= uMotion * step(0.0, u) * step(u, 1.0) * (1.0 - seed) * (1.0 - smoothstep(0.75, 1.0, u));
  }
  // a touch on the tree: a wave of gold runs up from its foot to the star; on the garland and the
  // table it runs out from the finger both ways. (Brighter alone would change nothing: the lights
  // are already the brightest glyph — so where it passes, they turn gold-white and the dark
  // needles and the wood light up gold: a band of light you can see moving.)
  if (uFx < 1.5 || uFx > 3.5) {
    float since = uTime - uTap;
    if (since > 0.0 && since < 4.0) {
      float d = uFx < 1.5 ? p.y : abs(p.x - uTapX);
      float speed = uFx > 4.5 ? 2.0 : 4.5; // (the table is small: slower, or it is over at once)
      float run = exp(-pow((d - since * speed) / 0.7, 2.0)) * (1.0 - since / 4.0);
      if (anim > 0.5 && anim < 1.5) c = mix(c, vec3(2.5, 2.1, 1.3), run) * (1.0 + run);
      else if (anim < 0.5) c = mix(c, vec3(1.5, 1.1, 0.42), 0.85 * run);
    }
  }
  if (uFx > 2.5 && uFx < 3.5 && anim < 0.5) c *= 1.0 + 0.3 * flare; // the fire lights its stones
  // the further back, the dimmer (lights and flames less so): the bouquet stays in front of it all
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float far = smoothstep(-1.0, 9.0, -mv.z - uDist);
  bool glow = (anim > 0.5 && anim < 2.5) || anim > 6.5;
  c *= mix(1.0, glow ? 0.7 : 0.55, far);
  gl_Position = projectionMatrix * mv;
  // the room steps back behind the bouquet and behind her name: as glyphs, whatever stands right
  // behind a bloom melts into it (even dimmed, it shows through every gap as a field of dots).
  // Behind the flowers it goes dark exactly along their silhouette (grown a cell or two); the
  // table and what stands in front stay. Her name gets a soft dark oval.
  vec2 ndc = gl_Position.xy / gl_Position.w;
  vec2 uv = ndc * 0.5 + 0.5;
  float m = texture2D(uMask, uv).r;
  m = max(m, max(texture2D(uMask, uv + vec2(uMaskTx.x, 0.0)).r, texture2D(uMask, uv - vec2(uMaskTx.x, 0.0)).r));
  m = max(m, max(texture2D(uMask, uv + vec2(0.0, uMaskTx.y)).r, texture2D(uMask, uv - vec2(0.0, uMaskTx.y)).r));
  float kA = 1.0 - m * smoothstep(0.5, 2.0, -mv.z - uDist) * (glow ? 0.88 : 1.0);
  float kB = mix(glow ? 0.25 : 0.12, 1.0, smoothstep(0.75, 1.25, length((ndc - uHaloB.xy) / uHaloB.zw)));
  c *= min(kA, kB);
  vC = c;
  gl_PointSize = uPx;
}\`;

// the room writes itself first; then the bouquet grows on the table (seconds after the start)
const BOUQUET_DELAY = 2.4;
// how far the picture is lifted to make room for the code under it (share of the height)
const LIFT = { panel: 0.08, compact: 0 };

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
  const U = { uTime: { value: 0 }, uPx: { value: 2 }, uLight: { value: new Vector3(-0.45, 0.6, 0.66).normalize() }, uDist: { value: 10 }, uTapB: { value: -1e3 }, uTapAt: { value: new Vector3() } };
  const bouquet = new Points(geo, new ShaderMaterial({ vertexShader: POINT_VERT, fragmentShader: POINT_FRAG, uniforms: U }));
  bouquet.frustumCulled = false;
  const turn = new Group();
  turn.add(bouquet);
  scene.add(turn);
  // its silhouette (see MASK_VERT): the same points in a scene of their own, turned with it
  const mask = new WebGLRenderTarget(2, 2, { minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, generateMipmaps: false });
  const maskTurn = new Group();
  const flat = (time, size, col) => new ShaderMaterial({ vertexShader: MASK_VERT, fragmentShader: MASK_FRAG, uniforms: { uTime: time, uSize: { value: size }, uCol: { value: col } } });
  const maskPts = new Points(geo, flat(U.uTime, 1, new Vector3(1, 1, 1)));
  maskPts.frustumCulled = false;
  maskTurn.add(maskPts);
  const maskScene = new Scene();
  maskScene.add(maskTurn);

  // ---------------------------------------------------------------- the Christmas room round it
  // window, tree, fireplace, garland, table: each its own layer, placed by the screen's edges
  const room = buildRoom({ density: num('rdensity', 1) });
  const RU = { uTime: { value: 0 }, uPx: U.uPx, uMotion: { value: reduced ? 0 : 1 }, uDist: U.uDist, uMask: { value: mask.texture }, uMaskTx: { value: new Vector2(0.5, 0.5) }, uHaloB: { value: new Vector4(0, 0, 1e-3, 1e-3) } };
  // one material per layer: the shared uniforms (the same objects) and what a touch does there
  const TAP = { window: 2, tree: 1, hearth: 3, garland: 4, table: 5 };
  const mats = {};
  const layer = (k) => {
    const L = room[k];
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(L.position, 3));
    g.setAttribute('pcol', new BufferAttribute(L.color, 3));
    for (const a of ['t0', 'anim', 'seed', 'amp']) g.setAttribute(a, new BufferAttribute(L[a], 1));
    const uniforms = { ...RU, uFx: { value: TAP[k] }, uTap: { value: -1e3 }, uTapX: { value: 0 }, uFlare: { value: 0 }, uDrift: { value: 0 } };
    mats[k] = new ShaderMaterial({ vertexShader: ROOM_VERT, fragmentShader: POINT_FRAG, uniforms });
    const pts = new Points(g, mats[k]);
    pts.frustumCulled = false;
    const holder = new Group();
    holder.add(pts);
    scene.add(holder);
    return holder;
  };
  const set = { window: layer('window'), tree: layer('tree'), hearth: layer('hearth'), garland: layer('garland'), table: layer('table') };
  const roomPoints = Object.keys(set).reduce((n, k) => n + room[k].count, 0);
  // ?only=window,tree (for looking at single layers while tuning; 'bouquet' is a layer too)
  if (q.has('only')) {
    const only = q.get('only').split(',');
    for (const k in set) set[k].visible = only.includes(k);
    turn.visible = only.includes('bouquet');
  }

  // ---------------------------------------------------------------- page furniture
  const app = document.getElementById('app');
  const logo = document.createElement('div');
  logo.className = 'ax-logo';
  logo.innerHTML = 'LILY<span>.exe</span>';
  app.appendChild(logo);
  const code = createCodePanel(app, [
    { name: 'lilyCloud.js', text: cloudSrc },
    { name: 'christmasRoom.js', text: roomSrc },
    { name: 'app.js', text: appSrc },
    { name: 'letter.js', text: letterSrc },
  ], { rows: 5 }); // a slim strip of code: the picture keeps the room
  const letter = createLetter(app, { name, onOpen: () => code.show(false), onClose: () => code.show(true) });

  // ---------------------------------------------------------------- size, turn by finger
  let W = 1, H = 1, compact = false;
  // the part of the plane z = const the camera sees (with the picture lifted as it will be)
  const ray = new Vector3();
  /** where the screen point (x, y in -1..1) lies on the plane z = const */
  const onPlane = (z, x, y) => {
    ray.set(x, y, 0.5).unproject(camera).sub(camera.position).normalize();
    const t = (z - camera.position.z) / ray.z;
    return [camera.position.x + ray.x * t, camera.position.y + ray.y * t];
  };
  const viewRect = (z, lift) => {
    camera.setViewOffset(W, H, 0, lift * H, W, H);
    camera.updateMatrixWorld();
    return { l: onPlane(z, -1, 0)[0], r: onPlane(z, 1, 0)[0], b: onPlane(z, 0, -1)[1], t: onPlane(z, 0, 1)[1] };
  };
  const resize = () => {
    const wrap = document.getElementById('stage-wrap') || canvas.parentElement;
    W = Math.max(1, wrap.clientWidth || innerWidth);
    H = Math.max(1, wrap.clientHeight || innerHeight);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    // a low screen (a phone held sideways): no room for the code — the picture takes it all
    compact = H < 560;
    // the whole bouquet (~5.7 wide, ~5.4 tall) in the free upper part, with the room round it:
    // most of a phone's width, half the height of a wide screen
    const th = Math.tan((camera.fov * Math.PI) / 360);
    // (sideways: 0.68 of the height, so her name keeps the strip above the lilies)
    const dist = Math.max(5.4 / (2 * th * (compact ? 0.68 : 0.5)), 5.7 / (2 * th * camera.aspect * (W > H ? 0.5 : 0.9)));
    camera.position.set(0, 0.35 + dist * 0.14, dist);
    camera.lookAt(0, 0.35, 0);
    U.uDist.value = camera.position.length();
    camera.updateProjectionMatrix();
    // the room's layers, by the edges of what the camera sees at their depth
    const lift = compact ? LIFT.compact : LIFT.panel;
    const floor = room.table.floor;
    // On a phone the bouquet takes the width, so the room is stacked round it: the window behind
    // the blooms (her name in its night sky, the moon, the snowy town along its sill), the tree
    // and the fireplace low on either side of the narrow paper, the table under it all.
    {
      // the window: its sill at about the middle of the screen, its arch up under the garland;
      // on a wide screen it is wider (an arch of a broader room)
      const z = -9.3, r = viewRect(z, lift), L = room.window;
      const sill = onPlane(z, 0, 1 - 2 * 0.52)[1];
      const top = onPlane(z, 0, 1 - 2 * 0.075)[1];
      const s = (top - sill) / L.height;
      const sx = Math.max(s, Math.min(s * 1.6, ((r.r - r.l) * 0.5) / L.width));
      set.window.position.set(0, sill, z);
      set.window.scale.set(sx, s, s);
    }
    // the tree on the left, the fireplace on the right. Wide screen: they stand on the floor
    // beside the bouquet, the star a third down. Phone: the outer lilies fill the sides, so both
    // stand lower, under the blooms (star and wreath free), their feet just above the code.
    const tall = H > W;
    const ground = (z) => (tall ? onPlane(z, 0, 1 - 2 * 0.735)[1] : floor);
    {
      const z = -3.4, r = viewRect(z, lift), L = room.tree, y0 = ground(z);
      const s = Math.min(1.35, Math.max(0.4, (onPlane(z, 0, 1 - 2 * (tall ? 0.45 : 0.33))[1] - y0) / L.height));
      set.tree.position.set(Math.max(r.l + L.width * s * 0.52, -7.2), y0, z);
      set.tree.scale.setScalar(s);
    }
    {
      const z = -3.8, r = viewRect(z, lift), L = room.hearth, y0 = ground(z);
      const s = Math.min(1.3, Math.max(0.4, (onPlane(z, 0, 1 - 2 * (tall ? 0.5 : 0.42))[1] - y0) / L.height));
      set.hearth.position.set(Math.min(r.r - L.width * s * 0.5, 7.4), y0, z);
      set.hearth.scale.setScalar(s);
    }
    {
      const z = -1.6, r = viewRect(z, lift), L = room.garland;
      const sy = Math.min(1.2, Math.max(0.65, (r.t - r.b) / 13));
      set.garland.position.set((r.l + r.r) / 2, r.t - (r.t - r.b) * 0.035, z);
      set.garland.scale.set(((r.r - r.l) * 1.04) / L.width, sy, sy);
    }
    camera.setViewOffset(W, H, 0, lift * H, W, H);
    dots.resize();
    mask.setSize(Math.ceil(dots.cols / 2), Math.ceil(dots.rows / 2));
    RU.uMaskTx.value.set(1 / mask.width, 1 / mask.height);
  };
  resize();
  addEventListener('resize', resize);
  // ---------------------------------------------------------------- a finger
  // A drag turns the bouquet. A tap touches what is under it (TAP in the room's layers; the
  // bouquet: a ring of warm light runs out from the finger).
  // What is under it: on a tap, every layer is drawn flat in a colour of its own (its number) into
  // a small target, and the pixels round the finger are read back — the nearest one wins.
  const pickRT = new WebGLRenderTarget(2, 2, { generateMipmaps: false });
  const pickBuf = new Uint8Array(5 * 5 * 4);
  const pickable = [['bouquet', bouquet, U.uTime], ...Object.keys(set).map((k) => [k, set[k].children[0], RU.uTime])].map(([k, obj, time], i) => ({ k, obj, mat: flat(time, 2, new Vector3((i + 1) / 255, 0, 0)) }));
  const pick = (u, v) => {
    if (pickRT.width !== mask.width || pickRT.height !== mask.height) pickRT.setSize(mask.width, mask.height);
    const keep = pickable.map((p) => p.obj.material);
    pickable.forEach((p) => (p.obj.material = p.mat));
    renderer.setRenderTarget(pickRT);
    renderer.render(scene, camera);
    const w = pickRT.width, h = pickRT.height;
    const x0 = Math.min(Math.max(0, Math.round(u * w) - 2), w - 5);
    const y0 = Math.min(Math.max(0, Math.round(v * h) - 2), h - 5);
    renderer.readRenderTargetPixels(pickRT, x0, y0, 5, 5, pickBuf);
    renderer.setRenderTarget(null);
    pickable.forEach((p, i) => (p.obj.material = keep[i]));
    let best = null, bd = Infinity;
    for (let j = 0; j < 25; j++) {
      const id = pickBuf[j * 4], d = ((j % 5) - 2) ** 2 + (Math.floor(j / 5) - 2) ** 2;
      if (id && d < bd) {
        bd = d;
        best = pickable[id - 1]?.k ?? null;
      }
    }
    return best;
  };
  const at = new Vector3();
  /** a tap at the client point (cx, cy): what was touched answers; returns its name (or null) */
  const touch = (cx, cy) => {
    const r = canvas.getBoundingClientRect();
    const u = (cx - r.left) / r.width, v = 1 - (cy - r.top) / r.height;
    const k = pick(u, v);
    if (!k) return null;
    if (k === 'bouquet') {
      const [x, y] = onPlane(0.3, u * 2 - 1, v * 2 - 1);
      U.uTapAt.value.copy(turn.worldToLocal(at.set(x, y, 0.3)));
      U.uTapB.value = U.uTime.value;
    } else {
      const m = mats[k].uniforms, z = set[k].position.z;
      const [x, y] = onPlane(z, u * 2 - 1, v * 2 - 1);
      m.uTapX.value = set[k].worldToLocal(at.set(x, y, z)).x;
      m.uTap.value = RU.uTime.value;
      m.uFlare.value = 1;
    }
    return k;
  };
  const spin = { yaw: 0, vel: 0, drag: null };
  canvas.addEventListener('pointerdown', (e) => {
    if (e.isPrimary) spin.drag = { x: e.clientX, x0: e.clientX, y0: e.clientY, t0: e.timeStamp };
  });
  addEventListener('pointermove', (e) => {
    if (!spin.drag || !e.isPrimary) return;
    const dx = e.clientX - spin.drag.x;
    spin.drag.x = e.clientX;
    spin.yaw += dx * 0.008;
    spin.vel = dx * 0.008;
  });
  addEventListener('pointerup', (e) => {
    const d = spin.drag;
    spin.drag = null;
    if (d && e.isPrimary && e.timeStamp - d.t0 < 400 && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 12) touch(e.clientX, e.clientY);
  });
  addEventListener('pointercancel', () => (spin.drag = null));

  // ---------------------------------------------------------------- the clock
  let clock = 0, lift = 0, wordsAmt = 0, shownLetter = false, shownName = false;
  const stats = () => ({ html: \`lilies <b>\${B.lilies}</b>&nbsp;&nbsp; points <b>\${(B.count + roomPoints).toLocaleString('en')}</b>&nbsp;&nbsp; glyphs <b>\${(dots.cols * dots.rows).toLocaleString('en')}</b>\` });
  const step = (dt) => {
    clock += dt;
    // the room first, then the bouquet; with reduced motion both stand there at once
    RU.uTime.value = reduced ? Math.max(clock, room.built + 1) : clock;
    U.uTime.value = reduced ? Math.max(clock - BOUQUET_DELAY, B.built) : clock - BOUQUET_DELAY;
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
    lift += ((panel ? LIFT.panel : LIFT.compact) - lift) * Math.min(1, dt * 2);
    camera.setViewOffset(W, H, 0, lift * H, W, H);
    code.show(panel);
    code.update(dt, stats());
    // her name, written in light once the bouquet stands — never wider than a phone's column
    const done = U.uTime.value > B.built - 0.3;
    wordsAmt += ((done ? 1 : 0) - wordsAmt) * Math.min(1, dt * 0.9);
    // (a phone held sideways: larger, or the few rows over the garland can't carry the letters)
    const wy = compact ? 0.9 : W > H ? 0.925 : 0.86;
    const ww = compact ? 0.24 : Math.min(0.66, (Math.min(H, 900) * 0.3) / W);
    dots.words(\`Für \${name}\`, 0.5, wy, ww, wordsAmt);
    // the room steps back behind her name as it is written (behind the bouquet: the mask, below)
    RU.uHaloB.value.set(0, 2 * wy - 1, ww * 1.08 * Math.max(wordsAmt, 1e-3), ((ww / 5) * (W / H)) * 1.7 * Math.max(wordsAmt, 1e-3));
    if (!shownLetter && U.uTime.value > B.built + 1.6) {
      shownLetter = true;
      letter.show(true);
    }
    // as her name is written, the tree's lights run up to the star once and then along the
    // garland — by itself, a hint that the room answers a touch (not with reduced motion)
    if (!shownName && wordsAmt > 0.6) {
      shownName = true;
      if (!reduced) {
        mats.tree.uniforms.uTap.value = RU.uTime.value;
        mats.garland.uniforms.uTap.value = RU.uTime.value + 1.4;
        mats.garland.uniforms.uTapX.value = 0;
      }
    }
    // a touch flares and eases back; a gust lets the snow fall further while it lasts
    for (const k in mats) {
      const m = mats[k].uniforms;
      if (m.uFlare.value <= 0) continue;
      if (!reduced) m.uDrift.value += dt * 2.4 * m.uFlare.value;
      m.uFlare.value = Math.max(0, m.uFlare.value * Math.exp(-dt * 0.55) - dt * 0.01);
    }
    // the bouquet's silhouette first (as it stands this frame), then the picture
    maskTurn.quaternion.copy(turn.quaternion);
    maskTurn.visible = turn.visible;
    renderer.setRenderTarget(mask);
    renderer.render(maskScene, camera);
    renderer.setRenderTarget(null);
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
      renderer, scene, camera, dots, letter, B, room, set, bouquetDelay: BOUQUET_DELAY, turn, touch, pick,
      get clock() { return clock; },
      advance(n = 1, dt = 1 / 30) {
        for (let i = 0; i < n; i++) step(dt);
      },
    };
}
`,de=`
attribute vec3 pcol;
attribute float t0;
attribute float glint;
uniform float uTime;
uniform float uPx;
uniform vec3 uLight;
uniform float uDist;
uniform float uTapB;  // when a finger touched the bouquet (its clock)
uniform vec3 uTapAt;  // … and where (its own space)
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
  // (kept under white: overexposed, every tepal turns the same white glyph and the pink is gone)
  float lit = 0.3 + 0.62 * lam + 0.2 * rim;
  // depth: what stands in front glows, what stands behind sinks back — the lilies in front come
  // apart from those behind them (as glyphs, a white mass would otherwise read as one)
  float rel = -mv.z - uDist;
  lit *= mix(1.08, 0.42, smoothstep(-1.6, 1.6, rel));
  // every point arrives with a spark, then settles
  float spark = 1.0 + 2.2 * exp(-age * 5.0);
  float tw = glint > 0.5 ? 0.85 + 0.7 * pow(0.5 + 0.5 * sin(uTime * 2.6 + t0 * 37.0), 8.0) : 1.0;
  vC = pcol * lit * spark * tw;
  // a touch: a ring of warm light runs out from the finger through the flowers
  float sb = uTime - uTapB;
  if (sb > 0.0 && sb < 3.5) {
    float ring = exp(-pow((distance(position, uTapAt) - sb * 2.4) / 0.32, 2.0)) * (1.0 - sb / 3.5);
    vC = vC * (1.0 + 1.2 * ring) + vec3(0.42, 0.3, 0.1) * ring;
  }
  gl_PointSize = uPx;
}`,fe=`
varying vec3 vC;
void main() { gl_FragColor = vec4(vC, 1.0); }`,pe=`
attribute float t0;
uniform float uTime;
uniform float uSize;
void main() {
  if (uTime < t0) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize;
}`,me=`
uniform vec3 uCol;
void main() { gl_FragColor = vec4(uCol, 1.0); }`,he=`
attribute vec3 pcol;
attribute float t0;
attribute float anim;
attribute float seed;
attribute float amp;
uniform float uTime;
uniform float uPx;
uniform float uMotion; // 0 with reduced motion: everything stands still, the lights just glow
uniform float uDist;   // the camera's distance to the bouquet
uniform sampler2D uMask; // the bouquet's silhouette on screen (MASK_VERT)
uniform vec2 uMaskTx;  // one texel of it
uniform vec4 uHaloB;   // on screen (NDC): centre xy, radii zw — her name
// a finger on this layer (app.js, TAP): what it does here — 1 a wave of gold runs up the tree to
// the star, 2 a shooting star, a gust of snow and the whole town lit, 3 the fire flares up,
// 4 the wave runs along from the finger, 5 both (the table: its tea lights and the wave)
uniform float uFx;
uniform float uTap;    // when it was touched (the room's clock)
uniform float uTapX;   // … and where along the layer (its own x)
uniform float uFlare;  // 1 at the touch, easing back to 0 (app.js)
uniform float uDrift;  // how much further the snow has fallen in gusts (app.js)
varying vec3 vC;
void main() {
  float age = uTime - t0;
  if (age < 0.0) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vC = vec3(0.0); return; }
  vec3 p = position;
  vec3 c = pcol;
  float tm = uTime * uMotion;
  float flare = (uFx > 1.5 && uFx < 3.5) || uFx > 4.5 ? uFlare : 0.0;
  if (anim < 0.5) {
    c *= 1.0 + 1.6 * exp(-age * 5.0); // every point arrives with a spark
  } else if (anim < 1.5) {
    // a light: switches on at t0 with a flash, then twinkles; a slow wave runs through them all
    float tw = 0.74 + 0.26 * sin(tm * (1.3 + seed * 2.1) + seed * 40.0);
    float wave = 0.85 + 0.35 * pow(0.5 + 0.5 * sin(tm * 1.4 - seed * 9.0), 6.0);
    c *= tw * wave * (1.0 + 2.0 * exp(-age * 4.0));
  } else if (anim < 2.5) {
    // a flame particle: rises from its seat, draws in, turns from white-yellow to red and fades
    float f = fract(tm * (0.9 + 0.8 * fract(seed * 7.31)) + seed * 3.7);
    float side = (fract(seed * 13.7) - 0.5) * amp * 0.55 * (1.0 + 0.4 * flare);
    p.x += side * pow(1.0 - f, 1.4) + 0.07 * amp * f * sin(tm * 6.0 + seed * 30.0);
    p.y += f * amp * (0.75 + 0.5 * fract(seed * 5.3)) * (1.0 + 0.9 * flare); // a touch: it flares up
    p.z += (fract(seed * 2.9) - 0.5) * 0.1 * amp;
    vec3 hot = vec3(2.6, 2.1, 1.0), mid = vec3(2.2, 0.85, 0.16), cool = vec3(0.9, 0.16, 0.03);
    c = f < 0.35 ? mix(hot, mid, f / 0.35) : mix(mid, cool, (f - 0.35) / 0.65);
    c *= (1.0 - smoothstep(0.7, 1.0, f)) * min(1.0, age * 2.0) * (1.0 + 0.5 * flare);
  } else if (anim < 3.5) {
    // chimney smoke: drifts up and away, thinning out
    float f = fract(tm * 0.06 * (0.7 + 0.6 * fract(seed * 5.1)) + seed);
    p.y += f * amp;
    p.x += (0.35 * f + 0.08 * sin(tm * 0.5 + seed * 20.0)) * amp;
    c *= (1.0 - f) * smoothstep(0.0, 0.12, f) * 0.9;
  } else if (anim < 4.5) {
    // a lit window in the town: now and then one goes dark, another comes on
    float k = floor(uTime * 0.08 + seed * 17.0);
    float on = max(step(0.16, fract(sin(k * 91.7 + seed * 311.0) * 43758.5)), step(0.08, flare)); // a touch: all lit
    c *= mix(1.0, on, uMotion) * (0.92 + 0.08 * uMotion * sin(uTime * 3.0 + seed * 50.0)) * (1.0 + 0.4 * flare);
  } else if (anim < 5.5) {
    // snow outside: from the top of the glass down to the sill, again and again — a touch: a gust
    // (it falls further, uDrift, and swirls; only the swirl's size changes, never its speed, so
    // nothing jumps)
    p.y = mod(p.y - tm * (0.22 + 0.3 * fract(seed * 3.7)) - uDrift * (0.6 + 0.8 * fract(seed * 5.7)), amp);
    p.x += uMotion * ((0.07 + 0.16 * flare) * sin(tm * 0.8 + seed * 6.28) + 0.1 * flare * sin(tm * 2.3 + seed * 17.0));
    c *= 1.0 + 0.7 * flare;
  } else if (anim < 6.5) {
    // a star
    c *= (0.4 + 0.6 * pow(0.5 + 0.5 * sin(tm * (0.6 + seed) + seed * 40.0), 3.0)) * (1.0 + 0.8 * flare);
  } else {
    // a shooting star, only when the window is touched: its head runs down across the sky, the
    // points behind it (seed: 0 head … 1 end of the tail) follow later and fainter
    float u = (uTime - uTap) / 1.2 - seed * 0.4;
    p.xy += vec2(1.5, -2.1) * u;
    c *= uMotion * step(0.0, u) * step(u, 1.0) * (1.0 - seed) * (1.0 - smoothstep(0.75, 1.0, u));
  }
  // a touch on the tree: a wave of gold runs up from its foot to the star; on the garland and the
  // table it runs out from the finger both ways. (Brighter alone would change nothing: the lights
  // are already the brightest glyph — so where it passes, they turn gold-white and the dark
  // needles and the wood light up gold: a band of light you can see moving.)
  if (uFx < 1.5 || uFx > 3.5) {
    float since = uTime - uTap;
    if (since > 0.0 && since < 4.0) {
      float d = uFx < 1.5 ? p.y : abs(p.x - uTapX);
      float speed = uFx > 4.5 ? 2.0 : 4.5; // (the table is small: slower, or it is over at once)
      float run = exp(-pow((d - since * speed) / 0.7, 2.0)) * (1.0 - since / 4.0);
      if (anim > 0.5 && anim < 1.5) c = mix(c, vec3(2.5, 2.1, 1.3), run) * (1.0 + run);
      else if (anim < 0.5) c = mix(c, vec3(1.5, 1.1, 0.42), 0.85 * run);
    }
  }
  if (uFx > 2.5 && uFx < 3.5 && anim < 0.5) c *= 1.0 + 0.3 * flare; // the fire lights its stones
  // the further back, the dimmer (lights and flames less so): the bouquet stays in front of it all
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float far = smoothstep(-1.0, 9.0, -mv.z - uDist);
  bool glow = (anim > 0.5 && anim < 2.5) || anim > 6.5;
  c *= mix(1.0, glow ? 0.7 : 0.55, far);
  gl_Position = projectionMatrix * mv;
  // the room steps back behind the bouquet and behind her name: as glyphs, whatever stands right
  // behind a bloom melts into it (even dimmed, it shows through every gap as a field of dots).
  // Behind the flowers it goes dark exactly along their silhouette (grown a cell or two); the
  // table and what stands in front stay. Her name gets a soft dark oval.
  vec2 ndc = gl_Position.xy / gl_Position.w;
  vec2 uv = ndc * 0.5 + 0.5;
  float m = texture2D(uMask, uv).r;
  m = max(m, max(texture2D(uMask, uv + vec2(uMaskTx.x, 0.0)).r, texture2D(uMask, uv - vec2(uMaskTx.x, 0.0)).r));
  m = max(m, max(texture2D(uMask, uv + vec2(0.0, uMaskTx.y)).r, texture2D(uMask, uv - vec2(0.0, uMaskTx.y)).r));
  float kA = 1.0 - m * smoothstep(0.5, 2.0, -mv.z - uDist) * (glow ? 0.88 : 1.0);
  float kB = mix(glow ? 0.25 : 0.12, 1.0, smoothstep(0.75, 1.25, length((ndc - uHaloB.xy) / uHaloB.zw)));
  c *= min(kA, kB);
  vC = c;
  gl_PointSize = uPx;
}`,ge=2.4,_e={panel:.08,compact:0};async function ve(r=new URLSearchParams(location.search)){document.documentElement.classList.add(`art`);let i=(r.get(`to`)||`Sila`).trim().slice(0,24)||`Sila`,a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,g=r.has(`capture`),_=document.getElementById(`stage`),y=new e({canvas:_,antialias:!1,alpha:!1,powerPreference:`high-performance`});y.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),y.outputColorSpace=u,y.setClearColor(0,1);let b=(e,t)=>r.has(e)?Number(r.get(e)):t,x=E(y,{cellCss:b(`cell`,4.6),lo:b(`dlo`,.05),hi:b(`dhi`,1.5),gain:b(`dgain`,2),sat:b(`dsat`,1.15),glow:b(`dglow`,.1)}),S=new v,C=new d(36,1,.1,120);C.position.set(0,.7,8.2),C.lookAt(0,.15,0);let w=te({seed:b(`seed`,11),density:b(`density`,1)}),T=new l;T.setAttribute(`position`,new m(w.position,3)),T.setAttribute(`normal`,new m(w.normal,3)),T.setAttribute(`pcol`,new m(w.color,3)),T.setAttribute(`t0`,new m(w.t0,1)),T.setAttribute(`glint`,new m(w.glint,1));let D={uTime:{value:0},uPx:{value:2},uLight:{value:new h(-.45,.6,.66).normalize()},uDist:{value:10},uTapB:{value:-1e3},uTapAt:{value:new h}},ee=new p(T,new f({vertexShader:de,fragmentShader:fe,uniforms:D}));ee.frustumCulled=!1;let O=new n;O.add(ee),S.add(O);let k=new o(2,2,{minFilter:c,magFilter:c,depthBuffer:!1,generateMipmaps:!1}),j=new n,M=(e,t,n)=>new f({vertexShader:pe,fragmentShader:me,uniforms:{uTime:e,uSize:{value:t},uCol:{value:n}}}),N=new p(T,M(D.uTime,1,new h(1,1,1)));N.frustumCulled=!1,j.add(N);let P=new v;P.add(j);let F=re({density:b(`rdensity`,1)}),I={uTime:{value:0},uPx:D.uPx,uMotion:{value:+!a},uDist:D.uDist,uMask:{value:k.texture},uMaskTx:{value:new s(.5,.5)},uHaloB:{value:new t(0,0,.001,.001)}},L={window:2,tree:1,hearth:3,garland:4,table:5},R={},z=e=>{let t=F[e],r=new l;r.setAttribute(`position`,new m(t.position,3)),r.setAttribute(`pcol`,new m(t.color,3));for(let e of[`t0`,`anim`,`seed`,`amp`])r.setAttribute(e,new m(t[e],1));let i={...I,uFx:{value:L[e]},uTap:{value:-1e3},uTapX:{value:0},uFlare:{value:0},uDrift:{value:0}};R[e]=new f({vertexShader:he,fragmentShader:fe,uniforms:i});let a=new p(r,R[e]);a.frustumCulled=!1;let o=new n;return o.add(a),S.add(o),o},B={window:z(`window`),tree:z(`tree`),hearth:z(`hearth`),garland:z(`garland`),table:z(`table`)},V=Object.keys(B).reduce((e,t)=>e+F[t].count,0);if(r.has(`only`)){let e=r.get(`only`).split(`,`);for(let t in B)B[t].visible=e.includes(t);O.visible=e.includes(`bouquet`)}let H=document.getElementById(`app`),U=document.createElement(`div`);U.className=`ax-logo`,U.innerHTML=`LILY<span>.exe</span>`,H.appendChild(U);let W=A(H,[{name:`lilyCloud.js`,text:se},{name:`christmasRoom.js`,text:ce},{name:`app.js`,text:ue},{name:`letter.js`,text:le}],{rows:5}),G=oe(H,{name:i,onOpen:()=>W.show(!1),onClose:()=>W.show(!0)}),K=1,q=1,J=!1,ne=new h,Y=(e,t,n)=>{ne.set(t,n,.5).unproject(C).sub(C.position).normalize();let r=(e-C.position.z)/ne.z;return[C.position.x+ne.x*r,C.position.y+ne.y*r]},X=(e,t)=>(C.setViewOffset(K,q,0,t*q,K,q),C.updateMatrixWorld(),{l:Y(e,-1,0)[0],r:Y(e,1,0)[0],b:Y(e,0,-1)[1],t:Y(e,0,1)[1]}),ie=()=>{let e=document.getElementById(`stage-wrap`)||_.parentElement;K=Math.max(1,e.clientWidth||innerWidth),q=Math.max(1,e.clientHeight||innerHeight),y.setSize(K,q,!1),C.aspect=K/q,J=q<560;let t=Math.tan(C.fov*Math.PI/360),n=Math.max(5.4/(2*t*(J?.68:.5)),5.7/(2*t*C.aspect*(K>q?.5:.9)));C.position.set(0,.35+n*.14,n),C.lookAt(0,.35,0),D.uDist.value=C.position.length(),C.updateProjectionMatrix();let r=J?_e.compact:_e.panel,i=F.table.floor;{let e=-9.3,t=X(e,r),n=F.window,i=Y(e,0,1-1.04)[1],a=(Y(e,0,.85)[1]-i)/n.height,o=Math.max(a,Math.min(a*1.6,(t.r-t.l)*.5/n.width));B.window.position.set(0,i,e),B.window.scale.set(o,a,a)}let a=q>K,o=e=>a?Y(e,0,-.47)[1]:i;{let e=-3.4,t=X(e,r),n=F.tree,i=o(e),s=Math.min(1.35,Math.max(.4,(Y(e,0,1-2*(a?.45:.33))[1]-i)/n.height));B.tree.position.set(Math.max(t.l+n.width*s*.52,-7.2),i,e),B.tree.scale.setScalar(s)}{let e=-3.8,t=X(e,r),n=F.hearth,i=o(e),s=Math.min(1.3,Math.max(.4,(Y(e,0,1-2*(a?.5:.42))[1]-i)/n.height));B.hearth.position.set(Math.min(t.r-n.width*s*.5,7.4),i,e),B.hearth.scale.setScalar(s)}{let e=-1.6,t=X(e,r),n=F.garland,i=Math.min(1.2,Math.max(.65,(t.t-t.b)/13));B.garland.position.set((t.l+t.r)/2,t.t-(t.t-t.b)*.035,e),B.garland.scale.set((t.r-t.l)*1.04/n.width,i,i)}C.setViewOffset(K,q,0,r*q,K,q),x.resize(),k.setSize(Math.ceil(x.cols/2),Math.ceil(x.rows/2)),I.uMaskTx.value.set(1/k.width,1/k.height)};ie(),addEventListener(`resize`,ie);let Z=new o(2,2,{generateMipmaps:!1}),ae=new Uint8Array(100),ve=[[`bouquet`,ee,D.uTime],...Object.keys(B).map(e=>[e,B[e].children[0],I.uTime])].map(([e,t,n],r)=>({k:e,obj:t,mat:M(n,2,new h((r+1)/255,0,0))})),ye=(e,t)=>{(Z.width!==k.width||Z.height!==k.height)&&Z.setSize(k.width,k.height);let n=ve.map(e=>e.obj.material);ve.forEach(e=>e.obj.material=e.mat),y.setRenderTarget(Z),y.render(S,C);let r=Z.width,i=Z.height,a=Math.min(Math.max(0,Math.round(e*r)-2),r-5),o=Math.min(Math.max(0,Math.round(t*i)-2),i-5);y.readRenderTargetPixels(Z,a,o,5,5,ae),y.setRenderTarget(null),ve.forEach((e,t)=>e.obj.material=n[t]);let s=null,c=1/0;for(let e=0;e<25;e++){let t=ae[e*4],n=(e%5-2)**2+(Math.floor(e/5)-2)**2;if(t&&n<c){var l;c=n,s=((l=ve[t-1])==null?void 0:l.k)??null}}return s},be=new h,xe=(e,t)=>{let n=_.getBoundingClientRect(),r=(e-n.left)/n.width,i=1-(t-n.top)/n.height,a=ye(r,i);if(!a)return null;if(a===`bouquet`){let[e,t]=Y(.3,r*2-1,i*2-1);D.uTapAt.value.copy(O.worldToLocal(be.set(e,t,.3))),D.uTapB.value=D.uTime.value}else{let e=R[a].uniforms,t=B[a].position.z,[n,o]=Y(t,r*2-1,i*2-1);e.uTapX.value=B[a].worldToLocal(be.set(n,o,t)).x,e.uTap.value=I.uTime.value,e.uFlare.value=1}return a},Q={yaw:0,vel:0,drag:null};_.addEventListener(`pointerdown`,e=>{e.isPrimary&&(Q.drag={x:e.clientX,x0:e.clientX,y0:e.clientY,t0:e.timeStamp})}),addEventListener(`pointermove`,e=>{if(!Q.drag||!e.isPrimary)return;let t=e.clientX-Q.drag.x;Q.drag.x=e.clientX,Q.yaw+=t*.008,Q.vel=t*.008}),addEventListener(`pointerup`,e=>{let t=Q.drag;Q.drag=null,t&&e.isPrimary&&e.timeStamp-t.t0<400&&Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<12&&xe(e.clientX,e.clientY)}),addEventListener(`pointercancel`,()=>Q.drag=null);let $=0,Se=0,Ce=0,we=!1,Te=!1,Ee=()=>({html:`lilies <b>${w.lilies}</b>&nbsp;&nbsp; points <b>${(w.count+V).toLocaleString(`en`)}</b>&nbsp;&nbsp; glyphs <b>${(x.cols*x.rows).toLocaleString(`en`)}</b>`}),De=e=>{$+=e,I.uTime.value=a?Math.max($,F.built+1):$,D.uTime.value=a?Math.max($-ge,w.built):$-ge,Q.drag||(Q.yaw+=Q.vel,Q.vel*=.94,Q.yaw*=.995),O.rotation.y=(a?0:.42*Math.sin($*.21))+Q.yaw,O.rotation.x=.06+(a?0:.03*Math.sin($*.17));let t=!G.isOpen&&!J;Se+=((t?_e.panel:_e.compact)-Se)*Math.min(1,e*2),C.setViewOffset(K,q,0,Se*q,K,q),W.show(t),W.update(e,Ee());let n=D.uTime.value>w.built-.3;Ce+=(+!!n-Ce)*Math.min(1,e*.9);let r=J?.9:K>q?.925:.86,o=J?.24:Math.min(.66,Math.min(q,900)*.3/K);x.words(`Für ${i}`,.5,r,o,Ce),I.uHaloB.value.set(0,2*r-1,o*1.08*Math.max(Ce,.001),o/5*(K/q)*1.7*Math.max(Ce,.001)),!we&&D.uTime.value>w.built+1.6&&(we=!0,G.show(!0)),!Te&&Ce>.6&&(Te=!0,a||(R.tree.uniforms.uTap.value=I.uTime.value,R.garland.uniforms.uTap.value=I.uTime.value+1.4,R.garland.uniforms.uTapX.value=0));for(let t in R){let n=R[t].uniforms;n.uFlare.value<=0||(a||(n.uDrift.value+=e*2.4*n.uFlare.value),n.uFlare.value=Math.max(0,n.uFlare.value*Math.exp(-e*.55)-e*.01))}j.quaternion.copy(O.quaternion),j.visible=O.visible,y.setRenderTarget(k),y.render(P,C),y.setRenderTarget(null),x.render(S,C,$)},Oe=performance.now(),ke=e=>{requestAnimationFrame(ke);let t=(e-Oe)/1e3;Oe=e,t>.25&&(t=1/60),De(Math.max(0,t))};g?De(0):requestAnimationFrame(ke),(r.has(`debug`)||navigator.webdriver)&&(window.__ART={renderer:y,scene:S,camera:C,dots:x,letter:G,B:w,room:F,set:B,bouquetDelay:ge,turn:O,touch:xe,pick:ye,get clock(){return $},advance(e=1,t=1/30){for(let n=0;n<e;n++)De(t)}})}export{ve as startArt};