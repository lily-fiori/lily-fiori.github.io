import{_ as e,g as t,p as n,r,v as i,y as a}from"./StageBotanical-BLvstHVO.js";import{$ as o,An as s,B as c,Bn as l,Cn as u,D as d,Dn as f,En as p,H as m,M as h,N as g,Q as _,Sn as v,Tn as y,Un as b,Vn as x,W as S,_n as C,_t as w,a as T,an as E,at as D,c as O,et as ee,f as k,ft as A,gn as te,gt as j,i as ne,in as M,it as N,k as P,l as F,m as re,mn as I,mt as ie,o as L,p as ae,pt as oe,r as se,u as R,ut as ce,v as z,vn as le,vt as ue,xn as de,yn as fe,yt as B,z as V,zn as H}from"./three.core-efHVjuzq.js";import{c as U,i as pe,l as W,r as me,s as he,t as G}from"./index-DrOGQLPa.js";import{i as ge,n as K,r as _e,t as q}from"./growth-BA9-tIWB.js";import{t as ve}from"./BufferGeometryUtils-wIgqRXnR.js";var ye={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},J=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},be=new A(-1,1,1,-1,0,1),xe=new class extends L{constructor(){super(),this.setAttribute(`position`,new g([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new g([0,2,0,0,2,0],2))}},Se=class{constructor(e){this._mesh=new o(xe,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,be)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Ce=class extends J{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof C?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=s.clone(e.uniforms),this.material=new C({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Se(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},we=class extends J{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Te=class extends J{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ee=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new b(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:c}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ce(ye),this.copyPass.material.blending=0,this.timer=new y}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}we!==void 0&&(r instanceof we?n=!0:r instanceof Te&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},De=class extends J{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new k}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Oe={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new k(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},ke=class e extends J{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new k(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new b(i,a,{type:c,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new b(i,a,{type:c,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new b(i,a,{type:c,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Oe;this.highPassUniforms=s.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new C({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let u=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new l(1,1,1),new l(1,1,1),new l(1,1,1),new l(1,1,1),new l(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=s.clone(ye.uniforms),this.blendMaterial=new C({uniforms:this.copyUniforms,vertexShader:ye.vertexShader,fragmentShader:ye.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new k,this._oldClearAlpha=1,this._basic=new ee,this._fsQuad=new Se(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new C({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new C({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ke.BlurDirectionX=new H(1,0),ke.BlurDirectionY=new H(0,1);var Ae={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},je=class extends J{constructor(){super(),this.isOutputPass=!0,this.uniforms=s.clone(Ae.uniforms),this.material=new M({name:Ae.name,uniforms:this.uniforms,vertexShader:Ae.vertexShader,fragmentShader:Ae.fragmentShader}),this._fsQuad=new Se(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Y={atlas:{value:null},ramp:{value:Array(48).fill(0)},time:{value:0},cellPx:{value:14},wave:{value:1},waveAt:{value:new l(0,6,20)},waveR:{value:40},waveK:{value:.35},expo:{value:.5},code:{value:null},codeLen:{value:1},src:{value:[new x(0,15,0,0),new x(0,0,0,0),new x(0,0,0,0),new x(0,0,0,0)]},env:null,ready:null,off:!1},Me=`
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
`,Ne=`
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
`,Pe=`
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
`,Fe=`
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
`;function Ie(e,{mode:t=`world`,scale:n=[10,4],cell:r=.35,ink:i=1,body:a=.06,gain:o=1,seed:s=Math.random()*100,wind:c=null,tepal:l=!1,tint:u=null,tintMix:d=0,cellK:f=1,code:p=!1,flow:m=1,sparse:h=.12,rim:g=0,energy:_=null,field:v=0,alt:y=!1,real:b=!1}={}){var x;if(Y.off)return Le(e,c);b&&Y.env&&`envMap`in e&&(e.envMap=Y.env,e.envMapIntensity=e.envMapIntensity===1?.55:e.envMapIntensity);let S={uAAtlas:Y.atlas,uARamp:Y.ramp,uATime:Y.time,uACellPx:Y.cellPx,uAWave:Y.wave,uAWaveAt:Y.waveAt,uAWaveR:Y.waveR,uAScale:{value:new H(n[0],n[1])},uACell:{value:r},uAInk:{value:i},uABody:{value:a},uAGain:{value:o},uAAmt:{value:1},uASeed:{value:s},uATint:{value:new k(u||`#ffffff`)},uATintMix:{value:u?d:0},uACellK:{value:f},uACode:Y.code,uACodeLen:Y.codeLen,uAFlow:{value:m},uAEnergy:_||{value:1},uASparse:{value:h},uARim:{value:g},uAField:{value:v},uAAlt:{value:+!!y},uAWaveK:Y.waveK,uASrc:Y.src,uAExpo:Y.expo,...c?{uWindAmt:c.uWindAmt,uWindRoot:c.uWindRoot,uWindH:c.uWindH,uWindSeed:c.uWindSeed,uWindTime:Y.time}:{}};e.userData.ascii=S;let C=e.onBeforeCompile,w=(x=e.customProgramCacheKey)==null?void 0:x.bind(e),T=(t===`world`?`#define ASCII_WORLD
`:``)+(c?`#define ASCII_WIND
`:``)+(l?`#define ASCII_TEPAL
`:``)+(p?`#define ASCII_CODE
`:``)+(b?`#define ASCII_REAL
`:``);return e.onBeforeCompile=(t,n)=>{C.call(e,t,n),Object.assign(t.uniforms,S);let r=t.vertexShader;r=r.replace(`#include <common>`,`${T}#include <common>\n${Ne}`),c&&(r=r.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 aWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
          transformed += inverse(mat3(modelMatrix)) * asciiWind(aWp);
        }`)),r=r.replace(`#include <project_vertex>`,`#include <project_vertex>
      vAW = (modelMatrix * vec4(transformed, 1.0)).xyz;
      vAN = normalize(mat3(modelMatrix) * objectNormal);
      vAUv = uv;`),t.vertexShader=r;let i=t.fragmentShader;i=i.replace(`#include <common>`,`${T}#include <common>\n${Pe}`),i=i.replace(`#include <opaque_fragment>`,`${Fe}\n#include <opaque_fragment>`),t.fragmentShader=i},e.customProgramCacheKey=()=>`${w?w():e.type}|ascii-${t}${c?`-wind`:``}${l?`-tepal`:``}${p?`-code`:``}${b?`-real`:``}`,e}function Le(e,t){var n;if(e.userData.ascii={uAAmt:{value:1}},!t)return e;let r=e.onBeforeCompile,i=(n=e.customProgramCacheKey)==null?void 0:n.bind(e);return e.onBeforeCompile=(n,i)=>{r.call(e,n,i),Object.assign(n.uniforms,{uWindAmt:t.uWindAmt,uWindRoot:t.uWindRoot,uWindH:t.uWindH,uWindSeed:t.uWindSeed,uWindTime:Y.time}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\n${Me}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 aWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
          transformed += inverse(mat3(modelMatrix)) * asciiWind(aWp);
        }`)},e.customProgramCacheKey=()=>`${i?i():e.type}|bloom-wind`,e}function Re(e,t,n){return{uWindAmt:{value:.035},uWindRoot:{value:e.clone()},uWindH:{value:t},uWindSeed:{value:n}}}var ze=(()=>{let e=[],t=Math.PI*(3-Math.sqrt(5));for(let n=0;n<14;n++){let r=1-2*(n+.5)/14,i=Math.sqrt(1-r*r);e.push([Math.cos(t*n)*i,r,Math.sin(t*n)*i])}return e})();function Be(e,t,n,{v0:r=0,v1:i=e.length/3,res:a=52,reach:o=.2,strength:s=.85,floor:c=.28,skip:l=2.2}={}){let u=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let t=r;t<i;t++){let n=e[t*3],r=e[t*3+1],i=e[t*3+2];(n!==0||r!==0||i!==0)&&(n<u&&(u=n),r<d&&(d=r),i<f&&(f=i),n>p&&(p=n),r>m&&(m=r),i>h&&(h=i))}if(!isFinite(u))return;let g=o*.25;u-=g,d-=g,f-=g,p+=g,m+=g,h+=g;let _=Math.max(p-u,m-d,h-f)/a,v=Math.ceil((p-u)/_)+1,y=Math.ceil((m-d)/_)+1,b=Math.ceil((h-f)/_)+1,x=new Uint8Array(v*y*b),S=(e,t,n)=>{let r=Math.floor((e-u)/_),i=Math.floor((t-d)/_),a=Math.floor((n-f)/_);r<0||i<0||a<0||r>=v||i>=y||a>=b||(x[(a*y+i)*v+r]=1)};for(let n=0;n<t.length;n+=3){let a=t[n],o=t[n+1],s=t[n+2];if(a<r||a>=i)continue;let c=e[a*3],l=e[a*3+1],u=e[a*3+2],d=e[o*3],f=e[o*3+1],p=e[o*3+2],m=e[s*3],h=e[s*3+1],g=e[s*3+2];(c!==d||l!==f||u!==p||d!==m||f!==h||p!==g)&&(S(c,l,u),S((c+d)/2,(l+f)/2,(u+p)/2),S((d+m)/2,(f+h)/2,(p+g)/2),S((c+m)/2,(l+h)/2,(u+g)/2),S((c+d+m)/3,(l+f+h)/3,(u+p+g)/3))}let C=Math.ceil(o/_),w=new Float32Array(i-r).fill(1);for(let t=r;t<i;t++){let n=e[t*3],i=e[t*3+1],a=e[t*3+2];if(n===0&&i===0&&a===0)continue;let o=0;for(let e of ze){let t=0;for(let r=l;r<=C;r+=1){let o=n+e[0]*r*_,s=i+e[1]*r*_,c=a+e[2]*r*_,p=Math.floor((o-u)/_),m=Math.floor((s-d)/_),h=Math.floor((c-f)/_);if(p<0||m<0||h<0||p>=v||m>=y||h>=b)break;if(x[(h*y+m)*v+p]){t=1-(r-l)/(C-l+1);break}}o+=1-t}let p=Math.min(1,Math.max(0,(1-o/ze.length-.1)/.55));w[t-r]=Math.max(c,1-s*p*p*(3-2*p))}let T=new Float32Array(w.length),E=new Float32Array(w.length);for(let e=0;e<3;e++){T.set(w),E.fill(1);for(let e=0;e<t.length;e+=3){let n=t[e]-r,i=t[e+1]-r,a=t[e+2]-r;n<0||n>=w.length||i<0||i>=w.length||a<0||a>=w.length||(T[n]+=w[i]+w[a],T[i]+=w[n]+w[a],T[a]+=w[n]+w[i],E[n]+=2,E[i]+=2,E[a]+=2)}for(let e=0;e<w.length;e++)w[e]=T[e]/E[e]}for(let e=r;e<i;e++){let t=w[e-r];n[e*3]*=t,n[e*3+1]*=t,n[e*3+2]*=t}}var Ve=Math.PI*2,He=137.508*Math.PI/180,Ue=(e,t,n)=>Math.max(t,Math.min(n,e)),We=(e,t,n)=>{let r=Ue((n-e)/(t-e),0,1);return r*r*(3-2*r)},X=(e,t,n)=>e+(t-e)*n,Ge=e=>[1,3,5].map(t=>(parseInt(e.slice(t,t+2),16)/255)**2.2),Ke=[20,14],qe=[14,10],Je={"rose-red":{n:72,claw:`#e2bf98`,heart:`#560513`,body:`#930b21`,edge:`#46040f`},"rose-blush":{n:72,claw:`#f5e6c6`,heart:`#e2a49f`,body:`#f1c7bd`,edge:`#f8e4d6`},"rose-ivory":{n:72,claw:`#e9d39c`,heart:`#e6cfa4`,body:`#f2e4c8`,edge:`#faf3e6`},"rose-apricot":{n:72,claw:`#f0cf98`,heart:`#de9670`,body:`#e6ad8c`,edge:`#f4d6bf`},"rose-burgundy":{n:72,claw:`#c99a7a`,heart:`#3c0612`,body:`#650d22`,edge:`#360510`}},Ye=class extends ge{constructor(e,t=1,n=1){super(e,t);let r=Je[e.id]||Je[`rose-red`];this.pal={claw:Ge(r.claw),heart:Ge(r.heart),body:Ge(r.body),edge:Ge(r.edge)},this.n=r.n;let i=U(t*7919+101);this.jit=Array.from({length:this.n},()=>({len:1+(i()-.5)*.14,wid:1+(i()-.5)*.16,tilt:(i()-.5)*.14,tone:1+(i()-.5)*.1,phase:i()*Ve,curl:.8+i()*.4,az:(i()-.5)*.18})),this.petals=new pe,this.petalGrids=[];for(let e=0;e<this.n;e++){let[t,n]=e/(this.n-1)<.45?Ke:qe;this.petalGrids.push(this.petals.addGrid(t,n))}this.petals.finalize(),this.p=-1,this.update(n)}get deferInit(){return!0}update(e){let t=super.update(e);return t&&(this._depth=!1),t}bakeDepth(){if(this._depth||!this.pal||this.top<.05)return!1;let e=this.pal.body[0]+this.pal.body[1]+this.pal.body[2]>1.6;return Be(this.petals.pos,this.petals.index,this.petals.col,e?{res:44,reach:.15,strength:.42,floor:.56}:{res:44,reach:.16,strength:.82,floor:.22}),this._depth=!0,!0}_petal(e,t,n,r){if(!this.pal)return;let i=this.petalGrids[e];if(n<=.001)return this._collapse(i,this.petals);let a=e/(this.n-1),o=this.jit[e],s=e*He+o.az,c=[Math.cos(s),0,Math.sin(s)],l=[-Math.sin(s),0,Math.cos(s)],u=this.receptacle,d=We(a*.55,a*.55+.45,r),f=We(0,.3,n),p=X(.55,1,n)*f,m=.34*(.88+.12*We(0,.18,a))*(1-.44*a**.9)*o.len*p,h=.37*(1-.42*a)*o.wid*p,g=(.05*(1-.8*a)+.006)*n,_=[u[0]+c[0]*g,u[1]+.006+.035*a*n,u[2]+c[2]*g],v=X(.05+.1*(1-a),X(.8,.14,a**.7)+o.tilt,d),y=d*X(.6,.34,a**.6)*o.curl,b=.32*a**1.4*(.4+.6*d),x=X(Ue(h/(g+.025),.8,3),X(1.2,2.9,a**1.1),d),S=d*X(.8,.14,a)*o.curl,C=.055*d*(1-.3*a),{nu:w,nv:T}=i,E=this.petals.pos,D=this.petals.col,O=this.pal,ee=0,k=0,A=0;for(let e=0;e<=w;e++){let t=e/w,n=v-b*We(.2,.75,t)+y*We(.5,1,t)**1.4;if(e>0){let e=.5*(n+A);ee+=Math.sin(e)*m/w,k+=Math.cos(e)*m/w}A=n;let r=Math.sin(n),s=Math.cos(n),u=.18+.82*Math.sin(Math.min(1,t/.62)*Math.PI/2)**.85,f=t>.6?Math.sqrt(Math.max(0,1-((t-.6)/.4)**2)):1,p=Math.max(1e-4,h*.5*u*f),g=x*(.7+.3*We(0,.4,t)),te=p/Math.max(.001,g*.5);for(let n=0;n<=T;n++){let u=n/T*2-1,f=Math.abs(u),h=u*g*.5,v=g<.001?u*p:te*Math.sin(h),y=g<.001?0:te*(1-Math.cos(h)),b=S*p*We(.45,1,f)**2*We(.25,.9,t);y-=b,v*=1+b/p*.1,y+=C*p*Math.sin(u*6.5+o.phase+t*4)*We(.55,1,t)**1.5*(.4+.6*f);let x=.03*m*Math.exp(-u*u/.05)*We(.82,1,t),w=ee-r*x,A=k-s*x,j=(i.start+e*(T+1)+n)*3;E[j]=_[0]+c[0]*w+l[0]*v+-s*c[0]*y,E[j+1]=_[1]+A+r*y,E[j+2]=_[2]+c[2]*w+l[2]*v+-s*c[2]*y;let ne=We(0,.22,t),M=We(.12,.6,t),N=We(.62,1,Math.max(t,f*.95))*(.45+.55*t),P=X(.42,1,We(0,.6,t));P*=X(1,.6,a**1.5*(1-.35*d))*(1-.22*(1-t)*a),P*=1-.12*(1-f)*(1-t);for(let e=0;e<3;e++){let t=X(O.claw[e],O.heart[e],ne);t=X(t,O.body[e],M),t=X(t,O.edge[e],N*.8),D[j+e]=t*o.tone*P}}}this.petals.computeNormals(i)}},Z=i.lights_physical_pars_fragment.replace(`vec3 irradiance = dotNL * directLight.color;`,`vec3 irradiance = dotNL * directLight.color;
  vec3 pThrough;
  {
    float through = saturate( - dot( geometryNormal, directLight.direction ) );
    vec3 dc = material.diffuseColor;
    vec3 pigment = dc / max( 1e-3, max( max( dc.r, dc.g ), dc.b ) );
    pThrough = uPTrans * through * directLight.color * mix( vec3( 1.0 ), pigment, 0.65 );
  }`).replace(`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );`,`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F ) + pThrough * diffuseBRDF;`);Z.includes(`pThrough * diffuseBRDF`)||console.warn(`[petal] translucency hook not found (three changed?)`);function Xe(e,{back:t=`#ffffff`,backMix:n=.35,veins:r=.05,veinCount:i=18,glow:a=.35,glowColor:o=null,trans:s=.55}={}){var c;let u={uPBack:{value:new k(t).convertSRGBToLinear()},uPBackMix:{value:n},uPVein:{value:r},uPVeinN:{value:i},uPGlow:{value:a},uPGlowC:{value:o?new k(o).convertSRGBToLinear():new l(-1,0,0)},uPTrans:{value:s}};e.userData.petal=u;let d=e.onBeforeCompile,f=(c=e.customProgramCacheKey)==null?void 0:c.bind(e);return e.onBeforeCompile=(t,n)=>{d==null||d.call(e,t,n),Object.assign(t.uniforms,u),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vPUv;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPUv = uv;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vPUv;
        uniform vec3 uPBack; uniform float uPBackMix; uniform float uPVein; uniform float uPVeinN; uniform float uPGlow; uniform vec3 uPGlowC; uniform float uPTrans;
        float pHash(float n) { return fract(sin(n) * 43758.5453); }`).replace(`#include <lights_physical_pars_fragment>`,Z).replace(`#include <color_fragment>`,`#include <color_fragment>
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
        }`).replace(`#include <opaque_fragment>`,`{
          // thin tissue glows at grazing angles (light through the curled margins)
          float g = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
          vec3 gc = uPGlowC.x < 0.0 ? diffuseColor.rgb : uPGlowC;
          outgoingLight += gc * g * uPGlow * (0.6 + 0.4 * vPUv.x);
        }
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${f?f():e.type}|petal-skin`,e}var Ze=[{id:`hibiscus-red`,name:`Hibiscus, red`,latin:`Hibiscus rosa-sinensis`,main:`#c8142c`,eye:`#4a0313`,edge:`#e8404f`,column:`#d6404e`},{id:`hibiscus-blush`,name:`Hibiscus, blush`,latin:`Hibiscus rosa-sinensis`,main:`#f0c6cc`,eye:`#a24e68`,edge:`#f9e6e6`,column:`#e2a0aa`},{id:`hibiscus-coral`,name:`Hibiscus, coral`,latin:`Hibiscus rosa-sinensis`,main:`#f36e58`,eye:`#a3102b`,edge:`#ffb69c`,column:`#f2a07c`}],Qe=2.3,$e=.52,Q=e=>new k(e).convertSRGBToLinear(),et=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function tt(e,t,n){let r=[],i=[],a=[],o=[];for(let o=0;o<=e;o++)for(let s=0;s<=t;s++){let c=o/e,[l,u,d,f,p,m]=n(c,s/t*2-1);r.push(l,u,d),i.push(f,p,m),a.push(c,s/t)}for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+t+1;o.push(r,i,r+1,i,i+1,r+1)}let s=new L;return s.setAttribute(`position`,new g(r,3)),s.setAttribute(`color`,new g(i,3)),s.setAttribute(`uv`,new g(a,2)),s.setIndex(o),s.computeVertexNormals(),s}var nt=(e,t)=>{let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)r.set([t.r,t.g,t.b],e*3);return e.setAttribute(`color`,new g(r,3)),e.index,e},rt=(e,t)=>{let n=(e.index,e);nt(n,t);for(let e of Object.keys(n.attributes))[`position`,`normal`,`color`,`uv`].includes(e)||n.deleteAttribute(e);return n};function it(e,t,n){let r=Q(e.main),i=Q(e.eye),a=Q(e.edge),o=[],s=[[.03,0]];for(let e=1;e<=22;e++){let n=e/22,r=1.05*(1-n)**1.8+.06-.28*et(.74,1,n),i=1.42-.12*n,a=i+(r-i)*t,[o,c]=s[e-1];s.push([o+$e/22*Math.cos(a),c+$e/22*Math.sin(a)])}let c=e=>{let t=e*22,n=Math.min(21,Math.floor(t)),r=t-n;return[s[n][0]+(s[n+1][0]-s[n][0])*r,s[n][1]+(s[n+1][1]-s[n][1])*r]},u=.3*(.5+.5*t),d=e=>{let t=Math.sqrt(e<.64?Math.max(0,1-((e-.64)/.64)**2):Math.max(0,1-((e-.64)/.36)**2));return .025+u*t};for(let e=0;e<5;e++){let s=e/5*Math.PI*2+n*.37,l=[Math.cos(s),Math.sin(s)],u=[-Math.sin(s),Math.cos(s)],f=Math.sin(n*3.1+e*1.7);o.push(tt(20,14,(o,s)=>{let[p,m]=c(o),h=d(o)*(1+.05*f),g=.09*h*s*s*(.3+o);g+=.16*h*s*(.35+o)*t,g+=(.03*Math.sin(s*9.5+e*1.3+n)*Math.abs(s)**1.5*o*o+.026*Math.sin(o*15+s*3+e)*o*o*o)*(.3+.7*t);let _=s*h,v=l[0]*p+u[0]*_,y=l[1]*p+u[1]*_,b=.2+.06*Math.abs(Math.sin(s*11+e))+.03*Math.sin(s*5),x=et(b-.06,b+.07,o),S=i.clone().lerp(r,x),C=(.5+.5*Math.cos(s*Math.PI*7.5+e))**8*(1-o)*.22*x;return S.multiplyScalar(1-C),S.lerp(a,.45*et(.82,1,o)+.25*et(.8,1,Math.abs(s))*o),[v,m+g,y,S.r,S.g,S.b]}))}let p=Q(e.column),m=.42*t+.1,h=[0,.18,.36,.55].map(e=>new l(Math.sin(m)*e*e*.55,.01+e*.78*$e*1.3,0)),g=new F(h);o.push(rt(new f(g,20,.013,6,!1),p));let _=Q(`#f0bf3a`),y=n*131+7,b=()=>(y=y*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<26;e++){let e=.48+b()*.46,t=g.getPointAt(e),n=b()*Math.PI*2,r=new v(.014+b()*.006,6,4);r.translate(t.x+Math.cos(n)*.026,t.y+(b()-.5)*.02,t.z+Math.sin(n)*.026),o.push(rt(r,_))}let x=g.getPointAt(1),S=Q(`#7d0a1c`);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=new v(.019,8,6);n.translate(x.x+Math.cos(t)*.03,x.y+.03,x.z+Math.sin(t)*.03),o.push(rt(n,S))}return ve(o)}function at(e,t,n){let r=Q(e.main),i=Q(e.eye),a=Q(e.edge),o=[],s=[[.022,0]];for(let e=1;e<=30;e++){let n=e/30,r=1.28*(1-n)**2.2+.16-.42*et(.68,1,n),i=1.45-.1*n,a=i+(r-i)*t,[o,c]=s[e-1];s.push([o+$e/30*Math.cos(a),c+$e/30*Math.sin(a)])}let c=e=>{let t=e*30,n=Math.min(29,Math.floor(t)),r=t-n;return[s[n][0]+(s[n+1][0]-s[n][0])*r,s[n][1]+(s[n+1][1]-s[n][1])*r]},u=.34*(.45+.55*t),d=e=>{let t=e<.72?Math.sin(Math.PI/2*(e/.72))**1.25:Math.sqrt(Math.max(0,1-((e-.72)/.28)**2));return .018+u*t},p=.26*t;for(let e=0;e<5;e++){let s=e/5*Math.PI*2+n*.37,l=[Math.cos(s),Math.sin(s)],u=[-Math.sin(s),Math.cos(s)],f=Math.sin(n*3.1+e*1.7);o.push(tt(30,22,(o,s)=>{let[m,h]=c(o),g=d(o)*(1+.06*f),_=s*g,v=Math.abs(s),y=.12*g*s*s*(1-o)+Math.sin(p)*_;y+=(.034*Math.sin(s*10.5+e*1.3+n+o*6)*v**1.6*o*o+.022*Math.sin(o*16+s*2.5+e)*o*o*o)*(.3+.7*t),m+=.006*Math.sin(s*13+e*2.1)*et(.82,1,o)*t;let b=_*Math.cos(p),x=l[0]*m+u[0]*b,S=l[1]*m+u[1]*b,C=.23+.12*(.5+.5*Math.cos(s*Math.PI*6.5+e*.9))**6+.025*Math.sin(s*7+e),w=et(C-.07,C+.05,o),T=i.clone().lerp(r,w);return T.lerp(a,.38*et(.8,1,o)+.22*et(.75,1,v)*o),T.multiplyScalar(.82+.18*et(0,.5,o)),[x,h+y,S,T.r,T.g,T.b]}))}let m=Q(e.column),h=.5*t+.12,g=$e*1.15,_=[0,.25,.5,.75,1].map(e=>new l(Math.sin(h)*e*e*g*.55,.01+e*g*(1-.18*e*h),0)),y=new F(_),b=new f(y,28,.011,8,!1);{let e=b.attributes.position;for(let t=0;t<=28;t++){let n=y.getPointAt(t/28),r=1-t/28*.4;for(let i=0;i<9;i++){let a=t*9+i;e.setXYZ(a,n.x+(e.getX(a)-n.x)*r,n.y+(e.getY(a)-n.y)*r,n.z+(e.getZ(a)-n.z)*r)}}b.computeVertexNormals()}o.push(rt(b,m));let x=Q(`#f3b42f`),S=Q(`#f0c27a`),C=n*131+7,w=()=>(C=C*16807%0x7fffffff)/0x7fffffff,T=new l(0,1,0);for(let e=0;e<44;e++){let e=.5+w()*.42,t=y.getPointAt(e),n=y.getTangentAt(e),r=new l().crossVectors(n,T).normalize();r.lengthSq()<1e-6&&r.set(1,0,0);let i=w()*Math.PI*2,a=r.clone().applyAxisAngle(n,i).addScaledVector(n,.35).normalize(),s=.022+w()*.018,c=new z(.0022,.0028,s,4,1);c.translate(0,s/2,0),c.applyQuaternion(new B().setFromUnitVectors(T,a)),c.translate(t.x,t.y,t.z),o.push(rt(c,S));let u=new v(.008+w()*.003,6,4);u.scale(1.4,.8,1),u.applyQuaternion(new B().setFromUnitVectors(T,a));let d=t.clone().addScaledVector(a,s);u.translate(d.x,d.y,d.z),o.push(rt(u,x))}let E=y.getPointAt(1),D=y.getTangentAt(1),O=Q(`#8c0b20`);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=new l().crossVectors(D,T).normalize().applyAxisAngle(D,t).multiplyScalar(.8).addScaledVector(D,.6).normalize(),r=.04,i=new z(.0035,.005,r,5,1);i.translate(0,r/2,0),i.applyQuaternion(new B().setFromUnitVectors(T,n)),i.translate(E.x,E.y,E.z),o.push(rt(i,m));let a=new v(.014,10,8),s=E.clone().addScaledVector(n,r);a.translate(s.x,s.y,s.z),o.push(rt(a,O))}return ve(o)}function ot(e){let t=[],n=Q(`#3d5a2a`),r=Q(`#2b4a22`),i=Q(`#4d6e33`),a=new F([new l(0,-.6,0),new l(.02,.7,0),new l(.04,1.6,0),new l(.12,2.1,0),new l(.22,Qe,0)]);return t.push(rt(new f(a,40,.026,6,!1),n)),[.42,.58,.72].forEach((n,o)=>{let s=a.getPointAt(n),c=o*2.3+e,u=tt(14,8,(e,t)=>{let n=.17*Math.sin(Math.PI*e**.75)**.9*(1+.07*Math.sin(e*38)),a=.05+e*.5,o=t*n,s=.09*Math.abs(t)*n*4-.12*e*e,c=r.clone().lerp(i,.35*Math.abs(t));return[a,s,o,c.r,c.g,c.b]});u.applyMatrix4(new _().compose(s,new B().setFromEuler(new P(0,c,.35)),new l(1,1,1))),t.push(u)}),{geo:ve(t),top:a.getPointAt(1),tangent:a.getTangentAt(1)}}function st(){let e=Q(`#4a6a30`),t=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2+.3;t.push(tt(6,4,(t,n)=>{let i=.045*(1-t)*(1-t*.2),a=.03+t*.08,o=-.1+t*.16,s=n*i;return[Math.cos(r)*a-Math.sin(r)*s,o,Math.sin(r)*a+Math.cos(r)*s,e.r,e.g,e.b]}))}let n=new v(.06,10,6,0,Math.PI*2,Math.PI*.45,Math.PI*.55);return n.translate(0,-.02,0),t.push(rt(n,e)),ve(t)}function ct(e,{tint:t=null,wind:n,energy:r,rough:i=.55,sheen:a=0,sheenColor:o=`#ffffff`,rim:s=.2,body:c=.1,skin:l=null}){let u=e&&a>0?new N({vertexColors:!0,roughness:i,metalness:0,sheen:a,sheenRoughness:.45,sheenColor:o,side:2}):new D({vertexColors:!0,roughness:i,metalness:0,side:2});return t&&(u.onBeforeCompile=e=>{e.uniforms.uTint=t.color,e.uniforms.uTintAmt=t.amt,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;
uniform float uTintAmt;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= mix( vec3( 1.0 ), uTint, uTintAmt );`)},u.customProgramCacheKey=()=>`reborn-tinted`),Y.off&&e&&l&&(Xe(u,l),`specularIntensity`in u&&(u.specularIntensity=.4)),Ie(u,{mode:`uv`,scale:[9,9],body:c,wind:n,ink:1.2,gain:1.05,cellK:.8,code:!e,rim:s,sparse:.02,energy:r,real:e})}var lt=new Map;function ut(e,t,n,r,i=null,a=!1){let s={petal:ct(a,{tint:r,wind:n,energy:i,rough:Y.off?.62:.5,sheen:a?.45:0,sheenColor:e.edge,rim:.3,body:.08,skin:{back:e.edge,backMix:.3,veins:.09,veinCount:30,glow:.4}}),green:ct(a,{wind:n,energy:i,rough:.38,rim:.18,body:.14})},c=ot(t),u=st(),d=c.tangent.clone().normalize(),f=new B().setFromUnitVectors(new l(0,1,0),d.clone().add(new l(.55,0,0)).normalize()),p=new _().compose(c.top,f,new l(1,1,1)),m=null,h=-1,g=[],v=n=>{let r;if(Y.off&&a){let i=`${e.id}|${n.toFixed(3)}|${t%3}`;lt.has(i)||lt.set(i,at(e,n,t%3)),r=lt.get(i).clone()}else r=it(e,n,t);r.applyMatrix4(p),m==null||m.dispose(),m=r;for(let e of g)e.geometry=m};u.applyMatrix4(p);let y=ve([c.geo,u]);v(1),h=1;let b=!1;return{mats:Object.values(s),topY:2.55,instance(){let e=new V,t=new o(m,s.petal),n=new o(y,s.green);for(let r of[t,n])r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,e.add(r);e.children[1].position.y=0,g.push(t),e.position.y=-.2;let r=new V;return r.add(e),r},finish(){!b&&Y.off&&a&&(Be(m.attributes.position.array,m.index.array,m.attributes.color.array,{res:44,reach:.12,strength:.42,floor:.5}),m.attributes.color.needsUpdate=!0,b=!0)},setOpen(e){Math.abs(e-h)<.001||(h=e,b=!1,v(.15+.85*e))},dispose(){m==null||m.dispose(),y.dispose(),c.geo.dispose();for(let e of Object.values(s))e.dispose()}}}var dt=.05,ft=[...he.map(e=>({id:e.id,kind:`lily`,name:e.name,latin:e.latin||e.botanical||``,species:e})),..._e.map(e=>({id:e.id,kind:`rose`,name:e.name,latin:e.latin,variant:e})),...Ze.map(e=>({id:e.id,kind:`hibiscus`,name:e.name,latin:e.latin,variant:e}))],pt=e=>ft.find(t=>t.id===e)||ft[0],mt=[{id:`natural`,name:`natural`,hex:null},{id:`ivory`,name:`ivory`,hex:`#f8efdc`},{id:`blush`,name:`blush`,hex:`#f4b6c6`},{id:`rose`,name:`dusty rose`,hex:`#c58d90`},{id:`burgundy`,name:`burgundy`,hex:`#8a2a42`},{id:`amber`,name:`amber`,hex:`#e2a35e`}],ht=new Map;function gt(e,t,r){let i=ht.get(r);return i||(i=new n(e,512),i.bake(t),ht.set(r,i)),i}function _t(e,t,n,r,i,a=!1){let o=a?new N({map:e.albedo,roughness:.48,metalness:0,sheen:.45,sheenRoughness:.5,sheenColor:`#fff4ec`,side:2}):new D({map:e.albedo,roughness:.55,metalness:0,side:2});o.userData.tint=r,o.onBeforeCompile=e=>{e.uniforms.uTint=r.color,e.uniforms.uTintAmt=r.amt,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;
uniform float uTintAmt;`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D( map, vMapUv + ( gl_FrontFacing ? vec2( 0.0 ) : vec2( 0.0, 0.25 ) ) );
          diffuseColor *= sampledDiffuseColor;
        #endif
        diffuseColor.rgb *= mix( vec3( 1.0 ), uTint, uTintAmt );`)},o.customProgramCacheKey=()=>`reborn-tepal`,Y.off&&a&&Xe(o,{backMix:0,veins:0,glow:.22});let s=t.outer.length,c=.4*(t.outer.width+t.inner.width);return Ie(o,{mode:`uv`,tepal:!0,scale:[s/(.56*dt),c/dt],body:.07,ink:1.3,gain:1.05,cellK:.8,wind:n,code:!a,rim:.32,sparse:.02,energy:i,real:a,field:a?0:.6})}function vt(e,t,{body:n=.12,rough:r=.5,tint:i=null,rim:a=.18,energy:o=null,real:s=!1,sheen:c=0,sheenColor:l=`#ffffff`,color:u=`#ffffff`,skin:d=null}={}){let f=s&&c>0?new N({vertexColors:!0,color:u,roughness:r,metalness:0,sheen:c,sheenRoughness:.4,sheenColor:l,side:2}):s?new D({vertexColors:!0,color:u,roughness:r,metalness:0,side:2}):new D({vertexColors:!0,roughness:r,metalness:0,side:2});return i&&(f.onBeforeCompile=e=>{e.uniforms.uTint=i.color,e.uniforms.uTintAmt=i.amt,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;
uniform float uTintAmt;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= mix( vec3( 1.0 ), uTint, uTintAmt );`)},f.customProgramCacheKey=()=>`reborn-tinted`),Y.off&&s&&d&&(Xe(f,d),`specularIntensity`in f&&(f.specularIntensity=.35)),Ie(f,{mode:`uv`,scale:[t[0]/(.56*dt),t[1]/dt],body:n,wind:e,ink:1.2,gain:1.05,cellK:.8,code:!s,rim:a,sparse:.02,energy:o,real:s,field:s?0:.6})}function yt(e,t,n,r,i=null,a=`mid`,o=!1,s=7,c=1){let l=pt(t);return l.kind===`rose`?Tt(l.variant,s,n,r,i,o,c):l.kind===`hibiscus`?ut(l.variant,s,n,r,i,o):wt(e,l.species,n,r,i,a,o)}function bt(e){let t=mt.find(t=>t.id===e)||mt[0],n=new k(1,1,1);return t.hex&&n.set(t.hex).convertSRGBToLinear(),{color:{value:n},amt:{value:t.hex?.85:0}}}function xt(e){let t=e.index.array,n=e.attributes.position.array,r=[],i=(e,t)=>n[e*3]===n[t*3]&&n[e*3+1]===n[t*3+1]&&n[e*3+2]===n[t*3+2];for(let e=0;e<t.length;e+=3){let n=t[e],a=t[e+1],o=t[e+2];i(n,a)&&i(a,o)||r.push(n,a,o)}e.setIndex(r)}function St(e,t){let n=new o(e,t);return n.castShadow=!1,n.receiveShadow=!0,n.frustumCulled=!1,n}function Ct(e){let t={wave:1,recurve:1,hook:.5,cup:1,twist:.4,...e.shape||{}};return{...e,tepal:{length:e.tepal.length*1.06,outerWidth:e.tepal.outerWidth*1.18,innerWidth:e.tepal.innerWidth*1.16},shape:{...t,recurve:t.recurve*.72,hook:t.hook*.62,cup:t.cup*1.08}}}function wt(e,t,n,i,a=null,o=`low`,s=!1){let c=Y.off&&s;c&&(t=Ct(t));let l=me(t);s&&l.open&&(l.flowers=Math.min(l.flowers,l.open+1));let u=new G(o);u.configure(l);let d=K(u.topY),f=new Float32Array(6),p={tepal:_t(gt(e,l,c?`${t.id}-bloom`:t.id),l,n,i,a,s),stem:vt(n,[.6,.1],{body:.2,energy:a,real:s,color:`#9fae86`}),leaf:vt(n,[l.leaves.length,l.leaves.width],{body:.14,rim:.22,energy:a,real:s,rough:.42,color:`#9fae86`}),stalk:vt(n,[.4,.06],{body:.18,energy:a,real:s}),anther:vt(n,[.08,.04],{body:.2,rough:.85,rim:0,energy:a,real:s})},m={stem:r(u.stem),leaves:r(u.leaves),flowers:u.flowers.map(e=>({f:e,parts:[r(e.tepals,!1),r(e.stalks),r(e.anthers)]}))},h=[],g=!1,_=e=>{e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.attributes.color&&(e.attributes.color.needsUpdate=!0)},v=()=>{for(let e of h)e.fls.forEach((e,t)=>{let n=m.flowers[t].f;e.visible=n.visible,e.matrix.fromArray(n.matrix),e.matrixWorldNeedsUpdate=!0})};return{mats:Object.values(p),topY:u.topY,instance(){let e=new V;e.add(St(m.stem,p.stem)),c||e.add(St(m.leaves,p.leaf));let t=m.flowers.map(({parts:t})=>{let n=new V;return n.matrixAutoUpdate=!1,n.add(St(t[0],p.tepal),St(t[1],p.stalk),St(t[2],p.anther)),e.add(n),n});return h.push({g:e,fls:t}),v(),e},setOpen(e){u.update(q(.62+.38*e,d),f),_(m.stem),_(m.leaves),u.changed=!1,g||(xt(m.stem),xt(m.leaves),g=!0);for(let{parts:e}of m.flowers)for(let t of e)_(t);v()},dispose(){m.stem.dispose(),m.leaves.dispose();for(let{parts:e}of m.flowers)for(let t of e)t.dispose();for(let e of Object.values(p))e.dispose()}}}function Tt(e,t,n,i,a=null,o=!1,s=1){let c=Y.off&&o,l=c?new Ye(e,t,.72+.28*s):new ge(e,t);c||l.update(1);let u=r(l.petals),d=r(l.green),f={petal:vt(n,[.32,.28],{body:.08,rough:Y.off?.55:.62,tint:i,rim:.3,energy:a,real:o,sheen:Y.off?.9:.7,sheenColor:e.mid,skin:{back:e.mid,backMix:.3,veins:.045,veinCount:16,glow:.32}}),green:vt(n,[2.3,.08],{body:.16,rough:Y.off?.66:.48,energy:a,real:o})};return{mats:Object.values(f),topY:2.4,instance(){let e=new V,t=new V;return t.position.y=-.55,t.add(St(u,f.petal),St(d,f.green)),e.add(t),e},finish(){var e;(e=l.bakeDepth)!=null&&e.call(l)&&(u.attributes.color.needsUpdate=!0)},setOpen(e){if(l.update(.72+.28*e))for(let e of[u,d])e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.attributes.color.needsUpdate=!0},dispose(){u.dispose(),d.dispose();for(let e of Object.values(f))e.dispose()}}}var Et=Math.PI*2,Dt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Ot(e,t){if(e<=t)return .3+.13*Dt(0,t,e);let n=Math.min(1,(e-t)/1.5);return .43+.72*n**.85+.1*n*n*n}function kt({az:e,half:t,rTop:n,hTop:r,gatherR:i,baseR:a,BIND:o,seed:s,layer:c,tip:l}){let u=[],d=[],f=[],p=.56;for(let f=0;f<=26;f++){let m=f/26;for(let f=0;f<=22;f++){let h=f/22*2-1,g,_,v;if(m<p){let e=m/p;g=.08+(o-.08)*e,_=a+(i-a)*e,v=t*1.55}else{let e=(m-p)/.43999999999999995;g=o+r*e+l*e*e*(1-h*h),_=i+(n-i)*e**.85+.12*e*e*e,v=t*(1.55-.3*Dt(0,.5,e))}let y=(.035+.035*Math.exp(-(((m-p)/.22)**2)))*Math.sin(h*7.3+s*2.1+m*3)*(.35+.65*(1-Math.abs(h)*.6)),b=m>p?.03*Math.sin(h*5.1+s)*Dt(.7,1,m):0,x=e+h*v,S=_+y+b+c*.035;u.push(Math.cos(x)*S,g,Math.sin(x)*S),d.push(f/22,m)}}for(let e=0;e<26;e++)for(let t=0;t<22;t++){let n=e*23+t,r=n+22+1;f.push(n,r,n+1,r,r+1,n+1)}let m=new L;return m.setAttribute(`position`,new g(u,3)),m.setAttribute(`uv`,new g(d,2)),m.setIndex(f),m.computeVertexNormals(),m}function At(e,t,n,{vcut:r=!1,n:i=48,fold:a=0}={}){let o=new F(e,!1,`centripetal`),s=[],c=[],u=[];for(let e=0;e<=i;e++){let u=e/i,d=o.getPointAt(u),f=o.getTangentAt(u),p=n(u,d,f).clone();p.addScaledVector(f,-p.dot(f)).normalize();for(let n of[-1,0,1]){let o=r&&e===i&&n===0?-t*.9:0,m=d.clone().addScaledVector(p,n*t/2).addScaledVector(f,o);a&&n===0&&m.addScaledVector(new l().crossVectors(f,p).normalize(),a*t*(.8+.4*Math.sin(u*9))),s.push(m.x,m.y,m.z),c.push((n+1)/2,u)}}for(let e=0;e<i;e++)for(let t=0;t<2;t++){let n=e*3+t,r=n+3;u.push(n,r,n+1,r,r+1,n+1)}let d=new L;return d.setAttribute(`position`,new g(s,3)),d.setAttribute(`uv`,new g(c,2)),d.setIndex(u),d.computeVertexNormals(),d}function jt(e,t,n,r,i){let a=[],s=new N({color:r.inner,roughness:.78,sheen:.25,sheenRoughness:.8,sheenColor:`#ffffff`,side:2}),c=new N({color:r.outer,roughness:.72,sheen:.3,sheenRoughness:.7,sheenColor:`#ffffff`,side:2}),u=new N({color:i,roughness:.36,metalness:.05,sheen:1,sheenRoughness:.32,sheenColor:`#fff3df`,side:2}),d=.43,f=(e,n,r=t)=>{let i=new o(e,n);return i.castShadow=!0,i.receiveShadow=!0,r.add(i),a.push(e),i};for(let e=0;e<5;e++)f(kt({az:e/5*Et+.3,half:Math.PI/5,rTop:1,hTop:1.72,gatherR:.41,baseR:.27,BIND:n,seed:e+1,layer:0,tip:.22}),s);for(let e=0;e<6;e++)f(kt({az:e/6*Et+.3+Math.PI/6,half:Math.PI/6,rTop:1.15,hTop:1.5,gatherR:d,baseR:.3,BIND:n,seed:e+11,layer:1,tip:.18}),c);let p=new z(.505,.515,.16,48,1,!0);p.translate(0,n-.06,0),f(p,u);let m=Math.PI/2;for(let e of[-1,1]){let t=[];for(let r=0;r<=8;r++){let i=r/8,a=n-.12-i*1.25,o=m+e*(.12+.32*i)+.05*Math.sin(i*5+e),s=Ot(a,n)+.1+.03*Math.sin(i*7);t.push(new l(Math.cos(o)*s,a,Math.sin(o)*s))}f(At(t,.17,(e,t)=>new l(-t.z,0,t.x).normalize().lerp(new l(t.x,0,t.z).normalize(),.35*Math.sin(e*Math.PI)),{vcut:!0,fold:.12,n:56}),u)}let h=new V;h.position.set(0,n-.05,.5700000000000001),e.add(h);for(let e of Mt(1.45))f(e,u,h);return{paperIn:s,paperOut:c,silk:u,bowGroup:h,gatherR:d,geos:a}}function Mt(e=1,t=.13){let n=[],r=new l(0,0,1);for(let i of[-1,1]){let a=[];for(let t=0;t<=18;t++){let n=t/18*Et,r=i*(.23-.23*Math.cos(n))*e,o=(.11*Math.sin(n)+.05*(1-Math.cos(n)))*e,s=.06*Math.sin(n*.5)*(1-Math.cos(n))*.6*e;a.push(new l(r,o,s))}n.push(At(a,t*e,(e,t,n)=>r.clone().cross(n).normalize().lerp(r,.25+.15*Math.sin(e*Et)),{n:64,fold:.16}))}let i=.08*e;return n.push(At([new l(0,i,-.02*e),new l(0,0,.06*e),new l(0,-i,-.02*e)],t*.85*e,()=>new l(1,0,0),{n:12,fold:.25})),n}var Nt=null;function Pt(){if(Nt)return Nt;let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,512,256);let n=U(77),r=(e,i,a,o,s,c)=>{t.strokeStyle=`#5b3a22`,t.lineWidth=s,t.lineCap=`round`,t.beginPath(),t.moveTo(e,i),t.lineTo(a,o),t.stroke();let l=Math.hypot(a-e,o-i),u=Math.floor(l/3.2),d=(a-e)/l,f=(o-i)/l;for(let r=0;r<u;r++){let a=r/u,o=e+d*l*a,s=i+f*l*a;for(let e of[-1,1]){let r=(16+n()*10)*(.55+.45*Math.sin(Math.PI*Math.min(1,a*1.1+.05)))*(c?.8:1),i=Math.atan2(f,d)+e*(.95+n()*.3)-.15*e,l=a>.72?(a-.72)/.28:0,u=26+n()*18,p=u+(70+n()*30-u)*l*.8;t.strokeStyle=`hsl(${128+n()*18-l*22}, ${34+n()*14}%, ${p*.42}%)`,t.lineWidth=2.4,t.beginPath(),t.moveTo(o,s),t.lineTo(o+Math.cos(i)*r,s+Math.sin(i)*r),t.stroke()}}if(c===0)for(let t=0;t<7;t++){let a=.18+t*.1+n()*.04,o=e+d*l*a,s=i+f*l*a,c=t%2?1:-1,u=Math.atan2(f,d)+c*(.55+n()*.2),p=l*(.42-.3*a)+18;r(o,s,o+Math.cos(u)*p,s+Math.sin(u)*p,2.2,1)}};return r(10,128,500,128,4,0),Nt=new O(e),Nt.colorSpace=I,Nt.anisotropy=4,Nt}function Ft(){let e=new j(1,.5,8,2),t=e.attributes.position,n=e.attributes.normal;for(let e=0;e<t.count;e++){let r=t.getX(e)+.5,i=t.getY(e),a=-.16*Math.sin(Math.PI*r)+.12*r*r*r;t.setXYZ(e,r,a+Math.abs(i)*.12,i),n.setXYZ(e,-.25*r,1,0)}return n.needsUpdate=!0,e}function It(e=`#ffffff`){return new D({map:Pt(),color:e,alphaTest:.42,side:2,roughness:.78,metalness:0})}function Lt(){return new C({uniforms:{uTime:{value:0},uOn:{value:1},uPx:{value:1},uWave:{value:new x(0,0,0,-1e3)}},vertexShader:`
      attribute vec4 aH; uniform float uTime; uniform float uOn; uniform float uPx; uniform vec4 uWave; varying float vA; varying float vRun;
      void main() {
        vec4 mv = modelViewMatrix * vec4(aH.xyz, 1.0);
        gl_Position = projectionMatrix * mv;
        float tw = 0.78 + 0.22 * sin(uTime * (0.7 + aH.w * 0.9) + aH.w * 40.0);
        float since = uTime - uWave.w;
        vRun = since > 0.0 && since < 4.0 ? exp(-pow((distance(aH.xyz, uWave.xyz) - since * 5.0) / 1.4, 2.0)) * (1.0 - since / 4.0) : 0.0;
        vA = tw * uOn * (1.0 + 2.2 * vRun);
        gl_PointSize = uPx * 120.0 / max(0.5, -mv.z) * (1.0 + 0.5 * vRun);
      }`,fragmentShader:`
      varying float vA; varying float vRun;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float g = exp(-d * d * 5.0) * 0.55 + exp(-d * d * 40.0) * 0.6;
        gl_FragColor = vec4(mix(vec3(1.0, 0.72, 0.38), vec3(1.0, 0.9, 0.62), vRun) * g * vA, 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1})}function Rt(e,{thick:t=.5,bulbs:n=40,seed:r=3}={}){let i=new V,a=new F(e),s=a.getLength(),c=U(r),u=Math.round(s/(t*.22)),d=new m(Ft(),It(`#dfe8d6`),u),p=new ce,h=new k,g=new l,_=new l;for(let e=0;e<u;e++){let n=(e+c()*.5)/u;a.getPointAt(Math.min(1,n),g),a.getTangentAt(Math.min(1,n),_),p.position.copy(g).add(new l((c()-.5)*t*.4,(c()-.5)*t*.5,(c()-.5)*t*.4)),p.rotation.set(0,Math.atan2(-_.z,_.x)+(c()-.5)*2.4,0),p.rotateZ((c()-.5)*1.6),p.rotateX((c()-.5)*3);let r=t*(1+c()*.6);p.scale.set(r,r,r*.6),p.translateX(-r*.4),p.updateMatrix(),d.setMatrixAt(e,p.matrix),h.setHSL(.33+(c()-.5)*.03,.28,.5+c()*.3),d.setColorAt(e,h)}d.receiveShadow=!0,i.add(d);let y=new v(.06*t*2,8,6),b=new ee({color:new k(`#ffd9a0`).multiplyScalar(2.2),toneMapped:!1}),x=new m(y,b,n),S=new Float32Array(n*4);for(let e=0;e<n;e++)a.getPointAt((e+.5)/n,g),g.add(new l((c()-.5)*t*.5,(c()-.3)*t*.4,t*.3)),p.position.copy(g),p.rotation.set(0,0,0),p.scale.setScalar(1),p.updateMatrix(),x.setMatrixAt(e,p.matrix),S.set([g.x,g.y,g.z,c()],e*4);i.add(x);let C=new L;C.setAttribute(`position`,new T(new Float32Array(n*3),3)),C.setAttribute(`aH`,new T(S,4)),C.boundingSphere=new de(a.getPointAt(.5),s);let w=Lt();i.add(new ue(C,w));let E=new o(new f(new F(a.getSpacedPoints(80).map((e,n)=>e.clone().add(new l(0,-.12*t*Math.abs(Math.sin(n*.9)),t*.32)))),300,.04*t*2,5,!1),new N({color:`#d8b56a`,metalness:1,roughness:.22}));return i.add(E),{group:i,update(e){w.uniforms.uTime.value=e},setLights(e){w.uniforms.uOn.value=e,b.color.set(`#ffd9a0`).multiplyScalar(.25+1.95*e)},setPixelRatio(e){w.uniforms.uPx.value=e},wave(e,t){w.uniforms.uWave.value.set(e.x,e.y,e.z,t)}}}function zt({x:e=0,z:t=0,H:n=16,R:r=5.4,seed:i=5,tier:a=`mid`}={}){let s=new V;s.position.set(e,0,t);let c=U(i),u=[],d=2.2,p=e=>r*Math.max(0,1-(e-d)/(n-d))**.92+.25,g=new D({color:`#4a3020`,roughness:.9}),_=new o(new z(.22,.42,n-2.2,10),g);_.position.y=(n-2.2)/2;let y=new D({color:`#0f2218`,roughness:1}),b=new o(new re(r*.78,n-d-.6,24,1,!0),y);b.position.y=d+(n-d-.6)/2-.3,s.add(_,b),u.push(_.geometry,b.geometry,g,y);let x=a===`low`?24:32,S=a===`low`?11:14,C=x*S*2,w=Ft(),E=It(),O=new m(w,E,C),A=new ce,te=new k,j=0;for(let e=0;e<x;e++){let t=d+e/(x-1)*(n-d-1),i=p(t),a=Math.max(5,Math.round(S*Math.min(1,i/r+.35)));for(let n=0;n<S;n++)for(let o of[0,1]){if(n>=a){A.scale.setScalar(0),A.updateMatrix(),O.setMatrixAt(j++,A.matrix);continue}let s=n/a*Math.PI*2+e*.61+(c()-.5)*.3,l=i*(.85+c()*.3)+.4;A.position.set(Math.cos(s)*.15,t+(c()-.5)*.25,Math.sin(s)*.15),A.rotation.set(0,-s,0),A.rotateZ(-.12-.25*(1-i/r)+(c()-.5)*.12),A.rotateX(o?Math.PI/2+(c()-.5)*.3:(c()-.5)*.25),A.scale.set(l,1,l*(.5+c()*.15)),A.updateMatrix(),O.setMatrixAt(j,A.matrix),te.setHSL(.33+(c()-.5)*.03,.25+c()*.12,.55+c()*.25),O.setColorAt(j++,te)}}O.instanceMatrix.needsUpdate=!0,O.castShadow=!1,O.receiveShadow=!0,s.add(O),u.push(w,E);let M=(e,t,n=.82)=>new l(Math.cos(t)*p(e)*n,e,Math.sin(t)*p(e)*n),P=a===`low`?48:70,I=new v(1,20,14),ie=new N({color:`#ffffff`,metalness:.85,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.4}),ae=new m(I,ie,P),oe=[`#7a1526`,`#c9a35e`,`#e8d6b0`,`#8a2a42`,`#b8863b`,`#24433a`].map(e=>new k(e));for(let e=0;e<P;e++){let t=M(2.8000000000000003+c()*(n-d-2.6),e*2.39996+c()*.5,.86+c()*.08);A.position.copy(t),A.rotation.set(0,0,0),A.scale.setScalar(.24+c()*.14),A.updateMatrix(),ae.setMatrixAt(e,A.matrix),ae.setColorAt(e,oe[e%oe.length])}s.add(ae),u.push(I,ie);let se=a===`low`?110:160,R=new v(.07,8,6),fe=new ee({color:new k(`#ffd9a0`).multiplyScalar(2.2),toneMapped:!1}),B=new m(R,fe,se),H=new Float32Array(se*4);for(let e=0;e<se;e++){let t=(e+.5)/se,r=M(2.5+t*(n-d-1.6),t*Math.PI*2*9+c()*.25,.9+c()*.06);A.position.copy(r),A.scale.setScalar(1),A.updateMatrix(),B.setMatrixAt(e,A.matrix),H.set([r.x,r.y,r.z,c()],e*4)}s.add(B);let pe=new L;pe.setAttribute(`position`,new T(new Float32Array(se*3),3)),pe.setAttribute(`aH`,new T(H,4)),pe.boundingSphere=new de(new l(0,n/2,0),n);let W=Lt(),me=new ue(pe,W);s.add(me),u.push(R,fe,pe,W);let he=[];for(let e=0;e<=260;e++){let t=e/260,r=3+t*(n-d-3.2),i=t*Math.PI*2*4.5+1.2,a=M(r,i,.93);a.y-=.35*Math.abs(Math.sin(i*2.5)),he.push(a)}let G=new N({color:`#d8b56a`,metalness:1,roughness:.22}),ge=new o(new f(new F(he),700,.045,5,!1),G);s.add(ge),u.push(ge.geometry,G);let K=new le;for(let e=0;e<10;e++){let t=Math.PI/2+e*Math.PI/5,n=e%2?.4:1;e?K.lineTo(Math.cos(t)*n,Math.sin(t)*n):K.moveTo(Math.cos(t)*n,Math.sin(t)*n)}let _e=new h(K,{depth:.16,bevelEnabled:!0,bevelThickness:.07,bevelSize:.05,bevelSegments:3});_e.center();let q=new N({color:`#f1d08a`,metalness:.6,roughness:.25,emissive:`#ffd27a`,emissiveIntensity:1.6}),ve=new o(_e,q);ve.position.y=n+.35,ve.scale.setScalar(.85),s.add(ve),u.push(_e,q);let ye=new N({color:`#c6a66b`,metalness:.25,roughness:.38,sheen:1,sheenColor:`#fff1d6`,side:2});for(let[e,t,n,r,i]of[[3.4,3.2,2,1.6,`#7a1f33`],[5.2,.9,1.6,1.2,`#efe3c8`],[1.3,4.7,1.5,2,`#24433a`],[4.7,4.9,1.2,.9,`#c9a35e`],[-1.6,4.4,1.3,1.1,`#efe3c8`]]){let a=new D({color:i,roughness:.55}),c=new V;c.position.set(e,0,t),c.rotation.y=e*.35;let l=new o(new ne(n,r,n),a);l.position.y=r/2;let d=new o(new ne(n+.03,r+.03,.2),ye);d.position.y=r/2;let f=new o(new ne(.2,r+.03,n+.03),ye);f.position.y=r/2;let p=new V;for(let e of Mt(n*.9,.16))p.add(new o(e,ye)),u.push(e);p.position.set(0,r+.05,.05),p.rotation.x=-1.2;for(let e of[l,d,f])e.castShadow=e.receiveShadow=!0;c.add(l,d,f,p),s.add(c),u.push(l.geometry,d.geometry,f.geometry,a)}return u.push(ye),{group:s,lightSpot:new l(e+2.5,8,t+3),update(e){W.uniforms.uTime.value=e},setLights(e){W.uniforms.uOn.value=e,fe.color.set(`#ffd9a0`).multiplyScalar(.25+1.95*e),q.emissiveIntensity=.3+1.5*e},setPixelRatio(e){W.uniforms.uPx.value=e},wave(e){W.uniforms.uWave.value.set(0,0,0,e)},dispose(){for(let e of u)e.dispose()}}}function Bt({r:e=1.2,seed:t=9}={}){let n=new V,r=U(t),i=new m(Ft(),It(`#e8f0e0`),120),a=new ce,s=new k;for(let t=0;t<120;t++){let n=t/120*Math.PI*2+r()*.1,o=e+(r()-.5)*.25;a.position.set(Math.cos(n)*o,Math.sin(n)*o,(r()-.5)*.2),a.rotation.set(0,0,n+Math.PI/2+(r()-.5)*.8),a.rotateX(Math.PI/2+(r()-.5)*.9),a.scale.set(.9+r()*.4,1,.45),a.translateX(-.45),a.updateMatrix(),i.setMatrixAt(t,a.matrix),s.setHSL(.33,.3,.55+r()*.25),i.setColorAt(t,s)}n.add(i);let c=new N({color:`#7a1526`,roughness:.5,sheen:1,sheenColor:`#e06a7a`,sheenRoughness:.4}),l=new p(.32,.09,10,24);for(let t of[-1,1]){let r=new o(l,c);r.position.set(t*.32,-e+.05,.25),r.scale.set(1,.6,1),r.rotation.set(0,t*.4,t*.3),n.add(r);let i=new o(new ne(.16,.9,.03),c);i.position.set(t*.18,-e-.45,.24),i.rotation.z=t*.22,n.add(i)}let u=new N({color:`#d8b56a`,metalness:1,roughness:.2});for(let t=0;t<12;t++){let i=t/12*Math.PI*2+.3,a=new o(new v(.11+r()*.05,14,10),t%3?u:c);a.position.set(Math.cos(i)*e,Math.sin(i)*e,.22),n.add(a)}return n}var Vt=new Map,Ht=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff;function Ut(e,t,n){let r=Ht(n),i=[];for(let n=0;n<=6;n++){let a=n/6;i.push(new l(Math.sin(a*2.2)*t+(r()-.5)*.04,-.6+a*(e+.6),Math.cos(a*1.7)*t*.4-t*.4))}return new F(i)}function Wt(e,t,n,r=1){let i=e.clone();return i.applyMatrix4(new _().compose(t,n,new l(r,r,r))),i}function Gt(e){let t=Ht(e.length*977+11),n=[],r=[],i,a;if(e===`eucalyptus`){a=3.2,i=Ut(a,.18,3);let e=new R(.12,14);{let t=e.attributes.position;for(let e=0;e<t.count;e++)t.setZ(e,.35*(t.getX(e)**2+t.getY(e)**2)/.12);e.computeVertexNormals()}for(let r=0;r<18;r++){let a=.32+r/18*.66,o=i.getPointAt(a),s=.6+.35*(1-a)+t()*.12;for(let t of[-1,1]){let i=new B().setFromEuler(new P(0,r*1.57,.5*t));n.push(Wt(e,o.clone().add(new l(.1*t*s,.04,0).applyQuaternion(new B().setFromEuler(new P(0,r*1.57,0)))),i,s))}}}else if(e===`pine`&&Y.off){a=2.8,i=Ut(a,.12,5);let e=new j(.9,.42,4,1);e.translate(.45,0,0);for(let t=0;t<9;t++){let r=.42+t/9*.56,a=i.getPointAt(r),o=t*2.39996;for(let t of[0,1]){let i=new B().setFromEuler(new P(t?Math.PI/2:.2,o,.35+.3*(1-r)));n.push(Wt(e,a,i,.7+.5*(1-r)))}}}else if(e===`pine`){a=2.8,i=Ut(a,.12,5);let e=new re(.018,.34,4);for(let t=0;t<120;t++){let r=.3+t/120*.7,a=i.getPointAt(r),o=t*2.39996,s=new B().setFromEuler(new P(Math.cos(o)*1.1,0,Math.sin(o)*1.1-.3));n.push(Wt(e,a.clone().add(new l(Math.cos(o)*.12,.05,Math.sin(o)*.12)),s,.8+.4*(1-r)))}}else if(e===`gypsophila`){a=3,i=Ut(a,.1,13);let e=new v(.026,6,4),o=[];for(let n=0;n<9;n++){let a=.5+n/9*.48,s=i.getPointAt(a),c=n*2.39996,u=.35+t()*.3,d=s.clone().add(new l(Math.cos(c)*u*.8,u*.7,Math.sin(c)*u*.8)),p=s.clone().lerp(d,.5).add(new l(0,.06,0));o.push(new f(new F([s,p,d]),6,.008,4,!1));for(let n=0;n<16;n++){let n=d.clone().add(new l((t()-.5)*.22,(t()-.3)*.16,(t()-.5)*.22));r.push(Wt(e,n,new B,.7+t()*.6))}}n.push(...o)}else{a=2.6,i=Ut(a,.22,9);let e=new R(.16,8);e.scale(1,1.9,1);let o=new v(.07,8,6);for(let a=0;a<9;a++){let s=.4+a/9*.58,c=i.getPointAt(s),u=a*2.1;n.push(Wt(e,c.clone().add(new l(Math.cos(u)*.18,.08,Math.sin(u)*.18)),new B().setFromEuler(new P(.7,u,.5)),.9));for(let e=0;e<5;e++){let n=u+.9+e*1.25;r.push(Wt(o,c.clone().add(new l(Math.cos(n)*.1,.1+e%2*.06,Math.sin(n)*.1)),new B,.85+t()*.3))}}}let o=new f(i,48,.028,6,!1),s={eucalyptus:Y.off?`#7d978a`:`#8fae9e`,pine:`#2f5a43`,ilex:`#2c4a33`,gypsophila:`#6d8a58`}[e];return{stem:o,leaves:ve(n),berries:r.length?ve(r):null,color:s,topY:a}}function Kt(e,t,n,r=!1){Vt.has(e)||Vt.set(e,Gt(e));let i=Vt.get(e),a={eucalyptus:.7,pine:.6,ilex:.32,gypsophila:.8}[e],s=(e,i=.14,o=a)=>Ie(new D({color:e,roughness:o,side:2}),{mode:`world`,cell:.1,body:i,ink:1.15,cellK:.8,code:!r,rim:.2,sparse:.02,wind:t,energy:n,real:r}),c=Y.off&&e===`pine`?Ie(new D({map:Pt(),alphaTest:.42,side:2,roughness:.78}),{wind:t,real:r}):s(i.color),l=[s(`#55703f`,.18,.6),c],u=new V,d=(e,t)=>{let n=new o(e,t);n.castShadow=n.receiveShadow=!0,u.add(n)};return d(i.stem,l[0]),d(i.leaves,l[1]),i.berries&&(l.push(e===`gypsophila`?s(`#f4f1ea`,.2,.85):s(`#9c1c2c`,.2,.22)),d(i.berries,l[2])),{group:u,mats:l,topY:i.topY,dispose:()=>l.forEach(e=>e.dispose())}}var qt={elegant:{name:`Elegant`,dome:.18,spread:.95,lean:.85,vary:.12,loose:.05,green:1.05},romantic:{name:`Romantic`,dome:.42,spread:.82,lean:1,vary:.08,loose:.08,green:1},wild:{name:`Wild Garden`,dome:.25,spread:1.3,lean:1.25,vary:.5,loose:.38,green:1.18},winter:{name:`Winter Luxury`,dome:.32,spread:1,lean:1.05,vary:.15,loose:.1,green:1.15}},Jt=[{id:`burgundy`,name:`burgundy`,outer:`#722d40`,inner:`#f8f2e7`},{id:`ivory`,name:`ivory`,outer:`#f8f2e7`,inner:`#e8d8b7`},{id:`kraft`,name:`kraft`,outer:`#a57a4c`,inner:`#efe3c8`},{id:`pine`,name:`pine`,outer:`#29483b`,inner:`#f8f2e7`},{id:`blush`,name:`blush`,outer:`#c99391`,inner:`#f8f2e7`}],Yt=[{id:`champagne`,name:`champagne`,hex:`#c6a66b`},{id:`burgundy`,name:`burgundy`,hex:`#722d40`},{id:`ivory`,name:`ivory`,hex:`#f8f2e7`},{id:`pine`,name:`pine`,hex:`#29483b`},{id:`rose`,name:`dusty rose`,hex:`#c99391`}],Xt={style:`winter`,wrap:`pine`,ribbon:`champagne`,items:[{kind:`flower`,id:`casablanca`,tint:`natural`,count:5,size:1.18,open:1},{kind:`flower`,id:`rose-ivory`,tint:`natural`,count:7,size:1.2,open:1},{kind:`flower`,id:`rose-apricot`,tint:`natural`,count:5,size:1.15,open:1},{kind:`flower`,id:`hibiscus-blush`,tint:`natural`,count:3,size:1.1,open:1},{kind:`green`,id:`eucalyptus`,count:5},{kind:`green`,id:`pine`,count:3},{kind:`green`,id:`gypsophila`,count:1}]},Zt={tilt:1.3,yaw:.55,scale:.74},Qt=new l,$t=1.55,en=2.39996,tn=2.1,nn=e=>e.kind===`green`?2:pt(e.id).kind===`lily`?0:1,rn=e=>(e.kind===`green`?.5:{lily:.72,hibiscus:.6,rose:.44}[pt(e.id).kind])*(e.size||1),an=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return(t>>>0)%1e4/1e4};function on(e,t,{compact:n=!1}={}){let r=qt[t]||qt.winter,i=n?{...r,spread:r.spread*.72,lean:1,dome:0}:r,a=e.filter(e=>e.role<2).sort((e,t)=>e.role-t.role||t.r-e.r),o=e.filter(e=>e.role===2),s=Math.max(1,a.length),c=(.75+.3*Math.sqrt(s))*i.spread,l=new Map;a.forEach((e,t)=>{let r=an(e.key)-.5,a=an(e.key+`k`)-.5,o=c*Math.sqrt((t+.5)/s)*(1+r*i.loose),u=t*en+a*i.loose*1.5,d=n?2.35+.45*(1-(o/c)**2)+(e.role===0?.15:0)+r*.12:2-i.dome*(o/c)**2*1.9+(e.role===0?.25:-.05)+r*i.vary*1.6;l.set(e.key,{x:Math.cos(u)*o,z:Math.sin(u)*o,y:d,r:e.r})}),o.forEach((e,t)=>{let r=an(e.key)-.5,a=t/Math.max(1,o.length)*Math.PI*2+.4+r*.5;if(Y.off){let e=Math.PI/2-.3,t=Math.atan2(Math.sin(a-e),Math.cos(a-e));Math.abs(t)<.62&&(a=e+(t<0?-.62:.62))}let s=c*i.green*(1+r*.15)+.25;l.set(e.key,{x:Math.cos(a)*s,z:Math.sin(a)*s,y:n?1.95+r*.2:1.4-i.dome*.7+r*i.vary,r:e.r})});let u=[...l.values()];for(let e=0;e<16;e++)for(let e=0;e<u.length;e++)for(let t=e+1;t<u.length;t++){let n=u[t].x-u[e].x,r=u[t].z-u[e].z,i=(u[t].y-u[e].y)*.6,a=Math.hypot(n,r,i)||.001,o=(u[e].r+u[t].r)*.78;if(a<o){let i=(o-a)/a*.5;u[e].x-=n*i,u[e].z-=r*i,u[t].x+=n*i,u[t].z+=r*i}}let d=new Map;for(let[e,t]of l){let n=Math.hypot(t.x,t.z),r=Math.min(1.2,Math.atan2(n,Math.max(.6,t.y))*i.lean);d.set(e,{az:Math.atan2(t.z,t.x),tilt:r,dist:Math.hypot(n,t.y)})}return{poses:d,R:c}}var sn=class{constructor(e,t){if(this.renderer=e,this.group=new V,this.group.position.copy(t),this.group.scale.setScalar($t),this.spot=t.clone(),this.lying=Y.off,this.viewPoint=new l(t.x+1.5,t.y+6,t.z+20),this.lying){this.group.rotation.set(-Zt.tilt,Math.PI+Zt.yaw,0,`YXZ`),this.group.scale.setScalar($t*Zt.scale);let e=3.7*($t*Zt.scale)*Math.sin(Zt.tilt);this.group.position.set(t.x-Math.sin(Zt.yaw)*e,t.y+1,t.z-Math.cos(Zt.yaw)*e)}this.instant=!1,this.stems=new Map,this.queue=[],this.state={items:[],style:`winter`,wrap:`burgundy`,ribbon:`champagne`},this.wind=Re(new l(t.x,t.y+tn*$t,t.z),3*$t,4.2),this.wind.uWindAmt.value=.022,this.energy={value:1},this._buildWrap(),this.R=1}set(e){let t=this.state;this.state=JSON.parse(JSON.stringify(e));let n=new Map;for(let e of this.state.items)for(let t=0;t<(e.count||0);t++)n.set(`${e.key}#${t}`,e);for(let[e,t]of this.stems){let r=n.get(e);(!r||r.id!==t.item.id||r.tint!==t.item.tint||Math.abs((r.open??1)-(t.item.open??1))>.001||Math.abs((r.size??1)-(t.item.size??1))>.001)&&this._remove(e)}this.queue=this.queue.filter(e=>n.has(e.key)&&!this.stems.has(e.key));for(let[e,t]of n)!this.stems.has(e)&&!this.queue.some(t=>t.key===e)&&this.queue.push({key:e,item:t});this._recompose(),t.wrap!==this.state.wrap&&(this._tweenColor(this.paperOut,this._wrap().outer),this._tweenColor(this.paperIn,this._wrap().inner)),t.ribbon!==this.state.ribbon&&this._tweenColor(this.silk,this._ribbon().hex),W.fromTo(this.energy,{value:2.4},{value:1,duration:2,ease:`sine.out`,overwrite:!0})}_wrap(){return Jt.find(e=>e.id===this.state.wrap)||Jt[0]}_ribbon(){return Yt.find(e=>e.id===this.state.ribbon)||Yt[0]}_tweenColor(e,t){let n=new k(t);W.to(e.color,{r:n.r,g:n.g,b:n.b,duration:.6,ease:`sine.inOut`})}update(){var e;if(this.lying&&this._placeCard(),this._finish){let e=this._finish;this._finish=null,e();return}let t=this.queue.shift();if(!t)return;let n=t.item,r,i,a,o,s=Math.floor(an(t.key+`s`)*997)+3;if(n.kind===`green`){let e=Kt(n.id,this.wind,this.energy,!0);r=e.group,i=e.mats,a=e.topY,o=e.dispose}else{let e=yt(this.renderer,n.id,this.wind,bt(n.tint),this.energy,`high`,!0,s,n.open??1);e.setOpen(n.open??1),this._finish=e.finish||null,r=e.instance(),i=e.mats,a=pt(n.id).kind===`lily`?e.topY-.75:e.topY-.1,o=e.dispose,r.scale.setScalar((n.size||1)*.9)}let c=new V,l=new V;c.position.y=tn,c.add(l),l.add(r),r.traverse(e=>e.castShadow=!1),r.rotation.y=an(t.key)*Math.PI*2;let u={key:t.key,item:n,piv:c,tilt:l,body:r,mats:i,topY:a*(n.kind===`green`?1:(n.size||1)*.9),dispose:o,reveal:{v:0}};this.stems.set(t.key,u),this.group.add(c);let d=(e=this.poses)==null?void 0:e.get(t.key);d&&this._pose(u,d,0),this.instant?(u.reveal.v=1,this._setReveal(u,1),this.queue.length||this._recompose(0)):(this._setReveal(u,0),W.to(u.reveal,{v:1,duration:1.3,ease:`sine.out`,onUpdate:()=>this._setReveal(u,u.reveal.v)}),this.queue.length||this._recompose())}_remove(e){let t=this.stems.get(e);t&&(this.stems.delete(e),W.to(t.reveal,{v:0,duration:.55,ease:`sine.in`,onUpdate:()=>this._setReveal(t,t.reveal.v),onComplete:()=>{this.group.remove(t.piv),t.dispose()}}))}_setReveal(e,t){for(let n of e.mats)n.userData.ascii.uAAmt.value=t}_recompose(e=.9){let t=[];for(let e of this.state.items)for(let n=0;n<(e.count||0);n++)t.push({key:`${e.key}#${n}`,role:nn(e),r:rn(e)});let{poses:n,R:r}=on(t,this.state.style,{compact:this.lying});this.poses=n,this.R=r;for(let[t,r]of this.stems){let i=n.get(t);i&&this._pose(r,i,e)}let i=Math.max(.8,Math.min(1.6,r/1.6));e<=0?this.wrapGroup.scale.set(i,1,i):W.to(this.wrapGroup.scale,{x:i,z:i,y:1,duration:e,ease:`power3.inOut`});let a=Y.off?+i+.14:1.5*i+.22,o=.3,s=Math.sin(o)*a,c=Math.cos(o)*a;if(this.bowGroup){let t=(this.gatherR+.12)*i;e<=0?this.bowGroup.position.z=t:W.to(this.bowGroup.position,{z:t,duration:e,ease:`power3.inOut`})}e<=0?this.card.position.set(s,tn+(Y.off?.56:.62),c):W.to(this.card.position,{x:s,y:tn+(Y.off?.56:.62),z:c,duration:e,ease:`power3.inOut`}),this.lying&&(e<=0?this._rest(0):W.delayedCall(e+.05,()=>this._rest(.5)))}_placeCard(){let e=this.group.scale.x,t=Qt.set(this.spot.x-1.9,this.spot.y+.4*e,this.spot.z+3.2);this.group.updateMatrixWorld(),this.card.position.copy(this.group.worldToLocal(t.clone())),this.card.lookAt(this.viewPoint),this.card.rotateX(-.35),this.cardPick&&(this.cardPick.visible=!1)}_rest(e){this.group.updateMatrixWorld(!0);let t=new se().setFromObject(this.wrapGroup,!0).min.y,n=this.group.scale.x,r=new l;for(let e of this.stems.values()){var i;let a=(i=this.poses)==null?void 0:i.get(e.key);if(!a)continue;let o=(e.item.kind===`green`?.3:rn(e.item))*n;r.set(0,a.dist-.3,0),e.tilt.localToWorld(r),t=Math.min(t,r.y-o*.8)}let a=this.group.position.y+(this.spot.y+.03-t);e<=0?this.group.position.y=a:W.to(this.group.position,{y:a,duration:e,ease:`sine.inOut`,overwrite:`auto`})}_pose(e,t,n){let r=t.dist-e.topY,i={az:-t.az,tilt:-t.tilt,y:r};n<=0?(e.piv.rotation.y=i.az,e.tilt.rotation.z=i.tilt,e.body.position.y=i.y):(W.to(e.piv.rotation,{y:i.az,duration:n,ease:`power3.inOut`,overwrite:`auto`}),W.to(e.tilt.rotation,{z:i.tilt,duration:n,ease:`power3.inOut`,overwrite:`auto`}),W.to(e.body.position,{y:i.y,duration:n,ease:`power3.inOut`,overwrite:`auto`}))}_buildWrap(){let e=this.wrapGroup=new V;if(this.group.add(e),this.geos=[],Y.off){let t=jt(this.group,e,tn,this._wrap(),this._ribbon().hex);Object.assign(this,{paperIn:t.paperIn,paperOut:t.paperOut,silk:t.silk,bowGroup:t.bowGroup,gatherR:t.gatherR}),this.geos.push(...t.geos)}else{let t=(t,n,r)=>{let i=new S(t.map(([e,t])=>new H(e,t)),96),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getY(e),i=a.getZ(e),o=Math.atan2(i,t),s=Math.min(1,Math.max(0,(n-tn*.4)/(tn*.9))),c=1+(.06*Math.sin(o*7+r*3)+.03*Math.sin(o*17+n*2))*s;a.setXYZ(e,t*c,n+.08*Math.sin(o*5+r)*s*s,i*c)}i.computeVertexNormals();let s=Ie(new N({color:`#ffffff`,roughness:.8,sheen:.12,sheenRoughness:.7,sheenColor:`#ffffff`,side:2}),{mode:`uv`,scale:[56/.56/n,9/n],body:.1,sparse:.08,cellK:1,wind:this.wind,real:!0}),c=new o(i,s);return c.castShadow=c.receiveShadow=!0,e.add(c),this.geos.push(i),s};this.paperIn=t([[.24,.05],[.45,tn*.55],[.62,tn],[1.15,2.75],[1.6,3.1]],5.5,.3),this.paperOut=t([[.3,0],[.52,tn*.55],[.7,2.0500000000000003],[1.1,2.52],[1.42,2.8]],5,1.7),this.paperIn.color.set(this._wrap().inner),this.paperOut.color.set(this._wrap().outer),this.silk=Ie(new N({color:this._ribbon().hex,roughness:.32,metalness:.15,sheen:1,sheenRoughness:.3,sheenColor:`#fff1d6`}),{mode:`world`,cell:.08,body:.14,sparse:.04,real:!0});let n=(e,t,n,r,i=0,a=0,s=0)=>{let c=new o(e,this.silk);c.position.set(t,n,r),c.rotation.set(i,a,s),c.castShadow=!0,this.group.add(c),this.geos.push(e)};n(new p(.76,.085,8,40),0,1.98,0,Math.PI/2),n(new p(.3,.066,8,24),.5,2.02,.66,.2,.6,.9),n(new p(.3,.066,8,24),-.04,2.02,.86,.2,-.6,-.9),n(new ne(.15,1.2,.03),.32,1.35,.78,0,.3,.25),n(new ne(.15,1,.03),.04,1.4000000000000001,.86,0,-.2,-.2)}this.cardCanvas=document.createElement(`canvas`),this.cardCanvas.width=1024,this.cardCanvas.height=704,this.cardTex=new O(this.cardCanvas),this.cardTex.colorSpace=I,this.cardTex.anisotropy=8,this.cardM=Ie(new D({color:`#f3ead8`,roughness:.92}),{mode:`world`,cell:.05,body:.16,sparse:.05,real:!0}),this.cardFace=Ie(new D({map:this.cardTex,roughness:.8}),{mode:`uv`,scale:[40,18],body:.16,sparse:.05,real:!0});let t=new V;t.position.set(.62,2.72,1.98),t.rotation.set(-.14,.3,.03,`YXZ`);let n=new o(new ne(1.34,.92,.025),this.cardM),r=new o(new j(1.3,.89),this.cardFace);r.position.z=.014,this.pickM=Ie(new N({color:`#d9b26a`,roughness:.25,metalness:.9}),{mode:`world`,cell:.05,body:.16,real:!0});let i=new o(new z(.014,.01,1.3),this.pickM);i.position.set(0,-.95,-.22),i.rotation.x=.33,Y.off&&(i.position.set(0,-.62,-.5),i.rotation.x=.95),n.castShadow=!0,t.add(n,r,i),this.cardPick=i,this.geos.push(i.geometry),this.group.add(t),this.card=t,this.geos.push(n.geometry,r.geometry),this.fixedMats=[this.paperIn,this.paperOut,this.silk,this.cardM,this.cardFace,this.pickM],this.setCard(`Sila`)}setCard(e){var t;let n=(e||``).trim()||`Sila`;this.cardName=n;let r=()=>{let e=this.cardCanvas.getContext(`2d`),t=e.canvas.width,r=e.canvas.height;e.fillStyle=`#efe5d0`,e.fillRect(0,0,t,r);for(let n=0;n<2200;n++)e.fillStyle=`rgba(120,90,50,${.02+n*7919%13/600})`,e.fillRect(n*7919%t,n*104729%r,2,2);e.strokeStyle=`#b8955a`,e.lineWidth=5,e.strokeRect(34,34,t-68,r-68),e.lineWidth=1.5,e.strokeRect(50,50,t-100,r-100),e.fillStyle=`#4c0f22`,e.textAlign=`center`,e.textBaseline=`middle`;let i=178;e.font=`italic 300 ${i}px "Cormorant Garamond", Georgia, serif`;let a=`Für ${n}`;for(;e.measureText(a).width>t-180&&i>60;)e.font=`italic 300 ${i-=6}px "Cormorant Garamond", Georgia, serif`;e.strokeStyle=e.fillStyle,e.lineWidth=4,e.lineJoin=`round`,e.strokeText(a,t/2,r/2-10),e.fillText(a,t/2,r/2-10),e.strokeStyle=`#b8955a`,e.lineWidth=3,e.beginPath(),e.moveTo(t/2-150,r/2+95),e.bezierCurveTo(t/2-60,r/2+70,t/2+60,r/2+120,t/2+150,r/2+95),e.stroke(),this.cardTex.needsUpdate=!0};r(),(t=document.fonts)==null||t.load(`italic 300 178px "Cormorant Garamond"`).then(()=>this.cardName===n&&r(),()=>{})}setWrapReveal(e){for(let t of this.fixedMats)t.userData.ascii.uAAmt.value=e}bounds(){this.group.updateMatrixWorld(!0);let e=new se().setFromObject(this.wrapGroup);if(this.lying)return e.union(new se().setFromObject(this.group));let t=new se(new l(-(this.R+.6),0,-(this.R+.6)),new l(this.R+.6,5.4,this.R+.6));return e.union(t.applyMatrix4(this.group.matrixWorld))}get stemCount(){return this.stems.size+this.queue.length}dispose(e){e==null||e.remove(this.group);for(let e of this.stems.values())e.dispose();for(let e of this.geos)e.dispose();for(let e of this.fixedMats)e.dispose();this.cardTex.dispose()}},cn=`
const float TAU = 6.2831853;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
// noise that settles to its mean where its cells get smaller than a pixel
float nz(vec2 q) {
  vec2 w = fwidth(q);
  return mix(0.5, noise(q), clamp(1.6 - 1.2 * max(w.x, w.y), 0.0, 1.0));
}
// noise on whichever face of the object this is (by its normal)
float tri(vec3 o, vec3 n, float k) {
  vec3 a = abs(n);
  vec2 p = a.x > a.y && a.x > a.z ? o.yz : (a.y > a.z ? o.xz : o.xy);
  return nz(p * k);
}
// a line of half-width w round d = 0, smooth over a pixel
float line(float d, float w) {
  float f = fwidth(d);
  return 1.0 - smoothstep(w, w + 1.5 * f, abs(d));
}
float band(float x, float a, float b) {
  float f = fwidth(x);
  return smoothstep(a - f, a + f, x) - smoothstep(b - f, b + f, x);
}`,ln={boucle:{rough:1,sheen:1,sheenRough:.55,glsl:`
    float l1 = tri(Po, Nw, 6.0), l2 = tri(Po + 3.1, Nw, 15.0);
    alb *= 0.8 + 0.32 * (l1 * 0.45 + l2 * 0.55);
    h = 0.03 * (l1 * 0.35 + l2 * 0.65);`},velvet:{rough:.72,sheen:1,sheenRough:.28,glsl:`
    alb *= 0.86 + 0.22 * tri(Po, Nw, 7.0);
    h = 0.004 * tri(Po, Nw, 22.0);`},knit:{rough:1,sheen:.7,sheenRough:.6,glsl:`
    vec2 q = UV * vec2(22.0, 34.0);
    float st = abs(fract(q.x) - 0.5) * 2.0;
    float row = fract(q.y + st * 0.5);
    float fadeK = clamp(1.6 - 1.2 * max(fwidth(q).x, fwidth(q).y), 0.0, 1.0);
    float bump = mix(0.5, smoothstep(0.0, 0.5, row) * smoothstep(1.0, 0.5, row) * (1.0 - 0.5 * st), fadeK);
    float red = uK.x * step(0.55, fract(UV.y * 3.0 + 0.2)) * step(fract(UV.y * 3.0 + 0.2), 0.7);
    alb = mix(alb, uC2, red) * (0.68 + 0.5 * bump);
    h = 0.05 * bump;`},wood:{rough:.5,clear:.35,clearRough:.3,glsl:`
    float g = nz(vec2(Po.x * 0.4, (Po.z + Po.y) * 5.0)) * 0.7 + nz(vec2(Po.x * 1.6, (Po.z + Po.y) * 18.0)) * 0.3;
    alb *= 0.62 + 0.62 * g;
    h = 0.004 * g;
    rgh = 0.8 + 0.45 * g;`},brass:{rough:.3,metal:1,glsl:`
    alb *= 0.85 + 0.25 * tri(Po, Nw, 3.0);
    rgh = 0.75 + 0.6 * tri(Po, Nw, 11.0);`},gloss:{rough:.2,clear:.7,clearRough:.08,glsl:``},shade:{rough:1,glsl:`
    float weave = nz(UV * vec2(260.0, 80.0));
    alb *= 0.9 + 0.15 * weave;
    emit = uEmit * (gl_FrontFacing ? 0.32 : 0.9) * (0.92 + 0.1 * weave + 0.6 * smoothstep(0.8, 1.0, abs(UV.y - 0.5) * 2.0));`},bulb:{rough:.3,glsl:`
    alb *= 0.0;
    emit = uEmit;`},paint:{rough:.85,glsl:`
    alb *= 0.965 + 0.05 * tri(Pw, Nw, 0.6) + 0.025 * tri(Pw, Nw, 4.0);
    h = 0.0025 * tri(Pw, Nw, 14.0);`},trim:{rough:.36,clear:.15,clearRough:.35,glsl:`
    alb *= 0.98 + 0.03 * tri(Pw, Nw, 2.5);
    h = 0.0015 * tri(Pw, Nw, 18.0);`},wax:{rough:.5,sheen:.5,sheenRough:.4,glsl:`
    emit = uEmit * smoothstep(uK.y - 0.9, uK.y, Po.y);`},brick:{rough:.95,glsl:`
    vec2 b = abs(Nw.x) > 0.5 ? Pw.zy : Pw.xy;
    float r = floor(b.y / 0.72), bx = b.x / 2.3 + 0.5 * mod(r, 2.0);
    float mortar = max(line(fract(b.y / 0.72 + 0.5) - 0.5, 0.07), line((fract(bx + 0.5) - 0.5) * 3.2, 0.07));
    float face = nz(b * 3.0);
    alb = mix(alb * (0.62 + 0.6 * hash(vec2(floor(bx), r))) * (0.82 + 0.35 * face), vec3(0.42, 0.39, 0.34), mortar);
    h = 0.06 * (1.0 - mortar) + 0.012 * face;
    rgh = 1.0 - 0.1 * face;`},plaid:{rough:1,sheen:1,sheenRough:.5,glsl:`
    vec2 q = UV * vec2(4.2, 7.8);
    float dark = step(0.5, fract(q.x)) + step(0.5, fract(q.y));
    float fuzz = nz(UV * vec2(160.0, 240.0));
    alb = mix(alb, vec3(0.02, 0.016, 0.016), dark * 0.5) * (0.78 + 0.32 * fuzz);
    h = 0.01 * fuzz;`},tileFloor:{rough:.25,clear:.4,glsl:`
    vec2 t = floor(Pw.xz / 3.0);
    alb = mod(t.x + t.y, 2.0) < 0.5 ? vec3(0.62, 0.6, 0.55) : vec3(0.035, 0.035, 0.04);
    float grout = max(line(fract(Pw.x / 3.0 + 0.5) - 0.5, 0.012), line(fract(Pw.z / 3.0 + 0.5) - 0.5, 0.012));
    alb = mix(alb, vec3(0.3, 0.29, 0.27), grout);
    h = -0.03 * grout;`},tileWall:{rough:.18,clear:.5,glsl:`
    float r = floor(Pw.y / 0.75);
    float x = (abs(Nw.x) > 0.5 ? Pw.z : Pw.x) / 1.5 + 0.5 * mod(r, 2.0);
    float grout = max(line(fract(Pw.y / 0.75 + 0.5) - 0.5, 0.04), line(fract(x + 0.5) - 0.5, 0.025));
    alb *= 1.0 - 0.35 * grout;
    h = -0.03 * grout;
    rgh = 1.0 + 3.0 * grout;`},cabinet:{rough:.45,glsl:`
    vec2 f = abs(fract(UV) - 0.5);
    float groove = line(max(f.x, f.y) - 0.4, 0.012);
    alb *= 0.9 + 0.1 * tri(Po, Nw, 1.5) - 0.2 * groove;
    h = -0.02 * groove;`},carpet:{rough:1,sheen:1,sheenRough:.7,glsl:`
    vec2 p = Pw.xz;
    float pile = 0.55 * nz(p * 6.0) + 0.45 * nz(p * 15.0 + 2.0);
    float lane = 0.035 * sin(p.x * 0.8 + 1.5 * noise(p * 0.2));
    alb *= 0.8 + 0.34 * pile + lane;
    h = 0.03 * pile;`},ceiling:{rough:.95,glsl:`
    alb *= 0.97 + 0.05 * nz(Pw.xz * 0.5);
    h = 0.002 * nz(Pw.xz * 8.0);`},shag:{rough:1,sheen:1,sheenRough:.65,glsl:`
    vec2 q = (Pw.xz - uK.xy) / uK.zw;
    vec2 g = vec2(q.x * 2.0 + q.y * 1.5, q.x * 2.0 - q.y * 1.5) + 0.08 * (noise(Pw.xz * 1.7) - 0.5);
    float loz = max(line(fract(g.x + 0.5) - 0.5, 0.045), line(fract(g.y + 0.5) - 0.5, 0.045));
    float tuft = 0.6 * nz(Pw.xz * 4.0) + 0.4 * nz(Pw.xz * 11.0 + 7.0);
    alb = mix(alb, uC2, 0.8 * loz * (1.0 - smoothstep(0.72, 0.84, max(abs(q.x), abs(q.y))))) * (0.62 + 0.58 * tuft);
    h = 0.14 * tuft;`},fur:{rough:1,sheen:1,sheenRough:.4,glsl:`
    vec2 p = Pw.xz;
    float curl = nz(p * 2.2 + 1.6 * vec2(noise(p * 4.5), noise(p * 4.5 + 9.0)));
    float strand = hash(floor(p * 11.0));
    a = step(uK.x, curl * (0.55 + 0.45 * strand) * 1.15);
    alb *= mix(0.5, 1.05, uK.x) * (0.88 + 0.2 * curl);`},slate:{rough:.7,glsl:`
    float n = tri(Pw, Nw, 1.2);
    alb *= 0.72 + 0.42 * n;
    rgh = 0.7 + 0.5 * tri(Pw, Nw, 6.0);
    h = 0.01 * n;`},soot:{rough:1,glsl:`
    alb *= 0.55 + 0.6 * tri(Pw, Nw, 2.0);
    emit = uEmit * 0.1 * smoothstep(3.0, 0.0, Pw.y - uK.x) * (0.4 + nz(Pw.xy * 2.0));`},bark:{rough:.95,glsl:`
    float ang = atan(Po.z, Po.x);
    float g = nz(vec2(ang * 5.0, Po.y * 0.9));
    float crack = smoothstep(0.6, 0.72, nz(vec2(ang * 3.0, Po.y * 2.2) + 3.0));
    alb *= 0.35 + 0.65 * g;
    h = 0.035 * g;
    emit = uEmit * crack * (0.25 + 0.75 * smoothstep(0.4, -0.9, Nw.y));`},embers:{rough:1,glsl:`
    float n = nz(Pw.xz * 3.0) * 0.6 + nz(Pw.xz * 9.0 + 4.0) * 0.4;
    alb *= 0.25;
    emit = uEmit * pow(n, 2.5) * 2.2;`},iron:{rough:.6,metal:.7,glsl:`
    alb *= 0.8 + 0.3 * tri(Po, Nw, 4.0);`},felt:{rough:1,sheen:.8,sheenRough:.5,glsl:`
    float f = nz(Po.xy * 60.0);
    alb *= 0.86 + 0.2 * f;
    h = 0.002 * f;`}},un=`
if (uBumpK > 0.0) {
  // the relief bends the normal (world-sized: h is in units)
  vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
  float hx = dFdx(sH) * uBumpK, hy = dFdy(sH) * uBumpK;
  vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
  float det = dot(dpx, r1);
  normal = normalize(abs(det) * normal - sign(det) * (hx * r1 + hy * r2));
}`,dn=new Map;function fn(e,t,n={}){let r=n.emit?null:JSON.stringify([e,t,n.c2,n.k,n.side,n.rough,n.metal,n.clear,n.sheen,n.bump,n.alphaTest]);if(r&&dn.has(r))return dn.get(r);let i=ln[e];if(!i)throw Error(`surface: no kind ${e}`);let a=new k().setRGB(...t),o=new N({color:a,roughness:n.rough??i.rough??.8,metalness:n.metal??i.metal??0,sheen:n.sheen??i.sheen??0,sheenRoughness:i.sheenRough??.5,sheenColor:a.clone().lerp(new k(1,1,1),.25),clearcoat:n.clear??i.clear??0,clearcoatRoughness:i.clearRough??.25,side:n.side??0,alphaTest:n.alphaTest??0,transparent:!!n.transparent,opacity:n.opacity??1}),s={uC2:{value:new k().setRGB(...n.c2||[0,0,0])},uK:{value:new x(...n.k||[0,0,0,0])},uEmit:n.emit||{value:new k(0,0,0)},uBumpK:{value:n.bump??1}};o.userData.surface=s;let c=`varying vec3 vPw;
varying vec3 vPo;
varying vec3 vNw;
varying vec2 vUvP;`;return o.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${c}`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPo = transformed;
vPw = (modelMatrix * vec4(transformed, 1.0)).xyz;
vNw = normalize(mat3(modelMatrix) * objectNormal);
vUvP = uv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${c}\nuniform vec3 uC2;\nuniform vec4 uK;\nuniform vec3 uEmit;\nuniform float uBumpK;\n${cn}`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 sAlb = diffuseColor.rgb, sEmit = vec3(0.0);
        float sH = 0.0, sRgh = 1.0, sA = 1.0;
        {
          vec3 Pw = vPw, Po = vPo, Nw = normalize(vNw);
          vec2 UV = vUvP;
          vec3 alb = sAlb, emit = vec3(0.0);
          float h = 0.0, rgh = 1.0, a = 1.0;
          ${i.glsl}
          sAlb = alb; sEmit = emit; sH = h; sRgh = rgh; sA = a;
        }
        diffuseColor.rgb = sAlb;
        diffuseColor.a *= sA;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * sRgh, 0.04, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${un}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += sEmit;`)},o.customProgramCacheKey=()=>`surf-${e}`,r&&dn.set(r,o),o}var pn=[.8,.78,.72];function mn(e,t,n,r){let i=new h(new le(e.map(([e,t])=>new H(e,t))),{depth:n-t,bevelEnabled:!1,curveSegments:4});return i.rotateY(-Math.PI/2),i.translate(n,r,0),i}var hn=(e,t,n,r,i,a)=>new ne(e,t,n).translate(r,i,a);function gn(e,t,n){let r=[],i=e;for(let[e,a]of[...n].sort((e,t)=>e[0]-t[0]))e>i&&r.push([i,Math.min(e,t)]),i=Math.max(i,a);return i<t&&r.push([i,t]),r.filter(([e,t])=>t-e>.05)}var _n=[[0,0],[.16,0],[.16,1],[.13,1.1],[.09,1.2],[.05,1.3],[0,1.3]],vn=[[0,-.25],[.1,-.25],[.19,-.13],[.22,0],[.19,.13],[.1,.25],[0,.25]],yn=[[0,0],[0,-1],[.1,-1],[.13,-.9],[.3,-.72],[.52,-.52],[.72,-.32],[.88,-.17],[1,-.13],[1,0]];function bn(e){let t=new V,n=e.floor,r=(e,t,n,r=!0)=>{let i=new o(t,n);return i.castShadow=r,i.receiveShadow=!0,e.add(i),i},i=r(t,new j(e.x1-e.x0,e.front-e.back),fn(`carpet`,[.34,.28,.21]),!1);i.rotation.x=-Math.PI/2,i.position.set((e.x0+e.x1)/2,n,(e.back+e.front)/2);let a=r(t,new j(e.x1-e.x0,e.front-e.back),fn(`ceiling`,[.78,.76,.72]));a.rotation.x=Math.PI/2,a.position.set((e.x0+e.x1)/2,e.ceil,(e.back+e.front)/2);let s=[{name:`back`,u0:e.x0,u1:e.x1,place:t=>t.position.z=e.back},{name:`left`,u0:-e.front,u1:-e.back,place:t=>(t.position.x=e.x0,t.rotation.y=Math.PI/2)},{name:`right`,u0:e.back,u1:e.front,place:t=>(t.position.x=e.x1,t.rotation.y=-Math.PI/2)}],c=fn(`paint`,[.6,.53,.42]),l=fn(`trim`,pn),u=(e,t,n,r)=>new oe().moveTo(e,n).lineTo(t,n).lineTo(t,r).lineTo(e,r).lineTo(e,n);for(let i of s){let a=new V;i.place(a),t.add(a);let o=e.windows.filter(e=>e.wall===i.name).map(e=>({...e,u:i.name===`left`?-e.c:e.c})),s=i.name===`right`&&e.door?[e.door[0],e.door[1]]:null,d=new le().moveTo(i.u0,n).lineTo(i.u1,n).lineTo(i.u1,e.ceil).lineTo(i.u0,e.ceil).lineTo(i.u0,n);for(let e of o)d.holes.push(u(e.u-e.hw,e.u+e.hw,e.sill,e.top));s&&d.holes.push(u(s[0],s[1],n+.05,e.door[2])),r(a,new fe(d,12),c);let f=s?[[s[0]-.7,s[1]+.7]]:[],p=[...f,...o.map(e=>[e.u-e.hw-1,e.u+e.hw+1])],m=[];for(let[t,r]of gn(i.u0,i.u1,f))m.push(mn(_n,t,r,n)),m.push(hn(r-t,e.rail-1.55,.05,(t+r)/2,n+1.3+(e.rail-1.55)/2,.025));for(let[t,r]of gn(i.u0,i.u1,p))m.push(mn(vn,t,r,n+e.rail));m.push(mn(yn,i.u0,i.u1,e.ceil));let h=n+1.9,g=n+e.rail-.85;for(let e=i.u0+.6;e+6<=i.u1-.3;e+=6){let t=e+.6,n=e+6-.6;if(f.some(([e,r])=>n>e&&t<r))continue;let r=.16;m.push(hn(n-t,r,.07,(t+n)/2,h,.085),hn(n-t,r,.07,(t+n)/2,g,.085)),m.push(hn(r,g-h-r,.07,t+r/2,(h+g)/2,.085),hn(r,g-h-r,.07,n-r/2,(h+g)/2,.085))}r(a,ve(m.map(e=>e.index?e.toNonIndexed():e)),l)}let d=U(31),f=Array.from({length:9},()=>[d()*6.28,.02+d()*.04]),[p,m,g,_]=e.rug,v=[];for(let e=0;e<160;e++){let t=e/160*Math.PI*2,n=Math.cos(t),r=Math.sin(t),i=(Math.abs(n)**4+Math.abs(r)**4)**-.25,a=1;f.forEach(([e,n],r)=>a+=n*Math.sin(t*(r+2)+e)*(r>5?.6:1)),v.push(new H(p+n*i*g*a,-(m+r*i*_*a)))}let y=new h(new le(v),{depth:.18,bevelEnabled:!0,bevelThickness:.08,bevelSize:.22,bevelSegments:3,curveSegments:4});y.rotateX(-Math.PI/2),y.translate(0,n+.08,0),r(t,y,fn(`shag`,[.72,.65,.52],{c2:[.17,.11,.07],k:e.rug}),!1);let[b,x,S,C]=e.skin,w=[];for(let e=0;e<120;e++){let t=e/120*Math.PI*2,n=(.8+.22*Math.abs(Math.sin(2*t))**3+.06*Math.sin(t*3+1)+.05*Math.sin(t*11+d()))*S,r=Math.cos(t)*n,i=Math.sin(t)*n/1.3;w.push(new H(b+Math.cos(C)*r-Math.sin(C)*i,-(x+Math.sin(C)*r+Math.cos(C)*i)))}let T=new fe(new le(w),8);T.rotateX(-Math.PI/2);for(let e=0;e<14;e++){let r=e/13,i=new o(T,fn(`fur`,[.82,.77,.68],{k:[r*.92,0,0,0],alphaTest:.5,side:2,bump:0}));i.position.y=n+.05+r*.5,i.receiveShadow=!0,i.renderOrder=e,t.add(i)}return{group:t}}var xn=new l;function Sn(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;xn.copy(t),xn[r]=0,xn.normalize();let l=.5*o/(o+s),u=1-xn.angleTo(e)/c;return Math.sign(xn[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Cn=class e extends ne{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new l,c=new l,u=new l(e,t,n).divideScalar(2).subScalar(i),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,h=new l,g=.5/a;for(let r=0,a=0;r<d.length;r+=3,a+=2)switch(s.fromArray(d,r),c.copy(s),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[r+0]=u.x*Math.sign(s.x)+c.x*i,d[r+1]=u.y*Math.sign(s.y)+c.y*i,d[r+2]=u.z*Math.sign(s.z)+c.z*i,f[r+0]=c.x,f[r+1]=c.y,f[r+2]=c.z,Math.floor(r/m)){case 0:h.set(1,0,0),p[a+0]=Sn(h,c,`z`,`y`,i,n),p[a+1]=1-Sn(h,c,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),p[a+0]=1-Sn(h,c,`z`,`y`,i,n),p[a+1]=1-Sn(h,c,`y`,`z`,i,t);break;case 2:h.set(0,1,0),p[a+0]=1-Sn(h,c,`x`,`z`,i,e),p[a+1]=Sn(h,c,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),p[a+0]=1-Sn(h,c,`x`,`z`,i,e),p[a+1]=1-Sn(h,c,`z`,`x`,i,n);break;case 4:h.set(0,0,1),p[a+0]=1-Sn(h,c,`x`,`y`,i,e),p[a+1]=1-Sn(h,c,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),p[a+0]=Sn(h,c,`x`,`y`,i,e),p[a+1]=1-Sn(h,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},wn=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Tn=`
uniform float uTime;
uniform float uCh;
uniform float uSw;
uniform float uTv;   // its brightness (app.js: it comes on with the room)
varying vec2 vUv;
${cn}
vec3 channel(float ch, vec2 uv, float t) {
  if (ch < 0.5) return vec3(0.004, 0.005, 0.008) * (1.0 + 2.0 * smoothstep(0.3, 1.0, uv.y - uv.x * 0.4));
  if (ch < 1.5) {
    // a log fire, on screen
    vec2 q = uv * vec2(3.0, 2.0);
    float n = noise(q * 3.0 - vec2(0.0, t * 2.2)) * 0.55 + noise(q * 7.0 - vec2(0.0, t * 3.7)) * 0.3 + noise(q * 14.0 - vec2(0.0, t * 5.0)) * 0.15;
    float shape = (1.0 - uv.y * 1.3) * (1.0 - pow(abs(uv.x - 0.5) * 1.9, 2.0));
    float f = smoothstep(0.0, 0.55, shape * 1.25 - (1.0 - n) * 0.7);
    vec3 c = mix(vec3(0.5, 0.05, 0.0), vec3(2.1, 0.9, 0.18), f) * f + vec3(2.2, 1.9, 1.1) * pow(f, 5.0);
    float logs = step(0.07, uv.y) * step(uv.y, 0.15) * step(abs(uv.x - 0.5), 0.34);
    return mix(c, vec3(0.07, 0.03, 0.02) + vec3(0.9, 0.22, 0.0) * 0.6 * noise(uv * 40.0 + t), logs);
  }
  if (ch < 2.5) {
    // a snowy night: the moon, hills, a cabin with a lit window, snow falling
    vec3 c = mix(vec3(0.02, 0.03, 0.09), vec3(0.08, 0.12, 0.3), uv.y);
    c += vec3(1.4, 1.35, 1.1) * (1.0 - smoothstep(0.07, 0.08, length((uv - vec2(0.76, 0.74)) * vec2(1.78, 1.0))));
    c = mix(c, vec3(0.3, 0.35, 0.5), step(uv.y, 0.34 + 0.05 * sin(uv.x * 6.0 + 1.0)));
    c = mix(c, vec3(0.6, 0.64, 0.78), step(uv.y, 0.22 + 0.04 * sin(uv.x * 9.0 + 3.0)));
    vec2 h = uv - vec2(0.3, 0.2);
    float body = step(abs(h.x), 0.08) * step(0.0, h.y) * step(h.y, 0.1);
    float roof = step(0.1, h.y) * step(h.y, 0.17 - abs(h.x) * 0.9);
    c = mix(c, vec3(0.09, 0.05, 0.04), body);
    c = mix(c, vec3(0.7, 0.72, 0.85), roof);
    c = mix(c, vec3(2.0, 1.25, 0.45), step(abs(h.x - 0.025), 0.022) * step(abs(h.y - 0.05), 0.022));
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      vec2 q = uv * vec2(16.0 + fi * 10.0, 9.0 + fi * 6.0) + vec2(sin(t * 0.6 + fi * 2.0) * 0.6, t * (1.3 + fi * 0.7));
      vec2 cell = floor(q), f = fract(q) - 0.5;
      c += vec3(0.9) * step(0.8, hash(cell + fi * 7.0)) * (1.0 - smoothstep(0.1, 0.2, length(f)));
    }
    return c;
  }
  // a test card: colour bars, grey steps, a circle
  float b = floor(clamp(uv.x, 0.0, 0.999) * 7.0);
  vec3 c = vec3(b < 1.5 || (b > 3.5 && b < 5.5) ? 1.0 : 0.0, b < 3.5 ? 1.0 : 0.0, mod(b, 2.0) < 0.5 ? 1.0 : 0.0) * 0.85;
  if (uv.y < 0.24) c = vec3(floor(uv.x * 6.0) / 5.0) * 0.9;
  return mix(c, vec3(1.0), line(length((uv - 0.5) * vec2(1.78, 1.0)) - 0.3, 0.008));
}
void main() {
  float t = uTime;
  vec3 c = channel(uCh, vUv, t);
  float st = exp(-max(t - uSw, 0.0) * 7.0); // static, a moment, when it switches
  vec2 g = floor(vUv * vec2(90.0, 50.0));
  c = mix(c, vec3(hash(g + floor(t * 30.0))) * 0.9, st);
  // a line across, slowly rolling (an old set's hum), and the glass's sheen
  c *= 0.93 + 0.07 * sin(vUv.y * 60.0 - t * 4.0);
  // (a screen in a dim room: bright, but not a lamp)
  gl_FragColor = vec4(c * uTv * 0.5 + vec3(0.012, 0.014, 0.02) * smoothstep(0.55, 1.0, vUv.y - vUv.x * 0.5), 1.0);
}`,$=(e,t,n,r,i=3)=>new Cn(e,t,n,i,Math.min(r,e/2-.001,t/2-.001,n/2-.001)),En=null;function Dn(e,t,n=.6){if(!En){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`#fff`),n.addColorStop(.45,`#bbb`),n.addColorStop(1,`#000`),t.fillStyle=n,t.fillRect(0,0,128,128),En=new O(e)}let r=new o(new j(e,t),new ee({color:0,alphaMap:En,transparent:!0,opacity:n,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.renderOrder=1,r.raycast=()=>{},r}function On(e,t){let n=U(23),r=(e=0,t=1)=>e+(t-e)*n(),i=(e,t,n)=>fn(e,t,n),a={lamp:{value:new k},kitchen:{value:new k},sconce:{value:new k},candle:{value:new k},fire:{value:new k}},s=e.floor,c=(e,t,n,r,i=[0,0,0],a=!0)=>{let s=new o(t,n);return s.position.set(...r),s.rotation.set(...i),s.castShadow=a,s.receiveShadow=!0,e.add(s),s},u=e=>{let t=new V;return t.position.set(e.x,s,e.z),t.rotation.y=e.yaw||0,t},d=(e,t,n,r=.03,i=.6)=>{let a=Dn(t,n,i);a.position.y=r,e.add(a)},f=[.66,.6,.5],m=[.42,.24,.11],_=[.17,.085,.04],y=[.78,.55,.22],b=[.02,.02,.022],x=[.8,.78,.72],S=[],w=(e,t,n,r,o,s=.32)=>{c(e,new z(s,s,o,18),i(`wax`,[.82,.76,.64],{emit:a.candle,k:[0,o/2,0,0]}),[t,n+o/2,r]),S.push([e,new l(t,n+o+.32,r)])},T=u(e.couch);{let e=i(`boucle`,f);for(let e of[-9.7,9.7])for(let t of[-3.6,3.6])c(T,new z(.32,.22,1.2,10),i(`wood`,_),[e,.6,t]);c(T,$(21.6,1.8,9,.6),e,[0,2.1,.2]),c(T,$(21.6,6,2.2,.9),e,[0,5.4,-3.6]);for(let t of[-9.85,9.85])c(T,$(1.9,4.7,9.3,.85),e,[t,3.95,.15]);[-6,0,6].forEach((t,n)=>{c(T,$(5.95,1.75,7.2,.75,4),e,[t+r(-.08,.08),3.85-(n===1?.18:r(0,.06)),.8+r(-.15,.1)],[r(-.02,.02),r(-.02,.02),r(-.015,.015)]),c(T,$(5.8,4.1,1.9,.95,4),e,[t+r(-.1,.1),6.55,-2.05],[-.2+r(-.05,.05),r(-.04,.04),r(-.03,.03)])}),T.userData.pillows=[c(T,$(2.5,2.5,.8,.38,4),i(`velvet`,[.4,.025,.04]),[-7.4,5.95,-.7],[-.32,.28,.14]),c(T,$(2.3,2.3,.85,.38,4),i(`knit`,[.74,.68,.56],{c2:[.5,.04,.05],k:[1,0,0,0]}),[-1.1,5.2,1.4],[-1.25,.55,.12]),c(T,$(2.4,2.4,.8,.38,4),i(`velvet`,[.03,.17,.09]),[6.9,5.95,-.7],[-.3,-.3,-.16])];for(let e of T.userData.pillows)e.userData.y=e.position.y;let t=(e,t,n,r,i)=>{let a=e.slice(1).map((t,n)=>Math.hypot(t[0]-e[n][0],t[1]-e[n][1])),o=a.reduce((e,t)=>e+t,0),s=t=>{let n=t*o;for(let t=0;t<a.length;t++){if(n<=a[t]||t===a.length-1){let i=Math.min(1,n/a[t]),o=e[t],s=e[t+1];return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i,-r*(s[1]-o[1])/a[t],r*(s[0]-o[0])/a[t]]}n-=a[t]}},c=[],l=[],u=[];for(let e=0;e<=34;e++)for(let r=0;r<=60;r++){let a=r/60,o=e/34,[u,d,f,p]=s(a),m=.22+.2*Math.sin(o*11+a*3)*Math.sin(a*7+1)+.12*Math.sin(o*23+a*13),h=Math.max(0,a-.62)/.38;c.push(...i(u+f*m+h*h*.5*Math.sin(o*9),d+p*m-h*1.2*o,t+o*(n-t)+.25*Math.sin(a*9))),l.push(o,a)}for(let e=0;e<34;e++)for(let t=0;t<60;t++){let n=e*61+t,r=n+1,i=n+60+1,a=i+1;u.push(n,i,r,r,i,a)}let d=new L;return d.setAttribute(`position`,new g(c,3)),d.setAttribute(`uv`,new g(l,2)),d.setIndex(u),d.computeVertexNormals(),d};c(T,t([[5.6,4.85],[8.7,4.85],[9,6.45],[10.9,6.45],[11.05,1.6]],-2.8,5,1,(e,t,n)=>[e,t,n]),i(`knit`,[.76,.7,.58],{side:2}),[0,0,0]),c(T,t([[-.95,6.4],[-1.35,8.8],[-3,9.1],[-4.95,8.6],[-5.1,2.2]],-1.2,5.6,-1,(e,t,n)=>[n,t,e]),i(`plaid`,[.42,.025,.03],{side:2}),[0,0,0]),d(T,24,11.5,.04,.75)}let E=u(e.table),D=new V;{let e=i(`wood`,m);c(E,$(11,.5,6,.12),e,[0,4.25,0]);for(let t of[-5,5])for(let n of[-2.5,2.5])c(E,$(.55,4,.55,.1),e,[t,2,n]);c(E,$(10.2,.3,5.2,.08),e,[0,1,0]);let t=[[.42,.05,.05],[.08,.16,.26],[.6,.55,.45],[.1,.2,.1]],n=1.15;t.forEach((e,t)=>{let a=r(.25,.45);c(E,$(r(2.6,3.4),a,r(2,2.6),.04),i(`velvet`,e,{sheen:.2,rough:.6}),[2.6+r(-.3,.3),n+a/2,.3+r(-.3,.3)],[0,r(-.35,.35),0]),n+=a,t===1&&(n+=.02)}),c(E,$(3.4,.12,2.6,.03),i(`trim`,[.55,.12,.1]),[-3,1.21,-.4],[0,.2,0]);let a=i(`gloss`,[.72,.66,.55],{clear:1,rough:.25});c(E,new z(.42,.38,.95,24),a,[3.7,4.98,1.4]),c(E,new z(.37,.37,.02,24),i(`velvet`,[.09,.035,.015],{rough:.3,sheen:0}),[3.7,5.36,1.4]),c(E,new p(.22,.06,8,16),a,[4.14,5,1.4],[0,0,0]);let o=new N({color:0xffffff,roughness:.05,transmission:0,transparent:!0,opacity:.25,depthWrite:!1});for(let[e,t]of[[-4.4,-2],[4.5,-1.9]])c(E,new z(.42,.36,.75,20,1,!0),o,[e,4.88,t],[0,0,0],!1),w(E,e,4.5,t,.32,.3);D.position.set(-3.5,4.5,1.7),D.rotation.y=.4,c(D,$(1.8,.24,.5,.1),i(`gloss`,b),[0,.12,0]),c(D,$(.22,.06,.22,.05),i(`velvet`,[.6,.04,.04],{sheen:0,rough:.5}),[.62,.26,0]);for(let e=0;e<6;e++)c(D,$(.16,.05,.13,.03),i(`gloss`,[.2,.2,.22]),[.25-e%3*.22,.25,(Math.floor(e/3)-.5)*.2]);E.add(D),d(E,13,8,.38,.55)}let O=u(e.kommode),ee={uTime:t,uCh:{value:1},uSw:{value:-10},uTv:{value:0}};{let e=i(`wood`,_),t=i(`brass`,y);c(O,$(12,6.8,4.5,.15),e,[0,4,0]),c(O,$(12.3,.35,4.75,.1),e,[0,7.55,.05]);for(let e of[-5.6,5.6])for(let n of[-1.8,1.8])c(O,new z(.2,.14,.62,8),t,[e,.31,n]);for(let[e,n,r]of[[-2.95,5.7,0],[2.95,5.7,0],[-2.95,2.75,0],[2.95,2.75,.9]])c(O,$(5.6,2.7,.3,.06),i(`wood`,[.2,.1,.05]),[e,n,2.35+r]),c(O,new v(.22,12,8),t,[e,n,2.62+r]),r&&c(O,$(5.2,2.2,.9,.05),i(`wood`,[.26,.15,.07]),[e,n+.1,1.95+r/2]);let n=i(`gloss`,b);c(O,$(3.2,.16,1.8,.06),n,[0,7.8,0]),c(O,$(.6,1.1,.3,.1),n,[0,8.4,-.35]),c(O,$(9.8,5.8,.38,.1),n,[0,11.75,-.15]);let r=new o(new j(9.4,5.35),new C({vertexShader:wn,fragmentShader:Tn,uniforms:ee}));r.position.set(0,11.75,.05),O.add(r),w(O,-5,7.72,.6,1.8),w(O,-4.2,7.72,.6,1.2),d(O,14,6.5,.04,.7)}let A=u(e.lamp);{let e=i(`brass`,y);c(A,new z(1.35,1.45,.25,32),e,[0,.13,0]),c(A,new z(.11,.11,14.2,10),e,[0,7.3,0]),c(A,new z(1.75,2.25,3,40,1,!0),i(`shade`,[.92,.84,.7],{side:2,emit:a.lamp}),[0,15.3,0]),c(A,new v(.42,16,12),i(`bulb`,[1,1,1],{emit:a.lamp}),[0,15,0],[0,0,0],!1),d(A,4.5,4.5,.04,.6)}let te=new V,ne=[];{let[t,n,r,o]=e.sconce,s=i(`brass`,y);for(let e of[t,n])c(te,new z(.42,.42,.15,24),s,[e,r-.6,o+.07],[Math.PI/2,0,0]),c(te,new p(.6,.06,8,16,Math.PI/2),s,[e,r,o+.6],[0,Math.PI/2,Math.PI],!1),c(te,new z(.55,.85,1.25,28,1,!0),i(`shade`,[.94,.86,.72],{side:2,emit:a.sconce}),[e,r+.55,o+1.2],[0,0,0],!1),c(te,new v(.22,12,8),i(`bulb`,[1,1,1],{emit:a.sconce}),[e,r+.45,o+1.2],[0,0,0],!1),ne.push(new l(e,r+.5,o+1.25))}let M=u(e.hearth),P={};{let{s:t,hh:n,w:r,d:o}=e.hearth,u=e.ceil-s,d=e.hearth.open*t,f=n+e.hearth.openH*t,p=n+(e.hearth.mantel+.2)*t,m=i(`brick`,[.44,.17,.1]),g=i(`trim`,x);for(let e of[-1,1])c(M,$(r-d,u,o,.08),m,[e*(r+d)/2,u/2,o/2]);c(M,$(2*d,u-f,o,.08),m,[0,(u+f)/2,o/2]),c(M,new j(2*d,f-n),i(`soot`,[.06,.045,.04],{emit:a.fire,k:[s+n,0,0,0]}),[0,(f+n)/2,.05]),c(M,$(2*r+1,n,o+5,.12),i(`slate`,[.2,.2,.2]),[0,n/2,(o+5)/2]);for(let e of[-1,1])c(M,$(1.5,p-.7-n,.7,.08),g,[e*(d+.75),(p-.7+n)/2,o+.35]);c(M,$(2*d+3,p-.7-f,.7,.08),g,[0,(p-.7+f)/2,o+.35]),c(M,$(2*r+1.5,.7,2.6,.15),g,[0,p-.35,o+.6]);let _=i(`iron`,[.05,.045,.04]);for(let e of[-2.4,2.4])c(M,$(.3,.7,2.6,.08),_,[e,n+.35,1.5]);c(M,$(5.4,.18,.18,.06),_,[0,n+.62,2.4]),c(M,new z(3.2,3.4,.12,24),i(`embers`,[.1,.09,.08],{emit:a.fire}),[0,n+.06,1.4],[0,0,0],!1);let v=i(`bark`,[.2,.13,.08],{emit:a.fire});for(let[e,t,r,i,a]of[[n+1.15,1,6.4,.55,.08],[n+1.05,2.1,6,.5,-.1],[n+1.95,1.55,5.6,.48,.35]])c(M,new z(i,i*1.05,r,16,4),v,[0,e,t],[0,a,Math.PI/2]);Object.assign(P,{fire:new l(0,n+2.6,1.8),flames:new l(0,n+.9,1.55),open:d,top:f});let b=new le;b.moveTo(-.9,0).lineTo(.9,0).lineTo(.9,-2.6).quadraticCurveTo(.95,-3.2,1.6,-3.4).lineTo(2.2,-3.5),b.quadraticCurveTo(2.9,-3.7,2.7,-4.3).quadraticCurveTo(2.4,-4.75,1.4,-4.7).lineTo(-.2,-4.6),b.quadraticCurveTo(-1,-4.5,-1,-3.6).lineTo(-.9,0);let S=new h(b,{depth:.35,bevelEnabled:!0,bevelThickness:.3,bevelSize:.28,bevelSegments:4,curveSegments:10});S.translate(0,-.7,-.17);let C=i(`boucle`,[.82,.8,.74]);[[-5.6,[.42,.025,.035],.05],[0,[.03,.17,.08],-.04],[5.6,[.42,.025,.035],.07]].forEach(([e,t,n])=>{let r=new V;r.position.set(e,p-.75,o+1.75),r.rotation.z=n,c(r,S,i(`velvet`,t),[0,0,0]),c(r,$(2.4,1.2,1.15,.5,4),C,[0,-.5,0]),M.add(r)});let T=i(`brass`,y);for(let e of[-(r-.9),r-.9])c(M,new z(.5,.6,.4,20),T,[e,p+.2,o+.6]),w(M,e,p+.4,o+.6,e<0?2.6:2,.34);P.mantel=new l(0,p,o+.6),P.chimney=new l(0,p+5.2,o)}let F=new V;for(let t of e.windows){let n=new V;t.wall===`left`?(n.position.set(e.x0,0,t.c),n.rotation.y=Math.PI/2):n.position.set(t.c,0,e.back);let{hw:r,sill:a,top:o}=t,s=o-a,l=i(`trim`,x),u=i(`paint`,[.6,.53,.42]);for(let e of[-1,1])c(n,$(.7,s+.2,.3,.06),l,[e*(r+.35),(a+o)/2+.1,.15]),c(n,$(.06,s,1.2,.02),u,[e*(r-.03),(a+o)/2,-.6]);c(n,$(2*r+2,.8,.4,.08),l,[0,o+.4,.2]),c(n,$(2*r,.06,1.2,.02),u,[0,o-.03,-.6]),c(n,$(2*r+2,.35,1.9,.1),l,[0,a-.175,.55]),c(n,$(2*r+1.2,.7,.25,.06),l,[0,a-.7,.12]);for(let e of[-1,1])c(n,$(.4,s,.3,.04),l,[e*(r-.2),(a+o)/2,-.3]);c(n,$(2*r,.4,.3,.04),l,[0,o-.2,-.3]),c(n,$(2*r,.5,.3,.04),l,[0,a+.25,-.3]),c(n,$(.3,s,.25,.04),l,[0,(a+o)/2,-.3]),c(n,$(2*r,.3,.25,.04),l,[0,a+.58*s,-.3]);let d=c(n,new j(2*r-.2,s-.2),new N({color:0xffffff,roughness:.04,metalness:0,transparent:!0,opacity:.07,depthWrite:!1}),[0,(a+o)/2,-.36],[0,0,0],!1);d.receiveShadow=!1,t.wall===`back`&&(w(n,-(r-1.1),a,.6,1.5),w(n,r-1.4,a,.7,1)),F.add(n)}let re=new V,I=new V;for(let t of[re,I])t.position.x=e.x1,t.rotation.y=-Math.PI/2;{let[t,n,r]=e.door,o=i(`trim`,x);c(re,$(.7,r-s+.7,.9,.1),o,[t-.35,(r+s+.7)/2,.2]),c(re,$(.7,r-s+.7,.9,.1),o,[n+.35,(r+s+.7)/2,.2]),c(re,$(n-t+2.1,.7,.9,.1),o,[(t+n)/2,r+.35,.2]);let l=new V;l.position.set(n-.1,s,-.2),l.rotation.y=1.45;let u=n-t-.2;c(l,$(u,r-s-.2,.4,.05),o,[u/2,(r-s)/2,0]);for(let e of[5.5,14.5])c(l,$(u-1.8,e>10?9:6.5,.1,.05),i(`trim`,[.7,.68,.62]),[u/2,e,.24]);c(l,new v(.3,12,8),i(`brass`,y),[u-.8,10,.45]),re.add(l);let d=e.kitchen.x0,f=e.kitchen.x1,p=e.kitchen.back,h=f-d,g=0-p,_=e.ceil-s,S=i(`tileWall`,[.78,.77,.72]);c(I,new j(h,g),i(`tileFloor`,[1,1,1]),[(d+f)/2,s+.01,(0+p)/2],[-Math.PI/2,0,0],!1),c(I,new j(h,g),i(`ceiling`,[.7,.68,.62]),[(d+f)/2,e.ceil,(0+p)/2],[Math.PI/2,0,0],!1),c(I,new j(h,_),S,[(d+f)/2,s+_/2,p],[0,0,0],!1),c(I,new j(g,_),S,[d,s+_/2,(0+p)/2],[0,Math.PI/2,0],!1),c(I,new j(g,_),S,[f,s+_/2,(0+p)/2],[0,-Math.PI/2,0],!1);let C=i(`cabinet`,[.27,.35,.27]);for(let e=d+3;e<f-3;e+=6)c(I,$(5.9,8.4,5.8,.08),C,[e,s+4.4,p+3]),c(I,$(5.9,7,3.5,.08),C,[e,s+18.5,p+1.8]);c(I,$(h-2,.4,6.4,.05),i(`wood`,m),[(d+f)/2,s+8.8,p+3.2]),c(I,new z(1.2,1.1,1.5,24),i(`brass`,[.55,.55,.58]),[e.kitchen.pot[0],s+9.75,e.kitchen.pot[1]]),c(I,new z(1.25,1.25,.12,24),i(`gloss`,[.08,.08,.09]),[e.kitchen.pot[0],s+10.55,e.kitchen.pot[1]]),c(I,new z(.05,.05,5,6),i(`gloss`,b),[e.kitchen.lamp[0],e.ceil-2.5,e.kitchen.lamp[2]],[0,0,0],!1),c(I,new z(.5,2,1.4,24,1,!0),i(`gloss`,[.25,.36,.3],{side:2}),[e.kitchen.lamp[0],e.kitchen.lamp[1]+.6,e.kitchen.lamp[2]],[0,0,0],!1),c(I,new v(.45,12,8),i(`bulb`,[1,1,1],{emit:a.kitchen}),[e.kitchen.lamp[0],e.kitchen.lamp[1]-.05,e.kitchen.lamp[2]],[0,0,0],!1)}for(let e of[T,E,O,A,M,F,re,I,te])e.updateMatrixWorld(!0);let ie=S.map(([e,t])=>e.localToWorld(t.clone()));M.updateMatrixWorld(!0);for(let e of[`fire`,`flames`,`mantel`,`chimney`])P[e]=M.localToWorld(P[e].clone());return{couch:T,table:E,remote:D,kommode:O,lamp:A,sconces:te,hearth:M,windows:F,door:re,kitchen:I,screen:ee,glow:a,flames:ie,sconceAt:ne,hearthAt:P}}var kn=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 1.7; a *= 0.5; }
  return s;
}`,An=`gl_PointSize = size * uScale / max(0.5, -mv.z);`;function jn(e,t,n){let r=new V;r.position.copy(e);let i={uTime:{value:0},uK:{value:0},uScale:{value:500}},a=new j(t,n,1,1).translate(0,n/2,0);for(let e=0;e<3;e++){let t=new C({uniforms:{...i,uSeed:{value:e*3.7+1}},vertexShader:`
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float uTime, uK, uSeed;
        varying vec2 vUv;
        ${kn}
        void main() {
          float x = vUv.x * 2.0 - 1.0, y = vUv.y;
          float t = uTime;
          // fire rises: the noise runs up, faster at the top, and licks sideways
          vec2 q = vec2(x * 2.2 + uSeed, y * 2.6 - t * 1.9);
          float n = fbm(q + vec2(0.35 * sin(t * 0.7 + uSeed), 0.0));
          float n2 = fbm(q * 2.3 + vec2(0.0, -t * 1.3) + 5.0);
          // a few tongues across, each its own height, wandering
          float tongues = 0.55 + 0.45 * sin(x * 6.5 + uSeed * 2.0 + n * 3.0 + t * 0.6);
          float body = 1.0 - y / (0.45 + 0.55 * tongues * (0.7 + 0.6 * uK));
          body -= pow(abs(x), 1.6) * (0.9 + 1.2 * y);
          float f = body + (n - 0.5) * 1.1 * (0.3 + y) + (n2 - 0.5) * 0.35;
          f = smoothstep(0.0, 0.55, f) * smoothstep(0.0, 0.08, y);
          // its colours: deep red at the edges and tips, orange, yellow, a white heat low in the middle
          vec3 c = mix(vec3(0.55, 0.05, 0.0), vec3(2.4, 0.75, 0.12), smoothstep(0.0, 0.45, f));
          c = mix(c, vec3(4.2, 2.6, 0.9), smoothstep(0.45, 0.85, f));
          c = mix(c, vec3(5.0, 4.4, 3.2), smoothstep(0.85, 1.0, f) * (1.0 - y));
          // a little blue at the very foot, where the wood gasses
          c += vec3(0.05, 0.12, 0.6) * smoothstep(0.12, 0.0, y) * f;
          gl_FragColor = vec4(c * f * min(uK, 1.6), 1.0);
        }`,transparent:!0,blending:2,depthWrite:!1,side:2}),n=new o(a,t);n.rotation.y=e*Math.PI/3,n.renderOrder=5,r.add(n)}let s=U(5),c=new Float32Array(280);for(let e=0;e<70;e++)c.set([s(),s(),s(),s()],e*4);let l=new L;l.setAttribute(`position`,new T(new Float32Array(210),3)),l.setAttribute(`aS`,new T(c,4));let u=new ue(l,new C({uniforms:i,vertexShader:`
      attribute vec4 aS;
      uniform float uTime, uK, uScale;
      varying float vA;
      void main() {
        float life = 1.6 + 1.8 * aS.z;
        float f = fract(uTime / life + aS.w);
        vec3 p = vec3((aS.x - 0.5) * ${t.toFixed(2)} * 0.6, 0.3, (aS.y - 0.5) * 1.2);
        p.y += f * ${(n*1.6).toFixed(2)} * (0.6 + 0.6 * aS.z);
        p.x += sin(f * 9.0 + aS.w * 30.0) * 0.35 * f + (aS.x - 0.5) * f * 1.5;
        p.z += cos(f * 7.0 + aS.x * 20.0) * 0.25 * f;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        // only some are alive at a time; more when the fire is stirred
        float alive = step(aS.y, 0.35 + 0.5 * max(0.0, uK - 1.0));
        vA = alive * (1.0 - f) * smoothstep(0.0, 0.05, f) * (0.6 + 0.4 * sin(uTime * 23.0 + aS.x * 60.0)) * min(uK, 1.0);
        float size = 0.07;
        ${An}
      }`,fragmentShader:`
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vec3(4.0, 1.6, 0.4) * vA * exp(-d * d * 4.0), 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return u.frustumCulled=!1,r.add(u),{group:r,uniforms:i}}function Mn(e){let t=e.length,n=new Float32Array(t*3),r=new Float32Array(t);e.forEach((e,t)=>(n.set([e.x,e.y,e.z],t*3),r[t]=t*.618+.13));let i=new L;i.setAttribute(`position`,new T(n,3)),i.setAttribute(`aSeed`,new T(r,1));let a={uTime:{value:0},uK:{value:0},uFlare:{value:0},uMotion:{value:1},uScale:{value:500}},o=new ue(i,new C({uniforms:a,vertexShader:`
      attribute float aSeed;
      uniform float uTime, uK, uFlare, uMotion, uScale;
      varying float vF, vSway, vA;
      void main() {
        float t = uTime * uMotion + aSeed * 40.0;
        vF = 0.88 + 0.07 * sin(t * 9.0) + 0.05 * sin(t * 23.0 + 1.0) - 0.25 * uFlare * (0.5 + 0.5 * sin(t * 31.0));
        vSway = (0.06 * sin(t * 1.7) + 0.03 * sin(t * 5.1)) * uMotion + uFlare * 0.25 * sin(t * 13.0);
        vA = uK;
        vec4 mv = modelViewMatrix * vec4(position + vec3(0.0, 0.32, 0.0), 1.0);
        gl_Position = projectionMatrix * mv;
        float size = 1.6;
        ${An}
      }`,fragmentShader:`
      varying float vF, vSway, vA;
      void main() {
        vec2 p = gl_PointCoord * 2.0 - 1.0;
        p.y = -p.y;
        // the flame takes the middle fifth of the sprite: the rest is its glow in the air
        vec2 q = p * vec2(5.2, 2.5);
        q.x -= vSway * (q.y + 1.0);
        q.y /= vF;
        float k = q.y > 0.0 ? 0.55 : 1.25;
        float d = length(vec2(q.x * (1.0 + 0.6 * max(q.y, 0.0)), q.y * k + (q.y > 0.0 ? 0.0 : 0.0)));
        float flame = smoothstep(1.0, 0.55, d);
        float heart = smoothstep(0.55, 0.0, length(vec2(q.x * 1.4, (q.y + 0.25) * 1.1)));
        vec3 c = mix(vec3(2.6, 0.9, 0.18), vec3(5.0, 3.6, 1.6), smoothstep(0.2, 1.0, flame));
        c = mix(c, vec3(6.0, 5.6, 4.6), heart * 0.8);
        c = mix(c, vec3(0.25, 0.4, 2.0), smoothstep(-0.55, -0.95, q.y) * flame * 0.7);
        float glow = exp(-dot(p, p) * 7.0) * 0.22 + exp(-dot(p, p) * 30.0) * 0.25;
        vec3 col = c * flame + vec3(1.6, 0.8, 0.3) * glow;
        gl_FragColor = vec4(col * vA, 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return o.frustumCulled=!1,o.renderOrder=6,{points:o,uniforms:a}}function Nn(e,t){let n={uTime:{value:0},uLit:{value:0},uTap:{value:-1e3},uMoon:{value:t.clone().normalize()},uC:{value:e.clone()}},r=new o(new v(180,48,24),new C({uniforms:n,side:1,depthWrite:!1,vertexShader:`
      varying vec3 vW;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
      uniform float uTime, uLit, uTap;
      uniform vec3 uMoon, uC;
      varying vec3 vW;
      ${kn}
      void main() {
        vec3 d = normalize(vW - uC);
        float az = atan(d.x, -d.z), el = asin(clamp(d.y, -1.0, 1.0));
        // the sky: a deep night blue, lighter and a little warm low down (the town's light)
        vec3 sky = mix(vec3(0.05, 0.075, 0.16), vec3(0.008, 0.012, 0.04), smoothstep(0.0, 0.5, el));
        sky += vec3(0.08, 0.05, 0.035) * exp(-max(el, 0.0) * 14.0);
        // thin clouds drifting, lit by the moon
        float cl = fbm(vec2(az * 3.0 + uTime * 0.004, el * 9.0));
        sky += vec3(0.04, 0.05, 0.08) * smoothstep(0.55, 0.85, cl) * smoothstep(0.02, 0.2, el);
        // stars, twinkling
        vec2 sc = vec2(az * 140.0, el * 140.0);
        vec2 cell = floor(sc);
        float h = hash(cell);
        float star = step(0.985, h) * smoothstep(0.42, 0.0, length(fract(sc) - 0.5)) * smoothstep(0.03, 0.15, el);
        sky += vec3(0.9, 0.92, 1.0) * star * (0.5 + 0.5 * sin(uTime * (1.0 + 3.0 * h) + h * 50.0)) * 1.5 * (1.0 - smoothstep(0.55, 0.85, cl));
        // the moon: a disc with its seas, a soft halo round it
        float md = acos(clamp(dot(d, uMoon), -1.0, 1.0));
        vec3 mp = d - uMoon * dot(d, uMoon);
        float seas = fbm(vec2(dot(mp, vec3(1.0, 0.0, 0.0)), mp.y) * 90.0);
        float disc = smoothstep(0.021, 0.018, md);
        sky = mix(sky, vec3(2.6, 2.5, 2.2) * (0.78 + 0.3 * seas), disc);
        sky += vec3(0.5, 0.55, 0.7) * exp(-md * 45.0) * 0.35 + vec3(0.25, 0.28, 0.38) * exp(-md * 9.0) * 0.06;
        // a shooting star across the sky, after a touch
        float st = (uTime - uTap) / 1.1;
        if (st > 0.0 && st < 1.0) {
          vec2 a = vec2(-0.85, 0.32), b = vec2(-0.45, 0.2);
          vec2 hd = mix(a, b, st), dir = normalize(b - a);
          vec2 rel = vec2(az, el) - hd;
          float along = dot(rel, -dir), across = abs(rel.x * dir.y - rel.y * dir.x);
          sky += vec3(3.0, 3.0, 2.6) * step(0.0, along) * exp(-along * 25.0) * exp(-across * 1500.0) * (1.0 - st);
        }
        // the land: snowy fields falling away, lit blue by the moon, darker near
        float hill = -0.03 + 0.025 * fbm(vec2(az * 2.0, 1.0)) + 0.012 * sin(az * 5.0);
        vec3 col = sky;
        if (el < hill) {
          float near = smoothstep(hill, -0.35, el);
          col = mix(vec3(0.17, 0.2, 0.3), vec3(0.06, 0.07, 0.12), near) * (0.85 + 0.25 * fbm(vec2(az * 30.0, el * 60.0)));
        }
        // firs along the fields: dark, their snowy edges
        float fir = 0.0;
        {
          float x = az * 38.0;
          float id = floor(x), fx = fract(x) - 0.5;
          float has = step(0.45, hash(vec2(id, 3.0)));
          float th = 0.02 + 0.03 * hash(vec2(id, 7.0));
          float base = hill - 0.004;
          float y = (el - base) / th;
          fir = has * step(0.0, y) * step(y, 1.0) * step(abs(fx), 0.38 * (1.0 - y) + 0.03 * sin(y * 30.0));
        }
        col = mix(col, vec3(0.015, 0.03, 0.03), fir);
        // the village: a few houses on the fields, roofs white with snow, warm windows
        for (int i = 0; i < 7; i++) {
          float fi = float(i);
          float hx = -1.9 + fi * 0.55 + 0.2 * hash(vec2(fi, 1.0));
          float hw = 0.035 + 0.025 * hash(vec2(fi, 2.0));
          float hh = 0.02 + 0.012 * hash(vec2(fi, 4.0));
          float hb = -0.035 - 0.05 * hash(vec2(fi, 5.0));
          float dx = az - hx, dy = el - hb;
          float wall = step(abs(dx), hw) * step(0.0, dy) * step(dy, hh);
          float roof = step(hh, dy) * step(dy, hh + hw * 0.6 - abs(dx) * 0.6);
          col = mix(col, vec3(0.05, 0.04, 0.05), wall);
          col = mix(col, vec3(0.26, 0.29, 0.4), roof);
          // its windows: two in a row, some lit; now and then one changes
          float k = floor(uTime * 0.05 + fi * 3.0);
          for (int j = 0; j < 2; j++) {
            float fj = float(j);
            float wx = hx + (fj - 0.5) * hw;
            vec2 wq = vec2(az - wx, el - hb - hh * 0.5) / vec2(hw * 0.22, hh * 0.24);
            float lit = max(step(0.35, hash(vec2(fi * 7.0 + fj, k))), uLit);
            float pane = step(abs(wq.x), 1.0) * step(abs(wq.y), 1.0);
            col = mix(col, vec3(2.4, 1.4, 0.5) * lit + vec3(0.02, 0.02, 0.03) * (1.0 - lit), pane * wall);
            col += vec3(0.5, 0.3, 0.1) * lit * exp(-dot(wq, wq) * 0.05) * 0.06;
          }
          // a chimney with its smoke
          float cx = hx + hw * 0.5;
          col = mix(col, vec3(0.06, 0.05, 0.05), step(abs(az - cx), hw * 0.08) * step(hb + hh, el) * step(el, hb + hh + hw * 0.55));
          float sm = smoothstep(0.012, 0.0, abs(az - cx - (el - hb - hh) * 0.6 - 0.006 * sin(el * 200.0 - uTime))) * smoothstep(hb + hh + 0.15, hb + hh + hw * 0.55, el) * step(hb + hh, el);
          col += vec3(0.05, 0.055, 0.07) * sm * fbm(vec2(az * 200.0, el * 100.0 - uTime * 0.3));
        }
        gl_FragColor = vec4(col, 1.0);
      }`}));return r.position.copy(e),r.renderOrder=-10,{mesh:r,uniforms:n}}function Pn(e,t,n,r,i){let a=U(17),o=new Float32Array(3600);for(let r=0;r<900;r++)o.set([(a()-.5)*e,a()*t,-1.5-a()*n,a()],r*4);let s=new L;s.setAttribute(`position`,new T(new Float32Array(2700),3)),s.setAttribute(`aS`,new T(o,4));let c=new ue(s,new C({uniforms:i,vertexShader:`
      attribute vec4 aS;
      uniform float uTime, uGust, uDrift, uScale, uMotion;
      varying float vA;
      void main() {
        float t = uTime * uMotion;
        vec3 p = aS.xyz;
        p.y = ${r.toFixed(2)} + mod(aS.y - t * (0.9 + 0.8 * aS.w) - uDrift * (1.0 + aS.w), ${t.toFixed(2)});
        p.x += uMotion * ((0.3 + 1.2 * uGust) * sin(t * 0.6 + aS.w * 6.28) + 0.8 * uGust * sin(t * 2.1 + aS.w * 17.0));
        p.z += 0.2 * sin(t * 0.4 + aS.w * 9.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        vA = 0.55 + 0.45 * aS.w;
        float size = 0.07 + 0.08 * aS.w;
        ${An}
      }`,fragmentShader:`
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vec3(0.75, 0.8, 0.95) * vA * smoothstep(1.0, 0.3, d), 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return c.frustumCulled=!1,c}function Fn(e,t,n,r,i){let a=U(Math.round(e.x*13+e.z*7)+3),o=new Float32Array(r*4);for(let e=0;e<r;e++)o.set([(a()-.5)*t,(a()-.5)*t,a(),a()],e*4);let s=new L;s.setAttribute(`position`,new T(new Float32Array(r*3),3)),s.setAttribute(`aS`,new T(o,4));let c=new ue(s,new C({uniforms:{...i,uAt:{value:e.clone()}},vertexShader:`
      attribute vec4 aS;
      uniform float uTime, uScale, uMotion;
      uniform vec3 uAt;
      varying float vA;
      void main() {
        float f = fract(uTime * uMotion * (0.22 + 0.1 * aS.w) + aS.z);
        vec3 p = uAt + vec3(aS.x, 0.0, aS.y) * (1.0 + 2.5 * f);
        p.y += f * ${n.toFixed(2)};
        p.x += sin(f * 6.0 + aS.w * 20.0 + uTime * 0.7) * 0.35 * f;
        p.z += cos(f * 5.0 + aS.z * 20.0) * 0.25 * f;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        vA = smoothstep(0.0, 0.15, f) * (1.0 - f) * 0.07;
        float size = ${(t*1.2).toFixed(2)} * (0.6 + 2.0 * f);
        ${An}
      }`,fragmentShader:`
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vec3(1.0, 0.92, 0.82) * vA * exp(-d * d * 3.0), 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return c.frustumCulled=!1,c}var In=new l(-.28,.05,-1).normalize(),Ln=[[`Liebe Sila, höre zu,`,`ein herzensguter Mensch bist du,`,`Das sagt man dir nicht jeden Tag,`,`Und trotzdem für andre da.`],[`Du liest die Bücher Seit’ für Seit’,`,`doch Filme? Lücken weit und breit,`,`Und Süßkartoffeln, goldbraun und frisch,`,`kommen als Pommes auf den Tisch.`],[`Dein Bett ist voll mit Kuscheltieren,`,`die jeden freien Platz blockieren,`,`Doch Liebling deiner Kuschelgala,`,`bleibt nur einer, dein Koala.`],[`Mit Mathe, da hapert’s,`,`und manche Rechnung fängst du zweimal an.`,`Doch Geld gibst du gern aus…`],[`Und klopft der Grinch an deine Tür,`,`klaut er dir nichts, er bleibt bei dir,`,`Sein Herz, sonst viel zu eng und klein,`,`wächst neben dir ganz von allein.`],[`Drum sag ich’s heut mal ohne Scherz,`,`Ich dank dir für dein großes Herz,`,`Was du so tust, ich staune jedes Mal,`,`Du bist als Mensch einfach genial.`,`O Sila, bleib so, wie du bist,`,`weil’s mit dir einfach schöner ist.`]],Rn=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function zn(e,t,n,r,i,a){let o=``;for(let s=0;s<i*2;s++){let c=s/(i*2)*Math.PI*2,l=s%2?1+a:1;o+=`${s?`L`:`M`}${(e+Math.cos(c)*n*l).toFixed(1)} ${(t+Math.sin(c)*r*l).toFixed(1)}`}return`${o}Z`}var Bn=`<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <path d="${zn(50,62,31,29,22,.09)}" fill="#6fae2f"/>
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
</svg>`;function Vn(e,{name:t=`Sila`,onOpen:n=null,onClose:r=null}={}){let i=document.createElement(`button`);i.type=`button`,i.className=`ax-env`,i.setAttribute(`aria-label`,`Ein Brief für ${t} — öffnen`);let a=document.createElement(`div`);a.className=`ax-letter`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-label`,`Ein Brief für ${t}`);let o=0,s=Ln.map(e=>`<p class="ax-st">${e.map(e=>`<span class="ax-ln" style="--i:${o++}">${Rn(e)}</span>`).join(``)}</p>`).join(``);a.innerHTML=`
    <div class="ax-paper">
      <button class="ax-close" type="button" aria-label="Brief schließen">×</button>
      <h2 class="ax-to">Für ${Rn(t)}<span class="ax-grump">${Bn}</span></h2>
      ${s}
    </div>`,e.append(i,a);let c=()=>{i.classList.add(`is-open`),setTimeout(()=>{a.classList.add(`on`),a.querySelector(`.ax-close`).focus({preventScroll:!0}),n==null||n()},650)},l=()=>{a.classList.remove(`on`),i.classList.remove(`is-open`),i.focus({preventScroll:!0}),r==null||r()};return i.addEventListener(`click`,c),a.addEventListener(`click`,e=>{(e.target===a||e.target.closest(`.ax-close`))&&l()}),addEventListener(`keydown`,e=>{e.key===`Escape`&&a.classList.contains(`on`)&&l()}),{env:i,show(e){i.classList.toggle(`on`,e)},get isOpen(){return a.classList.contains(`on`)},get envelopeOpen(){return i.classList.contains(`is-open`)},open:c,close:l}}var Hn={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new H(1,1)},uGrain:{value:.03}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime, uGrain; uniform vec2 uRes; varying vec2 vUv;
    void main() {
      vec2 c = vUv - 0.5;
      float r2 = dot(c * vec2(uRes.x / uRes.y, 1.0), c * vec2(uRes.x / uRes.y, 1.0));
      vec2 off = c * r2 * 0.012;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      col *= 1.0 - 0.42 * smoothstep(0.08, 0.6, dot(c, c) * 2.2);
      float g = fract(sin(dot(floor(vUv * uRes) + fract(uTime * 7.31) * 113.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      col += g * uGrain * (1.0 - 0.7 * col);
      gl_FragColor = vec4(col, 1.0);
    }`},Un=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};async function Wn(n=new URLSearchParams(location.search)){var r;document.documentElement.classList.add(`art`);let i=document.getElementById(`app`),s=document.createElement(`div`);s.className=`ax-logo`,s.innerHTML=`LILY<span>.exe</span>`;let f=document.createElement(`div`);f.className=`ax-wait`,f.setAttribute(`role`,`status`),f.setAttribute(`aria-label`,`Lädt`),i.append(s,f),Y.off=!0;let p=(n.get(`to`)||`Sila`).trim().slice(0,24)||`Sila`,m=matchMedia(`(prefers-reduced-motion: reduce)`).matches||n.get(`motion`)===`reduce`,h=n.has(`capture`),g=(e,t)=>n.has(e)?Number(n.get(e)):t,_=matchMedia(`(pointer: coarse)`).matches,v=document.getElementById(`stage`),y=new a({canvas:v,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1});if(!y.capabilities.isWebGL2)throw Error(`WebGL2 required`);let x=Math.min(window.devicePixelRatio||1,_?2:1.75),S=Math.min(x,1),C=x;y.setPixelRatio(C),y.outputColorSpace=I,y.toneMapping=4,y.toneMappingExposure=g(`expo`,1),y.shadowMap.enabled=!0,y.shadowMap.type=1,y.shadowMap.autoUpdate=!1;let T=new te;T.background=new k(131850);{let n=new e(y);try{let e=await new t().loadAsync(`./bloom/env/christmas_photo_studio_01_512.hdr`);T.environment=n.fromEquirectangular(e).texture,e.dispose()}catch(e){console.warn(`[art] env`,e)}n.dispose(),T.environmentIntensity=g(`envk`,.14)}let D=new ie(60,1,.3,420),ee=-2.15,A=-6.65,j={x0:-25,x1:25,floor:A,ceil:20.35,back:-27.5,front:32,rail:9},M=(e,t,n)=>new l(j.x1-n,t,e),P={floor:A,ceil:j.ceil,back:j.back,x0:j.x0,x1:j.x1,couch:{x:0,z:11.8,yaw:Math.PI},table:{x:0,z:0},kommode:{x:0,z:j.back+2.55},lamp:{x:22,z:-17},door:[-12,-5,14.35],kitchen:{x0:-16,x1:8,back:-20,pot:[-2,-16.8],lamp:[-2,14.85,-14]},hearth:{x:14.5,z:j.back,s:5,hh:1,w:7,d:3,open:1.02,openH:1.72,mantel:2.55},windows:[{wall:`back`,c:-13.5,sill:2.3499999999999996,hw:5,top:15.35},{wall:`left`,c:-9,sill:2.3499999999999996,hw:5,top:15.35}],sconce:[-6.9,6.9,11.35,j.back+.8]},F={value:0},re=bn({...j,windows:P.windows,door:P.door,rug:[0,2,12.5,8.5],skin:[P.hearth.x,j.back+12.5,4.2,.35]});T.add(re.group);let L=On(P,F);for(let e of[`couch`,`table`,`kommode`,`lamp`,`sconces`,`hearth`,`windows`,`door`,`kitchen`])T.add(L[e]);let ae=Nn(new l(0,11.35,22),In);ae.mesh.renderOrder=1,T.add(ae.mesh);let oe={uTime:F,uGust:{value:0},uDrift:{value:0},uScale:{value:500},uMotion:{value:+!m}};for(let e of P.windows){let t=new V;e.wall===`left`?(t.position.set(j.x0,0,e.c),t.rotation.y=Math.PI/2):t.position.set(e.c,0,j.back),t.add(Pn(e.hw*2+10,32,22,-8.65,oe)),T.add(t)}let R=zt({x:0,z:0,H:15.5,R:5,seed:5,tier:_?`low`:`mid`});R.group.position.set(-18,A,-20),R.group.scale.setScalar(1.36),R.group.rotation.y=.6,T.add(R.group);let ce=L.hearthAt,z=Bt({r:1.2,seed:9});z.position.set(ce.chimney.x,ce.chimney.y,ce.chimney.z+.35),z.scale.setScalar(2.1),T.add(z);let ue=ce.mantel.z+1.15,de=ce.mantel.y+.25,B=P.hearth.w+.3,U=Rt([[-B-.2,de-3.2,ue-.4],[-B,de,ue],[-B/2,de-1.1,ue+.25],[0,de-.05,ue],[B/2,de-1.1,ue+.25],[B,de,ue],[B+.2,de-3.2,ue-.4]].map(([e,t,n])=>new l(ce.mantel.x+e,t,n)),{thick:.9,bulbs:34,seed:4});T.add(U.group);let pe=jn(ce.flames,5.4,4.6);T.add(pe.group);let me=Mn(L.flames);me.uniforms.uMotion.value=+!m,T.add(me.points);let he={uTime:F,uScale:oe.uScale,uMotion:oe.uMotion};T.add(Fn(new l(P.table.x+3.7,-1.2,P.table.z+1.4),.32,3.2,26,he)),T.add(Fn(M(-2,4.049999999999999,-16.8),.9,7,34,he));let G=new sn(y,new l(P.table.x,ee,P.table.z));{let e=0,t=JSON.parse(JSON.stringify(Xt));for(t.items=t.items.map(t=>({...t,key:`i${++e}`})),G.instant=!0,G.set(t);G.queue.length||G._finish;)G.update();G.instant=!1,W.killTweensOf(G.energy),G.energy.value=1,G.card.removeFromParent();let n=G.group;T.add(n),n.rotation.y=Math.PI+g(`byaw`,.6);let r=e=>(n.updateMatrixWorld(!0),e.setFromObject(n,!0)),i=r(new se),a=i.getSize(new l);n.scale.multiplyScalar(Math.min(10.2/a.x,6.6/a.z)),r(i);let o=i.getCenter(new l);n.position.x+=P.table.x-o.x,n.position.z+=P.table.z-.2-o.z,G._rest(0),n.position.y-=.35,G._rest=()=>{},r(i),G.wind.uWindRoot.value.set(P.table.x,ee,P.table.z),G.wind.uWindH.value=Math.max(1,i.max.y-ee),n.traverse(e=>e.isMesh&&(e.receiveShadow=!0))}let ge=.03;G.wind.uWindAmt.value=ge;let K=(()=>{let e=2.6,t=1.8,n=new V,r=new V,i=fn(`felt`,[.07,.22,.06]),a=new o(new ne(e,.05,t),i);a.position.set(0,.025,-.9);let s=document.createElement(`canvas`);s.width=512,s.height=256;let c=new O(s);c.colorSpace=I,c.anisotropy=8;let u=e=>{let t=s.getContext(`2d`);t.clearRect(0,0,512,256),t.fillStyle=`#2f6b26`,t.beginPath(),t.moveTo(0,0),t.lineTo(512,0),t.lineTo(256,240),t.closePath(),t.fill();for(let[e,n]of[[0,256],[512,256]])for(let r=0;r<14;r++){let i=r/14,a=(r+1)/14;t.strokeStyle=r%2?`#fff4e2`:`#c8221f`,t.lineWidth=16,t.beginPath(),t.moveTo(e+(n-e)*i,240*i),t.lineTo(e+(n-e)*a,240*a),t.stroke()}e&&t.drawImage(e,194,116,124,124),c.needsUpdate=!0};u(null);let d=new Image;d.onload=()=>u(d),d.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(Bn.replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" `))}`;let f=new le().moveTo(-1.3,0).lineTo(e/2,0).lineTo(0,-1.692).lineTo(-1.3,0),p=new fe(f),m=p.attributes.uv,h=p.attributes.position;for(let n=0;n<m.count;n++)m.setXY(n,(h.getX(n)+e/2)/e,1+h.getY(n)/(t*.94)*.9375);p.rotateX(-Math.PI/2);let g=new N({map:c,roughness:.95,sheen:.8,sheenRoughness:.5,sheenColor:new k(.3,.5,.25),transparent:!0,alphaTest:.5,side:2}),_=new V;_.position.set(0,.055,-1.8);let v=new o(p,g);_.add(v);let y=new o(new ne(e*.9,.02,t*.85),fn(`trim`,[.85,.8,.68]));y.position.set(0,.03,-.9),r.add(a,_,y);for(let e of[a,v,y])e.castShadow=!0,e.receiveShadow=!0;n.add(r);let b=new l(P.table.x+3.7,ee,P.table.z+1.4),x=2.85,S=Math.atan2(.97,x-(1.4+.44));return n.position.set(b.x-.15,-2.14,P.table.z+x),n.rotation.y=-.1,r.rotation.x=S,{group:n,flap:_,paper:y,open:0,corners:[new l(-1.3,0,0),new l(e/2,0,0),new l(-1.3,0,-1.8),new l(e/2,0,-1.8)],lean:r}})();T.add(K.group);let _e=g(`lk`,1),q={fire:new w(0xff8a3a,0,0,2),lamp:new w(0xffcf9a,0,0,2),sconceL:new w(0xffc98f,0,0,2),sconceR:new w(0xffc98f,0,0,2),tree:new w(0xffb870,0,0,2),tv:new w(0xffffff,0,0,2),candle:new w(0xff9c4a,0,0,2),kitchen:new u(0xffd6a4,0,0,1.1,.6,2),moon:new d(9086207,0)};q.fire.position.copy(ce.fire).add(new l(0,.8,P.hearth.d-.6)),q.lamp.position.set(P.lamp.x,8.65,P.lamp.z),q.sconceL.position.copy(L.sconceAt[0]),q.sconceR.position.copy(L.sconceAt[1]),q.tree.position.set(-15.5,2.3499999999999996,-16.5),q.tv.position.set(P.kommode.x,5.1,P.kommode.z+3),q.candle.position.set(P.table.x,-1.25,P.table.z-2.6),q.kitchen.position.copy(M(P.kitchen.lamp[0],P.kitchen.lamp[1]-.4,P.kitchen.lamp[2])),q.kitchen.target.position.copy(q.kitchen.position).setY(A),T.add(q.kitchen.target);let ve=new l(-6,A,-8);q.moon.position.copy(ve).addScaledVector(new l(-.45,.62,-.65).normalize(),90),q.moon.target.position.copy(ve),T.add(q.moon.target);let ye=(e,t,n,r,i=-6e-4,a=.06)=>{e.castShadow=!0,e.shadow.mapSize.set(t,t),e.shadow.camera.near=n,e.shadow.camera.far=r,e.shadow.bias=i,e.shadow.normalBias=a,e.shadow.radius=4};ye(q.fire,_?512:1024,.5,90,-.002,.05),ye(q.moon,_?1024:2048,10,200,-4e-4,.08),Object.assign(q.moon.shadow.camera,{left:-45,right:45,top:45,bottom:-45}),ye(q.kitchen,512,1,70,-.001,.05);for(let e of Object.values(q))T.add(e);let J={ch:1,lamp:0,lampOn:1,sconce:0,sconceOn:1,kitchen:0,kitchenOn:1,puff:-1e3,fireK:0,candleK:0,gust:0,stir:0,snow:0,lit:0,last:null},be=[[0,0,0],[1,.45,.15],[.35,.45,.9],[.7,.7,.72]],xe=new Ee(y,new b(2,2,{type:c,samples:4}));xe.addPass(new De(T,D));let Se=new ke(new H(2,2),g(`bloom`,.3),.42,g(`bth`,1.7)),we=Se.materialHighPassFilter;we.fragmentShader=we.fragmentShader.replace(`vec4 texel = texture2D( tDiffuse, vUv );`,`vec4 texel = texture2D( tDiffuse, vUv );
      if ( any( isnan( texel.rgb ) ) || any( isinf( texel.rgb ) ) ) texel.rgb = vec3( 0.0 );
      texel.rgb *= min( 1.0, 12.0 / max( 1e-4, max( texel.r, max( texel.g, texel.b ) ) ) );`),we.fragmentShader.includes(`isinf`)||console.warn(`[art] bloom clamp hook not found (three changed?)`);let Te=Se.setSize.bind(Se);Se.setSize=(e,t)=>Te(Math.max(2,e>>1),Math.max(2,t>>1)),xe.addPass(Se),xe.addPass(new je);let Oe=new Ce(Hn);Oe.uniforms.uGrain.value=g(`grain`,.03),xe.addPass(Oe);let Ae=Vn(i,{name:p}),Me=1,Ne=1,Pe={base:new l,pitch:0,yaw:0,look:{yaw:0,pitch:0,ty:0,tp:0,idle:0,max:.4}},Fe=()=>(y.domElement.height||1)/(2*Math.tan(D.fov*Math.PI/360)),Ie=()=>{let e=document.getElementById(`stage-wrap`)||v.parentElement;Me=Math.max(1,e.clientWidth||innerWidth),Ne=Math.max(1,e.clientHeight||innerHeight),y.setSize(Me,Ne,!1),xe.setPixelRatio(C),xe.setSize(Me,Ne),D.aspect=Me/Ne,Pe.base.set(0,j.floor+18,D.aspect<.8?19:25);let t=(j.x1+.5)/(Pe.base.z-j.back);D.fov=Math.min(80,Math.max(60,360/Math.PI*Math.atan(t/D.aspect)));let n=Math.atan2(j.ceil-Pe.base.y,Pe.base.z-j.back)+.03;Pe.pitch=n-D.fov*Math.PI/360,Pe.look.max=D.aspect<.8?.7:.35,D.updateProjectionMatrix(),ae.mesh.position.copy(Pe.base),ae.uniforms.uC.value.copy(Pe.base);let r=Fe();oe.uScale.value=r,pe.uniforms.uScale.value=r,me.uniforms.uScale.value=r,Oe.uniforms.uRes.value.set(y.domElement.width,y.domElement.height),R.setPixelRatio(r/420*.9),U.setPixelRatio(r/420*.6)};Ie(),addEventListener(`resize`,Ie),(r=window.visualViewport)==null||r.addEventListener(`resize`,Ie);let Le=new E,Re=new H,ze=new Map,Be=[],Ve=(e,...t)=>t.forEach(t=>(ze.set(t,e),Be.push(t)));Ve(`bouquet`,G.group),Ve(`envelope`,K.group),Ve(`window`,L.windows,ae.mesh),Ve(`tree`,R.group),Ve(`hearth`,L.hearth,pe.group),Ve(`garland`,U.group,z),Ve(`table`,L.table),Ve(`remote`,L.remote),Ve(`tv`,L.kommode),Ve(`lamp`,L.lamp),Ve(`sconce`,L.sconces),Ve(`door`,L.door,L.kitchen),Ve(`couch`,L.couch);let He=(e,t)=>{Le.setFromCamera(Re.set(e*2-1,t*2-1),D),Le.params.Points.threshold=.2;for(let e of Le.intersectObjects([re.group,...Be],!0))if(e.object.visible&&!e.object.isPoints){for(let t=e.object;t;t=t.parent)if(ze.has(t))return{name:ze.get(t),point:e.point};return null}return null},Ue=(e,t)=>{var n;return((n=He(e,t))==null?void 0:n.name)??null},We=(e,t)=>{let n=v.getBoundingClientRect(),r=He((e-n.left)/n.width,1-(t-n.top)/n.height);if(!r)return null;let i=r.name,a=F.value;return J.last=i,i===`bouquet`?J.gust=1:i===`envelope`?Ae.env.click():i===`window`?(ae.uniforms.uTap.value=a,J.snow=1,J.lit=1):i===`tree`?R.wave(a):i===`hearth`?J.stir=1:i===`garland`?U.wave(r.point,a):i===`table`?J.candleK=1:i===`remote`||i===`tv`?(J.ch=(J.ch+1)%4,L.screen.uCh.value=J.ch,L.screen.uSw.value=a):i===`lamp`?J.lampOn=1-J.lampOn:i===`sconce`?J.sconceOn=1-J.sconceOn:i===`door`?J.kitchenOn=1-J.kitchenOn:i===`couch`&&(J.puff=a),i},X=null;v.addEventListener(`pointerdown`,e=>{e.isPrimary&&(X={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:e.timeStamp})}),addEventListener(`pointermove`,e=>{if(!X||!e.isPrimary)return;let t=e.clientX-X.x,n=e.clientY-X.y;X.x=e.clientX,X.y=e.clientY;let r=D.fov*Math.PI/180/Ne,i=Pe.look;i.ty=Math.max(-i.max,Math.min(i.max,i.ty+t*r)),i.tp=Math.max(-.16,Math.min(.16,i.tp+n*r)),i.idle=0}),addEventListener(`pointerup`,e=>{let t=X;X=null,t&&e.isPrimary&&e.timeStamp-t.t0<400&&Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<12&&We(e.clientX,e.clientY)}),addEventListener(`pointercancel`,()=>X=null),y.shadowMap.needsUpdate=!0,y.setRenderTarget(xe.renderTarget1);try{await y.compileAsync(T,D)}catch{}y.setRenderTarget(null);let Ge=0,Ke=!1,qe=!1,Je=new l,Ye=e=>{Ge+=e;let t=m?Ge+8:Ge;F.value=t,Y.time.value=Ge*(m?.35:1);let n=+!m,r=Math.min(1,e*5),i=Un(.5,1.6,t),a=Un(1.1,2.3,t),o=Un(1.8,3.2,t),s=Un(2.5,3.6,t),c=Un(3.3,4.1,t),l=Math.exp(-e*.7);J.stir*=l,J.candleK*=Math.exp(-e*1.2),J.gust*=Math.exp(-e*.55),J.snow*=Math.exp(-e*.5),J.lit*=Math.exp(-e*.35),oe.uGust.value=J.snow,oe.uDrift.value+=e*2*J.snow*n,ae.uniforms.uLit.value=+(J.lit>.2),ae.uniforms.uTime.value=t,G.wind.uWindAmt.value=ge*(1+9*J.gust);let u=t*n,d=.82+.1*Math.sin(u*7.3)+.06*Math.sin(u*12.9+1.3)+.05*Math.sin(u*23.1+4);J.fireK=o*(1+.8*J.stir),pe.uniforms.uTime.value=t,pe.uniforms.uK.value=J.fireK,q.fire.intensity=480*_e*J.fireK*d,L.glow.fire.value.setRGB(1.6,.42,.08).multiplyScalar(J.fireK*(.7+.3*d));let f=.9+.06*Math.sin(u*11)+.04*Math.sin(u*17.3+2);me.uniforms.uTime.value=t,me.uniforms.uK.value=o,me.uniforms.uFlare.value=J.candleK,q.candle.intensity=4*_e*o*f*(1+.8*J.candleK),L.glow.candle.value.setRGB(.5,.25,.08).multiplyScalar(o*f),R.update(t),R.setLights(a),U.update(t),U.setLights(a),q.tree.intensity=160*_e*a*(.96+.04*Math.sin(u*2.1)),J.lamp+=(J.lampOn*s-J.lamp)*r,J.sconce+=(J.sconceOn*s-J.sconce)*r,q.lamp.intensity=380*_e*J.lamp,L.glow.lamp.value.setRGB(1,.72,.42).multiplyScalar(2.2*J.lamp),q.sconceL.intensity=q.sconceR.intensity=34*_e*J.sconce,L.glow.sconce.value.setRGB(1,.7,.4).multiplyScalar(2.2*J.sconce),J.kitchen+=(J.kitchenOn*i-J.kitchen)*r,q.kitchen.intensity=900*_e*J.kitchen,L.glow.kitchen.value.setRGB(3,2.3,1.5).multiplyScalar(J.kitchen);let p=Math.exp(-Math.max(0,t-L.screen.uSw.value)*7),h=be[J.ch];L.screen.uTv.value=c,q.tv.color.setRGB(h[0]+.5*p,h[1]+.5*p,h[2]+.5*p),q.tv.intensity=70*_e*c*(J.ch===1?d:.94+.06*Math.sin(u*3.1))*(J.ch||p?1:0),q.moon.intensity=1.1*_e;let g=t-J.puff;for(let e of L.couch.userData.pillows)e.position.y=e.userData.y+(g<2?.35*Math.sin(g*(12+e.userData.y))*Math.exp(-g*3.5)*n:0);!Ke&&t>4.6&&(Ke=!0,Ae.show(!0)),K.open+=(+!!Ae.envelopeOpen-K.open)*Math.min(1,e*(m?30:6)),K.flap.rotation.x=-2.5*K.open,K.paper.position.z=-.9-.7*K.open,K.paper.position.y=.03+.25*K.open,!qe&&t>5.2&&(qe=!0,m||(R.wave(t),U.wave(Je.copy(ce.mantel),t+1.2)));{let t=m?1:1-(1-Math.min(1,Ge/6.5))**3,r=Pe.look;if(!X&&(r.idle+=e,r.idle>5)){let t=Math.min(1,e*.6);r.ty-=r.ty*t,r.tp-=r.tp*t}r.yaw+=(r.ty-r.yaw)*Math.min(1,e*8),r.pitch+=(r.tp-r.pitch)*Math.min(1,e*8);let i=Ge*n;D.position.set(Pe.base.x+.06*Math.sin(i*.31)+.03*Math.sin(i*.77+1)+(1-t)*1.5,Pe.base.y+.05*Math.sin(i*.27+2)+.02*Math.sin(i*.93)+(1-t)*3.5,Pe.base.z+(1-t)*10),D.rotation.set(Pe.pitch+r.pitch+.004*Math.sin(i*.23+.5)-(1-t)*.06,r.yaw+.005*Math.sin(i*.19+3)+(1-t)*.05,.003*Math.sin(i*.17),`YXZ`),D.updateMatrixWorld()}{K.lean.updateMatrixWorld();let e=v.getBoundingClientRect(),t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a of K.corners){Je.copy(a),K.lean.localToWorld(Je).project(D);let o=e.left+(Je.x+1)/2*e.width,s=e.top+(1-Je.y)/2*e.height;t=Math.min(t,o),r=Math.max(r,o),n=Math.min(n,s),i=Math.max(i,s)}let a=Math.max(48,r-t),o=Math.max(48,i-n),s=(t+r)/2,c=(n+i)/2,l=Ae.env.style;l.left=`${s-a/2}px`,l.top=`${c-o/2}px`,l.width=`${a}px`,l.height=`${o}px`}Oe.uniforms.uTime.value=Ge,xe.render(e)},Z={n:0,t:0,slow:0,calm:0,ceiling:x},Xe=()=>{for(let e of[xe.renderTarget1,xe.renderTarget2])e.samples=0,e.dispose()},Ze=e=>{C=Math.round(e*100)/100,y.setPixelRatio(C),Ie()},Qe=e=>{if(Z.n++,Z.t+=e,e>.034&&Z.slow++,Z.n<12||Z.n<60&&Z.t<1)return;let t=Z.slow/Z.n;Z.n=Z.slow=Z.t=0,t>.2&&C>S?(Z.calm>=6&&(Z.ceiling=C-.01),Z.calm=0,Ze(Math.max(S,C-.25))):t>.2&&xe.renderTarget1.samples?Xe():t<.015?++Z.calm>=6&&C+.25<=Z.ceiling&&Ze(C+.25):Z.calm=0},$e=performance.now(),Q=e=>{requestAnimationFrame(Q);let t=(e-$e)/1e3;$e=e,t>.25&&(t=1/60),Ye(Math.max(0,t)),Qe(t)};if(h?Ye(0):requestAnimationFrame(Q),requestAnimationFrame(()=>{f.classList.add(`gone`),setTimeout(()=>f.remove(),1200)}),n.has(`debug`)||navigator.webdriver){let e={bouquet:G.group,envelope:K.lean,tree:R.group,hearth:pe.group,garland:U.group,table:L.table,remote:L.remote,tv:L.kommode,lamp:L.lamp,sconce:L.sconces,door:L.door,couch:L.couch,window:L.windows};window.__ART={renderer:y,scene:T,camera:D,composer:xe,letter:Ae,living:L,live:J,LAY:P,atelier:G,tree:R,garland:U,envelope:K,lights:q,touch:We,pick:Ue,targets:e,get clock(){return Ge},advance(e=1,t=1/30){for(let n=0;n<e;n++)Ye(t)}}}}export{Wn as startArt};