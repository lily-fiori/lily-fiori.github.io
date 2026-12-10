import{r as e}from"./three.module-DYqIWEFM.js";import{F as t,Fn as n,H as r,I as i,J as a,Mn as o,Nn as s,V as c,a as l,ct as u,dn as d,dt as f,fn as p,i as m,jn as h,ln as g,lt as _,mn as v,nt as y,pn as b,pt as x,s as S,st as C}from"./three.core-Chf8gLPs.js";import{c as w}from"./index-CWHOh8QI.js";var T=[`·`,`.`,`:`,`•`,`-`,`=`,`+`,`*`,`o`,`x`,`%`,`O`,`0`,`8`,`#`,`@`],E=[`/`,`\\`,`|`,`_`,`~`,`.`,`'`,`-`,`#`,`@`,`%`,`O`,`o`,`*`,`=`];function D(e){let t=E.indexOf(e);return t<0?1:(128+t)/255}function O(){let e=document.createElement(`canvas`);e.width=64*(T.length+E.length),e.height=64;let t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`600 45px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`;let n=T.map(e=>{t.fillStyle=`#000`,t.fillRect(0,0,64,64),t.fillStyle=`#fff`,t.fillText(e,32,33.92);let n=t.getImageData(0,0,64,64).data,r=0;for(let e=0;e<n.length;e+=4)r+=n[e];return{g:e,s:r}}).sort((e,t)=>e.s-t.s);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`;let i=[...n.map(e=>e.g),...E];i.forEach((e,n)=>t.fillText(e,n*64+32,33.92));let a=new S(e);return a.colorSpace=``,a.minFilter=r,a.magFilter=c,a.generateMipmaps=!0,{tex:a,n:T.length,all:i.length,order:n.map(e=>e.g).join(``)}}function k({weight:e=700,gap:t=.22,apart:n=!1}={}){let r=document.createElement(`canvas`);r.width=640,r.height=128;let i=r.getContext(`2d`),a=new S(r);a.colorSpace=``,a.minFilter=c,a.generateMipmaps=!1;let o=null;return{tex:a,aspect:r.width/r.height,set(s){if(s===o)return;o=s,i.fillStyle=`#000`,i.fillRect(0,0,r.width,r.height),i.fillStyle=`#fff`,i.textAlign=`left`,i.textBaseline=`middle`;let c=s.toUpperCase(),l=t=>`${e} ${t}px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`,u=92,d=e=>(i.font=l(e),[...c].reduce((n,r)=>n+i.measureText(r).width+e*t,-e*t));for(;d(u)>r.width*.94&&u>36;)u-=4;i.font=l(u);let f=(r.width-d(u))/2;if(!n){for(let e of c)i.fillText(e,f,r.height/2+u*.04),f+=i.measureText(e).width+u*t;a.needsUpdate=!0;return}i.textBaseline=`alphabetic`;let p=i.measureText(`H`).actualBoundingBoxAscent,m=Math.round(u*.22),h=Math.round(u*.18),g=Math.round((r.height+p+h+m)/2);for(let e of c){let[n,...r]=e.normalize(`NFD`);i.fillText(n,f,g);let a=i.measureText(n).width;if(r.includes(`̈`))for(let e of[.3,.7])i.fillRect(Math.round(f+a*e-m/2),g-p-h-m,m,m);f+=a+u*t}a.needsUpdate=!0}}}function ee(){let e=document.createElement(`canvas`);e.width=e.height=1;let t=e.getContext(`2d`),n=()=>{let t=new S(e);return t.colorSpace=``,t.minFilter=t.magFilter=y,t.generateMipmaps=!1,t},r={canvas:e,ctx:t,tex:n(),size(t,i){return e.width===t&&e.height===i?!1:(e.width=t,e.height=i,r.tex.dispose(),r.tex=n(),!0)}};return r}var te=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,ne=`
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
  float tm = 0.0, dark = 0.0;
  if (uTextAmt > 0.0) {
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
  if (uSpriteAmt > 0.0) {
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
  vec3 col = hue * (0.08 + uGain * v);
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
}`;function re(e,{cellCss:t=4.2,lo:l=.24,hi:u=1.05,gain:m=1.6,sat:g=1.25,glow:_=.22,words:v={}}={}){let y=O(),b=k(v),x=ee(),S=new n(2,2,{type:i,minFilter:r,magFilter:c,generateMipmaps:!0,depthBuffer:!0}),w=new p({vertexShader:te,fragmentShader:ne,uniforms:{uScene:{value:S.texture},uAtlas:{value:y.tex},uGrid:{value:new h(1,1)},uN:{value:y.n},uAll:{value:y.all},uExpo:{value:e.toneMappingExposure},uTime:{value:0},uLo:{value:l},uHi:{value:u},uGain:{value:m},uSat:{value:g},uGlow:{value:_},uText:{value:b.tex},uTextRect:{value:new s(0,0,1,1)},uTextAmt:{value:0},uTextCol:{value:new o(1.9,1.45,.82)},uTextFix:{value:+!!v.fixed},uTextEdge:{value:+!!v.edge},uSprite:{value:x.tex},uSpriteRect:{value:new s(0,0,1,1)},uSpriteAmt:{value:0},uSpriteGain:{value:1}},depthTest:!1,depthWrite:!1}),T=new a(new f(2,2),w);T.frustumCulled=!1;let E=new d;E.add(T);let D=new C(-1,1,1,-1,0,1),re=new h,A={on:!0,cellCss:t,cols:1,rows:1,order:y.order,resize(){e.getSize(re),A.cols=Math.max(24,Math.round(re.x/t)),A.rows=Math.max(24,Math.round(re.y/t)),S.setSize(A.cols*2,A.rows*2),w.uniforms.uGrid.value.set(A.cols,A.rows)},words(e,t,n,r,i){b.set(e);let a=r/b.aspect*(re.x/Math.max(1,re.y));w.uniforms.uTextRect.value.set(t-r/2,n-a/2,r,a),w.uniforms.uTextAmt.value=i},picture(e,t,n){x.size(e,t)&&(w.uniforms.uSprite.value=x.tex),x.ctx.clearRect(0,0,e,t),n(x.ctx,e,t),x.tex.needsUpdate=!0},place(e,t,n,r=1){w.uniforms.uSpriteRect.value.set(e/A.cols,t/A.rows,x.canvas.width/A.cols,x.canvas.height/A.rows),w.uniforms.uSpriteAmt.value=n,w.uniforms.uSpriteGain.value=r},render(t,n,r=0){if(!A.on)return e.render(t,n);w.uniforms.uTime.value=r,w.uniforms.uExpo.value=e.toneMappingExposure,e.setRenderTarget(S),e.render(t,n),e.setRenderTarget(null),e.render(E,D)},dispose(){S.dispose(),w.dispose(),y.tex.dispose(),x.tex.dispose()}};return A}var A=Math.PI*2,j=(e,t,n)=>Math.max(t,Math.min(n,e)),M=(e,t,n)=>e+(t-e)*n,N=(e,t,n)=>{let r=j((n-e)/(t-e),0,1);return r*r*(3-2*r)},P=(e,t,n)=>[M(e[0],t[0],n),M(e[1],t[1],n),M(e[2],t[2],n)],F=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},ie=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],I=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],L=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function R(e){let t=F(ie(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));return[t,ie(e,t)]}var z={tiger:{edge:[1,.74,.34],heart:[1,.56,.16],deep:[.96,.36,.08],spot:[.24,.02,.03],throat:[.98,.8,.36],back:2.7,spots:.2,wide:!0},lollypop:{edge:[1,.97,.95],heart:[1,.95,.93],deep:[.95,.88,.86],spot:[.62,.04,.24],throat:[.7,.85,.42],tip:[1,.18,.5],back:2.35,spots:.08},citronella:{edge:[1,.96,.5],heart:[1,.86,.22],deep:[.96,.64,.1],spot:[.22,.06,.02],throat:[.86,.92,.42],back:2.6,spots:.18,wide:!0}},B={red:{base:[.4,.02,.06],body:[1.3,.3,.34],rim:[1.45,.82,.78]},blush:{base:[.6,.26,.34],body:[1.25,.82,.88],rim:[1.35,1.12,1.1]},ivory:{base:[.6,.5,.34],body:[1.2,1.08,.86],rim:[1.3,1.28,1.18]}},V={red:{petal:[1.4,.38,.26],edge:[1.45,.78,.58],eye:[.36,0,.05],column:[1.3,1.05,.8],pad:[.9,.02,.1]},pink:{petal:[1.35,.42,.95],edge:[1.4,.9,1.2],eye:[.38,0,.18],column:[1.3,1.1,1.15],pad:[1,.06,.3]}};function ae({seed:e=11,density:t=1}={}){let n=w(e),r=(e=0,t=1)=>e+(t-e)*n(),i=[],a=[],o=[],s=[],c=[],l=(e,t,n,r,l=0)=>{i.push(e[0],e[1],e[2]),a.push(t[0],t[1],t[2]),o.push(n[0],n[1],n[2]),s.push(r),c.push(l)},u=e=>Math.max(1,Math.round(e*t)),d=()=>F([r(-1,1),r(-1,1),r(-1,1)]),f=[0,-.85,0],p=(e,t)=>{let n=I(f,I(t,f,-1),.25);return r=>{let i=1-r;return[[0,1,2].map(a=>i*i*e[a]+2*i*r*n[a]+r*r*t[a]),F([0,1,2].map(a=>2*i*(n[a]-e[a])+2*r*(t[a]-n[a])))]}},m=(e,t,i,a,o,s)=>{let c=p(e,t),d=u(Math.round(260*Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])));for(let e=0;e<d;e++){let t=e/d,[u,f]=c(t),[p,m]=R(f),h=r(0,A),g=I(L(p,Math.cos(h)*i),m,Math.sin(h)*i);l(I(u,g),P(a,[.2,.36,.16],.25*n()),F(g),M(o,s,t))}return c},h=(e,t,i,a,o)=>{let s=z[a],c=F(t),[f,p]=R(c),m=r(0,A);for(let t=0;t<6;t++){let a=t%2==1,d=m+t*A/6,h=I(L(f,Math.cos(d)),p,Math.sin(d)),g=I(L(f,-Math.sin(d)),p,Math.cos(d)),_=i*(a?.96:1)*r(.94,1.06),v=i*(a?.2:.16),y=r(.42,.55),b=r(s.back-.15,s.back+.15),x=[[0,0]],S=.035*i,C=.02*i;for(let e=1;e<=48;e++){let t=e/48,n=y+(b-y)*t**1.6;S+=Math.sin(n)*_/48,C+=Math.cos(n)*_/48,x.push([S,C,n])}x[0]=[.035*i,.02*i,y];let w=e=>v*Math.sin(Math.PI*e**.72)**.8*(1-.12*e),T=r(0,A),E=u(a?1600:1350);for(let t=0;t<E;t++){let t=r(.02,1),a=r(-1,1);if(n()<.28&&(a=Math.sign(a||1)*r(.82,1)),n()>w(t)/v&&n()>.15)continue;let[u,d,f]=x[Math.min(48,Math.floor(t*48))],p=I(L(h,-Math.cos(f)),c,Math.sin(f)),m=w(t),_=.07*i*Math.sin(t*23+T+a*2)*Math.abs(a)**2.4*(.35+.65*t),y=.55*a*a*m,b=I(I(e,h,u),c,d);b=I(b,g,a*m),b=I(b,p,y+_);let S=Math.exp(-((a/.62)**2))*(1-.5*t*t),C=P(s.edge,P(s.heart,s.deep,j(1.2-t*1.6,0,1)*.8),S);t<.2&&(C=P(s.throat,C,t/.2)),s.tip&&(C=P(C,s.tip,N(.48,.92,t)*(.75+.25*S))),C=L(C,M(.42,1,t**.6)*M(.72,1,Math.abs(a)));let E=0;t>.1&&t<(s.wide?.74:.5)&&n()<s.spots*(s.wide?.8+.2*S:S)&&(C=s.spot,E=.012*i),E&&(b=I(b,p,E));let D=F(I(p,g,-a*.6));l(b,C,D,o+t*1.15+r(0,.18),+(Math.abs(a)>.9))}}for(let t=0;t<7;t++){let n=t===6,a=m+t*A/6+.5,s=I(L(f,Math.cos(a)),p,Math.sin(a)),h=i*(n?.98:.9)*r(.94,1.04),g=n?.1:.55,_=u(n?120:95),v=e;for(let t=0;t<_;t++){let r=t/_,i=I(I(e,c,h*r),s,h*g*r*r);l(i,n?[.72,.86,.6]:[.82,.9,.7],F(I(s,c)),o+.9+r*.5),v=i}let y=u(n?60:90);for(let e=0;e<y;e++){let e=d(),t=i*(n?.03:.025),u=n?1:2.2,m=I(L(f,-Math.sin(a)),p,Math.cos(a)),h=I(I(I(v,m,e[0]*t*u),c,e[1]*t),s,e[2]*t);l(h,n?[.55,.68,.3]:[.72,.26,.07],e,o+1.4+r(0,.2),+!n)}}},g=(e,t,i,a,o,s,c,d)=>{let f=u(Math.round(2200*(s*s-o*o)));for(let u=0;u<f;u++){let u=r(0,A),f=Math.sqrt(M(o*o,s*s,n()));l(I(I(e,t,-c),I(L(i,Math.cos(u)),a,Math.sin(u)),f),[0,0,0],t,d)}},_=(e,t,i,a,o)=>{let s=B[a],c=F(t),[d,f]=R(c),p=r(0,A),m=i*.62,h=(e,t)=>{let n=((e*1.5-(t-p)/A)%1+1)%1;return n<.34?[P(s.rim,s.body,N(.12,.34,n)),n<.1]:n<.58?[s.base,!1]:[P(s.base,s.body,N(.58,1,n)),!1]},_=u(Math.round(2600*(i/.55)**2));for(let t=0;t<_;t++){let t=Math.sqrt(n())*.9,a=r(0,A),u=I(L(d,Math.cos(a)),f,Math.sin(a)),p=I(I(e,c,i*.42*(1-t*t)**.7),u,t*m),[g,_]=h(t,a);t<.1&&(g=P(s.base,s.body,t*6)),l(p,g,F(I(c,u,t*.9)),o+t*1+r(0,.1),_&&n()<.2?1:0)}let v=u(Math.round(1100*(i/.55)**2));for(let t=0;t<v;t++){let t=r(0,A),a=.5+.5*Math.cos(5*(t-p*1.7)),u=1.02+.16*Math.sqrt(a),h=M(.86,u,Math.sqrt(n())),g=(h-.86)/(u-.86),_=I(L(d,Math.cos(t)),f,Math.sin(t)),v=I(I(e,c,i*(.1-.22*g*g)),_,h*m),y=g>.82?s.rim:P(s.base,s.body,N(0,.7,g)*.85);l(v,y,F(I(c,_,.6)),o+.9+g*.3+r(0,.1),0)}g(e,c,d,f,1.2*m,1.36*m,i*.12,o+.9)},v=(e,t,i,a,o)=>{let s=V[a],c=F(t),[f,p]=R(c),m=r(0,A),h=i*.44,_=e=>h*Math.max(0,Math.sin(Math.PI*e**1.25))**.8,v=e=>{let t=[],n=.02*i,r=0;for(let i=0;i<=40;i++){let a=M(.85,1.45,N(0,.5,i/40))+.2*N(.82,1,i/40);i&&(n+=Math.sin(a)*e/40,r+=Math.cos(a)*e/40),t.push([n,r,a])}return t},y=v(i),b=y[17][0];for(let t=0,a=u(Math.round(1400*(i/.68)**2));t<a;t++){let t=r(0,A),a=1+.16*Math.sin(t*5*3+m)*Math.sin(t*5+m*2),u=Math.sqrt(n()),d=u*b*a,h=y[Math.min(40,Math.round(d/y[40][0]*40))],g=I(L(f,Math.cos(t)),p,Math.sin(t));l(I(I(e,g,d),c,h[1]-.02*i),L(s.eye,M(.15,.6,u)),c,o+u*.4+r(0,.1))}for(let t=0;t<5;t++){let a=m+t*A/5,d=I(L(f,Math.cos(a)),p,Math.sin(a)),g=I(L(f,-Math.sin(a)),p,Math.cos(a)),y=v(i*r(.95,1.05)),b=r(0,A),x=u(2600);for(let a=0;a<x;a++){let a=r(.02,1),u=r(-1,1);n()<.22&&(u=Math.sign(u||1)*r(.85,1));let f=_(a);if(n()>f/h&&n()>.1)continue;let[p,m,v]=y[Math.min(40,Math.floor(a*40))],x=I(L(d,-Math.cos(v)),c,Math.sin(v)),S=.05*i*Math.sin(a*15+u*5+b)*Math.abs(u)**2*a,C=I(I(e,d,p),c,m);C=I(C,g,u*f),C=I(C,x,S+.07*i*u*a);let w=.42+.08*Math.sin(u*9+t*2.3)+.05*Math.sin(u*23+t),T;a<w?T=L(s.eye,M(.15,.6,a/w)):(T=P(s.petal,s.edge,.85*N(.65,1,a)+.15*Math.abs(u)**4),u<-.76?T=L(T,.25):Math.abs((u*2.5+20)%1-.5)<.05&&a<.85&&(T=L(T,.7))),l(C,T,F(I(x,g,-u*.4)),o+a*.9+r(0,.15),+(Math.abs(u)>.93&&n()<.25))}}let x=F(I(c,[0,1,0],.6)),S=i*1.4,C=t=>I(I(e,x,S*t),[0,1,0],.1*i*t*t),w=u(420);for(let e=0;e<w;e++)l(I(C(e/w),d(),.03*i*Math.cbrt(n())),L(s.column,1.2),c,o+.7+e/w*.5);for(let e=0;e<u(120);e++){let e=d();l(I(C(r(.5,.9)),e,i*r(.03,.07)),[1,.82,.32],e,o+1.2+r(0,.3),+(n()<.2))}let[T,E]=R(x);for(let e=0;e<5;e++){let t=e*A/5,a=I(I(C(1),T,Math.cos(t)*.06*i),E,Math.sin(t)*.06*i);for(let e=0;e<u(32);e++){let e=d();l(I(a,e,.042*i*Math.cbrt(n())),s.pad,e,o+1.4+r(0,.2),1)}}let D=y[40][0];g(e,c,f,p,+D,1.14*D,i*.1,o+.8)},y=(e,t,n,i,a)=>{let o=F(t),[s,c]=R(o),d=u(700);for(let t=0;t<d;t++){let t=r(0,1),u=n*.13*Math.sin(Math.PI*t**.55)**.9,d=r(0,A),f=1+.12*Math.cos(d*6),p=I(L(s,Math.cos(d)*u*f),c,Math.sin(d)*u*f),m=I(I(e,o,n*t),p);l(m,P([.42,.62,.3],a,j((t-.35)*1.4,0,1)),F(p),i+t*.6)}},b=[{p:[0,2.05,.5],kind:`lily`,v:`tiger`,size:1.2,t:2.6},{p:[-1.72,1.22,0],kind:`lily`,v:`lollypop`,size:1.05,t:3.1},{p:[1.72,1.28,0],kind:`lily`,v:`citronella`,size:1.05,t:3.5},{p:[-1.55,.4,0],kind:`rose`,v:`blush`,size:.58,t:3.9},{p:[1.55,.45,0],kind:`rose`,v:`red`,size:.58,t:3.7},{p:[0,.8,1],kind:`rose`,v:`red`,size:.66,t:3},{p:[-1.42,.04,.88],kind:`hibiscus`,v:`red`,size:.68,t:3.3},{p:[-.52,-.06,1.12],kind:`rose`,v:`blush`,size:.56,t:3.4},{p:[.54,-.08,1.1],kind:`rose`,v:`ivory`,size:.56,t:3.6},{p:[1.44,.1,.84],kind:`hibiscus`,v:`pink`,size:.68,t:3.8},{p:[-.95,2.42,-.2],kind:`bud`,size:.66,t:2.3},{p:[.92,2.56,-.25],kind:`bud`,size:.62,t:2.5}],x=[...b,...b.filter(e=>e.p[2]!==0).map(e=>({...e,p:[-e.p[0],e.p[1]+(e.kind===`lily`?.15:0),-e.p[2]],t:e.t+.2}))];for(let e of x){e.p=[e.p[0]+r(-.04,.04),e.p[1]+r(-.04,.04),e.p[2]];let t=F([e.p[0],0,e.p[2]]),n=+(e.kind===`lily`&&Math.abs(e.p[0])>1),i=e.p[2]===0&&e.kind!==`lily`?t:[0,0,Math.sign(e.p[2])],a=e.kind===`bud`?F(I([0,1,0],t,.25)):e.kind===`lily`?F(I(I([0,.55,0],t,.6+.7*n),i,.9)):F(I(I([0,e.kind===`rose`?.45:.3,0],t,.4),i,1));if(m(I(f,[r(-.08,.08),-1.25,r(-.08,.08)]),e.p,e.kind===`lily`?.028:.022,[.28,.52,.22],.6,2.2+(e.t-2.2)*.3),e.kind===`lily`)for(let n=0;n<2;n++){let n=r(.35,.65),i=P(f,e.p,n),a=F(I([r(-1,1),.6,r(-1,1)],t,.6)),[o]=R(a),s=u(170);for(let e=0;e<s;e++){let e=r(0,1),t=r(-1,1),s=.05*Math.sin(Math.PI*e);l(I(I(i,a,.42*e),o,t*s),[.22,.46,.2],F(ie(a,o)),1.6+n+e*.4)}}e.kind===`lily`?h(e.p,a,e.size,e.v,e.t):e.kind===`rose`?_(e.p,a,e.size,e.v,e.t):e.kind===`hibiscus`?v(e.p,a,e.size,e.v,e.t):y(e.p,a,e.size,e.t,[1,.56,.24])}for(let e=0;e<8;e++){let t=(e+.5)/8*A+r(-.2,.2),i=[Math.cos(t),0,Math.sin(t)],a=I([0,r(-.35,.25),0],i,r(1.6,1.95)),o=m(I(f,[0,-1.2,0]),a,.014,[.24,.3,.16],1,2.2);for(let e=.3;e<1;e+=.03){let[t,r]=o(e),[a]=R(r),s=.15*(1-.35*e);for(let o of[-1,1]){let c=F(I(I(r,a,o*1.1),i,.25));for(let r=0;r<u(5);r++){let a=(r+n())/u(5);l(I(t,c,s*a),P([.08,.3,.16],[.22,.5,.3],a),i,1.8+e*1.2+a*.2)}}}if(e%2==0)continue;let[s]=o(r(.5,.62));for(let e=0;e<5;e++){let e=I(s,d(),.08);for(let t=0;t<u(26);t++){let i=d();l(I(e,i,.045*Math.cbrt(n())),L([.92,.06,.08],r(.8,1.05)),i,4.6+r(0,.5),+(t===0))}}}for(let e=0;e<6;e++){let t=e/6*A+.25,i=[Math.cos(t),0,Math.sin(t)],a=I([0,-.35+r(0,.45),0],i,1.35+r(0,.3));m(I(f,[0,-1.2,0]),a,.012,[.4,.52,.45],1.2,2.4);for(let e=0;e<7;e++){let t=.4+e*.085,o=P(f,a,t);for(let e of[-1,1]){let[s]=R(F(I(a,f,-1))),c=I(o,s,e*.09),d=.065+.03*(1-t),p=u(55);for(let e=0;e<p;e++){let e=r(0,A),a=Math.sqrt(n());l(I(I(c,s,Math.cos(e)*d*a),[0,1,0],Math.sin(e)*d*a),P([.42,.58,.52],[.62,.72,.68],n()*.5),F(I(i,[0,.4,0])),2+t*1.4)}}}}for(let e=0;e<7;e++){let t=e*2.4+.9,n=[Math.cos(t)*r(.75,1.2),r(-.1,.45),Math.sin(t)*r(.75,1.2)];m(I(f,[0,-1.2,0]),n,.008,[.5,.62,.45],1.4,3.2);for(let e=0;e<26;e++){let e=I(n,F([r(-1,1),r(-.6,1),r(-1,1)]),r(.04,.28)),t=u(5);for(let n=0;n<t;n++)l(I(e,d(),.014),[.78,.78,.74],[0,1,0],4.3+r(0,1.4),1)}}let S=e=>e<f[1]?M(.1,.33,j((e+2.1)/(f[1]+2.1),0,1)):.33+1.02*((e-f[1])/1.3)**.85;for(let[e,t,i]of[[0,[.95,.9,.78],-.2],[1,[.12,.3,.22],-.35]]){let a=u(5200);for(let o=0;o<a;o++){let a=r(-2.1,i),o=r(0,A),s=S(a)*(e?1.04:.98)+.03*Math.sin(o*7+a*3)*j(a-f[1],0,1),c=[Math.cos(o)*s,a+.06*Math.sin(o*3+e)*j(a-f[1],0,1),Math.sin(o)*s];l(c,L(t,.88+.12*n()),F(e?[c[0],.2,c[2]]:[-c[0],.3,-c[2]]),.9+(a+2.1)*.55)}}let C=[1,.76,.36];for(let e=0;e<u(1400);e++){let e=r(0,A),t=r(-.98,-.8);l([Math.cos(e)*.37,t,Math.sin(e)*.37],L(C,r(.85,1.05)),[Math.cos(e),0,Math.sin(e)],5.2+r(0,.3),+(n()<.08))}let T=[0,-.88,.4];for(let e of[-1,1]){for(let t=0;t<u(700);t++){let t=r(0,A),i=r(-1,1)*.05;l(I(T,[e*(.2+.2*Math.cos(t)),.13*Math.sin(t)+i,.04*Math.sin(t)],1),L(C,r(.85,1.05)),[0,0,1],5.5+r(0,.4),+(n()<.08))}for(let t=0;t<u(380);t++){let t=r(0,1);l(I(T,[e*(.05+.18*t)+r(-.03,.03),-.62*t,.05+.08*t]),L(C,r(.8,1)),[0,0,1],5.8+t*.4)}}let E=e=>x.filter(t=>t.kind===e).length,D=0;for(let e of s)e>D&&(D=e);return{count:i.length/3,position:new Float32Array(i),color:new Float32Array(a),normal:new Float32Array(o),t0:new Float32Array(s),glint:new Float32Array(c),lilies:E(`lily`),roses:E(`rose`),hibiscus:E(`hibiscus`),buds:E(`bud`),built:D+.5}}var H=Math.PI*2,U=(e,t,n)=>Math.max(t,Math.min(n,e)),W=(e,t,n)=>e+(t-e)*n,oe=(e,t,n)=>[W(e[0],t[0],n),W(e[1],t[1],n),W(e[2],t[2],n)],G=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],K=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],q=e=>{let t=Math.sin(e)*43758.5453;return t-Math.floor(t)},J={still:0,light:1,flame:2,smoke:3,window:4,snow:5,star:6,meteor:7,train:8},se=3.9,Y=[[2.4,1.6,.75],[2.4,1.6,.75],[2.3,1.25,.32],[2.2,.32,.26],[.75,1.15,2.4],[2.2,.62,1.05]];function X(){let e=[],t=[],n=[],r=[],i=[],a=[];return{put(o,s,c,l=J.still,u=0,d=0){e.push(o[0],o[1],o[2]),t.push(s[0],s[1],s[2]),n.push(c),r.push(l),i.push(u),a.push(d)},done(o={}){return{position:new Float32Array(e),color:new Float32Array(t),t0:new Float32Array(n),anim:new Float32Array(r),seed:new Float32Array(i),amp:new Float32Array(a),count:n.length,...o}}}}function ce({seed:e=7,density:t=1}={}){let n=w(e),r=(e=0,t=1)=>e+(t-e)*n(),i=e=>Math.max(1,Math.round(e*t)),a=e=>e[Math.floor(n()*e.length)%e.length],o=(e,t,i,a,o,s,c=0)=>{for(let l=0;l<a;l++){let a=n(),l=r(-1,1),[u,d,f,p]=t(a);e.put([u+f*l*i*.5,d+p*l*i*.5,c],o(a,l),s(a))}},s=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t)||1;return a=>[W(e,n,a),W(t,r,a),-(r-t)/i,(n-e)/i]},c=(e,t,i,a,o)=>{for(let s=0;s<a;s++)e.put(t,[1,1,1],o+r(0,.25),J.flame,n(),i)},l=(e,t,a,o,s,c=[.45,.55,.7])=>{let l=i(Math.round(900*a*a*40)+24);for(let i=0;i<l;i++){let i=r(0,H),l=Math.sqrt(n()),u=Math.cos(i)*l,d=Math.sin(i)*l,f=Math.sqrt(Math.max(0,1-l*l)),p=Math.max(0,u*c[0]+d*c[1]+f*c[2]),m=l**6*.35;e.put([t[0]+u*a,t[1]+d*a,t[2]+f*a],G(o,.28+.9*p+m),s)}for(let i=0;i<3;i++)e.put([t[0]+a*.38+r(-.01,.01),t[1]+a*.42+r(-.01,.01),t[2]+a*.85],[2.2,2.1,1.9],s+.3,J.light,n())};return{window:(()=>{let e=X(),t=2.5,a=4.1,l=.14,u=e=>a+Math.sqrt(Math.max(0,t*t-e*e)),d=1.12;for(let t=0;t<i(110);t++){let t=r(-2.3,2.3),i=r(2.2,u(t)-.2),a=n();e.put([t*d,i*d,-3],oe([.55,.62,.9],[.95,.85,.7],a),r(.1,1.1),J.star,n())}let f=[1.62,4.4],p=.44,m=[[-.18,.12,.2],[.16,.2,.13],[.05,-.16,.17],[-.22,-.18,.09]];for(let t=0;t<i(1300);t++){let t=r(0,H),i=Math.sqrt(n())*p,a=Math.cos(t)*i,o=Math.sin(t)*i,s=G([1,.95,.82],1.75-.5*(i/p)**3);for(let[e,t,n]of m)Math.hypot(a-e*p*2,o-t*p*2)<n*p*2&&(s=G(s,.62));e.put([(f[0]+a)*d,(f[1]+o)*d,-3.5],s,.15+i/p*.5)}for(let t=0;t<i(420);t++){let t=r(0,H),i=p*(1.08+n()**1.6*1.1),a=1-(i-p)/(p*1.2);e.put([(f[0]+Math.cos(t)*i)*d,(f[1]+Math.sin(t)*i)*d,-3.5],G([.32,.34,.45],.22*a*a),.6+n()*.5)}for(let a=0;a<i(700);a++){let i=r(-2.5,t),a=.6+.22*Math.sin(i*1.3+1)+.08*Math.sin(i*4.1),o=n();e.put([i*d,(a-o*.35)*d,-4.2],G([.42,.46,.6],.16*(1-o*.7)),.35+n()*.4)}let h=[];for(let e=-2.6;e<2.6;){let t=r(.42,.78);h.push({x0:e,x1:e+t,h:r(.3,.75),gable:n()<.72,chimney:n()<.55}),e+=t+r(.02,.08)}let g=0;h.forEach((e,t)=>{Math.abs((e.x0+e.x1)/2+.8)<Math.abs((h[g].x0+h[g].x1)/2+.8)&&(g=t)}),Object.assign(h[g],{x1:h[g].x0+.4,h:1.25,gable:!0,chimney:!1,tower:!0});let _=[.78,.82,.95];for(let a of h){let{x0:o,x1:s,h:c}=a,l=s-o,u=a.tower?c+.75:c+l*.42,f=.5+(o+t)*.12,p=e=>a.gable?c+(u-c)*(1-Math.abs((e-(o+s)/2)/(l/2))):c+.06;for(let t=0;t<i(Math.round(150*l));t++){let t=r(o-.03,s+.03),n=p(U(t,o,s))-r(0,.07);e.put([t*d,n*d,-2.98],G(_,r(.55,.8)),f+.35)}let m=a.tower?2:1,h=a.tower?1:Math.max(1,Math.round(l/.3));for(let t=0;t<m;t++)for(let s=0;s<h;s++){if(n()<.35&&!a.tower)continue;let u=o+l*(s+.5)/h,p=a.tower?c*(.45+t*.3):c*.5,m=n(),g=a.tower&&t===1?[1.5,1.35,.9]:oe([1.6,.95,.38],[1.4,.7,.25],n());for(let t=0;t<i(10);t++)e.put([(u+r(-.05,.05))*d,(p+r(-.06,.06))*d,-2.99],g,f+.5+r(0,.4),J.window,m)}if(a.chimney){let t=o+l*r(.2,.75),a=p(t);for(let n=0;n<i(30);n++)e.put([(t+r(-.04,.04))*d,(a+r(0,.18))*d,-3],G([.12,.1,.16],.5),f+.3);for(let o=0;o<i(46);o++)e.put([t*d,(a+.2)*d,-3.05],[.3,.31,.4],f+.6+r(0,.3),J.smoke,n(),r(1,1.6))}}for(let a=0;a<i(600);a++){let i=r(-2.5,t),a=r(0,.12)+.03*Math.sin(i*9);e.put([i*d,a*d,-2.7],G(_,r(.32,.5)),.4+n()*.3)}for(let t=0;t<i(150);t++){let t=r(-2.38,2.38),i=u(t)-.12;e.put([t,r(.1,i),-.9],G([.85,.9,1],r(.45,.85)),r(.6,1.6),J.snow,n(),i)}for(let t=0,n=i(90);t<n;t++)e.put([-2.25,5.15,-1],G([2.4,2.25,1.9],1.4),0,J.meteor,t/n);for(let a=0;a<i(520);a++){let i=r(-2.5,t),a=.12+.1*Math.sin(i*2.3+.7)+.05*Math.sin(i*7.1);e.put([i,r(0,a),-.12],G(_,r(.5,.75)*(.7+.3*n())),1.2+n()*.4)}for(let[a,o,s]of[[-2.5,0,1],[t,0,-1]])for(let t=0;t<i(150);t++){let t=n()**2.2*.9,i=r(0,Math.PI/2);e.put([a+s*Math.cos(i)*t,o+Math.sin(i)*t+.08,-.05],G([.55,.68,.9],.3*(1-t)),1.6+n()*.4)}let v=()=>G([.95,.6,.27],.72+.06*n()),y=(e,t)=>n=>.8+(W(e,t,n)+.2)/7,b=(t,n,r,a,c)=>o(e,s(t,n,r,a),c,i(Math.round(140*Math.hypot(r-t,a-n)*c*8)),v,y(n,a));b(-2.5-l/2,-.1,-2.5-l/2,a,l),b(2.57,-.1,2.57,a,l),o(e,(e=>t=>{let n=t*Math.PI;return[Math.cos(n)*e,a+Math.sin(n)*e,Math.cos(n),Math.sin(n)]})(2.57),l,i(Math.round(140*Math.PI*t*l*8)),v,e=>1.5+Math.sin(e*Math.PI)*.4);for(let t=0;t<i(520);t++)e.put([r(-2.8,2.8),r(-.12,0),.4],v(),.8+n()*.2);for(let t of[-1.65,1.65]){for(let n=0;n<i(70);n++){let n=r(0,H);e.put([t+Math.cos(n)*.065,r(0,.34),.2+Math.sin(n)*.065],G([.75,.68,.55],.35+.4*Math.max(0,Math.cos(n-1))),1.9)}c(e,[t,.36,.2],.16,i(36),3)}return e.done({width:5.98,height:6.739999999999999,ra:2.57,spring:a})})(),tree:(()=>{let e=X(),t=6.4,o=1.65,s=.6,c=Array.from({length:6},(e,t)=>({yb:s+t*4.800000000000001/6,wb:o*(1-t/6*.88)})),u=[];c.forEach((e,t)=>{u.push([e.wb,e.yb]);let n=c[t+1];n&&u.push([n.wb*.52,n.yb+.16])}),u.push([0,t]);let d=e=>{let t=0;for(let n=0;n+1<u.length;n++){let[r,i]=u[n],[a,o]=u[n+1];(e-i)*(e-o)<=0&&i!==o&&(t=Math.max(t,W(r,a,(e-i)/(o-i))))}return t},f=e=>.9+e/t*1.4;for(let t=0;t+1<u.length;t++){let[a,o]=u[t],[s,c]=u[t+1],l=i(Math.round(130*Math.hypot(s-a,c-o)));for(let t=0;t<l;t++){let t=n(),i=W(a,s,t)+r(-.04,.04),l=W(o,c,t)+r(-.04,.04),u=o>c&&n()<.3?G([.7,.76,.88],.5):G([.1,.36,.14],.8+.4*n());for(let t of[-1,1])e.put([t*i,l,r(-.04,.04)],u,f(l)+r(0,.1))}}c.forEach((t,a)=>{if(a)for(let a=0;a<i(Math.round(70*t.wb));a++){let i=r(-t.wb,t.wb)*.96,a=t.yb+.16-.12*Math.abs(Math.sin(i*6));e.put([i,a,.02],G([.06,.22,.09],.7+.4*n()),f(a))}});for(let t=0;t<i(5e3);t++){let t=r(s,6.2),i=d(t);i<=.05||e.put([r(-i,i)*.95,t,r(-.1,.05)],G([.025,.1,.045],.5+.7*n()),f(t)+r(0,.2))}for(let t=0;t<i(160);t++)e.put([r(-.2,.2),r(0,.65),-.02],G([.22,.11,.05],.5+.3*n()),.8);for(let s=0;s<4;s++){let c=1.25+s*1.22,l=c-.55;for(let s=-1.65;s<=o;s+=.27){let u=(s+o)/(2*o),f=W(c,l,u)-1.12*u*(1-u);if(Math.abs(s)>d(f)*.9)continue;let p=a(Y),m=n();for(let n=0;n<i(5);n++)e.put([s+r(-.035,.035),f+r(-.035,.035),.12],p,2.35+f/t*1.15,J.light,m)}}let p=[[.62,.04,.07],[.85,.58,.16],[.72,.74,.8],[.85,.28,.45]];for(let n=0;n<i(11);n++){let i=r(1,5.1000000000000005),a=d(i);l(e,[r(-a,a)*.7,i,.1],r(.11,.15),p[n%p.length],2+i/t*.8)}for(let t=0;t<i(480);t++){let t=r(0,H),i=Math.abs(Math.cos(t*5/2))**3,a=Math.sqrt(n())*(.12+.32*i);e.put([Math.sin(t)*a,6.7+Math.cos(t)*a,.15],G([2.2,1.6,.6],.8+.6*(1-a/.44)),3.65+n()*.15,J.light,n()*.15)}for(let t of[{x:-.95,z:1,w:.8,h:.55,d:.55,c:[.42,.03,.06],rib:[.95,.72,.3]},{x:.25,z:1.35,w:.62,h:.42,d:.5,c:[.62,.58,.5],rib:[.55,.05,.1]},{x:1.05,z:.85,w:.7,h:.66,d:.6,c:[.05,.22,.13],rib:[.95,.72,.3]}]){let a=2+t.x*.1,o=(e,t)=>Math.abs(e-.5)*t<.05;for(let r=0;r<i(Math.round(900*t.w*t.h));r++){let r=n(),i=n();e.put([t.x+(r-.5)*t.w,i*t.h,t.z+t.d/2],o(r,t.w)?G(t.rib,.7):G(t.c,.55+.15*n()),a)}for(let r=0;r<i(Math.round(700*t.w*t.d));r++){let r=n(),i=n();e.put([t.x+(r-.5)*t.w,t.h,t.z+(i-.5)*t.d],o(r,t.w)||o(i,t.d)?G(t.rib,.9):G(t.c,.8+.15*n()),a+.1)}for(let r=0;r<i(Math.round(600*t.h*t.d));r++){let r=n(),i=n();e.put([t.x+t.w/2,r*t.h,t.z+(i-.5)*t.d],G(t.c,.32),a)}for(let n of[-1,1])for(let o=0;o<i(60);o++){let i=r(0,H);e.put([t.x+n*(.08+.07*Math.cos(i)),t.h+.06+.06*Math.sin(i),t.z],G(t.rib,1),a+.3)}}return e.done({width:2*o,height:7.15})})(),hearth:(()=>{let e=X(),t=1.7,a=1.02,l=1.72,u=2.55;for(let n=0;n<i(2600);n++){let n=r(-1.7,t),i=r(0,u);if(Math.abs(n)<a&&i<l)continue;let o=Math.floor(i/.16),s=(n+o%2*.18)/.36;if(i-o*.16<.03||s-Math.floor(s)<.08)continue;let c=.75+.45*q(Math.floor(s)*12.9+o*78.2),d=Math.exp(-Math.max(0,Math.hypot(n/1.4,(i-.6)/1.6)-.55)*2.4);e.put([n,i,0],G([.24,.075,.04],c*(.3+.8*d)),1+i/u*.8+r(0,.1))}let d=(t,r,a,c,l)=>o(e,s(t,r,a,c),.07,i(Math.round(110*Math.hypot(a-t,c-r))),()=>G(l,.8+.3*n()),e=>1+W(r,c,e)*.3,.02),f=[.5,.36,.24],p=[.75,.3,.08];d(-1.7,0,-1.7,u,f),d(t,0,t,u,f),d(-1.02,0,-1.02,l,p),d(a,0,a,l,p),d(-1.02,l,a,l,p);for(let t=0;t<i(1500);t++){let t=r(-1.02,a),n=r(0,l),i=Math.exp(-((t/.7)**2)-((n-.55)/.8)**2);e.put([t*.9,n,-.55],G([.3,.07,.015],.15+.9*i),1.4)}for(let t=0;t<i(1800);t++){let t=r(-1.98,1.98),i=r(u,2.75),a=i>2.71;e.put([t,i,.18],G([.5,.42,.33],a?.75:.42+.08*n()),1.9+n()*.15)}for(let t=0;t<i(900);t++){let t=r(-1.7-.15,1.8499999999999999),n=r(0,.75),i=Math.exp(-((t/1.1)**2)-(n/.8)**2);e.put([t,.02,n],G([.32,.26,.2],.25+.55*i),1)}for(let[t,a,o,s,c]of[[-.6,.2,.5,.14,-.12],[-.45,.16,.65,.16,.12],[-.25,.36,.35,.4,.05]])for(let l=0;l<i(420);l++){let i=n(),l=r(-.2,Math.PI+.2),u=[W(t,o,i),W(a,s,i)+Math.sin(l)*.09,-.28+c+Math.cos(l)*.09],d=Math.sin(l)>.6&&n()<.18;e.put(u,d?[1.8,.42,.06]:G([.16,.07,.03],.5+.5*n()),d?2.9+r(0,.4):1.2,d?J.light:J.still,n())}for(let t=0;t<9;t++){let n=W(-.62,.62,t/8)+r(-.05,.05),a=.62+.75*Math.exp(-((n/.42)**2))*r(.8,1.1);c(e,[n,.36,-.3+r(-.08,.08)],a,i(150),2.9+Math.abs(n)*.3)}let m=[[.5,.03,.06],[.05,.25,.12],[.7,.64,.55]];[-1.12,0,1.12].forEach((t,a)=>{let o=2.53;for(let s=0;s<i(900);s++){let i=n()<.62,s=i?r(-.17,.17):r(-.17,.32),c=i?r(1.7499999999999998,2.4099999999999997):r(1.5099999999999998,1.8099999999999998);if(!i&&Math.hypot((s-.06)/.27,(c-1.6599999999999997)/.16)>1)continue;let l=m[a];a===2&&Math.floor((c-o)/.11)%2==0&&(l=[.5,.04,.07]),e.put([t+s,c,.25],G(l,.42+.35*(.5+s)),2.2+a*.1)}for(let n=0;n<i(260);n++)e.put([t+r(-.2,.2),r(2.36,o)+r(-.02,.02),.27],G([.85,.85,.82],r(.5,.7)),2.3+a*.1)});for(let[t,n]of[[-1.62,.52],[-1.38,.36],[1.5,.44]]){for(let a=0;a<i(110);a++){let i=r(-.4,Math.PI+.4);e.put([t+Math.cos(i)*.07,2.75+r(0,n),.12+Math.sin(i)*.07],G([.82,.74,.6],.35+.45*Math.max(0,Math.cos(i-1.2))),2)}c(e,[t,2.77+n,.12],.16,i(36),3.1)}for(let t=0;t<i(900);t++){let t=r(-1.2,1.2),i=2.75+Math.abs(r(-.12,.12))*(1-Math.abs(t)/1.4),a=n()<.06;e.put([t,i+r(0,.06),.1+r(-.08,.1)],a?[.7,.05,.06]:G([.05,.19,.08],.6+.6*n()),2.1)}let h=[0,3.8];for(let t=0;t<i(2e3);t++){let t=r(0,H),i=.5+r(-.13,.13),a=n()<.05;e.put([h[0]+Math.cos(t)*i,h[1]+Math.sin(t)*i,.08+r(0,.06)],a?[.75,.05,.06]:G([.04,.17,.07],.55+.7*n()*(i>.5?1.2:.8)),2.3+t*.05)}for(let t=0;t<i(14);t++){let i=t/14*H+.2;for(let a=0;a<4;a++)e.put([h[0]+Math.cos(i)*.52+r(-.02,.02),h[1]+Math.sin(i)*.52+r(-.02,.02),.16],Y[t%3],3.3+t*.03,J.light,n())}for(let t of[-1,1]){for(let a=0;a<i(220);a++){let i=r(0,H),a=Math.sqrt(n());e.put([h[0]+t*(.13+.12*Math.cos(i)*a),h[1]-.52+.09*Math.sin(i)*a,.2],G([.62,.04,.07],.6+.4*a),2.6)}for(let r=0;r<i(90);r++){let r=n();e.put([h[0]+t*(.04+.12*r),h[1]-.56-.38*r,.2],G([.55,.04,.06],.7),2.7)}}return e.done({width:4,height:h[1]+.7})})(),garland:(()=>{let e=X(),t=.75,a=[t,.4,t],o=Array.from({length:4},(e,t)=>-5+10*t/3),s=e=>{let t=U(Math.floor((e+5)/10*3),0,2),n=o[t],r=o[t+1],i=(e-n)/(r-n);return-a[t]*4*i*(1-i)};for(let t=0;t<i(5200);t++){let t=r(-5.2,5.2),i=s(U(t,-5,5)),a=n()**.6*.2,o=r(0,H),c=G(oe([.025,.1,.05],[.07,.22,.1],a/.2),.7+.6*n());e.put([t,i+Math.sin(o)*a,Math.cos(o)*a],n()<.04?[.7,.05,.06]:c,1.4+(t+5)/10*.8)}for(let t=-4.84;t<5;t+=.32){let a=Y[Math.floor(n()*Y.length)],o=n();for(let n=0;n<i(6);n++)e.put([t+r(-.03,.03),s(t)-.12+r(-.04,.02),.2],a,2.5+(t+5)/10*.9,J.light,o)}for(let t of o)for(let a of[-1,1]){for(let o=0;o<i(160);o++){let i=r(0,H),o=Math.sqrt(n());e.put([t+a*(.15+.13*Math.cos(i)*o),-.05+.1*Math.sin(i)*o,.25],G([.62,.04,.07],.55+.45*o),2.2)}for(let r=0;r<i(70);r++){let r=n();e.put([t+a*(.04+.1*r),-.1-.4*r,.25],G([.55,.04,.06],.7),2.3)}}return e.done({width:10,height:1.55,sag:.95})})(),table:(()=>{let e=X(),t=-2.15,a=3.2,o=3.2,s=-9.65;for(let s=0;s<i(9e3);s++){let i=r(0,H),s=Math.sqrt(n()),c=Math.cos(i)*s*a,l=Math.sin(i)*s*o,u=.8+.2*Math.sin(c*5+Math.sin(l*2)*2),d=.5+.6*Math.exp(-(((Math.abs(c)-2.2)/.8)**2)-((l-1.2)/.8)**2);e.put([c,t,l],G([.24,.12,.05],.35*u*d),.5+s*.4)}for(let n=0;n<i(2600);n++){let n=r(.05,Math.PI-.05);e.put([Math.cos(n)*a,t-r(0,.3),Math.sin(n)*o],G([.36,.19,.08],.55+.3*Math.sin(n)),.6)}for(let t=0;t<i(3200);t++){let t=r(s,-2.4499999999999997),n=r(-.2,Math.PI+.2),i=.45+1.6*U((-8.450000000000001-t)/1.2,0,1)**2;e.put([Math.cos(n)*i,t,Math.sin(n)*i],G([.2,.1,.045],.3+.3*Math.max(0,Math.cos(n-1.3))),.45)}for(let n of[-2.2,2.2]){for(let a=0;a<i(60);a++){let i=r(0,H);e.put([n+Math.cos(i)*.2,t+r(0,.15),1.4+Math.sin(i)*.2],G([.8,.78,.75],.5),1)}c(e,[n,-1.99,1.4],.25,i(32),3)}for(let t=0;t<i(48);t++){let a=t/48*H,o=1.9+.2*Math.sin(a*3),s=[Math.cos(a)*o,-2.1,Math.sin(a)*o];for(let a=0;a<i(2);a++)e.put(K(s,[r(-.03,.03),0,r(-.03,.03)]),[2.2,1.45,.62],3.2+t*.014,J.light,n())}l(e,[-1.3,-1.8499999999999999,2.2],.3,[.85,.58,.16],1.6),l(e,[1.5,-1.9,2.1],.25,[.62,.04,.07],1.6);let u=6.2;for(let t of[5.88,6.5200000000000005]){let r=i(Math.round(26*H*t));for(let i=0;i<r;i++){let a=i/r*H;e.put([Math.cos(a)*t,-9.48,Math.sin(a)*t],G([.26,.26,.3],.8+.2*n()),.6+a*.03)}}for(let t=0;t<72;t++){let a=t/72*H;for(let t=0;t<i(16);t++){let t=u+r(-.5,.5),i=r(-.08,.08);e.put([Math.cos(a)*t-Math.sin(a)*i,-9.56,Math.sin(a)*t+Math.cos(a)*i],G([.22,.11,.05],.8+.3*n()),.6+a*.03)}}let d=(e,t,n,r)=>[Math.cos(e)*(u+n)-Math.sin(e)*t,-9.6+r,Math.sin(e)*(u+n)+Math.cos(e)*t],f=(t,r,a,o,s,c,l)=>{let u=o*s,f=o*c,p=s*c;for(let m=0,h=i(Math.round(220*(u+f+p)));m<h;m++){let i=n(),m=n(),h=n(),g=0,_=n()*(u+f+p);_<u?h=1:_<u+f?[m,g]=[n()<.5?0:1,1]:[i,g]=[n()<.5?0:1,2],e.put(d(t,r+(i-.5)*o,(m-.5)*s,a+h*c),l(i,m,h,g),1,J.train)}},p=(e,t)=>G(e,[1,.72,.55][t]*(.85+.3*n())),m=(t,a)=>{for(let o of a)for(let a of[-.6,.6])for(let s=0;s<i(40);s++){let i=r(0,H),s=Math.sqrt(n())*.3;e.put(d(t,o+Math.cos(i)*s,a,.32+Math.sin(i)*s),s>.24?[.55,.4,.12]:[.05,.03,.03],1,J.train)}},h=[.55,.04,.05],g=[.04,.24,.1],_=[.06,.05,.05],v=[.75,.52,.16];f(0,0,.25,2.8,1.1,.3,(e,t,n,r)=>p(_,r));for(let t=0;t<i(900);t++){let t=r(-.3,1.3),n=r(0,H),i=Math.abs(t-.45)<.06||Math.abs(t-1.05)<.05;e.put(d(0,t,Math.cos(n)*.45,1+Math.sin(n)*.45),G(i?v:h,.55+.45*Math.max(0,Math.sin(n+.4))),1,J.train)}for(let t=0;t<i(120);t++){let t=r(0,H),i=Math.sqrt(n())*.45;e.put(d(0,1.3,Math.cos(t)*i,1+Math.sin(t)*i),G(_,1.4),1,J.train)}for(let t=0;t<i(110);t++){let t=r(0,H),n=r(1.4,2);e.put(d(0,1+Math.cos(t)*.16,Math.sin(t)*.16,n),n>1.9?v:G(_,1.5),1,J.train)}f(0,-.85,.55,1.1,1.2,1.4,(e,t,n,r)=>r===1&&n>.45&&n<.85&&Math.abs(e-.5)<.3?[1.3,.85,.35]:p(r===0?h:_,r));for(let t=0;t<i(24);t++)e.put(d(0,1.36+r(0,.05),r(-.1,.1),1.3+r(-.08,.08)),[2.4,2,1.2],1,J.train);m(0,[-1,0,.85]);let y=-2.9/u,b=y-2.6/u;f(y,0,.3,2.2,1.1,.6,(e,t,n,r)=>p(n>.9&&r?v:g,r));for(let[e,t,n]of[[-.55,.55,h],[.15,.45,v],[.65,.4,[.7,.7,.72]]])f(y,e,.9,t,t,t,(e,t,r,i)=>p(Math.abs(e-.5)<.1||Math.abs(t-.5)<.1?n===v?h:v:n,i));m(y,[-.65,.65]),f(b,0,.3,2.2,1.1,.6,(e,t,n,r)=>p(n>.9&&r?v:h,r));for(let t=0;t<i(500);t++){let t=r(0,1.5),i=r(0,H),a=.5*(1-t/1.5)*Math.sqrt(n());e.put(d(b,Math.cos(i)*a,Math.sin(i)*a,.95+t),n()<.06?Y[Math.floor(n()*Y.length)]:G(g,.7+.6*n()),1,J.train)}for(let t=0;t<i(20);t++)e.put(d(b,r(-.08,.08),r(-.08,.08),2.5+r(-.08,.08)),[2.3,1.7,.6],1,J.train);return m(b,[-.65,.65]),e.done({floor:s,top:t,rx:a,front:o,rug:{cx:0,cz:.5,rx:12,rz:10}})})(),built:se}}var le=`
varying vec3 vP;
varying vec3 vN;
varying vec3 vClip; // clip x, y, w: the screen position, exact in every pixel
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vP = wp.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
  vClip = gl_Position.xyw;
}`,ue=`
uniform float uTime;
uniform float uMotion;
uniform float uDist;
uniform float uGain;
uniform vec4 uBox;   // x0, x1, floor, ceil
uniform vec2 uDepth; // back, front (z)
uniform vec4 uWin;   // the window in the back wall: centre x, sill y, half-width, arch springing y
uniform vec4 uRug;   // centre x, z; radii x, z
uniform vec3 uFire;
uniform vec3 uTree;
uniform vec3 uCandle;
uniform vec3 uSconce; // the two wall lamps on the back wall: at x = ±uSconce.x, height y, light at z
uniform float uRail; // the chair rail's height over the floor
uniform sampler2D uMask;
uniform vec2 uMaskTx;
uniform vec4 uHaloB;
varying vec3 vP;
varying vec3 vN;
varying vec3 vClip;
const float TAU = 6.2831853;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
// a line of half-width w round d = 0, smooth over a pixel (thin lines far back must not flicker)
float line(float d, float w) {
  float f = fwidth(d);
  return 1.0 - smoothstep(w, w + 1.5 * f, abs(d));
}
float band(float x, float a, float b) {
  float f = fwidth(x);
  return smoothstep(a - f, a + f, x) - smoothstep(b - f, b + f, x);
}
float inWindow(vec2 p) {
  float x = p.x - uWin.x;
  float top = uWin.w + sqrt(max(0.0, uWin.z * uWin.z - x * x));
  return step(abs(x), uWin.z) * step(uWin.y, p.y) * step(p.y, top);
}

// oak boards 14 cm wide running away from you, 1.2–2.1 m long, their joints staggered
vec3 boards(vec3 P) {
  float bx = P.x / 1.4, bi = floor(bx);
  float len = 12.0 + 9.0 * hash(vec2(bi, 3.1));
  float zz = P.z + hash(vec2(bi, 7.7)) * len;
  float bj = floor(zz / len);
  float tone = 0.55 + 0.65 * hash(vec2(bi, bj + 0.5));
  float grain = 0.72 + 0.28 * noise(vec2(P.x * 5.0, zz * 0.3 + bi * 17.0)) + 0.1 * sin(P.x * 30.0 + 5.0 * noise(vec2(bi * 3.0, zz * 0.4)));
  float seam = max(line((fract(bx + 0.5) - 0.5) * 1.4, 0.035), line((fract(zz / len + 0.5) - 0.5) * len, 0.035));
  return vec3(0.30, 0.15, 0.065) * tone * grain * (1.0 - 0.85 * seam);
}

// the rug: a red field with a lattice of little gold diamonds, a star in the middle, a green
// border with a gold zigzag, gold lines between
vec3 rug(vec3 P, float e, float a) {
  vec3 red = vec3(0.34, 0.03, 0.035), deep = vec3(0.17, 0.012, 0.016), green = vec3(0.035, 0.15, 0.065);
  vec3 gold = vec3(0.6, 0.42, 0.13), cream = vec3(0.55, 0.48, 0.36);
  vec2 g = vec2(P.x + P.z, P.x - P.z) / 1.7;
  vec2 f = abs(fract(g) - 0.5);
  vec3 c = mix(red, deep, line(max(f.x, f.y) - 0.5, 0.05));
  c = mix(c, gold * 0.55, 1.0 - smoothstep(0.08, 0.11, f.x + f.y));
  // the star in the middle, eight points, and a ring round it
  float star = e / (0.22 * (0.62 + 0.38 * pow(abs(cos(4.0 * a)), 3.0)));
  c = mix(c, deep, band(e, 0.0, 0.27));
  c = mix(c, mix(gold * 0.8, cream * 0.7, smoothstep(0.5, 1.0, star)), 1.0 - smoothstep(0.95, 1.05, star));
  c = mix(c, gold, line(e - 0.29, 0.008));
  // the border
  float zig = 0.865 + 0.045 * (abs(fract(a / TAU * 40.0) - 0.5) * 4.0 - 1.0);
  c = mix(c, green, band(e, 0.78, 0.95));
  c = mix(c, gold, line(e - zig, 0.009));
  c = mix(c, gold, max(line(e - 0.78, 0.006), line(e - 0.95, 0.006)));
  c = mix(c, deep, band(e, 0.95, 1.01));
  // wool: soft, never shiny
  return c * (0.8 + 0.35 * noise(P.xz * 3.0));
}

// the walls, by the height over the floor (h) and the place along the wall (s)
vec3 wall(float s, float h) {
  vec3 wood = vec3(0.15, 0.07, 0.03);
  float top = uBox.w - uBox.z;
  if (h < 1.1) return wood * (0.8 + 0.9 * band(h, 0.92, 1.1));
  if (h < uRail) {
    // panels 60 cm wide: a frame, a moulding with a lit upper edge and a shaded lower one
    float pw = 6.0, ph = uRail - 1.1;
    float u = fract(s / pw) * pw, v = h - 1.1;
    float d = min(min(u - 0.7, pw - 0.7 - u), min(v - 0.6, ph - 0.6 - v));
    float lit = band(d, -0.18, 0.0) * (v > ph * 0.5 ? 1.0 : 0.35);
    return wood * (1.0 - 0.25 * band(d, 0.0, 9.0) + 1.1 * lit) * (0.85 + 0.3 * noise(vec2(s * 0.6, h * 4.0)));
  }
  if (h < uRail + 0.55) return wood * (1.3 + 1.0 * band(h, uRail + 0.38, uRail + 0.55));
  if (h > top - 0.9) return vec3(0.28, 0.2, 0.12) * (0.8 + 0.6 * band(h, top - 0.9, top - 0.75) + 0.4 * band(h, top - 0.45, top - 0.35));
  // the wallpaper: a damask of gold ogee lines on deep red, a little flower in every cell
  vec2 q = vec2(s / 3.0, (h - uRail) / 4.0);
  vec2 f = fract(q) - 0.5;
  float sw = 0.2 * sin(f.y * TAU);
  float lines = max(line((f.x - sw) * 3.0, 0.035), line((f.x + sw) * 3.0, 0.035));
  vec2 fl = vec2(f.x, f.y * 1.33) * 3.0;
  float bloom = 1.0 - smoothstep(0.22, 0.28, length(fl) - 0.09 * cos(5.0 * atan(fl.y, fl.x)));
  vec3 paper = vec3(0.2, 0.022, 0.028) * (0.9 + 0.2 * noise(q * 9.0));
  return mix(paper, vec3(0.42, 0.28, 0.1), 0.45 * max(lines, bloom));
}

// a brass wall lamp with a warm bulb (emissive: it shines by itself)
vec3 sconce(vec2 p, vec2 at) {
  vec2 d = p - at;
  float plate = 1.0 - smoothstep(0.32, 0.4, length(d / vec2(0.55, 1.0) - vec2(0.0, -0.3)));
  float bulb = 1.0 - smoothstep(0.2, 0.32, length(d - vec2(0.0, 0.35)));
  return vec3(0.6, 0.4, 0.15) * plate * 0.8 + vec3(2.4, 1.6, 0.8) * bulb;
}

// the ceiling: plaster between dark beams running across
vec3 ceiling(vec3 P) {
  float b = band(fract(P.z / 7.0) * 7.0, 0.0, 1.3);
  return mix(vec3(0.13, 0.11, 0.09), vec3(0.06, 0.03, 0.015), b);
}

void main() {
  vec3 P = vP, N = normalize(vN);
  bool isFloor = N.y > 0.5, isCeil = N.y < -0.5, isBack = N.z > 0.5;
  float t = uTime * uMotion;
  float fireOn = smoothstep(2.8, 3.8, uTime), treeOn = smoothstep(2.4, 3.6, uTime);
  float flick = 0.8 + 0.12 * sin(t * 7.3) + 0.07 * sin(t * 12.9 + 1.3) + 0.05 * sin(t * 23.1 + 4.0);

  vec3 alb;
  float onRug = 0.0;
  if (isFloor) {
    vec2 r = P.xz - uRug.xy;
    float e = length(r / uRug.zw);
    onRug = 1.0 - smoothstep(1.0 - fwidth(e), 1.0, e);
    alb = mix(boards(P), rug(P, e, atan(r.y / uRug.w, r.x / uRug.z)), onRug);
  } else if (isCeil) alb = ceiling(P);
  else alb = wall(isBack ? P.x : P.z, P.y - uBox.z);

  // the light: the fire, the tree, the tea lights, a little of the night
  vec3 Lf = uFire - P, Lt = uTree - P, Lc = uCandle - P;
  float df = dot(Lf, Lf), dt = dot(Lt, Lt), dc = dot(Lc, Lc);
  vec3 light = vec3(0.05, 0.06, 0.1);
  light += vec3(1.0, 0.45, 0.13) * fireOn * flick * (0.2 + 0.8 * max(0.0, dot(N, Lf * inversesqrt(df)))) * 90.0 / (df + 50.0);
  light += vec3(1.0, 0.72, 0.42) * treeOn * (0.3 + 0.7 * max(0.0, dot(N, Lt * inversesqrt(dt)))) * 40.0 / (dt + 40.0);
  light += vec3(1.0, 0.6, 0.25) * fireOn * (0.4 + 0.6 * max(0.0, dot(N, Lc * inversesqrt(dc)))) * 4.0 / (dc + 6.0);
  // the wall lamps: a warm pool on the wall round each, a little on the floor below
  for (int i = 0; i < 2; i++) {
    vec3 Ls = vec3(i == 0 ? -uSconce.x : uSconce.x, uSconce.y + 0.35, uSconce.z) - P;
    float ds = dot(Ls, Ls);
    light += vec3(1.0, 0.68, 0.36) * treeOn * (0.25 + 0.75 * max(0.0, dot(N, Ls * inversesqrt(ds)))) * 3.0 / (ds + 2.0);
  }
  vec3 col = alb * light;
  if (isBack) col += (sconce(P.xy, vec2(-uSconce.x, uSconce.y)) + sconce(P.xy, vec2(uSconce.x, uSconce.y))) * treeOn * 0.17;
  if (isFloor) {
    // the moon through the window: where its light, traced back, comes through the glass
    vec3 M = normalize(vec3(0.3, 0.55, -1.0));
    vec3 hit = P + M * ((uDepth.x - P.z) / M.z);
    float moon = inWindow(hit.xy) * smoothstep(0.0, 6.0, P.z - uDepth.x);
    col += alb * vec3(0.3, 0.42, 0.85) * moon * 0.22;
    // the varnished boards: the fire and the tree mirrored in them, long and soft
    vec3 V = normalize(cameraPosition - P);
    float sf = pow(max(dot(N, normalize(normalize(Lf) + V)), 0.0), 90.0);
    float st = pow(max(dot(N, normalize(normalize(Lt) + V)), 0.0), 60.0);
    col += (vec3(1.0, 0.48, 0.14) * sf * fireOn * flick * 0.25 + vec3(0.9, 0.7, 0.45) * st * treeOn * 0.15) * (1.0 - onRug);
  }
  col *= uGain;

  // it writes itself in from the back, cell by cell, each with a spark
  vec2 ndc = vClip.xy / vClip.z;
  float s = clamp((P.z - uDepth.x) / (uDepth.y - uDepth.x), 0.0, 1.0);
  float age = uTime - (0.05 + 0.75 * s + 0.4 * hash(floor(ndc * 90.0)));
  col *= smoothstep(0.0, 0.2, age) * (1.0 + 1.6 * exp(-max(age, 0.0) * 5.0));
  // behind the bouquet and behind her name it steps back (as the room's points do)
  vec2 uv = ndc * 0.5 + 0.5;
  float m = texture2D(uMask, uv).r;
  m = max(m, max(texture2D(uMask, uv + vec2(uMaskTx.x, 0.0)).r, texture2D(uMask, uv - vec2(uMaskTx.x, 0.0)).r));
  m = max(m, max(texture2D(uMask, uv + vec2(0.0, uMaskTx.y)).r, texture2D(uMask, uv - vec2(0.0, uMaskTx.y)).r));
  float kA = 1.0 - m * smoothstep(0.5, 2.0, vClip.z - uDist);
  float kB = mix(0.12, 1.0, smoothstep(0.75, 1.25, length((ndc - uHaloB.xy) / uHaloB.zw)));
  gl_FragColor = vec4(col * min(kA, kB), 1.0);
}`;function de(e,n,r=1){let i={...n,uGain:{value:r},uBox:{value:[e.x0,e.x1,e.floor,e.ceil]},uDepth:{value:[e.back,e.front]},uWin:{value:e.win},uRug:{value:[e.rug.cx,e.rug.cz,e.rug.rx,e.rug.rz]},uFire:{value:e.fire},uTree:{value:e.tree},uCandle:{value:e.candle},uSconce:{value:e.sconce},uRail:{value:e.rail}},o=new p({vertexShader:le,fragmentShader:ue,uniforms:i}),s=e.x1-e.x0,c=e.ceil-e.floor,l=e.front-e.back,d=(e.x0+e.x1)/2,m=(e.floor+e.ceil)/2,h=(e.back+e.front)/2,g=new t,_=(e,t,n,r,i)=>{let s=new a(new f(e,t),o);s.position.set(...n),s.rotation.set(r,i,0),s.frustumCulled=!1,g.add(s)};_(s,l,[d,e.floor,h],-Math.PI/2,0),_(s,l,[d,e.ceil,h],Math.PI/2,0);let[y,x,S,C]=e.win,w=new b().moveTo(e.x0,e.floor).lineTo(e.x1,e.floor).lineTo(e.x1,e.ceil).lineTo(e.x0,e.ceil).lineTo(e.x0,e.floor);w.holes.push(new u().moveTo(y-S,x).lineTo(y+S,x).lineTo(y+S,C).absarc(y,C,S,0,Math.PI,!1).lineTo(y-S,x));let T=new a(new v(w,24),o);return T.position.z=e.back,T.frustumCulled=!1,g.add(T),_(l,c,[e.x0,m,h],0,Math.PI/2),_(l,c,[e.x1,m,h],0,-Math.PI/2),g}var fe=[[`Liebe Sila, höre zu,`,`ein herzensguter Mensch bist du,`,`Das sagt man dir nicht jeden Tag,`,`Und trotzdem für andre da.`],[`Du liest die Bücher Seit’ für Seit’,`,`doch Filme? Lücken weit und breit,`,`Und Süßkartoffeln, goldbraun und frisch,`,`kommen als Pommes auf den Tisch.`],[`Dein Bett ist voll mit Kuscheltieren,`,`die jeden freien Platz blockieren,`,`Doch Liebling deiner Kuschelgala,`,`bleibt nur einer, dein Koala.`],[`Mit Mathe, da hapert’s,`,`und manche Rechnung fängst du zweimal an.`,`Doch Geld gibst du gern aus…`],[`Und klopft der Grinch an deine Tür,`,`klaut er dir nichts, er bleibt bei dir,`,`Sein Herz, sonst viel zu eng und klein,`,`wächst neben dir ganz von allein.`],[`Drum sag ich’s heut mal ohne Scherz,`,`Ich dank dir für dein großes Herz,`,`Was du so tust, ich staune jedes Mal,`,`Du bist als Mensch einfach genial.`,`O Sila, bleib so, wie du bist,`,`weil’s mit dir einfach schöner ist.`]],Z=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function pe(e,t,n,r,i,a){let o=``;for(let s=0;s<i*2;s++){let c=s/(i*2)*Math.PI*2,l=s%2?1+a:1;o+=`${s?`L`:`M`}${(e+Math.cos(c)*n*l).toFixed(1)} ${(t+Math.sin(c)*r*l).toFixed(1)}`}return`${o}Z`}var me=`<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <path d="${pe(50,62,31,29,22,.09)}" fill="#6fae2f"/>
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
</svg>`,he=[`....RRRR..WW.`,`...RRRRRRRWW.`,`..RRRRRRRR...`,`.WWWWWWWWWWW.`,`gGGGGGGGGGGGg`,`gDDGGGGGGDDDg`,`gYYrGGGGYYrGg`,`gGGGGGDGGGGGg`,`gDGGGGGGGGDDg`,`gGDDDDDDDDDGg`,`.gGGGGGGGGGg.`,`..g.g.g.g.g..`],ge=[`...RRRRWW`,`..RRRRR..`,`.WWWWWWW.`,`gDDGGGDDg`,`gYrGGGrYg`,`gGGGGGGGg`,`gGDDDDDGg`,`.gGGGGGg.`],_e={R:[`#d8332f`,`#`],W:[`#fffaf0`,`@`],G:[`#8cc63f`,`#`],g:[`#5f9a2a`,`%`],D:[`#000`,null],Y:[`#f6e24a`,`@`],r:[`#e0403a`,`o`]},Q=`#93cc4a`,$=`#4f8c2a`,ve=`#1d3a12`,ye=`#fbf3df`,be=`#c9b48c`,xe=`#e0403a`,Se=`#fff6e8`,Ce=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function we(e,t){let n=Math.round(t*.62);return{ew:e,eh:t,up:n,w:e+2,h:t+n+2}}function Te(e,{ew:t,eh:n,up:r},i=!1){let a=r+1,o=t-1,s=n-1,c=Math.floor(o/2),l=(t,n,r,i=null)=>{e.clearRect(1+t,a+n,1,1),e.globalAlpha=i?D(i):1,e.fillStyle=r,e.fillRect(1+t,a+n,1,1)},u=e=>e>>1&1?Se:xe,d=e=>{for(let e=0;e<=s;e++)for(let t=0;t<=o;t++)l(t,e,Ce(t,e)<.08?ve:`#000`,Ce(t,e)<.08?`.`:null);for(let t=1;t<o;t++)l(t,e,Q,`_`),l(t,s,Q,`_`);for(let t=e+1;t<=s;t++)l(0,t,Q,`|`),l(o,t,Q,`|`);for(let e=0;e<Math.round(n*.3);e++)l(1+e,s-e,$,`/`),l(o-1-e,s-e,$,`\\`)};if(!i){d(0);let e=n>=18?he:ge,t=e[0].length,r=e.length,i=Math.min(c,s-2);for(let e=1;e<=i;e++)l(e,e,u(e),`\\`),l(o-e,e,u(e),`/`);let a=c-Math.floor(t/2),f=i-r+1;e.forEach((e,t)=>[...e].forEach((e,n)=>_e[e]&&l(a+n,f+t,..._e[e])));return}for(let e=0;e<r-1;e++){for(let t=e+1;t<o-e;t++)l(t,-1-e,`#000`);l(e,-1-e,u(e),`/`),l(o-e,-1-e,u(e),`\\`)}let f=Math.max(9,Math.round(t*.56)),p=c-Math.floor(f/2),m=p+f-1,h=1-r;for(let e=h;e<0;e++){for(let t=p+1;t<m;t++)l(t,e,`#000`);l(p,e,ye,`|`),l(m,e,ye,`|`)}for(let e=p+1;e<m;e++)l(e,h-1,ye,`_`);for(let e=h+1;e<-1;e+=2){let t=f-5-Math.floor(Ce(e,3)*5);for(let n=p+2;n<p+2+t;n++)l(n,e,be,`~`)}d(-1);for(let e=0;e<Math.round(n*.3);e++)l(1+e,e,$,`\\`),l(o-1-e,e,$,`/`)}function Ee(e,{name:t=`Sila`,onOpen:n=null,onClose:r=null}={}){let i=document.createElement(`button`);i.type=`button`,i.className=`ax-env`,i.setAttribute(`aria-label`,`Ein Brief für ${t} — öffnen`);let a=document.createElement(`div`);a.className=`ax-letter`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-label`,`Ein Brief für ${t}`);let o=0,s=fe.map(e=>`<p class="ax-st">${e.map(e=>`<span class="ax-ln" style="--i:${o++}">${Z(e)}</span>`).join(``)}</p>`).join(``);a.innerHTML=`
    <div class="ax-paper">
      <button class="ax-close" type="button" aria-label="Brief schließen">×</button>
      <h2 class="ax-to">Für ${Z(t)}<span class="ax-grump">${me}</span></h2>
      ${s}
    </div>`,e.append(i,a);let c=()=>{i.classList.add(`is-open`),setTimeout(()=>{a.classList.add(`on`),a.querySelector(`.ax-close`).focus({preventScroll:!0}),n==null||n()},650)},l=()=>{a.classList.remove(`on`),i.classList.remove(`is-open`),i.focus({preventScroll:!0}),r==null||r()};return i.addEventListener(`click`,c),a.addEventListener(`click`,e=>{(e.target===a||e.target.closest(`.ax-close`))&&l()}),addEventListener(`keydown`,e=>{e.key===`Escape`&&a.classList.contains(`on`)&&l()}),{env:i,show(e){i.classList.toggle(`on`,e)},get isOpen(){return a.classList.contains(`on`)},get envelopeOpen(){return i.classList.contains(`is-open`)},open:c,close:l}}var De=`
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
  vec3 V = normalize(-mv.xyz);
  vec3 n = normalize(normalMatrix * normal);
  // thin things are lit from either side; seen from behind, a petal lets the light through
  float through = step(dot(n, V), 0.0);
  if (through > 0.5) n = -n;
  // light like a photograph by candlelight (Maxi, 10.12.: "extrem gut"): a warm key from the
  // front left, the cold of the moonlit window behind as a rim round every edge, a sheen where
  // a petal turns to the key, and thin petals glowing through in their own colour
  float lam = max(dot(n, uLight), 0.0);
  float rim = pow(1.0 - max(dot(n, V), 0.0), 2.5);
  float spec = pow(max(dot(n, normalize(uLight + V)), 0.0), 28.0);
  // (kept under white: overexposed, every tepal turns the same white glyph and the pink is gone)
  vec3 lit = vec3(1.0, 0.9, 0.78) * (0.24 + 0.66 * lam) + vec3(0.52, 0.68, 1.0) * 0.42 * rim;
  // depth: what stands in front glows, what stands behind sinks back — the lilies in front come
  // apart from those behind them (as glyphs, a white mass would otherwise read as one)
  float rel = -mv.z - uDist;
  float depth = mix(1.08, 0.42, smoothstep(-1.6, 1.6, rel));
  // every point arrives with a spark, then settles
  float spark = 1.0 + 2.2 * exp(-age * 5.0);
  float tw = glint > 0.5 ? 0.85 + 0.7 * pow(0.5 + 0.5 * sin(uTime * 2.6 + t0 * 37.0), 8.0) : 1.0;
  vC = (pcol * (lit + 0.3 * through) + vec3(1.0, 0.92, 0.8) * 0.28 * spec) * depth * spark * tw;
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
}`,Oe=`
varying vec3 vC;
void main() { gl_FragColor = vec4(vC, 1.0); }`,ke=`
attribute float t0;
uniform float uTime;
uniform float uSize;
void main() {
  if (uTime < t0) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize;
}`,Ae=`
uniform vec3 uCol;
void main() { gl_FragColor = vec4(uCol, 1.0); }`,je=`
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
  } else if (anim < 7.5) {
    // a shooting star, only when the window is touched: its head runs down across the sky, the
    // points behind it (seed: 0 head … 1 end of the tail) follow later and fainter
    float u = (uTime - uTap) / 1.2 - seed * 0.4;
    p.xy += vec2(1.5, -2.1) * u;
    c *= uMotion * step(0.0, u) * step(u, 1.0) * (1.0 - seed) * (1.0 - smoothstep(0.75, 1.0, u));
  } else {
    // the toy train: the whole of it turns round the table's foot, a lap in ~20 s (a touch on
    // the table: it puts on speed for a while — uDrift)
    float a = tm * 0.3 + uDrift * 0.6;
    p.xz = vec2(cos(a) * p.x - sin(a) * p.z, sin(a) * p.x + cos(a) * p.z);
    c *= 1.0 + 1.6 * exp(-age * 5.0);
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
  float far = smoothstep(0.0, 40.0, -mv.z - uDist);
  bool glow = (anim > 0.5 && anim < 2.5) || anim > 6.5;
  c *= mix(1.0, glow ? 0.8 : 0.7, far);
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
}`,Me=2.4;async function Ne(r=new URLSearchParams(location.search)){document.documentElement.classList.add(`art`);let i=(r.get(`to`)||`Sila`).trim().slice(0,24)||`Sila`,a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,u=r.has(`capture`),f=document.getElementById(`stage`),v=new e({canvas:f,antialias:!1,alpha:!1,powerPreference:`high-performance`});v.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),v.outputColorSpace=g,v.setClearColor(0,1);let y=(e,t)=>r.has(e)?Number(r.get(e)):t,b=re(v,{cellCss:y(`cell`,2),lo:y(`dlo`,.05),hi:y(`dhi`,.95),gain:y(`dgain`,3.8),sat:y(`dsat`,1.3),glow:y(`dglow`,.28),words:{weight:900,gap:.16,apart:!0,fixed:!0,edge:!0}}),S=new d,C=new _(36,1,.1,120);C.position.set(0,.7,8.2),C.lookAt(0,.15,0);let w=ae({seed:y(`seed`,11),density:y(`density`,1.5)}),T=new l;T.setAttribute(`position`,new m(w.position,3)),T.setAttribute(`normal`,new m(w.normal,3)),T.setAttribute(`pcol`,new m(w.color,3)),T.setAttribute(`t0`,new m(w.t0,1)),T.setAttribute(`glint`,new m(w.glint,1));let E={uTime:{value:0},uPx:{value:2},uLight:{value:new o(-.45,.6,.66).normalize()},uDist:{value:10},uTapB:{value:-1e3},uTapAt:{value:new o},uHaloB:{value:new s(0,0,.001,.001)}},D=new x(T,new p({vertexShader:De,fragmentShader:Oe,uniforms:E}));D.frustumCulled=!1;let O=new t;O.add(D),S.add(O);let k=new n(2,2,{minFilter:c,magFilter:c,depthBuffer:!1,generateMipmaps:!1}),ee=new t,te=(e,t,n)=>new p({vertexShader:ke,fragmentShader:Ae,uniforms:{uTime:e,uSize:{value:t},uCol:{value:n}}}),ne=new x(T,te(E.uTime,1,new o(1,1,1)));ne.frustumCulled=!1,ee.add(ne);let A=new d;A.add(ee);let j=ce({density:y(`rdensity`,3)}),M={uTime:{value:0},uPx:E.uPx,uMotion:{value:+!a},uDist:E.uDist,uMask:{value:k.texture},uMaskTx:{value:new h(.5,.5)},uHaloB:E.uHaloB},N={window:2,tree:1,hearth:3,garland:4,table:5,shell:0},P={},F=e=>{let t=new l;t.setAttribute(`position`,new m(e.position,3)),t.setAttribute(`pcol`,new m(e.color,3));for(let n of[`t0`,`anim`,`seed`,`amp`])t.setAttribute(n,new m(e[n],1));return t},ie=(e,t)=>{let n={...M,uFx:{value:N[e]},uTap:{value:-1e3},uTapX:{value:0},uFlare:{value:0},uDrift:{value:0}};P[e]=new p({vertexShader:je,fragmentShader:Oe,uniforms:n});let r=new x(t,P[e]);return r.frustumCulled=!1,r},I=e=>{let n=new t;return n.add(ie(e,F(j[e]))),S.add(n),n},L={window:I(`window`),tree:I(`tree`),hearth:I(`hearth`),garland:I(`garland`),table:I(`table`)},R=j.table.floor,z={x0:-19,x1:19,floor:R,ceil:R+27,back:-36,front:24,rail:9},B={s:1.8,sill:R+9},V={x:-12.8,z:z.back+6.5,s:3.2},H={x:12.3,z:z.back+2.2,s:3.4};L.window.position.set(0,B.sill,z.back+.3),L.window.scale.setScalar(B.s),L.tree.position.set(V.x,R,V.z),L.tree.scale.setScalar(V.s),L.hearth.position.set(H.x,R,H.z),L.hearth.scale.setScalar(H.s),L.garland.position.set(0,z.ceil-.4,z.back+.6),L.garland.scale.set((z.x1-z.x0)/j.garland.width,2.2,2.2);let U=de({...z,rug:j.table.rug,win:[0,B.sill,j.window.ra*B.s,B.sill+j.window.spring*B.s],fire:[H.x,R+.6*H.s,H.z-.3*H.s],tree:[V.x,R+3.2*V.s,V.z+.5],candle:[0,j.table.top+.3,1.4],sconce:[6.9,R+17,z.back+.8]},M,y(`sgain`,6));if(S.add(U),r.has(`only`)){let e=r.get(`only`).split(`,`);for(let t in L)L[t].visible=e.includes(t);O.visible=e.includes(`bouquet`),U.visible=e.includes(`shell`)}let W=document.getElementById(`app`),oe=document.createElement(`div`);oe.className=`ax-logo`,oe.innerHTML=`LILY<span>.exe</span>`,W.appendChild(oe);let G=Ee(W,{name:i}),K=1,q=1,J=!1,se=.6,Y=.86,X={size:we(35,21),col:0,row:0,open:null,amt:0},le=new o,ue=(e,t,n)=>{le.set(t,n,.5).unproject(C).sub(C.position).normalize();let r=(e-C.position.z)/le.z;return[C.position.x+le.x*r,C.position.y+le.y*r]},fe=()=>{let e=document.getElementById(`stage-wrap`)||f.parentElement;K=Math.max(1,e.clientWidth||innerWidth),q=Math.max(1,e.clientHeight||innerHeight),v.setSize(K,q,!1),C.aspect=K/q,J=q<560,C.position.set(0,z.floor+15,20);let t=(z.x1+.5)/(C.position.z-z.back);C.fov=Math.min(75,Math.max(60,360/Math.PI*Math.atan(t/C.aspect)));let n=Math.atan2(z.ceil-C.position.y,C.position.z-z.back)+.03;C.rotation.set(n-C.fov*Math.PI/360,0,0),E.uDist.value=C.position.length(),C.updateProjectionMatrix(),C.updateMatrixWorld();let r=q>K;b.resize(),k.setSize(Math.ceil(b.cols/2),Math.ceil(b.rows/2)),M.uMaskTx.value.set(1/k.width,1/k.height),se=J?.32:r?.78:Math.min(.5,q*.4/K);let i=new o(0,L.garland.position.y-j.garland.sag*L.garland.scale.y,L.garland.position.z).project(C);Y=Math.min(J?.9:r?.88:.925,(i.y+1)/2-2/b.rows-se/5*.41*(K/q));{let e=new o(0,j.table.top,j.table.front).project(C),t=new o(j.table.rx,j.table.top,.1).project(C).x*.5*b.cols*2,n=Math.min(35,Math.max(17,Math.round(t*.3)*2+1)),r=X.size=we(n,Math.round(n*.6)),i=K/b.cols,a=q/b.rows;X.col=Math.round((b.cols-r.w)/2),X.row=Math.round((e.y+1)/2*b.rows)-1,X.open=null;let s=f.getBoundingClientRect();Object.assign(G.env.style,{left:`${s.left+(X.col+1)*i}px`,top:`${s.top+q-(X.row+1+r.eh)*a}px`,width:`${r.ew*i}px`,height:`${r.eh*a}px`})}};fe(),addEventListener(`resize`,fe);let Z=new n(2,2,{generateMipmaps:!1}),pe=new Uint8Array(100),me=[[`bouquet`,D,E.uTime],...Object.keys(L).map(e=>[e,L[e].children[0],M.uTime])].map(([e,t,n],r)=>({k:e,obj:t,mat:te(n,2,new o((r+1)/255,0,0))})),he=(e,t)=>{(Z.width!==k.width||Z.height!==k.height)&&Z.setSize(k.width,k.height);let n=me.map(e=>e.obj.material);me.forEach(e=>e.obj.material=e.mat);let r=U.visible;U.visible=!1,v.setRenderTarget(Z),v.render(S,C),U.visible=r;let i=Z.width,a=Z.height,o=Math.min(Math.max(0,Math.round(e*i)-2),i-5),s=Math.min(Math.max(0,Math.round(t*a)-2),a-5);v.readRenderTargetPixels(Z,o,s,5,5,pe),v.setRenderTarget(null),me.forEach((e,t)=>e.obj.material=n[t]);let c=null,l=1/0;for(let e=0;e<25;e++){let t=pe[e*4],n=(e%5-2)**2+(Math.floor(e/5)-2)**2;if(t&&n<l){var u;l=n,c=((u=me[t-1])==null?void 0:u.k)??null}}return c},ge=new o,_e=(e,t)=>{let n=f.getBoundingClientRect(),r=(e-n.left)/n.width,i=1-(t-n.top)/n.height,a=he(r,i);if(!a)return null;if(a===`bouquet`){let[e,t]=ue(.3,r*2-1,i*2-1);E.uTapAt.value.copy(O.worldToLocal(ge.set(e,t,.3))),E.uTapB.value=E.uTime.value}else{let e=P[a].uniforms,t=L[a].position.z,[n,o]=ue(t,r*2-1,i*2-1);e.uTapX.value=L[a].worldToLocal(ge.set(n,o,t)).x,e.uTap.value=M.uTime.value,e.uFlare.value=1}return a},Q={yaw:0,vel:0,drag:null};f.addEventListener(`pointerdown`,e=>{e.isPrimary&&(Q.drag={x:e.clientX,x0:e.clientX,y0:e.clientY,t0:e.timeStamp})}),addEventListener(`pointermove`,e=>{if(!Q.drag||!e.isPrimary)return;let t=e.clientX-Q.drag.x;Q.drag.x=e.clientX,Q.yaw+=t*.008,Q.vel=t*.008}),addEventListener(`pointerup`,e=>{let t=Q.drag;Q.drag=null,t&&e.isPrimary&&e.timeStamp-t.t0<400&&Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<12&&_e(e.clientX,e.clientY)}),addEventListener(`pointercancel`,()=>Q.drag=null);let $=0,ve=0,ye=!1,be=!1,xe=e=>{$+=e,M.uTime.value=a?Math.max($,j.built+1):$,E.uTime.value=a?Math.max($-Me,w.built):$-Me,Q.drag||(Q.yaw+=Q.vel,Q.vel*=.94);let t=Math.max(0,E.uTime.value-w.built);O.rotation.y=(a?0:.15*(t-2*(1-Math.exp(-t/2))))+Q.yaw,O.rotation.x=.06+(a?0:.03*Math.sin($*.17));let n=E.uTime.value>w.built-.3;ve+=(+!!n-ve)*Math.min(1,e*.9),b.words(`Für ${i}`,.5,Y,se,ve),M.uHaloB.value.set(0,2*Y-1,se*1.08*Math.max(ve,.001),se/5*(K/q)*1.7*Math.max(ve,.001)),!ye&&E.uTime.value>w.built+1.6&&(ye=!0,G.show(!0)),G.envelopeOpen!==X.open&&(X.open=G.envelopeOpen,b.picture(X.size.w,X.size.h,e=>Te(e,X.size,X.open))),X.amt=ye?a?1:Math.min(1,X.amt+e/1.4):0,b.place(X.col,X.row,X.amt,.9*(a?1:1+.1*Math.sin($*1.7))),!be&&ve>.6&&(be=!0,a||(P.tree.uniforms.uTap.value=M.uTime.value,P.garland.uniforms.uTap.value=M.uTime.value+1.4,P.garland.uniforms.uTapX.value=0));for(let t in P){let n=P[t].uniforms;n.uFlare.value<=0||(a||(n.uDrift.value+=e*2.4*n.uFlare.value),n.uFlare.value=Math.max(0,n.uFlare.value*Math.exp(-e*.55)-e*.01))}ee.quaternion.copy(O.quaternion),ee.visible=O.visible,v.setRenderTarget(k),v.render(A,C),v.setRenderTarget(null),b.render(S,C,$)},Se=performance.now(),Ce=e=>{requestAnimationFrame(Ce);let t=(e-Se)/1e3;Se=e,t>.25&&(t=1/60),xe(Math.max(0,t))};u?xe(0):requestAnimationFrame(Ce),(r.has(`debug`)||navigator.webdriver)&&(window.__ART={renderer:v,scene:S,camera:C,dots:b,letter:G,B:w,room:j,set:L,shell:U,envelope:X,bouquetDelay:Me,turn:O,touch:_e,pick:he,get clock(){return $},get name(){return{y:Y,w:se}},advance(e=1,t=1/30){for(let n=0;n<e;n++)xe(t)}})}export{Ne as startArt};