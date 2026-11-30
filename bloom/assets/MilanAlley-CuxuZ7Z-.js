import{l as e}from"./index-BjG9auha.js";import{Et as t,H as n,Ht as r,It as i,Lt as a,M as o,Nt as s,On as c,Ot as l,U as u,Vn as d,Y as f,_r as p,bt as m,fr as h,lt as g,m as _,o as v,pr as y,qn as b,s as x,u as S,x as C,xt as w,yt as T,zn as E}from"./three.core-BHuZTF98.js";import{g as D,h as O}from"./StageBotanical-C5XUmY_2.js";import{t as k}from"./BufferGeometryUtils-Bv8SiJy3.js";var A=`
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
`,L=.6,R=new _(0,.9975,0),z=class{constructor(e,t,n){this.r=e,this.pass=t,this.opt=n,this.cols=0,this.rows=0,this.targets=[],this.cur=0,this._clear=new _,this._settle=!1}async init(){this.atlas=await D({size:48}),this.code=O();let e=new x(new Float32Array([0,0,1,0,1,1,0,1]),2),t=this.geo=new f;t.setAttribute(`position`,e),t.setIndex([0,1,2,0,2,3]),t.instanceCount=0,t.boundingSphere=new b(new y,1e4),this.uniforms={tSource:{value:null},tLily:{value:null},tMark:{value:null},uMarkOn:{value:0},tState:{value:null},tCode:{value:this.code.texture},tAtlas:{value:this.atlas.texture},uGrid:{value:new h(1,1)},uCellPx:{value:new h(1,1)},uTime:{value:0},uMotion:{value:this.opt.motion},uExposure:{value:1},uSat:{value:this.opt.saturation??.6},uGain:{value:1.25},uWorldGain:{value:.9},uWorldExp:{value:1.6},uFlow:{value:0},uSubset:{value:0},uFill:{value:0},uWorldEdge:{value:1},uHole:{value:0},uWorldTint:{value:new y(1,.92,.78)},uReveal:{value:0},uHero:{value:new h(.5,.6)},uCodeLen:{value:this.code.length},uCodeMix:{value:.07},uDust:{value:.02},uRamp:{value:this.atlas.ramp},uEdge:{value:this.atlas.edges}},this.glyphMat=new c({glslVersion:n,uniforms:this.uniforms,vertexShader:N,fragmentShader:P,transparent:!0,blending:2,depthTest:!1,depthWrite:!1}),this.glyphs=new m(t,this.glyphMat),this.glyphs.frustumCulled=!1,this.glyphScene=new d,this.glyphScene.add(this.glyphs),this.stateMat=new c({glslVersion:n,uniforms:{tPrev:{value:null},tSource:this.uniforms.tSource,tLily:this.uniforms.tLily,uDt:{value:0},uSettle:{value:0}},vertexShader:j,fragmentShader:M,depthTest:!1,depthWrite:!1}),this.skyMat=new c({glslVersion:n,uniforms:{tSource:this.uniforms.tSource,uPitch:{value:0},uFov:{value:1},uAmount:{value:1},uGlow:{value:0},uGlowAt:{value:new h(.5,.45)},uAspect:{value:.5}},vertexShader:j,fragmentShader:F,depthTest:!1,depthWrite:!1}),this.photoMat=new c({glslVersion:n,uniforms:{tPhoto:{value:null},uGrid:this.uniforms.uGrid,uCellPx:this.uniforms.uCellPx,uHero:this.uniforms.uHero,uReveal:this.uniforms.uReveal},vertexShader:j,fragmentShader:I,transparent:!0,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205,depthTest:!1,depthWrite:!1})}layout(e,t,n,r,i){let a=i===`low`?1.3:1,o=Math.min(14,Math.max(7,Math.round(Math.min(e,t*.62)/44)))*a,s=Math.max(8,Math.round(e/(o*L))),c=Math.max(8,Math.round(t/o));if(this.uniforms.uCellPx.value.set(n/s,r/c),s===this.cols&&c===this.rows)return;let u=this.cols===0;this.cols=s,this.rows=c,this.uniforms.uGrid.value.set(s,c),this.geo.instanceCount=s*c;for(let e of this.targets)e.dispose();let d={type:this.opt.hdrType,depthBuffer:!1,minFilter:l,magFilter:l,generateMipmaps:!1},f={type:this.opt.hdrType,depthBuffer:!0,minFilter:g,magFilter:g,generateMipmaps:!1};this.state=[new p(s,c,d),new p(s,c,d)],this.source=new p(s*2,c*2,f),this.lily=new p(s*2,c*2,f),this.mark=new p(s*2,c*2,f),this.targets=[...this.state,this.source,this.lily,this.mark],this.uniforms.tSource.value=this.source.texture,this.uniforms.tLily.value=this.lily.texture,this.uniforms.tMark.value=this.mark.texture,this._initState(),this._settle=!u}_initState(){let e=this.r;e.getClearColor(this._clear);let t=e.getClearAlpha();e.setClearColor(R,1);for(let t of this.state)e.setRenderTarget(t),e.clear(!0,!1,!1);e.setClearColor(this._clear,t),this.cur=0}renderSource(e,t,n=0,r=null,i=null){let a=this.r,o=e.background,s=t.layers.mask;e.background=null,a.getClearColor(this._clear);let c=a.getClearAlpha();a.setClearColor(0,0),a.setRenderTarget(this.source),a.clear(),a.render(e,t),a.setRenderTarget(this.lily),a.clear(),r&&(t.layers.mask=r.mask,e.overrideMaterial=r.material,a.render(e,t),e.overrideMaterial=null);let l=a.autoClear;a.autoClear=!1,t.layers.set(n),a.render(e,t),a.autoClear=l,this.uniforms.uMarkOn.value=i==null?0:1,i!=null&&(a.setRenderTarget(this.mark),a.clear(),t.layers.set(i),a.render(e,t)),t.layers.mask=s,a.setClearColor(this._clear,c),e.background=o}step(e){let t=this.stateMat.uniforms,n=this.state[this.cur],r=this.state[1-this.cur];t.tPrev.value=n.texture,t.uDt.value=e,t.uSettle.value=+!!this._settle,this.pass(this.stateMat,r),this._settle=!1,this.cur=1-this.cur,this.uniforms.tState.value=r.texture}drawSky(e,t,n=1){let r=this.skyMat.uniforms;r.uPitch.value=e,r.uFov.value=t,r.uAmount.value=n,this.pass(this.skyMat,this.r.getRenderTarget())}drawGlyphs(e){let t=this.r,n=t.autoClear;t.autoClear=!1,t.render(this.glyphScene,e),t.autoClear=n}drawPhoto(e){let t=this.r,n=t.autoClear;t.autoClear=!1,this.photoMat.uniforms.tPhoto.value=e,this.pass(this.photoMat,t.getRenderTarget()),t.autoClear=n}get instances(){return this.cols*this.rows}dispose(){var e,t,n,r,i,a,o;for(let e of this.targets)e.dispose();(e=this.geo)==null||e.dispose(),(t=this.glyphMat)==null||t.dispose(),(n=this.stateMat)==null||n.dispose(),(r=this.photoMat)==null||r.dispose(),(i=this.skyMat)==null||i.dispose(),(a=this.atlas)==null||a.dispose(),(o=this.code)==null||o.texture.dispose()}},B={ochre:`#c9944f`,sienna:`#b0603b`,naples:`#dcc07f`,pompeii:`#9b3f2e`,cream:`#e2d3b0`,sage:`#a8a58e`,stone:`#8f8a80`,cornice:`#e6dcc4`,shutter:`#3d5a3b`,shutterDark:`#2c4430`,glass:`#1c1f22`,shopGlass:`#2c3a40`,shopFrame:`#22362a`,wood:`#6b4a2e`,zinc:`#8c9096`,iron:`#2a2826`,street:`#2a2826`,sidewalk:`#46423b`,rail:`#b9b6ae`,stem:`#5c7d3c`},V=13,H=10.5,U=-8.5,W=16,G=15.2;function K(n,c={}){let l=!!c.world,d={},f=(e,t,n=`plaster`)=>{e.deleteAttribute(`uv`);let r=e.attributes.position.count,i=new _(t),a=new Float32Array(r*3);for(let e=0;e<r;e++)a[e*3]=i.r,a[e*3+1]=i.g,a[e*3+2]=i.b;e.setAttribute(`color`,new x(a,3)),(d[n]||(d[n]=[])).push(e.index?e.toNonIndexed():e)},p=new T,h=new r,g=(e,t,n,r,i,a,o,s)=>{let c=new v(Math.abs(r-e),Math.abs(i-t),Math.abs(a-n));c.translate((e+r)/2,(t+i)/2,(n+a)/2),f(c,o,s)},b=(e,t,n,r,i,a,s)=>{let c=new v(e,t,n);c.applyMatrix4(p.compose(new y(...r),h.setFromEuler(new o(...i)),new y(1,1,1))),f(c,a,s)},S=e(1863);{let e=new a(150,19.5,60,12);e.rotateX(-Math.PI/2),e.translate(0,0,3.75),e.deleteAttribute(`uv`);let t=e.attributes.position.count,n=new Float32Array(t*3),r=new _(B.street);for(let e=0;e<t;e++){let t=.9+S()*.16;n[e*3]=r.r*t,n[e*3+1]=r.g*t,n[e*3+2]=r.b*t}e.setAttribute(`color`,new x(n,3)),(d.plaster||(d.plaster=[])).push(e.toNonIndexed())}g(-75,0,U,75,.5,-6,B.sidewalk),g(-75,0,13.5,75,.5,W,B.sidewalk),g(-75,.5,-6.1,75,.62,-5.9,B.cornice),g(-75,.5,13.4,75,.62,13.6,B.cornice);for(let e of[5.2,6.7,9.2,10.7])g(-75,0,e-.09,75,.06,e+.09,B.rail);for(let e of[5.95,9.95])g(-75,19.5,e-.05,75,19.6,e+.05,B.iron);for(let e=-65;e<75;e+=30)g(e-.05,19.4,U,e+.05,19.5,W,B.iron);let E=[B.ochre,B.sienna,B.naples,B.pompeii,B.cream,B.sage],D=(e,t,n,r,i,a,o,s)=>{let c=Math.max(1,Math.floor((t-e)/5.2)),u=(t-e)/c;for(let t=0;t<c;t++){let c=e+u*(t+.5),d=e=>n+r*e;g(c-1.5-.45,i-.6,d(0),c+1.5+.45,i+a+.5,d(.18),B.cornice),S()<s?g(c-1.5,i,d(.18),c+1.5,i+a,d(.32),o):(l&&S()<.24?g(c-1.5,i,d(.18),c+1.5,i+a,d(.24),`#ffcf8a`,`glow`):g(c-1.5,i,d(.18),c+1.5,i+a,d(.24),B.glass),g(c-1.5-1.55,i,d(.05),c-1.5-.05,i+a,d(.3),o),g(c+1.5+.05,i,d(.05),c+1.5+1.55,i+a,d(.3),o)),g(c-1.5-.6,i-.95,d(0),c+1.5+.6,i-.6,d(.55),B.cornice)}},O=(e,t,n,r,i)=>{let a=e=>t+n*e;g(e-i/2,r-.45,a(0),e+i/2,r,a(1.7),B.stone),g(e-i/2,r+2.9,a(1.55),e+i/2,r+3.1,a(1.7),B.iron);for(let t=e-i/2+.2;t<=e+i/2-.1;t+=.45)g(t-.05,r,a(1.6),t+.05,r+2.9,a(1.66),B.iron)},A=(e,t,n,r,i,a,o=!1)=>{let s=n-r*10,c=V+i*H;g(e,o&&l?G:0,Math.min(n,s),t,c,Math.max(n,s),a);let u=e=>n+r*e;if(o&&l||g(e,.5,u(0),t,2.6,u(.25),B.stone),!o){let n=(e+t)/2+(S()-.5)*(t-e)*.3;if(g(n-2.2,.5,u(.02),n+2.2,9.5,u(.2),B.wood),g(n-2.8,9.5,u(0),n+2.8,10.4,u(.3),B.cornice),t-e>13){let r=n<(e+t)/2?t-4.5:e+4.5;g(r-3,2.6,u(.02),r+3,9,u(.2),B.shopGlass)}}o&&l?g(e,G,u(0),t,15.649999999999999,u(.6),B.cornice):g(e,12.4,u(0),t,V,u(.5),B.cornice);for(let n=1;n<i;n++)g(e,V+n*H-.35,u(0),t,V+n*H,u(.3),B.cornice);g(e-.2,c-1.6,u(0),t+.2,c,u(1.6),B.cornice);let d=S()<.7?B.shutter:B.shutterDark;for(let a=0;a<i;a++){let i=V+a*H+2.6;D(e+.8,t-.8,n,r,i,6,d,.25),a===0&&t-e>12&&O((e+t)/2,n,r,i-1,Math.min(9,(t-e)*.55))}},j=(e,t,n,r)=>{for(let i=0;i<n.length-1;i++){let a=E[(i*3+(t>0?0:2))%E.length],o=l?i===r?5:4+Math.floor(S()*3):i===r?4:3+Math.floor(S()*3);A(n[i],n[i+1],e,t,o,i===r?B.naples:a,i===r)}};if(j(U,1,[-75,-56,-40,-26,-11,11,25,41,58,75],4),j(W,-1,[-75,-58,-43,-27,-12,4,18,34,52,75],-1),l)for(let[e,t]of[[U,1],[W,-1]])for(let n=-66;n<=66;n+=16){if(Math.abs(n)<13)continue;let r=n=>e+t*n;g(n-.08,10.2,r(0),n+.08,10.4,r(1.4),B.iron),g(n-.45,8.6,r(1),n+.45,10.1,r(1.9),`#ffd38a`,`glow`)}let M=e=>U+e;if(l){let e=(e,t,n,r)=>{g(e,t,M(-.3),n,r,M(.35),B.shopFrame),g(e,t,M(-.3),n,r,M(.35),B.shopFrame,`occ`)};e(-10.5,.5,-9.4,G),e(9.4,.5,10.5,G),e(-2.6,.5,-1.8,9.6),e(1.8,.5,2.6,9.6),e(-9.4,.5,-2.6,2.4),e(2.6,.5,9.4,2.4),e(-10.5,9.6,10.5,G),g(-9.4,2.3,M(-.1),-2.6,2.4,M(.6),B.cornice),g(2.6,2.3,M(-.1),9.4,2.4,M(.6),B.cornice)}else g(-10.5,.5,M(0),10.5,11.5,M(.35),B.shopFrame),g(-9.4,2.4,M(.35),-2.6,9.6,M(.45),B.shopGlass),g(2.6,2.4,M(.35),9.4,9.6,M(.45),B.shopGlass),g(-1.8,.5,M(.35),1.8,9.6,M(.42),B.wood),g(-1.4,4.6,M(.42),1.4,9,M(.48),B.shopGlass);if(!l)for(let e=0;e<14;e++)b(1.5,.15,4.4,[-10.5+(e+.5)*1.5,11.2,M(2.1)],[.38,0,0],e%2?B.cream:B.shutter);l||b(21,.9,.12,[0,10,M(4.1)],[0,0,0],B.shutter);for(let e of[-11.6,11.6])g(e-.1,8.6,M(0),e+.1,8.8,M(1.2),B.iron),g(e-.5,7.2,M(.9),e+.5,8.7,M(1.9),`#ffd38a`,`glow`);let N=[],P=n.map(e=>e.id),F=l?[]:[{x:-2.05,ids:P.slice(0,4)},{x:-1.15,ids:P.slice(4)}];for(let e of F)e.ids.forEach((t,r)=>{var i,a;let o=n.find(e=>e.id===t),c=e.x+r%2*.08,l=.3+r*.75,u=-3.6-r*.45;g(c-.45,l-.12,u-.4,c+.45,l,u+.4,B.wood),g(c-.45,0,u-.04,c-.37,l,u+.04,B.wood),g(c+.37,0,u-.04,c+.45,l,u+.04,B.wood);let d=new C(.42,.34,.8,12,1,!0);d.translate(c,l+.4,u),f(d,B.zinc);let p=(o==null||(i=o.colors)==null?void 0:i.base)??`#ffffff`,h=(o==null||(a=o.colors)==null?void 0:a.throat)??p;for(let e=0;e<5;e++){let t=e/5*Math.PI*2+r,n=.14+S()*.12,i=.9+S()*.5,a=c+Math.sin(t)*.18,o=u+Math.cos(t)*.18,d=a+Math.sin(t)*n*i,m=o+Math.cos(t)*n*i,g=l+.6+i;b(.05,i,.05,[(a+d)/2,l+.6+i/2,(o+m)/2],[Math.cos(t)*n,0,-Math.sin(t)*n],B.stem);let _=new s(.4,0);_.scale(1.15,.6,1.15),_.translate(d,g,m),f(_,p);let v=new s(.1,0);v.translate(d,g+.14,m),f(v,h)}let _=new m(new v(.85,.74,.9));_.position.set(c,l+.75,u),_.userData.species=t,N.push(_)});let I=new i(new y(0,-1,0),1e4),L={plaster:new t({vertexColors:!0,roughness:.92,metalness:0,clippingPlanes:[I]}),glow:new t({vertexColors:!0,roughness:.6,emissive:new _(`#ffbf66`),emissiveIntensity:1.6,clippingPlanes:[I]})},R=new u;R.name=`MilanAlley`;for(let[e,t]of Object.entries(d)){let n=k(t,!1);for(let e of t)e.dispose();let r=new m(n,L[e]||L.plaster);r.frustumCulled=!1,e===`occ`&&(r.userData.occluder=!0),R.add(r)}let z=new i(new y(-1,0,0),1e4),K=l?q():J(),Y=new t({map:K,emissiveMap:K,emissive:new _(`#e0ad4f`),emissiveIntensity:l?2.4:.9,roughness:.4,metalness:.6,alphaTest:.5,side:2,clippingPlanes:[I,z]}),X=l?new w({map:K,alphaTest:.5,side:2,clippingPlanes:[I,z]}):null;if(l){let e=new m(new a(12,5.1),Y);e.position.set(0,12.4,M(.37)),R.add(e);let t=new m(e.geometry,X);t.position.copy(e.position),t.userData.mark=!0,t.frustumCulled=!1,R.add(t)}else for(let[e,t]of[[-6,0],[6,1]]){let n=new m(new a(6.2,2.2),Y);n.position.set(e,6.4,M(.5));let r=n.geometry.attributes.uv;for(let e=0;e<r.count;e++)r.setX(e,r.getX(e)*.5+t*.5);R.add(n)}let Z=null;if(l){let e=[],t=(t,n,r,i,a,o,s)=>{let c=new v(i-t,a-n,o-r);c.translate((t+i)/2,(n+a)/2,(r+o)/2),c.deleteAttribute(`uv`);let l=new _(s),u=c.attributes.position.count;c.setAttribute(`color`,new x(new Float32Array(u*3).map((e,t)=>[l.r,l.g,l.b][t%3]),3)),e.push(c.toNonIndexed())};t(0,0,-.12,3.6,9.1,.12,B.wood),t(.45,4.2,-.16,3.15,8.5,.16,B.shopGlass),t(.45,1,.12,3.15,3.6,.18,B.shopFrame),t(2.95,4,.12,3.1,4.6,.4,`#c8a050`),Z=new u,Z.position.set(-1.8,.5,M(0)),Z.add(new m(k(e,!1),L.plaster));for(let t of e)t.dispose();R.add(Z)}R.traverse(e=>{e.layers.set(e.userData.occluder?4:e.userData.mark?5:1),e.castShadow=!1,e.receiveShadow=!1}),Z==null||Z.traverse(e=>e.layers.enable(4));let Q=new u;N.length&&Q.add(...N),Q.updateMatrixWorld(!0);let $=new m(new v(21,12,1.2));return $.position.set(0,6.5,M(.2)),$.updateMatrixWorld(!0),{group:R,hits:N,entrance:$,setBuild(e){I.constant=e>=1?1e4:-.5+e*75},setSign(e){z.constant=e>=1?1e4:-6+e*12},setDoor(e){Z&&(Z.rotation.y=e*1.65)},doorCenter:[0,5,U],shopZ:U,farZ:W,front:{z:-8.15,door:[-1.8,1.8],top:9.6,piers:[-10.5,10.5]},dispose(){R.traverse(e=>{var t;return(t=e.geometry)==null?void 0:t.dispose()});for(let e of Object.values(L))e.dispose();Y.dispose(),X==null||X.dispose(),K.dispose();for(let e of N)e.geometry.dispose();$.geometry.dispose()}}}function q(){let e=document.createElement(`canvas`);e.width=1200,e.height=510;let t=e.getContext(`2d`);t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.strokeStyle=`#fff`,t.lineJoin=`round`,t.textAlign=`left`;let n=(e,n,r,i,a)=>{t.font=`700 ${r}px "Bodoni 72", "Bodoni MT", Didot, "Playfair Display", Georgia, "Times New Roman", serif`,t.lineWidth=a;let o=[...e].map(e=>t.measureText(e).width),s=o.reduce((e,t)=>e+t,0)+i*(e.length-1),c=Math.min(1,1150/s),l=600-s*c/2;[...e].forEach((e,r)=>{t.save(),t.translate(l,n),t.scale(c,1),t.fillText(e,0,0),t.strokeText(e,0,0),t.restore(),l+=(o[r]+i)*c})};n(`LILY`,158,270,44,7),n(`FIORI`,402,230,50,7);let r=new S(e);return r.colorSpace=E,r}function J(){let e=document.createElement(`canvas`);e.width=1024,e.height=192;let t=e.getContext(`2d`);t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`300 150px "Cormorant Garamond", Georgia, serif`,t.fillText(`LILY`,256,104),t.font=`300 120px "Cormorant Garamond", Georgia, serif`,t.fillText(`FIORI`,768,104);let n=new S(e);return n.colorSpace=E,n}export{z as n,K as t};