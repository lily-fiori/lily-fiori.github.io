import{r as e}from"./three.module-Cryd0F0r.js";import{An as t,F as n,H as r,I as i,J as a,Mn as o,On as s,V as c,a as l,cn as u,ct as d,dn as f,ft as p,i as m,kn as h,s as g,st as _,un as v,ut as y}from"./three.core-CY6ybwAq.js";import{c as b}from"./index-BtM9JY2N.js";var x=[`·`,`.`,`:`,`•`,`-`,`=`,`+`,`*`,`o`,`x`,`%`,`O`,`0`,`8`,`#`,`@`];function S(){let e=document.createElement(`canvas`);e.width=64*x.length,e.height=64;let t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`600 45px "IBM Plex Mono", ui-monospace, Menlo, Consolas, monospace`;let n=x.map(e=>{t.fillStyle=`#000`,t.fillRect(0,0,64,64),t.fillStyle=`#fff`,t.fillText(e,32,33.92);let n=t.getImageData(0,0,64,64).data,r=0;for(let e=0;e<n.length;e+=4)r+=n[e];return{g:e,s:r}}).sort((e,t)=>e.s-t.s);t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,n.forEach(({g:e},n)=>t.fillText(e,n*64+32,33.92));let i=new g(e);return i.colorSpace=``,i.minFilter=r,i.magFilter=c,i.generateMipmaps=!0,{tex:i,n:x.length,order:n.map(e=>e.g).join(``)}}function C(){let e=document.createElement(`canvas`);e.width=640,e.height=128;let t=e.getContext(`2d`),n=new g(e);n.colorSpace=``,n.minFilter=c,n.generateMipmaps=!1;let r=null;return{tex:n,aspect:e.width/e.height,set(i){if(i===r)return;r=i,t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textAlign=`left`,t.textBaseline=`middle`;let a=i.toUpperCase(),o=e=>`700 ${e}px system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`,s=92,c=e=>(t.font=o(e),[...a].reduce((n,r)=>n+t.measureText(r).width+e*.22,-e*.22));for(;c(s)>e.width*.94&&s>36;)s-=4;t.font=o(s);let l=(e.width-c(s))/2;for(let n of a)t.fillText(n,l,e.height/2+s*.04),l+=t.measureText(n).width+s*.22;n.needsUpdate=!0}}}var w=`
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
}`;function E(e,{cellCss:n=4.2,lo:l=.24,hi:u=1.05,gain:d=1.6,sat:p=1.25,glow:m=.22}={}){let g=S(),b=C(),x=new o(2,2,{type:i,minFilter:r,magFilter:c,generateMipmaps:!0,depthBuffer:!0}),E=new f({vertexShader:w,fragmentShader:T,uniforms:{uScene:{value:x.texture},uAtlas:{value:g.tex},uGrid:{value:new s(1,1)},uN:{value:g.n},uExpo:{value:e.toneMappingExposure},uTime:{value:0},uLo:{value:l},uHi:{value:u},uGain:{value:d},uSat:{value:p},uGlow:{value:m},uText:{value:b.tex},uTextRect:{value:new t(0,0,1,1)},uTextAmt:{value:0},uTextCol:{value:new h(1.9,1.45,.82)}},depthTest:!1,depthWrite:!1}),D=new a(new y(2,2),E);D.frustumCulled=!1;let O=new v;O.add(D);let k=new _(-1,1,1,-1,0,1),A=new s,j={on:!0,cellCss:n,cols:1,rows:1,order:g.order,resize(){e.getSize(A),j.cols=Math.max(24,Math.round(A.x/n)),j.rows=Math.max(24,Math.round(A.y/n)),x.setSize(j.cols*2,j.rows*2),E.uniforms.uGrid.value.set(j.cols,j.rows)},words(e,t,n,r,i){b.set(e);let a=r/b.aspect*(A.x/Math.max(1,A.y));E.uniforms.uTextRect.value.set(t-r/2,n-a/2,r,a),E.uniforms.uTextAmt.value=i},render(t,n,r=0){if(!j.on)return e.render(t,n);E.uniforms.uTime.value=r,E.uniforms.uExpo.value=e.toneMappingExposure,e.setRenderTarget(x),e.render(t,n),e.setRenderTarget(null),e.render(O,k)},dispose(){x.dispose(),E.dispose(),g.tex.dispose()}};return j}var D=Math.PI*2,O=(e,t,n)=>Math.max(t,Math.min(n,e)),k=(e,t,n)=>e+(t-e)*n,A=(e,t,n)=>[k(e[0],t[0],n),k(e[1],t[1],n),k(e[2],t[2],n)],j=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},M=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],N=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],P=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function F(e){let t=j(M(e,Math.abs(e[1])<.9?[0,1,0]:[1,0,0]));return[t,M(e,t)]}var I={stargazer:{edge:[1,.9,.93],heart:[.97,.36,.6],deep:[.72,.06,.3],spot:[.48,.02,.14],throat:[.95,.75,.55]},casablanca:{edge:[.98,.95,.86],heart:[.97,.93,.8],deep:[.86,.86,.66],spot:null,throat:[.62,.8,.36]},blush:{edge:[1,.86,.88],heart:[.98,.62,.72],deep:[.86,.36,.5],spot:[.62,.12,.28],throat:[.96,.8,.6]}};function ee({seed:e=11,density:t=1}={}){let n=b(e),r=(e=0,t=1)=>e+(t-e)*n(),i=[],a=[],o=[],s=[],c=[],l=(e,t,n,r,l=0)=>{i.push(e[0],e[1],e[2]),a.push(t[0],t[1],t[2]),o.push(n[0],n[1],n[2]),s.push(r),c.push(l)},u=e=>Math.max(1,Math.round(e*t)),d=[0,-.85,0],f=(e,t,i,a,o,s)=>{let c=N(d,N(t,d,-1),.25),f=u(Math.round(260*Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])));for(let u=0;u<f;u++){let d=u/f,p=1-d,m=[0,1,2].map(n=>p*p*e[n]+2*p*d*c[n]+d*d*t[n]),[h,g]=F(j([0,1,2].map(n=>2*p*(c[n]-e[n])+2*d*(t[n]-c[n])))),_=r(0,D),v=N(P(h,Math.cos(_)*i),g,Math.sin(_)*i);l(N(m,v),A(a,[.2,.36,.16],.25*n()),j(v),k(o,s,d))}},p=(e,t,i,a,o)=>{let s=I[a],c=j(t),[d,f]=F(c),p=r(0,D);for(let t=0;t<6;t++){let a=t%2==1,m=p+t*D/6,h=N(P(d,Math.cos(m)),f,Math.sin(m)),g=N(P(d,-Math.sin(m)),f,Math.cos(m)),_=i*(a?.96:1)*r(.94,1.06),v=i*(a?.21:.17),y=r(.42,.55),b=r(1.85,2.15),x=[[0,0]],S=.035*i,C=.02*i;for(let e=1;e<=48;e++){let t=e/48,n=y+(b-y)*t**1.6;S+=Math.sin(n)*_/48,C+=Math.cos(n)*_/48,x.push([S,C,n])}x[0]=[.035*i,.02*i,y];let w=e=>v*Math.sin(Math.PI*e**.72)**.8*(1-.12*e),T=r(0,D),E=u(a?1700:1450);for(let t=0;t<E;t++){let t=r(.02,1),a=r(-1,1);if(n()<.28&&(a=Math.sign(a||1)*r(.82,1)),n()>w(t)/v&&n()>.15)continue;let[u,d,f]=x[Math.min(48,Math.floor(t*48))];N(P(h,Math.sin(f)),c,Math.cos(f));let p=N(P(h,-Math.cos(f)),c,Math.sin(f)),m=w(t),_=.07*i*Math.sin(t*23+T+a*2)*Math.abs(a)**2.4*(.35+.65*t),y=.55*a*a*m,b=N(N(e,h,u),c,d);b=N(b,g,a*m),b=N(b,p,y+_);let S=Math.exp(-((a/.62)**2))*(1-.5*t*t),C=A(s.edge,A(s.heart,s.deep,O(1.2-t*1.6,0,1)*.8),S);t<.2&&(C=A(s.throat,C,t/.2)),C=P(C,k(.42,1,t**.6)*k(.72,1,Math.abs(a)));let E=0;s.spot&&t>.12&&t<.62&&n()<.3*S?(C=s.spot,E=.012*i):!s.spot&&t>.08&&t<.42&&n()<.12*S&&(C=[1,1,.97],E=.014*i),E&&(b=N(b,p,E));let D=j(N(p,g,-a*.6));l(b,C,D,o+t*1.15+r(0,.18),+(Math.abs(a)>.9))}}for(let t=0;t<7;t++){let n=t===6,a=p+t*D/6+.5,s=N(P(d,Math.cos(a)),f,Math.sin(a)),m=i*(n?.92:.8)*r(.94,1.04),h=n?.08:.42,g=u(n?110:80),_=e;for(let t=0;t<g;t++){let r=t/g,i=N(N(e,c,m*r),s,m*h*r*r);l(i,n?[.72,.86,.6]:[.82,.9,.7],j(N(s,c)),o+.9+r*.5),_=i}let v=u(n?60:90);for(let e=0;e<v;e++){let e=j([r(-1,1),r(-1,1),r(-1,1)]),t=i*(n?.03:.025),u=n?1:2.2,p=N(P(d,-Math.sin(a)),f,Math.cos(a)),m=N(N(N(_,p,e[0]*t*u),c,e[1]*t),s,e[2]*t);l(m,n?[.55,.68,.3]:[.72,.26,.07],e,o+1.4+r(0,.2),+!n)}}},m=(e,t,n,i)=>{let a=j(t),[o,s]=F(a),c=u(700);for(let t=0;t<c;t++){let t=r(0,1),c=n*.13*Math.sin(Math.PI*t**.55)**.9,u=r(0,D),d=1+.12*Math.cos(u*6),f=N(P(o,Math.cos(u)*c*d),s,Math.sin(u)*c*d),p=N(N(e,a,n*t),f);l(p,A([.42,.62,.3],[.92,.55,.66],O((t-.35)*1.4,0,1)),j(f),i+t*.6)}},h=[],g=[`stargazer`,`casablanca`,`blush`],_=[[0,1.95,.3],[-1.58,.92,.5],[1.58,1,.45]];for(let e=0;e<3;e++){let[t,n,i]=_[e];h.push({p:[t+r(-.05,.05),n+r(-.05,.05),i],kind:`lily`,v:g[e],size:e?r(1.12,1.18):1.28,t:2.6+e*.55})}for(let[e,t,n]of[[-.95,2.35,-.2],[.92,2.5,-.25],[.05,.55,.9]])h.push({p:[e,t+r(0,.12),n],kind:`bud`,size:r(.6,.72),t:2.2+r(0,.5)});for(let e of h){let t=j([e.p[0],0,e.p[2]]),n=e.kind===`bud`?j(N([0,1,0],t,.25)):j(N(N([0,.55,0],t,.6),[0,0,1],.9));if(f(N(d,[r(-.08,.08),-1.25,r(-.08,.08)]),e.p,.028,[.28,.52,.22],.6,2.2+(e.t-2.2)*.3),e.kind===`lily`){for(let n=0;n<2;n++){let n=r(.35,.65),i=A(d,e.p,n),a=j(N([r(-1,1),.6,r(-1,1)],t,.6)),[o]=F(a),s=u(170);for(let e=0;e<s;e++){let e=r(0,1),t=r(-1,1),s=.05*Math.sin(Math.PI*e);l(N(N(i,a,.42*e),o,t*s),[.22,.46,.2],j(M(a,o)),1.6+n+e*.4)}}p(e.p,n,e.size,e.v,e.t)}else m(e.p,n,e.size,e.t)}for(let e=0;e<6;e++){let t=e/6*D+.25,i=[Math.cos(t),0,Math.sin(t)],a=N([0,-.35+r(0,.45),0],i,1.35+r(0,.3));f(N(d,[0,-1.2,0]),a,.012,[.4,.52,.45],1.2,2.4);for(let e=0;e<7;e++){let t=.4+e*.085,o=A(d,a,t);for(let e of[-1,1]){let[s]=F(j(N(a,d,-1))),c=N(o,s,e*.09),f=.065+.03*(1-t),p=u(55);for(let e=0;e<p;e++){let e=r(0,D),a=Math.sqrt(n());l(N(N(c,s,Math.cos(e)*f*a),[0,1,0],Math.sin(e)*f*a),A([.42,.58,.52],[.62,.72,.68],n()*.5),j(N(i,[0,.4,0])),2+t*1.4)}}}}for(let e=0;e<7;e++){let t=e*2.4+.9,n=[Math.cos(t)*r(.75,1.2),r(-.1,.45),Math.sin(t)*r(.75,1.2)];f(N(d,[0,-1.2,0]),n,.008,[.5,.62,.45],1.4,3.2);for(let e=0;e<26;e++){let e=N(n,j([r(-1,1),r(-.6,1),r(-1,1)]),r(.04,.28)),t=u(5);for(let n=0;n<t;n++)l(N(e,j([r(-1,1),r(-1,1),r(-1,1)]),.014),[.78,.78,.74],[0,1,0],4.3+r(0,1.4),1)}}let v=e=>e<d[1]?k(.1,.33,O((e+2.1)/(d[1]+2.1),0,1)):.33+1.02*((e-d[1])/1.3)**.85;for(let[e,t,i,a]of[[0,[.95,.9,.78],.75,.02],[1,[.12,.3,.22],1,-.18]]){let o=u(5200);for(let s=0;s<o;s++){let o=r(-2.1,a),s=r(0,D),c=Math.atan2(Math.sin(s-Math.PI/2),Math.cos(s-Math.PI/2));if(Math.abs(c)<i&&o>d[1]+.15)continue;let u=v(o)*(e?1.04:.98)+.03*Math.sin(s*7+o*3)*O(o-d[1],0,1),f=[Math.cos(s)*u,o+.06*Math.sin(s*3+e)*O(o-d[1],0,1),Math.sin(s)*u];l(f,P(t,.88+.12*n()),j(e?[f[0],.2,f[2]]:[-f[0],.3,-f[2]]),.9+(o+2.1)*.55)}}let y=[1,.76,.36];for(let e=0;e<u(1400);e++){let e=r(0,D),t=r(-.98,-.8);l([Math.cos(e)*.37,t,Math.sin(e)*.37],P(y,r(.85,1.05)),[Math.cos(e),0,Math.sin(e)],5.2+r(0,.3),+(n()<.08))}let x=[0,-.88,.4];for(let e of[-1,1]){for(let t=0;t<u(700);t++){let t=r(0,D),i=r(-1,1)*.05;l(N(x,[e*(.2+.2*Math.cos(t)),.13*Math.sin(t)+i,.04*Math.sin(t)],1),P(y,r(.85,1.05)),[0,0,1],5.5+r(0,.4),+(n()<.08))}for(let t=0;t<u(380);t++){let t=r(0,1);l(N(x,[e*(.05+.18*t)+r(-.03,.03),-.62*t,.05+.08*t]),P(y,r(.8,1)),[0,0,1],5.8+t*.4)}}let S=h.filter(e=>e.kind===`lily`).length,C=0;for(let e of s)e>C&&(C=e);return{count:i.length/3,position:new Float32Array(i),color:new Float32Array(a),normal:new Float32Array(o),t0:new Float32Array(s),glint:new Float32Array(c),lilies:S,buds:h.length-S,built:C+.5}}var L=Math.PI*2,R=(e,t,n)=>Math.max(t,Math.min(n,e)),z=(e,t,n)=>e+(t-e)*n,B=(e,t,n)=>[z(e[0],t[0],n),z(e[1],t[1],n),z(e[2],t[2],n)],V=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],H=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],te=e=>{let t=Math.sin(e)*43758.5453;return t-Math.floor(t)},U={still:0,light:1,flame:2,smoke:3,window:4,snow:5,star:6,meteor:7},W=3.9,G=[[2.4,1.6,.75],[2.4,1.6,.75],[2.3,1.25,.32],[2.2,.32,.26],[.75,1.15,2.4],[2.2,.62,1.05]];function K(){let e=[],t=[],n=[],r=[],i=[],a=[];return{put(o,s,c,l=U.still,u=0,d=0){e.push(o[0],o[1],o[2]),t.push(s[0],s[1],s[2]),n.push(c),r.push(l),i.push(u),a.push(d)},done(o={}){return{position:new Float32Array(e),color:new Float32Array(t),t0:new Float32Array(n),anim:new Float32Array(r),seed:new Float32Array(i),amp:new Float32Array(a),count:n.length,...o}}}}function ne({seed:e=7,density:t=1}={}){let n=b(e),r=(e=0,t=1)=>e+(t-e)*n(),i=e=>Math.max(1,Math.round(e*t)),a=e=>e[Math.floor(n()*e.length)%e.length],o=(e,t,i,a,o,s,c=0)=>{for(let l=0;l<a;l++){let a=n(),l=r(-1,1),[u,d,f,p]=t(a);e.put([u+f*l*i*.5,d+p*l*i*.5,c],o(a,l),s(a))}},s=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t)||1;return a=>[z(e,n,a),z(t,r,a),-(r-t)/i,(n-e)/i]},c=(e,t,i,a,o)=>{for(let s=0;s<a;s++)e.put(t,[1,1,1],o+r(0,.25),U.flame,n(),i)},l=(e,t,a,o,s,c=[.45,.55,.7])=>{let l=i(Math.round(900*a*a*40)+24);for(let i=0;i<l;i++){let i=r(0,L),l=Math.sqrt(n()),u=Math.cos(i)*l,d=Math.sin(i)*l,f=Math.sqrt(Math.max(0,1-l*l)),p=Math.max(0,u*c[0]+d*c[1]+f*c[2]),m=l**6*.35;e.put([t[0]+u*a,t[1]+d*a,t[2]+f*a],V(o,.28+.9*p+m),s)}for(let i=0;i<3;i++)e.put([t[0]+a*.38+r(-.01,.01),t[1]+a*.42+r(-.01,.01),t[2]+a*.85],[2.2,2.1,1.9],s+.3,U.light,n())};return{window:(()=>{let e=K(),t=2.5,a=4.1,l=.14,u=e=>a+Math.sqrt(Math.max(0,t*t-e*e)),d=1.12;for(let t=0;t<i(110);t++){let t=r(-2.3,2.3),i=r(2.2,u(t)-.2),a=n();e.put([t*d,i*d,-3],B([.55,.62,.9],[.95,.85,.7],a),r(.1,1.1),U.star,n())}let f=[1.62,4.4],p=.44,m=[[-.18,.12,.2],[.16,.2,.13],[.05,-.16,.17],[-.22,-.18,.09]];for(let t=0;t<i(1300);t++){let t=r(0,L),i=Math.sqrt(n())*p,a=Math.cos(t)*i,o=Math.sin(t)*i,s=V([1,.95,.82],1.75-.5*(i/p)**3);for(let[e,t,n]of m)Math.hypot(a-e*p*2,o-t*p*2)<n*p*2&&(s=V(s,.62));e.put([(f[0]+a)*d,(f[1]+o)*d,-3.5],s,.15+i/p*.5)}for(let t=0;t<i(420);t++){let t=r(0,L),i=p*(1.08+n()**1.6*1.1),a=1-(i-p)/(p*1.2);e.put([(f[0]+Math.cos(t)*i)*d,(f[1]+Math.sin(t)*i)*d,-3.5],V([.32,.34,.45],.22*a*a),.6+n()*.5)}for(let a=0;a<i(700);a++){let i=r(-2.5,t),a=.6+.22*Math.sin(i*1.3+1)+.08*Math.sin(i*4.1),o=n();e.put([i*d,(a-o*.35)*d,-4.2],V([.42,.46,.6],.16*(1-o*.7)),.35+n()*.4)}let h=[];for(let e=-2.6;e<2.6;){let t=r(.42,.78);h.push({x0:e,x1:e+t,h:r(.3,.75),gable:n()<.72,chimney:n()<.55}),e+=t+r(.02,.08)}let g=0;h.forEach((e,t)=>{Math.abs((e.x0+e.x1)/2+.8)<Math.abs((h[g].x0+h[g].x1)/2+.8)&&(g=t)}),Object.assign(h[g],{x1:h[g].x0+.4,h:1.25,gable:!0,chimney:!1,tower:!0});let _=[.78,.82,.95];for(let a of h){let{x0:o,x1:s,h:c}=a,l=s-o,u=a.tower?c+.75:c+l*.42,f=.5+(o+t)*.12,p=e=>a.gable?c+(u-c)*(1-Math.abs((e-(o+s)/2)/(l/2))):c+.06;for(let t=0;t<i(Math.round(150*l));t++){let t=r(o-.03,s+.03),n=p(R(t,o,s))-r(0,.07);e.put([t*d,n*d,-2.98],V(_,r(.55,.8)),f+.35)}let m=a.tower?2:1,h=a.tower?1:Math.max(1,Math.round(l/.3));for(let t=0;t<m;t++)for(let s=0;s<h;s++){if(n()<.35&&!a.tower)continue;let u=o+l*(s+.5)/h,p=a.tower?c*(.45+t*.3):c*.5,m=n(),g=a.tower&&t===1?[1.5,1.35,.9]:B([1.6,.95,.38],[1.4,.7,.25],n());for(let t=0;t<i(10);t++)e.put([(u+r(-.05,.05))*d,(p+r(-.06,.06))*d,-2.99],g,f+.5+r(0,.4),U.window,m)}if(a.chimney){let t=o+l*r(.2,.75),a=p(t);for(let n=0;n<i(30);n++)e.put([(t+r(-.04,.04))*d,(a+r(0,.18))*d,-3],V([.12,.1,.16],.5),f+.3);for(let o=0;o<i(46);o++)e.put([t*d,(a+.2)*d,-3.05],[.3,.31,.4],f+.6+r(0,.3),U.smoke,n(),r(1,1.6))}}for(let a=0;a<i(600);a++){let i=r(-2.5,t),a=r(0,.12)+.03*Math.sin(i*9);e.put([i*d,a*d,-2.7],V(_,r(.32,.5)),.4+n()*.3)}for(let t=0;t<i(150);t++){let t=r(-2.38,2.38),i=u(t)-.12;e.put([t,r(.1,i),-.9],V([.85,.9,1],r(.45,.85)),r(.6,1.6),U.snow,n(),i)}for(let t=0,n=i(90);t<n;t++)e.put([-2.25,5.15,-1],V([2.4,2.25,1.9],1.4),0,U.meteor,t/n);for(let a=0;a<i(520);a++){let i=r(-2.5,t),a=.12+.1*Math.sin(i*2.3+.7)+.05*Math.sin(i*7.1);e.put([i,r(0,a),-.12],V(_,r(.5,.75)*(.7+.3*n())),1.2+n()*.4)}for(let[a,o,s]of[[-2.5,0,1],[t,0,-1]])for(let t=0;t<i(150);t++){let t=n()**2.2*.9,i=r(0,Math.PI/2);e.put([a+s*Math.cos(i)*t,o+Math.sin(i)*t+.08,-.05],V([.55,.68,.9],.3*(1-t)),1.6+n()*.4)}let v=()=>V([.95,.6,.27],.72+.06*n()),y=(e,t)=>n=>.8+(z(e,t,n)+.2)/7,b=(t,n,r,a,c)=>o(e,s(t,n,r,a),c,i(Math.round(140*Math.hypot(r-t,a-n)*c*8)),v,y(n,a));b(-2.5-l/2,-.1,-2.5-l/2,a,l),b(2.57,-.1,2.57,a,l),o(e,(e=>t=>{let n=t*Math.PI;return[Math.cos(n)*e,a+Math.sin(n)*e,Math.cos(n),Math.sin(n)]})(2.57),l,i(Math.round(140*Math.PI*t*l*8)),v,e=>1.5+Math.sin(e*Math.PI)*.4);for(let t=0;t<i(520);t++)e.put([r(-2.8,2.8),r(-.12,0),.4],v(),.8+n()*.2);for(let t of[-1.65,1.65]){for(let n=0;n<i(70);n++){let n=r(0,L);e.put([t+Math.cos(n)*.065,r(0,.34),.2+Math.sin(n)*.065],V([.75,.68,.55],.35+.4*Math.max(0,Math.cos(n-1))),1.9)}c(e,[t,.36,.2],.16,i(36),3)}return e.done({width:5.98,height:6.739999999999999})})(),tree:(()=>{let e=K(),t=6.4,o=1.65,s=.6,c=Array.from({length:6},(e,t)=>({yb:s+t*4.800000000000001/6,wb:o*(1-t/6*.88)})),u=[];c.forEach((e,t)=>{u.push([e.wb,e.yb]);let n=c[t+1];n&&u.push([n.wb*.52,n.yb+.16])}),u.push([0,t]);let d=e=>{let t=0;for(let n=0;n+1<u.length;n++){let[r,i]=u[n],[a,o]=u[n+1];(e-i)*(e-o)<=0&&i!==o&&(t=Math.max(t,z(r,a,(e-i)/(o-i))))}return t},f=e=>.9+e/t*1.4;for(let t=0;t+1<u.length;t++){let[a,o]=u[t],[s,c]=u[t+1],l=i(Math.round(130*Math.hypot(s-a,c-o)));for(let t=0;t<l;t++){let t=n(),i=z(a,s,t)+r(-.04,.04),l=z(o,c,t)+r(-.04,.04),u=o>c&&n()<.3?V([.7,.76,.88],.5):V([.1,.36,.14],.8+.4*n());for(let t of[-1,1])e.put([t*i,l,r(-.04,.04)],u,f(l)+r(0,.1))}}c.forEach((t,a)=>{if(a)for(let a=0;a<i(Math.round(70*t.wb));a++){let i=r(-t.wb,t.wb)*.96,a=t.yb+.16-.12*Math.abs(Math.sin(i*6));e.put([i,a,.02],V([.06,.22,.09],.7+.4*n()),f(a))}});for(let t=0;t<i(1300);t++){let t=r(s,6.2),i=d(t);i<=.05||e.put([r(-i,i)*.95,t,r(-.1,.05)],V([.025,.1,.045],.5+.7*n()),f(t)+r(0,.2))}for(let t=0;t<i(160);t++)e.put([r(-.2,.2),r(0,.65),-.02],V([.22,.11,.05],.5+.3*n()),.8);for(let s=0;s<4;s++){let c=1.25+s*1.22,l=c-.55;for(let s=-1.65;s<=o;s+=.27){let u=(s+o)/(2*o),f=z(c,l,u)-1.12*u*(1-u);if(Math.abs(s)>d(f)*.9)continue;let p=a(G),m=n();for(let n=0;n<i(5);n++)e.put([s+r(-.035,.035),f+r(-.035,.035),.12],p,2.35+f/t*1.15,U.light,m)}}let p=[[.62,.04,.07],[.85,.58,.16],[.72,.74,.8],[.85,.28,.45]];for(let n=0;n<i(11);n++){let i=r(1,5.1000000000000005),a=d(i);l(e,[r(-a,a)*.7,i,.1],r(.11,.15),p[n%p.length],2+i/t*.8)}for(let t=0;t<i(480);t++){let t=r(0,L),i=Math.abs(Math.cos(t*5/2))**3,a=Math.sqrt(n())*(.12+.32*i);e.put([Math.sin(t)*a,6.7+Math.cos(t)*a,.15],V([2.2,1.6,.6],.8+.6*(1-a/.44)),3.65+n()*.15,U.light,n()*.15)}for(let t of[{x:-.95,z:1,w:.8,h:.55,d:.55,c:[.42,.03,.06],rib:[.95,.72,.3]},{x:.25,z:1.35,w:.62,h:.42,d:.5,c:[.62,.58,.5],rib:[.55,.05,.1]},{x:1.05,z:.85,w:.7,h:.66,d:.6,c:[.05,.22,.13],rib:[.95,.72,.3]}]){let a=2+t.x*.1,o=(e,t)=>Math.abs(e-.5)*t<.05;for(let r=0;r<i(Math.round(900*t.w*t.h));r++){let r=n(),i=n();e.put([t.x+(r-.5)*t.w,i*t.h,t.z+t.d/2],o(r,t.w)?V(t.rib,.7):V(t.c,.55+.15*n()),a)}for(let r=0;r<i(Math.round(700*t.w*t.d));r++){let r=n(),i=n();e.put([t.x+(r-.5)*t.w,t.h,t.z+(i-.5)*t.d],o(r,t.w)||o(i,t.d)?V(t.rib,.9):V(t.c,.8+.15*n()),a+.1)}for(let r=0;r<i(Math.round(600*t.h*t.d));r++){let r=n(),i=n();e.put([t.x+t.w/2,r*t.h,t.z+(i-.5)*t.d],V(t.c,.32),a)}for(let n of[-1,1])for(let o=0;o<i(60);o++){let i=r(0,L);e.put([t.x+n*(.08+.07*Math.cos(i)),t.h+.06+.06*Math.sin(i),t.z],V(t.rib,1),a+.3)}}return e.done({width:2*o,height:7.15})})(),hearth:(()=>{let e=K(),t=1.7,a=1.02,l=1.72,u=2.55;for(let n=0;n<i(2600);n++){let n=r(-1.7,t),i=r(0,u);if(Math.abs(n)<a&&i<l)continue;let o=Math.floor(i/.16),s=(n+o%2*.18)/.36;if(i-o*.16<.03||s-Math.floor(s)<.08)continue;let c=.75+.45*te(Math.floor(s)*12.9+o*78.2),d=Math.exp(-Math.max(0,Math.hypot(n/1.4,(i-.6)/1.6)-.55)*2.4);e.put([n,i,0],V([.24,.075,.04],c*(.3+.8*d)),1+i/u*.8+r(0,.1))}let d=(t,r,a,c,l)=>o(e,s(t,r,a,c),.07,i(Math.round(110*Math.hypot(a-t,c-r))),()=>V(l,.8+.3*n()),e=>1+z(r,c,e)*.3,.02),f=[.5,.36,.24],p=[.75,.3,.08];d(-1.7,0,-1.7,u,f),d(t,0,t,u,f),d(-1.02,0,-1.02,l,p),d(a,0,a,l,p),d(-1.02,l,a,l,p);for(let t=0;t<i(1500);t++){let t=r(-1.02,a),n=r(0,l),i=Math.exp(-((t/.7)**2)-((n-.55)/.8)**2);e.put([t*.9,n,-.55],V([.3,.07,.015],.15+.9*i),1.4)}for(let t=0;t<i(1800);t++){let t=r(-1.98,1.98),i=r(u,2.75),a=i>2.71;e.put([t,i,.18],V([.5,.42,.33],a?.75:.42+.08*n()),1.9+n()*.15)}for(let t=0;t<i(900);t++){let t=r(-1.7-.15,1.8499999999999999),n=r(0,.75),i=Math.exp(-((t/1.1)**2)-(n/.8)**2);e.put([t,.02,n],V([.32,.26,.2],.25+.55*i),1)}for(let[t,a,o,s,c]of[[-.6,.2,.5,.14,-.12],[-.45,.16,.65,.16,.12],[-.25,.36,.35,.4,.05]])for(let l=0;l<i(420);l++){let i=n(),l=r(-.2,Math.PI+.2),u=[z(t,o,i),z(a,s,i)+Math.sin(l)*.09,-.28+c+Math.cos(l)*.09],d=Math.sin(l)>.6&&n()<.18;e.put(u,d?[1.8,.42,.06]:V([.16,.07,.03],.5+.5*n()),d?2.9+r(0,.4):1.2,d?U.light:U.still,n())}for(let t=0;t<9;t++){let n=z(-.62,.62,t/8)+r(-.05,.05),a=.62+.75*Math.exp(-((n/.42)**2))*r(.8,1.1);c(e,[n,.36,-.3+r(-.08,.08)],a,i(150),2.9+Math.abs(n)*.3)}let m=[[.5,.03,.06],[.05,.25,.12],[.7,.64,.55]];[-1.12,0,1.12].forEach((t,a)=>{let o=2.53;for(let s=0;s<i(900);s++){let i=n()<.62,s=i?r(-.17,.17):r(-.17,.32),c=i?r(1.7499999999999998,2.4099999999999997):r(1.5099999999999998,1.8099999999999998);if(!i&&Math.hypot((s-.06)/.27,(c-1.6599999999999997)/.16)>1)continue;let l=m[a];a===2&&Math.floor((c-o)/.11)%2==0&&(l=[.5,.04,.07]),e.put([t+s,c,.25],V(l,.42+.35*(.5+s)),2.2+a*.1)}for(let n=0;n<i(260);n++)e.put([t+r(-.2,.2),r(2.36,o)+r(-.02,.02),.27],V([.85,.85,.82],r(.5,.7)),2.3+a*.1)});for(let[t,n]of[[-1.62,.52],[-1.38,.36],[1.5,.44]]){for(let a=0;a<i(110);a++){let i=r(-.4,Math.PI+.4);e.put([t+Math.cos(i)*.07,2.75+r(0,n),.12+Math.sin(i)*.07],V([.82,.74,.6],.35+.45*Math.max(0,Math.cos(i-1.2))),2)}c(e,[t,2.77+n,.12],.16,i(36),3.1)}for(let t=0;t<i(900);t++){let t=r(-1.2,1.2),i=2.75+Math.abs(r(-.12,.12))*(1-Math.abs(t)/1.4),a=n()<.06;e.put([t,i+r(0,.06),.1+r(-.08,.1)],a?[.7,.05,.06]:V([.05,.19,.08],.6+.6*n()),2.1)}let h=[0,3.8];for(let t=0;t<i(2e3);t++){let t=r(0,L),i=.5+r(-.13,.13),a=n()<.05;e.put([h[0]+Math.cos(t)*i,h[1]+Math.sin(t)*i,.08+r(0,.06)],a?[.75,.05,.06]:V([.04,.17,.07],.55+.7*n()*(i>.5?1.2:.8)),2.3+t*.05)}for(let t=0;t<i(14);t++){let i=t/14*L+.2;for(let a=0;a<4;a++)e.put([h[0]+Math.cos(i)*.52+r(-.02,.02),h[1]+Math.sin(i)*.52+r(-.02,.02),.16],G[t%3],3.3+t*.03,U.light,n())}for(let t of[-1,1]){for(let a=0;a<i(220);a++){let i=r(0,L),a=Math.sqrt(n());e.put([h[0]+t*(.13+.12*Math.cos(i)*a),h[1]-.52+.09*Math.sin(i)*a,.2],V([.62,.04,.07],.6+.4*a),2.6)}for(let r=0;r<i(90);r++){let r=n();e.put([h[0]+t*(.04+.12*r),h[1]-.56-.38*r,.2],V([.55,.04,.06],.7),2.7)}}return e.done({width:4,height:h[1]+.7})})(),garland:(()=>{let e=K(),t=.75,a=[t,.4,t],o=Array.from({length:4},(e,t)=>-5+10*t/3),s=e=>{let t=R(Math.floor((e+5)/10*3),0,2),n=o[t],r=o[t+1],i=(e-n)/(r-n);return-a[t]*4*i*(1-i)};for(let t=0;t<i(5200);t++){let t=r(-5.2,5.2),i=s(R(t,-5,5)),a=n()**.6*.2,o=r(0,L),c=V(B([.025,.1,.05],[.07,.22,.1],a/.2),.7+.6*n());e.put([t,i+Math.sin(o)*a,Math.cos(o)*a],n()<.04?[.7,.05,.06]:c,1.4+(t+5)/10*.8)}for(let t=-4.84;t<5;t+=.32){let a=G[Math.floor(n()*G.length)],o=n();for(let n=0;n<i(6);n++)e.put([t+r(-.03,.03),s(t)-.12+r(-.04,.02),.2],a,2.5+(t+5)/10*.9,U.light,o)}for(let t of o)for(let a of[-1,1]){for(let o=0;o<i(160);o++){let i=r(0,L),o=Math.sqrt(n());e.put([t+a*(.15+.13*Math.cos(i)*o),-.05+.1*Math.sin(i)*o,.25],V([.62,.04,.07],.55+.45*o),2.2)}for(let r=0;r<i(70);r++){let r=n();e.put([t+a*(.04+.1*r),-.1-.4*r,.25],V([.55,.04,.06],.7),2.3)}}for(let t=0;t<3;t++){if(t===1)continue;let n=(o[t]+o[t+1])/2,r=.35+t%2*.2;for(let o=0;o<i(26);o++)e.put([n,-a[t]-o/26*r,.05],[.45,.34,.14],2.4);l(e,[n,-a[t]-r-.14,.05],.14,[[.85,.58,.16],[.62,.04,.07],[.72,.74,.8]][t%3],2.5)}return e.done({width:10,height:1.55})})(),table:(()=>{let e=K(),t=-2.15,a=1.95,o=1.1,s=-4.2;for(let s=0;s<i(4200);s++){let i=r(0,L),s=Math.sqrt(n()),c=Math.cos(i)*s*a,l=Math.sin(i)*s*o+.1,u=.8+.2*Math.sin(c*9+Math.sin(l*3)*2),d=.5+.6*Math.exp(-(((Math.abs(c)-1.3)/.55)**2)-((l-.6)/.5)**2);e.put([c,t,l],V([.24,.12,.05],.35*u*d),.5+s*.4)}for(let n=0;n<i(1500);n++){let n=r(.05,Math.PI-.05);e.put([Math.cos(n)*a,t-r(0,.14),Math.sin(n)*o+.1],V([.36,.19,.08],.55+.3*Math.sin(n)),.6)}for(let t=0;t<i(700);t++){let t=r(s,-2.29),n=r(-.2,Math.PI+.2),i=.22+.3*R((-3.7-t)/.5,0,1)**2;e.put([Math.cos(n)*i,t,Math.sin(n)*i],V([.2,.1,.045],.3+.3*Math.max(0,Math.cos(n-1.3))),.45)}for(let n of[-1.4,1.4]){for(let a=0;a<i(60);a++){let i=r(0,L);e.put([n+Math.cos(i)*.11,t+r(0,.07),.6+Math.sin(i)*.11],V([.8,.78,.75],.5),1)}c(e,[n,-2.07,.6],.13,i(32),3)}for(let t=0;t<i(40);t++){let a=t/40*L,o=1+.15*Math.sin(a*3),s=[Math.cos(a)*o*.95,-2.12,Math.sin(a)*o*.55+.12];for(let a=0;a<i(2);a++)e.put(H(s,[r(-.02,.02),0,r(-.02,.02)]),[2.2,1.45,.62],3.2+t*.014,U.light,n())}return l(e,[-.85,-2.03,.75],.12,[.85,.58,.16],1.6),l(e,[.95,-2.05,.8],.1,[.62,.04,.07],1.6),e.done({floor:s,top:t})})(),built:W}}var q=[[`Liebe Sila, höre zu,`,`ein herzensguter Mensch bist du,`,`Das sagt man dir nicht jeden Tag,`,`Und trotzdem für andre da.`],[`Du liest die Bücher Seit’ für Seit’,`,`doch Filme? Lücken weit und breit,`,`Und Süßkartoffeln, goldbraun und frisch,`,`kommen als Pommes auf den Tisch.`],[`Dein Bett ist voll mit Kuscheltieren,`,`die jeden freien Platz blockieren,`,`Doch Liebling deiner Kuschelgala,`,`bleibt nur einer, dein Koala.`],[`Mit Mathe, da hapert’s,`,`und manche Rechnung fängst du zweimal an.`,`Doch Geld gibst du gern aus…`],[`Und klopft der Grinch an deine Tür,`,`klaut er dir nichts, er bleibt bei dir,`,`Sein Herz, sonst viel zu eng und klein,`,`wächst neben dir ganz von allein.`],[`Drum sag ich’s heut mal ohne Scherz,`,`Ich dank dir für dein großes Herz,`,`Was du so tust, ich staune jedes Mal,`,`Du bist als Mensch einfach genial.`,`O Sila, bleib so, wie du bist,`,`weil’s mit dir einfach schöner ist.`]],J=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function re(e,t,n,r,i,a){let o=``;for(let s=0;s<i*2;s++){let c=s/(i*2)*Math.PI*2,l=s%2?1+a:1;o+=`${s?`L`:`M`}${(e+Math.cos(c)*n*l).toFixed(1)} ${(t+Math.sin(c)*r*l).toFixed(1)}`}return`${o}Z`}var Y=`<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <path d="${re(50,62,31,29,22,.09)}" fill="#6fae2f"/>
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
</svg>`;function ie(e,{name:t=`Sila`,onOpen:n=null,onClose:r=null}={}){let i=document.createElement(`button`);i.type=`button`,i.className=`ax-env`,i.setAttribute(`aria-label`,`Ein Brief für ${t} — öffnen`),i.innerHTML=`<span class="ax-env__back"></span><span class="ax-env__paper"></span><span class="ax-env__front"></span><span class="ax-env__flap"><i class="ax-env__trim"></i><i class="ax-env__felt"></i></span><span class="ax-env__seal">${Y}</span>`;let a=document.createElement(`div`);a.className=`ax-letter`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-label`,`Ein Brief für ${t}`);let o=0,s=q.map(e=>`<p class="ax-st">${e.map(e=>`<span class="ax-ln" style="--i:${o++}">${J(e)}</span>`).join(``)}</p>`).join(``);a.innerHTML=`
    <div class="ax-paper">
      <button class="ax-close" type="button" aria-label="Brief schließen">×</button>
      <h2 class="ax-to">Für ${J(t)}<span class="ax-grump">${Y}</span></h2>
      ${s}
    </div>`,e.append(i,a);let c=()=>{i.classList.add(`is-open`),setTimeout(()=>{a.classList.add(`on`),a.querySelector(`.ax-close`).focus({preventScroll:!0}),n==null||n()},650)},l=()=>{a.classList.remove(`on`),i.classList.remove(`is-open`),i.focus({preventScroll:!0}),r==null||r()};return i.addEventListener(`click`,c),a.addEventListener(`click`,e=>{(e.target===a||e.target.closest(`.ax-close`))&&l()}),addEventListener(`keydown`,e=>{e.key===`Escape`&&a.classList.contains(`on`)&&l()}),{show(e){i.classList.toggle(`on`,e)},get isOpen(){return a.classList.contains(`on`)},open:c,close:l}}var ae=`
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
}`,oe=`
varying vec3 vC;
void main() { gl_FragColor = vec4(vC, 1.0); }`,se=`
attribute float t0;
uniform float uTime;
uniform float uSize;
void main() {
  if (uTime < t0) { gl_PointSize = 0.0; gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = uSize;
}`,ce=`
uniform vec3 uCol;
void main() { gl_FragColor = vec4(uCol, 1.0); }`,le=`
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
}`,ue=2.4,de={panel:.03,compact:0};async function fe(r=new URLSearchParams(location.search)){document.documentElement.classList.add(`art`);let i=(r.get(`to`)||`Sila`).trim().slice(0,24)||`Sila`,a=matchMedia(`(prefers-reduced-motion: reduce)`).matches,g=r.has(`capture`),_=document.getElementById(`stage`),y=new e({canvas:_,antialias:!1,alpha:!1,powerPreference:`high-performance`});y.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),y.outputColorSpace=u,y.setClearColor(0,1);let b=(e,t)=>r.has(e)?Number(r.get(e)):t,x=E(y,{cellCss:b(`cell`,4.6),lo:b(`dlo`,.05),hi:b(`dhi`,1.5),gain:b(`dgain`,2),sat:b(`dsat`,1.15),glow:b(`dglow`,.1)}),S=new v,C=new d(36,1,.1,120);C.position.set(0,.7,8.2),C.lookAt(0,.15,0);let w=ee({seed:b(`seed`,11),density:b(`density`,1)}),T=new l;T.setAttribute(`position`,new m(w.position,3)),T.setAttribute(`normal`,new m(w.normal,3)),T.setAttribute(`pcol`,new m(w.color,3)),T.setAttribute(`t0`,new m(w.t0,1)),T.setAttribute(`glint`,new m(w.glint,1));let D={uTime:{value:0},uPx:{value:2},uLight:{value:new h(-.45,.6,.66).normalize()},uDist:{value:10},uTapB:{value:-1e3},uTapAt:{value:new h}},O=new p(T,new f({vertexShader:ae,fragmentShader:oe,uniforms:D}));O.frustumCulled=!1;let k=new n;k.add(O),S.add(k);let A=new o(2,2,{minFilter:c,magFilter:c,depthBuffer:!1,generateMipmaps:!1}),j=new n,M=(e,t,n)=>new f({vertexShader:se,fragmentShader:ce,uniforms:{uTime:e,uSize:{value:t},uCol:{value:n}}}),N=new p(T,M(D.uTime,1,new h(1,1,1)));N.frustumCulled=!1,j.add(N);let P=new v;P.add(j);let F=ne({density:b(`rdensity`,1)}),I={uTime:{value:0},uPx:D.uPx,uMotion:{value:+!a},uDist:D.uDist,uMask:{value:A.texture},uMaskTx:{value:new s(.5,.5)},uHaloB:{value:new t(0,0,.001,.001)}},L={window:2,tree:1,hearth:3,garland:4,table:5},R={},z=e=>{let t=F[e],r=new l;r.setAttribute(`position`,new m(t.position,3)),r.setAttribute(`pcol`,new m(t.color,3));for(let e of[`t0`,`anim`,`seed`,`amp`])r.setAttribute(e,new m(t[e],1));let i={...I,uFx:{value:L[e]},uTap:{value:-1e3},uTapX:{value:0},uFlare:{value:0},uDrift:{value:0}};R[e]=new f({vertexShader:le,fragmentShader:oe,uniforms:i});let a=new p(r,R[e]);a.frustumCulled=!1;let o=new n;return o.add(a),S.add(o),o},B={window:z(`window`),tree:z(`tree`),hearth:z(`hearth`),garland:z(`garland`),table:z(`table`)};if(r.has(`only`)){let e=r.get(`only`).split(`,`);for(let t in B)B[t].visible=e.includes(t);k.visible=e.includes(`bouquet`)}let V=document.getElementById(`app`),H=document.createElement(`div`);H.className=`ax-logo`,H.innerHTML=`LILY<span>.exe</span>`,V.appendChild(H);let te=ie(V,{name:i}),U=1,W=1,G=!1,K=new h,q=(e,t,n)=>{K.set(t,n,.5).unproject(C).sub(C.position).normalize();let r=(e-C.position.z)/K.z;return[C.position.x+K.x*r,C.position.y+K.y*r]},J=(e,t)=>(C.setViewOffset(U,W,0,t*W,U,W),C.updateMatrixWorld(),{l:q(e,-1,0)[0],r:q(e,1,0)[0],b:q(e,0,-1)[1],t:q(e,0,1)[1]}),re=()=>{let e=document.getElementById(`stage-wrap`)||_.parentElement;U=Math.max(1,e.clientWidth||innerWidth),W=Math.max(1,e.clientHeight||innerHeight),y.setSize(U,W,!1),C.aspect=U/W,G=W<560;let t=Math.tan(C.fov*Math.PI/360),n=Math.max(5.4/(2*t*(G?.68:.58)),5.7/(2*t*C.aspect*(U>W?.5:.9)));C.position.set(0,.35+n*.14,n),C.lookAt(0,.35,0),D.uDist.value=C.position.length(),C.updateProjectionMatrix();let r=G?de.compact:de.panel,i=F.table.floor;{let e=-9.3,t=J(e,r),n=F.window,i=q(e,0,1-1.04)[1],a=(q(e,0,.85)[1]-i)/n.height,o=Math.max(a,Math.min(a*1.6,(t.r-t.l)*.5/n.width));B.window.position.set(0,i,e),B.window.scale.set(o,a,a)}let a=W>U,o=e=>a?q(e,0,-.72)[1]:i;{let e=-3.4,t=J(e,r),n=F.tree,i=o(e),s=Math.min(1.35,Math.max(.4,(q(e,0,1-2*(a?.5:.33))[1]-i)/n.height));B.tree.position.set(Math.max(t.l+n.width*s*.52,-7.2),i,e),B.tree.scale.setScalar(s)}{let e=-3.8,t=J(e,r),n=F.hearth,i=o(e),s=Math.min(1.3,Math.max(.4,(q(e,0,1-2*(a?.56:.42))[1]-i)/n.height));B.hearth.position.set(Math.min(t.r-n.width*s*.5,7.4),i,e),B.hearth.scale.setScalar(s)}{let e=-1.6,t=J(e,r),n=F.garland,i=Math.min(1.2,Math.max(.65,(t.t-t.b)/13));B.garland.position.set((t.l+t.r)/2,t.t-(t.t-t.b)*.035,e),B.garland.scale.set((t.r-t.l)*1.04/n.width,i,i)}C.setViewOffset(U,W,0,r*W,U,W),x.resize(),A.setSize(Math.ceil(x.cols/2),Math.ceil(x.rows/2)),I.uMaskTx.value.set(1/A.width,1/A.height)};re(),addEventListener(`resize`,re);let Y=new o(2,2,{generateMipmaps:!1}),fe=new Uint8Array(100),X=[[`bouquet`,O,D.uTime],...Object.keys(B).map(e=>[e,B[e].children[0],I.uTime])].map(([e,t,n],r)=>({k:e,obj:t,mat:M(n,2,new h((r+1)/255,0,0))})),pe=(e,t)=>{(Y.width!==A.width||Y.height!==A.height)&&Y.setSize(A.width,A.height);let n=X.map(e=>e.obj.material);X.forEach(e=>e.obj.material=e.mat),y.setRenderTarget(Y),y.render(S,C);let r=Y.width,i=Y.height,a=Math.min(Math.max(0,Math.round(e*r)-2),r-5),o=Math.min(Math.max(0,Math.round(t*i)-2),i-5);y.readRenderTargetPixels(Y,a,o,5,5,fe),y.setRenderTarget(null),X.forEach((e,t)=>e.obj.material=n[t]);let s=null,c=1/0;for(let e=0;e<25;e++){let t=fe[e*4],n=(e%5-2)**2+(Math.floor(e/5)-2)**2;if(t&&n<c){var l;c=n,s=((l=X[t-1])==null?void 0:l.k)??null}}return s},me=new h,he=(e,t)=>{let n=_.getBoundingClientRect(),r=(e-n.left)/n.width,i=1-(t-n.top)/n.height,a=pe(r,i);if(!a)return null;if(a===`bouquet`){let[e,t]=q(.3,r*2-1,i*2-1);D.uTapAt.value.copy(k.worldToLocal(me.set(e,t,.3))),D.uTapB.value=D.uTime.value}else{let e=R[a].uniforms,t=B[a].position.z,[n,o]=q(t,r*2-1,i*2-1);e.uTapX.value=B[a].worldToLocal(me.set(n,o,t)).x,e.uTap.value=I.uTime.value,e.uFlare.value=1}return a},Z={yaw:0,vel:0,drag:null};_.addEventListener(`pointerdown`,e=>{e.isPrimary&&(Z.drag={x:e.clientX,x0:e.clientX,y0:e.clientY,t0:e.timeStamp})}),addEventListener(`pointermove`,e=>{if(!Z.drag||!e.isPrimary)return;let t=e.clientX-Z.drag.x;Z.drag.x=e.clientX,Z.yaw+=t*.008,Z.vel=t*.008}),addEventListener(`pointerup`,e=>{let t=Z.drag;Z.drag=null,t&&e.isPrimary&&e.timeStamp-t.t0<400&&Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<12&&he(e.clientX,e.clientY)}),addEventListener(`pointercancel`,()=>Z.drag=null);let Q=0,$=0,ge=!1,_e=!1,ve=e=>{Q+=e,I.uTime.value=a?Math.max(Q,F.built+1):Q,D.uTime.value=a?Math.max(Q-ue,w.built):Q-ue,Z.drag||(Z.yaw+=Z.vel,Z.vel*=.94,Z.yaw*=.995),k.rotation.y=(a?0:.42*Math.sin(Q*.21))+Z.yaw,k.rotation.x=.06+(a?0:.03*Math.sin(Q*.17));let t=D.uTime.value>w.built-.3;$+=(+!!t-$)*Math.min(1,e*.9);let n=G?.9:U>W?.925:.86,r=G?.24:Math.min(.66,Math.min(W,900)*.3/U);x.words(`Für ${i}`,.5,n,r,$),I.uHaloB.value.set(0,2*n-1,r*1.08*Math.max($,.001),r/5*(U/W)*1.7*Math.max($,.001)),!ge&&D.uTime.value>w.built+1.6&&(ge=!0,te.show(!0)),!_e&&$>.6&&(_e=!0,a||(R.tree.uniforms.uTap.value=I.uTime.value,R.garland.uniforms.uTap.value=I.uTime.value+1.4,R.garland.uniforms.uTapX.value=0));for(let t in R){let n=R[t].uniforms;n.uFlare.value<=0||(a||(n.uDrift.value+=e*2.4*n.uFlare.value),n.uFlare.value=Math.max(0,n.uFlare.value*Math.exp(-e*.55)-e*.01))}j.quaternion.copy(k.quaternion),j.visible=k.visible,y.setRenderTarget(A),y.render(P,C),y.setRenderTarget(null),x.render(S,C,Q)},ye=performance.now(),be=e=>{requestAnimationFrame(be);let t=(e-ye)/1e3;ye=e,t>.25&&(t=1/60),ve(Math.max(0,t))};g?ve(0):requestAnimationFrame(be),(r.has(`debug`)||navigator.webdriver)&&(window.__ART={renderer:y,scene:S,camera:C,dots:x,letter:te,B:w,room:F,set:B,bouquetDelay:ue,turn:k,touch:he,pick:pe,get clock(){return Q},advance(e=1,t=1/30){for(let n=0;n<e;n++)ve(t)}})}export{fe as startArt};