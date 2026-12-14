import{_ as e,g as t,p as n,r,v as i,y as a}from"./StageBotanical-BPAjz7lr.js";import{$ as o,An as s,B as c,Bn as l,Cn as u,D as d,Dn as f,E as p,En as m,H as h,M as g,N as _,Q as v,Sn as y,Tn as b,Un as x,Vn as S,W as C,_n as w,_t as T,a as E,an as D,at as O,c as k,et as A,f as j,ft as ee,gn as te,gt as M,i as ne,in as N,it as P,k as F,l as I,m as re,mn as L,mt as ie,o as R,p as ae,pt as oe,q as se,r as z,u as ce,ut as le,v as B,vn as ue,vt as de,xn as fe,yn as pe,yt as V,z as H,zn as U}from"./three.core-efHVjuzq.js";import{c as me,i as he,l as ge,r as _e,s as ve,t as W}from"./index-RqaIClv3.js";import{i as ye,n as G,r as be,t as xe}from"./growth-Mbx8W1de.js";import{t as K}from"./BufferGeometryUtils-wIgqRXnR.js";var Se={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Ce=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},q=new ee(-1,1,1,-1,0,1),we=new class extends R{constructor(){super(),this.setAttribute(`position`,new _([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new _([0,2,0,0,2,0],2))}},J=class{constructor(e){this._mesh=new o(we,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,q)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Te=class extends Ce{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof w?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=s.clone(e.uniforms),this.material=new w({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new J(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ee=class extends Ce{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},De=class extends Ce{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Oe=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new U);this._width=n.width,this._height=n.height,t=new x(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:c}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Te(Se),this.copyPass.material.blending=0,this.timer=new b}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Ee!==void 0&&(r instanceof Ee?n=!0:r instanceof De&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new U);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ke=class extends Ce{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new j}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Ae={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new j(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},je=class e extends Ce{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new U(256,256):new U(e.x,e.y),this.clearColor=new j(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new x(i,a,{type:c,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new x(i,a,{type:c,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new x(i,a,{type:c,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Ae;this.highPassUniforms=s.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new w({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let u=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new l(1,1,1),new l(1,1,1),new l(1,1,1),new l(1,1,1),new l(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=s.clone(Se.uniforms),this.blendMaterial=new w({uniforms:this.copyUniforms,vertexShader:Se.vertexShader,fragmentShader:Se.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new j,this._oldClearAlpha=1,this._basic=new A,this._fsQuad=new J(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new U(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new w({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new U(.5,.5)},direction:{value:new U(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new w({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};je.BlurDirectionX=new U(1,0),je.BlurDirectionY=new U(0,1);var Me={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Ne=class extends Ce{constructor(){super(),this.isOutputPass=!0,this.uniforms=s.clone(Me.uniforms),this.material=new N({name:Me.name,uniforms:this.uniforms,vertexShader:Me.vertexShader,fragmentShader:Me.fragmentShader}),this._fsQuad=new J(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ae.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Y={atlas:{value:null},ramp:{value:Array(48).fill(0)},time:{value:0},cellPx:{value:14},wave:{value:1},waveAt:{value:new l(0,6,20)},waveR:{value:40},waveK:{value:.35},expo:{value:.5},code:{value:null},codeLen:{value:1},src:{value:[new S(0,15,0,0),new S(0,0,0,0),new S(0,0,0,0),new S(0,0,0,0)]},env:null,ready:null,off:!1},Pe=`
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
`,Fe=`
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
`,Ie=`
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
`,Le=`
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
`;function X(e,{mode:t=`world`,scale:n=[10,4],cell:r=.35,ink:i=1,body:a=.06,gain:o=1,seed:s=Math.random()*100,wind:c=null,tepal:l=!1,tint:u=null,tintMix:d=0,cellK:f=1,code:p=!1,flow:m=1,sparse:h=.12,rim:g=0,energy:_=null,field:v=0,alt:y=!1,real:b=!1}={}){var x;if(Y.off)return Re(e,c);b&&Y.env&&`envMap`in e&&(e.envMap=Y.env,e.envMapIntensity=e.envMapIntensity===1?.55:e.envMapIntensity);let S={uAAtlas:Y.atlas,uARamp:Y.ramp,uATime:Y.time,uACellPx:Y.cellPx,uAWave:Y.wave,uAWaveAt:Y.waveAt,uAWaveR:Y.waveR,uAScale:{value:new U(n[0],n[1])},uACell:{value:r},uAInk:{value:i},uABody:{value:a},uAGain:{value:o},uAAmt:{value:1},uASeed:{value:s},uATint:{value:new j(u||`#ffffff`)},uATintMix:{value:u?d:0},uACellK:{value:f},uACode:Y.code,uACodeLen:Y.codeLen,uAFlow:{value:m},uAEnergy:_||{value:1},uASparse:{value:h},uARim:{value:g},uAField:{value:v},uAAlt:{value:+!!y},uAWaveK:Y.waveK,uASrc:Y.src,uAExpo:Y.expo,...c?{uWindAmt:c.uWindAmt,uWindRoot:c.uWindRoot,uWindH:c.uWindH,uWindSeed:c.uWindSeed,uWindTime:Y.time}:{}};e.userData.ascii=S;let C=e.onBeforeCompile,w=(x=e.customProgramCacheKey)==null?void 0:x.bind(e),T=(t===`world`?`#define ASCII_WORLD
`:``)+(c?`#define ASCII_WIND
`:``)+(l?`#define ASCII_TEPAL
`:``)+(p?`#define ASCII_CODE
`:``)+(b?`#define ASCII_REAL
`:``);return e.onBeforeCompile=(t,n)=>{C.call(e,t,n),Object.assign(t.uniforms,S);let r=t.vertexShader;r=r.replace(`#include <common>`,`${T}#include <common>\n${Fe}`),c&&(r=r.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 aWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
          transformed += inverse(mat3(modelMatrix)) * asciiWind(aWp);
        }`)),r=r.replace(`#include <project_vertex>`,`#include <project_vertex>
      vAW = (modelMatrix * vec4(transformed, 1.0)).xyz;
      vAN = normalize(mat3(modelMatrix) * objectNormal);
      vAUv = uv;`),t.vertexShader=r;let i=t.fragmentShader;i=i.replace(`#include <common>`,`${T}#include <common>\n${Ie}`),i=i.replace(`#include <opaque_fragment>`,`${Le}\n#include <opaque_fragment>`),t.fragmentShader=i},e.customProgramCacheKey=()=>`${w?w():e.type}|ascii-${t}${c?`-wind`:``}${l?`-tepal`:``}${p?`-code`:``}${b?`-real`:``}`,e}function Re(e,t){var n;if(e.userData.ascii={uAAmt:{value:1}},!t)return e;let r=e.onBeforeCompile,i=(n=e.customProgramCacheKey)==null?void 0:n.bind(e);return e.onBeforeCompile=(n,i)=>{r.call(e,n,i),Object.assign(n.uniforms,{uWindAmt:t.uWindAmt,uWindRoot:t.uWindRoot,uWindH:t.uWindH,uWindSeed:t.uWindSeed,uWindTime:Y.time}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\n${Pe}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 aWp = (modelMatrix * vec4(transformed, 1.0)).xyz;
          transformed += inverse(mat3(modelMatrix)) * asciiWind(aWp);
        }`)},e.customProgramCacheKey=()=>`${i?i():e.type}|bloom-wind`,e}function ze(e,t,n){return{uWindAmt:{value:.035},uWindRoot:{value:e.clone()},uWindH:{value:t},uWindSeed:{value:n}}}var Be=(()=>{let e=[],t=Math.PI*(3-Math.sqrt(5));for(let n=0;n<14;n++){let r=1-2*(n+.5)/14,i=Math.sqrt(1-r*r);e.push([Math.cos(t*n)*i,r,Math.sin(t*n)*i])}return e})();function Ve(e,t,n,{v0:r=0,v1:i=e.length/3,res:a=52,reach:o=.2,strength:s=.85,floor:c=.28,skip:l=2.2}={}){let u=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let t=r;t<i;t++){let n=e[t*3],r=e[t*3+1],i=e[t*3+2];(n!==0||r!==0||i!==0)&&(n<u&&(u=n),r<d&&(d=r),i<f&&(f=i),n>p&&(p=n),r>m&&(m=r),i>h&&(h=i))}if(!isFinite(u))return;let g=o*.25;u-=g,d-=g,f-=g,p+=g,m+=g,h+=g;let _=Math.max(p-u,m-d,h-f)/a,v=Math.ceil((p-u)/_)+1,y=Math.ceil((m-d)/_)+1,b=Math.ceil((h-f)/_)+1,x=new Uint8Array(v*y*b),S=(e,t,n)=>{let r=Math.floor((e-u)/_),i=Math.floor((t-d)/_),a=Math.floor((n-f)/_);r<0||i<0||a<0||r>=v||i>=y||a>=b||(x[(a*y+i)*v+r]=1)};for(let n=0;n<t.length;n+=3){let a=t[n],o=t[n+1],s=t[n+2];if(a<r||a>=i)continue;let c=e[a*3],l=e[a*3+1],u=e[a*3+2],d=e[o*3],f=e[o*3+1],p=e[o*3+2],m=e[s*3],h=e[s*3+1],g=e[s*3+2];(c!==d||l!==f||u!==p||d!==m||f!==h||p!==g)&&(S(c,l,u),S((c+d)/2,(l+f)/2,(u+p)/2),S((d+m)/2,(f+h)/2,(p+g)/2),S((c+m)/2,(l+h)/2,(u+g)/2),S((c+d+m)/3,(l+f+h)/3,(u+p+g)/3))}let C=Math.ceil(o/_),w=new Float32Array(i-r).fill(1);for(let t=r;t<i;t++){let n=e[t*3],i=e[t*3+1],a=e[t*3+2];if(n===0&&i===0&&a===0)continue;let o=0;for(let e of Be){let t=0;for(let r=l;r<=C;r+=1){let o=n+e[0]*r*_,s=i+e[1]*r*_,c=a+e[2]*r*_,p=Math.floor((o-u)/_),m=Math.floor((s-d)/_),h=Math.floor((c-f)/_);if(p<0||m<0||h<0||p>=v||m>=y||h>=b)break;if(x[(h*y+m)*v+p]){t=1-(r-l)/(C-l+1);break}}o+=1-t}let p=Math.min(1,Math.max(0,(1-o/Be.length-.1)/.55));w[t-r]=Math.max(c,1-s*p*p*(3-2*p))}let T=new Float32Array(w.length),E=new Float32Array(w.length);for(let e=0;e<3;e++){T.set(w),E.fill(1);for(let e=0;e<t.length;e+=3){let n=t[e]-r,i=t[e+1]-r,a=t[e+2]-r;n<0||n>=w.length||i<0||i>=w.length||a<0||a>=w.length||(T[n]+=w[i]+w[a],T[i]+=w[n]+w[a],T[a]+=w[n]+w[i],E[n]+=2,E[i]+=2,E[a]+=2)}for(let e=0;e<w.length;e++)w[e]=T[e]/E[e]}for(let e=r;e<i;e++){let t=w[e-r];n[e*3]*=t,n[e*3+1]*=t,n[e*3+2]*=t}}var He=Math.PI*2,Ue=137.508*Math.PI/180,We=(e,t,n)=>Math.max(t,Math.min(n,e)),Ge=(e,t,n)=>{let r=We((n-e)/(t-e),0,1);return r*r*(3-2*r)},Z=(e,t,n)=>e+(t-e)*n,Ke=e=>[1,3,5].map(t=>(parseInt(e.slice(t,t+2),16)/255)**2.2),qe=[20,14],Je=[14,10],Ye={"rose-red":{n:72,claw:`#e2bf98`,heart:`#560513`,body:`#930b21`,edge:`#46040f`},"rose-blush":{n:72,claw:`#f5e6c6`,heart:`#e2a49f`,body:`#f1c7bd`,edge:`#f8e4d6`},"rose-ivory":{n:72,claw:`#e9d39c`,heart:`#e6cfa4`,body:`#f2e4c8`,edge:`#faf3e6`},"rose-apricot":{n:72,claw:`#f0cf98`,heart:`#de9670`,body:`#e6ad8c`,edge:`#f4d6bf`},"rose-burgundy":{n:72,claw:`#c99a7a`,heart:`#3c0612`,body:`#650d22`,edge:`#360510`}},Xe=class extends ye{constructor(e,t=1,n=1){super(e,t);let r=Ye[e.id]||Ye[`rose-red`];this.pal={claw:Ke(r.claw),heart:Ke(r.heart),body:Ke(r.body),edge:Ke(r.edge)},this.n=r.n;let i=me(t*7919+101);this.jit=Array.from({length:this.n},()=>({len:1+(i()-.5)*.14,wid:1+(i()-.5)*.16,tilt:(i()-.5)*.14,tone:1+(i()-.5)*.1,phase:i()*He,curl:.8+i()*.4,az:(i()-.5)*.18})),this.petals=new he,this.petalGrids=[];for(let e=0;e<this.n;e++){let[t,n]=e/(this.n-1)<.45?qe:Je;this.petalGrids.push(this.petals.addGrid(t,n))}this.petals.finalize(),this.p=-1,this.update(n)}get deferInit(){return!0}update(e){let t=super.update(e);return t&&(this._depth=!1),t}bakeDepth(){if(this._depth||!this.pal||this.top<.05)return!1;let e=this.pal.body[0]+this.pal.body[1]+this.pal.body[2]>1.6;return Ve(this.petals.pos,this.petals.index,this.petals.col,e?{res:44,reach:.15,strength:.42,floor:.56}:{res:44,reach:.16,strength:.82,floor:.22}),this._depth=!0,!0}_petal(e,t,n,r){if(!this.pal)return;let i=this.petalGrids[e];if(n<=.001)return this._collapse(i,this.petals);let a=e/(this.n-1),o=this.jit[e],s=e*Ue+o.az,c=[Math.cos(s),0,Math.sin(s)],l=[-Math.sin(s),0,Math.cos(s)],u=this.receptacle,d=Ge(a*.55,a*.55+.45,r),f=Ge(0,.3,n),p=Z(.55,1,n)*f,m=.34*(.88+.12*Ge(0,.18,a))*(1-.44*a**.9)*o.len*p,h=.37*(1-.42*a)*o.wid*p,g=(.05*(1-.8*a)+.006)*n,_=[u[0]+c[0]*g,u[1]+.006+.035*a*n,u[2]+c[2]*g],v=Z(.05+.1*(1-a),Z(.8,.14,a**.7)+o.tilt,d),y=d*Z(.6,.34,a**.6)*o.curl,b=.32*a**1.4*(.4+.6*d),x=Z(We(h/(g+.025),.8,3),Z(1.2,2.9,a**1.1),d),S=d*Z(.8,.14,a)*o.curl,C=.055*d*(1-.3*a),{nu:w,nv:T}=i,E=this.petals.pos,D=this.petals.col,O=this.pal,k=0,A=0,j=0;for(let e=0;e<=w;e++){let t=e/w,n=v-b*Ge(.2,.75,t)+y*Ge(.5,1,t)**1.4;if(e>0){let e=.5*(n+j);k+=Math.sin(e)*m/w,A+=Math.cos(e)*m/w}j=n;let r=Math.sin(n),s=Math.cos(n),u=.18+.82*Math.sin(Math.min(1,t/.62)*Math.PI/2)**.85,f=t>.6?Math.sqrt(Math.max(0,1-((t-.6)/.4)**2)):1,p=Math.max(1e-4,h*.5*u*f),g=x*(.7+.3*Ge(0,.4,t)),ee=p/Math.max(.001,g*.5);for(let n=0;n<=T;n++){let u=n/T*2-1,f=Math.abs(u),h=u*g*.5,v=g<.001?u*p:ee*Math.sin(h),y=g<.001?0:ee*(1-Math.cos(h)),b=S*p*Ge(.45,1,f)**2*Ge(.25,.9,t);y-=b,v*=1+b/p*.1,y+=C*p*Math.sin(u*6.5+o.phase+t*4)*Ge(.55,1,t)**1.5*(.4+.6*f);let x=.03*m*Math.exp(-u*u/.05)*Ge(.82,1,t),w=k-r*x,j=A-s*x,te=(i.start+e*(T+1)+n)*3;E[te]=_[0]+c[0]*w+l[0]*v+-s*c[0]*y,E[te+1]=_[1]+j+r*y,E[te+2]=_[2]+c[2]*w+l[2]*v+-s*c[2]*y;let M=Ge(0,.22,t),ne=Ge(.12,.6,t),N=Ge(.62,1,Math.max(t,f*.95))*(.45+.55*t),P=Z(.42,1,Ge(0,.6,t));P*=Z(1,.6,a**1.5*(1-.35*d))*(1-.22*(1-t)*a),P*=1-.12*(1-f)*(1-t);for(let e=0;e<3;e++){let t=Z(O.claw[e],O.heart[e],M);t=Z(t,O.body[e],ne),t=Z(t,O.edge[e],N*.8),D[te+e]=t*o.tone*P}}}this.petals.computeNormals(i)}},Ze=i.lights_physical_pars_fragment.replace(`vec3 irradiance = dotNL * directLight.color;`,`vec3 irradiance = dotNL * directLight.color;
  vec3 pThrough;
  {
    float through = saturate( - dot( geometryNormal, directLight.direction ) );
    vec3 dc = material.diffuseColor;
    vec3 pigment = dc / max( 1e-3, max( max( dc.r, dc.g ), dc.b ) );
    pThrough = uPTrans * through * directLight.color * mix( vec3( 1.0 ), pigment, 0.65 );
  }`).replace(`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );`,`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F ) + pThrough * diffuseBRDF;`);Ze.includes(`pThrough * diffuseBRDF`)||console.warn(`[petal] translucency hook not found (three changed?)`);function Qe(e,{back:t=`#ffffff`,backMix:n=.35,veins:r=.05,veinCount:i=18,glow:a=.35,glowColor:o=null,trans:s=.55}={}){var c;let u={uPBack:{value:new j(t).convertSRGBToLinear()},uPBackMix:{value:n},uPVein:{value:r},uPVeinN:{value:i},uPGlow:{value:a},uPGlowC:{value:o?new j(o).convertSRGBToLinear():new l(-1,0,0)},uPTrans:{value:s}};e.userData.petal=u;let d=e.onBeforeCompile,f=(c=e.customProgramCacheKey)==null?void 0:c.bind(e);return e.onBeforeCompile=(t,n)=>{d==null||d.call(e,t,n),Object.assign(t.uniforms,u),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vPUv;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPUv = uv;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vPUv;
        uniform vec3 uPBack; uniform float uPBackMix; uniform float uPVein; uniform float uPVeinN; uniform float uPGlow; uniform vec3 uPGlowC; uniform float uPTrans;
        float pHash(float n) { return fract(sin(n) * 43758.5453); }`).replace(`#include <lights_physical_pars_fragment>`,Ze).replace(`#include <color_fragment>`,`#include <color_fragment>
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
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${f?f():e.type}|petal-skin`,e}var $e=[{id:`hibiscus-red`,name:`Hibiscus, red`,latin:`Hibiscus rosa-sinensis`,main:`#c8142c`,eye:`#4a0313`,edge:`#e8404f`,column:`#d6404e`},{id:`hibiscus-blush`,name:`Hibiscus, blush`,latin:`Hibiscus rosa-sinensis`,main:`#f0c6cc`,eye:`#a24e68`,edge:`#f9e6e6`,column:`#e2a0aa`},{id:`hibiscus-coral`,name:`Hibiscus, coral`,latin:`Hibiscus rosa-sinensis`,main:`#f36e58`,eye:`#a3102b`,edge:`#ffb69c`,column:`#f2a07c`}],et=2.3,Q=.52,tt=e=>new j(e).convertSRGBToLinear(),nt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function rt(e,t,n){let r=[],i=[],a=[],o=[];for(let o=0;o<=e;o++)for(let s=0;s<=t;s++){let c=o/e,[l,u,d,f,p,m]=n(c,s/t*2-1);r.push(l,u,d),i.push(f,p,m),a.push(c,s/t)}for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+t+1;o.push(r,i,r+1,i,i+1,r+1)}let s=new R;return s.setAttribute(`position`,new _(r,3)),s.setAttribute(`color`,new _(i,3)),s.setAttribute(`uv`,new _(a,2)),s.setIndex(o),s.computeVertexNormals(),s}var it=(e,t)=>{let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)r.set([t.r,t.g,t.b],e*3);return e.setAttribute(`color`,new _(r,3)),e.index,e},at=(e,t)=>{let n=(e.index,e);it(n,t);for(let e of Object.keys(n.attributes))[`position`,`normal`,`color`,`uv`].includes(e)||n.deleteAttribute(e);return n};function ot(e,t,n){let r=tt(e.main),i=tt(e.eye),a=tt(e.edge),o=[],s=[[.03,0]];for(let e=1;e<=22;e++){let n=e/22,r=1.05*(1-n)**1.8+.06-.28*nt(.74,1,n),i=1.42-.12*n,a=i+(r-i)*t,[o,c]=s[e-1];s.push([o+Q/22*Math.cos(a),c+Q/22*Math.sin(a)])}let c=e=>{let t=e*22,n=Math.min(21,Math.floor(t)),r=t-n;return[s[n][0]+(s[n+1][0]-s[n][0])*r,s[n][1]+(s[n+1][1]-s[n][1])*r]},u=.3*(.5+.5*t),d=e=>{let t=Math.sqrt(e<.64?Math.max(0,1-((e-.64)/.64)**2):Math.max(0,1-((e-.64)/.36)**2));return .025+u*t};for(let e=0;e<5;e++){let s=e/5*Math.PI*2+n*.37,l=[Math.cos(s),Math.sin(s)],u=[-Math.sin(s),Math.cos(s)],f=Math.sin(n*3.1+e*1.7);o.push(rt(20,14,(o,s)=>{let[p,m]=c(o),h=d(o)*(1+.05*f),g=.09*h*s*s*(.3+o);g+=.16*h*s*(.35+o)*t,g+=(.03*Math.sin(s*9.5+e*1.3+n)*Math.abs(s)**1.5*o*o+.026*Math.sin(o*15+s*3+e)*o*o*o)*(.3+.7*t);let _=s*h,v=l[0]*p+u[0]*_,y=l[1]*p+u[1]*_,b=.2+.06*Math.abs(Math.sin(s*11+e))+.03*Math.sin(s*5),x=nt(b-.06,b+.07,o),S=i.clone().lerp(r,x),C=(.5+.5*Math.cos(s*Math.PI*7.5+e))**8*(1-o)*.22*x;return S.multiplyScalar(1-C),S.lerp(a,.45*nt(.82,1,o)+.25*nt(.8,1,Math.abs(s))*o),[v,m+g,y,S.r,S.g,S.b]}))}let p=tt(e.column),m=.42*t+.1,h=[0,.18,.36,.55].map(e=>new l(Math.sin(m)*e*e*.55,.01+e*.78*Q*1.3,0)),g=new I(h);o.push(at(new f(g,20,.013,6,!1),p));let _=tt(`#f0bf3a`),v=n*131+7,b=()=>(v=v*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<26;e++){let e=.48+b()*.46,t=g.getPointAt(e),n=b()*Math.PI*2,r=new y(.014+b()*.006,6,4);r.translate(t.x+Math.cos(n)*.026,t.y+(b()-.5)*.02,t.z+Math.sin(n)*.026),o.push(at(r,_))}let x=g.getPointAt(1),S=tt(`#7d0a1c`);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=new y(.019,8,6);n.translate(x.x+Math.cos(t)*.03,x.y+.03,x.z+Math.sin(t)*.03),o.push(at(n,S))}return K(o)}function st(e,t,n){let r=tt(e.main),i=tt(e.eye),a=tt(e.edge),o=[],s=[[.022,0]];for(let e=1;e<=30;e++){let n=e/30,r=1.28*(1-n)**2.2+.16-.42*nt(.68,1,n),i=1.45-.1*n,a=i+(r-i)*t,[o,c]=s[e-1];s.push([o+Q/30*Math.cos(a),c+Q/30*Math.sin(a)])}let c=e=>{let t=e*30,n=Math.min(29,Math.floor(t)),r=t-n;return[s[n][0]+(s[n+1][0]-s[n][0])*r,s[n][1]+(s[n+1][1]-s[n][1])*r]},u=.34*(.45+.55*t),d=e=>{let t=e<.72?Math.sin(Math.PI/2*(e/.72))**1.25:Math.sqrt(Math.max(0,1-((e-.72)/.28)**2));return .018+u*t},p=.26*t;for(let e=0;e<5;e++){let s=e/5*Math.PI*2+n*.37,l=[Math.cos(s),Math.sin(s)],u=[-Math.sin(s),Math.cos(s)],f=Math.sin(n*3.1+e*1.7);o.push(rt(30,22,(o,s)=>{let[m,h]=c(o),g=d(o)*(1+.06*f),_=s*g,v=Math.abs(s),y=.12*g*s*s*(1-o)+Math.sin(p)*_;y+=(.034*Math.sin(s*10.5+e*1.3+n+o*6)*v**1.6*o*o+.022*Math.sin(o*16+s*2.5+e)*o*o*o)*(.3+.7*t),m+=.006*Math.sin(s*13+e*2.1)*nt(.82,1,o)*t;let b=_*Math.cos(p),x=l[0]*m+u[0]*b,S=l[1]*m+u[1]*b,C=.23+.12*(.5+.5*Math.cos(s*Math.PI*6.5+e*.9))**6+.025*Math.sin(s*7+e),w=nt(C-.07,C+.05,o),T=i.clone().lerp(r,w);return T.lerp(a,.38*nt(.8,1,o)+.22*nt(.75,1,v)*o),T.multiplyScalar(.82+.18*nt(0,.5,o)),[x,h+y,S,T.r,T.g,T.b]}))}let m=tt(e.column),h=.5*t+.12,g=Q*1.15,_=[0,.25,.5,.75,1].map(e=>new l(Math.sin(h)*e*e*g*.55,.01+e*g*(1-.18*e*h),0)),v=new I(_),b=new f(v,28,.011,8,!1);{let e=b.attributes.position;for(let t=0;t<=28;t++){let n=v.getPointAt(t/28),r=1-t/28*.4;for(let i=0;i<9;i++){let a=t*9+i;e.setXYZ(a,n.x+(e.getX(a)-n.x)*r,n.y+(e.getY(a)-n.y)*r,n.z+(e.getZ(a)-n.z)*r)}}b.computeVertexNormals()}o.push(at(b,m));let x=tt(`#f3b42f`),S=tt(`#f0c27a`),C=n*131+7,w=()=>(C=C*16807%0x7fffffff)/0x7fffffff,T=new l(0,1,0);for(let e=0;e<44;e++){let e=.5+w()*.42,t=v.getPointAt(e),n=v.getTangentAt(e),r=new l().crossVectors(n,T).normalize();r.lengthSq()<1e-6&&r.set(1,0,0);let i=w()*Math.PI*2,a=r.clone().applyAxisAngle(n,i).addScaledVector(n,.35).normalize(),s=.022+w()*.018,c=new B(.0022,.0028,s,4,1);c.translate(0,s/2,0),c.applyQuaternion(new V().setFromUnitVectors(T,a)),c.translate(t.x,t.y,t.z),o.push(at(c,S));let u=new y(.008+w()*.003,6,4);u.scale(1.4,.8,1),u.applyQuaternion(new V().setFromUnitVectors(T,a));let d=t.clone().addScaledVector(a,s);u.translate(d.x,d.y,d.z),o.push(at(u,x))}let E=v.getPointAt(1),D=v.getTangentAt(1),O=tt(`#8c0b20`);for(let e=0;e<5;e++){let t=e/5*Math.PI*2,n=new l().crossVectors(D,T).normalize().applyAxisAngle(D,t).multiplyScalar(.8).addScaledVector(D,.6).normalize(),r=.04,i=new B(.0035,.005,r,5,1);i.translate(0,r/2,0),i.applyQuaternion(new V().setFromUnitVectors(T,n)),i.translate(E.x,E.y,E.z),o.push(at(i,m));let a=new y(.014,10,8),s=E.clone().addScaledVector(n,r);a.translate(s.x,s.y,s.z),o.push(at(a,O))}return K(o)}function ct(e){let t=[],n=tt(`#3d5a2a`),r=tt(`#2b4a22`),i=tt(`#4d6e33`),a=new I([new l(0,-.6,0),new l(.02,.7,0),new l(.04,1.6,0),new l(.12,2.1,0),new l(.22,et,0)]);return t.push(at(new f(a,40,.026,6,!1),n)),[.42,.58,.72].forEach((n,o)=>{let s=a.getPointAt(n),c=o*2.3+e,u=rt(14,8,(e,t)=>{let n=.17*Math.sin(Math.PI*e**.75)**.9*(1+.07*Math.sin(e*38)),a=.05+e*.5,o=t*n,s=.09*Math.abs(t)*n*4-.12*e*e,c=r.clone().lerp(i,.35*Math.abs(t));return[a,s,o,c.r,c.g,c.b]});u.applyMatrix4(new v().compose(s,new V().setFromEuler(new F(0,c,.35)),new l(1,1,1))),t.push(u)}),{geo:K(t),top:a.getPointAt(1),tangent:a.getTangentAt(1)}}function lt(){let e=tt(`#4a6a30`),t=[];for(let n=0;n<5;n++){let r=n/5*Math.PI*2+.3;t.push(rt(6,4,(t,n)=>{let i=.045*(1-t)*(1-t*.2),a=.03+t*.08,o=-.1+t*.16,s=n*i;return[Math.cos(r)*a-Math.sin(r)*s,o,Math.sin(r)*a+Math.cos(r)*s,e.r,e.g,e.b]}))}let n=new y(.06,10,6,0,Math.PI*2,Math.PI*.45,Math.PI*.55);return n.translate(0,-.02,0),t.push(at(n,e)),K(t)}function ut(e,{tint:t=null,wind:n,energy:r,rough:i=.55,sheen:a=0,sheenColor:o=`#ffffff`,rim:s=.2,body:c=.1,skin:l=null}){let u=e&&a>0?new P({vertexColors:!0,roughness:i,metalness:0,sheen:a,sheenRoughness:.45,sheenColor:o,side:2}):new O({vertexColors:!0,roughness:i,metalness:0,side:2});return t&&(u.onBeforeCompile=e=>{e.uniforms.uTint=t.color,e.uniforms.uTintAmt=t.amt,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;
uniform float uTintAmt;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= mix( vec3( 1.0 ), uTint, uTintAmt );`)},u.customProgramCacheKey=()=>`reborn-tinted`),Y.off&&e&&l&&(Qe(u,l),`specularIntensity`in u&&(u.specularIntensity=.4)),X(u,{mode:`uv`,scale:[9,9],body:c,wind:n,ink:1.2,gain:1.05,cellK:.8,code:!e,rim:s,sparse:.02,energy:r,real:e})}var dt=new Map;function ft(e,t,n,r,i=null,a=!1){let s={petal:ut(a,{tint:r,wind:n,energy:i,rough:Y.off?.62:.5,sheen:a?.45:0,sheenColor:e.edge,rim:.3,body:.08,skin:{back:e.edge,backMix:.3,veins:.09,veinCount:30,glow:.4}}),green:ut(a,{wind:n,energy:i,rough:.38,rim:.18,body:.14})},c=ct(t),u=lt(),d=c.tangent.clone().normalize(),f=new V().setFromUnitVectors(new l(0,1,0),d.clone().add(new l(.55,0,0)).normalize()),p=new v().compose(c.top,f,new l(1,1,1)),m=null,h=-1,g=[],_=n=>{let r;if(Y.off&&a){let i=`${e.id}|${n.toFixed(3)}|${t%3}`;dt.has(i)||dt.set(i,st(e,n,t%3)),r=dt.get(i).clone()}else r=ot(e,n,t);r.applyMatrix4(p),m==null||m.dispose(),m=r;for(let e of g)e.geometry=m};u.applyMatrix4(p);let y=K([c.geo,u]);_(1),h=1;let b=!1;return{mats:Object.values(s),topY:2.55,instance(){let e=new H,t=new o(m,s.petal),n=new o(y,s.green);for(let r of[t,n])r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,e.add(r);e.children[1].position.y=0,g.push(t),e.position.y=-.2;let r=new H;return r.add(e),r},finish(){!b&&Y.off&&a&&(Ve(m.attributes.position.array,m.index.array,m.attributes.color.array,{res:44,reach:.12,strength:.42,floor:.5}),m.attributes.color.needsUpdate=!0,b=!0)},setOpen(e){Math.abs(e-h)<.001||(h=e,b=!1,_(.15+.85*e))},dispose(){m==null||m.dispose(),y.dispose(),c.geo.dispose();for(let e of Object.values(s))e.dispose()}}}var pt=.05,mt=[...ve.map(e=>({id:e.id,kind:`lily`,name:e.name,latin:e.latin||e.botanical||``,species:e})),...be.map(e=>({id:e.id,kind:`rose`,name:e.name,latin:e.latin,variant:e})),...$e.map(e=>({id:e.id,kind:`hibiscus`,name:e.name,latin:e.latin,variant:e}))],ht=e=>mt.find(t=>t.id===e)||mt[0],gt=[{id:`natural`,name:`natural`,hex:null},{id:`ivory`,name:`ivory`,hex:`#f8efdc`},{id:`blush`,name:`blush`,hex:`#f4b6c6`},{id:`rose`,name:`dusty rose`,hex:`#c58d90`},{id:`burgundy`,name:`burgundy`,hex:`#8a2a42`},{id:`amber`,name:`amber`,hex:`#e2a35e`}],_t=new Map;function vt(e,t,r){let i=_t.get(r);return i||(i=new n(e,512),i.bake(t),_t.set(r,i)),i}function yt(e,t,n,r,i,a=!1){let o=a?new P({map:e.albedo,roughness:.48,metalness:0,sheen:.45,sheenRoughness:.5,sheenColor:`#fff4ec`,side:2}):new O({map:e.albedo,roughness:.55,metalness:0,side:2});o.userData.tint=r,o.onBeforeCompile=e=>{e.uniforms.uTint=r.color,e.uniforms.uTintAmt=r.amt,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;
uniform float uTintAmt;`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
          vec4 sampledDiffuseColor = texture2D( map, vMapUv + ( gl_FrontFacing ? vec2( 0.0 ) : vec2( 0.0, 0.25 ) ) );
          diffuseColor *= sampledDiffuseColor;
        #endif
        diffuseColor.rgb *= mix( vec3( 1.0 ), uTint, uTintAmt );`)},o.customProgramCacheKey=()=>`reborn-tepal`,Y.off&&a&&Qe(o,{backMix:0,veins:0,glow:.22});let s=t.outer.length,c=.4*(t.outer.width+t.inner.width);return X(o,{mode:`uv`,tepal:!0,scale:[s/(.56*pt),c/pt],body:.07,ink:1.3,gain:1.05,cellK:.8,wind:n,code:!a,rim:.32,sparse:.02,energy:i,real:a,field:a?0:.6})}function bt(e,t,{body:n=.12,rough:r=.5,tint:i=null,rim:a=.18,energy:o=null,real:s=!1,sheen:c=0,sheenColor:l=`#ffffff`,color:u=`#ffffff`,skin:d=null}={}){let f=s&&c>0?new P({vertexColors:!0,color:u,roughness:r,metalness:0,sheen:c,sheenRoughness:.4,sheenColor:l,side:2}):s?new O({vertexColors:!0,color:u,roughness:r,metalness:0,side:2}):new O({vertexColors:!0,roughness:r,metalness:0,side:2});return i&&(f.onBeforeCompile=e=>{e.uniforms.uTint=i.color,e.uniforms.uTintAmt=i.amt,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uTint;
uniform float uTintAmt;`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= mix( vec3( 1.0 ), uTint, uTintAmt );`)},f.customProgramCacheKey=()=>`reborn-tinted`),Y.off&&s&&d&&(Qe(f,d),`specularIntensity`in f&&(f.specularIntensity=.35)),X(f,{mode:`uv`,scale:[t[0]/(.56*pt),t[1]/pt],body:n,wind:e,ink:1.2,gain:1.05,cellK:.8,code:!s,rim:a,sparse:.02,energy:o,real:s,field:s?0:.6})}function xt(e,t,n,r,i=null,a=`mid`,o=!1,s=7,c=1){let l=ht(t);return l.kind===`rose`?Dt(l.variant,s,n,r,i,o,c):l.kind===`hibiscus`?ft(l.variant,s,n,r,i,o):Et(e,l.species,n,r,i,a,o)}function St(e){let t=gt.find(t=>t.id===e)||gt[0],n=new j(1,1,1);return t.hex&&n.set(t.hex).convertSRGBToLinear(),{color:{value:n},amt:{value:t.hex?.85:0}}}function Ct(e){let t=e.index.array,n=e.attributes.position.array,r=[],i=(e,t)=>n[e*3]===n[t*3]&&n[e*3+1]===n[t*3+1]&&n[e*3+2]===n[t*3+2];for(let e=0;e<t.length;e+=3){let n=t[e],a=t[e+1],o=t[e+2];i(n,a)&&i(a,o)||r.push(n,a,o)}e.setIndex(r)}function wt(e,t){let n=new o(e,t);return n.castShadow=!1,n.receiveShadow=!0,n.frustumCulled=!1,n}function Tt(e){let t={wave:1,recurve:1,hook:.5,cup:1,twist:.4,...e.shape||{}};return{...e,tepal:{length:e.tepal.length*1.06,outerWidth:e.tepal.outerWidth*1.18,innerWidth:e.tepal.innerWidth*1.16},shape:{...t,recurve:t.recurve*.72,hook:t.hook*.62,cup:t.cup*1.08}}}function Et(e,t,n,i,a=null,o=`low`,s=!1){let c=Y.off&&s;c&&(t=Tt(t));let l=_e(t);s&&l.open&&(l.flowers=Math.min(l.flowers,l.open+1));let u=new W(o);u.configure(l);let d=G(u.topY),f=new Float32Array(6),p={tepal:yt(vt(e,l,c?`${t.id}-bloom`:t.id),l,n,i,a,s),stem:bt(n,[.6,.1],{body:.2,energy:a,real:s,color:`#9fae86`}),leaf:bt(n,[l.leaves.length,l.leaves.width],{body:.14,rim:.22,energy:a,real:s,rough:.42,color:`#9fae86`}),stalk:bt(n,[.4,.06],{body:.18,energy:a,real:s}),anther:bt(n,[.08,.04],{body:.2,rough:.85,rim:0,energy:a,real:s})},m={stem:r(u.stem),leaves:r(u.leaves),flowers:u.flowers.map(e=>({f:e,parts:[r(e.tepals,!1),r(e.stalks),r(e.anthers)]}))},h=[],g=!1,_=e=>{e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.attributes.color&&(e.attributes.color.needsUpdate=!0)},v=()=>{for(let e of h)e.fls.forEach((e,t)=>{let n=m.flowers[t].f;e.visible=n.visible,e.matrix.fromArray(n.matrix),e.matrixWorldNeedsUpdate=!0})};return{mats:Object.values(p),topY:u.topY,instance(){let e=new H;e.add(wt(m.stem,p.stem)),c||e.add(wt(m.leaves,p.leaf));let t=m.flowers.map(({parts:t})=>{let n=new H;return n.matrixAutoUpdate=!1,n.add(wt(t[0],p.tepal),wt(t[1],p.stalk),wt(t[2],p.anther)),e.add(n),n});return h.push({g:e,fls:t}),v(),e},setOpen(e){u.update(xe(.62+.38*e,d),f),_(m.stem),_(m.leaves),u.changed=!1,g||(Ct(m.stem),Ct(m.leaves),g=!0);for(let{parts:e}of m.flowers)for(let t of e)_(t);v()},dispose(){m.stem.dispose(),m.leaves.dispose();for(let{parts:e}of m.flowers)for(let t of e)t.dispose();for(let e of Object.values(p))e.dispose()}}}function Dt(e,t,n,i,a=null,o=!1,s=1){let c=Y.off&&o,l=c?new Xe(e,t,.72+.28*s):new ye(e,t);c||l.update(1);let u=r(l.petals),d=r(l.green),f={petal:bt(n,[.32,.28],{body:.08,rough:Y.off?.55:.62,tint:i,rim:.3,energy:a,real:o,sheen:Y.off?.9:.7,sheenColor:e.mid,skin:{back:e.mid,backMix:.3,veins:.045,veinCount:16,glow:.32}}),green:bt(n,[2.3,.08],{body:.16,rough:Y.off?.66:.48,energy:a,real:o})};return{mats:Object.values(f),topY:2.4,instance(){let e=new H,t=new H;return t.position.y=-.55,t.add(wt(u,f.petal),wt(d,f.green)),e.add(t),e},finish(){var e;(e=l.bakeDepth)!=null&&e.call(l)&&(u.attributes.color.needsUpdate=!0)},setOpen(e){if(l.update(.72+.28*e))for(let e of[u,d])e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.attributes.color.needsUpdate=!0},dispose(){u.dispose(),d.dispose();for(let e of Object.values(f))e.dispose()}}}var Ot=Math.PI*2,kt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function At(e,t){if(e<=t)return .3+.13*kt(0,t,e);let n=Math.min(1,(e-t)/1.5);return .43+.72*n**.85+.1*n*n*n}function jt({az:e,half:t,rTop:n,hTop:r,gatherR:i,baseR:a,BIND:o,seed:s,layer:c,tip:l}){let u=[],d=[],f=[],p=.56;for(let f=0;f<=26;f++){let m=f/26;for(let f=0;f<=22;f++){let h=f/22*2-1,g,_,v;if(m<p){let e=m/p;g=.08+(o-.08)*e,_=a+(i-a)*e,v=t*1.55}else{let e=(m-p)/.43999999999999995;g=o+r*e+l*e*e*(1-h*h),_=i+(n-i)*e**.85+.12*e*e*e,v=t*(1.55-.3*kt(0,.5,e))}let y=(.035+.035*Math.exp(-(((m-p)/.22)**2)))*Math.sin(h*7.3+s*2.1+m*3)*(.35+.65*(1-Math.abs(h)*.6)),b=m>p?.03*Math.sin(h*5.1+s)*kt(.7,1,m):0,x=e+h*v,S=_+y+b+c*.035;u.push(Math.cos(x)*S,g,Math.sin(x)*S),d.push(f/22,m)}}for(let e=0;e<26;e++)for(let t=0;t<22;t++){let n=e*23+t,r=n+22+1;f.push(n,r,n+1,r,r+1,n+1)}let m=new R;return m.setAttribute(`position`,new _(u,3)),m.setAttribute(`uv`,new _(d,2)),m.setIndex(f),m.computeVertexNormals(),m}function Mt(e,t,n,{vcut:r=!1,n:i=48,fold:a=0}={}){let o=new I(e,!1,`centripetal`),s=[],c=[],u=[];for(let e=0;e<=i;e++){let u=e/i,d=o.getPointAt(u),f=o.getTangentAt(u),p=n(u,d,f).clone();p.addScaledVector(f,-p.dot(f)).normalize();for(let n of[-1,0,1]){let o=r&&e===i&&n===0?-t*.9:0,m=d.clone().addScaledVector(p,n*t/2).addScaledVector(f,o);a&&n===0&&m.addScaledVector(new l().crossVectors(f,p).normalize(),a*t*(.8+.4*Math.sin(u*9))),s.push(m.x,m.y,m.z),c.push((n+1)/2,u)}}for(let e=0;e<i;e++)for(let t=0;t<2;t++){let n=e*3+t,r=n+3;u.push(n,r,n+1,r,r+1,n+1)}let d=new R;return d.setAttribute(`position`,new _(s,3)),d.setAttribute(`uv`,new _(c,2)),d.setIndex(u),d.computeVertexNormals(),d}function Nt(e,t,n,r,i){let a=[],s=new P({color:r.inner,roughness:.78,sheen:.25,sheenRoughness:.8,sheenColor:`#ffffff`,side:2}),c=new P({color:r.outer,roughness:.72,sheen:.3,sheenRoughness:.7,sheenColor:`#ffffff`,side:2}),u=new P({color:i,roughness:.36,metalness:.05,sheen:1,sheenRoughness:.32,sheenColor:`#fff3df`,side:2}),d=.43,f=(e,n,r=t)=>{let i=new o(e,n);return i.castShadow=!0,i.receiveShadow=!0,r.add(i),a.push(e),i};for(let e=0;e<5;e++)f(jt({az:e/5*Ot+.3,half:Math.PI/5,rTop:1,hTop:1.72,gatherR:.41,baseR:.27,BIND:n,seed:e+1,layer:0,tip:.22}),s);for(let e=0;e<6;e++)f(jt({az:e/6*Ot+.3+Math.PI/6,half:Math.PI/6,rTop:1.15,hTop:1.5,gatherR:d,baseR:.3,BIND:n,seed:e+11,layer:1,tip:.18}),c);let p=new B(.505,.515,.16,48,1,!0);p.translate(0,n-.06,0),f(p,u);let m=Math.PI/2;for(let e of[-1,1]){let t=[];for(let r=0;r<=8;r++){let i=r/8,a=n-.12-i*1.25,o=m+e*(.12+.32*i)+.05*Math.sin(i*5+e),s=At(a,n)+.1+.03*Math.sin(i*7);t.push(new l(Math.cos(o)*s,a,Math.sin(o)*s))}f(Mt(t,.17,(e,t)=>new l(-t.z,0,t.x).normalize().lerp(new l(t.x,0,t.z).normalize(),.35*Math.sin(e*Math.PI)),{vcut:!0,fold:.12,n:56}),u)}let h=new H;h.position.set(0,n-.05,.5700000000000001),e.add(h);for(let e of Pt(1.45))f(e,u,h);return{paperIn:s,paperOut:c,silk:u,bowGroup:h,gatherR:d,geos:a}}function Pt(e=1,t=.13){let n=[],r=new l(0,0,1);for(let i of[-1,1]){let a=[];for(let t=0;t<=18;t++){let n=t/18*Ot,r=i*(.23-.23*Math.cos(n))*e,o=(.11*Math.sin(n)+.05*(1-Math.cos(n)))*e,s=.06*Math.sin(n*.5)*(1-Math.cos(n))*.6*e;a.push(new l(r,o,s))}n.push(Mt(a,t*e,(e,t,n)=>r.clone().cross(n).normalize().lerp(r,.25+.15*Math.sin(e*Ot)),{n:64,fold:.16}))}let i=.08*e;return n.push(Mt([new l(0,i,-.02*e),new l(0,0,.06*e),new l(0,-i,-.02*e)],t*.85*e,()=>new l(1,0,0),{n:12,fold:.25})),n}var Ft=null;function It(){if(Ft)return Ft;let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,512,256);let n=me(77),r=(e,i,a,o,s,c)=>{t.strokeStyle=`#5b3a22`,t.lineWidth=s,t.lineCap=`round`,t.beginPath(),t.moveTo(e,i),t.lineTo(a,o),t.stroke();let l=Math.hypot(a-e,o-i),u=Math.floor(l/3.2),d=(a-e)/l,f=(o-i)/l;for(let r=0;r<u;r++){let a=r/u,o=e+d*l*a,s=i+f*l*a;for(let e of[-1,1]){let r=(16+n()*10)*(.55+.45*Math.sin(Math.PI*Math.min(1,a*1.1+.05)))*(c?.8:1),i=Math.atan2(f,d)+e*(.95+n()*.3)-.15*e,l=a>.72?(a-.72)/.28:0,u=26+n()*18,p=u+(70+n()*30-u)*l*.8;t.strokeStyle=`hsl(${128+n()*18-l*22}, ${34+n()*14}%, ${p*.42}%)`,t.lineWidth=2.4,t.beginPath(),t.moveTo(o,s),t.lineTo(o+Math.cos(i)*r,s+Math.sin(i)*r),t.stroke()}}if(c===0)for(let t=0;t<7;t++){let a=.18+t*.1+n()*.04,o=e+d*l*a,s=i+f*l*a,c=t%2?1:-1,u=Math.atan2(f,d)+c*(.55+n()*.2),p=l*(.42-.3*a)+18;r(o,s,o+Math.cos(u)*p,s+Math.sin(u)*p,2.2,1)}};return r(10,128,500,128,4,0),Ft=new k(e),Ft.colorSpace=L,Ft.anisotropy=4,Ft}function Lt(){let e=new M(1,.5,8,2),t=e.attributes.position,n=e.attributes.normal;for(let e=0;e<t.count;e++){let r=t.getX(e)+.5,i=t.getY(e),a=-.16*Math.sin(Math.PI*r)+.12*r*r*r;t.setXYZ(e,r,a+Math.abs(i)*.12,i),n.setXYZ(e,-.25*r,1,0)}return n.needsUpdate=!0,e}function Rt(e=`#ffffff`){return new O({map:It(),color:e,alphaTest:.42,side:2,roughness:.78,metalness:0})}function zt(){return new w({uniforms:{uTime:{value:0},uOn:{value:1},uPx:{value:1},uWave:{value:new S(0,0,0,-1e3)}},vertexShader:`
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
      }`,transparent:!0,blending:2,depthWrite:!1})}function Bt(e,{thick:t=.5,bulbs:n=40,seed:r=3}={}){let i=new H,a=new I(e),s=a.getLength(),c=me(r),u=Math.round(s/(t*.22)),d=new h(Lt(),Rt(`#dfe8d6`),u),p=new le,m=new j,g=new l,_=new l;for(let e=0;e<u;e++){let n=(e+c()*.5)/u;a.getPointAt(Math.min(1,n),g),a.getTangentAt(Math.min(1,n),_),p.position.copy(g).add(new l((c()-.5)*t*.4,(c()-.5)*t*.5,(c()-.5)*t*.4)),p.rotation.set(0,Math.atan2(-_.z,_.x)+(c()-.5)*2.4,0),p.rotateZ((c()-.5)*1.6),p.rotateX((c()-.5)*3);let r=t*(1+c()*.6);p.scale.set(r,r,r*.6),p.translateX(-r*.4),p.updateMatrix(),d.setMatrixAt(e,p.matrix),m.setHSL(.33+(c()-.5)*.03,.28,.5+c()*.3),d.setColorAt(e,m)}d.receiveShadow=!0,i.add(d);let v=new y(.06*t*2,8,6),b=new A({color:new j(`#ffd9a0`).multiplyScalar(2.2),toneMapped:!1}),x=new h(v,b,n),S=new Float32Array(n*4);for(let e=0;e<n;e++)a.getPointAt((e+.5)/n,g),g.add(new l((c()-.5)*t*.5,(c()-.3)*t*.4,t*.3)),p.position.copy(g),p.rotation.set(0,0,0),p.scale.setScalar(1),p.updateMatrix(),x.setMatrixAt(e,p.matrix),S.set([g.x,g.y,g.z,c()],e*4);i.add(x);let C=new R;C.setAttribute(`position`,new E(new Float32Array(n*3),3)),C.setAttribute(`aH`,new E(S,4)),C.boundingSphere=new fe(a.getPointAt(.5),s);let w=zt();i.add(new de(C,w));let T=new o(new f(new I(a.getSpacedPoints(80).map((e,n)=>e.clone().add(new l(0,-.12*t*Math.abs(Math.sin(n*.9)),t*.32)))),300,.04*t*2,5,!1),new P({color:`#d8b56a`,metalness:1,roughness:.22}));return i.add(T),{group:i,update(e){w.uniforms.uTime.value=e},setLights(e){w.uniforms.uOn.value=e,b.color.set(`#ffd9a0`).multiplyScalar(.25+1.95*e)},setPixelRatio(e){w.uniforms.uPx.value=e},wave(e,t){w.uniforms.uWave.value.set(e.x,e.y,e.z,t)}}}function Vt({x:e=0,z:t=0,H:n=16,R:r=5.4,seed:i=5,tier:a=`mid`}={}){let s=new H;s.position.set(e,0,t);let c=me(i),u=[],d=2.2,p=e=>r*Math.max(0,1-(e-d)/(n-d))**.92+.25,m=new O({color:`#4a3020`,roughness:.9}),_=new o(new B(.22,.42,n-2.2,10),m);_.position.y=(n-2.2)/2;let v=new O({color:`#0f2218`,roughness:1}),b=new o(new re(r*.78,n-d-.6,24,1,!0),v);b.position.y=d+(n-d-.6)/2-.3,s.add(_,b),u.push(_.geometry,b.geometry,m,v);let x=a===`low`?24:32,S=a===`low`?11:14,C=x*S*2,w=Lt(),T=Rt(),D=new h(w,T,C),k=new le,ee=new j,te=0;for(let e=0;e<x;e++){let t=d+e/(x-1)*(n-d-1),i=p(t),a=Math.max(5,Math.round(S*Math.min(1,i/r+.35)));for(let n=0;n<S;n++)for(let o of[0,1]){if(n>=a){k.scale.setScalar(0),k.updateMatrix(),D.setMatrixAt(te++,k.matrix);continue}let s=n/a*Math.PI*2+e*.61+(c()-.5)*.3,l=i*(.85+c()*.3)+.4;k.position.set(Math.cos(s)*.15,t+(c()-.5)*.25,Math.sin(s)*.15),k.rotation.set(0,-s,0),k.rotateZ(-.12-.25*(1-i/r)+(c()-.5)*.12),k.rotateX(o?Math.PI/2+(c()-.5)*.3:(c()-.5)*.25),k.scale.set(l,1,l*(.5+c()*.15)),k.updateMatrix(),D.setMatrixAt(te,k.matrix),ee.setHSL(.33+(c()-.5)*.03,.25+c()*.12,.55+c()*.25),D.setColorAt(te++,ee)}}D.instanceMatrix.needsUpdate=!0,D.castShadow=!1,D.receiveShadow=!0,s.add(D),u.push(w,T);let M=(e,t,n=.82)=>new l(Math.cos(t)*p(e)*n,e,Math.sin(t)*p(e)*n),N=a===`low`?48:70,F=new y(1,20,14),L=new P({color:`#ffffff`,metalness:.85,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.4}),ie=new h(F,L,N),ae=[`#7a1526`,`#c9a35e`,`#e8d6b0`,`#8a2a42`,`#b8863b`,`#24433a`].map(e=>new j(e));for(let e=0;e<N;e++){let t=M(2.8000000000000003+c()*(n-d-2.6),e*2.39996+c()*.5,.86+c()*.08);k.position.copy(t),k.rotation.set(0,0,0),k.scale.setScalar(.24+c()*.14),k.updateMatrix(),ie.setMatrixAt(e,k.matrix),ie.setColorAt(e,ae[e%ae.length])}s.add(ie),u.push(F,L);let oe=a===`low`?110:160,se=new y(.07,8,6),z=new A({color:new j(`#ffd9a0`).multiplyScalar(2.2),toneMapped:!1}),ce=new h(se,z,oe),pe=new Float32Array(oe*4);for(let e=0;e<oe;e++){let t=(e+.5)/oe,r=M(2.5+t*(n-d-1.6),t*Math.PI*2*9+c()*.25,.9+c()*.06);k.position.copy(r),k.scale.setScalar(1),k.updateMatrix(),ce.setMatrixAt(e,k.matrix),pe.set([r.x,r.y,r.z,c()],e*4)}s.add(ce);let V=new R;V.setAttribute(`position`,new E(new Float32Array(oe*3),3)),V.setAttribute(`aH`,new E(pe,4)),V.boundingSphere=new fe(new l(0,n/2,0),n);let U=zt(),he=new de(V,U);s.add(he),u.push(se,z,V,U);let ge=[];for(let e=0;e<=260;e++){let t=e/260,r=3+t*(n-d-3.2),i=t*Math.PI*2*4.5+1.2,a=M(r,i,.93);a.y-=.35*Math.abs(Math.sin(i*2.5)),ge.push(a)}let _e=new P({color:`#d8b56a`,metalness:1,roughness:.22}),ve=new o(new f(new I(ge),700,.045,5,!1),_e);s.add(ve),u.push(ve.geometry,_e);let W=new ue;for(let e=0;e<10;e++){let t=Math.PI/2+e*Math.PI/5,n=e%2?.4:1;e?W.lineTo(Math.cos(t)*n,Math.sin(t)*n):W.moveTo(Math.cos(t)*n,Math.sin(t)*n)}let ye=new g(W,{depth:.16,bevelEnabled:!0,bevelThickness:.07,bevelSize:.05,bevelSegments:3});ye.center();let G=new P({color:`#f1d08a`,metalness:.6,roughness:.25,emissive:`#ffd27a`,emissiveIntensity:1.6}),be=new o(ye,G);be.position.y=n+.35,be.scale.setScalar(.85),s.add(be),u.push(ye,G);let xe=new P({color:`#c6a66b`,metalness:.25,roughness:.38,sheen:1,sheenColor:`#fff1d6`,side:2});for(let[e,t,n,r,i]of[[3.4,3.2,2,1.6,`#7a1f33`],[5.2,.9,1.6,1.2,`#efe3c8`],[1.3,4.7,1.5,2,`#24433a`],[4.7,4.9,1.2,.9,`#c9a35e`],[-1.6,4.4,1.3,1.1,`#efe3c8`]]){let a=new O({color:i,roughness:.55}),c=new H;c.position.set(e,0,t),c.rotation.y=e*.35;let l=new o(new ne(n,r,n),a);l.position.y=r/2;let d=new o(new ne(n+.03,r+.03,.2),xe);d.position.y=r/2;let f=new o(new ne(.2,r+.03,n+.03),xe);f.position.y=r/2;let p=new H;for(let e of Pt(n*.9,.16))p.add(new o(e,xe)),u.push(e);p.position.set(0,r+.05,.05),p.rotation.x=-1.2;for(let e of[l,d,f])e.castShadow=e.receiveShadow=!0;c.add(l,d,f,p),s.add(c),u.push(l.geometry,d.geometry,f.geometry,a)}return u.push(xe),{group:s,lightSpot:new l(e+2.5,8,t+3),update(e){U.uniforms.uTime.value=e},setLights(e){U.uniforms.uOn.value=e,z.color.set(`#ffd9a0`).multiplyScalar(.25+1.95*e),G.emissiveIntensity=.3+1.5*e},setPixelRatio(e){U.uniforms.uPx.value=e},wave(e){U.uniforms.uWave.value.set(0,0,0,e)},dispose(){for(let e of u)e.dispose()}}}function Ht({r:e=1.2,seed:t=9}={}){let n=new H,r=me(t),i=new h(Lt(),Rt(`#e8f0e0`),120),a=new le,s=new j;for(let t=0;t<120;t++){let n=t/120*Math.PI*2+r()*.1,o=e+(r()-.5)*.25;a.position.set(Math.cos(n)*o,Math.sin(n)*o,(r()-.5)*.2),a.rotation.set(0,0,n+Math.PI/2+(r()-.5)*.8),a.rotateX(Math.PI/2+(r()-.5)*.9),a.scale.set(.9+r()*.4,1,.45),a.translateX(-.45),a.updateMatrix(),i.setMatrixAt(t,a.matrix),s.setHSL(.33,.3,.55+r()*.25),i.setColorAt(t,s)}n.add(i);let c=new P({color:`#7a1526`,roughness:.5,sheen:1,sheenColor:`#e06a7a`,sheenRoughness:.4}),l=new m(.32,.09,10,24);for(let t of[-1,1]){let r=new o(l,c);r.position.set(t*.32,-e+.05,.25),r.scale.set(1,.6,1),r.rotation.set(0,t*.4,t*.3),n.add(r);let i=new o(new ne(.16,.9,.03),c);i.position.set(t*.18,-e-.45,.24),i.rotation.z=t*.22,n.add(i)}let u=new P({color:`#d8b56a`,metalness:1,roughness:.2});for(let t=0;t<12;t++){let i=t/12*Math.PI*2+.3,a=new o(new y(.11+r()*.05,14,10),t%3?u:c);a.position.set(Math.cos(i)*e,Math.sin(i)*e,.22),n.add(a)}return n}var Ut=new Map,Wt=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff;function Gt(e,t,n){let r=Wt(n),i=[];for(let n=0;n<=6;n++){let a=n/6;i.push(new l(Math.sin(a*2.2)*t+(r()-.5)*.04,-.6+a*(e+.6),Math.cos(a*1.7)*t*.4-t*.4))}return new I(i)}function Kt(e,t,n,r=1){let i=e.clone();return i.applyMatrix4(new v().compose(t,n,new l(r,r,r))),i}function qt(e){let t=Wt(e.length*977+11),n=[],r=[],i,a;if(e===`eucalyptus`){a=3.2,i=Gt(a,.18,3);let e=new ce(.12,14);{let t=e.attributes.position;for(let e=0;e<t.count;e++)t.setZ(e,.35*(t.getX(e)**2+t.getY(e)**2)/.12);e.computeVertexNormals()}for(let r=0;r<18;r++){let a=.32+r/18*.66,o=i.getPointAt(a),s=.6+.35*(1-a)+t()*.12;for(let t of[-1,1]){let i=new V().setFromEuler(new F(0,r*1.57,.5*t));n.push(Kt(e,o.clone().add(new l(.1*t*s,.04,0).applyQuaternion(new V().setFromEuler(new F(0,r*1.57,0)))),i,s))}}}else if(e===`pine`&&Y.off){a=2.8,i=Gt(a,.12,5);let e=new M(.9,.42,4,1);e.translate(.45,0,0);for(let t=0;t<9;t++){let r=.42+t/9*.56,a=i.getPointAt(r),o=t*2.39996;for(let t of[0,1]){let i=new V().setFromEuler(new F(t?Math.PI/2:.2,o,.35+.3*(1-r)));n.push(Kt(e,a,i,.7+.5*(1-r)))}}}else if(e===`pine`){a=2.8,i=Gt(a,.12,5);let e=new re(.018,.34,4);for(let t=0;t<120;t++){let r=.3+t/120*.7,a=i.getPointAt(r),o=t*2.39996,s=new V().setFromEuler(new F(Math.cos(o)*1.1,0,Math.sin(o)*1.1-.3));n.push(Kt(e,a.clone().add(new l(Math.cos(o)*.12,.05,Math.sin(o)*.12)),s,.8+.4*(1-r)))}}else if(e===`gypsophila`){a=3,i=Gt(a,.1,13);let e=new y(.026,6,4),o=[];for(let n=0;n<9;n++){let a=.5+n/9*.48,s=i.getPointAt(a),c=n*2.39996,u=.35+t()*.3,d=s.clone().add(new l(Math.cos(c)*u*.8,u*.7,Math.sin(c)*u*.8)),p=s.clone().lerp(d,.5).add(new l(0,.06,0));o.push(new f(new I([s,p,d]),6,.008,4,!1));for(let n=0;n<16;n++){let n=d.clone().add(new l((t()-.5)*.22,(t()-.3)*.16,(t()-.5)*.22));r.push(Kt(e,n,new V,.7+t()*.6))}}n.push(...o)}else{a=2.6,i=Gt(a,.22,9);let e=new ce(.16,8);e.scale(1,1.9,1);let o=new y(.07,8,6);for(let a=0;a<9;a++){let s=.4+a/9*.58,c=i.getPointAt(s),u=a*2.1;n.push(Kt(e,c.clone().add(new l(Math.cos(u)*.18,.08,Math.sin(u)*.18)),new V().setFromEuler(new F(.7,u,.5)),.9));for(let e=0;e<5;e++){let n=u+.9+e*1.25;r.push(Kt(o,c.clone().add(new l(Math.cos(n)*.1,.1+e%2*.06,Math.sin(n)*.1)),new V,.85+t()*.3))}}}let o=new f(i,48,.028,6,!1),s={eucalyptus:Y.off?`#7d978a`:`#8fae9e`,pine:`#2f5a43`,ilex:`#2c4a33`,gypsophila:`#6d8a58`}[e];return{stem:o,leaves:K(n),berries:r.length?K(r):null,color:s,topY:a}}function Jt(e,t,n,r=!1){Ut.has(e)||Ut.set(e,qt(e));let i=Ut.get(e),a={eucalyptus:.7,pine:.6,ilex:.32,gypsophila:.8}[e],s=(e,i=.14,o=a)=>X(new O({color:e,roughness:o,side:2}),{mode:`world`,cell:.1,body:i,ink:1.15,cellK:.8,code:!r,rim:.2,sparse:.02,wind:t,energy:n,real:r}),c=Y.off&&e===`pine`?X(new O({map:It(),alphaTest:.42,side:2,roughness:.78}),{wind:t,real:r}):s(i.color),l=[s(`#55703f`,.18,.6),c],u=new H,d=(e,t)=>{let n=new o(e,t);n.castShadow=n.receiveShadow=!0,u.add(n)};return d(i.stem,l[0]),d(i.leaves,l[1]),i.berries&&(l.push(e===`gypsophila`?s(`#f4f1ea`,.2,.85):s(`#9c1c2c`,.2,.22)),d(i.berries,l[2])),{group:u,mats:l,topY:i.topY,dispose:()=>l.forEach(e=>e.dispose())}}var Yt={elegant:{name:`Elegant`,dome:.18,spread:.95,lean:.85,vary:.12,loose:.05,green:1.05},romantic:{name:`Romantic`,dome:.42,spread:.82,lean:1,vary:.08,loose:.08,green:1},wild:{name:`Wild Garden`,dome:.25,spread:1.3,lean:1.25,vary:.5,loose:.38,green:1.18},winter:{name:`Winter Luxury`,dome:.32,spread:1,lean:1.05,vary:.15,loose:.1,green:1.15}},Xt=[{id:`burgundy`,name:`burgundy`,outer:`#722d40`,inner:`#f8f2e7`},{id:`ivory`,name:`ivory`,outer:`#f8f2e7`,inner:`#e8d8b7`},{id:`kraft`,name:`kraft`,outer:`#a57a4c`,inner:`#efe3c8`},{id:`pine`,name:`pine`,outer:`#29483b`,inner:`#f8f2e7`},{id:`blush`,name:`blush`,outer:`#c99391`,inner:`#f8f2e7`}],Zt=[{id:`champagne`,name:`champagne`,hex:`#c6a66b`},{id:`burgundy`,name:`burgundy`,hex:`#722d40`},{id:`ivory`,name:`ivory`,hex:`#f8f2e7`},{id:`pine`,name:`pine`,hex:`#29483b`},{id:`rose`,name:`dusty rose`,hex:`#c99391`}],Qt={style:`winter`,wrap:`pine`,ribbon:`champagne`,items:[{kind:`flower`,id:`casablanca`,tint:`natural`,count:5,size:1.18,open:1},{kind:`flower`,id:`rose-ivory`,tint:`natural`,count:7,size:1.2,open:1},{kind:`flower`,id:`rose-apricot`,tint:`natural`,count:5,size:1.15,open:1},{kind:`flower`,id:`hibiscus-blush`,tint:`natural`,count:3,size:1.1,open:1},{kind:`green`,id:`eucalyptus`,count:5},{kind:`green`,id:`pine`,count:3},{kind:`green`,id:`gypsophila`,count:1}]},$t={tilt:1.3,yaw:.55,scale:.74},en=new l,tn=1.55,nn=2.39996,rn=2.1,an=e=>e.kind===`green`?2:ht(e.id).kind===`lily`?0:1,on=e=>(e.kind===`green`?.5:{lily:.72,hibiscus:.6,rose:.44}[ht(e.id).kind])*(e.size||1),sn=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return(t>>>0)%1e4/1e4};function cn(e,t,{compact:n=!1}={}){let r=Yt[t]||Yt.winter,i=n?{...r,spread:r.spread*.72,lean:1,dome:0}:r,a=e.filter(e=>e.role<2).sort((e,t)=>e.role-t.role||t.r-e.r),o=e.filter(e=>e.role===2),s=Math.max(1,a.length),c=(.75+.3*Math.sqrt(s))*i.spread,l=new Map;a.forEach((e,t)=>{let r=sn(e.key)-.5,a=sn(e.key+`k`)-.5,o=c*Math.sqrt((t+.5)/s)*(1+r*i.loose),u=t*nn+a*i.loose*1.5,d=n?2.35+.45*(1-(o/c)**2)+(e.role===0?.15:0)+r*.12:2-i.dome*(o/c)**2*1.9+(e.role===0?.25:-.05)+r*i.vary*1.6;l.set(e.key,{x:Math.cos(u)*o,z:Math.sin(u)*o,y:d,r:e.r})}),o.forEach((e,t)=>{let r=sn(e.key)-.5,a=t/Math.max(1,o.length)*Math.PI*2+.4+r*.5;if(Y.off){let e=Math.PI/2-.3,t=Math.atan2(Math.sin(a-e),Math.cos(a-e));Math.abs(t)<.62&&(a=e+(t<0?-.62:.62))}let s=c*i.green*(1+r*.15)+.25;l.set(e.key,{x:Math.cos(a)*s,z:Math.sin(a)*s,y:n?1.95+r*.2:1.4-i.dome*.7+r*i.vary,r:e.r})});let u=[...l.values()];for(let e=0;e<16;e++)for(let e=0;e<u.length;e++)for(let t=e+1;t<u.length;t++){let n=u[t].x-u[e].x,r=u[t].z-u[e].z,i=(u[t].y-u[e].y)*.6,a=Math.hypot(n,r,i)||.001,o=(u[e].r+u[t].r)*.78;if(a<o){let i=(o-a)/a*.5;u[e].x-=n*i,u[e].z-=r*i,u[t].x+=n*i,u[t].z+=r*i}}let d=new Map;for(let[e,t]of l){let n=Math.hypot(t.x,t.z),r=Math.min(1.2,Math.atan2(n,Math.max(.6,t.y))*i.lean);d.set(e,{az:Math.atan2(t.z,t.x),tilt:r,dist:Math.hypot(n,t.y)})}return{poses:d,R:c}}var ln=class{constructor(e,t){if(this.renderer=e,this.group=new H,this.group.position.copy(t),this.group.scale.setScalar(tn),this.spot=t.clone(),this.lying=Y.off,this.viewPoint=new l(t.x+1.5,t.y+6,t.z+20),this.lying){this.group.rotation.set(-$t.tilt,Math.PI+$t.yaw,0,`YXZ`),this.group.scale.setScalar(tn*$t.scale);let e=3.7*(tn*$t.scale)*Math.sin($t.tilt);this.group.position.set(t.x-Math.sin($t.yaw)*e,t.y+1,t.z-Math.cos($t.yaw)*e)}this.instant=!1,this.stems=new Map,this.queue=[],this.state={items:[],style:`winter`,wrap:`burgundy`,ribbon:`champagne`},this.wind=ze(new l(t.x,t.y+rn*tn,t.z),3*tn,4.2),this.wind.uWindAmt.value=.022,this.energy={value:1},this._buildWrap(),this.R=1}set(e){let t=this.state;this.state=JSON.parse(JSON.stringify(e));let n=new Map;for(let e of this.state.items)for(let t=0;t<(e.count||0);t++)n.set(`${e.key}#${t}`,e);for(let[e,t]of this.stems){let r=n.get(e);(!r||r.id!==t.item.id||r.tint!==t.item.tint||Math.abs((r.open??1)-(t.item.open??1))>.001||Math.abs((r.size??1)-(t.item.size??1))>.001)&&this._remove(e)}this.queue=this.queue.filter(e=>n.has(e.key)&&!this.stems.has(e.key));for(let[e,t]of n)!this.stems.has(e)&&!this.queue.some(t=>t.key===e)&&this.queue.push({key:e,item:t});this._recompose(),t.wrap!==this.state.wrap&&(this._tweenColor(this.paperOut,this._wrap().outer),this._tweenColor(this.paperIn,this._wrap().inner)),t.ribbon!==this.state.ribbon&&this._tweenColor(this.silk,this._ribbon().hex),ge.fromTo(this.energy,{value:2.4},{value:1,duration:2,ease:`sine.out`,overwrite:!0})}_wrap(){return Xt.find(e=>e.id===this.state.wrap)||Xt[0]}_ribbon(){return Zt.find(e=>e.id===this.state.ribbon)||Zt[0]}_tweenColor(e,t){let n=new j(t);ge.to(e.color,{r:n.r,g:n.g,b:n.b,duration:.6,ease:`sine.inOut`})}update(){var e;if(this.lying&&this._placeCard(),this._finish){let e=this._finish;this._finish=null,e();return}let t=this.queue.shift();if(!t)return;let n=t.item,r,i,a,o,s=Math.floor(sn(t.key+`s`)*997)+3;if(n.kind===`green`){let e=Jt(n.id,this.wind,this.energy,!0);r=e.group,i=e.mats,a=e.topY,o=e.dispose}else{let e=xt(this.renderer,n.id,this.wind,St(n.tint),this.energy,`high`,!0,s,n.open??1);e.setOpen(n.open??1),this._finish=e.finish||null,r=e.instance(),i=e.mats,a=ht(n.id).kind===`lily`?e.topY-.75:e.topY-.1,o=e.dispose,r.scale.setScalar((n.size||1)*.9)}let c=new H,l=new H;c.position.y=rn,c.add(l),l.add(r),r.traverse(e=>e.castShadow=!1),r.rotation.y=sn(t.key)*Math.PI*2;let u={key:t.key,item:n,piv:c,tilt:l,body:r,mats:i,topY:a*(n.kind===`green`?1:(n.size||1)*.9),dispose:o,reveal:{v:0}};this.stems.set(t.key,u),this.group.add(c);let d=(e=this.poses)==null?void 0:e.get(t.key);d&&this._pose(u,d,0),this.instant?(u.reveal.v=1,this._setReveal(u,1),this.queue.length||this._recompose(0)):(this._setReveal(u,0),ge.to(u.reveal,{v:1,duration:1.3,ease:`sine.out`,onUpdate:()=>this._setReveal(u,u.reveal.v)}),this.queue.length||this._recompose())}_remove(e){let t=this.stems.get(e);t&&(this.stems.delete(e),ge.to(t.reveal,{v:0,duration:.55,ease:`sine.in`,onUpdate:()=>this._setReveal(t,t.reveal.v),onComplete:()=>{this.group.remove(t.piv),t.dispose()}}))}_setReveal(e,t){for(let n of e.mats)n.userData.ascii.uAAmt.value=t}_recompose(e=.9){let t=[];for(let e of this.state.items)for(let n=0;n<(e.count||0);n++)t.push({key:`${e.key}#${n}`,role:an(e),r:on(e)});let{poses:n,R:r}=cn(t,this.state.style,{compact:this.lying});this.poses=n,this.R=r;for(let[t,r]of this.stems){let i=n.get(t);i&&this._pose(r,i,e)}let i=Math.max(.8,Math.min(1.6,r/1.6));e<=0?this.wrapGroup.scale.set(i,1,i):ge.to(this.wrapGroup.scale,{x:i,z:i,y:1,duration:e,ease:`power3.inOut`});let a=Y.off?+i+.14:1.5*i+.22,o=.3,s=Math.sin(o)*a,c=Math.cos(o)*a;if(this.bowGroup){let t=(this.gatherR+.12)*i;e<=0?this.bowGroup.position.z=t:ge.to(this.bowGroup.position,{z:t,duration:e,ease:`power3.inOut`})}e<=0?this.card.position.set(s,rn+(Y.off?.56:.62),c):ge.to(this.card.position,{x:s,y:rn+(Y.off?.56:.62),z:c,duration:e,ease:`power3.inOut`}),this.lying&&(e<=0?this._rest(0):ge.delayedCall(e+.05,()=>this._rest(.5)))}_placeCard(){let e=this.group.scale.x,t=en.set(this.spot.x-1.9,this.spot.y+.4*e,this.spot.z+3.2);this.group.updateMatrixWorld(),this.card.position.copy(this.group.worldToLocal(t.clone())),this.card.lookAt(this.viewPoint),this.card.rotateX(-.35),this.cardPick&&(this.cardPick.visible=!1)}_rest(e){this.group.updateMatrixWorld(!0);let t=new z().setFromObject(this.wrapGroup,!0).min.y,n=this.group.scale.x,r=new l;for(let e of this.stems.values()){var i;let a=(i=this.poses)==null?void 0:i.get(e.key);if(!a)continue;let o=(e.item.kind===`green`?.3:on(e.item))*n;r.set(0,a.dist-.3,0),e.tilt.localToWorld(r),t=Math.min(t,r.y-o*.8)}let a=this.group.position.y+(this.spot.y+.03-t);e<=0?this.group.position.y=a:ge.to(this.group.position,{y:a,duration:e,ease:`sine.inOut`,overwrite:`auto`})}_pose(e,t,n){let r=t.dist-e.topY,i={az:-t.az,tilt:-t.tilt,y:r};n<=0?(e.piv.rotation.y=i.az,e.tilt.rotation.z=i.tilt,e.body.position.y=i.y):(ge.to(e.piv.rotation,{y:i.az,duration:n,ease:`power3.inOut`,overwrite:`auto`}),ge.to(e.tilt.rotation,{z:i.tilt,duration:n,ease:`power3.inOut`,overwrite:`auto`}),ge.to(e.body.position,{y:i.y,duration:n,ease:`power3.inOut`,overwrite:`auto`}))}_buildWrap(){let e=this.wrapGroup=new H;if(this.group.add(e),this.geos=[],Y.off){let t=Nt(this.group,e,rn,this._wrap(),this._ribbon().hex);Object.assign(this,{paperIn:t.paperIn,paperOut:t.paperOut,silk:t.silk,bowGroup:t.bowGroup,gatherR:t.gatherR}),this.geos.push(...t.geos)}else{let t=(t,n,r)=>{let i=new C(t.map(([e,t])=>new U(e,t)),96),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getY(e),i=a.getZ(e),o=Math.atan2(i,t),s=Math.min(1,Math.max(0,(n-rn*.4)/(rn*.9))),c=1+(.06*Math.sin(o*7+r*3)+.03*Math.sin(o*17+n*2))*s;a.setXYZ(e,t*c,n+.08*Math.sin(o*5+r)*s*s,i*c)}i.computeVertexNormals();let s=X(new P({color:`#ffffff`,roughness:.8,sheen:.12,sheenRoughness:.7,sheenColor:`#ffffff`,side:2}),{mode:`uv`,scale:[56/.56/n,9/n],body:.1,sparse:.08,cellK:1,wind:this.wind,real:!0}),c=new o(i,s);return c.castShadow=c.receiveShadow=!0,e.add(c),this.geos.push(i),s};this.paperIn=t([[.24,.05],[.45,rn*.55],[.62,rn],[1.15,2.75],[1.6,3.1]],5.5,.3),this.paperOut=t([[.3,0],[.52,rn*.55],[.7,2.0500000000000003],[1.1,2.52],[1.42,2.8]],5,1.7),this.paperIn.color.set(this._wrap().inner),this.paperOut.color.set(this._wrap().outer),this.silk=X(new P({color:this._ribbon().hex,roughness:.32,metalness:.15,sheen:1,sheenRoughness:.3,sheenColor:`#fff1d6`}),{mode:`world`,cell:.08,body:.14,sparse:.04,real:!0});let n=(e,t,n,r,i=0,a=0,s=0)=>{let c=new o(e,this.silk);c.position.set(t,n,r),c.rotation.set(i,a,s),c.castShadow=!0,this.group.add(c),this.geos.push(e)};n(new m(.76,.085,8,40),0,1.98,0,Math.PI/2),n(new m(.3,.066,8,24),.5,2.02,.66,.2,.6,.9),n(new m(.3,.066,8,24),-.04,2.02,.86,.2,-.6,-.9),n(new ne(.15,1.2,.03),.32,1.35,.78,0,.3,.25),n(new ne(.15,1,.03),.04,1.4000000000000001,.86,0,-.2,-.2)}this.cardCanvas=document.createElement(`canvas`),this.cardCanvas.width=1024,this.cardCanvas.height=704,this.cardTex=new k(this.cardCanvas),this.cardTex.colorSpace=L,this.cardTex.anisotropy=8,this.cardM=X(new O({color:`#f3ead8`,roughness:.92}),{mode:`world`,cell:.05,body:.16,sparse:.05,real:!0}),this.cardFace=X(new O({map:this.cardTex,roughness:.8}),{mode:`uv`,scale:[40,18],body:.16,sparse:.05,real:!0});let t=new H;t.position.set(.62,2.72,1.98),t.rotation.set(-.14,.3,.03,`YXZ`);let n=new o(new ne(1.34,.92,.025),this.cardM),r=new o(new M(1.3,.89),this.cardFace);r.position.z=.014,this.pickM=X(new P({color:`#d9b26a`,roughness:.25,metalness:.9}),{mode:`world`,cell:.05,body:.16,real:!0});let i=new o(new B(.014,.01,1.3),this.pickM);i.position.set(0,-.95,-.22),i.rotation.x=.33,Y.off&&(i.position.set(0,-.62,-.5),i.rotation.x=.95),n.castShadow=!0,t.add(n,r,i),this.cardPick=i,this.geos.push(i.geometry),this.group.add(t),this.card=t,this.geos.push(n.geometry,r.geometry),this.fixedMats=[this.paperIn,this.paperOut,this.silk,this.cardM,this.cardFace,this.pickM],this.setCard(`Sila`)}setCard(e){var t;let n=(e||``).trim()||`Sila`;this.cardName=n;let r=()=>{let e=this.cardCanvas.getContext(`2d`),t=e.canvas.width,r=e.canvas.height;e.fillStyle=`#efe5d0`,e.fillRect(0,0,t,r);for(let n=0;n<2200;n++)e.fillStyle=`rgba(120,90,50,${.02+n*7919%13/600})`,e.fillRect(n*7919%t,n*104729%r,2,2);e.strokeStyle=`#b8955a`,e.lineWidth=5,e.strokeRect(34,34,t-68,r-68),e.lineWidth=1.5,e.strokeRect(50,50,t-100,r-100),e.fillStyle=`#4c0f22`,e.textAlign=`center`,e.textBaseline=`middle`;let i=178;e.font=`italic 300 ${i}px "Cormorant Garamond", Georgia, serif`;let a=`Für ${n}`;for(;e.measureText(a).width>t-180&&i>60;)e.font=`italic 300 ${i-=6}px "Cormorant Garamond", Georgia, serif`;e.strokeStyle=e.fillStyle,e.lineWidth=4,e.lineJoin=`round`,e.strokeText(a,t/2,r/2-10),e.fillText(a,t/2,r/2-10),e.strokeStyle=`#b8955a`,e.lineWidth=3,e.beginPath(),e.moveTo(t/2-150,r/2+95),e.bezierCurveTo(t/2-60,r/2+70,t/2+60,r/2+120,t/2+150,r/2+95),e.stroke(),this.cardTex.needsUpdate=!0};r(),(t=document.fonts)==null||t.load(`italic 300 178px "Cormorant Garamond"`).then(()=>this.cardName===n&&r(),()=>{})}setWrapReveal(e){for(let t of this.fixedMats)t.userData.ascii.uAAmt.value=e}bounds(){this.group.updateMatrixWorld(!0);let e=new z().setFromObject(this.wrapGroup);if(this.lying)return e.union(new z().setFromObject(this.group));let t=new z(new l(-(this.R+.6),0,-(this.R+.6)),new l(this.R+.6,5.4,this.R+.6));return e.union(t.applyMatrix4(this.group.matrixWorld))}get stemCount(){return this.stems.size+this.queue.length}dispose(e){e==null||e.remove(this.group);for(let e of this.stems.values())e.dispose();for(let e of this.geos)e.dispose();for(let e of this.fixedMats)e.dispose();this.cardTex.dispose()}},un=`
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
}`,dn=`
float stroke(float d, float halfWidth, float footprint) {
  float px = max(footprint, 0.0001);
  return clamp((halfWidth + 0.5 * px - abs(d)) / px, 0.0, min(1.0, 2.0 * halfWidth / px));
}`,fn={boucle:{rough:1,sheen:1,sheenRough:.55,glsl:`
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
    h = 0.05 * bump;`},wood:{rough:.46,clear:.38,clearRough:.31,helpers:dn+`
    float scratch(vec2 p, vec2 start, vec2 delta, float w) {
      vec2 q = p - start;
      float t = dot(q, delta) / dot(delta, delta);
      float taper = max(0.0, 4.0 * t * (1.0 - t));
      float d = dot(q, normalize(vec2(-delta.y, delta.x))) + 0.014 * taper;
      return stroke(d, w * taper, fwidth(d));
    }`,glsl:`
    vec3 timber = uK.y > 0.5 ? Po.yxz : Po;
    float along = timber.x, across = timber.z, depth = timber.y;
    float board = 0.0, joint = 0.0, knot = 0.0, wear = 0.0, cut = 0.0, mark = 0.0;
    if (uK.x > 0.5) {
      vec2 p = Po.xz;
      vec3 joints = across - vec3(-1.48, 0.14, 1.42);
      board = dot(step(vec3(0.0), joints), vec3(1.0));
      float seam = min(abs(joints.x), min(abs(joints.y), abs(joints.z)));
      joint = stroke(seam, 0.009, fwidth(across));
      // The grain deflects around a small branch. The darker heart and its first ring
      // sit flush with the surrounding wood, under the same varnish.
      vec2 k = (p - vec2(-3.02, 2.62)) * vec2(0.63, 1.25);
      k.y += 0.16 * k.x + 0.032 * (nz(p * 7.0) - 0.5);
      float kr = length(k);
      across -= (k.y / max(kr, 0.08)) * (1.0 - smoothstep(0.0, 0.60, kr)) * 0.118;
      float ringFade = 1.0 - smoothstep(0.009, 0.022, fwidth(kr));
      knot = (1.0 - smoothstep(0.047, 0.122, kr)) * (0.76 + 0.18 * ringFade * cos(kr * 157.0))
           + 0.46 * stroke(kr - 0.103, 0.009, fwidth(kr));
      // A few paired scratches from sliding things across the top. Lighter wood shows
      // through where they break the finish. One shallow cup print has almost worn off.
      float face = smoothstep(0.56, 0.94, Nw.y);
      cut = face * max(
        max(scratch(p, vec2(-4.84, 2.62), vec2(1.07, -0.44), 0.010),
            scratch(p, vec2(-4.63, 2.46), vec2(0.62, -0.26), 0.005)),
        max(scratch(p, vec2(-0.77, 2.74), vec2(1.33, -0.31), 0.008),
            scratch(p, vec2(1.46, 1.96), vec2(0.37, 0.55), 0.006)));
      vec2 cup = p - vec2(-2.51, 0.87);
      float ring = length(cup) - 0.368;
      mark = face * stroke(ring, 0.021, fwidth(ring)) * smoothstep(0.28, 0.68, nz(p * 4.5));
      float rim = min(5.5 - abs(along), 3.0 - abs(p.y));
      wear = (1.0 - smoothstep(0.01, 0.19, rim)) * smoothstep(0.09, 0.25, depth)
           * (0.35 + 0.65 * nz(p * 3.7));
      across -= 1.5 * board - 2.25;
      along += board * 9.2;
      across += 0.74 * mod(board, 2.0) - 0.26;
      alb *= vec3(1.04, 1.0, 0.97) + vec3(0.18, 0.23, 0.24) * (hash(vec2(board, 4.0)) - 0.5);
    } else {
      along += dot(Pw - Po, vec3(0.57, 0.31, 0.16));
    }
    // Annual growth rings cut at a shallow angle, broader where the saw grazes
    // the heart. Uneven growth and open pores break up the long curved lines.
    float drift = nz(vec2(along * 0.36, across * 0.76)) - 0.5;
    float core = across + drift * 0.17 + (0.11 + 0.043 * board) * sin(0.49 * along + 2.7 * board);
    float radius = length(vec2(core, 1.68 + depth + 0.037 * along));
    float phase = radius * 11.6 + drift * 1.4 + 0.20 * nz(vec2(along, across * 4.0));
    float visible = 1.0 - smoothstep(0.17, 0.58, fwidth(phase));
    float latewood = 0.5 + 0.5 * cos(TAU * phase);
    latewood = mix(0.31, latewood * latewood * latewood, visible);
    vec2 grain = vec2(along, core + depth * 0.8);
    float streak = nz(grain * vec2(0.79, 24.0));
    float pore = smoothstep(0.56, 0.95, nz(grain * vec2(6.7, 62.0)));
    float ray = smoothstep(0.67, 0.91, nz(grain * vec2(4.3, 35.0) + 11.8));
    alb *= 0.91 + 0.24 * drift + 0.32 * streak - 0.26 * latewood - 0.38 * pore + 0.23 * ray;
    alb *= 1.0 - 0.68 * joint - 0.55 * knot;
    alb = mix(alb, vec3(0.74, 0.49, 0.26), 0.23 * wear + 0.13 * mark + 0.69 * cut);
    h = 0.003 * (streak - latewood - pore) - 0.003 * joint - 0.004 * cut;
    rgh = 0.91 + 0.12 * streak + 0.12 * pore + 0.14 * drift + 0.21 * mark + 0.63 * cut + 0.42 * joint;`},brass:{rough:.3,metal:1,glsl:`
    alb *= 0.85 + 0.25 * tri(Po, Nw, 3.0);
    rgh = 0.75 + 0.6 * tri(Po, Nw, 11.0);`},gloss:{rough:.2,clear:.7,clearRough:.08,glsl:``},shade:{rough:1,glsl:`
    float weave = nz(UV * vec2(260.0, 80.0));
    alb *= 0.9 + 0.15 * weave;
    emit = uEmit * (gl_FrontFacing ? 0.32 : 0.9) * (0.92 + 0.1 * weave + 0.6 * smoothstep(0.8, 1.0, abs(UV.y - 0.5) * 2.0));`},bulb:{rough:.3,glsl:`
    alb *= 0.0;
    emit = uEmit;`},paint:{rough:.85,glsl:`
    vec2 p = abs(Nw.x) > 0.5 ? Pw.zy : Pw.xy;
    float wash = nz(p * vec2(0.48, 0.23)) - 0.5;
    float plaster = nz(p * 2.7 + 7.3) - 0.5;
    float stipple = nz(p * 19.0) - 0.5;
    alb *= 1.0 + vec3(0.085, 0.10, 0.12) * wash + 0.064 * plaster + 0.046 * stipple;
    h = 0.006 * plaster + 0.003 * stipple;
    rgh = 0.99 + 0.09 * wash + 0.08 * stipple;
    if (uK.w > 0.0) {
      vec2 edge = min(Po.xy - uK.xz, uK.yw - Po.xy);
      float crease = max(0.0, min(edge.x * 0.55, edge.y));
      alb *= 1.0 - 0.26 * exp(-2.2 * crease);
    }
    // Below the left wall lamp, beside the window. A brush flick settled into the
    // plaster, a bead ran down and dried glossy. Only the back wall has this tint.
    if (uC2.g > 0.0) {
      vec2 q = p - vec2(-6.19, 6.18);
      float px = max(0.0001, max(fwidth(q.x), fwidth(q.y)) * 0.55);
      float dab = length(q * vec2(0.97, 1.14)) - 0.163 - 0.052 * plaster - 0.038 * stipple;
      dab = min(dab, length(q - vec2(-0.115, 0.072)) - 0.086);
      dab = min(dab, length(q - vec2(0.195, -0.035)) - 0.042);
      dab = min(dab, length(q - vec2(-0.268, 0.194)) - 0.046);
      dab = min(dab, length(q - vec2(-0.373, 0.15)) - 0.023);
      vec2 run = q - vec2(0.052 + 0.018 * plaster, clamp(q.y, -0.41, 0.0));
      dab = min(dab, length(run) - 0.019);
      dab = min(dab, length(q - vec2(0.052, -0.41)) - 0.04);
      float pigment = 1.0 - smoothstep(-px, px, dab);
      alb = mix(alb, uC2, 0.86 * pigment);
      h += 0.006 * pigment;
      rgh -= 0.32 * pigment;
    }`},trim:{rough:.36,clear:.15,clearRough:.35,glsl:`
    alb *= 0.98 + 0.03 * tri(Pw, Nw, 2.5);
    h = 0.0015 * tri(Pw, Nw, 18.0);`},wax:{rough:.5,sheen:.5,sheenRough:.4,glsl:`
    emit = uEmit * smoothstep(uK.y - 0.9, uK.y, Po.y);`},brick:{rough:.95,helpers:dn,glsl:`
    vec2 b = abs(Nw.x) > 0.5 ? Pw.zy : Pw.xy;
    vec2 footprint = fwidth(b);
    float face = nz(b * 3.2) - 0.5, grit = nz(b * 12.0) - 0.5;
    float sand = nz(b * 47.0) - 0.5;
    vec2 cell = (b + vec2(0.067, 0.035) * face + 0.02 * grit) / vec2(2.3, 0.72);
    cell.x += 0.5 * mod(floor(cell.y), 2.0);
    vec2 edge = (0.5 - abs(fract(cell) - 0.5)) * vec2(2.3, 0.72);
    float mortar = max(stroke(edge.x, 0.046, footprint.x), stroke(edge.y, 0.046, footprint.y));
    float bevel = smoothstep(0.031, 0.112, min(edge.x, edge.y));
    float fired = hash(floor(cell)), clay = hash(floor(cell) + 7.41);
    alb *= vec3(0.52, 0.41, 0.39) + 0.53 * fired + vec3(0.18, 0.29, 0.36) * clay;
    alb *= (0.82 + 0.18 * bevel) * (1.0 + 0.23 * face + 0.27 * grit);
    alb = mix(alb, vec3(0.278, 0.237, 0.191) * (1.0 + 0.31 * grit), mortar);
    alb *= 1.0 + 0.48 * sand + 0.35 * smoothstep(0.27, 0.46, sand);
    h = 0.035 * bevel + 0.019 * face + 0.009 * grit + 0.005 * sand;
    rgh = 0.96 - 0.11 * face;`},plaid:{rough:1,sheen:1,sheenRough:.5,helpers:dn,glsl:`
    vec2 q = UV * vec2(4.2, 7.8);
    vec2 d = abs(fract(q - 0.25) - 0.5), px = fwidth(q);
    float dark = stroke(d.x, 0.25, px.x) + stroke(d.y, 0.25, px.y);
    float thread = max(stroke(d.x - 0.051, 0.006, px.x), stroke(d.y - 0.051, 0.006, px.y));
    float twill = (q.x - q.y) * 35.0;
    float rib = cos(TAU * twill) * (1.0 - smoothstep(0.21, 0.50, fwidth(twill)));
    float fuzz = nz(q * 68.0);
    alb = mix(alb, vec3(0.02, 0.016, 0.016), clamp(dark * 0.5 + 0.07 * rib, 0.0, 1.0));
    alb = mix(alb, vec3(0.62, 0.39, 0.17), 0.58 * thread) * (0.80 + 0.36 * fuzz);
    h = 0.008 * fuzz + 0.0015 * rib + 0.002 * thread;`},tileFloor:{rough:.25,clear:.4,glsl:`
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
    float lane = 0.038 * sin(p.x * 0.8 + 1.5 * noise(p * 0.2));
    float wall = min(min(p.x - uK.x, uK.y - p.x), p.y - uK.z);
    float contact = 1.0 - 0.57 * exp(-2.6 * max(wall - 0.14, 0.0));
    alb *= (0.77 + 0.34 * pile + lane + 0.078 * nz(p * vec2(0.58, 0.19))) * contact;
    h = 0.03 * pile;`},ceiling:{rough:.95,glsl:`
    alb *= 0.97 + 0.05 * nz(Pw.xz * 0.5);
    h = 0.002 * nz(Pw.xz * 8.0);`},shag:{rough:1,sheen:1,sheenRough:.65,helpers:dn,glsl:`
    vec2 q = (Pw.xz - uK.xy) / uK.zw;
    // Sample the yarn at different angles to keep the weave irregular. Stray loops
    // soften the edge where the weaver changed colours.
    vec2 warp = mat2(0.8, 0.6, -0.6, 0.8) * Pw.xz;
    float tuft = 0.5 * nz(warp * 4.0) + 0.5 * nz(Pw.xz * 11.0 + 7.0);
    float fibre = nz(warp * 33.0) - 0.5;
    vec2 g = vec2(q.x * 2.0 + q.y * 1.5, q.x * 2.0 - q.y * 1.5)
           + 0.08 * (noise(Pw.xz * 1.7) - 0.5) + vec2(0.032, -0.032) * fibre;
    vec2 d = fract(g + 0.5) - 0.5;
    float loz = max(stroke(d.x, 0.042, fwidth(g.x)), stroke(d.y, 0.042, fwidth(g.y)));
    alb = mix(alb, uC2, 0.86 * loz * (1.0 - smoothstep(0.72, 0.84, max(abs(q.x), abs(q.y)))));
    alb *= 0.68 + 0.48 * tuft + 0.34 * fibre;
    h = 0.057 * tuft + 0.012 * fibre;`},fur:{rough:1,sheen:1,sheenRough:.4,glsl:`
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
    h = 0.002 * f;`}},pn=`
if (uBumpK > 0.0) {
  // the relief bends the normal (world-sized: h is in units)
  vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
  float hx = dFdx(sH) * uBumpK, hy = dFdy(sH) * uBumpK;
  vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
  float det = dot(dpx, r1);
  normal = normalize(abs(det) * normal - sign(det) * (hx * r1 + hy * r2));
}`,mn=new Map;function hn(e,t,n={}){let r=n.emit?null:JSON.stringify([e,t,n.c2,n.k,n.side,n.rough,n.metal,n.clear,n.sheen,n.bump,n.alphaTest]);if(r&&mn.has(r))return mn.get(r);let i=fn[e];if(!i)throw Error(`surface: no kind ${e}`);let a=new j().setRGB(...t),o=new P({color:a,roughness:n.rough??i.rough??.8,metalness:n.metal??i.metal??0,sheen:n.sheen??i.sheen??0,sheenRoughness:i.sheenRough??.5,sheenColor:a.clone().lerp(new j(1,1,1),.25),clearcoat:n.clear??i.clear??0,clearcoatRoughness:i.clearRough??.25,side:n.side??0,alphaTest:n.alphaTest??0,transparent:!!n.transparent,opacity:n.opacity??1}),s={uC2:{value:new j().setRGB(...n.c2||[0,0,0])},uK:{value:new S(...n.k||[0,0,0,0])},uEmit:n.emit||{value:new j(0,0,0)},uBumpK:{value:n.bump??1}};o.userData.surface=s;let c=`varying vec3 vPw;
varying vec3 vPo;
varying vec3 vNw;
varying vec2 vUvP;`;return o.onBeforeCompile=t=>{Object.assign(t.uniforms,s),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${c}`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPo = transformed;
vPw = (modelMatrix * vec4(transformed, 1.0)).xyz;
vNw = normalize(mat3(modelMatrix) * objectNormal);
vUvP = uv;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n${c}\nuniform vec3 uC2;\nuniform vec4 uK;\nuniform vec3 uEmit;\nuniform float uBumpK;\n${un}\n${i.helpers||``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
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
roughnessFactor = clamp(roughnessFactor * sRgh, 0.04, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${pn}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += sEmit;`),e===`wood`&&o.clearcoat>0&&(t.fragmentShader=t.fragmentShader.replace(`#include <clearcoat_normal_fragment_begin>`,`#include <clearcoat_normal_fragment_begin>
          clearcoatNormal = normalize(mix(clearcoatNormal, normal, 0.65));`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
          material.clearcoatRoughness = clamp(material.clearcoatRoughness * sRgh, 0.06, 1.0);`))},o.customProgramCacheKey=()=>`surf-${e}`,r&&mn.set(r,o),o}var gn=[.8,.78,.72];function _n(e,t,n,r){let i=new g(new ue(e.map(([e,t])=>new U(e,t))),{depth:n-t,bevelEnabled:!1,curveSegments:4});return i.rotateY(-Math.PI/2),i.translate(n,r,0),i}var vn=(e,t,n,r,i,a)=>new ne(e,t,n).translate(r,i,a);function yn(e,t,n){let r=[],i=e;for(let[e,a]of[...n].sort((e,t)=>e[0]-t[0]))e>i&&r.push([i,Math.min(e,t)]),i=Math.max(i,a);return i<t&&r.push([i,t]),r.filter(([e,t])=>t-e>.05)}var bn=[[0,0],[.16,0],[.16,1],[.13,1.1],[.09,1.2],[.05,1.3],[0,1.3]],xn=[[0,-.25],[.1,-.25],[.19,-.13],[.22,0],[.19,.13],[.1,.25],[0,.25]],Sn=[[0,0],[0,-1],[.1,-1],[.13,-.9],[.3,-.72],[.52,-.52],[.72,-.32],[.88,-.17],[1,-.13],[1,0]];function Cn(e){let t=new H,n=e.floor,r=(e,t,n,r=!0)=>{let i=new o(t,n);return i.castShadow=r,i.receiveShadow=!0,e.add(i),i},i=r(t,new M(e.x1-e.x0,e.front-e.back),hn(`carpet`,[.34,.28,.21],{k:[e.x0,e.x1,e.back,0]}),!1);i.rotation.x=-Math.PI/2,i.position.set((e.x0+e.x1)/2,n,(e.back+e.front)/2);let a=r(t,new M(e.x1-e.x0,e.front-e.back),hn(`ceiling`,[.78,.76,.72]));a.rotation.x=Math.PI/2,a.position.set((e.x0+e.x1)/2,e.ceil,(e.back+e.front)/2);let s=[{name:`back`,u0:e.x0,u1:e.x1,place:t=>t.position.z=e.back},{name:`left`,u0:-e.front,u1:-e.back,place:t=>(t.position.x=e.x0,t.rotation.y=Math.PI/2)},{name:`right`,u0:e.back,u1:e.front,place:t=>(t.position.x=e.x1,t.rotation.y=-Math.PI/2)}],c=hn(`trim`,gn),l=(e,t,n,r)=>new oe().moveTo(e,n).lineTo(t,n).lineTo(t,r).lineTo(e,r).lineTo(e,n);for(let i of s){let a=new H;i.place(a),t.add(a);let o=e.windows.filter(e=>e.wall===i.name).map(e=>({...e,u:i.name===`left`?-e.c:e.c})),s=i.name===`right`&&e.door?[e.door[0],e.door[1]]:null,u=new ue().moveTo(i.u0,n).lineTo(i.u1,n).lineTo(i.u1,e.ceil).lineTo(i.u0,e.ceil).lineTo(i.u0,n);for(let e of o)u.holes.push(l(e.u-e.hw,e.u+e.hw,e.sill,e.top));s&&u.holes.push(l(s[0],s[1],n+.05,e.door[2]));let d=hn(`paint`,[.6,.53,.42],{k:[i.u0,i.u1,n+e.rail+.25,e.ceil-1],c2:i.name===`back`?[.205,.31,.21]:void 0});r(a,new pe(u,12),d);let f=s?[[s[0]-.7,s[1]+.7]]:[],p=[...f,...o.map(e=>[e.u-e.hw-1,e.u+e.hw+1])],m=[];for(let[t,r]of yn(i.u0,i.u1,f))m.push(_n(bn,t,r,n)),m.push(vn(r-t,e.rail-1.55,.05,(t+r)/2,n+1.3+(e.rail-1.55)/2,.025));for(let[t,r]of yn(i.u0,i.u1,p))m.push(_n(xn,t,r,n+e.rail));m.push(_n(Sn,i.u0,i.u1,e.ceil));let h=n+1.9,g=n+e.rail-.85;for(let e=i.u0+.6;e+6<=i.u1-.3;e+=6){let t=e+.6,n=e+6-.6;if(f.some(([e,r])=>n>e&&t<r))continue;let r=.16;m.push(vn(n-t,r,.07,(t+n)/2,h,.085),vn(n-t,r,.07,(t+n)/2,g,.085)),m.push(vn(r,g-h-r,.07,t+r/2,(h+g)/2,.085),vn(r,g-h-r,.07,n-r/2,(h+g)/2,.085))}r(a,K(m.map(e=>e.index?e.toNonIndexed():e)),c)}let u=me(31),d=Array.from({length:9},()=>[u()*6.28,.02+u()*.04]),[f,p,m,h]=e.rug,_=[];for(let e=0;e<160;e++){let t=e/160*Math.PI*2,n=Math.cos(t),r=Math.sin(t),i=(Math.abs(n)**4+Math.abs(r)**4)**-.25,a=1;d.forEach(([e,n],r)=>a+=n*Math.sin(t*(r+2)+e)*(r>5?.6:1)),_.push(new U(f+n*i*m*a,-(p+r*i*h*a)))}let v=new g(new ue(_),{depth:.18,bevelEnabled:!0,bevelThickness:.08,bevelSize:.22,bevelSegments:3,curveSegments:4});v.rotateX(-Math.PI/2),v.translate(0,n+.08,0),r(t,v,hn(`shag`,[.72,.65,.52],{c2:[.17,.11,.07],k:e.rug}),!1);let[y,b,x,S]=e.skin,C=[];for(let e=0;e<120;e++){let t=e/120*Math.PI*2,n=(.8+.22*Math.abs(Math.sin(2*t))**3+.06*Math.sin(t*3+1)+.05*Math.sin(t*11+u()))*x,r=Math.cos(t)*n,i=Math.sin(t)*n/1.3;C.push(new U(y+Math.cos(S)*r-Math.sin(S)*i,-(b+Math.sin(S)*r+Math.cos(S)*i)))}let w=new pe(new ue(C),8);w.rotateX(-Math.PI/2);for(let e=0;e<14;e++){let r=e/13,i=new o(w,hn(`fur`,[.82,.77,.68],{k:[r*.92,0,0,0],alphaTest:.5,side:2,bump:0}));i.position.y=n+.05+r*.5,i.receiveShadow=!0,i.renderOrder=e,t.add(i)}return{group:t}}var wn=new l;function Tn(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;wn.copy(t),wn[r]=0,wn.normalize();let l=.5*o/(o+s),u=1-wn.angleTo(e)/c;return Math.sign(wn[n])===1?u*l:s/(o+s)+l+l*(1-u)}var En=class e extends ne{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new l,c=new l,u=new l(e,t,n).divideScalar(2).subScalar(i),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,h=new l,g=.5/a;for(let r=0,a=0;r<d.length;r+=3,a+=2)switch(s.fromArray(d,r),c.copy(s),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[r+0]=u.x*Math.sign(s.x)+c.x*i,d[r+1]=u.y*Math.sign(s.y)+c.y*i,d[r+2]=u.z*Math.sign(s.z)+c.z*i,f[r+0]=c.x,f[r+1]=c.y,f[r+2]=c.z,Math.floor(r/m)){case 0:h.set(1,0,0),p[a+0]=Tn(h,c,`z`,`y`,i,n),p[a+1]=1-Tn(h,c,`y`,`z`,i,t);break;case 1:h.set(-1,0,0),p[a+0]=1-Tn(h,c,`z`,`y`,i,n),p[a+1]=1-Tn(h,c,`y`,`z`,i,t);break;case 2:h.set(0,1,0),p[a+0]=1-Tn(h,c,`x`,`z`,i,e),p[a+1]=Tn(h,c,`z`,`x`,i,n);break;case 3:h.set(0,-1,0),p[a+0]=1-Tn(h,c,`x`,`z`,i,e),p[a+1]=1-Tn(h,c,`z`,`x`,i,n);break;case 4:h.set(0,0,1),p[a+0]=1-Tn(h,c,`x`,`y`,i,e),p[a+1]=1-Tn(h,c,`y`,`x`,i,t);break;case 5:h.set(0,0,-1),p[a+0]=Tn(h,c,`x`,`y`,i,e),p[a+1]=1-Tn(h,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Dn=Math.PI*2,On=(e,t)=>new m(e,t,6,48).rotateX(-Math.PI/2),kn=(e,t=48)=>new C(e.map(([e,t])=>new U(e,t)),t),An=(e,t,n=20,r=8,i=!1)=>new f(new I(e.map(e=>new l(...e)),i),n,t,r,i),jn=()=>hn(`brass`,[.97,.63,.21],{rough:.23});function Mn(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new k(r);return i.colorSpace=L,i.anisotropy=4,i}function Nn(e){let t=new Map;function n(e,n,r,i,a,o){if(n.translate(r,i,a),!n.index){let e=n.attributes.position.count;n.setIndex(Array.from({length:e},(e,t)=>t))}if(o!==void 0){let e=new j(o),t=n.attributes.position.count,r=new _(new Float32Array(3*t),3);for(let n=0;n<t;n++)r.setXYZ(n,e.r,e.g,e.b);n.setAttribute(`color`,r)}t.has(e)||t.set(e,[]),t.get(e).push(n)}function r(){for(let[n,r]of t){let t=new o(r.length===1?r[0]:K(r),n);t.castShadow=t.receiveShadow=!n.transparent,e.add(t)}}return{add:n,finish:r}}function Pn(e,t,n,r){e.save(),e.translate(t,n),e.scale(r,r),e.beginPath();for(let t=0;t<6;t++){e.moveTo(.13,0),e.lineTo(1,0),e.moveTo(.13,0),e.lineTo(.065,.113);for(let t of[-1,1])e.moveTo(.55,0),e.lineTo(.78,t*.23),e.moveTo(.33,0),e.lineTo(.44,t*.11);e.rotate(Dn/6)}e.lineWidth=.075,e.lineCap=`round`,e.stroke(),e.restore()}function Fn(){let e=Mn(768,256,e=>{let t=me(42),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,`#711225`),n.addColorStop(.5,`#be273c`),n.addColorStop(1,`#861025`),e.fillStyle=n,e.fillRect(0,0,768,256),e.strokeStyle=e.fillStyle=`#fff1cb`;for(let t of[25,30,218,223])e.fillRect(0,t,768,2.4);for(let n=0;n<768;n+=192){Pn(e,n+96,123,69),Pn(e,n,123,21),Pn(e,n+192,123,21);for(let r=0;r<17;r++){let r=t()*176+8,i=39+t()*168;Math.hypot(r-96,i-123)>74&&(e.beginPath(),e.arc(n+r,i,1+t()*2.5,0,Dn),e.fill())}}for(let n=0;n<5200;n++)e.fillStyle=t()<.5?`#23071a38`:`#fbbb551d`,e.fillRect(t()*768,t()*256,t()*2+.5,1.6)});return new P({map:e,roughness:.23,clearcoat:.7,clearcoatRoughness:.12})}function In({add:e,gold:t,enamel:n,matte:r,rbox:i,shade:a},o,s){let c=4.5;a(o,s,1.64,1.5);let u=kn([[0,.02],[.32,.01],[.36,.03],[.37,.07],[.43,.105],[.472,.18],[.499,.35],[.502,.61],[.486,.91],[.49,1.015]]),{position:d,uv:f}=u.attributes;for(let e=0;e<d.count;e++)f.setY(e,d.getY(e));e(Fn(),u.rotateY(-Math.PI/4),o,c,s),e(n,kn([[.49,1.015],[.486,1.035],[.466,1.045],[.446,1.032],[.441,1.01],[.44,.83]]),o,c,s,`#fff3d4`),e(t,On(.49,.009),o,5.513,s),e(t,On(.369,.008),o,4.562,s),e(n,An([[-.45,.84,0],[-.71,.87,.055],[-.85,.73,.08],[-.83,.48,.09],[-.675,.33,.05],[-.45,.26,0]],.068,25,10),o,c,s,`#af2036`),e(n,kn([[.444,.966],[.415,.94],[0,.94]]),o,c,s,`#562616`);let p=me(346);for(let t=0;t<32;t++){let n=t*.176,i=.382+p()*.042;e(r,new y(.009+p()*.015,6,4),o+Math.sin(n)*i,5.446,s+Math.cos(n)*i,`#dba475`)}for(let[t,n,a]of[[-.18,.06,.6],[.11,.14,.2],[.13,-.13,1.3]])e(r,i(.22,.2,.208,.066,2).rotateY(a).rotateZ(.28-.4*a),o+t,5.485,s+n,`#fff5e0`);let m=An([[0,0,0],[-.15,.68,0],[-.21,.83,0],[-.36,.89,0],[-.5,.83,0],[-.56,.68,0]],.054,48,10),h=Mn(256,64,e=>{e.fillStyle=`#fff8e6`,e.fillRect(0,0,256,64),e.fillStyle=`#cf1633`;for(let t=-1;t<10;t++)e.beginPath(),e.moveTo(32*t,0),e.lineTo(32*t+12,0),e.lineTo(32*t-20,64),e.lineTo(32*t-32,64),e.fill()});return e(new O({map:h,roughness:.24}),m,o-.12,5.35,s-.22),e(n,new y(.054,10,7),o-.68,6.03,s-.22,`#fff8e6`),new l(o,5.545,s)}function Ln({add:e,gold:t,enamel:n,matte:r,shade:i},a,o){i(a,o,2.45,2.45),e(n,kn([[0,.02],[.41,.005],[.44,.045],[.68,.085],[.835,.154],[.835,.18],[.8,.188],[.62,.125],[.49,.108],[0,.108]]),a,4.5,o,`#fff3da`),e(t,On(.823,.009),a,4.687,o),e(n,On(.733,.016),a,4.663,o,`#1d6452`);let s=new ue,c=[];for(let e=0;e<12;e++){let t=e*Dn/12+.35,n=e%2?.296:.506,r=Math.cos(t)*n,i=Math.sin(t)*n;e===0?s.moveTo(r,i):s.lineTo(r,i),c.push([r*.93,0,-i*.93])}s.closePath(),e(r,new g(s,{depth:.082,bevelSize:.032,bevelThickness:.03,bevelSegments:3}).rotateX(-Math.PI/2),a,4.64,o,`#bc632d`),e(r,An(c,.018,96,5,!0),a,4.759,o,`#fff7df`);for(let t=0;t<6;t++){let n=t*Dn/6+.35;e(r,new B(.015,.016,.331,6).rotateZ(Math.PI/2).translate(.168,0,0).rotateY(n),a,4.757,o,`#fff7df`),e(r,new y(.026,7,5),a+Math.cos(n)*.33,4.76,o-Math.sin(n)*.33,`#fff7df`)}e(n,new y(.073,12,8).scale(1,.7,1),a,4.772,o,`#cc1427`);for(let[t,n,i]of[[.35,.43,.026],[.28,.494,.013],[.46,.315,.018],[-.38,.26,.018]])e(r,new y(i,6,4),a+t,4.62+i*.4,o+n,`#b66833`)}function Rn({add:e,rbox:t,shade:n}){let r=3.65,i=.805,a=new P({color:`#f0b857`,metalness:.46,roughness:.36,side:2,sheen:.8,sheenColor:`#ffe6ad`}),o=new O({roughness:.55,map:Mn(384,384,e=>{e.fillStyle=`#9b1b38`,e.fillRect(0,0,384,384),e.strokeStyle=`#e9b865`;for(let t=0;t<6;t++)for(let n=0;n<5;n++)Pn(e,t*64+16+n%2*32,38+n*77,n%2?12:16)})});n(r,i,3.55,3.34);let s=(t,n,a)=>e(t,n.rotateY(-.1),r,4.51+a,i);s(o,t(1.94,1.53,1.77,.037,2),.765);let c=t(2.02,.302,1.84,.032,2),l=c.attributes.uv;for(let{start:e,count:t,materialIndex:n}of c.groups)if(n!==2&&n!==3)for(let n=e;n<e+t;n++)l.setY(n,.5+(l.getY(n)-.5)*.16);s(o,c,1.675),s(a,t(.245,1.835,1.864,.025,2),.92),s(a,t(2.044,1.842,.245,.025,2),.922);for(let e of[-1,1]){let n=An([[0,.08],[.4,.38],[.715,.43],[.77,.195],[.56,.065],[0,.06]].map(([t,n])=>[e*t,n*(e<0?1:.89),0]),.1,24,8),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=n.attributes.uv.getX(e),i=n.parameters.path.getPointAt(t),a=.07+.11*Math.sin(t*Math.PI);r.setXYZ(e,i.x+(r.getX(e)-i.x)*.13,i.y+(r.getY(e)-i.y)*.13,r.getZ(e)*a*10)}n.computeVertexNormals(),s(a,n.rotateY(.34),1.84),s(a,t(.24,.038,.935,.016,1).translate(0,0,.465).rotateY(e*.675),1.867)}s(a,t(.31,.262,.31,.094,3).rotateY(.15),1.967)}function zn({add:e,gold:t,matte:n,rbox:r}){let i=(i,a,o,s,c,l,u,d,f)=>{let p=(t,n,r,s,c,l)=>e(t,n.translate(r,s,c).rotateY(u),i,a,o,l);for(let e of[.018,c-.018])p(n,r(s,.036,l,.017,1),0,e,0,d);p(n,r(s-.11,c-.062,l-.106,.02,1),0,c/2,-.02,f),p(n,r(s,c,.182,.09,2),0,c/2,l/2-.06,d);for(let e of[-1,1])for(let n of[.22,.3])p(t,r(.026,c*.81,.012,.005,1),e*(s/2-n),c/2,l/2+.033);for(let e of[-s*.25,0,s*.25])for(let n=0;n<3;n++)p(t,new y(c*.255,8,4).scale(1,.19,.06).rotateZ(n*Math.PI/3),e,c/2,l/2+.036)};i(2.66,1.15,.44,3.28,.37,2.38,.15,`#8a2130`,`#e4cda6`),i(2.53,1.52,.38,2.97,.28,2.26,.07,`#25435c`,`#f7e5cd`),i(2.45,1.8,.36,3.15,.39,2.31,Math.PI-.24,`#493033`,`#f7deb0`),i(2.57,2.19,.53,2.76,.4,2.13,.3,`#245349`,`#ead4b5`),i(-2.87,1.15,-.43,3.37,.22,2.45,Math.PI+.19,`#90332c`,`#f4dfbb`)}function Bn(e,{rbox:t,candle:n,contactShadow:r}){let{add:i,finish:a}=Nn(e),o=jn(),s=new O({roughness:.22,vertexColors:!0}),c=new O({roughness:.83,vertexColors:!0}),l=(t,n,i,a)=>{let o=r(i,a,.83);o.position.set(t,4.51,n),e.add(o)},u={add:i,gold:o,enamel:s,matte:c,rbox:t,shade:l};zn(u);let d=In(u,-3.72,.28);Ln(u,-1.6,1.8),Rn(u);let f=new P({color:`#ffcb82`,roughness:.09,metalness:.18,transparent:!0,opacity:.28,depthWrite:!1});for(let[t,r]of[[-4.9,-1.96],[2.4,-1.86]]){l(t,r,1.45,1.45);let a=kn([[.366,0],[.399,.08],[.419,.53],[.413,.59],[.38,.59],[.36,.07]],72),{position:s}=a.attributes;for(let e=0;e<s.count;e++){let t=1+.035*Math.sin(18*Math.atan2(s.getX(e),s.getZ(e)));s.setXYZ(e,s.getX(e)*t,s.getY(e),s.getZ(e)*t)}a.computeVertexNormals(),i(f,a,t,4.512,r),i(o,On(.402,.019),t,5.103,r),i(o,On(.376,.028),t,4.549,r),n(e,t,4.51,r,.345,.318)}for(let[e,t,n]of[[1.14,.81,.22],[1.32,.78,.96],[1.71,.49,-.65],[-1.6,-.84,.6],[-2,.18,-.3]])i(c,new B(.003,.015,.32,4).rotateZ(1.556).rotateY(n),e,4.515,t,`#365633`);return a(),d}var Vn=[[`.......x.......`,`.x....xxx....x.`,`..xx..xxx..xx..`,`..xxx..x..xxx..`,`...xxx.x.xxx...`,`....xx.x.xx....`,`.xx...x.x...xx.`,`xxxxxx...xxxxxx`,`.xx...x.x...xx.`,`....xx.x.xx....`,`...xxx.x.xxx...`,`..xxx..x..xxx..`,`..xx..xxx..xx..`,`.x....xxx....x.`,`.......x.......`],[`.......x.......`,`......xxx......`,`.......x.......`,`......xxx......`,`.x...xxxxx...x.`,`....xxxxxxx....`,`......xxx......`,`.....xxxxx.....`,`....xxxxxxx....`,`...xxxxxxxxx...`,`.....xxxxx.....`,`....xxxxxxx....`,`...xxxxxxxxx...`,`..xxxxxxxxxxx..`,`......xxx......`],[`...............`,`...xxx...xxx...`,`..xxxxx.xxxxx..`,`.xxxxxxxxxxxxx.`,`.xx..xxxxxxxxx.`,`.xx.xxxxxxxxxx.`,`.xxxxxxxxxxxxx.`,`..xxxxxxxxxxx..`,`...xxxxxxxxx...`,`....xxxxxxx....`,`.....xxxxx.....`,`......xxx......`,`.......x.......`,`...............`,`...............`]];function Hn(e){let t=[`#b51c35`,`#135247`,`#a72130`][e],n=`#fff0d4`,r=`#e6b866`,i=me(503+e),a=Mn(440,600,a=>{a.lineCap=`round`;for(let o=0;o<60;o++)for(let s=0;s<44;s++){let c=s-13,l=o-12,u=(s-43)**2+(o-48)**2<125,d=(s-1)**2+(o-45)**2<63,f=t;if(u||d)f=e===1?`#b93831`:n;else if([0,3,21,24].includes(l))f=n;else if(l===1||l===23)f=s%2?t:r;else if(l>=5&&l<=19){let i=Vn[e][l-5][c+7]===`x`;f=i?n:t,e===2&&(f=i?t:n),e===1&&Math.abs(c)>5&&s%4==l%8&&l%4==1&&(f=r),Math.abs(c)>7&&(Math.abs(c)+Math.abs(l-12))%6==0&&(f=r)}else l>25&&(e===1&&l%4==0?f=n:e===2&&(l+s)%8==0?f=r:l%5==3&&(s+l%2*2)%5==0&&(f=n));let p=s*10,m=o*10,h=i();a.fillStyle=f,a.fillRect(p,m,10,10),a.fillStyle=`rgba(32,12,8,`+(.03+h*.1)+`)`,a.fillRect(p,m,10,10),a.beginPath(),a.moveTo(p+1,m+1),a.lineTo(p+5,m+9),a.lineTo(p+9,m+1),a.lineWidth=3,a.strokeStyle=`#2c031433`,a.stroke(),a.lineWidth=1.65,a.strokeStyle=`#fffaea4a`,a.translate(-.4,-1.22),a.stroke(),a.translate(.4,1.22)}});return new P({map:a,roughness:.95,sheen:.6,sheenColor:`#f6dfc9`,sheenRoughness:.66})}function Un(){let e=new ue;e.moveTo(-.87,-.5).lineTo(.87,-.5).quadraticCurveTo(.76,-2.68,.87,-3.2),e.quadraticCurveTo(.96,-3.74,1.68,-3.95).lineTo(2.24,-4.06),e.bezierCurveTo(3.2,-4.29,2.85,-5.48,1.48,-5.46).lineTo(-.17,-5.35),e.quadraticCurveTo(-1.11,-5.32,-1,-4.09).lineTo(-.87,-.5);let t=new g(e,{depth:.31,bevelThickness:.34,bevelSize:.259,bevelSegments:4,curveSegments:8}),{position:n,uv:r}=t.attributes;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e);r.setXY(e,(t+1.35)/4.4,1+i/6),n.setXYZ(e,t+Math.sin(i*2.17+a)*.048,i,a-.155+.07*Math.cos(2.45*i+t*.45))}return t.computeVertexNormals(),t}function Wn(e,{rbox:t,white:n,MT:r,hh:i,d:a,w:o,O:s}){let{add:c,finish:l}=Nn(e),u=jn(),d=hn(`boucle`,[.94,.9,.79],{bump:1.55}),f=hn(`knit`,[.88,.72,.46],{bump:.3});for(let e of[-1,1]){let o=e*(s+.75);for(let[e,r,s,l]of[[.38,1.74,.76,.97],[.82,1.8,.14,1.02],[.97,1.58,.18,.86]])c(n,t(r,s,l,.038,1),o,i+e,a+l/2);let l=r-i-2.18;for(let e=-1;e<=1;e++)c(n,t(.19,l,.114,.053,2),o+e*.386,i+1+l/2,a+.714)}c(n,t(2*o-.44,.29,1.04,.077,2),0,r-.831,a+.52),c(n,t(2*o-.78,.18,.91,.055,2),0,r-1.031,a+.455);for(let[e,n,i,o]of[[0,-5.61,.11,1],[1,-.11,-.045,.966],[2,4.72,.083,.89]]){let s=r-.91,l=a+1.88,p=(e,t,r=0,a=0,u=0)=>c(e,t.translate(r,a,u).scale(o,o,o).rotateZ(i),n,s,l);p(Hn(e),Un()),p(d,t(2.46,1.1,1.22,.38,3),0,-.535,0),c(u,new B(.052,.052,.42,8).rotateX(Math.PI/2),n-.45,r-.378,a+2.01),c(u,new y(.104,10,7),n-.45,r-.378,a+2.24),c(f,An([[-.74,-.18,.2],[-.5,.58,.19],[-.42,.602,.2],[-.29,-.13,.23]],.048,12,6),n,s,l);for(let[e,t]of[[-.64,-1.56],[-.94,-1.26]])p(f,An([[-.83,-.67,.52],[-.82,-.82,.61],[e,t,.55]],.028,8,6)),p(d,new y(.167,10,7),e,t,.571)}l()}var Gn=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Kn=`
uniform float uTime;
uniform float uCh;
uniform float uSw;
uniform float uTv;   // its brightness (app.js: it comes on with the room)
varying vec2 vUv;
${un}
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
    // A winter lake on the television. The northern lights and their broken
    // reflection move slowly behind a silhouette of firs.
    vec2 p = uv;
    bool water = p.y < 0.29;
    if (water) {
      p.y = 0.58 - p.y;
      p.x += (noise(uv * vec2(23.,178.) + t * 0.55) - 0.5) * 0.052;
    }
    vec3 c = mix(vec3(0.18,0.22,0.49), vec3(0.009,0.016,0.095), p.y);
    float v = p.y - 0.56 - 0.12 * sin(p.x*6.2 + t*0.18) - 0.064 * sin(p.x*10.0 - t*0.13);
    float flick = 0.72 + 0.4*noise(vec2(p.x*85.0 - 8.0*v,t*0.3));
    c += vec3(0.04,0.56,0.48) * flick * exp(-abs(v) * (v>0.0?6.0:33.0));
    c += vec3(0.16,0.16,0.45) * exp(-abs(v-0.18) * 10.0);
    vec2 grid = p*vec2(132.0,74.0);
    c += vec3(0.96,1.0,1.0) * step(0.982,hash(floor(grid))) * (1.-smoothstep(0.1,0.5,length(fract(grid)-0.5)));
    float ridge = 0.33 + 0.13 * noise(vec2(p.x*5.,3.)) + 0.045 * noise(vec2(p.x*22.,3.));
    if(p.y<ridge) c = mix(vec3(0.04,0.045,0.11),vec3(0.33,0.47,0.64), smoothstep(ridge-0.075,ridge,p.y));
    for (int i=0;i<2;++i) {
      float id = float(i);
      float x = p.x * (36.0 - id * 20.0) + id * 7.3;
      float h = (0.05 + 0.18 * hash(vec2(floor(x),id))) * (0.24 + abs(p.x-0.52)*2.0);
      float y = (p.y-0.29-0.022*(1.0-id)) / (h * (0.5+id));
      float taper = 0.52 - y*0.51 + 0.11*fract(-y*5.0);
      if (y<1.0 && abs(fract(x)-0.5)<taper) c=vec3(0.011,0.026,0.065)*(1.6-id);
    }
    if (water) c *= 0.35 + 0.48 * noise(uv * vec2(13.0,170.0) - t * 0.32);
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
}`,$=(e,t,n,r,i=3)=>new En(e,t,n,i,Math.min(r,e/2-.001,t/2-.001,n/2-.001)),qn=null;function Jn(e,t,n=.6){if(!qn){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`#fff`),n.addColorStop(.45,`#bbb`),n.addColorStop(1,`#000`),t.fillStyle=n,t.fillRect(0,0,128,128),qn=new k(e)}let r=new o(new M(e,t),new A({color:0,alphaMap:qn,transparent:!0,opacity:n,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.renderOrder=1,r.raycast=()=>{},r}function Yn(e,t){let n=me(23),r=(e=0,t=1)=>e+(t-e)*n(),i=(e,t,n)=>hn(e,t,n),a={lamp:{value:new j},kitchen:{value:new j},sconce:{value:new j},candle:{value:new j},fire:{value:new j}},s=e.floor,c=(e,t,n,r,i=[0,0,0],a=!0)=>{let s=new o(t,n);return s.position.set(...r),s.rotation.set(...i),s.castShadow=a,s.receiveShadow=!0,e.add(s),s},u=e=>{let t=new H;return t.position.set(e.x,s,e.z),t.rotation.y=e.yaw||0,t},d=(e,t,n,r=.03,i=.6)=>{let a=Jn(t,n,i);a.position.y=r,e.add(a)},f=[.66,.6,.5],p=[.42,.24,.11],h=[.17,.085,.04],g=[.78,.55,.22],v=[.02,.02,.022],b=[.8,.78,.72],x=new B(.012,.016,.085,6),S=[],C=(e,t,n,r,o,s=.32)=>{c(e,new B(s,s,o,28),i(`wax`,[.82,.76,.64],{emit:a.candle,k:[0,o/2,0,0]}),[t,n+o/2,r]),c(e,x,i(`iron`,v),[t,n+o+.033,r],[0,0,-.08],!1),S.push([e,new l(t,n+o+.075,r)])},T=u(e.couch);{let e=i(`boucle`,f);for(let e of[-9.7,9.7])for(let t of[-3.6,3.6])c(T,new B(.32,.22,1.2,10),i(`wood`,h),[e,.6,t]);c(T,$(21.6,1.8,9,.6),e,[0,2.1,.2]),c(T,$(21.6,6,2.2,.9),e,[0,5.4,-3.6]);for(let t of[-9.85,9.85])c(T,$(1.9,4.7,9.3,.85),e,[t,3.95,.15]);[-6,0,6].forEach((t,n)=>{c(T,$(5.95,1.75,7.2,.75,4),e,[t+r(-.08,.08),3.85-(n===1?.18:r(0,.06)),.8+r(-.15,.1)],[r(-.02,.02),r(-.02,.02),r(-.015,.015)]),c(T,$(5.8,4.1,1.9,.95,4),e,[t+r(-.1,.1),6.55,-2.05],[-.2+r(-.05,.05),r(-.04,.04),r(-.03,.03)])}),T.userData.pillows=[c(T,$(2.5,2.5,.8,.38,4),i(`velvet`,[.4,.025,.04]),[-7.4,5.95,-.7],[-.32,.28,.14]),c(T,$(2.3,2.3,.85,.38,4),i(`knit`,[.74,.68,.56],{c2:[.5,.04,.05],k:[1,0,0,0]}),[-1.1,5.2,1.4],[-1.25,.55,.12]),c(T,$(2.4,2.4,.8,.38,4),i(`velvet`,[.03,.17,.09]),[6.9,5.95,-.7],[-.3,-.3,-.16])];for(let e of T.userData.pillows)e.userData.y=e.position.y;let t=(e,t,n,r,i)=>{let a=e.slice(1).map((t,n)=>Math.hypot(t[0]-e[n][0],t[1]-e[n][1])),o=a.reduce((e,t)=>e+t,0),s=t=>{let n=t*o;for(let t=0;t<a.length;t++){if(n<=a[t]||t===a.length-1){let i=Math.min(1,n/a[t]),o=e[t],s=e[t+1];return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i,-r*(s[1]-o[1])/a[t],r*(s[0]-o[0])/a[t]]}n-=a[t]}},c=[],l=[],u=[];for(let e=0;e<=34;e++)for(let r=0;r<=60;r++){let a=r/60,o=e/34,[u,d,f,p]=s(a),m=.22+.2*Math.sin(o*11+a*3)*Math.sin(a*7+1)+.12*Math.sin(o*23+a*13),h=Math.max(0,a-.62)/.38;c.push(...i(u+f*m+h*h*.5*Math.sin(o*9),d+p*m-h*1.2*o,t+o*(n-t)+.25*Math.sin(a*9))),l.push(o,a)}for(let e=0;e<34;e++)for(let t=0;t<60;t++){let n=e*61+t,r=n+1,i=n+60+1,a=i+1;u.push(n,i,r,r,i,a)}let d=new R;return d.setAttribute(`position`,new _(c,3)),d.setAttribute(`uv`,new _(l,2)),d.setIndex(u),d.computeVertexNormals(),d};c(T,t([[5.6,4.85],[8.7,4.85],[9,6.45],[10.9,6.45],[11.05,1.6]],-2.8,5,1,(e,t,n)=>[e,t,n]),i(`knit`,[.76,.7,.58],{side:2}),[0,0,0]),c(T,t([[-.95,6.4],[-1.35,8.8],[-3,9.1],[-4.95,8.6],[-5.1,2.2]],-1.2,5.6,-1,(e,t,n)=>[n,t,e]),i(`plaid`,[.42,.025,.03],{side:2}),[0,0,0]),d(T,24,11.5,.04,.75)}let E=u(e.table),D=new H,O=new l;{let e=i(`wood`,p);c(E,$(11,.5,6,.12),i(`wood`,p,{k:[1,0,0,0]}),[0,4.25,0]);let t=i(`wood`,p,{k:[0,1,0,0]});for(let e of[-5,5])for(let n of[-2.5,2.5])c(E,$(.55,4,.55,.1),t,[e,2,n]);c(E,$(10.2,.3,5.2,.08),e,[0,1,0]),O.copy(Bn(E,{rbox:$,candle:C,contactShadow:Jn})),D.position.set(-3.5,4.5,1.7),D.rotation.y=.4,d(D,2.55,.87,.008,.74),c(D,$(1.8,.24,.5,.1),i(`gloss`,v),[0,.12,0]),c(D,$(.22,.06,.22,.05),i(`velvet`,[.6,.04,.04],{sheen:0,rough:.5}),[.62,.26,0]);for(let e=0;e<6;e++)c(D,$(.16,.05,.13,.03),i(`gloss`,[.2,.2,.22]),[.25-e%3*.22,.25,(Math.floor(e/3)-.5)*.2]);E.add(D),d(E,13,8,.38,.55)}let k=u(e.kommode),A={uTime:t,uCh:{value:1},uSw:{value:-10},uTv:{value:0}};{let e=i(`wood`,h),t=i(`brass`,g);c(k,$(12,6.8,4.5,.15),e,[0,4,0]),c(k,$(12.3,.35,4.75,.1),e,[0,7.55,.05]);for(let e of[-5.6,5.6])for(let n of[-1.8,1.8])c(k,new B(.2,.14,.62,8),t,[e,.31,n]);for(let[e,n,r]of[[-2.95,5.7,0],[2.95,5.7,0],[-2.95,2.75,0],[2.95,2.75,.9]])c(k,$(5.6,2.7,.3,.06),i(`wood`,[.2,.1,.05]),[e,n,2.35+r]),c(k,new y(.22,12,8),t,[e,n,2.62+r]),r&&c(k,$(5.2,2.2,.9,.05),i(`wood`,[.26,.15,.07]),[e,n+.1,1.95+r/2]);let n=i(`gloss`,v);c(k,$(3.2,.16,1.8,.06),n,[0,7.8,0]),c(k,$(.6,1.1,.3,.1),n,[0,8.4,-.35]),c(k,$(9.8,5.8,.38,.1),n,[0,11.75,-.15]);let r=new o(new M(9.4,5.35),new w({vertexShader:Gn,fragmentShader:Kn,uniforms:A}));r.position.set(0,11.75,.05),k.add(r),C(k,-5,7.72,.6,1.8),C(k,-4.2,7.72,.6,1.2),d(k,14,6.5,.04,.7)}let ee=u(e.lamp);{let e=i(`brass`,g);c(ee,new B(1.35,1.45,.25,32),e,[0,.13,0]),c(ee,new B(.11,.11,14.2,10),e,[0,7.3,0]);let t=new B(1.75,2.25,3,144,1,!0),n=t.attributes.position;for(let e=0;e<n.count;e++){let r=1+.016*Math.cos(t.attributes.uv.getX(e)*Math.PI*72);n.setXYZ(e,n.getX(e)*r,n.getY(e),n.getZ(e)*r)}t.computeVertexNormals(),c(ee,t,i(`shade`,[.92,.84,.7],{side:2,emit:a.lamp}),[0,15.3,0]);for(let[t,n]of[[2.25,13.8],[1.75,16.8]])c(ee,new m(t,.049,6,48),e,[0,n,0],[Math.PI/2,0,0],!1);c(ee,new B(.018,.018,2.45,6),e,[.45,13.53,.24],[0,0,0],!1),c(ee,new y(.124,10,7),e,[.45,12.28,.24]),c(ee,new y(.42,16,12),i(`bulb`,[1,1,1],{emit:a.lamp}),[0,15,0],[0,0,0],!1),d(ee,4.5,4.5,.04,.6)}let te=new H,ne=[];{let[t,n,r,o]=e.sconce,s=i(`brass`,g);for(let e of[t,n])c(te,new B(.42,.42,.15,24),s,[e,r-.6,o+.07],[Math.PI/2,0,0]),c(te,new m(.6,.06,8,16,Math.PI/2),s,[e,r,o+.6],[0,Math.PI/2,Math.PI],!1),c(te,new B(.55,.85,1.25,28,1,!0),i(`shade`,[.94,.86,.72],{side:2,emit:a.sconce}),[e,r+.55,o+1.2],[0,0,0],!1),c(te,new y(.22,12,8),i(`bulb`,[1,1,1],{emit:a.sconce}),[e,r+.45,o+1.2],[0,0,0],!1),ne.push(new l(e,r+.5,o+1.25))}let N=u(e.hearth),F={};{let{s:t,hh:n,w:r,d:o}=e.hearth,u=e.ceil-s,d=e.hearth.open*t,f=n+e.hearth.openH*t,p=n+(e.hearth.mantel+.2)*t,m=i(`brick`,[.44,.17,.1]),h=i(`trim`,b);for(let e of[-1,1])c(N,$(r-d,u,o,.08),m,[e*(r+d)/2,u/2,o/2]);c(N,$(2*d,u-f,o,.08),m,[0,(u+f)/2,o/2]),c(N,new M(2*d,f-n),i(`soot`,[.06,.045,.04],{emit:a.fire,k:[s+n,0,0,0]}),[0,(f+n)/2,.27]),c(N,$(2*r+1,n,o+5,.12),i(`slate`,[.2,.2,.2]),[0,n/2,(o+5)/2]);for(let e of[-1,1])c(N,$(1.5,p-.7-n,.7,.08),h,[e*(d+.75),(p-.7+n)/2,o+.35]);c(N,$(2*d+3,p-.7-f,.7,.08),h,[0,(p-.7+f)/2,o+.35]),c(N,$(2*r+1.5,.7,2.6,.15),h,[0,p-.35,o+.6]);let _=i(`iron`,[.05,.045,.04]);for(let e of[-2.4,2.4])c(N,$(.3,.7,2.6,.08),_,[e,n+.35,1.5]);c(N,$(5.4,.18,.18,.06),_,[0,n+.62,2.4]),c(N,new B(3.2,3.4,.12,24),i(`embers`,[.1,.09,.08],{emit:a.fire}),[0,n+.06,1.4],[0,0,0],!1);let v=i(`bark`,[.2,.13,.08],{emit:a.fire});for(let[e,t,r,i,a]of[[n+1.15,1,6.4,.55,.08],[n+1.05,2.1,6,.5,-.1],[n+1.95,1.55,5.6,.48,.35]])c(N,new B(i,i*1.05,r,16,4),v,[0,e,t],[0,a,Math.PI/2]);Object.assign(F,{fire:new l(0,n+2.6,1.8),flames:new l(0,n+.9,1.55),open:d,top:f}),Wn(N,{rbox:$,white:h,MT:p,hh:n,d:o,w:r,O:d});let y=i(`brass`,g);for(let e of[-(r-.9),r-.9])c(N,new B(.5,.6,.4,20),y,[e,p+.2,o+.6]),C(N,e,p+.4,o+.6,e<0?2.6:2,.34);F.mantel=new l(0,p,o+.6),F.chimney=new l(0,p+5.2,o)}let I=new H;for(let t of e.windows){let n=new H;t.wall===`left`?(n.position.set(e.x0,0,t.c),n.rotation.y=Math.PI/2):n.position.set(t.c,0,e.back);let{hw:r,sill:a,top:o}=t,s=o-a,l=i(`trim`,b),u=i(`paint`,[.6,.53,.42]);for(let e of[-1,1])c(n,$(.7,s+.2,.3,.06),l,[e*(r+.35),(a+o)/2+.1,.15]),c(n,$(.06,s,1.2,.02),u,[e*(r-.03),(a+o)/2,-.6]);c(n,$(2*r+2,.8,.4,.08),l,[0,o+.4,.2]),c(n,$(2*r,.06,1.2,.02),u,[0,o-.03,-.6]),c(n,$(2*r+2,.35,1.9,.1),l,[0,a-.175,.55]),c(n,$(2*r+1.2,.7,.25,.06),l,[0,a-.7,.12]);for(let e of[-1,1])c(n,$(.4,s,.3,.04),l,[e*(r-.2),(a+o)/2,-.3]);c(n,$(2*r,.4,.3,.04),l,[0,o-.2,-.3]),c(n,$(2*r,.5,.3,.04),l,[0,a+.25,-.3]),c(n,$(.3,s,.25,.04),l,[0,(a+o)/2,-.3]),c(n,$(2*r,.3,.25,.04),l,[0,a+.58*s,-.3]);let d=c(n,new M(2*r-.2,s-.2),new P({color:0xffffff,roughness:.04,metalness:0,transparent:!0,opacity:.07,depthWrite:!1}),[0,(a+o)/2,-.36],[0,0,0],!1);d.receiveShadow=!1,t.wall===`back`&&(C(n,-(r-1.1),a,.6,1.5),C(n,r-1.4,a,.7,1)),I.add(n)}let re=new H,L=new H;for(let t of[re,L])t.position.x=e.x1,t.rotation.y=-Math.PI/2;{let[t,n,r]=e.door,o=i(`trim`,b);c(re,$(.7,r-s+.7,.9,.1),o,[t-.35,(r+s+.7)/2,.2]),c(re,$(.7,r-s+.7,.9,.1),o,[n+.35,(r+s+.7)/2,.2]),c(re,$(n-t+2.1,.7,.9,.1),o,[(t+n)/2,r+.35,.2]);let l=new H;l.position.set(n-.1,s,-.2),l.rotation.y=1.45;let u=n-t-.2;c(l,$(u,r-s-.2,.4,.05),o,[u/2,(r-s)/2,0]);for(let e of[5.5,14.5])c(l,$(u-1.8,e>10?9:6.5,.1,.05),i(`trim`,[.7,.68,.62]),[u/2,e,.24]);c(l,new y(.3,12,8),i(`brass`,g),[u-.8,10,.45]),re.add(l);let d=e.kitchen.x0,f=e.kitchen.x1,m=e.kitchen.back,h=f-d,_=0-m,x=e.ceil-s,S=i(`tileWall`,[.78,.77,.72]);c(L,new M(h,_),i(`tileFloor`,[1,1,1]),[(d+f)/2,s+.01,(0+m)/2],[-Math.PI/2,0,0],!1),c(L,new M(h,_),i(`ceiling`,[.7,.68,.62]),[(d+f)/2,e.ceil,(0+m)/2],[Math.PI/2,0,0],!1),c(L,new M(h,x),S,[(d+f)/2,s+x/2,m],[0,0,0],!1),c(L,new M(_,x),S,[d,s+x/2,(0+m)/2],[0,Math.PI/2,0],!1),c(L,new M(_,x),S,[f,s+x/2,(0+m)/2],[0,-Math.PI/2,0],!1);let C=i(`cabinet`,[.27,.35,.27]);for(let e=d+3;e<f-3;e+=6)c(L,$(5.9,8.4,5.8,.08),C,[e,s+4.4,m+3]),c(L,$(5.9,7,3.5,.08),C,[e,s+18.5,m+1.8]);c(L,$(h-2,.4,6.4,.05),i(`wood`,p),[(d+f)/2,s+8.8,m+3.2]),c(L,new B(1.2,1.1,1.5,24),i(`brass`,[.55,.55,.58]),[e.kitchen.pot[0],s+9.75,e.kitchen.pot[1]]),c(L,new B(1.25,1.25,.12,24),i(`gloss`,[.08,.08,.09]),[e.kitchen.pot[0],s+10.55,e.kitchen.pot[1]]),c(L,new B(.05,.05,5,6),i(`gloss`,v),[e.kitchen.lamp[0],e.ceil-2.5,e.kitchen.lamp[2]],[0,0,0],!1),c(L,new B(.5,2,1.4,24,1,!0),i(`gloss`,[.25,.36,.3],{side:2}),[e.kitchen.lamp[0],e.kitchen.lamp[1]+.6,e.kitchen.lamp[2]],[0,0,0],!1),c(L,new y(.45,12,8),i(`bulb`,[1,1,1],{emit:a.kitchen}),[e.kitchen.lamp[0],e.kitchen.lamp[1]-.05,e.kitchen.lamp[2]],[0,0,0],!1)}for(let e of[T,E,k,ee,N,I,re,L,te])e.updateMatrixWorld(!0);let ie=S.map(([e,t])=>e.localToWorld(t.clone()));N.updateMatrixWorld(!0);for(let e of[`fire`,`flames`,`mantel`,`chimney`])F[e]=N.localToWorld(F[e].clone());return E.localToWorld(O),{couch:T,table:E,remote:D,cocoaTop:O,kommode:k,lamp:ee,sconces:te,hearth:N,windows:I,door:re,kitchen:L,screen:A,glow:a,flames:ie,sconceAt:ne,hearthAt:F}}function Xn(e,t,n,r,i,a){let s=new o(t,n);return s.position.set(r,i,a),s.receiveShadow=!0,e.add(s),s}var Zn=new O({color:`#e9b65a`,metalness:.84,roughness:.26});function Qn(e,t,n){let r=e.group;e.card.removeFromParent(),e.wrapGroup.removeFromParent(),e.bowGroup.removeFromParent(),e.lying=!1,e._rest=()=>{},r.position.set(-.15,n,-.5),r.rotation.set(0,-.28,0),r.scale.setScalar(.91),t.add(r),e.wind.uWindRoot.value.set(-.15,n+1.65,-.5),e.wind.uWindH.value=3.2;let i=new H;r.add(i);let a=new C([[.08,.06],[.59,.06],[.61,0],[.68,0],[.71,.07],[.75,.17],[.83,.34],[.89,.59],[.91,.85],[.9,1.04],[.84,1.28],[.72,1.48],[.55,1.65],[.49,1.74],[.47,1.86],[.47,2],[.5,2.1],[.54,2.13],[.54,2.18],[.46,2.18],[.42,2.11],[.4,1.77],[.62,1.41],[.65,.48],[.46,.2],[0,.2]].map(e=>new U(...e)),200),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getY(e),r=o.getZ(e),i=Math.sin(Math.atan2(r,t)*18),a=1-.034*i*i*Math.min(1,Math.max(0,Math.min(n-.12,1.76-n)*4));o.setXYZ(e,t*a,n,r*a)}a.computeVertexNormals();let s=new P({color:`#256456`,roughness:.29,clearcoat:.7,clearcoatRoughness:.16});Xn(i,a,s,0,0,0).castShadow=!0;for(let[e,t,n]of[[.54,2.16,.028],[.715,.09,.018],[.742,.147,.011]])Xn(i,new m(e,n,8,64),Zn,0,t,0).rotation.x=Math.PI/2;let c=new P({color:`#a91730`,roughness:.43,sheen:.85,sheenColor:`#f39279`,side:2});Xn(i,new B(.485,.503,.18,64,1,!0),c,0,1.86,0);for(let e of Pt(1.38,.14))Xn(i,e,c,0,1.87,.51);for(let e of[-1,1]){let t=[],n=(t,n)=>{let r=t/18;return[e*(.03+.28*r+.077*Math.sin(r*3.8)+n*.076),1.87-(.97+.095*e)*r+(t===18&&!n?.075:0),.535+.428*Math.sin(1.71*r)+n*.055*Math.sin(r*5+e)]};for(let e=0;e<18;e++)for(let r=-1;r<1;r++){let i=n(e,r),a=n(e+1,r),o=n(e+1,r+1),s=n(e,r+1);t.push(...i,...a,...o,...i,...o,...s)}let r=new R;r.setAttribute(`position`,new _(t,3)),r.computeVertexNormals(),Xn(i,r,c,0,0,0)}let l=0;for(let t of e.stems.values())t.item.id===`ilex`&&(t.piv.rotation.y=l++?-2.54:-.5),t.item.id.startsWith(`rose-`)&&(t.body.scale.multiplyScalar(1.26),t.body.position.y-=.33),t.item.id===`casablanca`&&(t.tilt.rotation.z*=.69),(t.item.id===`pine`||t.item.id===`eucalyptus`)&&t.body.scale.multiplyScalar(1.08);let u=Jn(3,2.45,.87);u.position.set(.06,.012,-.07),i.add(u)}function $n(e,t,n){let r=[],i=n=>{let r=n*Math.PI/e,i=n%2?t:1;return[Math.sin(r)*i,Math.cos(r)*i,n%2?-.05:0]};for(let t=0;t<e*2;t++)r.push(0,0,n,...i(t+1),...i(t));let a=new R;return a.setAttribute(`position`,new _(r,3)),a.computeVertexNormals(),a}function er(e,t,n,r,i){let a=me(202612),o=new A({color:new j(1,.53,.17)}),s=new O({color:`#ffd699`,side:2,flatShading:!0,emissive:`#ff9d38`}),c=new O({color:`#594332`,roughness:.48,metalness:.4}),u=t.group.children.find(e=>e.isInstancedMesh&&e.material.map),d=t.group.children.find(e=>{var t;return((t=e.geometry)==null?void 0:t.type)===`ExtrudeGeometry`});d.visible=!1;let p=Xn(t.group,$n(5,.49,.44),s,0,15.46,0);p.rotation.y=-.27,Xn(t.group,new B(.053,.132,1.64,12),Zn,0,14.4,0);for(let e of[t.group,n,r.group]){let t=e.children.find(e=>e.isInstancedMesh&&e.material.map);t.material.emissiveMap=t.material.map,t.material.emissive.setRGB(.32,.56,.42),t.material.alphaTest=.31}u.castShadow=!0;let m=Jn(12,10,.79);m.position.y=.01,t.group.add(m);for(let e of t.group.children.filter(e=>e.isGroup)){let t=e.children[0].geometry.parameters.width,n=Jn(t*1.94,t*1.75,.79);n.position.set(-.09,.014,-.04),e.add(n)}let g=new h(new B(.074,.091,.086,10),Zn,t.group.children.find(e=>e.isInstancedMesh&&e.material.isMeshPhysicalMaterial).count),_=new le;for(let e of t.group.children.filter(e=>e.isInstancedMesh&&e!==u)){let n=e.material.isMeshBasicMaterial,r=t.group.children.find(e=>e.isPoints).geometry.attributes.aH;for(let t=0;t<e.count;t++){if(e.getMatrixAt(t,_.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),n)_.position.x*=1.13,_.position.z*=1.13,r.setXYZ(t,_.position.x,_.position.y,_.position.z);else{let n=Math.sqrt((t+2.8)/(e.count+3)),r=14.93-n*12.73,i=2.399963*t+(a()-.5)*.31,o=(5*((15.5-r)/13.3)**.92+.25)*(.98+(a()-.5)*.11);_.position.set(o*Math.cos(i),r,o*Math.sin(i));let s=(.162+.105*a())*(.84+.44*n);_.scale.setScalar(1),_.position.y+=s,_.updateMatrix(),g.setMatrixAt(t,_.matrix),_.position.y-=s,_.scale.setScalar(s);let c=new j([`#d72f2d`,`#ffcd57`,`#fff1cb`,`#ba1231`,`#ce821e`,`#b42232`][t%6]);e.setColorAt(t,c)}_.updateMatrix(),e.setMatrixAt(t,_.matrix)}n||(e.material.metalness=.56,e.material.roughness=.26)}t.group.add(g);let v=r.group.children.find(e=>e.isInstancedMesh&&e.material.map),b=new h(v.geometry,v.material,v.count*3);for(let e=0;e<b.count;e++)v.getMatrixAt(e%v.count,_.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.rotateZ((a()-.5)*1.8),_.rotateX(a()*3.14),_.position.y+=(a()-.5)*.43,_.position.z-=a()*.32,_.scale.z*=1.55,_.scale.x*=1.32,_.updateMatrix(),b.setMatrixAt(e,_.matrix);r.group.add(b);let x=new H;x.position.set(0,0,i.back+.57),e.add(x);let S=new I([[-8.1,17.1],[-5.2,15.88],[-2.8,15.65],[1.3,17.35],[4.4,16.58],[7.35,17.3]].map(([e,t])=>new l(e,t,.04*Math.sin(e))));Xn(x,new f(S,100,.021,5),c,0,0,0);let C=new h(new y(.087,8,6),o,32);for(let e=0;e<32;e++)_.position.copy(S.getPointAt((e+.5)/32)),_.scale.setScalar(.75+.55*a()),_.updateMatrix(),C.setMatrixAt(e,_.matrix);x.add(C);let w=$n(7,.43,.41);for(let[e,t,n]of[[.15,1.1,.49],[.29,2.1,.81],[.46,1.14,.48],[.67,2.52,.94],[.85,1.36,.57]]){let r=S.getPointAt(e);Xn(x,new B(.012,.012,t,5),Zn,r.x,r.y-t/2,r.z);let i=Xn(x,w,s,r.x,r.y-t-n*.82,r.z);i.rotation.y=(a()-.5)*1.25,i.scale.setScalar(n)}return{update(e,t){s.emissiveIntensity=.05+t*(.73+.08*Math.sin(e*1.3)),o.color.setRGB(1,.52,.15).multiplyScalar(.25+4.5*t)}}}function tr(e,t,n){let r=new Te({defines:{TAPS:n?32:16},uniforms:{tDiffuse:{value:null},tDepth:{value:null},size:{value:new U},clip:{value:new U(e.near,e.far)},focalPx:{value:500},focus:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D tDiffuse, tDepth;
      uniform vec2 size, clip;
      uniform float focalPx, focus;
      float distanceAt(vec2 uv) {
        float d = texture2D(tDepth, uv).x;
        return clip.x * clip.y / (clip.y - d * (clip.y - clip.x));
      }
      float obscured(float dz, float r) {
        return dz * inversesqrt(dz * dz + r * r) * (1.0 - smoothstep(0.65, 2.4, abs(dz)));
      }
      void main() {
        vec3 col = texture2D(tDiffuse, vUv).rgb;
        float z = distanceAt(vUv);
        float px = z / focalPx;
        float occ = 0.0;
        vec2 dir = vec2(0.99, 0.14);
        for (int i = 0; i < 6; ++i) {
          float radius = 0.055 * exp2(float(i) * 0.83);
          vec2 d = round(dir * max(radius / px, 1.0));
          float r = length(d) * px;
          d /= size;
          float a = obscured(z - distanceAt(vUv + d), r);
          float b = obscured(z - distanceAt(vUv - d), r);
          occ += max(0.0, a + b - 0.1);
          dir = mat2(0.36236, 0.93204, -0.93204, 0.36236) * dir;
        }
        col *= exp(-0.15 * occ);
        // Focusing on the table leaves the near field sharp. Gather the room's
        // highlights in a disk in HDR, rejecting samples from the foreground.
        float blur = focus * smoothstep(14.5, 33.0, z) * focalPx * 0.004;
        if (blur > 0.45) {
          // A print's blur disk can span dozens of pixels. Integrate small
          // footprints instead of replicating sharp highlights at every tap.
          float lod = max(0., log2(blur * 0.42));
          vec3 sum = textureLod(tDiffuse, vUv, lod).rgb;
          float n = 1.0;
          for (int i = 0; i < TAPS; ++i) {
            dir = mat2(-0.73737, 0.67549, -0.67549, -0.73737) * dir;
            vec2 q = vUv + (dir / size) * sqrt((float(i) + 0.5) / float(TAPS)) * blur;
            float w = smoothstep(14.0, 20.0, distanceAt(q));
            sum += min(textureLod(tDiffuse, q, lod).rgb, vec3(10.0)) * w;
            n += w;
          }
          col = mix(col, sum / n, smoothstep(0.45, 1.0, blur));
        }
        gl_FragColor = vec4(col, 1.);
      }
    `});return r.uniforms.tDepth.value=t,r.setSize=(e,t)=>r.uniforms.size.value.set(e,t),r}function nr(e){let t=me(241226),n=[],r=[],i=[],a=[],s=[],c=[],l=[],u=(e,t)=>e.map(e=>e*t),d=(e,t,a=0)=>(n.push(...e),r.push(...t),i.push(a),i.length-1),f=(e,t,n,r)=>{a.push(e,t,n),r!==void 0&&a.push(e,n,r)},p=(e,t,n)=>[t*Math.sin(e),n,-t*Math.cos(e)],m=[.18,.31,.53],h=(e,t)=>-25+2.2*Math.sin(e*.039+t*.072)+1.6*Math.cos(e*.13-t*.025);for(let e=0;e<19;e++)for(let n=0;n<113;n++){let r=p(-1.5+1.6*n/112,88+e*16,0);r[1]=h(r[0],r[2]);let i=d(r,u(m,.49+.07*(r[1]+25)+t()*.08));n&&e&&f(i,i-1,i-1-113,i-113)}function g(e,n,r,i,a){let[o,,g]=p(e,n,0);s.push([o,g,18*i]);let y=h(o,g)-1.3,b=Math.sin(e+r)*i,x=Math.cos(e+r)*i,S=(e,t,n,r,a)=>d([o+e*x-n*b,y+t*i,g+e*b+n*x],r,a),C=(t,n,r,a,s,u)=>{for(let[d,f]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])c.push(o+(t+d*a)*x-r*b,y+(n+f*s)*i,g+(t+d*a)*b+r*x),l.push(d,f,u,e*113)},w=(e,t,n,r,i)=>f(...[e,t,n,r].map(e=>S(...e,i))),T=(e,t,n,r,i,a,o=0)=>f(S(e-r,t,n,a,o),S(e+r,t,n,a,o),S(e+r,t+i,n,a,o*.65),S(e-r,t+i,n,a,o*.65)),E=[.014,.018,.034],D=[.105,.136,.19];T(0,-4,10,11,18,a),f(S(-11,14,10,a),S(11,14,10,a),S(0,23,10,E));for(let e=0;e<13;e++)T(0,1+e,10.06,11,.11,E);for(let e of[-1,1]){let n=11*e,r=13*e;w([n,-4,-10],[n,14,-10],[n,14,10],[n,-4,10],u(a,.56)),w([0,24,12],[0,24,-12],[r,13,-12],[r,13,12],E),w([0,24,12],[r,13,12],[r,12,12],[0,23,12],E);let i=u(m,e>0?.54:1.12);w([0,25.4,12],[0,25.4,-12],[r,14,-12],[r,14,12],i),w([r,14,12],[r,14,-12],[r,13,-12],[r,13,12],u(i,.6));for(let e=0;e<16;e++){let n=e/16,i=(e+1)/16,a=24-n*11-.45*t();w([r*n,a,12],[r*i,a-.7,12],[r*i,25.4-i*11.4,12],[r*n,25.4-n*11.4,12],m)}T(n*.96,0,10.14,.38,13,E);for(let t of[-5,3]){let r=n+e*.1;w([r,5,t-2],[r,9,t-2],[r,9,t+2],[r,5,t+2],D);for(let r of[-1.6,.15]){let i=n+e*.2,a=t>0?1.1:-1;f(S(i,5.4,t+r,E,a),S(i,8.7,t+r,E,a),S(i,8.7,t+r+1.45,E,a),S(i,5.4,t+r+1.45,E,a))}}}let O=(e,t,n,r)=>{T(e,t-.45,10.18,n+.43,n*2.4+.9,D),T(e,t,10.24,n,n*2.4,E,r),T(e,t,10.32,.11,n*2.4,E),T(e,t+1.42*n,10.32,n,.2,E),T(e,t-.6,10.45,n+.55,.57,m),C(e,t-n*3,10.6,4*n,8.4*n,r)};O(-6.3,5,2,t()<.45&&a!==_?-1.65:1.55),O(6.3,5,2,1.2+t()*.85),O(0,15,1.35,a===v?.85:-1.25),T(0,0,10.16,2.2,9.5,E),T(0,5.2,10.2,1.25,3,a,.87),T(0,9,10.58,3.2,.85,m),T(6.5,17,-2,1.7,10,a),w([4.8,17,-2],[4.8,27,-2],[4.8,27,-5],[4.8,17,-5],E),w([8.2,17,-2],[8.2,27,-2],[8.2,27,-5],[8.2,17,-5],E),T(6.5,26.4,-1.8,2.1,.75,m),C(6.5,27.1,-3,18,19+6*Math.sin(e*5),0)}let _=[.085,.043,.043],v=[.023,.055,.091],y=[.021,.05,.054];g(-.219,253,-.5,1.02,_),g(-.319,341,.56,1.15,v),g(-.385,230,-.21,.85,y),g(-.762,274,.75,1.17,v),g(-.65,328,-.55,1.08,_),g(-.55,263,.46,1.2,y),g(-.931,336,.4,1.1,v),g(-1.082,243,-.74,.98,_);function b(e,n,r,i){let[a,,o]=p(e,n,0);if(s.some(([e,t,n])=>Math.hypot(a-e,o-t)<n))return;let c=h(a,o)-1,l=[.006,.015,.024],g=(e,t,n,i,s=0)=>d([a+t*Math.cos(e),c+n*r,o+t*Math.sin(e)],i,3+s),_=(.13+t()*.13)*r;f(g(0,.43,-.1,l),g(Math.PI,.43,-.1,l),g(0,0,1,l));for(let e=0;e<i;e++){let n=1-.8*e/i,r=g(0,0,n,l),a=t()*6.28;for(let e=0;e<8;e++){let i=a+(e+t()*.4)*Math.PI/4,o=(.17+(1-n)*1.06)*_*(.7+t()*.59),s=n-(.043+.071*t())*(1.45-n*.5),c=g(i-.59,o*.68,s,l,1),d=g(i+.59,o*.68,s+.013,l,1),p=g(i,o,s-.016,l,1);if(f(r,c,p,d),t()<.25)continue;let h=u(m,(.73-.28*Math.cos(i))*(.4+t()*.6)),v=g(i,o*.74,s+.032,h,.47);f(r,c,v),f(r,v,d),f(c,v,p),f(d,v,p)}}}for(let e=0;e<42;e++)b(-1.25+e*.029+t()*.015,322+t()*38,19+t()*18,6);for(let[e,t,n]of[[-.144,165,42],[-.169,135,23],[-.274,210,40],[-.295,174,28],[-.369,157,51],[-.408,185,42],[-.479,134,43],[-.587,146,50],[-.616,187,39],[-.705,224,52],[-.721,163,27],[-.833,162,46],[-.858,187,36],[-.97,185,39],[-1.016,147,55],[-1.154,152,49]])b(e,t,n,16);let x=new R;x.setAttribute(`position`,new E(new Float32Array(n),3)),x.setAttribute(`albedo`,new E(new Float32Array(r),3)),x.setAttribute(`lamp`,new E(new Float32Array(i),1)),x.setIndex(a);let S=new o(x,new w({side:2,uniforms:e,vertexShader:`
      uniform float uTime, uTap, uLit;
      attribute vec3 albedo;
      attribute float lamp;
      varying vec3 vColor;
      varying vec4 vField;
      void main() {
        float haze = 0.34 * smoothstep(135.0, 365.0, length(position));
        float wake = smoothstep(0.0, 0.42, uTime - uTap + position.x * 0.004) * uLit;
        // lamp >= 3 encodes position along a fir branch.
        float k = lamp >= 3.0 ? 0.0 : (lamp > 0.0 ? lamp : -lamp * wake);
        vField = vec4(position, lamp - 3.0);
        vColor = mix(albedo + vec3(1.0,0.425,0.102)*k, vec3(0.052,0.103,0.19), haze);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      varying vec3 vColor;
      varying vec4 vField;
      float hash(vec3 p) {
        p = fract(p * vec3(0.103, 0.123, 0.147));
        p += dot(p, p.zxy + 31.7);
        return fract((p.x + p.z) * p.y);
      }
      void main() {
        float grain = hash(floor(vField.xyz * 4.0));
        float fade = 1.0 - smoothstep(0.28, 1.1, length(fwidth(vField.xyz)));
        float strength = 1.0 + 0.11 * (grain - 0.5) * fade;
        if (vField.w >= 0.0) {
          float tuft = hash(floor(vField.xyz * vec3(1.7, 2.0, 1.7)));
          if (vField.w > 0.83 + fade * (0.49 * grain + 0.22 * tuft - 0.35)) discard;
          strength += (0.92 * tuft + 0.75 * grain - 0.83) * fade;
        }
        gl_FragColor = vec4(vColor * strength, 1.0);
      }`}));S.name=`Snowbound village`,S.renderOrder=1,S.raycast=()=>{};let C=new R;C.setAttribute(`position`,new E(new Float32Array(c),3)),C.setAttribute(`field`,new E(new Float32Array(l),4));let T=new o(C,new w({uniforms:e,side:2,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec4 field;
      varying vec4 v;
      void main() {
        v = field;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uTime, uLit, uTap;
      varying vec4 v;
      void main() {
        if (abs(v.z) < 0.001) {
          float y = v.y;
          float a = y * 12.0 - uTime * 0.76 + v.w;
          float dx = v.x - y * (0.3 + 0.091 * sin(a) + 0.062 * sin(a * 2.1));
          float width = 0.072 + y * (0.33 + 0.09 * cos(a));
          float f = exp(-dx * dx / (width * width)) * (1.0 - smoothstep(0.0, 1.0, y));
          gl_FragColor = vec4(vec3(0.025,0.029,0.036) * f, 1.0);
        } else {
          float k = v.z > 0.0 ? v.z : -v.z * uLit * smoothstep(0.0, 0.8, uTime - uTap);
          vec2 offset = vec2(v.x, 2.0 * v.y - 1.0);
          gl_FragColor = vec4(vec3(0.13,0.048,0.009) * k * exp(-dot(offset, offset) * 5.8), 1.0);
        }
      }`}));return T.forceSinglePass=!0,T.raycast=()=>{},S.add(T),S}var rr=`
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
}`,ir=`gl_PointSize = size * uScale / max(0.5, -mv.z);`;function ar(e,t,n){let r=new H;r.position.copy(e);let i={uTime:{value:0},uK:{value:0},uScale:{value:500}},a=new M(t,n,1,1).translate(0,n/2,0);for(let e=0;e<3;e++){let t=new w({uniforms:{...i,uSeed:{value:e*3.7+1}},vertexShader:`
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float uTime, uK, uSeed;
        varying vec2 vUv;
        ${rr}
        void main() {
          float x = vUv.x * 2.0 - 1.0, y = vUv.y;
          float t = uTime;
          // fire rises: the noise runs up, faster at the top, and licks sideways
          vec2 q = vec2(x * 2.2 + uSeed, y * 2.6 - t * 1.9);
          float n = fbm(q + vec2(0.35 * sin(t * 0.7 + uSeed), 0.0));
          float n2 = fbm(q * 2.3 + vec2(0.0, -t * 1.3) + 5.0);
          // a few tongues across, each its own height, wandering
          float tongues = 0.53 + 0.34 * sin(x * 8.5 + uSeed * 2.0 + n * 4.0 + t * 0.6)
            + 0.13 * sin(x * 21.0 + n2 * 4.0 - t * 1.8);
          float drift = x + (n - 0.5) * 0.55 * y;
          float body = 1.0 - y / (0.50 + 0.47 * tongues * (0.60 + 0.48 * uK));
          body -= pow(abs(drift), 1.65) * (0.92 + 1.28 * y);
          float f = body + (n - 0.5) * 1.32 * (0.3 + y) + (n2 - 0.5) * 0.57;
          // A bright rim of burning gas around darker folds. Fade out at the top even
          // when stirred, so a tall tongue can never reveal the sheet's straight edge.
          float rim = 1.0 - smoothstep(0.01, 0.21, abs(f - 0.17));
          float mask = smoothstep(-0.02, 0.15, f) * smoothstep(0.0, 0.1, y)
                     * (1.0 - smoothstep(0.86, 1.0, y)) * (1.0 - smoothstep(0.77, 1.0, abs(x)));
          vec3 c = mix(vec3(0.94, 0.084, 0.008), vec3(2.8, 1.06, 0.11), smoothstep(0.15, 0.65, f));
          c = mix(c, vec3(3.9, 2.34, 0.83), smoothstep(0.4, 0.96, f) * (1.0 - y));
          c += vec3(0.8, 0.17, 0.012) * rim;
          c += vec3(0.08, 0.14, 0.51) * (1.0 - smoothstep(0.0, 0.16, y));
          gl_FragColor = vec4(c * mask * 0.53 * min(uK, 1.35), 1.0);
        }`,transparent:!0,blending:2,depthWrite:!1,side:2}),n=new o(a,t);n.rotation.y=e*Math.PI/3,n.renderOrder=5,r.add(n)}let s=me(5),c=new Float32Array(280);for(let e=0;e<70;e++)c.set([s(),s(),s(),s()],e*4);let l=new R;l.setAttribute(`position`,new E(new Float32Array(210),3)),l.setAttribute(`aS`,new E(c,4));let u=new de(l,new w({uniforms:i,vertexShader:`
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
        ${ir}
      }`,fragmentShader:`
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vec3(4.0, 1.6, 0.4) * vA * exp(-d * d * 4.0), 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return u.frustumCulled=!1,r.add(u),{group:r,uniforms:i}}function or(e){let t=e.length,n=new Float32Array(t*3),r=new Float32Array(t);e.forEach((e,t)=>(n.set([e.x,e.y,e.z],t*3),r[t]=t*.618+.13));let i=new R;i.setAttribute(`position`,new E(n,3)),i.setAttribute(`aSeed`,new E(r,1));let a={uTime:{value:0},uK:{value:0},uFlare:{value:0},uMotion:{value:1},uScale:{value:500}},o=new de(i,new w({uniforms:a,vertexShader:`
      attribute float aSeed;
      uniform float uTime, uK, uFlare, uMotion, uScale;
      varying float vF, vSway, vA;
      void main() {
        float t = uTime * uMotion + aSeed * 40.0;
        vF = 0.88 + 0.07 * sin(t * 9.0) + 0.05 * sin(t * 23.0 + 1.0) - 0.25 * uFlare * (0.5 + 0.5 * sin(t * 31.0));
        vSway = (0.06 * sin(t * 1.7) + 0.03 * sin(t * 5.1)) * uMotion + uFlare * 0.25 * sin(t * 13.0);
        vA = uK;
        // The point passed in by livingRoom is the tip of the wick.
        vec4 mv = modelViewMatrix * vec4(position + vec3(0.0, 0.16, 0.0), 1.0);
        gl_Position = projectionMatrix * mv;
        float size = 1.28;
        ${ir}
      }`,fragmentShader:`
      varying float vF, vSway, vA;
      void main() {
        vec2 p = gl_PointCoord * 2.0 - 1.0;
        p.y = -p.y;
        // Fix the blue base to the wick as the upper half bends in the draught.
        float y = (p.y + 0.27) / max(vF * 0.82, 0.2);
        float x = p.x - vSway * max(0.0, y) * y;
        float edge = 0.205 * sqrt(max(0.0, y)) * (1.0 - y);
        float aa = max(fwidth(x) * 0.65, 0.008);
        float flame = (1.0 - smoothstep(edge - aa, edge + aa, abs(x)))
                    * smoothstep(-aa, aa, y) * (1.0 - smoothstep(0.84, 1.04, y));
        vec3 c = mix(vec3(0.34, 0.51, 2.4), vec3(4.2, 1.95, 0.39), smoothstep(0.06, 0.18, y));
        c += vec3(1.7, 2.5, 2.1) * exp(-x*x*295.0 - pow(abs(y - 0.38), 2.0) * 19.0);
        float glow = exp(-dot(p, p) * 9.0) * 0.1 + exp(-dot(p, p) * 52.0) * 0.18;
        gl_FragColor = vec4((c * flame + vec3(1.7, 0.7, 0.18) * glow) * vA, 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return o.frustumCulled=!1,o.renderOrder=6,{points:o,uniforms:a}}function sr(e,t){let n={uTime:{value:0},uLit:{value:0},uTap:{value:-1e3},uMoon:{value:t.clone().normalize()},uC:{value:e.clone()}},r=new o(new y(390,48,24),new w({uniforms:n,side:1,depthWrite:!1,vertexShader:`
      varying vec3 vW;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
      uniform float uTime, uLit, uTap;
      uniform vec3 uMoon, uC;
      varying vec3 vW;
      ${rr}
      void main() {
        // One celestial sphere for both windows. Camera translation produces parallax on
        // the village below it, never on a distant star or the moon.
        vec3 d = normalize(vW - cameraPosition);
        float az = atan(d.x, -d.z), el = asin(clamp(d.y, -1.0, 1.0));
        float pixel = max(0.00002, fwidth(el));
        float md = length(d - uMoon);
        vec3 col = mix(vec3(0.078, 0.16, 0.31), vec3(0.003, 0.009, 0.043), smoothstep(-0.024, 0.22, el));
        col += vec3(0.12, 0.048, 0.025) * exp(-max(el, 0.0) * 37.0);
        float cloud = fbm(vec2(az * 5.5 + uTime * 0.007, el * 23.0));
        cloud = smoothstep(0.50, 0.86, cloud);
        col += vec3(0.052, 0.076, 0.119) * cloud * (0.25 + 2.3 * exp(-md * 14.0));
        // Uneven constellations. Attenuate subpixel stars instead of blinking at each frame.
        vec2 sc = vec2(az, el) * 88.0;
        vec2 cell = floor(sc);
        float h = hash(cell);
        float spark = length(fract(sc) - 0.29 - 0.42 * vec2(hash(cell + 17.0), hash(cell - 12.0)));
        float size = 0.021 + 0.058 * hash(cell + 3.0);
        float width = max(pixel * 50.0, size);
        float star = step(0.93, h) * (1.0 - smoothstep(0.0, width * 1.6, spark)) * size / width;
        col += vec3(0.71,0.84,1.0) * star * (0.8 + 0.18 * sin(uTime * (1.0 + h) + h * 500.0))
              * smoothstep(0.012, 0.08, el) * (1.0 - cloud);
        // Hazy aureole and the darker lunar maria on a round, slightly gibbous moon.
        col += vec3(0.19, 0.29, 0.47) * exp(-md * 33.0) + vec3(0.21, 0.3, 0.39) * exp(-md * 115.0);
        float r = 0.0168;
        if (md < r + pixel) {
          vec2 uv = vec2(dot(d, normalize(cross(uMoon, vec3(0.0,1.0,0.0)))), d.y - uMoon.y) / r;
          float nz = sqrt(max(0.0, 1.0 - dot(uv, uv)));
          float maria = fbm(uv * 2.9 + vec2(nz, -nz));
          float lit = smoothstep(-0.03, 0.42, 0.46 * uv.x + 0.86 * nz);
          float albedo = (0.69 + 1.91 * smoothstep(0.31, 0.79, maria)) * (1.0 - 0.44 * cloud);
          vec3 disc = vec3(0.065,0.1,0.16) + vec3(1.0, 1.02, 1.04) * lit * albedo;
          col = mix(col, disc, 1.0 - smoothstep(r - pixel, r + pixel, md));
        }
        // The meteor crosses the visible upper panes, on either side of the tree.
        float t = uTime - uTap;
        if (t > 0.0 && t < 2.3) {
          vec2 path = vec2(az, el) - vec2(-0.92 + 0.375 * t, 0.149 - 0.048 * t);
          float across = abs(path.y + 0.128 * path.x);
          float head = exp(-dot(path, path) * 410000.0);
          float w = max(0.00056, pixel);
          float trail = step(path.x, 0.0) * exp(30.0 * min(path.x, 0.0)) * exp(-across / w) * 0.00056 / w;
          col += (head * 4.6 + trail * 1.8) * vec3(1.0, 0.95, 0.83) * (1.0 - smoothstep(1.95, 2.3, t));
        }
        // Successive blue ridges behind the valley. The distant treeline breaks up the
        // silhouette and disappears into mist above the roofs.
        float ridge = -0.024 + 0.105 * fbm(vec2(az * 7.5, 1.0));
        float forest = -0.036 + 0.056 * fbm(vec2(az * 15.0, 2.7)) + noise(vec2(az * 550.0, 0.0)) * 0.007;
        col = mix(col, vec3(0.055,0.102,0.21) + 0.02 * cloud, 1.0 - smoothstep(ridge - pixel, ridge + pixel, el));
        vec3 fog = mix(vec3(0.019, 0.043, 0.094), vec3(0.09,0.15,0.25), 1.0 - smoothstep(-0.064, 0.006, el));
        col = mix(col, fog, 1.0 - smoothstep(forest - pixel, forest + pixel, el));
        vec2 land = vec2(az * 160.0, el * 275.0);
        float house = step(0.962, hash(floor(land))) * (1.0 - smoothstep(0.07,0.36,length(fract(land) - 0.5)));
        col += vec3(0.87, 0.44, 0.14) * house * (1.0 - smoothstep(forest - 0.025, forest, el));
        gl_FragColor = vec4(col, 1.0);
      }`}));return r.position.copy(e),r.renderOrder=1,r.add(nr(n)),{mesh:r,uniforms:n}}function cr(e,t,n,r,i){let a=me(17),o=new Float32Array(3600);for(let r=0;r<900;r++)o.set([(a()-.5)*e,a()*t,-1.5-a()*n,a()],r*4);let s=new R;s.setAttribute(`position`,new E(new Float32Array(2700),3)),s.setAttribute(`aS`,new E(o,4));let c=new de(s,new w({uniforms:i,vertexShader:`
      attribute vec4 aS;
      uniform float uTime, uGust, uDrift, uScale, uMotion;
      varying float vA;
      void main() {
        float t = uTime * uMotion;
        vec3 p = aS.xyz;
        p.y = ${r.toFixed(2)} + mod(aS.y - t * (0.9 + 0.8 * aS.w) - uDrift * (1.0 + aS.w), ${t.toFixed(2)});
        p.x += uMotion * ((0.62 + 1.2 * uGust) * sin(t * 0.6 + aS.w * 6.28)
          + (0.12 + 0.8 * uGust) * sin(t * 2.1 + aS.w * 17.0) + 0.47 * cos(t * 0.8 + aS.x));
        p.z += 0.2 * sin(t * 0.4 + aS.w * 9.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        // Slow and small in the distance. A gentle drift keeps nearby flakes from
        // falling straight down the pane. Give subpixel flakes a soft, stable footprint.
        float size = 0.034 + 0.108 * aS.w * aS.w;
        ${ir}
        vA = (0.29 + 0.39 * aS.w) * min(1.0, gl_PointSize * 0.56);
        gl_PointSize = max(gl_PointSize, 1.6);
      }`,fragmentShader:`
      varying float vA;
      void main() {
        vec2 q = (gl_PointCoord - 0.5) * vec2(2.15, 1.83);
        float a = exp(-dot(q,q)*3.25);
        gl_FragColor = vec4(vec3(0.72, 0.81, 1.0) * vA * a, 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return c.frustumCulled=!1,c}function lr(e,t,n,r,i){let a=me(Math.round(e.x*13+e.z*7)+3),o=new Float32Array(r*4);for(let e=0;e<r;e++)o.set([(a()-.5)*t,(a()-.5)*t,a(),a()],e*4);let s=new R;s.setAttribute(`position`,new E(new Float32Array(r*3),3)),s.setAttribute(`aS`,new E(o,4));let c=new de(s,new w({uniforms:{...i,uAt:{value:e.clone()}},vertexShader:`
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
        ${ir}
      }`,fragmentShader:`
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vec3(1.0, 0.92, 0.82) * vA * exp(-d * d * 3.0), 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return c.frustumCulled=!1,c}var ur=new l(-.318,.105,-1).normalize(),dr=[[`Liebe Sila, höre zu,`,`ein herzensguter Mensch bist du,`,`Das sagt man dir nicht jeden Tag,`,`Und trotzdem für andre da.`],[`Du liest die Bücher Seit’ für Seit’,`,`doch Filme? Lücken weit und breit,`,`Und Süßkartoffeln, goldbraun und frisch,`,`kommen als Pommes auf den Tisch.`],[`Dein Bett ist voll mit Kuscheltieren,`,`die jeden freien Platz blockieren,`,`Doch Liebling deiner Kuschelgala,`,`bleibt nur einer, dein Koala.`],[`Mit Mathe, da hapert’s,`,`und manche Rechnung fängst du zweimal an.`,`Doch Geld gibst du gern aus…`],[`Und klopft der Grinch an deine Tür,`,`klaut er dir nichts, er bleibt bei dir,`,`Sein Herz, sonst viel zu eng und klein,`,`wächst neben dir ganz von allein.`],[`Drum sag ich’s heut mal ohne Scherz,`,`Ich dank dir für dein großes Herz,`,`Was du so tust, ich staune jedes Mal,`,`Du bist als Mensch einfach genial.`,`O Sila, bleib so, wie du bist,`,`weil’s mit dir einfach schöner ist.`]],fr=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function pr(e,t,n,r,i,a){let o=``;for(let s=0;s<i*2;s++){let c=s/(i*2)*Math.PI*2,l=s%2?1+a:1;o+=`${s?`L`:`M`}${(e+Math.cos(c)*n*l).toFixed(1)} ${(t+Math.sin(c)*r*l).toFixed(1)}`}return`${o}Z`}var mr=`<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <path d="${pr(50,62,31,29,22,.09)}" fill="#6fae2f"/>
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
</svg>`;function hr(e,{name:t=`Sila`,onOpen:n=null,onClose:r=null}={}){let i=document.createElement(`button`);i.type=`button`,i.className=`ax-env`,i.setAttribute(`aria-label`,`Ein Brief für ${t} — öffnen`);let a=document.createElement(`div`);a.className=`ax-letter`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-hidden`,`true`),a.setAttribute(`aria-label`,`Ein Brief für ${t}`);let o=0,s=dr.map(e=>`<p class="ax-st">${e.map(e=>`<span class="ax-ln" style="--i:${o++}">${fr(e)}</span>`).join(``)}</p>`).join(``);a.innerHTML=`
    <div class="ax-paper">
      <button class="ax-close" type="button" aria-label="Brief schließen">×</button>
      <h2 class="ax-to">Für ${fr(t)}<span class="ax-grump">${mr}</span></h2>
      ${s}
    </div>`,e.append(i,a);let c=a.querySelector(`.ax-close`);c.tabIndex=-1;let l=()=>{i.classList.contains(`is-open`)||(i.classList.add(`is-open`),setTimeout(()=>{i.classList.contains(`is-open`)&&(a.removeAttribute(`aria-hidden`),a.classList.add(`on`),c.tabIndex=0,c.focus({preventScroll:!0}),a.querySelector(`.ax-paper`).scrollTop=0,n==null||n())},matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:650))},u=()=>{a.classList.remove(`on`),i.classList.remove(`is-open`),i.focus({preventScroll:!0}),c.tabIndex=-1,a.setAttribute(`aria-hidden`,`true`),r==null||r()};return i.addEventListener(`click`,l),a.addEventListener(`click`,e=>{(e.target===a||e.target.closest(`.ax-close`))&&u()}),addEventListener(`keydown`,e=>{i.classList.contains(`is-open`)&&(e.key===`Escape`&&u(),e.key===`Tab`&&a.classList.contains(`on`)&&(e.preventDefault(),c.focus({preventScroll:!0})))}),{env:i,show(e){i.classList.toggle(`on`,e)},get isOpen(){return a.classList.contains(`on`)},get envelopeOpen(){return i.classList.contains(`is-open`)},open:l,close:u}}function gr(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=new k(n);return r.colorSpace=L,r.anisotropy=8,{map:r,g:n.getContext(`2d`)}}function _r(e,t,n,r){e.save(),e.translate(t,n),e.rotate(t*.1),e.lineWidth=Math.max(1.45,.07*r),e.beginPath();for(let t=0;t<6;t++){e.moveTo(0,0),e.lineTo(0,r);for(let t of[-1,1])e.moveTo(0,r*.52),e.lineTo(t*.24*r,r*.75);e.rotate(Math.PI/3)}e.stroke(),e.restore()}function vr(e,t,n,r){let i=me(1225),a=e=>{let{map:t,g:n}=gr(1024,704),r=n.createLinearGradient(0,0,160,704);r.addColorStop(0,e?`#286455`:`#103a32`),r.addColorStop(1,e?`#0c3f35`:`#225847`),n.fillStyle=r,n.fillRect(0,0,1024,704);for(let e=0;e<36e3;e++)n.fillStyle=e%2?`#f5edb51b`:`#0b180b33`,n.fillRect(1024*i(),704*i(),.55+i()*3,.8+i());n.strokeStyle=`#d9ac6290`,n.lineWidth=2,n.strokeRect(16,16,992,672),e||(n.lineWidth=5,n.strokeStyle=`#071d17a0`,n.beginPath(),n.moveTo(0,704),n.lineTo(512,265),n.lineTo(1024,704),n.stroke());for(let t=0;t<7;t++)for(let r=0;r<10;r++){let a=r*99+51+t%2*52,o=55+96*t;e&&Math.abs(a-512)>(640-o)*.68||(n.strokeStyle=i()>.69?`#f8d980df`:`#b6d2adaa`,_r(n,a+21*(i()-.5),o+18*(i()-.5),6+13*i()))}if(e)for(let[e,t]of[[0,512],[1024,-512]]){let r=(t,r,i,a,o=[])=>{n.strokeStyle=i,n.lineWidth=a,n.setLineDash(o),n.beginPath(),n.moveTo(e+t,r),n.lineTo(512+t,704+r),n.stroke()};r(0,0,`#deb967`,50),r(0,0,`#f8eaca`,42),r(0,0,`#b6282b`,42,[34,34]),r(Math.sign(t)*38,0,`#f1cc86`,3,[7,6])}return new P({map:t,roughness:.87,sheen:.23,sheenColor:`#c7c594`,side:2})},s=new o(new M(n,r).rotateX(-Math.PI/2),a(!1));s.position.y=.026,s.receiveShadow=!0,e.add(s);let c=new H;c.position.set(0,.02,r*.72),t.add(c);let l=new O({color:`#a71426`,roughness:.41}),u=new O({color:`#ffc975`,roughness:.28,metalness:.69}),d=new B(.302,.31,.046,80),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getZ(e),r=Math.atan2(t,n),i=1+.017*Math.sin(7*r)+.023*Math.cos(4*r+.4)+.014*Math.cos(13*r);f.setXYZ(e,t*i,f.getY(e),n*i)}d.computeVertexNormals(),c.add(new o(d,l));let p=new o(new m(.255,.021,12,72).rotateX(-Math.PI/2),u);p.position.y=.03,c.add(p);let{map:h,g}=gr(384,384);g.fillStyle=`#fbe5b9`,g.fillRect(0,0,384,384);let _=new Image;_.onload=()=>{g.drawImage(_,8,7,368,368),h.needsUpdate=!0},_.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(mr.replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" width="384" height="384" `));let v=new o(new ce(.249,64).rotateX(-Math.PI/2),new O({map:h,roughness:.53}));return v.position.y=.027,c.add(v),a(!0)}var yr={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new U(1,1)},uGrain:{value:.008},uFrame:{value:[0,0,1,1]}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime, uGrain; uniform vec2 uRes; uniform vec4 uFrame; varying vec2 vUv;
    void main() {
      vec2 uv = uFrame.xy + vUv * uFrame.zw;
      vec2 c = uv - 0.5;
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, 1.075);
      col += vec3(-0.006, 0.004, 0.024) * (1.0 - smoothstep(0.02, 0.52, l));
      col = (col - 0.32) * 1.045 + 0.32;
      col *= 1.0 - 0.37 * smoothstep(0.05, 0.46, dot(c, c));
      float g = fract(52.982 * fract(dot(floor(uv * uRes) + fract(uTime * 7.31) * 113.0, vec2(0.06711056, 0.00583715)))) - 0.5;
      col += g * uGrain * (1.0 - 0.7 * col);
      gl_FragColor = vec4(col, 1.0);
    }`},br=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};async function xr(n=new URLSearchParams(location.search),r){var i;document.documentElement.classList.add(`art`);let s=document.getElementById(`app`),f=document.createElement(`div`);f.className=`ax-logo`,f.innerHTML=`LILY<span>.exe</span>`;let m=document.createElement(`div`);m.className=`ax-wait`,m.setAttribute(`role`,`status`),m.setAttribute(`aria-label`,`Lädt`),s.append(f,m),Y.off=!0;let h=(n.get(`to`)||`Sila`).trim().slice(0,24)||`Sila`,g=matchMedia(`(prefers-reduced-motion: reduce)`).matches||n.get(`motion`)===`reduce`,_=n.has(`capture`),v=_&&n.has(`print`),y=(e,t)=>n.has(e)?Number(n.get(e)):t,b=matchMedia(`(pointer: coarse)`).matches,S=document.getElementById(`stage`),C=new a({canvas:S,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1});if(!C.capabilities.isWebGL2)throw Error(`WebGL2 required`);let w=Math.min(window.devicePixelRatio||1,b?2:1.75),E=Math.min(w,1),O=w;C.setPixelRatio(O),C.outputColorSpace=L,C.toneMapping=4,C.toneMappingExposure=y(`expo`,1),C.shadowMap.enabled=!0,C.shadowMap.type=1,C.shadowMap.autoUpdate=!1;let k=new te;k.background=new j(131850);{let n=new e(C);try{let e=await new t().loadAsync(r||`./bloom/env/christmas_photo_studio_01_512.hdr`);k.environment=n.fromEquirectangular(e).texture,e.dispose()}catch(e){console.warn(`[art] env`,e)}n.dispose(),k.environmentIntensity=y(`envk`,.135)}let A=new ie(60,1,.3,420),ee=-2.15,M=-6.65,N={x0:-25,x1:25,floor:M,ceil:20.35,back:-27.5,front:32,rail:9},P=(e,t,n)=>new l(N.x1-n,t,e),F={floor:M,ceil:N.ceil,back:N.back,x0:N.x0,x1:N.x1,couch:{x:0,z:11.8,yaw:Math.PI},table:{x:0,z:0},kommode:{x:0,z:N.back+2.55},lamp:{x:22,z:-17},door:[-12,-5,14.35],kitchen:{x0:-16,x1:8,back:-20,pot:[-2,-16.8],lamp:[-2,14.85,-14]},hearth:{x:14.5,z:N.back,s:5,hh:1,w:7,d:3,open:1.02,openH:1.72,mantel:2.55},windows:[{wall:`back`,c:-13.5,sill:2.3499999999999996,hw:5,top:15.35},{wall:`left`,c:-9,sill:2.3499999999999996,hw:5,top:15.35}],sconce:[-6.9,6.9,11.35,N.back+.8]},I={value:0},re=Cn({...N,windows:F.windows,door:F.door,rug:[0,2,12.5,8.5],skin:[F.hearth.x,N.back+12.5,4.2,.35]});k.add(re.group);let R=Yn(F,I);for(let e of[`couch`,`table`,`kommode`,`lamp`,`sconces`,`hearth`,`windows`,`door`,`kitchen`])k.add(R[e]);let ae=sr(new l(0,11.35,22),ur);ae.mesh.renderOrder=1,k.add(ae.mesh);let oe={uTime:I,uGust:{value:0},uDrift:{value:0},uScale:{value:500},uMotion:{value:+!g}};for(let e of F.windows){let t=new H;e.wall===`left`?(t.position.set(N.x0,0,e.c),t.rotation.y=Math.PI/2):t.position.set(e.c,0,N.back),t.add(cr(e.hw*2+10,32,22,-8.65,oe)),k.add(t)}let z=Vt({x:0,z:0,H:15.5,R:5,seed:5,tier:b?`low`:`mid`});z.group.position.set(-16.65,M,-19.8),z.group.scale.setScalar(1.36),z.group.rotation.y=.6,k.add(z.group);let ce=R.hearthAt,le=Ht({r:1.2,seed:9});le.position.set(ce.chimney.x,ce.chimney.y,ce.chimney.z+.35),le.scale.setScalar(2.1),k.add(le);let B=ce.mantel.z+1.15,de=ce.mantel.y+.25,fe=F.hearth.w+.3,V=Bt([[-fe-.2,de-3.2,B-.4],[-fe,de,B],[-fe/2,de-1.1,B+.25],[0,de-.05,B],[fe/2,de-1.1,B+.25],[fe,de,B],[fe+.2,de-3.2,B-.4]].map(([e,t,n])=>new l(ce.mantel.x+e,t,n)),{thick:1.14,bulbs:29,seed:4});k.add(V.group);let me=er(k,z,le,V,N),he=ar(ce.flames,5.4,4.6);k.add(he.group);let _e=or(R.flames);_e.uniforms.uMotion.value=+!g,k.add(_e.points);let ve={uTime:I,uScale:oe.uScale,uMotion:oe.uMotion};k.add(lr(R.cocoaTop,.32,3.2,26,ve)),k.add(lr(P(-2,4.049999999999999,-16.8),.9,7,34,ve));let W=new ln(C,new l(0,ee,-.5));{let e=JSON.parse(JSON.stringify(Qt));for(e.items.push({kind:`green`,id:`ilex`,count:2}),e.items.forEach((e,t)=>{e.key=`i${t+1}`}),W.instant=!0,W.set(e);W.queue.length||W._finish;)W.update();W.instant=!1,ge.killTweensOf(W.energy),W.energy.value=1,Qn(W,k,ee)}let ye=.016;W.wind.uWindAmt.value=ye;let G=(()=>{let e=2.6,t=1.8,n=new H,r=new H,i=hn(`felt`,[.016,.097,.053]),a=new o(new ne(e,.05,t),i);a.position.set(0,.025,-.9);let s=new ue().moveTo(-1.3,0).lineTo(e/2,0).lineTo(0,-1.692).lineTo(-1.3,0),c=new pe(s),u=c.attributes.uv,d=c.attributes.position;for(let n=0;n<u.count;n++)u.setXY(n,(d.getX(n)+e/2)/e,1+d.getY(n)/(t*.94));c.rotateX(-Math.PI/2);let f=new H,p=vr(a,f,e,t);f.position.set(0,.065,-1.8);let m=new o(c,p);f.add(m);let h=new o(new ne(e*.9,.02,t*.85),hn(`trim`,[.85,.8,.68]));h.position.set(0,.03,-.9),r.add(a,f,h);for(let e of[a,m,h])e.castShadow=!0,e.receiveShadow=!0;n.add(r),n.position.set(F.table.x+3.45,-2.138,F.table.z+2.75),n.rotation.y=-.1,r.rotation.x=Math.PI/2-.6;let g=Jn(3.2,.48,.67);return g.position.z=-.08,n.add(g),{group:n,flap:f,paper:h,open:0,corners:[new l(-1.3,0,0),new l(e/2,0,0),new l(-1.3,0,-1.8),new l(e/2,0,-1.8)],lean:r}})();k.add(G.group);let be=y(`lk`,1),xe=y(`key`,218),K={fire:new T(0xff8a3a,0,0,2),lamp:new T(0xffcf9a,0,0,2),sconceL:new T(0xffc98f,0,0,2),sconceR:new T(0xffc98f,0,0,2),tree:new T(0xffb870,0,0,2),tv:new T(0xffffff,0,0,2),candle:new T(0xffaa52,0,8,2),candleR:new T(0xffaf55,0,8,2),key:new u(0xfff0d7,0,31,.68,.95,2),kitchen:new u(0xffd6a4,0,0,1.1,.6,2),moon:new d(9086207,0)};K.fire.position.copy(ce.fire).add(new l(0,.8,F.hearth.d-.6)),K.lamp.position.set(F.lamp.x,8.65,F.lamp.z),K.sconceL.position.copy(R.sconceAt[0]),K.sconceR.position.copy(R.sconceAt[1]),K.tree.position.set(-12,3.3499999999999996,-12.4),K.tv.position.set(F.kommode.x,5.1,F.kommode.z+3),K.candle.position.set(-4.9,-1.43,-1.96),K.candleR.position.set(2.4,-1.43,-1.86),K.key.position.set(-5.4,10.049999999999999,5.2),K.key.target.position.set(0,ee,-.15),k.add(K.key.target),K.kitchen.position.copy(P(F.kitchen.lamp[0],F.kitchen.lamp[1]-.4,F.kitchen.lamp[2])),K.kitchen.target.position.copy(K.kitchen.position).setY(M),k.add(K.kitchen.target);let Se=new l(-6,M,-8);K.moon.position.copy(Se).addScaledVector(new l(-.45,.62,-.65).normalize(),90),K.moon.target.position.copy(Se),k.add(K.moon.target);let Ce=(e,t,n,r,i=-6e-4,a=.06)=>{e.castShadow=!0,e.shadow.mapSize.set(t,t),e.shadow.camera.near=n,e.shadow.camera.far=r,e.shadow.bias=i,e.shadow.normalBias=a,e.shadow.radius=4};Ce(K.fire,b?512:1024,.5,90,-.002,.05),Ce(K.moon,b?1024:2048,10,200,-4e-4,.08),Object.assign(K.moon.shadow.camera,{left:-45,right:45,top:45,bottom:-45}),Ce(K.key,b?512:1024,4,24,-7e-4,.018),K.key.shadow.radius=3,Ce(K.kitchen,512,1,70,-.001,.05);for(let e of Object.values(K))k.add(e);let q={ch:2,lamp:0,lampOn:1,sconce:0,sconceOn:1,kitchen:0,kitchenOn:1,puff:-1e3,fireK:0,candleK:0,gust:0,stir:0,snow:0,lit:0,last:null},we=[[0,0,0],[1,.45,.15],[.35,.45,.9],[.7,.7,.72]],J=new Oe(C,new x(2,2,{type:c,samples:4}));J.renderTarget1.samples=0,J.renderTarget1.depthBuffer=!1,J.renderTarget2.depthTexture=new p(2,2),v&&(J.renderTarget2.texture.generateMipmaps=!0,J.renderTarget2.texture.minFilter=se),J.addPass(new ke(k,A));let Ee=tr(A,J.renderTarget2.depthTexture,v);J.addPass(Ee);let De=new je(new U(2,2),y(`bloom`,.28),.27,y(`bth`,1.25)),Ae=De.materialHighPassFilter;Ae.fragmentShader=Ae.fragmentShader.replace(`vec4 texel = texture2D( tDiffuse, vUv );`,`vec4 texel = texture2D( tDiffuse, vUv );
      if ( any( isnan( texel.rgb ) ) || any( isinf( texel.rgb ) ) ) texel.rgb = vec3( 0.0 );
      texel.rgb *= min( 1.0, 12.0 / max( 1e-4, max( texel.r, max( texel.g, texel.b ) ) ) );`),Ae.fragmentShader.includes(`isinf`)||console.warn(`[art] bloom clamp hook not found (three changed?)`);let Me=De.setSize.bind(De);v||(De.setSize=(e,t)=>Me(Math.max(2,e>>1),Math.max(2,t>>1))),J.addPass(De),J.addPass(new Ne);let Pe=new Te(yr);Pe.uniforms.uGrain.value=y(`grain`,.008),Pe.needsSwap=!1,J.addPass(Pe);let Fe=hr(s,{name:h}),Ie=1,Le=1,X={base:new l,pitch:0,look:{yaw:0,pitch:0,ty:0,tp:0,idle:0,max:.4}},Re=+(n.get(`view`)===`table`),ze=Re,Be=e=>{let t=e/(2*Math.tan(A.fov*Math.PI/360));Ee.uniforms.focalPx.value=t,oe.uScale.value=he.uniforms.uScale.value=_e.uniforms.uScale.value=t,z.setPixelRatio(t/420*1.85),V.setPixelRatio(t/420*1.1)},Ve=()=>{let e=document.getElementById(`stage-wrap`)||S.parentElement;Ie=Math.max(1,e.clientWidth||innerWidth),Le=Math.max(1,e.clientHeight||innerHeight),C.setSize(Ie,Le,!1),J.setPixelRatio(O),J.setSize(Ie,Le),A.aspect=Ie/Le;let t=1-br(.65,1.32,A.aspect);X.base.set(-1.65*(1-t),7.6+t*.6,17.4-t),X.fov=Math.max(58,Math.min(85,Math.atan(.94/A.aspect)*360/Math.PI)),X.nearFov=Math.max(46.5,Math.min(81,Math.atan(.72/A.aspect)*360/Math.PI)),X.pitch=Math.atan2(N.ceil-X.base.y-.65,X.base.z-N.back)-X.fov*Math.PI/360,X.look.max=A.aspect<.8?.8:.45,ae.mesh.position.copy(X.base),ae.uniforms.uC.value.copy(X.base),Pe.uniforms.uRes.value.set(S.width,S.height)};Ve(),addEventListener(`resize`,Ve),(i=window.visualViewport)==null||i.addEventListener(`resize`,Ve);let He=new D,Ue=new U,We=new Map,Ge=[],Z=(e,...t)=>t.forEach(t=>(We.set(t,e),Ge.push(t)));Z(`bouquet`,W.group),Z(`envelope`,G.group),Z(`window`,R.windows,ae.mesh),Z(`tree`,z.group),Z(`hearth`,R.hearth,he.group),Z(`garland`,V.group,le),Z(`table`,R.table),Z(`remote`,R.remote),Z(`tv`,R.kommode),Z(`lamp`,R.lamp),Z(`sconce`,R.sconces),Z(`door`,R.door,R.kitchen),Z(`couch`,R.couch);let Ke=(e,t)=>{He.setFromCamera(Ue.set(e*2-1,t*2-1),A),He.params.Points.threshold=.2;for(let e of He.intersectObjects([re.group,...Ge],!0))if(e.object.visible&&!e.object.isPoints){for(let t=e.object;t;t=t.parent)if(We.has(t))return{name:We.get(t),point:e.point};return null}return null},qe=(e,t)=>{var n;return((n=Ke(e,t))==null?void 0:n.name)??null},Je=(e,t)=>{let n=S.getBoundingClientRect(),r=Ke((e-n.left)/n.width,1-(t-n.top)/n.height);if(!r)return ze=0,null;let i=r.name,a=I.value;return q.last=i,(i===`table`||i===`bouquet`)&&(ze=1-ze,X.look.ty=X.look.tp=0),i===`bouquet`?q.gust=1:i===`envelope`?Fe.env.click():i===`window`?(ae.uniforms.uTap.value=a,q.snow=1,q.lit=1):i===`tree`?z.wave(a):i===`hearth`?q.stir=1:i===`garland`?V.wave(r.point,a):i===`table`?q.candleK=1:i===`remote`||i===`tv`?(q.ch=(q.ch+1)%4,R.screen.uCh.value=q.ch,R.screen.uSw.value=a):i===`lamp`?q.lampOn=1-q.lampOn:i===`sconce`?q.sconceOn=1-q.sconceOn:i===`door`?q.kitchenOn=1-q.kitchenOn:i===`couch`&&(q.puff=a),i};addEventListener(`keydown`,e=>{Fe.envelopeOpen||(e.key===`Escape`&&(ze=0),e.key===`Enter`&&e.target===S&&(ze=1-ze))}),S.tabIndex=0,S.setAttribute(`aria-label`,`Weihnachtszimmer. Mit Eingabe zum Tisch oder zurück, mit Escape zur Übersicht.`);let Ye=null;S.addEventListener(`pointerdown`,e=>{e.isPrimary&&(Ye={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:e.timeStamp})}),addEventListener(`pointermove`,e=>{if(!Ye||!e.isPrimary)return;let t=e.clientX-Ye.x,n=e.clientY-Ye.y;Ye.x=e.clientX,Ye.y=e.clientY;let r=A.fov*Math.PI/180/Le,i=X.look;i.ty=Math.max(-i.max,Math.min(i.max,i.ty+t*r)),i.tp=Math.max(-.16,Math.min(.16,i.tp+n*r)),i.idle=0}),addEventListener(`pointerup`,e=>{let t=Ye;Ye=null,t&&e.isPrimary&&e.timeStamp-t.t0<400&&Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<12&&Je(e.clientX,e.clientY)}),addEventListener(`pointercancel`,()=>Ye=null),C.shadowMap.needsUpdate=!0,C.setRenderTarget(J.renderTarget1);try{await C.compileAsync(k,A)}catch{}C.setRenderTarget(null);let Xe=0,Ze=!1,Qe=!1,$e=new l,et=(e,t=!0)=>{Xe+=e;let n=g?Xe+8:Xe;I.value=n,Y.time.value=Xe*(g?.35:1);let r=+!g,i=Math.min(1,e*5),a=br(.5,1.6,n),o=br(1.1,2.3,n),s=br(1.8,3.2,n),c=br(2.5,3.6,n),l=br(3.3,4.1,n),u=Math.exp(-e*.7);q.stir*=u,q.candleK*=Math.exp(-e*1.2),q.gust*=Math.exp(-e*.55),q.snow*=Math.exp(-e*.5),q.lit*=Math.exp(-e*.35),oe.uGust.value=q.snow,oe.uDrift.value+=e*2*q.snow*r,ae.uniforms.uLit.value=+(q.lit>.2),ae.uniforms.uTime.value=n,W.wind.uWindAmt.value=ye*(1+9*q.gust);let d=n*r,f=.82+.1*Math.sin(d*7.3)+.06*Math.sin(d*12.9+1.3)+.05*Math.sin(d*23.1+4);q.fireK=s*(1+.8*q.stir),he.uniforms.uTime.value=n,he.uniforms.uK.value=q.fireK,K.fire.intensity=127*be*q.fireK*f,R.glow.fire.value.setRGB(1.6,.42,.08).multiplyScalar(q.fireK*(.7+.3*f));let p=.9+.06*Math.sin(d*11)+.04*Math.sin(d*17.3+2);_e.uniforms.uTime.value=n,_e.uniforms.uK.value=s,_e.uniforms.uFlare.value=q.candleK,K.key.intensity=xe*be*(.18+.82*s),K.candleR.intensity=K.candle.intensity=1.55*be*s*p*(1+.8*q.candleK),R.glow.candle.value.setRGB(.5,.25,.08).multiplyScalar(s*p),z.update(n),z.setLights(o),V.update(n),V.setLights(o),me.update(n*r,o),K.tree.intensity=32*be*o*(.96+.04*Math.sin(d*2.1)),q.lamp+=(q.lampOn*c-q.lamp)*i,q.sconce+=(q.sconceOn*c-q.sconce)*i,K.lamp.intensity=110*be*q.lamp,R.glow.lamp.value.setRGB(1,.72,.42).multiplyScalar(2.2*q.lamp),K.sconceL.intensity=K.sconceR.intensity=22*be*q.sconce,R.glow.sconce.value.setRGB(1,.7,.4).multiplyScalar(2.2*q.sconce),q.kitchen+=(q.kitchenOn*a-q.kitchen)*i,K.kitchen.intensity=900*be*q.kitchen,R.glow.kitchen.value.setRGB(3,2.3,1.5).multiplyScalar(q.kitchen);let m=Math.exp(-Math.max(0,n-R.screen.uSw.value)*7),h=we[q.ch];R.screen.uCh.value=q.ch,R.screen.uTv.value=l,K.tv.color.setRGB(h[0]+.5*m,h[1]+.5*m,h[2]+.5*m),K.tv.intensity=41*be*l*(q.ch===1?f:.94+.06*Math.sin(d*3.1))*(q.ch||m?1:0),K.moon.intensity=2.5*be;let _=n-q.puff;for(let e of R.couch.userData.pillows)e.position.y=e.userData.y+(_<2?.35*Math.sin(_*(12+e.userData.y))*Math.exp(-_*3.5)*r:0);!Ze&&n>4.6&&(Ze=!0,Fe.show(!0)),G.open+=(+!!Fe.envelopeOpen-G.open)*Math.min(1,e*(g?30:6)),G.flap.rotation.x=-2.5*G.open,G.paper.position.z=-.9-.7*G.open,G.paper.position.y=.03+.25*G.open,!Qe&&n>5.2&&(Qe=!0,g||(z.wave(n),V.wave($e.copy(ce.mantel),n+1.2)));{let t=g?1:1-(1-Math.min(1,Xe/6.5))**3,n=X.look;if(!Ye&&(n.idle+=e,n.idle>5)){let t=Math.min(1,e*.6);n.ty-=n.ty*t,n.tp-=n.tp*t}n.yaw+=(n.ty-n.yaw)*Math.min(1,e*8),n.pitch+=(n.tp-n.pitch)*Math.min(1,e*8);let i=Xe*r,a=1-br(.52,.83,A.aspect);Re+=(ze-Re)*(g?1:1-Math.exp(-e*3.8));let o=br(0,1,Re),s=(e,t)=>e+(t-e)*o;A.fov=s(X.fov,X.nearFov),A.updateProjectionMatrix(),Ee.uniforms.focus.value=o,Be(S.height),A.position.set(s(X.base.x,.95+1.1*a)+.06*Math.sin(i*.31)+.03*Math.sin(i*.77+1)+(1-t)*1.5,s(X.base.y,4.72)+.05*Math.sin(i*.27+2)+.02*Math.sin(i*.93)+(1-t)*3.5,s(X.base.z,9.62+.55*a)+(1-t)*10),A.rotation.set(s(X.pitch,-.456)+n.pitch+.004*Math.sin(i*.23+.5)-(1-t)*.06,s(X.base.x/32,.08)+n.yaw+.005*Math.sin(i*.19+3)+(1-t)*.05,.003*Math.sin(i*.17),`YXZ`),A.updateMatrixWorld()}{G.lean.updateMatrixWorld();let e=S.getBoundingClientRect(),t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a of G.corners){$e.copy(a),G.lean.localToWorld($e).project(A);let o=e.left+($e.x+1)/2*e.width,s=e.top+(1-$e.y)/2*e.height;t=Math.min(t,o),r=Math.max(r,o),n=Math.min(n,s),i=Math.max(i,s)}let a=Math.max(48,r-t),o=Math.max(48,i-n),s=(t+r)/2,c=(n+i)/2,l=Fe.env.style;l.left=`${s-a/2}px`,l.top=`${c-o/2}px`,l.width=`${a}px`,l.height=`${o}px`}Pe.uniforms.uTime.value=Xe,t&&J.render(e)},Q={n:0,t:0,slow:0,calm:0,ceiling:w},tt=()=>{for(let e of[J.renderTarget1,J.renderTarget2])e.samples=0,e.dispose()},nt=e=>{O=Math.round(e*100)/100,C.setPixelRatio(O),Ve()},rt=e=>{if(Q.n++,Q.t+=e,e>.034&&Q.slow++,Q.n<12||Q.n<60&&Q.t<1)return;let t=Q.slow/Q.n;Q.n=Q.slow=Q.t=0,t>.2&&O>E?(Q.calm>=6&&(Q.ceiling=O-.01),Q.calm=0,nt(Math.max(E,O-.25))):t>.2&&J.renderTarget2.samples?tt():t<.015?++Q.calm>=6&&O+.25<=Q.ceiling&&nt(O+.25):Q.calm=0},it=performance.now(),at=e=>{requestAnimationFrame(at);let t=(e-it)/1e3;it=e,t>.25&&(t=1/60),et(Math.max(0,t)),rt(t)};if(_?et(0):requestAnimationFrame(at),requestAnimationFrame(()=>{m.classList.add(`gone`),setTimeout(()=>m.remove(),1200)}),n.has(`debug`)||navigator.webdriver){let e={bouquet:W.group,envelope:G.lean,tree:z.group,hearth:he.group,garland:V.group,table:R.table,remote:R.remote,tv:R.kommode,lamp:R.lamp,sconce:R.sconces,door:R.door,couch:R.couch,window:R.windows};window.__ART={renderer:C,scene:k,camera:A,composer:J,letter:Fe,living:R,live:q,LAY:F,atelier:W,tree:z,garland:V,envelope:G,lights:K,touch:Je,pick:qe,targets:e,setScale:Be,film:Pe,lens:Ee,seek(e){et(e,!1),et(0)},get clock(){return Xe},advance(e=1,t=1/30){for(let n=0;n<e;n++)et(t,n===e-1)}}}}export{xr as startArt};