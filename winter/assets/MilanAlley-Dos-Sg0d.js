import{c as e}from"./index-CMgplAIJ.js";import{E as t,F as n,J as r,L as i,Mn as a,On as o,P as s,Qt as c,V as l,Y as u,a as d,cn as f,et as p,h as m,i as h,kn as g,lt as _,nt as v,ot as y,pn as b,pt as x,q as S,r as C,s as w,u as T,un as E,ut as D}from"./three.core-CY6ybwAq.js";import{d as O,u as k}from"./StageBotanical-PGt16T66.js";var A=`
precision highp float;
precision highp int;
precision highp sampler2D;

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// 0 = still code, 1 = this tile shows the photograph. A wave from the bloom outwards with an
// organic front; neighbouring tiles overlap in time, so the front is a soft gradient of tiles.
float revealAt(vec2 cell, vec2 uv, vec2 hero, float aspect, float reveal) {
  float d = length((uv - hero) * vec2(aspect, 1.0));
  float th = 0.55 * clamp(d / 0.75, 0.0, 1.0) + 0.3 * vnoise(cell * 0.09) + 0.05 * hash21(cell + 7.31);
  return smoothstep(th, th + 0.24, reveal * 1.15);
}
`,j=`
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,M=`
${A}
uniform sampler2D tPrev;
uniform sampler2D tSource;
uniform sampler2D tLily;
uniform float uDt;
uniform float uSettle; // 1 = start every covered cell as already written (after a resize)
in vec2 vUv;
layout(location = 0) out vec4 fragColor;
void main() {
  vec4 p = texture(tPrev, vUv);
  float age = p.r * 4.0;
  float gone = p.g * 4.0;
  float was = floor(p.b * 2.0 + 0.5);
  float cov = texture(tSource, vUv).a;
  float id = cov < 0.15 ? 0.0 : (texture(tLily, vUv).a > 0.25 ? 2.0 : 1.0); // empty / world / lily
  if (id < 0.5) {
    gone = min(gone + uDt, 3.99);
  } else {
    // newly covered, or covered by something else (the lily in front of the street): write it
    if (gone > 0.45 || abs(id - was) > 0.5) age = uSettle > 0.5 ? 3.0 : 0.0;
    gone = 0.0;
    age = min(age + uDt, 3.99);
    was = id;
  }
  fragColor = vec4(age / 4.0, gone / 4.0, was / 2.0, 1.0);
}
`,N=`
${A}
in vec2 position; // quad corner 0..1

uniform sampler2D tSource; // the scene at 2x2 texels per cell: linear HDR colour, alpha = coverage
uniform sampler2D tLily;   // the lily alone (alpha = lily coverage)
uniform sampler2D tMark;   // letters that must read (the shop sign), alpha = coverage
uniform float uMarkOn;     // 1 when tMark was rendered this frame
uniform sampler2D tState;
uniform sampler2D tCode;
uniform vec2 uGrid;        // columns, rows
uniform vec2 uCellPx;      // cell size in device pixels
uniform float uTime;
uniform float uMotion;     // 0 with prefers-reduced-motion
uniform float uExposure;
uniform float uSat;
uniform float uGain;
uniform float uWorldGain;  // the street stays quieter than the lily
uniform float uWorldExp;   // brightness -> glyph density of the street
uniform float uFlow;       // the teleport: the street's characters stream away from uHero
uniform float uFill;       // a faint body of colour under the street's characters
uniform float uWorldEdge;  // > 1: fewer contour strokes in the architecture (a calmer room)
uniform vec3 uWorldTint;   // ink of the architecture (champagne / ivory)
uniform float uHole;       // 0..1: fill the presented flower's cells with the room behind it
uniform float uSubset;     // 0 all cells, 1 all but the hero, 2 only the hero
uniform float uReveal;     // how far the lily has compiled into the photograph
uniform vec2 uHero;
uniform float uCodeLen;
uniform float uCodeMix;
uniform float uDust;
uniform float uRamp[48];   // 16 levels x 3 glyphs (atlas index)
uniform float uEdge[4];    // | / - \\

out vec2 vUv;
out vec3 vCol;
out float vA;
out vec3 vFill;

float codeGlyph(float i) {
  i = mod(i, uCodeLen);
  return texelFetch(tCode, ivec2(int(mod(i, 256.0)), int(i / 256.0)), 0).r * 255.0;
}

// coverage of the whole scene (x), compressed brightness (y), lily coverage (z)
vec3 probe(vec2 uv) {
  vec4 t = texture(tSource, uv);
  float l = dot(t.rgb, vec3(0.2126, 0.7152, 0.0722)) * uExposure;
  return vec3(t.a, l / (1.0 + l), texture(tLily, uv).a);
}

float lineGlyph(vec2 g) {
  float a = mod(atan(g.x * uCellPx.y / uCellPx.x, -g.y) + 3.14159265, 3.14159265); // tangent, screen space
  int k = int(floor(a / 0.78539816 + 0.5)) % 4;
  return k == 0 ? uEdge[2] : k == 1 ? uEdge[1] : k == 2 ? uEdge[0] : uEdge[3];
}

