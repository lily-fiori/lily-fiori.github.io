import{r as e}from"./three.module-Cryd0F0r.js";import{An as t,F as n,H as r,I as i,J as a,Mn as o,On as s,V as c,a as l,cn as u,ct as d,dn as f,ft as p,i as m,kn as h,nt as g,s as _,st as v,un as y,ut as b}from"./three.core-CY6ybwAq.js";import{c as x}from"./index-iGxMQXH3.js";var S=[`·`,`.`,`:`,`•`,`-`,`=`,`+`,`*`,`o`,`x`,`%`,`O`,`0`,`8`,`#`,`@`],C=[`/`,`\\`,`|`,`_`,`~`,`.`,`'`,`-`,`#`,`@`,`%`,`O`,`o`,`*`,`=`];function w(e){let t=C.indexOf(e);return t<0?1:(128+t)/255}function T(){let e=document.createElement(`canvas`);e.width=64*(S.length+C.length),e.height=64;let t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`600 45px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`;let n=S.map(e=>{t.fillStyle=`#000`,t.fillRect(0,0,64,64),t.fillStyle=`#fff`,t.fillText(e,32,33.92);let n=t.getImageData(0,0,64,64).data,r=0;for(let e=0;e<n.length;e+=4)r+=n[e];return{g:e,s:r}}).sort((e,t)=>e.s-t.s);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`;let i=[...n.map(e=>e.g),...C];i.forEach((e,n)=>t.fillText(e,n*64+32,33.92));let a=new _(e);return a.colorSpace=``,a.minFilter=r,a.magFilter=c,a.generateMipmaps=!0,{tex:a,n:S.length,all:i.length,order:n.map(e=>e.g).join(``)}}function E({weight:e=700,gap:t=.22,apart:n=!1}={}){let r=document.createElement(`canvas`);r.width=640,r.height=128;let i=r.getContext(`2d`),a=new _(r);a.colorSpace=``,a.minFilter=c,a.generateMipmaps=!1;let o=null;return{tex:a,aspect:r.width/r.height,set(s){if(s===o)return;o=s,i.fillStyle=`#000`,i.fillRect(0,0,r.width,r.height),i.fillStyle=`#fff`,i.textAlign=`left`,i.textBaseline=`middle`;let c=s.toUpperCase(),l=t=>`${e} ${t}px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`,u=92,d=e=>(i.font=l(e),[...c].reduce((n,r)=>n+i.measureText(r).width+e*t,-e*t));for(;d(u)>r.width*.94&&u>36;)u-=4;i.font=l(u);let f=(r.width-d(u))/2;if(!n){for(let e of c)i.fillText(e,f,r.height/2+u*.04),f+=i.measureText(e).width+u*t;a.needsUpdate=!0;return}i.textBaseline=`alphabetic`;let p=i.measureText(`H`).actualBoundingBoxAscent,m=Math.round(u*.22),h=Math.round(u*.18),g=Math.round((r.height+p+h+m)/2);for(let e of c){let[n,...r]=e.normalize(`NFD`);i.fillText(n,f,g);let a=i.measureText(n).width;if(r.includes(`̈`))for(let e of[.3,.7])i.fillRect(Math.round(f+a*e-m/2),g-p-h-m,m,m);f+=a+u*t}a.needsUpdate=!0}}}function D(){let e=document.createElement(`canvas`);e.width=e.height=1;let t=e.getContext(`2d`),n=()=>{let t=new _(e);return t.colorSpace=``,t.minFilter=t.magFilter=g,t.generateMipmaps=!1,t},r={canvas:e,ctx:t,tex:n(),size(t,i){return e.width===t&&e.height===i?!1:(e.width=t,e.height=i,r.tex.dispose(),r.tex=n(),!0)}};return r}var O=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,k=`
precision highp float;
uniform sampler2D uScene;
uniform sampler2D uAtlas;
uniform vec2 uGrid;
uniform float uN;   // glyphs in the brightness ramp
uniform float uAll; // … and in the atlas (the ramp, then SPRITE_GLYPHS)
uniform float uExpo;
uniform float uTime;
uniform float uLo, uHi, uGain, uSat, uGlow;
uniform sampler2D uText;
uniform vec4 uTextRect; // where the words sit (uv: x, y of the lower left corner, width, height)
uniform float uTextAmt;
uniform vec3 uTextCol;
uniform float uTextFix;  // 1: every letter cell the same full glyph (a calm, legible line)
uniform float uTextEdge; // 1: the cells right round a letter stay black (it stands free of the scene)
uniform sampler2D uSprite;
uniform vec4 uSpriteRect; // where the picture sits (uv: lower left corner, size); one texel per cell
uniform float uSpriteAmt; // how much of it is there (0..1, written in from left to right)
uniform float uSpriteGain;
uniform sampler2D uHero; // the hero's silhouette on screen (createDots hero())
uniform float uCoarse;   // > 1: away from the hero, cells this many times larger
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
  // two sizes: the hero (its silhouette, the words, the picture) in the fine grid, everything
  // else in blocks uCoarse cells wide — large, legible ASCII (Maxi, 10.12.: "kein richtiger
  // ASCII-Stil mehr"). A block goes fine as soon as the hero touches it or its neighbours.
  bool coarse = false;
  float fine = 1.0;
  if (uCoarse > 1.0) {
    vec2 bs = uCoarse / uGrid;
    vec2 bu = (floor(g / uCoarse) + 0.5) * bs;
    float hero = max(textureLod(uHero, bu, 0.0).r,
      max(max(textureLod(uHero, bu + vec2(bs.x, 0.0), 0.0).r, textureLod(uHero, bu - vec2(bs.x, 0.0), 0.0).r),
          max(textureLod(uHero, bu + vec2(0.0, bs.y), 0.0).r, textureLod(uHero, bu - vec2(0.0, bs.y), 0.0).r)));
    bool inText = uTextAmt > 0.0 && all(greaterThan(bu, uTextRect.xy - bs)) && all(lessThan(bu, uTextRect.xy + uTextRect.zw + bs));
    bool inPic = uSpriteAmt > 0.0 && all(greaterThan(bu, uSpriteRect.xy - bs)) && all(lessThan(bu, uSpriteRect.xy + uSpriteRect.zw + bs));
    coarse = hero < 0.05 && !inText && !inPic;
    // a fine cell off the hero stays dark (no patch of small room glyphs round the flowers); on
    // it the glyphs are smaller than alone, so a little brighter
    if (!coarse) fine = textureLod(uHero, vUv, 0.0).r > 0.05 ? 1.35 : 0.0;
  }
  vec2 grid = coarse ? uGrid / uCoarse : uGrid;
  float lod = coarse ? log2(uCoarse) : 0.0; // a block's light: the mip level that averages it
  g = vUv * grid;
  vec2 cell = floor(g);
  vec2 f = fract(g);
  vec3 c = safe(textureLod(uScene, (cell + 0.5) / grid, lod).rgb) * uExpo;
  vec3 t = pow(clamp(neutral(c), 0.0, 1.0), vec3(1.0 / 2.2)); // display values
  float L = dot(t, vec3(0.299, 0.587, 0.114));
  // the four neighbours: where the light changes (a petal's rim, a stem against the dark) the
  // glyph is bright; inside a flat bright area it is a calmer middle glyph — the shapes read
  // like drawn lines, not a block
  vec2 px = 1.0 / grid;
  vec3 w = vec3(0.299, 0.587, 0.114);
  float Ln = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(0.5, 1.5)) * px, lod).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float Ls = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(0.5, -0.5)) * px, lod).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float Le = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(1.5, 0.5)) * px, lod).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float Lw = dot(pow(clamp(neutral(safe(textureLod(uScene, (cell + vec2(-0.5, 0.5)) * px, lod).rgb) * uExpo), 0.0, 1.0), vec3(0.4545)), w);
  float edge = clamp((abs(L - Ln) + abs(L - Ls) + abs(L - Le) + abs(L - Lw)) * 1.6, 0.0, 1.0);
  // contrast like the night pieces of code art: the dim room sinks into black, what is lit
  // (blooms, lamps, gold) becomes bright glyphs
  float v = smoothstep(uLo, uHi, L);
  v = clamp(v * mix(0.72, 1.0, edge) + edge * 0.35 * step(uLo, L), 0.0, 1.0);
  // which glyph: by brightness, a little shimmer so flat areas are not one repeated character
  float sh = hash(cell + floor(uTime * 1.5 + hash(cell) * 7.0));
  float idx = clamp(floor(v * (uN - 0.4) + sh * 0.8 - 0.3), 0.0, uN - 1.0);
  // a large cell on a sharp change of light follows the edge, as ASCII art is drawn: | - /   // (from SPRITE_GLYPHS; the direction runs across the gradient)
  vec2 gr = vec2(Le - Lw, Ln - Ls);
  if (coarse && L > 0.08 && length(gr) > 0.18) {
    float k = floor(mod(atan(gr.y, gr.x) + 3.14159265, 3.14159265) / 0.78539816 + 0.5);
    idx = uN + (k == 1.0 ? 1.0 : k == 2.0 ? 7.0 : k == 3.0 ? 0.0 : 2.0);
  }
  // words written in light ("Für Sila"): their cells become bright glyphs in the text's colour,
  // lit one by one from left to right with a little sparkle
  float tm = 0.0, dark = 0.0;
  if (uTextAmt > 0.0 && !coarse) {
    vec2 tu = ((cell + 0.5) / uGrid - uTextRect.xy) / uTextRect.zw;
    vec2 tc = 1.0 / (uGrid * uTextRect.zw); // one cell, in the text's own uv
    float lit = step(tu.x * 0.82 + hash(cell * 1.7) * 0.18, uTextAmt);
    if (tu.x >= 0.0 && tu.y >= 0.0 && tu.x <= 1.0 && tu.y <= 1.0) tm = step(0.5, textureLod(uText, tu, 0.0).r) * lit;
    if (uTextEdge > 0.5 && tm == 0.0 && tu.x >= -tc.x && tu.y >= -tc.y && tu.x <= 1.0 + tc.x && tu.y <= 1.0 + tc.y) {
      float n = max(max(textureLod(uText, tu + vec2(tc.x, 0.0), 0.0).r, textureLod(uText, tu - vec2(tc.x, 0.0), 0.0).r),
                    max(textureLod(uText, tu + vec2(0.0, tc.y), 0.0).r, textureLod(uText, tu - vec2(0.0, tc.y), 0.0).r));
      n = max(n, max(max(textureLod(uText, tu + tc, 0.0).r, textureLod(uText, tu - tc, 0.0).r),
                     max(textureLod(uText, tu + vec2(tc.x, -tc.y), 0.0).r, textureLod(uText, tu + vec2(-tc.x, tc.y), 0.0).r)));
      dark = step(0.5, n) * step(tu.x * 0.82, uTextAmt);
    }
  }
  if (tm > 0.0) {
    idx = uN - 1.0 - (uTextFix > 0.5 ? 0.0 : floor(sh * 3.0));
    v = 1.0;
  }
  // the picture (one texel per cell, display colours): its cells become glyphs by its own light,
  // its outline a little brighter, and the ring of cells round it black. A pixel can also name
  // its glyph (alpha 128 + its place in SPRITE_GLYPHS): ASCII art, a '/' where a '/' belongs
  float sm = 0.0;
  vec3 st = vec3(0.0);
  if (uSpriteAmt > 0.0 && !coarse) {
    vec2 su = ((cell + 0.5) / uGrid - uSpriteRect.xy) / uSpriteRect.zw;
    if (su.x >= 0.0 && su.y >= 0.0 && su.x <= 1.0 && su.y <= 1.0) {
      vec2 sc = 1.0 / (uGrid * uSpriteRect.zw);
      float lit = step(su.x * 0.82 + hash(cell * 2.3) * 0.18, uSpriteAmt);
      vec4 sp = textureLod(uSprite, su, 0.0);
      float aE = textureLod(uSprite, su + vec2(sc.x, 0.0), 0.0).a, aW = textureLod(uSprite, su - vec2(sc.x, 0.0), 0.0).a;
      float aN = textureLod(uSprite, su + vec2(0.0, sc.y), 0.0).a, aS = textureLod(uSprite, su - vec2(0.0, sc.y), 0.0).a;
      if (sp.a > 0.45) {
        if (lit > 0.5) {
          sm = 1.0;
          st = sp.rgb;
          float lum = dot(st, vec3(0.299, 0.587, 0.114));
          float k = floor(sp.a * 255.0 + 0.5) - 128.0;
          if (k >= 0.0 && k < uAll - uN) {
            idx = uN + k;
            v = clamp(lum * 1.25, 0.0, 1.0);
          } else {
            float rim = 1.0 - step(0.45, min(min(aE, aW), min(aN, aS)));
            v = clamp(lum * 1.05 + rim * 0.3, 0.0, 1.0);
            idx = clamp(floor(v * (uN - 0.4) + sh * 0.6 - 0.2), 0.0, uN - 1.0);
          }
        }
      } else {
        float aD = max(max(textureLod(uSprite, su + sc, 0.0).a, textureLod(uSprite, su - sc, 0.0).a),
                       max(textureLod(uSprite, su + vec2(sc.x, -sc.y), 0.0).a, textureLod(uSprite, su + vec2(-sc.x, sc.y), 0.0).a));
        dark = max(dark, step(0.45, max(max(max(aE, aW), max(aN, aS)), aD)) * lit);
      }
    }
  }
  vec2 a = vec2((idx + 0.04 + f.x * 0.92) / uAll, 0.04 + f.y * 0.92);
  // gradients of the continuous grid position (not of a, which jumps at every cell border:
  // that would pick a blurred mip along the borders)
  vec2 sc = vec2(0.92 / uAll, 0.92);
  vec2 gx = dFdx(g) * sc, gy = dFdy(g) * sc;
  float m = textureGrad(uAtlas, a, gx, gy).r;
  // the glow round a glyph: soft and round, never the whole cell (that read as tiles)
  float r = length(f - 0.5);
  float halo = textureGrad(uAtlas, a, gx * 3.0, gy * 3.0).r * (1.0 - smoothstep(0.18, 0.5, r));
  float mx = max(max(t.r, t.g), t.b);
  // colour: the cell's hue, a little more saturated, as bright as its light
  vec3 hue = t / max(mx, 1e-3);
  hue = mix(vec3(dot(hue, vec3(0.333))), hue, uSat);
  vec3 col = hue * (0.08 + uGain * v) * fine;
  if (sm > 0.0) {
    vec3 sh2 = st / max(max(st.r, max(st.g, st.b)), 1e-3);
    sh2 = mix(vec3(dot(sh2, vec3(0.333))), sh2, uSat);
    col = sh2 * (0.08 + uGain * v) * uSpriteGain;
  }
  if (tm > 0.0) col = uTextCol * (uTextFix > 0.5 ? 1.0 : 0.85 + 0.3 * sh);
  // light in the air round bright things (the scene, blurred): the glyphs sit in a faint glow
  // four offset taps of a blurred level: soft, no blocks of the tiny mip
  vec2 o = 1.5 / uGrid;
  // (each tap capped: one glint of HDR light must not light a whole block of the blurred level)
  vec3 hz = min(safe(textureLod(uScene, vUv + vec2(o.x, o.y), 1.5).rgb), vec3(1.2)) + min(safe(textureLod(uScene, vUv + vec2(-o.x, o.y), 1.5).rgb), vec3(1.2))
          + min(safe(textureLod(uScene, vUv + vec2(o.x, -o.y), 1.5).rgb), vec3(1.2)) + min(safe(textureLod(uScene, vUv - o, 1.5).rgb), vec3(1.2));
  vec3 air = pow(clamp(neutral(hz * 0.25 * uExpo), 0.0, 1.0), vec3(1.6));
  gl_FragColor = vec4((col * (m + 0.5 * halo) + air * uGlow * (1.0 - 0.7 * sm)) * (1.0 - dark), 1.0);
}`;function A(e,{cellCss:n=4.2,lo:l=.24,hi:u=1.05,gain:d=1.6,sat:p=1.25,glow:m=.22,words:g={},coarse:_=1}={}){let x=T(),S=E(g),C=D(),w=new o(2,2,{type:i,minFilter:r,magFilter:c,generateMipmaps:!0,depthBuffer:!0}),A=new f({vertexShader:O,fragmentShader:k,uniforms:{uScene:{value:w.texture},uAtlas:{value:x.tex},uGrid:{value:new s(1,1)},uN:{value:x.n},uAll:{value:x.all},uExpo:{value:e.toneMappingExposure},uTime:{value:0},uLo:{value:l},uHi:{value:u},uGain:{value:d},uSat:{value:p},uGlow:{value:m},uText:{value:S.tex},uTextRect:{value:new t(0,0,1,1)},uTextAmt:{value:0},uTextCol:{value:new h(1.9,1.45,.82)},uTextFix:{value:+!!g.fixed},uTextEdge:{value:+!!g.edge},uSprite:{value:C.tex},uSpriteRect:{value:new t(0,0,1,1)},uSpriteAmt:{value:0},uSpriteGain:{value:1},uHero:{value:null},uCoarse:{value:_}},depthTest:!1,depthWrite:!1}),j=new a(new b(2,2),A);j.frustumCulled=!1;let M=new y;M.add(j);let N=new v(-1,1,1,-1,0,1),P=new s,F={on:!0,cellCss:n,cols:1,rows:1,order:x.order,resize(){e.getSize(P),F.cols=Math.max(24,Math.round(P.x/n)),F.rows=Math.max(24,Math.round(P.y/n)),w.setSize(F.cols*2,F.rows*2),A.uniforms.uGrid.value.set(F.cols,F.rows)},words(e,t,n,r,i){S.set(e);let a=r/S.aspect*(P.x/Math.max(1,P.y));A.uniforms.uTextRect.value.set(t-r/2,n-a/2,r,a),A.uniforms.uTextAmt.value=i},picture(e,t,n){C.size(e,t)&&(A.uniforms.uSprite.value=C.tex),C.ctx.clearRect(0,0,e,t),n(C.ctx,e,t),C.tex.needsUpdate=!0},place(e,t,n,r=1){A.uniforms.uSpriteRect.value.set(e/F.cols,t/F.rows,C.canvas.width/F.cols,C.canvas.height/F.rows),A.uniforms.uSpriteAmt.value=n,A.uniforms.uSpriteGain.value=r},hero(e){A.uniforms.uHero.value=e},render(t,n,r=0){if(!F.on)return e.render(t,n);A.uniforms.uTime.value=r,A.uniforms.uExpo.value=e.toneMappingExposure,e.setRenderTarget(w),e.render(t,n),e.setRenderTarget(null),e.render(M,N)},dispose(){w.dispose(),A.dispose(),x.tex.dispose(),C.tex.dispose()}};return F}var j=Math.PI*2,M=(e,t,n)=>Math.max(t,Math.min(n,e)),N=(e,t,n)=>e+(t-e)*n,P=(e,t,n)=>{let r=M((n-e)/(t-e),0,1);return r*r*(3-2*r)},F=(e,t,n)=>[N(e[0],t[0],n),N(e[1],t[1],n),N(e[2],t[2],n)],I=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},ee=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],L=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],R=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function z(e){let t=I(ee(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));return[t,ee(e,t)]}var te={tiger:{edge:[1,.74,.34],heart:[1,.56,.16],deep:[.96,.36,.08],spot:[.24,.02,.03],throat:[.98,.8,.36],back:2.7,spots:.2,wide:!0},lollypop:{edge:[1,.97,.95],heart:[1,.95,.93],deep:[.95,.88,.86],spot:[.62,.04,.24],throat:[.7,.85,.42],tip:[1,.18,.5],back:2.35,spots:.08},citronella:{edge:[1,.96,.5],heart:[1,.86,.22],deep:[.96,.64,.1],spot:[.22,.06,.02],throat:[.86,.92,.42],back:2.6,spots:.18,wide:!0}},B={red:{base:[.4,.02,.06],body:[1.3,.3,.34],rim:[1.45,.82,.78]},blush:{base:[.6,.26,.34],body:[1.25,.82,.88],rim:[1.35,1.12,1.1]},ivory:{base:[.6,.5,.34],body:[1.2,1.08,.86],rim:[1.3,1.28,1.18]}},V={red:{petal:[1.4,.38,.26],edge:[1.45,.78,.58],eye:[.36,0,.05],column:[1.3,1.05,.8],pad:[.9,.02,.1]},pink:{petal:[1.35,.42,.95],edge:[1.4,.9,1.2],eye:[.38,0,.18],column:[1.3,1.1,1.15],pad:[1,.06,.3]}};function ne({seed:e=11,density:t=1}={}){let n=x(e),r=(e=0,t=1)=>e+(t-e)*n(),i=[],a=[],o=[],s=[],c=[],l=(e,t,n,r,l=0)=>{i.push(e[0],e[1],e[2]),a.push(t[0],t[1],t[2]),o.push(n[0],n[1],n[2]),s.push(r),c.push(l)},u=e=>Math.max(1,Math.round(e*t)),d=()=>I([r(-1,1),r(-1,1),r(-1,1)]),f=[0,-.85,0],p=(e,t)=>{let n=L(f,L(t,f,-1),.25);return r=>{let i=1-r;return[[0,1,2].map(a=>i*i*e[a]+2*i*r*n[a]+r*r*t[a]),I([0,1,2].map(a=>2*i*(n[a]-e[a])+2*r*(t[a]-n[a])))]}},m=(e,t,i,a,o,s)=>{let c=p(e,t),d=u(Math.round(260*Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])));for(let e=0;e<d;e++){let t=e/d,[u,f]=c(t),[p,m]=z(f),h=r(0,j),g=L(R(p,Math.cos(h)*i),m,Math.sin(h)*i);l(L(u,g),F(a,[.2,.36,.16],.25*n()),I(g),N(o,s,t))}return c},h=(e,t,i,a,o)=>{let s=te[a],c=I(t),[f,p]=z(c),m=r(0,j);for(let t=0;t<6;t++){let a=t%2==1,d=m+t*j/6,h=L(R(f,Math.cos(d)),p,Math.sin(d)),g=L(R(f,-Math.sin(d)),p,Math.cos(d)),_=i*(a?.96:1)*r(.94,1.06),v=i*(a?.2:.16),y=r(.42,.55),b=r(s.back-.15,s.back+.15),x=[[0,0]],S=.035*i,C=.02*i;for(let e=1;e<=48;e++){let t=e/48,n=y+(b-y)*t**1.6;S+=Math.sin(n)*_/48,C+=Math.cos(n)*_/48,x.push([S,C,n])}x[0]=[.035*i,.02*i,y];let w=e=>v*Math.sin(Math.PI*e**.72)**.8*(1-.12*e),T=r(0,j),E=u(a?1600:1350);for(let t=0;t<E;t++){let t=r(.02,1),a=r(-1,1);if(n()<.28&&(a=Math.sign(a||1)*r(.82,1)),n()>w(t)/v&&n()>.15)continue;let[u,d,f]=x[Math.min(48,Math.floor(t*48))],p=L(R(h,-Math.cos(f)),c,Math.sin(f)),m=w(t),_=.07*i*Math.sin(t*23+T+a*2)*Math.abs(a)**2.4*(.35+.65*t),y=.55*a*a*m,b=L(L(e,h,u),c,d);b=L(b,g,a*m),b=L(b,p,y+_);let S=Math.exp(-((a/.62)**2))*(1-.5*t*t),C=F(s.edge,F(s.heart,s.deep,M(1.2-t*1.6,0,1)*.8),S);t<.2&&(C=F(s.throat,C,t/.2)),s.tip&&(C=F(C,s.tip,P(.48,.92,t)*(.75+.25*S))),C=R(C,N(.42,1,t**.6)*N(.72,1,Math.abs(a)));let E=0;t>.1&&t<(s.wide?.74:.5)&&n()<s.spots*(s.wide?.8+.2*S:S)&&(C=s.spot,E=.012*i),E&&(b=L(b,p,E));let D=I(L(p,g,-a*.6));l(b,C,D,o+t*1.15+r(0,.18),+(Math.abs(a)>.9))}}for(let t=0;t<7;t++){let n=t===6,a=m+t*j/6+.5,s=L(R(f,Math.cos(a)),p,Math.sin(a)),h=i*(n?.98:.9)*r(.94,1.04),g=n?.1:.55,_=u(n?120:95),v=e;for(let t=0;t<_;t++){let r=t/_,i=L(L(e,c,h*r),s,h*g*r*r);l(i,n?[.72,.86,.6]:[.82,.9,.7],I(L(s,c)),o+.9+r*.5),v=i}let y=u(n?60:90);for(let e=0;e<y;e++){let e=d(),t=i*(n?.03:.025),u=n?1:2.2,m=L(R(f,-Math.sin(a)),p,Math.cos(a)),h=L(L(L(v,m,e[0]*t*u),c,e[1]*t),s,e[2]*t);l(h,n?[.55,.68,.3]:[.72,.26,.07],e,o+1.4+r(0,.2),+!n)}}},g=(e,t,i,a,o,s,c,d)=>{let f=u(Math.round(2200*(s*s-o*o)));for(let u=0;u<f;u++){let u=r(0,j),f=Math.sqrt(N(o*o,s*s,n()));l(L(L(e,t,-c),L(R(i,Math.cos(u)),a,Math.sin(u)),f),[0,0,0],t,d)}},_=(e,t,i,a,o)=>{let s=B[a],c=I(t),[d,f]=z(c),p=r(0,j),m=i*.62,h=(e,t)=>{let n=((e*1.5-(t-p)/j)%1+1)%1;return n<.34?[F(s.rim,s.body,P(.12,.34,n)),n<.1]:n<.58?[s.base,!1]:[F(s.base,s.body,P(.58,1,n)),!1]},_=u(Math.round(2600*(i/.55)**2));for(let t=0;t<_;t++){let t=Math.sqrt(n())*.9,a=r(0,j),u=L(R(d,Math.cos(a)),f,Math.sin(a)),p=L(L(e,c,i*.42*(1-t*t)**.7),u,t*m),[g,_]=h(t,a);t<.1&&(g=F(s.base,s.body,t*6)),l(p,g,I(L(c,u,t*.9)),o+t*1+r(0,.1),_&&n()<.2?1:0)}let v=u(Math.round(1100*(i/.55)**2));for(let t=0;t<v;t++){let t=r(0,j),a=.5+.5*Math.cos(5*(t-p*1.7)),u=1.02+.16*Math.sqrt(a),h=N(.86,u,Math.sqrt(n())),g=(h-.86)/(u-.86),_=L(R(d,Math.cos(t)),f,Math.sin(t)),v=L(L(e,c,i*(.1-.22*g*g)),_,h*m),y=g>.82?s.rim:F(s.base,s.body,P(0,.7,g)*.85);l(v,y,I(L(c,_,.6)),o+.9+g*.3+r(0,.1),0)}g(e,c,d,f,1.2*m,1.36*m,i*.12,o+.9)},v=(e,t,i,a,o)=>{let s=V[a],c=I(t),[f,p]=z(c),m=r(0,j),h=i*.44,_=e=>h*Math.max(0,Math.sin(Math.PI*e**1.25))**.8,v=e=>{let t=[],n=.02*i,r=0;for(let i=0;i<=40;i++){let a=N(.85,1.45,P(0,.5,i/40))+.2*P(.82,1,i/40);i&&(n+=Math.sin(a)*e/40,r+=Math.cos(a)*e/40),t.push([n,r,a])}return t},y=v(i),b=y[17][0];for(let t=0,a=u(Math.round(1400*(i/.68)**2));t<a;t++){let t=r(0,j),a=1+.16*Math.sin(t*5*3+m)*Math.sin(t*5+m*2),u=Math.sqrt(n()),d=u*b*a,h=y[Math.min(40,Math.round(d/y[40][0]*40))],g=L(R(f,Math.cos(t)),p,Math.sin(t));l(L(L(e,g,d),c,h[1]-.02*i),R(s.eye,N(.15,.6,u)),c,o+u*.4+r(0,.1))}for(let t=0;t<5;t++){let a=m+t*j/5,d=L(R(f,Math.cos(a)),p,Math.sin(a)),g=L(R(f,-Math.sin(a)),p,Math.cos(a)),y=v(i*r(.95,1.05)),b=r(0,j),x=u(2600);for(let a=0;a<x;a++){let a=r(.02,1),u=r(-1,1);n()<.22&&(u=Math.sign(u||1)*r(.85,1));let f=_(a);if(n()>f/h&&n()>.1)continue;let[p,m,v]=y[Math.min(40,Math.floor(a*40))],x=L(R(d,-Math.cos(v)),c,Math.sin(v)),S=.05*i*Math.sin(a*15+u*5+b)*Math.abs(u)**2*a,C=L(L(e,d,p),c,m);C=L(C,g,u*f),C=L(C,x,S+.07*i*u*a);let w=.42+.08*Math.sin(u*9+t*2.3)+.05*Math.sin(u*23+t),T;a<w?T=R(s.eye,N(.15,.6,a/w)):(T=F(s.petal,s.edge,.85*P(.65,1,a)+.15*Math.abs(u)**4),u<-.76?T=R(T,.25):Math.abs((u*2.5+20)%1-.5)<.05&&a<.85&&(T=R(T,.7))),l(C,T,I(L(x,g,-u*.4)),o+a*.9+r(0,.15),+(Math.abs(u)>.93&&n()<.25))}}let x=I(L(c,[0,1,0],.6)),S=i*1.4,C=t=>L(L(e,x,S*t),[0,1,0],.1*i*t*t),w=u(420);for(let e=0;e<w;e++)l(L(C(e/w),d(),.03*i*Math.cbrt(n())),R(s.column,1.2),c,o+.7+e/w*.5);for(let e=0;e<u(120);e++){let e=d();l(L(C(r(.5,.9)),e,i*r(.03,.07)),[1,.82,.32],e,o+1.2+r(0,.3),+(n()<.2))}let[T,E]=z(x);for(let e=0;e<5;e++){let t=e*j/5,a=L(L(C(1),T,Math.cos(t)*.06*i),E,Math.sin(t)*.06*i);for(let e=0;e<u(32);e++){let e=d();l(L(a,e,.042*i*Math.cbrt(n())),s.pad,e,o+1.4+r(0,.2),1)}}let D=y[40][0];g(e,c,f,p,+D,1.14*D,i*.1,o+.8)},y=(e,t,n,i,a)=>{let o=I(t),[s,c]=z(o),d=u(700);for(let t=0;t<d;t++){let t=r(0,1),u=n*.13*Math.sin(Math.PI*t**.55)**.9,d=r(0,j),f=1+.12*Math.cos(d*6),p=L(R(s,Math.cos(d)*u*f),c,Math.sin(d)*u*f),m=L(L(e,o,n*t),p);l(m,F([.42,.62,.3],a,M((t-.35)*1.4,0,1)),I(p),i+t*.6)}},b=[{p:[0,2.05,.3],kind:`lily`,v:`tiger`,size:1.2,t:2.6},{p:[-1.72,1.22,.42],kind:`lily`,v:`lollypop`,size:1.05,t:3.1},{p:[1.72,1.28,.38],kind:`lily`,v:`citronella`,size:1.05,t:3.5},{p:[0,.8,1],kind:`rose`,v:`red`,size:.66,t:3},{p:[-1.42,.04,.88],kind:`hibiscus`,v:`red`,size:.68,t:3.3},{p:[-.52,-.06,1.12],kind:`rose`,v:`blush`,size:.56,t:3.4},{p:[.54,-.08,1.1],kind:`rose`,v:`ivory`,size:.56,t:3.6},{p:[1.44,.1,.84],kind:`hibiscus`,v:`pink`,size:.68,t:3.8},{p:[-.95,2.42,-.2],kind:`bud`,size:.66,t:2.3},{p:[.92,2.56,-.25],kind:`bud`,size:.62,t:2.5}];for(let e of b){e.p=[e.p[0]+r(-.04,.04),e.p[1]+r(-.04,.04),e.p[2]];let t=I([e.p[0],0,e.p[2]]),n=+(e.kind===`lily`&&Math.abs(e.p[0])>1),i=e.kind===`bud`?I(L([0,1,0],t,.25)):e.kind===`lily`?I(L(L([0,.55,0],t,.6+.7*n),[0,0,1],.9-.35*n)):I(L(L([0,e.kind===`rose`?.45:.3,0],t,.4),[0,0,1],1));if(m(L(f,[r(-.08,.08),-1.25,r(-.08,.08)]),e.p,e.kind===`lily`?.028:.022,[.28,.52,.22],.6,2.2+(e.t-2.2)*.3),e.kind===`lily`)for(let n=0;n<2;n++){let n=r(.35,.65),i=F(f,e.p,n),a=I(L([r(-1,1),.6,r(-1,1)],t,.6)),[o]=z(a),s=u(170);for(let e=0;e<s;e++){let e=r(0,1),t=r(-1,1),s=.05*Math.sin(Math.PI*e);l(L(L(i,a,.42*e),o,t*s),[.22,.46,.2],I(ee(a,o)),1.6+n+e*.4)}}e.kind===`lily`?h(e.p,i,e.size,e.v,e.t):e.kind===`rose`?_(e.p,i,e.size,e.v,e.t):e.kind===`hibiscus`?v(e.p,i,e.size,e.v,e.t):y(e.p,i,e.size,e.t,[1,.56,.24])}for(let e=0;e<6;e++){let t=-.25-e*(Math.PI-.5)/5,i=[Math.cos(t),0,Math.sin(t)],a=L([0,r(.2,1.1),0],i,r(1.7,2.1)),o=m(L(f,[0,-1.2,0]),a,.014,[.24,.3,.16],1,2.2);for(let e=.3;e<1;e+=.03){let[t,r]=o(e),[i]=z(r),a=.15*(1-.35*e);for(let o of[-1,1]){let s=I(L(L(r,i,o*1.1),[0,0,1],.25));for(let r=0;r<u(5);r++){let i=(r+n())/u(5);l(L(t,s,a*i),F([.08,.3,.16],[.22,.5,.3],i),[0,0,1],1.8+e*1.2+i*.2)}}}if(e%2==0)continue;let[s]=o(r(.5,.62));for(let e=0;e<5;e++){let e=L(s,d(),.08);for(let t=0;t<u(26);t++){let i=d();l(L(e,i,.045*Math.cbrt(n())),R([.92,.06,.08],r(.8,1.05)),i,4.6+r(0,.5),+(t===0))}}}for(let e=0;e<6;e++){let t=e/6*j+.25,i=[Math.cos(t),0,Math.sin(t)],a=L([0,-.35+r(0,.45),0],i,1.35+r(0,.3));m(L(f,[0,-1.2,0]),a,.012,[.4,.52,.45],1.2,2.4);for(let e=0;e<7;e++){let t=.4+e*.085,o=F(f,a,t);for(let e of[-1,1]){let[s]=z(I(L(a,f,-1))),c=L(o,s,e*.09),d=.065+.03*(1-t),p=u(55);for(let e=0;e<p;e++){let e=r(0,j),a=Math.sqrt(n());l(L(L(c,s,Math.cos(e)*d*a),[0,1,0],Math.sin(e)*d*a),F([.42,.58,.52],[.62,.72,.68],n()*.5),I(L(i,[0,.4,0])),2+t*1.4)}}}}for(let e=0;e<7;e++){let t=e*2.4+.9,n=[Math.cos(t)*r(.75,1.2),r(-.1,.45),Math.sin(t)*r(.75,1.2)];m(L(f,[0,-1.2,0]),n,.008,[.5,.62,.45],1.4,3.2);for(let e=0;e<26;e++){let e=L(n,I([r(-1,1),r(-.6,1),r(-1,1)]),r(.04,.28)),t=u(5);for(let n=0;n<t;n++)l(L(e,d(),.014),[.78,.78,.74],[0,1,0],4.3+r(0,1.4),1)}}let S=e=>e<f[1]?N(.1,.33,M((e+2.1)/(f[1]+2.1),0,1)):.33+1.02*((e-f[1])/1.3)**.85;for(let[e,t,i,a]of[[0,[.95,.9,.78],.75,.02],[1,[.12,.3,.22],1,-.18]]){let o=u(5200);for(let s=0;s<o;s++){let o=r(-2.1,a),s=r(0,j),c=Math.atan2(Math.sin(s-Math.PI/2),Math.cos(s-Math.PI/2));if(Math.abs(c)<i&&o>f[1]+.15)continue;let u=S(o)*(e?1.04:.98)+.03*Math.sin(s*7+o*3)*M(o-f[1],0,1),d=[Math.cos(s)*u,o+.06*Math.sin(s*3+e)*M(o-f[1],0,1),Math.sin(s)*u];l(d,R(t,.88+.12*n()),I(e?[d[0],.2,d[2]]:[-d[0],.3,-d[2]]),.9+(o+2.1)*.55)}}let C=[1,.76,.36];for(let e=0;e<u(1400);e++){let e=r(0,j),t=r(-.98,-.8);l([Math.cos(e)*.37,t,Math.sin(e)*.37],R(C,r(.85,1.05)),[Math.cos(e),0,Math.sin(e)],5.2+r(0,.3),+(n()<.08))}let w=[0,-.88,.4];for(let e of[-1,1]){for(let t=0;t<u(700);t++){let t=r(0,j),i=r(-1,1)*.05;l(L(w,[e*(.2+.2*Math.cos(t)),.13*Math.sin(t)+i,.04*Math.sin(t)],1),R(C,r(.85,1.05)),[0,0,1],5.5+r(0,.4),+(n()<.08))}for(let t=0;t<u(380);t++){let t=r(0,1);l(L(w,[e*(.05+.18*t)+r(-.03,.03),-.62*t,.05+.08*t]),R(C,r(.8,1)),[0,0,1],5.8+t*.4)}}let T=e=>b.filter(t=>t.kind===e).length,E=0;for(let e of s)e>E&&(E=e);return{count:i.length/3,position:new Float32Array(i),color:new Float32Array(a),normal:new Float32Array(o),t0:new Float32Array(s),glint:new Float32Array(c),lilies:T(`lily`),roses:T(`rose`),hibiscus:T(`hibiscus`),buds:T(`bud`),built:E+.5}}var H=Math.PI*2,re=(e,t,n)=>Math.max(t,Math.min(n,e)),U=(e,t,n)=>e+(t-e)*n,W=(e,t,n)=>[U(e[0],t[0],n),U(e[1],t[1],n),U(e[2],t[2],n)],G=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],ie=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],K=e=>{let t=Math.sin(e)*43758.5453;return t-Math.floor(t)},q={still:0,light:1,flame:2,smoke:3,window:4,snow:5,star:6,meteor:7},J=3.9,Y=[[2.4,1.6,.75],[2.4,1.6,.75],[2.3,1.25,.32],[2.2,.32,.26],[.75,1.15,2.4],[2.2,.62,1.05]];function X(){let e=[],t=[],n=[],r=[],i=[],a=[];return{put(o,s,c,l=q.still,u=0,d=0){e.push(o[0],o[1],o[2]),t.push(s[0],s[1],s[2]),n.push(c),r.push(l),i.push(u),a.push(d)},done(o={}){return{position:new Float32Array(e),color:new Float32Array(t),t0:new Float32Array(n),anim:new Float32Array(r),seed:new Float32Array(i),amp:new Float32Array(a),count:n.length,...o}}}}function ae({seed:e=7,density:t=1}={}){let n=x(e),r=(e=0,t=1)=>e+(t-e)*n(),i=e=>Math.max(1,Math.round(e*t)),a=e=>e[Math.floor(n()*e.length)%e.length],o=(e,t,i,a,o,s,c=0)=>{for(let l=0;l<a;l++){let a=n(),l=r(-1,1),[u,d,f,p]=t(a);e.put([u+f*l*i*.5,d+p*l*i*.5,c],o(a,l),s(a))}},s=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t)||1;return a=>[U(e,n,a),U(t,r,a),-(r-t)/i,(n-e)/i]},c=(e,t,i,a,o)=>{for(let s=0;s<a;s++)e.put(t,[1,1,1],o+r(0,.25),q.flame,n(),i)},l=(e,t,a,o,s,c=[.45,.55,.7])=>{let l=i(Math.round(900*a*a*40)+24);for(let i=0;i<l;i++){let i=r(0,H),l=Math.sqrt(n()),u=Math.cos(i)*l,d=Math.sin(i)*l,f=Math.sqrt(Math.max(0,1-l*l)),p=Math.max(0,u*c[0]+d*c[1]+f*c[2]),m=l**6*.35;e.put([t[0]+u*a,t[1]+d*a,t[2]+f*a],G(o,.28+.9*p+m),s)}for(let i=0;i<3;i++)e.put([t[0]+a*.38+r(-.01,.01),t[1]+a*.42+r(-.01,.01),t[2]+a*.85],[2.2,2.1,1.9],s+.3,q.light,n())};return{window:(()=>{let e=X(),t=2.5,a=4.1,l=.14,u=e=>a+Math.sqrt(Math.max(0,t*t-e*e)),d=1.12;for(let t=0;t<i(110);t++){let t=r(-2.3,2.3),i=r(2.2,u(t)-.2),a=n();e.put([t*d,i*d,-3],W([.55,.62,.9],[.95,.85,.7],a),r(.1,1.1),q.star,n())}let f=[1.62,4.4],p=.44,m=[[-.18,.12,.2],[.16,.2,.13],[.05,-.16,.17],[-.22,-.18,.09]];for(let t=0;t<i(1300);t++){let t=r(0,H),i=Math.sqrt(n())*p,a=Math.cos(t)*i,o=Math.sin(t)*i,s=G([1,.95,.82],1.75-.5*(i/p)**3);for(let[e,t,n]of m)Math.hypot(a-e*p*2,o-t*p*2)<n*p*2&&(s=G(s,.62));e.put([(f[0]+a)*d,(f[1]+o)*d,-3.5],s,.15+i/p*.5)}for(let t=0;t<i(420);t++){let t=r(0,H),i=p*(1.08+n()**1.6*1.1),a=1-(i-p)/(p*1.2);e.put([(f[0]+Math.cos(t)*i)*d,(f[1]+Math.sin(t)*i)*d,-3.5],G([.32,.34,.45],.22*a*a),.6+n()*.5)}for(let a=0;a<i(700);a++){let i=r(-2.5,t),a=.6+.22*Math.sin(i*1.3+1)+.08*Math.sin(i*4.1),o=n();e.put([i*d,(a-o*.35)*d,-4.2],G([.42,.46,.6],.16*(1-o*.7)),.35+n()*.4)}let h=[];for(let e=-2.6;e<2.6;){let t=r(.42,.78);h.push({x0:e,x1:e+t,h:r(.3,.75),gable:n()<.72,chimney:n()<.55}),e+=t+r(.02,.08)}let g=0;h.forEach((e,t)=>{Math.abs((e.x0+e.x1)/2+.8)<Math.abs((h[g].x0+h[g].x1)/2+.8)&&(g=t)}),Object.assign(h[g],{x1:h[g].x0+.4,h:1.25,gable:!0,chimney:!1,tower:!0});let _=[.78,.82,.95];for(let a of h){let{x0:o,x1:s,h:c}=a,l=s-o,u=a.tower?c+.75:c+l*.42,f=.5+(o+t)*.12,p=e=>a.gable?c+(u-c)*(1-Math.abs((e-(o+s)/2)/(l/2))):c+.06;for(let t=0;t<i(Math.round(150*l));t++){let t=r(o-.03,s+.03),n=p(re(t,o,s))-r(0,.07);e.put([t*d,n*d,-2.98],G(_,r(.55,.8)),f+.35)}let m=a.tower?2:1,h=a.tower?1:Math.max(1,Math.round(l/.3));for(let t=0;t<m;t++)for(let s=0;s<h;s++){if(n()<.35&&!a.tower)continue;let u=o+l*(s+.5)/h,p=a.tower?c*(.45+t*.3):c*.5,m=n(),g=a.tower&&t===1?[1.5,1.35,.9]:W([1.6,.95,.38],[1.4,.7,.25],n());for(let t=0;t<i(10);t++)e.put([(u+r(-.05,.05))*d,(p+r(-.06,.06))*d,-2.99],g,f+.5+r(0,.4),q.window,m)}if(a.chimney){let t=o+l*r(.2,.75),a=p(t);for(let n=0;n<i(30);n++)e.put([(t+r(-.04,.04))*d,(a+r(0,.18))*d,-3],G([.12,.1,.16],.5),f+.3);for(let o=0;o<i(46);o++)e.put([t*d,(a+.2)*d,-3.05],[.3,.31,.4],f+.6+r(0,.3),q.smoke,n(),r(1,1.6))}}for(let a=0;a<i(600);a++){let i=r(-2.5,t),a=r(0,.12)+.03*Math.sin(i*9);e.put([i*d,a*d,-2.7],G(_,r(.32,.5)),.4+n()*.3)}for(let t=0;t<i(150);t++){let t=r(-2.38,2.38),i=u(t)-.12;e.put([t,r(.1,i),-.9],G([.85,.9,1],r(.45,.85)),r(.6,1.6),q.snow,n(),i)}for(let t=0,n=i(90);t<n;t++)e.put([-2.25,5.15,-1],G([2.4,2.25,1.9],1.4),0,q.meteor,t/n);for(let a=0;a<i(520);a++){let i=r(-2.5,t),a=.12+.1*Math.sin(i*2.3+.7)+.05*Math.sin(i*7.1);e.put([i,r(0,a),-.12],G(_,r(.5,.75)*(.7+.3*n())),1.2+n()*.4)}for(let[a,o,s]of[[-2.5,0,1],[t,0,-1]])for(let t=0;t<i(150);t++){let t=n()**2.2*.9,i=r(0,Math.PI/2);e.put([a+s*Math.cos(i)*t,o+Math.sin(i)*t+.08,-.05],G([.55,.68,.9],.3*(1-t)),1.6+n()*.4)}let v=()=>G([.95,.6,.27],.72+.06*n()),y=(e,t)=>n=>.8+(U(e,t,n)+.2)/7,b=(t,n,r,a,c)=>o(e,s(t,n,r,a),c,i(Math.round(140*Math.hypot(r-t,a-n)*c*8)),v,y(n,a));b(-2.5-l/2,-.1,-2.5-l/2,a,l),b(2.57,-.1,2.57,a,l),o(e,(e=>t=>{let n=t*Math.PI;return[Math.cos(n)*e,a+Math.sin(n)*e,Math.cos(n),Math.sin(n)]})(2.57),l,i(Math.round(140*Math.PI*t*l*8)),v,e=>1.5+Math.sin(e*Math.PI)*.4);for(let t=0;t<i(520);t++)e.put([r(-2.8,2.8),r(-.12,0),.4],v(),.8+n()*.2);for(let t of[-1.65,1.65]){for(let n=0;n<i(70);n++){let n=r(0,H);e.put([t+Math.cos(n)*.065,r(0,.34),.2+Math.sin(n)*.065],G([.75,.68,.55],.35+.4*Math.max(0,Math.cos(n-1))),1.9)}c(e,[t,.36,.2],.16,i(36),3)}return e.done({width:5.98,height:6.739999999999999})})(),tree:(()=>{let e=X(),t=6.4,o=1.65,s=.6,c=Array.from({length:6},(e,t)=>({yb:s+t*4.800000000000001/6,wb:o*(1-t/6*.88)})),u=[];c.forEach((e,t)=>{u.push([e.wb,e.yb]);let n=c[t+1];n&&u.push([n.wb*.52,n.yb+.16])}),u.push([0,t]);let d=e=>{let t=0;for(let n=0;n+1<u.length;n++){let[r,i]=u[n],[a,o]=u[n+1];(e-i)*(e-o)<=0&&i!==o&&(t=Math.max(t,U(r,a,(e-i)/(o-i))))}return t},f=e=>.9+e/t*1.4;for(let t=0;t+1<u.length;t++){let[a,o]=u[t],[s,c]=u[t+1],l=i(Math.round(130*Math.hypot(s-a,c-o)));for(let t=0;t<l;t++){let t=n(),i=U(a,s,t)+r(-.04,.04),l=U(o,c,t)+r(-.04,.04),u=o>c&&n()<.3?G([.7,.76,.88],.5):G([.1,.36,.14],.8+.4*n());for(let t of[-1,1])e.put([t*i,l,r(-.04,.04)],u,f(l)+r(0,.1))}}c.forEach((t,a)=>{if(a)for(let a=0;a<i(Math.round(70*t.wb));a++){let i=r(-t.wb,t.wb)*.96,a=t.yb+.16-.12*Math.abs(Math.sin(i*6));e.put([i,a,.02],G([.06,.22,.09],.7+.4*n()),f(a))}});for(let t=0;t<i(1300);t++){let t=r(s,6.2),i=d(t);i<=.05||e.put([r(-i,i)*.95,t,r(-.1,.05)],G([.025,.1,.045],.5+.7*n()),f(t)+r(0,.2))}for(let t=0;t<i(160);t++)e.put([r(-.2,.2),r(0,.65),-.02],G([.22,.11,.05],.5+.3*n()),.8);for(let s=0;s<4;s++){let c=1.25+s*1.22,l=c-.55;for(let s=-1.65;s<=o;s+=.27){let u=(s+o)/(2*o),f=U(c,l,u)-1.12*u*(1-u);if(Math.abs(s)>d(f)*.9)continue;let p=a(Y),m=n();for(let n=0;n<i(5);n++)e.put([s+r(-.035,.035),f+r(-.035,.035),.12],p,2.35+f/t*1.15,q.light,m)}}let p=[[.62,.04,.07],[.85,.58,.16],[.72,.74,.8],[.85,.28,.45]];for(let n=0;n<i(11);n++){let i=r(1,5.1000000000000005),a=d(i);l(e,[r(-a,a)*.7,i,.1],r(.11,.15),p[n%p.length],2+i/t*.8)}for(let t=0;t<i(480);t++){let t=r(0,H),i=Math.abs(Math.cos(t*5/2))**3,a=Math.sqrt(n())*(.12+.32*i);e.put([Math.sin(t)*a,6.7+Math.cos(t)*a,.15],G([2.2,1.6,.6],.8+.6*(1-a/.44)),3.65+n()*.15,q.light,n()*.15)}for(let t of[{x:-.95,z:1,w:.8,h:.55,d:.55,c:[.42,.03,.06],rib:[.95,.72,.3]},{x:.25,z:1.35,w:.62,h:.42,d:.5,c:[.62,.58,.5],rib:[.55,.05,.1]},{x:1.05,z:.85,w:.7,h:.66,d:.6,c:[.05,.22,.13],rib:[.95,.72,.3]}]){let a=2+t.x*.1,o=(e,t)=>Math.abs(e-.5)*t<.05;for(let r=0;r<i(Math.round(900*t.w*t.h));r++){let r=n(),i=n();e.put([t.x+(r-.5)*t.w,i*t.h,t.z+t.d/2],o(r,t.w)?G(t.rib,.7):G(t.c,.55+.15*n()),a)}for(let r=0;r<i(Math.round(700*t.w*t.d));r++){let r=n(),i=n();e.put([t.x+(r-.5)*t.w,t.h,t.z+(i-.5)*t.d],o(r,t.w)||o(i,t.d)?G(t.rib,.9):G(t.c,.8+.15*n()),a+.1)}for(let r=0;r<i(Math.round(600*t.h*t.d));r++){let r=n(),i=n();e.put([t.x+t.w/2,r*t.h,t.z+(i-.5)*t.d],G(t.c,.32),a)}for(let n of[-1,1])for(let o=0;o<i(60);o++){let i=r(0,H);e.put([t.x+n*(.08+.07*Math.cos(i)),t.h+.06+.06*Math.sin(i),t.z],G(t.rib,1),a+.3)}}return e.done({width:2*o,height:7.15})})(),hearth:(()=>{let e=X(),t=1.7,a=1.02,l=1.72,u=2.55;for(let n=0;n<i(2600);n++){let n=r(-1.7,t),i=r(0,u);if(Math.abs(n)<a&&i<l)continue;let o=Math.floor(i/.16),s=(n+o%2*.18)/.36;if(i-o*.16<.03||s-Math.floor(s)<.08)continue;let c=.75+.45*K(Math.floor(s)*12.9+o*78.2),d=Math.exp(-Math.max(0,Math.hypot(n/1.4,(i-.6)/1.6)-.55)*2.4);e.put([n,i,0],G([.24,.075,.04],c*(.3+.8*d)),1+i/u*.8+r(0,.1))}let d=(t,r,a,c,l)=>o(e,s(t,r,a,c),.07,i(Math.round(110*Math.hypot(a-t,c-r))),()=>G(l,.8+.3*n()),e=>1+U(r,c,e)*.3,.02),f=[.5,.36,.24],p=[.75,.3,.08];d(-1.7,0,-1.7,u,f),d(t,0,t,u,f),d(-1.02,0,-1.02,l,p),d(a,0,a,l,p),d(-1.02,l,a,l,p);for(let t=0;t<i(1500);t++){let t=r(-1.02,a),n=r(0,l),i=Math.exp(-((t/.7)**2)-((n-.55)/.8)**2);e.put([t*.9,n,-.55],G([.3,.07,.015],.15+.9*i),1.4)}for(let t=0;t<i(1800);t++){let t=r(-1.98,1.98),i=r(u,2.75),a=i>2.71;e.put([t,i,.18],G([.5,.42,.33],a?.75:.42+.08*n()),1.9+n()*.15)}for(let t=0;t<i(900);t++){let t=r(-1.7-.15,1.8499999999999999),n=r(0,.75),i=Math.exp(-((t/1.1)**2)-(n/.8)**2);e.put([t,.02,n],G([.32,.26,.2],.25+.55*i),1)}for(let[t,a,o,s,c]of[[-.6,.2,.5,.14,-.12],[-.45,.16,.65,.16,.12],[-.25,.36,.35,.4,.05]])for(let l=0;l<i(420);l++){let i=n(),l=r(-.2,Math.PI+.2),u=[U(t,o,i),U(a,s,i)+Math.sin(l)*.09,-.28+c+Math.cos(l)*.09],d=Math.sin(l)>.6&&n()<.18;e.put(u,d?[1.8,.42,.06]:G([.16,.07,.03],.5+.5*n()),d?2.9+r(0,.4):1.2,d?q.light:q.still,n())}for(let t=0;t<9;t++){let n=U(-.62,.62,t/8)+r(-.05,.05),a=.62+.75*Math.exp(-((n/.42)**2))*r(.8,1.1);c(e,[n,.36,-.3+r(-.08,.08)],a,i(150),2.9+Math.abs(n)*.3)}let m=[[.5,.03,.06],[.05,.25,.12],[.7,.64,.55]];[-1.12,0,1.12].forEach((t,a)=>{let o=2.53;for(let s=0;s<i(900);s++){let i=n()<.62,s=i?r(-.17,.17):r(-.17,.32),c=i?r(1.7499999999999998,2.4099999999999997):r(1.5099999999999998,1.8099999999999998);if(!i&&Math.hypot((s-.06)/.27,(c-1.6599999999999997)/.16)>1)continue;let l=m[a];a===2&&Math.floor((c-o)/.11)%2==0&&(l=[.5,.04,.07]),e.put([t+s,c,.25],G(l,.42+.35*(.5+s)),2.2+a*.1)}for(let n=0;n<i(260);n++)e.put([t+r(-.2,.2),r(2.36,o)+r(-.02,.02),.27],G([.85,.85,.82],r(.5,.7)),2.3+a*.1)});for(let[t,n]of[[-1.62,.52],[-1.38,.36],[1.5,.44]]){for(let a=0;a<i(110);a++){let i=r(-.4,Math.PI+.4);e.put([t+Math.cos(i)*.07,2.75+r(0,n),.12+Math.sin(i)*.07],G([.82,.74,.6],.35+.45*Math.max(0,Math.cos(i-1.2))),2)}c(e,[t,2.77+n,.12],.16,i(36),3.1)}for(let t=0;t<i(900);t++){let t=r(-1.2,1.2),i=2.75+Math.abs(r(-.12,.12))*(1-Math.abs(t)/1.4),a=n()<.06;e.put([t,i+r(0,.06),.1+r(-.08,.1)],a?[.7,.05,.06]:G([.05,.19,.08],.6+.6*n()),2.1)}let h=[0,3.8];for(let t=0;t<i(2e3);t++){let t=r(0,H),i=.5+r(-.13,.13),a=n()<.05;e.put([h[0]+Math.cos(t)*i,h[1]+Math.sin(t)*i,.08+r(0,.06)],a?[.75,.05,.06]:G([.04,.17,.07],.55+.7*n()*(i>.5?1.2:.8)),2.3+t*.05)}for(let t=0;t<i(14);t++){let i=t/14*H+.2;for(let a=0;a<4;a++)e.put([h[0]+Math.cos(i)*.52+r(-.02,.02),h[1]+Math.sin(i)*.52+r(-.02,.02),.16],Y[t%3],3.3+t*.03,q.light,n())}for(let t of[-1,1]){for(let a=0;a<i(220);a++){let i=r(0,H),a=Math.sqrt(n());e.put([h[0]+t*(.13+.12*Math.cos(i)*a),h[1]-.52+.09*Math.sin(i)*a,.2],G([.62,.04,.07],.6+.4*a),2.6)}for(let r=0;r<i(90);r++){let r=n();e.put([h[0]+t*(.04+.12*r),h[1]-.56-.38*r,.2],G([.55,.04,.06],.7),2.7)}}return e.done({width:4,height:h[1]+.7})})(),garland:(()=>{let e=X(),t=.75,a=[t,.4,t],o=Array.from({length:4},(e,t)=>-5+10*t/3),s=e=>{let t=re(Math.floor((e+5)/10*3),0,2),n=o[t],r=o[t+1],i=(e-n)/(r-n);return-a[t]*4*i*(1-i)};for(let t=0;t<i(5200);t++){let t=r(-5.2,5.2),i=s(re(t,-5,5)),a=n()**.6*.2,o=r(0,H),c=G(W([.025,.1,.05],[.07,.22,.1],a/.2),.7+.6*n());e.put([t,i+Math.sin(o)*a,Math.cos(o)*a],n()<.04?[.7,.05,.06]:c,1.4+(t+5)/10*.8)}for(let t=-4.84;t<5;t+=.32){let a=Y[Math.floor(n()*Y.length)],o=n();for(let n=0;n<i(6);n++)e.put([t+r(-.03,.03),s(t)-.12+r(-.04,.02),.2],a,2.5+(t+5)/10*.9,q.light,o)}for(let t of o)for(let a of[-1,1]){for(let o=0;o<i(160);o++){let i=r(0,H),o=Math.sqrt(n());e.put([t+a*(.15+.13*Math.cos(i)*o),-.05+.1*Math.sin(i)*o,.25],G([.62,.04,.07],.55+.45*o),2.2)}for(let r=0;r<i(70);r++){let r=n();e.put([t+a*(.04+.1*r),-.1-.4*r,.25],G([.55,.04,.06],.7),2.3)}}return e.done({width:10,height:1.55,sag:.95})})(),table:(()=>{let e=X(),t=-2.15,a=1.95,o=1.1,s=-4.2;for(let s=0;s<i(4200);s++){let i=r(0,H),s=Math.sqrt(n()),c=Math.cos(i)*s*a,l=Math.sin(i)*s*o+.1,u=.8+.2*Math.sin(c*9+Math.sin(l*3)*2),d=.5+.6*Math.exp(-(((Math.abs(c)-1.3)/.55)**2)-((l-.6)/.5)**2);e.put([c,t,l],G([.24,.12,.05],.35*u*d),.5+s*.4)}for(let n=0;n<i(1500);n++){let n=r(.05,Math.PI-.05);e.put([Math.cos(n)*a,t-r(0,.14),Math.sin(n)*o+.1],G([.36,.19,.08],.55+.3*Math.sin(n)),.6)}for(let t=0;t<i(700);t++){let t=r(s,-2.29),n=r(-.2,Math.PI+.2),i=.22+.3*re((-3.7-t)/.5,0,1)**2;e.put([Math.cos(n)*i,t,Math.sin(n)*i],G([.2,.1,.045],.3+.3*Math.max(0,Math.cos(n-1.3))),.45)}for(let n of[-1.4,1.4]){for(let a=0;a<i(60);a++){let i=r(0,H);e.put([n+Math.cos(i)*.11,t+r(0,.07),.6+Math.sin(i)*.11],G([.8,.78,.75],.5),1)}c(e,[n,-2.07,.6],.13,i(32),3)}for(let t=0;t<i(40);t++){let a=t/40*H,o=1+.15*Math.sin(a*3),s=[Math.cos(a)*o*.95,-2.12,Math.sin(a)*o*.55+.12];for(let a=0;a<i(2);a++)e.put(ie(s,[r(-.02,.02),0,r(-.02,.02)]),[2.2,1.45,.62],3.2+t*.014,q.light,n())}l(e,[-.85,-2.03,.75],.12,[.85,.58,.16],1.6),l(e,[.95,-2.05,.8],.1,[.62,.04,.07],1.6);let u={cx:0,cz:.3,rx:2.9,rz:2.1},d=(t,r,a=null)=>{let o=i(Math.round(520*t));for(let i=0;i<o;i++){let s=i/o*H,c=a?t+a(s):t;e.put([u.cx+Math.cos(s)*u.rx*c,-4.180000000000001,u.cz+Math.sin(s)*u.rz*c],G(r,.9+.2*n()),.55+.25*c)}},f=e=>1-4*Math.abs(e-Math.floor(e)-.5);return d(1,[.62,.42,.12]),d(.955,[.5,.05,.06]),d(.865,[.08,.34,.12],e=>.045*f(e/H*36)),d(.775,[.5,.05,.06]),d(.5,[.06,.22,.08]),e.done({floor:s,top:t,rx:a,front:1.2000000000000002,rug:u})})(),built:J}}function oe({halfW:e,floor:t,ceil:n,back:r,near:i,eye:a,hole:o=null,rug:s=null,seed:c=3,density:l=1}){let u=X(),d=x(c),f=e=>Math.max(2,Math.round(e*l)),p=a-r,m=Math.max(1,a-i),h=e=>a-1/U(1/p,1/m,e),g=e=>.05+.75*e,_=[.24,.12,.05],v=[.34,.19,.08],y=e=>G(e,.9+.2*d()),b=(e,t,n,r)=>{for(let i=0;i<n;i++){let a=(i+.5)/n,o=h(a);u.put([e,t,o],y(r),g(a))}},S=(t,n,i,a,s)=>{for(let c=0;c<i;c++){let l=-e+2*e*(c+.5)/i;n===r&&o&&Math.abs(l)<o.hx&&t>o.y0&&t<o.y1||u.put([l,t,n],y(a),s)}},C=n-t,w=o?t+.55*(o.y0-t):t+.3*C,T=2*e,E=Math.max(6,Math.round(T/.8));for(let n=1;n<E;n++){let r=-e+T*n/E,i=f(200);for(let e=0;e<i;e++){let n=(e+.5)/i,a=h(n);s&&((r-s.cx)/s.rx)**2+((a-s.cz)/s.rz)**2<1.1||u.put([r,t,a],y(G(_,U(1,.45,n))),g(n))}}let D=o?[[-e,-o.hx],[o.hx,e]]:[[-e,e]],O=[.15,.09,.035];for(let[e,i]of D){let a=i-e;if(a<.35)continue;let o=Math.max(1,Math.round(a/1.3)),s=t+.4,c=w-.18;for(let t=0;t<o;t++){let n=e+a*t/o+.14,i=e+a*(t+1)/o-.14;if(i-n<.2||c-s<.2)continue;let l=2*(i-n+c-s),d=f(l*26);for(let e=0;e<d;e++){let t=(e+.5)/d*l,a,o;t<i-n?[a,o]=[n+t,s]:(t-=i-n)<c-s?[a,o]=[i,s+t]:(t-=c-s)<i-n?[a,o]=[i-t,c]:[a,o]=[n,c-(t-(i-n))],u.put([a,o,r],y(G(v,.6)),.15)}}let l=n-.1,p=w+.12;for(let t of[1,-1])for(let n=-12;n<=12;n++){let a=f(60);for(let o=0;o<a;o++){let s=U(p,l,(o+.5)/a),c=(e+i)/2+n*.9+t*(s-p)*.8;c<=e+.05||c>=i-.05||u.put([c,s,r],y(O),.2)}}let m=Math.min(4,Math.max(1,Math.round(a/1.8)));for(let t=0;t<m;t++){let n=e+a*(t+.5)/m,i=(l-p)*(.55+.4*d()),o=Math.max(3,Math.round(i/.42));for(let e=0;e<o;e++){let a=l-i*e/(o-1),s=n+.06*Math.sin(a*2.4+t*1.7),c=Y[Math.floor(d()*Y.length)],p=1.2+.12*e+.2*d(),m=d();for(let e=0;e<f(8);e++)u.put([s+(d()-.5)*.11,a+(d()-.5)*.11,r+.05],G(c,1.25),p,q.light,m)}let s=f(i*26);for(let e=0;e<s;e++){let a=l-i*(e+.5)/s;u.put([n+.06*Math.sin(a*2.4+t*1.7),a,r+.04],[.07,.1,.05],.4)}}}for(let i of[t,t+.22,w,n]){let n=i===t?_:v;S(i,r,f(T*24),n,.05);for(let t of[-1,1])b(t*e,i,f(160),n)}for(let i of[-1,1]){let a=f(C*18);for(let o=0;o<a;o++)u.put([i*e,U(t,n,(o+.5)/a),r],y(v),.1)}for(let e of[.18,.42,.7])S(n,h(e),f(T*18),v,g(e));return u.done({halfW:e,floor:t,ceil:n,back:r,near:i,rail:w})}var se=[[`Liebe Sila, höre zu,`,`ein herzensguter Mensch bist du,`,`Das sagt man dir nicht jeden Tag,`,`Und trotzdem für andre da.`],[`Du liest die Bücher Seit’ für Seit’,`,`doch Filme? Lücken weit und breit,`,`Und Süßkartoffeln, goldbraun und frisch,`,`kommen als Pommes auf den Tisch.`],[`Dein Bett ist voll mit Kuscheltieren,`,`die jeden freien Platz blockieren,`,`Doch Liebling deiner Kuschelgala,`,`bleibt nur einer, dein Koala.`],[`Mit Mathe, da hapert’s,`,`und manche Rechnung fängst du zweimal an.`,`Doch Geld gibst du gern aus…`],[`Und klopft der Grinch an deine Tür,`,`klaut er dir nichts, er bleibt bei dir,`,`Sein Herz, sonst viel zu eng und klein,`,`wächst neben dir ganz von allein.`],[`Drum sag ich’s heut mal ohne Scherz,`,`Ich dank dir für dein großes Herz,`,`Was du so tust, ich staune jedes Mal,`,`Du bist als Mensch einfach genial.`,`O Sila, bleib so, wie du bist,`,`weil’s mit dir einfach schöner ist.`]],ce=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function le(e,t,n,r,i,a){let o=``;for(let s=0;s<i*2;s++){let c=s/(i*2)*Math.PI*2,l=s%2?1+a:1;o+=`${s?`L`:`M`}${(e+Math.cos(c)*n*l).toFixed(1)} ${(t+Math.sin(c)*r*l).toFixed(1)}`}return`${o}Z`}var Z=`<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <path d="${le(50,62,31,29,22,.09)}" fill="#6fae2f"/>
  <ellipse cx="50" cy="63" rx="29" ry="27" fill="#8cc63f"/>
  <ellipse cx="50" cy="76" rx="20" ry="11" fill="#7bb535"/>
  <path d="M22 42 C26 22 44 9 66 11 C77 12 85 18 89 27 C81 24 75 27 72 34 L78 42 Z" fill="#d1312f"/>
  <circle cx="89" cy="28" r="7" fill="#fffaf0"/>
  <rect x="17" y="36" width="66" height="11" rx="5.5" fill="#fffaf0"/>
  <path d="M25 50 Q34 49 45 56" stroke="#33500f" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <path d="M55 55 Q66 46 77 44" stroke="#33500f" stroke-width="4.5" fill="none" stroke-linecap="round"/>
  <ellipse cx="37" cy="60" rx="7" ry="4.6" fill="#f4e04a"/>
  <ellipse cx="64" cy="58" rx="7" ry="5" fill="#f4e04a"/>
  <circle cx="39" cy="60.5" r="2.6" fill="#b3261e"/>
  <circle cx="66" cy="58.5" r="2.6" fill="#b3261e"/>
  <path d="M29.5 58 Q37 54 44.5 59 L44.5 55 L29.5 55 Z" fill="#8cc63f"/>
  <path d="M47 66 Q50 69 53 66" stroke="#33500f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M30 73 Q50 88 72 70 Q74 67 77 68" stroke="#2c450c" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M69 74 Q72 77 75 76" stroke="#2c450c" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`,ue=[`....RRRR..WW.`,`...RRRRRRRWW.`,`..RRRRRRRR...`,`.WWWWWWWWWWW.`,`gGGGGGGGGGGGg`,`gDDGGGGGGDDDg`,`gYYrGGGGYYrGg`,`gGGGGGDGGGGGg`,`gDGGGGGGGGDDg`,`gGDDDDDDDDDGg`,`.gGGGGGGGGGg.`,`..g.g.g.g.g..`],de=[`...RRRRWW`,`..RRRRR..`,`.WWWWWWW.`,`gDDGGGDDg`,`gYrGGGrYg`,`gGGGGGGGg`,`gGDDDDDGg`,`.gGGGGGg.`],fe={R:[`#d8332f`,`#`],W:[`#fffaf0`,`@`],G:[`#8cc63f`,`#`],g:[`#5f9a2a`,`%`],D:[`#000`,null],Y:[`#f6e24a`,`@`],r:[`#e0403a`,`o`]},pe=`#93cc4a`,me=`#4f8c2a`,Q=`#1d3a12`,$=`#fbf3df`,he=`#c9b48c`,ge=`#e0403a`,_e=`#fff6e8`,ve=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function ye(e,t){let n=Math.round(t*.62);return{ew:e,eh:t,up:n,w:e+2,h:t+n+2}}function be(e,{ew:t,eh:n,up:r},i=!1){let a=r+1,o=t-1,s=n-1,c=Math.floor(o/2),l=(t,n,r,i=null)=>{e.clearRect(1+t,a+n,1,1),e.globalAlpha=i?w(i):1,e.fillStyle=r,e.fillRect(1+t,a+n,1,1)},u=e=>e>>1&1?_e:ge,d=e=>{for(let e=0;e<=s;e++)for(let t=0;t<=o;t++)l(t,e,ve(t,e)<.08?Q:`#000`,ve(t,e)<.08?`.`:null);for(let t=1;t<o;t++)l(t,e,pe,`_`),l(t,s,pe,`_`);for(let t=e+1;t<=s;t++)l(0,t,pe,`|`),l(o,t,pe,`|`);for(let e=0;e<Math.round(n*.3);e++)l(1+e,s-e,me,`/`),l(o-1-e,s-e,me,`\\`)};if(!i){d(0);let e=n>=18?ue:de,t=e[0].length,r=e.length,i=Math.min(c,s-2);for(let e=1;e<=i;e++)l(e,e,u(e),`\\`),l(o-e,e,u(e),`/`);let a=c-Math.floor(t/2),f=i-r+1;e.forEach((e,t)=>[...e].forEach((e,n)=>fe[e]&&l(a+n,f+t,...fe[e])));return}for(let e=0;e<r-1;e++){for(let t=e+1;t<o-e;t++)l(t,-1-e,`#000`);l(e,-1-e,u(e),`/`),l(o-e,-1-e,u(e),`\\`)}let f=Math.max(9,Math.round(t*.56)),p=c-Math.floor(f/2),m=p+f-1,h=1-r;for(let e=h;e<0;e++){for(let t=p+1;t<m;t++)l(t,e,`#000`);l(p,e,$,`|`),l(m,e,$,`|`)}for(let e=p+1;e<m;e++)l(e,h-1,$,`_`);for(let e=h+1;e<-1;e+=2){let t=f-5-Math.floor(ve(e,3)*5);for(let n=p+2;n<p+2+t;n++)l(n,e,he,`~`)}d(-1);for(let e=0;e<Math.round(n*.3);e++)l(1+e,e,me,`\\`),l(o-1-e,e,me,`/`)}function xe(e,{name:t=`Sila`,onOpen:n=null,onClose:r=null}={}){let i=document.createElement(`button`);i.type=`button`,i.className=`ax-env`,i.setAttribute(`aria-label`,`Ein Brief für ${t} — öffnen`);let a=document.createElement(`div`);a.className=`ax-letter`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-label`,`Ein Brief für ${t}`);let o=0,s=se.map(e=>`<p class="ax-st">${e.map(e=>`<span class="ax-ln" style="--i:${o++}">${ce(e)}</span>`).join(``)}</p>`).join(``);a.innerHTML=`
    <div class="ax-paper">
      <button class="ax-close" type="button" aria-label="Brief schließen">×</button>
      <h2 class="ax-to">Für ${ce(t)}<span class="ax-grump">${Z}</span></h2>
      ${s}
    </div>`,e.append(i,a);let c=()=>{i.classList.add(`is-open`),setTimeout(()=>{a.classList.add(`on`),a.querySelector(`.ax-close`).focus({preventScroll:!0}),n==null||n()},650)},l=()=>{a.classList.remove(`on`),i.classList.remove(`is-open`),i.focus({preventScroll:!0}),r==null||r()};return i.addEventListener(`click`,c),a.addEventListener(`click`,e=>{(e.target===a||e.target.closest(`.ax-close`))&&l()}),addEventListener(`keydown`,e=>{e.key===`Escape`&&a.classList.contains(`on`)&&l()}),{env:i,show(e){i.classList.toggle(`on`,e)},get isOpen(){return a.classList.contains(`on`)},get envelopeOpen(){return i.classList.contains(`is-open`)},open:c,close:l}}var Se=`