void main() {
  int cols = int(uGrid.x);
  vec2 cell = vec2(float(gl_InstanceID % cols), float(gl_InstanceID / cols));
  float id = float(gl_InstanceID);
  vec2 uv = (cell + 0.5) / uGrid;
  vec2 px = 1.0 / uGrid;
  float h = hash21(cell);
  float h2 = hash21(cell + 19.17);

  vec4 s = texture(tSource, uv);
  float age = texture(tState, uv).r * 4.0;
  float cov = s.a;
  float lm = texture(tLily, uv).a;
  bool lily = lm > 0.25;

  // tone and hue under this cell
  vec3 c = s.rgb / max(cov, 1e-3) * uExposure;
  vec3 tm = c / (1.0 + c);
  float lum = dot(tm, vec3(0.2126, 0.7152, 0.0722));
  float v = lily ? max(clamp(pow(lum * 1.35, 0.55), 0.0, 1.0), 0.3) // the lily must always read
                 : clamp(pow(lum * uWorldExp, 0.85), 0.0, 1.0);      // the street: sparser than the lily
  vec3 hue = tm / max(max(tm.r, max(tm.g, tm.b)), 1e-3);

  // shape for line glyphs: the lily's own outline, or the street's outline against the sky
  vec3 pL = probe(uv - vec2(px.x, 0.0)), pR = probe(uv + vec2(px.x, 0.0));
  vec3 pD = probe(uv - vec2(0.0, px.y)), pU = probe(uv + vec2(0.0, px.y));
  vec3 pDL = probe(uv - px), pUR = probe(uv + px);
  vec3 pUL = probe(uv + vec2(-px.x, px.y)), pDR = probe(uv + vec2(px.x, -px.y));
  float sH, sV, sD, sA;
  if (lily) {
    sH = pL.z + pR.z; sV = pD.z + pU.z; sD = pDL.z + pUR.z; sA = pUL.z + pDR.z;
  } else {
    sH = pL.x + pR.x; sV = pD.x + pU.x; sD = pDL.x + pUR.x; sA = pUL.x + pDR.x;
  }
  float mx = max(max(sH, sV), max(sD, sA));
  float mn = min(min(sH, sV), min(sD, sA));

  float level = lily ? clamp((v - 0.3) / 0.7, 0.0, 1.0) : v;
  level = level * level * (3.0 - 2.0 * level); // more contrast in the mid tones
  float glyph = uRamp[int(floor(level * 15.999)) * 3 + int(h * 2.999)];
  if (!lily && v < 0.13) glyph = 0.0; // dark corners of the street stay empty
  if (cov > 0.25 && mx - mn > 0.85) {
    glyph = mx == sV ? uEdge[0] : mx == sD ? uEdge[1] : mx == sH ? uEdge[2] : uEdge[3];
  } else if (cov > 0.6) {
    // inner contours where the light changes sharply: tepal over tepal, window in a wall
    vec2 g = vec2(pR.y - pL.y + 0.5 * (pUR.y - pUL.y + pDR.y - pDL.y), pU.y - pD.y + 0.5 * (pUR.y + pUL.y - pDR.y - pDL.y));
    if (length(g) > (lily ? 0.16 + 0.25 * lum : (0.1 + 0.2 * lum) * uWorldEdge)) glyph = lineGlyph(g);
  }

  // the shop sign must read: its letters in the densest glyphs and bright gold, and the fascia
  // right around them left empty — a dark halo instead of contour lines boxing every letter in
  bool mark = false, halo = false;
  if (uMarkOn > 0.5 && !lily) {
    // share of the cell's 2x2 texels inside a letter (linear filter at the cell centre); half
    // the cell or more is a letter cell — less would close the counters of O and R
    float mk = texture(tMark, uv).a;
    // the halo: two cells around the letters
    float near = 0.0;
    for (int k = 0; k < 12; k++) {
      vec2 o = k < 4 ? vec2(k == 0 ? -1.0 : k == 1 ? 1.0 : 0.0, k == 2 ? -1.0 : k == 3 ? 1.0 : 0.0)
             : k < 8 ? vec2(k % 2 == 0 ? -1.0 : 1.0, k < 6 ? -1.0 : 1.0)
                     : vec2(k == 8 ? -2.0 : k == 9 ? 2.0 : 0.0, k == 10 ? -2.0 : k == 11 ? 2.0 : 0.0);
      near = max(near, texture(tMark, uv + o * px).a);
    }
    if (mk > 0.45) {
      mark = true;
      glyph = uRamp[15 * 3 + int(h * 2.999)];
      v = max(v, 0.92);
    } else if (near > 0.2) {
      halo = true;
      glyph = 0.0;
    }
  }

  // writing: scrambled for a moment, then the engine's own source, then the drawing
  float code = codeGlyph(id + floor(uTime * 0.3 + h * 4.0) * 11.0);
  float writing = 1.0 - smoothstep(0.6, 1.1, age);
  if (code > 0.5 && (writing > 0.5 || (h2 < uCodeMix && !mark && !halo))) glyph = code; // letters stay letters
  if (age < 0.16 && uMotion > 0.5) glyph = 1.0 + floor(hash21(cell + floor(uTime * 24.0)) * 93.0);

  float vis = smoothstep(0.08, 0.35, cov) * smoothstep(0.0, 0.14, age);
  // the street is drawn in warm cream with the memory of its plaster colours; gold comes from light
  vec3 base = lily ? mix(vec3(1.0), hue, uSat) : mix(uWorldTint, hue, uSat * 0.6);
  vec3 col = base * (0.25 + 0.95 * v) * uGain * (lily ? 1.0 : uWorldGain);
  float head = exp(-age * 7.0) * uMotion;                       // the write head glows briefly
  col = col * (1.0 + 0.35 * writing) + vec3(1.0, 0.9, 0.76) * head * (lily ? 0.9 : 0.35);

  // the open sky above the street: sparse, barely visible code
  if (cov < 0.08 && h < uDust) {
    float tw = 0.5 + 0.5 * sin(uTime * (0.4 + h2) + h * 40.0);
    glyph = codeGlyph(id * 7.0 + floor(uTime * 0.12 + h2 * 9.0));
    vis = 0.05 + 0.09 * tw;
    col = vec3(0.62, 0.6, 0.55);
  }

  // the lily compiles into the photograph: each glyph lights up once, shrinks and leaves its
  // tile to the photo. The street stays written in code.
  float aspect = (uGrid.x * uCellPx.x) / (uGrid.y * uCellPx.y);
  float rt = lm > 0.05 ? revealAt(cell, uv, uHero, aspect, uReveal) : 0.0;
  col *= 1.0 + 0.45 * sin(clamp(rt * 1.6, 0.0, 1.0) * 3.14159265);
  vis *= 1.0 - smoothstep(0.35, 0.9, rt);
  float scale = mix(1.0, 0.4, smoothstep(0.15, 0.9, rt));

  // teleport: the architecture's characters stream outwards from the door and dissolve
  vec2 flowOff = vec2(0.0);
  if (!lily && uFlow > 0.0) {
    vec2 fromC = (cell + 0.5) - uHero * uGrid;
    float f = uFlow * (0.55 + 0.9 * h);
    flowOff = normalize(fromC + 1e-3) * f * f * (4.0 + length(fromC) * 1.6);
    vis *= 1.0 - smoothstep(0.45, 1.0, uFlow * (0.75 + 0.5 * h2));
    col *= 1.0 + 1.2 * uFlow;
    scale *= 1.0 + uFlow * 0.6;
  }
  // (no body of colour in the sign's halo: there the glow of the letters bleeds into the cells)
  vec3 fill = lily || halo ? vec3(0.0) : base * (0.25 + 0.95 * v) * uFill * smoothstep(0.08, 0.35, cov) * (1.0 - uFlow);

  // the presented flower's own cells, in the pass of everything else: the room goes on behind
  // the flower (sparse, dim dust) instead of leaving black tiles around its leaves
  bool hole = uSubset > 0.5 && uSubset < 1.5 && lily;
  if (hole && uHole > 0.0 && h < 0.26) {
    glyph = uRamp[int(2.0 + h2 * 4.0) * 3 + int(h * 2.999)];
    col = uWorldTint * (0.14 + 0.1 * h2) * uWorldGain * uGain;
    vis = uHole;
    fill = vec3(0.0);
    scale = 1.0;
    flowOff = vec2(0.0);
    hole = false;
  }
  bool skip = hole || (uSubset > 1.5 && !lily);
  if (skip || ((vis < 0.004 || glyph < 0.5) && dot(fill, fill) < 1e-6)) {
    // collapse onto the cell's own centre: if the GPU decides this differently for the four
    // corners, a corner far off screen would stretch the triangle into a streak across the frame
    gl_Position = vec4((cell + 0.5) / uGrid * 2.0 - 1.0, 0.0, 1.0);
    vUv = vec2(0.0);
    vCol = vec3(0.0);
    vA = 0.0;
    vFill = vec3(0.0);
    return;
  }
  if (glyph < 0.5) vis = 0.0; // only the body of colour

  // motion: glyphs settle into place, then breathe a little
  float e = clamp(age / 0.55, 0.0, 1.0);
  e = 1.0 - (1.0 - e) * (1.0 - e) * (1.0 - e);
  vec2 dir = normalize(vec2(h - 0.5, h2 - 0.5) + 1e-4);
  vec2 off = dir * (1.0 - e) * (0.8 + 1.8 * h) * uMotion;
  off += (vec2(vnoise(cell * 0.11 + uTime * 0.2), vnoise(cell * 0.11 + 31.0 + uTime * 0.2)) - 0.5) * 0.3 * uMotion;

  vec2 corner = (position - 0.5) * scale + 0.5;
  vec2 p = (cell + corner + off + flowOff) / uGrid;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);

  float gc = mod(glyph, 16.0);
  float gr = floor(glyph / 16.0);
  vUv = vec2((gc + position.x) / 16.0, 1.0 - (gr + 1.0 - position.y) / 6.0);
  vCol = col;
  vA = vis;
  vFill = fill;
}
`,P=`
precision highp float;
uniform sampler2D tAtlas;
in vec2 vUv;
in vec3 vCol;
in float vA;
in vec3 vFill;
layout(location = 0) out vec4 fragColor;
void main() {
  float m = texture(tAtlas, vUv).r;
  fragColor = vec4(vCol * (m * vA) + vFill, 1.0);
}
`,F=`
${A}
uniform sampler2D tSource;
uniform float uPitch;   // elevation of the view direction (radians)
uniform float uFov;     // vertical field of view (radians)
uniform float uAmount;  // 0 inside the shop
uniform float uGlow;    // inside: the warm candle-lit room behind everything (0..1)
uniform vec2 uGlowAt;   // where the light gathers (screen uv), the presented flower
uniform float uAspect;
in vec2 vUv;
layout(location = 0) out vec4 fragColor;
void main() {
  // a December evening: candle amber at the horizon, copper and burgundy above it, a deep
  // winter blue-espresso at the top — never black
  float e = uPitch + (vUv.y - 0.5) * uFov;
  vec3 haze = vec3(0.34, 0.15, 0.055);
  vec3 copper = vec3(0.15, 0.05, 0.05);
  vec3 dusk = vec3(0.06, 0.028, 0.042);
  vec3 night = vec3(0.02, 0.024, 0.042);
  vec3 sky = e < 0.1 ? mix(haze * 0.55, haze, smoothstep(-0.25, 0.02, e))
           : mix(mix(mix(haze, copper, smoothstep(0.02, 0.16, e)), dusk, smoothstep(0.14, 0.34, e)), night, smoothstep(0.3, 0.8, e));
  float empty = 1.0 - smoothstep(0.05, 0.5, texture(tSource, vUv).a);
  // the room: espresso, with the candle light of the shop gathered around the flower
  vec2 g = (vUv - uGlowAt) * vec2(uAspect, 1.0);
  float r2 = dot(g, g);
  vec3 room = vec3(0.0075, 0.0052, 0.0046) + vec3(0.032, 0.0135, 0.005) * exp(-r2 * 5.0) + vec3(0.009, 0.002, 0.0035) * exp(-r2 * 1.4);
  fragColor = vec4(sky * empty * uAmount + room * uGlow, 1.0);
}
`,I=`
${A}
uniform sampler2D tPhoto;
uniform vec2 uGrid;
uniform vec2 uCellPx;
uniform vec2 uHero;
uniform float uReveal;
in vec2 vUv;
layout(location = 0) out vec4 fragColor;
void main() {
  vec2 cell = floor(vUv * uGrid);
  vec2 uv = (cell + 0.5) / uGrid;
  float aspect = (uGrid.x * uCellPx.x) / (uGrid.y * uCellPx.y);
  float m = smoothstep(0.3, 0.85, revealAt(cell, uv, uHero, aspect, uReveal));
  fragColor = texture(tPhoto, vUv) * m;
}
`,L=.6,R=new T(0,.9975,0),z=class{constructor(e,t,n){this.r=e,this.pass=t,this.opt=n,this.cols=0,this.rows=0,this.targets=[],this.cur=0,this._clear=new T,this._settle=!1}async init(){this.atlas=await O({size:48}),this.code=k();let e=new h(new Float32Array([0,0,1,0,1,1,0,1]),2),t=this.geo=new i;t.setAttribute(`position`,e),t.setIndex([0,1,2,0,2,3]),t.instanceCount=0,t.boundingSphere=new b(new g,1e4),this.uniforms={tSource:{value:null},tLily:{value:null},tMark:{value:null},uMarkOn:{value:0},tState:{value:null},tCode:{value:this.code.texture},tAtlas:{value:this.atlas.texture},uGrid:{value:new o(1,1)},uCellPx:{value:new o(1,1)},uTime:{value:0},uMotion:{value:this.opt.motion},uExposure:{value:1},uSat:{value:this.opt.saturation??.6},uGain:{value:1.25},uWorldGain:{value:.9},uWorldExp:{value:1.6},uFlow:{value:0},uSubset:{value:0},uFill:{value:0},uWorldEdge:{value:1},uHole:{value:0},uWorldTint:{value:new g(1,.92,.78)},uReveal:{value:0},uHero:{value:new o(.5,.6)},uCodeLen:{value:this.code.length},uCodeMix:{value:.07},uDust:{value:.02},uRamp:{value:this.atlas.ramp},uEdge:{value:this.atlas.edges}},this.glyphMat=new c({glslVersion:s,uniforms:this.uniforms,vertexShader:N,fragmentShader:P,transparent:!0,blending:2,depthTest:!1,depthWrite:!1}),this.glyphs=new r(t,this.glyphMat),this.glyphs.frustumCulled=!1,this.glyphScene=new E,this.glyphScene.add(this.glyphs),this.stateMat=new c({glslVersion:s,uniforms:{tPrev:{value:null},tSource:this.uniforms.tSource,tLily:this.uniforms.tLily,uDt:{value:0},uSettle:{value:0}},vertexShader:j,fragmentShader:M,depthTest:!1,depthWrite:!1}),this.skyMat=new c({glslVersion:s,uniforms:{tSource:this.uniforms.tSource,uPitch:{value:0},uFov:{value:1},uAmount:{value:1},uGlow:{value:0},uGlowAt:{value:new o(.5,.45)},uAspect:{value:.5}},vertexShader:j,fragmentShader:F,depthTest:!1,depthWrite:!1}),this.photoMat=new c({glslVersion:s,uniforms:{tPhoto:{value:null},uGrid:this.uniforms.uGrid,uCellPx:this.uniforms.uCellPx,uHero:this.uniforms.uHero,uReveal:this.uniforms.uReveal},vertexShader:j,fragmentShader:I,transparent:!0,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,depthTest:!1,depthWrite:!1})}layout(e,t,n,r,i){let o=i===`low`?1.3:1,s=Math.min(14,Math.max(7,Math.round(Math.min(e,t*.62)/44)))*o,c=Math.max(8,Math.round(e/(s*L))),u=Math.max(8,Math.round(t/s));if(this.uniforms.uCellPx.value.set(n/c,r/u),c===this.cols&&u===this.rows)return;let d=this.cols===0;this.cols=c,this.rows=u,this.uniforms.uGrid.value.set(c,u),this.geo.instanceCount=c*u;for(let e of this.targets)e.dispose();let f={type:this.opt.hdrType,depthBuffer:!1,minFilter:v,magFilter:v,generateMipmaps:!1},p={type:this.opt.hdrType,depthBuffer:!0,minFilter:l,magFilter:l,generateMipmaps:!1};this.state=[new a(c,u,f),new a(c,u,f)],this.source=new a(c*2,u*2,p),this.lily=new a(c*2,u*2,p),this.mark=new a(c*2,u*2,p),this.targets=[...this.state,this.source,this.lily,this.mark],this.uniforms.tSource.value=this.source.texture,this.uniforms.tLily.value=this.lily.texture,this.uniforms.tMark.value=this.mark.texture,this._initState(),this._settle=!d}_initState(){let e=this.r;e.getClearColor(this._clear);let t=e.getClearAlpha();e.setClearColor(R,1);for(let t of this.state)e.setRenderTarget(t),e.clear(!0,!1,!1);e.setClearColor(this._clear,t),this.cur=0}renderSource(e,t,n=0,r=null,i=null){let a=this.r,o=e.background,s=t.layers.mask;e.background=null,a.getClearColor(this._clear);let c=a.getClearAlpha();a.setClearColor(0,0),a.setRenderTarget(this.source),a.clear(),a.render(e,t),a.setRenderTarget(this.lily),a.clear(),r&&(t.layers.mask=r.mask,e.overrideMaterial=r.material,a.render(e,t),e.overrideMaterial=null);let l=a.autoClear;a.autoClear=!1,t.layers.set(n),a.render(e,t),a.autoClear=l,this.uniforms.uMarkOn.value=i==null?0:1,i!=null&&(a.setRenderTarget(this.mark),a.clear(),t.layers.set(i),a.render(e,t)),t.layers.mask=s,a.setClearColor(this._clear,c),e.background=o}step(e){let t=this.stateMat.uniforms,n=this.state[this.cur],r=this.state[1-this.cur];t.tPrev.value=n.texture,t.uDt.value=e,t.uSettle.value=+!!this._settle,this.pass(this.stateMat,r),this._settle=!1,this.cur=1-this.cur,this.uniforms.tState.value=r.texture}drawSky(e,t,n=1){let r=this.skyMat.uniforms;r.uPitch.value=e,r.uFov.value=t,r.uAmount.value=n,this.pass(this.skyMat,this.r.getRenderTarget())}drawGlyphs(e){let t=this.r,n=t.autoClear;t.autoClear=!1,t.render(this.glyphScene,e),t.autoClear=n}drawPhoto(e){let t=this.r,n=t.autoClear;t.autoClear=!1,this.photoMat.uniforms.tPhoto.value=e,this.pass(this.photoMat,t.getRenderTarget()),t.autoClear=n}get instances(){return this.cols*this.rows}dispose(){var e,t,n,r,i,a,o;for(let e of this.targets)e.dispose();(e=this.geo)==null||e.dispose(),(t=this.glyphMat)==null||t.dispose(),(n=this.stateMat)==null||n.dispose(),(r=this.photoMat)==null||r.dispose(),(i=this.skyMat)==null||i.dispose(),(a=this.atlas)==null||a.dispose(),(o=this.code)==null||o.texture.dispose()}};function B(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new d;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=V(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=V(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function V(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new h(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var H={ochre:`#c9944f`,sienna:`#b0603b`,naples:`#dcc07f`,pompeii:`#9b3f2e`,cream:`#e2d3b0`,sage:`#a8a58e`,stone:`#8f8a80`,cornice:`#e6dcc4`,shutter:`#3d5a3b`,shutterDark:`#2c4430`,glass:`#1c1f22`,shopGlass:`#2c3a40`,shopFrame:`#22362a`,wood:`#6b4a2e`,zinc:`#8c9096`,iron:`#2a2826`,street:`#2a2826`,sidewalk:`#46423b`,rail:`#b9b6ae`,stem:`#5c7d3c`},U=13,W=10.5,G=-8.5,K=16,q=15.2;function J(i,a={}){let o=!!a.world,s={},c=(e,t,n=`plaster`)=>{e.deleteAttribute(`uv`);let r=e.attributes.position.count,i=new T(t),a=new Float32Array(r*3);for(let e=0;e<r;e++)a[e*3]=i.r,a[e*3+1]=i.g,a[e*3+2]=i.b;e.setAttribute(`color`,new h(a,3)),(s[n]||(s[n]=[])).push(e.index?e.toNonIndexed():e)},l=new S,d=new x,f=(e,t,n,r,i,a,o,s)=>{let l=new C(Math.abs(r-e),Math.abs(i-t),Math.abs(a-n));l.translate((e+r)/2,(t+i)/2,(n+a)/2),c(l,o,s)},v=(e,n,r,i,a,o,s)=>{let u=new C(e,n,r);u.applyMatrix4(l.compose(new g(...i),d.setFromEuler(new t(...a)),new g(1,1,1))),c(u,o,s)},b=e(1863);{let e=new D(150,19.5,60,12);e.rotateX(-Math.PI/2),e.translate(0,0,3.75),e.deleteAttribute(`uv`);let t=e.attributes.position.count,n=new Float32Array(t*3),r=new T(H.street);for(let e=0;e<t;e++){let t=.9+b()*.16;n[e*3]=r.r*t,n[e*3+1]=r.g*t,n[e*3+2]=r.b*t}e.setAttribute(`color`,new h(n,3)),(s.plaster||(s.plaster=[])).push(e.toNonIndexed())}f(-75,0,G,75,.5,-6,H.sidewalk),f(-75,0,13.5,75,.5,K,H.sidewalk),f(-75,.5,-6.1,75,.62,-5.9,H.cornice),f(-75,.5,13.4,75,.62,13.6,H.cornice);for(let e of[5.2,6.7,9.2,10.7])f(-75,0,e-.09,75,.06,e+.09,H.rail);for(let e of[5.95,9.95])f(-75,19.5,e-.05,75,19.6,e+.05,H.iron);for(let e=-65;e<75;e+=30)f(e-.05,19.4,G,e+.05,19.5,K,H.iron);let w=[H.ochre,H.sienna,H.naples,H.pompeii,H.cream,H.sage],E=(e,t,n,r,i,a,s,c)=>{let l=Math.max(1,Math.floor((t-e)/5.2)),u=(t-e)/l;for(let t=0;t<l;t++){let l=e+u*(t+.5),d=e=>n+r*e;f(l-1.5-.45,i-.6,d(0),l+1.5+.45,i+a+.5,d(.18),H.cornice),b()<c?f(l-1.5,i,d(.18),l+1.5,i+a,d(.32),s):(o&&b()<.24?f(l-1.5,i,d(.18),l+1.5,i+a,d(.24),`#ffcf8a`,`glow`):f(l-1.5,i,d(.18),l+1.5,i+a,d(.24),H.glass),f(l-1.5-1.55,i,d(.05),l-1.5-.05,i+a,d(.3),s),f(l+1.5+.05,i,d(.05),l+1.5+1.55,i+a,d(.3),s)),f(l-1.5-.6,i-.95,d(0),l+1.5+.6,i-.6,d(.55),H.cornice)}},O=(e,t,n,r,i)=>{let a=e=>t+n*e;f(e-i/2,r-.45,a(0),e+i/2,r,a(1.7),H.stone),f(e-i/2,r+2.9,a(1.55),e+i/2,r+3.1,a(1.7),H.iron);for(let t=e-i/2+.2;t<=e+i/2-.1;t+=.45)f(t-.05,r,a(1.6),t+.05,r+2.9,a(1.66),H.iron)},k=(e,t,n,r,i,a,s=!1)=>{let c=n-r*10,l=U+i*W;f(e,s&&o?q:0,Math.min(n,c),t,l,Math.max(n,c),a);let u=e=>n+r*e;if(s&&o||f(e,.5,u(0),t,2.6,u(.25),H.stone),!s){let n=(e+t)/2+(b()-.5)*(t-e)*.3;if(f(n-2.2,.5,u(.02),n+2.2,9.5,u(.2),H.wood),f(n-2.8,9.5,u(0),n+2.8,10.4,u(.3),H.cornice),t-e>13){let r=n<(e+t)/2?t-4.5:e+4.5;f(r-3,2.6,u(.02),r+3,9,u(.2),H.shopGlass)}}s&&o?f(e,q,u(0),t,15.649999999999999,u(.6),H.cornice):f(e,12.4,u(0),t,U,u(.5),H.cornice);for(let n=1;n<i;n++)f(e,U+n*W-.35,u(0),t,U+n*W,u(.3),H.cornice);f(e-.2,l-1.6,u(0),t+.2,l,u(1.6),H.cornice);let d=b()<.7?H.shutter:H.shutterDark;for(let a=0;a<i;a++){let i=U+a*W+2.6;E(e+.8,t-.8,n,r,i,6,d,.25),a===0&&t-e>12&&O((e+t)/2,n,r,i-1,Math.min(9,(t-e)*.55))}},A=(e,t,n,r)=>{for(let i=0;i<n.length-1;i++){let a=w[(i*3+(t>0?0:2))%w.length],s=o?i===r?5:4+Math.floor(b()*3):i===r?4:3+Math.floor(b()*3);k(n[i],n[i+1],e,t,s,i===r?H.naples:a,i===r)}};if(A(G,1,[-75,-56,-40,-26,-11,11,25,41,58,75],4),A(K,-1,[-75,-58,-43,-27,-12,4,18,34,52,75],-1),o)for(let[e,t]of[[G,1],[K,-1]])for(let n=-66;n<=66;n+=16){if(Math.abs(n)<13)continue;let r=n=>e+t*n;f(n-.08,10.2,r(0),n+.08,10.4,r(1.4),H.iron),f(n-.45,8.6,r(1),n+.45,10.1,r(1.9),`#ffd38a`,`glow`)}let j=e=>G+e;if(o){let e=(e,t,n,r)=>{f(e,t,j(-.3),n,r,j(.35),H.shopFrame),f(e,t,j(-.3),n,r,j(.35),H.shopFrame,`occ`)};e(-10.5,.5,-9.4,q),e(9.4,.5,10.5,q),e(-2.6,.5,-1.8,9.6),e(1.8,.5,2.6,9.6),e(-9.4,.5,-2.6,2.4),e(2.6,.5,9.4,2.4),e(-10.5,9.6,10.5,q),f(-9.4,2.3,j(-.1),-2.6,2.4,j(.6),H.cornice),f(2.6,2.3,j(-.1),9.4,2.4,j(.6),H.cornice)}else f(-10.5,.5,j(0),10.5,11.5,j(.35),H.shopFrame),f(-9.4,2.4,j(.35),-2.6,9.6,j(.45),H.shopGlass),f(2.6,2.4,j(.35),9.4,9.6,j(.45),H.shopGlass),f(-1.8,.5,j(.35),1.8,9.6,j(.42),H.wood),f(-1.4,4.6,j(.42),1.4,9,j(.48),H.shopGlass);if(!o)for(let e=0;e<14;e++)v(1.5,.15,4.4,[-10.5+(e+.5)*1.5,11.2,j(2.1)],[.38,0,0],e%2?H.cream:H.shutter);o||v(21,.9,.12,[0,10,j(4.1)],[0,0,0],H.shutter);for(let e of[-11.6,11.6])f(e-.1,8.6,j(0),e+.1,8.8,j(1.2),H.iron),f(e-.5,7.2,j(.9),e+.5,8.7,j(1.9),`#ffd38a`,`glow`);let M=[],N=i.map(e=>e.id),P=o?[]:[{x:-2.05,ids:N.slice(0,4)},{x:-1.15,ids:N.slice(4)}];for(let e of P)e.ids.forEach((t,n)=>{var a,o;let s=i.find(e=>e.id===t),l=e.x+n%2*.08,u=.3+n*.75,d=-3.6-n*.45;f(l-.45,u-.12,d-.4,l+.45,u,d+.4,H.wood),f(l-.45,0,d-.04,l-.37,u,d+.04,H.wood),f(l+.37,0,d-.04,l+.45,u,d+.04,H.wood);let p=new m(.42,.34,.8,12,1,!0);p.translate(l,u+.4,d),c(p,H.zinc);let h=(s==null||(a=s.colors)==null?void 0:a.base)??`#ffffff`,g=(s==null||(o=s.colors)==null?void 0:o.throat)??h;for(let e=0;e<5;e++){let t=e/5*Math.PI*2+n,r=.14+b()*.12,i=.9+b()*.5,a=l+Math.sin(t)*.18,o=d+Math.cos(t)*.18,s=a+Math.sin(t)*r*i,f=o+Math.cos(t)*r*i,p=u+.6+i;v(.05,i,.05,[(a+s)/2,u+.6+i/2,(o+f)/2],[Math.cos(t)*r,0,-Math.sin(t)*r],H.stem);let m=new y(.4,0);m.scale(1.15,.6,1.15),m.translate(s,p,f),c(m,h);let _=new y(.1,0);_.translate(s,p+.14,f),c(_,g)}let _=new r(new C(.85,.74,.9));_.position.set(l,u+.75,d),_.userData.species=t,M.push(_)});let F=new _(new g(0,-1,0),1e4),I={plaster:new p({vertexColors:!0,roughness:.92,metalness:0,clippingPlanes:[F]}),glow:new p({vertexColors:!0,roughness:.6,emissive:new T(`#ffbf66`),emissiveIntensity:1.6,clippingPlanes:[F]})},L=new n;L.name=`MilanAlley`;for(let[e,t]of Object.entries(s)){let n=B(t,!1);for(let e of t)e.dispose();let i=new r(n,I[e]||I.plaster);i.frustumCulled=!1,e===`occ`&&(i.userData.occluder=!0),L.add(i)}let R=new _(new g(-1,0,0),1e4),z=o?Y():X(),V=new p({map:z,emissiveMap:z,emissive:new T(`#e0ad4f`),emissiveIntensity:o?2.4:.9,roughness:.4,metalness:.6,alphaTest:.5,side:2,clippingPlanes:[F,R]}),J=o?new u({map:z,alphaTest:.5,side:2,clippingPlanes:[F,R]}):null;if(o){let e=new r(new D(12,5.1),V);e.position.set(0,12.4,j(.37)),L.add(e);let t=new r(e.geometry,J);t.position.copy(e.position),t.userData.mark=!0,t.frustumCulled=!1,L.add(t)}else for(let[e,t]of[[-6,0],[6,1]]){let n=new r(new D(6.2,2.2),V);n.position.set(e,6.4,j(.5));let i=n.geometry.attributes.uv;for(let e=0;e<i.count;e++)i.setX(e,i.getX(e)*.5+t*.5);L.add(n)}let Z=null;if(o){let e=[],t=(t,n,r,i,a,o,s)=>{let c=new C(i-t,a-n,o-r);c.translate((t+i)/2,(n+a)/2,(r+o)/2),c.deleteAttribute(`uv`);let l=new T(s),u=c.attributes.position.count;c.setAttribute(`color`,new h(new Float32Array(u*3).map((e,t)=>[l.r,l.g,l.b][t%3]),3)),e.push(c.toNonIndexed())};t(0,0,-.12,3.6,9.1,.12,H.wood),t(.45,4.2,-.16,3.15,8.5,.16,H.shopGlass),t(.45,1,.12,3.15,3.6,.18,H.shopFrame),t(2.95,4,.12,3.1,4.6,.4,`#c8a050`),Z=new n,Z.position.set(-1.8,.5,j(0)),Z.add(new r(B(e,!1),I.plaster));for(let t of e)t.dispose();L.add(Z)}L.traverse(e=>{e.layers.set(e.userData.occluder?4:e.userData.mark?5:1),e.castShadow=!1,e.receiveShadow=!1}),Z==null||Z.traverse(e=>e.layers.enable(4));let Q=new n;M.length&&Q.add(...M),Q.updateMatrixWorld(!0);let $=new r(new C(21,12,1.2));return $.position.set(0,6.5,j(.2)),$.updateMatrixWorld(!0),{group:L,hits:M,entrance:$,setBuild(e){F.constant=e>=1?1e4:-.5+e*75},setSign(e){R.constant=e>=1?1e4:-6+e*12},setDoor(e){Z&&(Z.rotation.y=e*1.65)},doorCenter:[0,5,G],shopZ:G,farZ:K,front:{z:-8.15,door:[-1.8,1.8],top:9.6,piers:[-10.5,10.5]},dispose(){L.traverse(e=>{var t;return(t=e.geometry)==null?void 0:t.dispose()});for(let e of Object.values(I))e.dispose();V.dispose(),J==null||J.dispose(),z.dispose();for(let e of M)e.geometry.dispose();$.geometry.dispose()}}}function Y(){let e=document.createElement(`canvas`);e.width=1200,e.height=510;let t=e.getContext(`2d`);t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.strokeStyle=`#fff`,t.lineJoin=`round`,t.textAlign=`left`;let n=(e,n,r,i,a)=>{t.font=`700 ${r}px "Bodoni 72", "Bodoni MT", Didot, "Playfair Display", Georgia, "Times New Roman", serif`,t.lineWidth=a;let o=[...e].map(e=>t.measureText(e).width),s=o.reduce((e,t)=>e+t,0)+i*(e.length-1),c=Math.min(1,1150/s),l=600-s*c/2;[...e].forEach((e,r)=>{t.save(),t.translate(l,n),t.scale(c,1),t.fillText(e,0,0),t.strokeText(e,0,0),t.restore(),l+=(o[r]+i)*c})};n(`LILY`,158,270,44,7),n(`FIORI`,402,230,50,7);let r=new w(e);return r.colorSpace=f,r}function X(){let e=document.createElement(`canvas`);e.width=1024,e.height=192;let t=e.getContext(`2d`);t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`300 150px "Cormorant Garamond", Georgia, serif`,t.fillText(`LILY`,256,104),t.font=`300 120px "Cormorant Garamond", Georgia, serif`,t.fillText(`FIORI`,768,104);let n=new w(e);return n.colorSpace=f,n}export{B as n,z as r,J as t};