attribute vec3 pcol;
attribute float t0;
attribute float glint;
uniform float uTime;
uniform float uPx;
uniform vec3 uLight;
uniform float uDist;
uniform float uTapB;  // when a finger touched the bouquet (its clock)
uniform vec3 uTapAt;  // … and where (its own space)
uniform vec4 uHaloB;  // her name on screen (as in ROOM_VERT): a bloom right under it steps back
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
  // (a phone held sideways: the top lily reaches up between the words)
  vec2 ndc = gl_Position.xy / gl_Position.w;
  vC *= mix(0.12, 1.0, smoothstep(0.75, 1.25, length((ndc - uHaloB.xy) / uHaloB.zw)));
  gl_PointSize = uPx;
}`,Ce=`
varying vec3 vC;
void main() { gl_FragColor = vec4(vC, 1.0); }`,we=`
attribute float t0;
uniform float uTime;
uniform float uSize;
void main() {
  if (uTime < t0) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize;
}`,Te=`
uniform vec3 uCol;
void main() { gl_FragColor = vec4(uCol, 1.0); }`,Ee=`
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
}`,De=2.4,Oe={panel:.03,compact:0,tall:-.06};async function ke(r=new URLSearchParams(location.search)){document.documentElement.classList.add(`art`);let i=(r.get(`to`)||`Sila`).trim().slice(0,24)||`Sila`,a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,g=r.has(`capture`),_=document.getElementById(`stage`),v=new e({canvas:_,antialias:!1,alpha:!1,powerPreference:`high-performance`});v.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),v.outputColorSpace=u,v.setClearColor(0,1);let b=(e,t)=>r.has(e)?Number(r.get(e)):t,x=A(v,{cellCss:b(`cell`,3),lo:b(`dlo`,.05),hi:b(`dhi`,1.5),gain:b(`dgain`,2),sat:b(`dsat`,1.15),glow:b(`dglow`,.1),words:{weight:900,gap:.16,apart:!0,fixed:!0,edge:!0},coarse:b(`coarse`,3)}),S=new y,C=new d(36,1,.1,120);C.position.set(0,.7,8.2),C.lookAt(0,.15,0);let w=ne({seed:b(`seed`,11),density:b(`density`,1)}),T=new l;T.setAttribute(`position`,new m(w.position,3)),T.setAttribute(`normal`,new m(w.normal,3)),T.setAttribute(`pcol`,new m(w.color,3)),T.setAttribute(`t0`,new m(w.t0,1)),T.setAttribute(`glint`,new m(w.glint,1));let E={uTime:{value:0},uPx:{value:2},uLight:{value:new h(-.45,.6,.66).normalize()},uDist:{value:10},uTapB:{value:-1e3},uTapAt:{value:new h},uHaloB:{value:new t(0,0,.001,.001)}},D=new p(T,new f({vertexShader:Se,fragmentShader:Ce,uniforms:E}));D.frustumCulled=!1;let O=new n;O.add(D),S.add(O);let k=new o(2,2,{minFilter:c,magFilter:c,depthBuffer:!1,generateMipmaps:!1}),j=new n,M=(e,t,n)=>new f({vertexShader:we,fragmentShader:Te,uniforms:{uTime:e,uSize:{value:t},uCol:{value:n}}}),N=new p(T,M(E.uTime,1,new h(1,1,1)));N.frustumCulled=!1,j.add(N);let P=new y;P.add(j),x.hero(k.texture);let F=ae({density:b(`rdensity`,1)}),I={uTime:{value:0},uPx:E.uPx,uMotion:{value:+!a},uDist:E.uDist,uMask:{value:k.texture},uMaskTx:{value:new s(.5,.5)},uHaloB:E.uHaloB},ee={window:2,tree:1,hearth:3,garland:4,table:5,shell:0},L={},R=e=>{let t=new l;t.setAttribute(`position`,new m(e.position,3)),t.setAttribute(`pcol`,new m(e.color,3));for(let n of[`t0`,`anim`,`seed`,`amp`])t.setAttribute(n,new m(e[n],1));return t},z=(e,t)=>{let n={...I,uFx:{value:ee[e]},uTap:{value:-1e3},uTapX:{value:0},uFlare:{value:0},uDrift:{value:0}};L[e]=new f({vertexShader:Ee,fragmentShader:Ce,uniforms:n});let r=new p(t,L[e]);return r.frustumCulled=!1,r},te=e=>{let t=new n;return t.add(z(e,R(F[e]))),S.add(t),t},B={window:te(`window`),tree:te(`tree`),hearth:te(`hearth`),garland:te(`garland`),table:te(`table`)},V=z(`shell`,new l);if(S.add(V),r.has(`only`)){let e=r.get(`only`).split(`,`);for(let t in B)B[t].visible=e.includes(t);O.visible=e.includes(`bouquet`),V.visible=e.includes(`shell`)}let H=document.getElementById(`app`),re=document.createElement(`div`);re.className=`ax-logo`,re.innerHTML=`LILY<span>.exe</span>`,H.appendChild(re);let U=xe(H,{name:i}),W=1,G=1,ie=!1,K=.6,q=.86,J={size:ye(35,21),col:0,row:0,open:null,amt:0},Y=new h,X=(e,t,n)=>{Y.set(t,n,.5).unproject(C).sub(C.position).normalize();let r=(e-C.position.z)/Y.z;return[C.position.x+Y.x*r,C.position.y+Y.y*r]},se=(e,t,n)=>{Y.set(t,n,.5).unproject(C).sub(C.position).normalize();let r=(e-C.position.y)/Y.y;return r>0?[C.position.x+Y.x*r,C.position.z+Y.z*r]:null},ce=(e,t)=>(C.setViewOffset(W,G,0,t*G,W,G),C.updateMatrixWorld(),{l:X(e,-1,0)[0],r:X(e,1,0)[0],b:X(e,0,-1)[1],t:X(e,0,1)[1]}),le=()=>{let e=document.getElementById(`stage-wrap`)||_.parentElement;W=Math.max(1,e.clientWidth||innerWidth),G=Math.max(1,e.clientHeight||innerHeight),v.setSize(W,G,!1),C.aspect=W/G,ie=G<560;let t=Math.tan(C.fov*Math.PI/360),n=Math.max(5.4/(2*t*(ie?.68:.58)),5.7/(2*t*C.aspect*(W>G?.5:.74)));C.position.set(0,.35+n*.14,n),C.lookAt(0,.35,0),E.uDist.value=C.position.length(),C.updateProjectionMatrix();let r=G>W,i=ie?Oe.compact:r?Oe.tall:Oe.panel,a=F.table.floor;{let e=-9.3,t=ce(e,i),n=F.window,a=X(e,0,1-2*(r?.43:.52))[1],o=(X(e,0,.85)[1]-a)/n.height,s=Math.max(o,Math.min(o*1.6,(t.r-t.l)*.5/n.width));B.window.position.set(0,a,e),B.window.scale.set(s,o,o)}{let e=r?1.9:-3.4,t=ce(e,i),n=F.tree,o=Math.min(1.35,Math.max(.4,(X(e,0,1-2*(r?.63:.33))[1]-a)/n.height));B.tree.position.set(Math.max(t.l+n.width*o*(r?.42:.52),-7.2),a,e),B.tree.scale.setScalar(o)}{let e=r?1.3:-3.8,t=ce(e,i),n=F.hearth,o=Math.min(1.3,Math.max(.4,(X(e,0,1-2*(r?.68:.42))[1]-a)/n.height));B.hearth.position.set(Math.min(t.r-n.width*o*.5,7.4),a,e),B.hearth.scale.setScalar(o)}{let e=-1.6,t=ce(e,i),n=F.garland,r=Math.min(1.2,Math.max(.65,(t.t-t.b)/13));B.garland.position.set((t.l+t.r)/2,t.t-(t.t-t.b)*.035,e),B.garland.scale.set((t.r-t.l)*1.04/n.width,r,r)}{var o;let e=-9.35,t=ce(e,i),n=F.window,s=Math.min(((o=se(a,0,-1))==null?void 0:o[1])??C.position.z-2,C.position.z-2),c={hx:n.width*B.window.scale.x/2,y0:B.window.position.y-.15,y1:B.window.position.y+n.height*B.window.scale.y},l=oe({halfW:Math.min(t.r,-t.l)*(r?.88:.82),floor:a,ceil:X(e,0,1-.07)[1],back:e,near:s,eye:C.position.z,hole:c,rug:F.table.rug,density:b(`rdensity`,1)});V.geometry.dispose(),V.geometry=R(l),V.userData={halfW:l.halfW,floor:a,ceil:l.ceil,back:e,near:s,rail:l.rail}}C.setViewOffset(W,G,0,i*G,W,G),x.resize(),k.setSize(Math.ceil(x.cols/2),Math.ceil(x.rows/2)),I.uMaskTx.value.set(1/k.width,1/k.height),K=ie?.32:r?.78:Math.min(.5,G*.4/W);let s=new h(0,B.garland.position.y-F.garland.sag*B.garland.scale.y,B.garland.position.z).project(C);q=Math.min(ie?.9:r?.88:.925,(s.y+1)/2-2/x.rows-K/5*.41*(W/G));{let e=new h(0,F.table.top,F.table.front).project(C),t=new h(F.table.rx,F.table.top,.1).project(C).x*.5*x.cols*2,n=Math.min(35,Math.max(17,Math.round(t*.3)*2+1)),r=J.size=ye(n,Math.round(n*.6)),i=W/x.cols,a=G/x.rows;J.col=Math.round((x.cols-r.w)/2),J.row=Math.round((e.y+1)/2*x.rows)-1,J.open=null;let o=_.getBoundingClientRect();Object.assign(U.env.style,{left:`${o.left+(J.col+1)*i}px`,top:`${o.top+G-(J.row+1+r.eh)*a}px`,width:`${r.ew*i}px`,height:`${r.eh*a}px`})}};le(),addEventListener(`resize`,le);let Z=new o(2,2,{generateMipmaps:!1}),ue=new Uint8Array(100),de=[[`bouquet`,D,E.uTime],...Object.keys(B).map(e=>[e,B[e].children[0],I.uTime])].map(([e,t,n],r)=>({k:e,obj:t,mat:M(n,2,new h((r+1)/255,0,0))})),fe=(e,t)=>{(Z.width!==k.width||Z.height!==k.height)&&Z.setSize(k.width,k.height);let n=de.map(e=>e.obj.material);de.forEach(e=>e.obj.material=e.mat);let r=V.visible;V.visible=!1,v.setRenderTarget(Z),v.render(S,C),V.visible=r;let i=Z.width,a=Z.height,o=Math.min(Math.max(0,Math.round(e*i)-2),i-5),s=Math.min(Math.max(0,Math.round(t*a)-2),a-5);v.readRenderTargetPixels(Z,o,s,5,5,ue),v.setRenderTarget(null),de.forEach((e,t)=>e.obj.material=n[t]);let c=null,l=1/0;for(let e=0;e<25;e++){let t=ue[e*4],n=(e%5-2)**2+(Math.floor(e/5)-2)**2;if(t&&n<l){var u;l=n,c=((u=de[t-1])==null?void 0:u.k)??null}}return c},pe=new h,me=(e,t)=>{let n=_.getBoundingClientRect(),r=(e-n.left)/n.width,i=1-(t-n.top)/n.height,a=fe(r,i);if(!a)return null;if(a===`bouquet`){let[e,t]=X(.3,r*2-1,i*2-1);E.uTapAt.value.copy(O.worldToLocal(pe.set(e,t,.3))),E.uTapB.value=E.uTime.value}else{let e=L[a].uniforms,t=B[a].position.z,[n,o]=X(t,r*2-1,i*2-1);e.uTapX.value=B[a].worldToLocal(pe.set(n,o,t)).x,e.uTap.value=I.uTime.value,e.uFlare.value=1}return a},Q={yaw:0,vel:0,drag:null};_.addEventListener(`pointerdown`,e=>{e.isPrimary&&(Q.drag={x:e.clientX,x0:e.clientX,y0:e.clientY,t0:e.timeStamp})}),addEventListener(`pointermove`,e=>{if(!Q.drag||!e.isPrimary)return;let t=e.clientX-Q.drag.x;Q.drag.x=e.clientX,Q.yaw+=t*.008,Q.vel=t*.008}),addEventListener(`pointerup`,e=>{let t=Q.drag;Q.drag=null,t&&e.isPrimary&&e.timeStamp-t.t0<400&&Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<12&&me(e.clientX,e.clientY)}),addEventListener(`pointercancel`,()=>Q.drag=null);let $=0,he=0,ge=!1,_e=!1,ve=e=>{$+=e,I.uTime.value=a?Math.max($,F.built+1):$,E.uTime.value=a?Math.max($-De,w.built):$-De,Q.drag||(Q.yaw+=Q.vel,Q.vel*=.94,Q.yaw*=.995),O.rotation.y=(a?0:.42*Math.sin($*.21))+Q.yaw,O.rotation.x=.06+(a?0:.03*Math.sin($*.17));let t=E.uTime.value>w.built-.3;he+=(+!!t-he)*Math.min(1,e*.9),x.words(`Für ${i}`,.5,q,K,he),I.uHaloB.value.set(0,2*q-1,K*1.08*Math.max(he,.001),K/5*(W/G)*1.7*Math.max(he,.001)),!ge&&E.uTime.value>w.built+1.6&&(ge=!0,U.show(!0)),U.envelopeOpen!==J.open&&(J.open=U.envelopeOpen,x.picture(J.size.w,J.size.h,e=>be(e,J.size,J.open))),J.amt=ge?a?1:Math.min(1,J.amt+e/1.4):0,x.place(J.col,J.row,J.amt,.9*(a?1:1+.1*Math.sin($*1.7))),!_e&&he>.6&&(_e=!0,a||(L.tree.uniforms.uTap.value=I.uTime.value,L.garland.uniforms.uTap.value=I.uTime.value+1.4,L.garland.uniforms.uTapX.value=0));for(let t in L){let n=L[t].uniforms;n.uFlare.value<=0||(a||(n.uDrift.value+=e*2.4*n.uFlare.value),n.uFlare.value=Math.max(0,n.uFlare.value*Math.exp(-e*.55)-e*.01))}j.quaternion.copy(O.quaternion),j.visible=O.visible,v.setRenderTarget(k),v.render(P,C),v.setRenderTarget(null),x.render(S,C,$)},ke=performance.now(),Ae=e=>{requestAnimationFrame(Ae);let t=(e-ke)/1e3;ke=e,t>.25&&(t=1/60),ve(Math.max(0,t))};g?ve(0):requestAnimationFrame(Ae),(r.has(`debug`)||navigator.webdriver)&&(window.__ART={renderer:v,scene:S,camera:C,dots:x,letter:U,B:w,room:F,set:B,shell:V,envelope:J,bouquetDelay:De,turn:O,touch:me,pick:fe,get clock(){return $},get name(){return{y:q,w:K}},advance(e=1,t=1/30){for(let n=0;n<e;n++)ve(t)}})}export{ke as startArt};