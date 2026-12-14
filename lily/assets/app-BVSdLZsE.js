import{i as e,n as t,r as n,t as r}from"./HDRLoader-BFALUM8c.js";import{$ as i,Bn as a,D as o,E as s,En as c,Hn as l,K as u,M as d,Q as f,R as p,Rn as m,Sn as h,T as g,Tn as _,U as v,V as y,_ as b,_n as x,_t as S,a as C,bn as w,c as T,d as E,dt as D,f as O,ft as k,gn as A,gt as j,hn as ee,ht as M,i as N,in as te,it as P,j as F,kn as ne,l as I,lt as re,p as ie,pn as ae,pt as oe,r as L,rn as R,rt as se,s as ce,sn as le,vn as ue,vt as de,wn as fe,xn as z,z as pe,zn as B}from"./three.core-v3OeRkTA.js";import{t as me}from"./BufferGeometryUtils-DmbHXq1P.js";import{c as V}from"./index-GKlBP544.js";var he={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ge=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},_e=new D(-1,1,1,-1,0,1),ve=new class extends C{constructor(){super(),this.setAttribute(`position`,new d([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new d([0,2,0,0,2,0],2))}},ye=class{constructor(e){this._mesh=new f(ve,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_e)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},be=class extends ge{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof A?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ne.clone(e.uniforms),this.material=new A({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ye(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},xe=class extends ge{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Se=class extends ge{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ce=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new m);this._width=n.width,this._height=n.height,t=new l(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pe}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new be(he),this.copyPass.material.blending=0,this.timer=new fe}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}xe!==void 0&&(r instanceof xe?n=!0:r instanceof Se&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new m);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},we=class extends ge{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new E}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Te={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new E(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Ee=class e extends ge{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new m(256,256):new m(e.x,e.y),this.clearColor=new E(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new l(a,o,{type:pe,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new l(a,o,{type:pe,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new l(a,o,{type:pe,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),o=Math.round(o/2)}let s=Te;this.highPassUniforms=ne.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new A({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new m(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ne.clone(he.uniforms),this.blendMaterial=new A({uniforms:this.copyUniforms,vertexShader:he.vertexShader,fragmentShader:he.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new E,this._oldClearAlpha=1,this._basic=new i,this._fsQuad=new ye(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new m(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new A({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new m(.5,.5)},direction:{value:new m(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new A({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ee.BlurDirectionX=new m(1,0),Ee.BlurDirectionY=new m(0,1);var De={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Oe=class extends ge{constructor(){super(),this.isOutputPass=!0,this.uniforms=ne.clone(De.uniforms),this.material=new R({name:De.name,uniforms:this.uniforms,vertexShader:De.vertexShader,fragmentShader:De.fragmentShader}),this._fsQuad=new ye(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},O.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ke={compass:`<circle cx="12" cy="12" r="9.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M17 7l-3.4 6.6L7 17l3.4-6.6Z"/><path fill="currentColor" d="m17 7-3.4 6.6-3.2-3.2Z"/>`,back:`<path d="m10 5-7 7 7 7m-6-7h17"/>`,room:`<path d="m2 11 10-8 10 8M5 9v12h14V9M10 21v-7h4v7"/>`,flowers:`<path d="M10 13C0 16 1 4 9 9 4 0 20 0 15 9c8-5 9 7-1 4 3 8-7 8-4 0ZM12 19v3m0-1c4-5 7-4 9-5-2 5-5 5-9 5Z"/><circle cx="12" cy="11" r="1.8"/>`,table:`<rect x="2" y="6" width="20" height="13" rx="1"/><path d="m3 7 9 7 9-7"/>`,gift:`<path d="M2 8h20v4H2zm2 4v9h16v-9M12 8v13M12 8C1.5 8 4 1 8 3c2 1 3 2 4 5Zm0 0c10.5 0 8-7 4-5-2 1-3 2-4 5Z"/>`,kitchen:`<path d="M3 9h18m-16 0v7a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V9M1 12h4m14 0h4M9 6c2-1-2-2 0-4m6 4c2-1-2-2 0-4"/>`,train:`<path d="M3 14h18l-2-6H9V5H3v9m-1-9h8m5 3V4h3v4M2 21h20"/><circle cx="6" cy="17" r="2.6"/><circle cx="12" cy="17" r="2.6"/><circle cx="18" cy="17" r="2.6"/>`,ride:`<path d="m3 21 5-18m13 18L16 3M5 18h14M6 13h12M7 9h10M8 5h8"/>`,zoom:`<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>`,play:`<path d="M7 4v16l13-8Z"/>`,stop:`<path d="M8 5v14m8-14v14"/>`,light:`<path d="M8 16c0-4-3-3-3-8a7 7 0 0 1 14 0c0 5-3 4-3 8Zm1 3h6m-5 3h4"/>`,open:`<path d="M5 17a3 2.5 0 1 0 3 2.5V6l12-3v13a3 2.5 0 1 1-3-2.5M8 10l12-3"/>`,close:`<path d="M5 5l14 14m0-14L5 19"/>`},Ae=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`+ke[e]+`</svg>`,je=[[`room`,`Wohnzimmer`],[`flowers`,`Blumenstrauß`],[`table`,`Geschenktisch`],[`gift`,`Spieluhr`],[`train`,`Eisenbahn`],[`kitchen`,`Weihnachtsküche`]];function Me(e,t){let n=document.createElement(`nav`);n.className=`ax-tour`,n.setAttribute(`aria-label`,`Zimmer erkunden`),n.innerHTML=`
    <button class="ax-circle" data-go="back" title="Zurück" aria-label="Zurück" hidden>${Ae(`back`)}</button>
    <button class="ax-circle ax-compass" aria-label="Zimmer erkunden" title="Zimmer erkunden" aria-expanded="false" aria-controls="ax-places">${Ae(`compass`)}</button>
    <div class="ax-places" id="ax-places" hidden>
      ${je.map(([e,t])=>`<button data-go="`+e+`">`+Ae(e)+t+`</button>`).join(``)}
    </div>
    <div class="ax-actions" hidden></div>`,e.append(n);let r=n.querySelector(`.ax-compass`),i=n.querySelector(`.ax-places`),a=n.querySelector(`[data-go="back"]`),o=n.querySelector(`.ax-actions`),s=e=>{var t;r.setAttribute(`aria-expanded`,String(e)),i.hidden=!e,e&&((t=i.querySelector(`[aria-current="location"]`))==null||t.focus({preventScroll:!0}))};return r.onclick=()=>s(i.hidden),n.addEventListener(`click`,e=>{let n=e.target.closest(`button[data-go]`);if(!n)return;let o=i.contains(n);s(!1),t(n.dataset.go),(o||n.hidden)&&(a.hidden?r:a).focus({preventScroll:!0})}),document.addEventListener(`pointerdown`,e=>{n.contains(e.target)||s(!1)},!0),n.addEventListener(`focusout`,e=>{n.contains(e.relatedTarget)||s(!1)}),addEventListener(`keydown`,e=>{e.key===`Escape`&&!i.hidden&&(e.preventDefault(),s(!1),r.focus())},!0),(e,{gift:t,railway:n,mixer:r,live:s,reduced:c})=>{a.hidden=e===`room`;let l=e===`ride`?`train`:e===`macro`?`flowers`:e;for(let e of i.children)e.dataset.go===l?e.setAttribute(`aria-current`,`location`):e.removeAttribute(`aria-current`);let u=[];e===`flowers`||e===`macro`?(c||u.push([`bloom`,`flowers`,`Aufblühen`]),u.push(e===`flowers`?[`macro`,`zoom`,`Ganz nah`]:[`flowers`,`zoom`,`Strauß`])):e===`table`||e===`gift`?u.push([`chime`,t.open?`close`:`open`,t.open?`Zuklappen`:`Spieluhr öffnen`],[`letter`,`table`,`Brief`]):e===`kitchen`?u.push([`mix`,r!=null&&r.running?`stop`:`play`,r!=null&&r.running?`Mixer aus`:`Mixer an`],[`lamp`,`light`,s.kitchenOn?`Licht aus`:`Licht an`]):(e===`train`||e===`ride`)&&u.push([`rail`,n.running?`stop`:`play`,n.running?`Anhalten`:`Losfahren`],e===`ride`?[`train`,`train`,`Aussteigen`]:[`ride`,`ride`,`Mitfahren`]),o.hidden=!u.length;for(let e=0;e<u.length;e++){let[t,n,r]=u[e],i=o.children[e]||o.appendChild(document.createElement(`button`));i.dataset.go=t,i.innerHTML=Ae(n)+`<span>`+r+`</span>`}for(;o.children.length>u.length;)o.lastChild.remove()}}var H=Math.PI,Ne=.338,Pe=.165,U=.237,Fe=0xc92230,Ie=8197154,W=483923,Le=1778736,G=0xffc15c,Re=0xcc7537,ze=0xa2a4a6,Be=0xffebc3,Ve=new E(2.4,.96,.21),He=new E(5.2,3.2,1.24),Ue=(e,t,n)=>new L(e,t,n),We=(e,t,n=e,r=16)=>new b(e,n,t,r),Ge=e=>new z(e,10,7),K=(e,t)=>new _(e,t,5,16);function Ke(){let e=[];function t(t,n,r=0,i=0,a=0){t.translate(r,i,a);let o=new E(n),s=t.attributes.position.count,c=new d(new Float32Array(s*3),3);for(let e=0;e<s;e++)c.setXYZ(e,o.r,o.g,o.b);t.setAttribute(`color`,c),e.push(t)}return{put:t,add:(e,n,r,i,a,o,s)=>t(Ue(a,o,s),e,n,r,i),finish:()=>e.length?me(e):null}}function qe(){let e=new T([[-10,-8.8],[-5.65,-10.25],[-3.9,-14.3],[-5.3,-18.15],[-7.3,-22.25],[-8.26,-24.75],[-11.8,-26],[-18.8,-25.97],[-22.8,-23.9],[-23.34,-19.05],[-22.6,-13.1],[-18.2,-9.6]].map(([e,t])=>new B(e,0,t)),!0);e.arcLengthDivisions=1024;let t=e.getLength(),n=e.getSpacedPoints(768);function r(e,r){let i=(e/t-Math.floor(e/t))*(n.length-1),a=Math.floor(i);return r.lerpVectors(n[a],n[a+1],i-a)}return{length:t,sample:r}}function Je({length:e,sample:t}){let{put:n,finish:r}=Ke(),i=V(2412),a=new B,o=new B,s=Math.round(e/.435),c=[8474928,0xa6683a,7684136,0x9b5935,9326636];for(let r=0;r<s;r++){t(r*e/s,a),t(r*e/s+.005,o).sub(a).normalize();let l=-Math.atan2(o.z,o.x);n(Ue(.223,.084,1.1+i()*.06).rotateY(l),c[Math.floor(i()*5)],a.x,.042,a.z);for(let e of[-1,1]){let t=(r%9?.438:.425)*e;n(Ue(r%9?.062:.185,.03,.058).rotateY(l),r%9?ze:G,a.x-o.z*t,.099,a.z+o.x*t)}}let l=s*2;for(let r of[-1,1]){let i=[],s=[];for(let n=0;n<=l;n++){let c=n*e/l;t(c,a),t(c+.01,o).sub(a).normalize();for(let[e,t]of[[-.045,.082],[-.029,Pe],[.029,Pe],[.045,.082]]){let n=Ne*r+e;i.push(a.x-o.z*n,t,a.z+o.x*n)}if(n)for(let e=0;e<3;e++){let t=(n-1)*4+e;s.push(t,t+1,t+4,t+4,t+1,t+5)}}let c=new C;c.setIndex(s),c.setAttribute(`position`,new d(i,3)),c.setAttribute(`uv`,new d(new Float32Array(i.length/3*2),2)),c.computeVertexNormals(),n(c,G)}return r()}function Ye({add:e,put:t},n){let r=(e,n,r,i)=>t(We(n,r,n,24).rotateZ(-H/2),i,e,1.01,0);r(.29,.361,1.63,W),r(1.055,.374,.26,Le);for(let e of[-.36,.14,.64,.93,1.18])r(e,.385,.052,G);r(1.225,.302,.067,Le),r(1.264,.185,.04,Re),n.put(Ge(.133).scale(.6,1,1),He,1.3,1.01,0);for(let e=0;e<10;e++){let n=e*.2*H;t(Ge(.026),G,1.254,1.01+Math.cos(n)*.255,Math.sin(n)*.255)}t(We(.114,.31),Le,.82,1.43),t(We(.232,.26,.103),Le,.82,1.685);for(let[e,n]of[[.174,1.364],[.144,1.55],[.244,1.816]])t(We(e,.052),G,.82,n);t(We(.197,.01),Le,.82,1.85),t(We(.15,.18),Re,.19,1.405),t(Ge(.153).scale(1,.85,1),G,.19,1.485),t(We(.046,.23),G,-.21,1.44),t(We(.115,.135,.08),G,-.21,1.59),e(Fe,-.88,1.045,0,1,.88,.91);for(let r of[-1,1])e(Ie,-.88,.91,r*.461,.81,.3,.031),e(G,-.88,1.337,r*.467,.81,.468,.043),n.add(Ve,-.88,1.337,r*.491,.69,.37,.024),e(Fe,-.88,1.337,r*.51,.057,.4,.022),t(Ge(.094).scale(1,1,.29),G,-.88,.904,r*.48),e(G,.31,1.065,r*.386,1.49,.036,.036),e(Fe,1.1,.65,r*.418,.24,.24,.115),n.put(Ge(.052),Ve,1.208,.68,r*.435),e(Ie,-.9,1.673,r*.265,1.224,.114,.565),e(G,-.9,1.661,r*.554,1.237,.051,.032);t(We(.547,1.235,.547,24).rotateZ(H/2).scale(1,.235,1),Fe,-.9,1.723),e(Ie,1.471,.286,0,.09,.086,1);for(let e=-4;e<=4;e++)t(Ue(.044,.473,.049).rotateZ(.74),G,1.324,.459,.108*e)}function Xe({add:e,put:t}){e(W,0,.91,0,1.92,.47,.911),e(G,0,1.146,0,1.97,.052,.957);for(let n of[-1,1]){e(G,0,.91,n*.461,1.47,.317,.035),e(Fe,0,.91,n*.482,1.41,.26,.021);for(let e of[-.46,0,.46])t(Ue(.133,.133,.016).rotateZ(H/4),Be,e,.91,n*.496)}let n=V(241);for(let e=0;e<26;e++){let r=(n()-.5)*1.46,i=(n()-.5)*.58;t(Ge(.165).scale(1.1,.81,1),e%3?Le:3621200,r,1.169+.12*n()*(1-Math.abs(r)),i)}}function Ze({add:e,put:t}){e(W,0,.793,0,2.24,.29,.91),e(G,0,.951,0,2.29,.067,.962);for(let t of[-1,1])for(let n=-3;n<=3;n++)e(Re,n*.33,.806,t*.46,.043,.24,.026);for(let[n,r,i,a,o]of[[-.73,.59,.54,Fe,Be],[-.176,.44,.39,Be,Fe]]){e(a,n,.977+i/2,0,r,i,r),e(o,n,.98+i/2,0,.086,i+.017,r+.018),e(o,n,.98+i/2,0,r+.018,i+.015,.078);for(let e of[-1,1])t(K(.087,.025).scale(1.03,.6,1).rotateZ(e*.55),o,n+e*.079,1.054+i)}let n=0xd99952;t(Ge(.28).scale(1,1.1,1),n,.59,1.2),t(Ge(.296),n,.59,1.61);for(let e of[-1,1])t(Ge(.121),n,.59+e*.227,1.801),t(Ge(.109).scale(1,1.39,1),n,.59+e*.263,1.212,.137),t(Ge(.037),Le,.59+e*.103,1.668,.277);t(Ge(.116).scale(1,.75,.71),Be,.59,1.549,.26),t(Ge(.043),Le,.59,1.59,.336),t(K(.235,.064).rotateX(H/2),Fe,.59,1.393),t(Ue(.102,.31,.066).rotateZ(-.2),Fe,.474,1.265,.258)}function Qe({add:e,put:t},n){e(Ie,0,1.077,0,2.125,.847,.92),e(Fe,0,.799,0,2.149,.243,.936),e(W,0,1.529,0,2.337,.124,1.04),e(G,0,1.46,0,2.33,.04,1.036),e(Fe,0,1.71,0,.771,.314,.805),e(W,0,1.905,0,.905,.095,.915);for(let r of[-1,1]){for(let t of[-.693,0,.693])e(G,t,1.201,r*.465,.564,.392,.028),n.add(Ve,t,1.201,r*.483,.47,.32,.011),e(Fe,t,1.201,r*.494,.05,.336,.015);n.add(Ve,0,1.72,r*.409,.51,.171,.021),t(We(.03,.655,.03,8),G,-1.207,1.008,r*.387),n.put(Ge(.082),new E(2.6,.054,.009),-1.207,1.371,r*.387)}e(W,-1.13,.722,0,.34,.09,.84),e(G,-1.201,1.14,0,.06,.042,.818)}function $e(){let{put:e,finish:t}=Ke();e(We(.034,.72,.034,8).rotateX(H/2),ze);for(let t of[-1,1]){let n=Ne*t;e(We(U,.097,U,20).rotateX(H/2),Le,0,0,n),e(We(.18,.101,.18,16).rotateX(H/2),Ie,0,0,n),e(K(.188,.023),G,0,0,n*1.155);for(let t=0;t<4;t++)e(Ue(.034,.331,.02).rotateZ(t*H/4),Fe,0,0,n*1.172);e(We(.073,.038,.073,10).rotateX(H/2),G,0,0,n*1.235)}return t()}function et(){let e=[],t=[],n=[];for(let r=0;r<=20;r++){for(let[n,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(0,0,0),t.push(n,i,r);let i=4*r;n.push(i,i+1,i+2,i,i+2,i+3)}let r=new C;r.setIndex(n);let i=new d(e,3).setUsage(o);r.setAttribute(`position`,i),r.setAttribute(`corner`,new d(t,3));let a={value:0},s={value:0},c=new f(r,new A({uniforms:{phase:a,strength:s},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 corner;
      uniform float phase, strength;
      varying vec2 uv0;
      varying vec3 color0;
      void main(){
        float t=fract(phase + corner.z*0.05);
        bool head=corner.z==0.;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        mv.xy+=corner.xy * (head ? 0.51 : 0.215+0.47*t);
        uv0=corner.xy;
        color0=head ? vec3(1.0,0.52,0.14) : vec3(0.118,0.131,0.141)*strength*(1.-t)*smoothstep(0.,0.06,t);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec2 uv0;
      varying vec3 color0;
      void main(){ gl_FragColor=vec4(color0*exp(-dot(uv0,uv0)*5.5),1.); }`}));return c.raycast=()=>{},c.frustumCulled=!1,{mesh:c,phase:a,strength:s,position:i}}function tt(){let e=[],t=[],n=[];for(let r=0;r<=4;r++)for(let i=0;i<20;i++){let a=i*H/10;if(e.push(r*.25*Math.cos(a),0,r*.25*Math.sin(a)),t.push(1,1,1,[.65,.58,.35,.09,0][r]),!r)continue;let o=(r-1)*20+i,s=(r-1)*20+(i+1)%20;n.push(o,s,o+20,o+20,s,s+20)}let r=new C;r.setIndex(n),r.setAttribute(`position`,new d(e,3)),r.setAttribute(`color`,new d(t,4));let a=new y(r,new i({transparent:!0,vertexColors:!0,depthWrite:!1}),5);for(let e=0;e<5;e++)a.setColorAt(e,e===4?new E(.95,.52,.146):new E(0,0,0));return a.raycast=()=>{},a.frustumCulled=!1,a}function nt({floor:e,reduced:t}){let n=new p;n.name=`Lily Express`,n.position.y=e;let r=qe(),a=new P({vertexColors:!0,metalness:.19,roughness:.38}),s=new i({vertexColors:!0,toneMapped:!1});function c(e,t,n=a){if(!t)return;let r=new f(t,n);r.receiveShadow=n===a,e.add(r)}function l(e,t){let r=new y(e,a,t);return r.instanceMatrix.setUsage(o),r.frustumCulled=!1,r.raycast=()=>{},n.add(r),r}c(n,Je(r));let u=[[Ye,0,2.77,.985],[Xe,2.929,2.065,.677],[Ze,5.548,2.301,.764],[Qe,8.35,2.47,.832]].map(([e,t,r,i])=>{let a=new p,o=Ke(),l=Ke();return o.add(Le,0,.562,0,r,.195,.626),o.add(Fe,0,.656,0,r,.091,.953),o.add(G,0,.711,0,r,.036,.962),e(o,l),c(a,o.finish()),c(a,l.finish(),s),n.add(a),{car:a,offset:t,length:r,span:i}}),d=l($e(),9),m=Ke();m.add(ze,0,0,0,1,.064,.058);let h=l(m.finish(),5),g=et(),_=tt();n.add(g.mesh,_);let v=u[0].car;v.name=`No. 24`;let b=new B,x=new B,S=new re,C=(e,t,n)=>{r.sample(e-t,b),r.sample(e+t,x),n.position.lerpVectors(b,x,.5),n.rotation.y=Math.atan2(b.z-x.z,x.x-b.x)},w=(e,t,n,r,i)=>i.set(t,n,r).applyQuaternion(e.quaternion).add(e.position),T=2.41,E=!t,D=E?T:0,O=E?-11*T:0;function k(e,t){let n=E?T:0,r=Math.exp(-4.3*t);O+=n*t+(D-n)*(1-r)/4.3,D=n+(D-n)*r;let i=-O/U,a=0;for(let e=0;e<u.length;e++){let{car:t,offset:n,span:r,length:o}=u[e];C(O-n,r,t),S.rotation.copy(t.rotation),S.position.copy(t.position).setY(.021),S.scale.set(o*.75,1,.947),S.updateMatrix(),_.setMatrixAt(e,S.matrix),e===0&&(w(t,2.52,.023,0,S.position),S.scale.set(1.55,1,.95),S.updateMatrix(),_.setMatrixAt(4,S.matrix)),S.scale.set(1,1,1);for(let n=-r;n<=r;n+=e===0?r:2*r)w(t,n,.402,0,S.position),S.rotation.set(0,t.rotation.y,i,`YXZ`),S.updateMatrix(),d.setMatrixAt(a++,S.matrix);if(e){let n=u[e-1];w(n.car,-n.length*.42,.55,0,b),w(t,o*.42,.55,0,x),S.position.lerpVectors(b,x,.5),S.rotation.set(0,Math.atan2(b.z-x.z,x.x-b.x),0),S.scale.x=b.distanceTo(x),S.updateMatrix(),h.setMatrixAt(e-1,S.matrix),S.scale.x=1}}for(let e of[-1,1]){let t=i+e*H/4;w(v,.102*Math.cos(t),.402+.102*Math.sin(t),.456*e,S.position),S.rotation.copy(v.rotation),S.scale.x=2.02,S.updateMatrix(),h.setMatrixAt(e===1?3:4,S.matrix)}S.scale.x=1,_.instanceMatrix.needsUpdate=d.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0;let o=e/1.49-Math.floor(e/1.49);g.phase.value=o,g.strength.value=D/T;for(let t=0;t<=20;t++){let n=(o+t*.05)%1;t===0?w(v,1.41,1.01,0,b):(C(O-D*n*1.49,u[0].span,S),w(S,.82,1.896+n*1.74,0,b),b.x+=Math.sin(e*4.3+n*9.7)*.178*n,b.z+=Math.cos(e*2.7+n*11)*.213*n);for(let e=0;e<4;e++)g.position.setXYZ(4*t+e,b.x,b.y,b.z)}g.position.needsUpdate=!0}return k(0,0),{group:n,engine:v,carriage:u[2].car,update:k,toggle(){return E=!E},get running(){return E}}}var rt=new B;function it(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;rt.copy(t),rt[r]=0,rt.normalize();let l=.5*o/(o+s),u=1-rt.angleTo(e)/c;return Math.sign(rt[n])===1?u*l:s/(o+s)+l+l*(1-u)}var at=class e extends L{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=it(m,c,`z`,`y`,i,n),f[a+1]=1-it(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-it(m,c,`z`,`y`,i,n),f[a+1]=1-it(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-it(m,c,`x`,`z`,i,e),f[a+1]=it(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-it(m,c,`x`,`z`,i,e),f[a+1]=1-it(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-it(m,c,`x`,`y`,i,e),f[a+1]=1-it(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=it(m,c,`x`,`y`,i,e),f[a+1]=1-it(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},ot=`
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
}`,st=`
float stroke(float d, float halfWidth, float footprint) {
  float px = max(footprint, 0.0001);
  return clamp((halfWidth + 0.5 * px - abs(d)) / px, 0.0, min(1.0, 2.0 * halfWidth / px));
}`,ct={boucle:{rough:1,sheen:1,sheenRough:.55,glsl:`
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
    h = 0.05 * bump;`},wood:{rough:.46,clear:.38,clearRough:.31,helpers:st+`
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
    emit = uEmit * smoothstep(uK.y - 0.9, uK.y, Po.y);`},brick:{rough:.95,helpers:st,glsl:`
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
    rgh = 0.96 - 0.11 * face;`},plaid:{rough:1,sheen:1,sheenRough:.5,helpers:st,glsl:`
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
    h = 0.002 * nz(Pw.xz * 8.0);`},shag:{rough:1,sheen:1,sheenRough:.65,helpers:st,glsl:`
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
    h = 0.002 * f;`}},lt=`
if (uBumpK > 0.0) {
  // the relief bends the normal (world-sized: h is in units)
  vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
  float hx = dFdx(sH) * uBumpK, hy = dFdy(sH) * uBumpK;
  vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
  float det = dot(dpx, r1);
  normal = normalize(abs(det) * normal - sign(det) * (hx * r1 + hy * r2));
}`,ut=new Map;function dt(e,t,n={}){let r=n.emit?null:JSON.stringify([e,t,n.c2,n.k,n.side,n.rough,n.metal,n.clear,n.sheen,n.bump,n.alphaTest]);if(r&&ut.has(r))return ut.get(r);let i=ct[e];if(!i)throw Error(`surface: no kind ${e}`);let o=new E().setRGB(...t),s=new se({color:o,roughness:n.rough??i.rough??.8,metalness:n.metal??i.metal??0,sheen:n.sheen??i.sheen??0,sheenRoughness:i.sheenRough??.5,sheenColor:o.clone().lerp(new E(1,1,1),.25),clearcoat:n.clear??i.clear??0,clearcoatRoughness:i.clearRough??.25,side:n.side??0,alphaTest:n.alphaTest??0,transparent:!!n.transparent,opacity:n.opacity??1}),c={uC2:{value:new E().setRGB(...n.c2||[0,0,0])},uK:{value:new a(...n.k||[0,0,0,0])},uEmit:n.emit||{value:new E(0,0,0)},uBumpK:{value:n.bump??1}};s.userData.surface=c;let l=`varying vec3 vPw;
varying vec3 vPo;
varying vec3 vNw;
varying vec2 vUvP;`;return s.onBeforeCompile=t=>{Object.assign(t.uniforms,c),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>\n${l}`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPo = transformed;
vPw = (modelMatrix * vec4(transformed, 1.0)).xyz;
vNw = normalize(mat3(modelMatrix) * objectNormal);
vUvP = uv;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>\n${l}\nuniform vec3 uC2;\nuniform vec4 uK;\nuniform vec3 uEmit;\nuniform float uBumpK;\n${ot}\n${i.helpers||``}`).replace(`#include <color_fragment>`,`#include <color_fragment>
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
roughnessFactor = clamp(roughnessFactor * sRgh, 0.04, 1.0);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${lt}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += sEmit;`),e===`wood`&&s.clearcoat>0&&(t.fragmentShader=t.fragmentShader.replace(`#include <clearcoat_normal_fragment_begin>`,`#include <clearcoat_normal_fragment_begin>
          clearcoatNormal = normalize(mix(clearcoatNormal, normal, 0.65));`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
          material.clearcoatRoughness = clamp(material.clearcoatRoughness * sRgh, 0.06, 1.0);`))},s.customProgramCacheKey=()=>`surf-${e}`,r&&ut.set(r,s),s}var ft=[.8,.78,.72];function pt(e,t,n,r){let i=new F(new x(e.map(([e,t])=>new m(e,t))),{depth:n-t,bevelEnabled:!1,curveSegments:4});return i.rotateY(-Math.PI/2),i.translate(n,r,0),i}var mt=(e,t,n,r,i,a)=>new L(e,t,n).translate(r,i,a);function ht(e,t,n){let r=[],i=e;for(let[e,a]of[...n].sort((e,t)=>e[0]-t[0]))e>i&&r.push([i,Math.min(e,t)]),i=Math.max(i,a);return i<t&&r.push([i,t]),r.filter(([e,t])=>t-e>.05)}var gt=[[0,0],[.16,0],[.16,1],[.13,1.1],[.09,1.2],[.05,1.3],[0,1.3]],_t=[[0,-.25],[.1,-.25],[.19,-.13],[.22,0],[.19,.13],[.1,.25],[0,.25]],vt=[[0,0],[0,-1],[.1,-1],[.13,-.9],[.3,-.72],[.52,-.52],[.72,-.32],[.88,-.17],[1,-.13],[1,0]];function yt(e){let t=new p,n=e.floor,r=(e,t,n,r=!0)=>{let i=new f(t,n);return i.castShadow=r,i.receiveShadow=!0,e.add(i),i},i=r(t,new M(e.x1-e.x0,e.front-e.back),dt(`carpet`,[.34,.28,.21],{k:[e.x0,e.x1,e.back,0]}),!1);i.rotation.x=-Math.PI/2,i.position.set((e.x0+e.x1)/2,n,(e.back+e.front)/2);let a=r(t,new M(e.x1-e.x0,e.front-e.back),dt(`ceiling`,[.78,.76,.72]));a.rotation.x=Math.PI/2,a.position.set((e.x0+e.x1)/2,e.ceil,(e.back+e.front)/2);let o=[{name:`front`,u0:-e.x1,u1:-e.x0,place:t=>{t.position.z=e.front,t.rotation.y=Math.PI}},{name:`back`,u0:e.x0,u1:e.x1,place:t=>t.position.z=e.back},{name:`left`,u0:-e.front,u1:-e.back,place:t=>(t.position.x=e.x0,t.rotation.y=Math.PI/2)},{name:`right`,u0:e.back,u1:e.front,place:t=>(t.position.x=e.x1,t.rotation.y=-Math.PI/2)}],s=dt(`trim`,ft),c=(e,t,n,r)=>new k().moveTo(e,n).lineTo(t,n).lineTo(t,r).lineTo(e,r).lineTo(e,n);for(let i of o){let a=new p;i.place(a),t.add(a);let o=e.windows.filter(e=>e.wall===i.name).map(e=>({...e,u:i.name===`left`?-e.c:e.c})),l=i.name===`right`&&e.door?[e.door[0],e.door[1]]:null,u=new x().moveTo(i.u0,n).lineTo(i.u1,n).lineTo(i.u1,e.ceil).lineTo(i.u0,e.ceil).lineTo(i.u0,n);for(let e of o)u.holes.push(c(e.u-e.hw,e.u+e.hw,e.sill,e.top));l&&u.holes.push(c(l[0],l[1],n+.05,e.door[2]));let d=dt(`paint`,[.6,.53,.42],{k:[i.u0,i.u1,n+e.rail+.25,e.ceil-1],c2:i.name===`back`?[.205,.31,.21]:void 0});r(a,new ue(u,12),d);let f=l?[[l[0]-.7,l[1]+.7]]:[],m=[...f,...o.map(e=>[e.u-e.hw-1,e.u+e.hw+1])],h=[];for(let[t,r]of ht(i.u0,i.u1,f))h.push(pt(gt,t,r,n)),h.push(mt(r-t,e.rail-1.55,.05,(t+r)/2,n+1.3+(e.rail-1.55)/2,.025));for(let[t,r]of ht(i.u0,i.u1,m))h.push(pt(_t,t,r,n+e.rail));h.push(pt(vt,i.u0,i.u1,e.ceil));let g=n+1.9,_=n+e.rail-.85;for(let e=i.u0+.6;e+6<=i.u1-.3;e+=6){let t=e+.6,n=e+6-.6;if(f.some(([e,r])=>n>e&&t<r))continue;let r=.16;h.push(mt(n-t,r,.07,(t+n)/2,g,.085),mt(n-t,r,.07,(t+n)/2,_,.085)),h.push(mt(r,_-g-r,.07,t+r/2,(g+_)/2,.085),mt(r,_-g-r,.07,n-r/2,(g+_)/2,.085))}r(a,me(h.map(e=>e.index?e.toNonIndexed():e)),s)}let l=V(31),u=Array.from({length:9},()=>[l()*6.28,.02+l()*.04]),[d,h,g,_]=e.rug,v=[];for(let e=0;e<160;e++){let t=e/160*Math.PI*2,n=Math.cos(t),r=Math.sin(t),i=(Math.abs(n)**4+Math.abs(r)**4)**-.25,a=1;u.forEach(([e,n],r)=>a+=n*Math.sin(t*(r+2)+e)*(r>5?.6:1)),v.push(new m(d+n*i*g*a,-(h+r*i*_*a)))}let y=new F(new x(v),{depth:.18,bevelEnabled:!0,bevelThickness:.08,bevelSize:.22,bevelSegments:3,curveSegments:4});y.rotateX(-Math.PI/2),y.translate(0,n+.08,0),r(t,y,dt(`shag`,[.72,.65,.52],{c2:[.17,.11,.07],k:e.rug}),!1);let[b,S,C,w]=e.skin,T=[];for(let e=0;e<120;e++){let t=e/120*Math.PI*2,n=(.8+.22*Math.abs(Math.sin(2*t))**3+.06*Math.sin(t*3+1)+.05*Math.sin(t*11+l()))*C,r=Math.cos(t)*n,i=Math.sin(t)*n/1.3;T.push(new m(b+Math.cos(w)*r-Math.sin(w)*i,-(S+Math.sin(w)*r+Math.cos(w)*i)))}let E=new ue(new x(T),8);E.rotateX(-Math.PI/2);for(let e=0;e<14;e++){let r=e/13,i=new f(E,dt(`fur`,[.82,.77,.68],{k:[r*.92,0,0,0],alphaTest:.5,side:2,bump:0}));i.position.y=n+.05+r*.5,i.receiveShadow=!0,i.renderOrder=e,t.add(i)}return{group:t}}var q=Math.PI,J=`#b7bdc1`,bt=`#21252a`,xt=`#dbad63`,St=`#fff1d7`,Ct=`#557063`,wt=`#a4202e`,Tt=(e,t=24)=>new v(e.map(([e,t])=>new m(e,t)),t),Et=(e,t)=>new _(e,t,5,24).rotateX(-q/2),Dt=(e,t,n=14)=>new c(new T(e.map(e=>new B(...e))),n,t,6),Ot=(e,t=1)=>new z(e,10,7).scale(1,t,1);function kt(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new ce(r);return i.colorSpace=ae,i.anisotropy=4,new P({map:i,roughness:.81,side:2})}function At(e,t,n){let r={satin:new P({vertexColors:!0,roughness:.52}),enamel:new P({vertexColors:!0,roughness:.21}),metal:new P({vertexColors:!0,roughness:.31,metalness:.72}),lamp:dt(`bulb`,[1,1,1],{emit:n.kitchen}),timber:dt(`wood`,[.58,.355,.18]),oak:dt(`wood`,[.33,.165,.07]),tiles:It(n),wall:dt(`paint`,[.57,.52,.415])},i=new Map;function a(e=!1,n=0,a=t.floor){function o(o,s,c,l,u,f){if(typeof o==`string`&&(o=r[o]),s.translate(c,l+a,u+n),e&&s.rotateY(q/2).translate(t.kitchen.x0,0,0),s.index||s.setIndex(Array.from({length:s.attributes.position.count},(e,t)=>t)),o.vertexColors&&!s.attributes.color){let e=new E(f),t=s.attributes.position.count,n=new d(new Float32Array(3*t),3);for(let r=0;r<t;r++)n.setXYZ(r,e.r,e.g,e.b);s.setAttribute(`color`,n)}i.has(o)||i.set(o,[]),i.get(o).push(s)}function s(e,t,n,r,i,a,s,c,l=0,u=0){let d=l?new at(a,s,c,1,Math.min(a*.49,s*.49,c*.49,l)):new L(a,s,c);o(e,u?d.rotateZ(u):d,n,r,i,t)}return{put:o,box:s}}function o(t=e){for(let[e,n]of i){let i=new f(n.length===1?n[0]:me(n),e);i.castShadow=i.receiveShadow=e!==r.lamp,t.add(i)}i.clear()}return{frame:a,finish:o}}function jt(e,t){let{put:n,box:r}=e,{x0:i,x1:a,back:o}=t.kitchen,s=t.ceil-t.floor,c=a-i,l=(a+i)/2;for(let[e,t]of[[i,q/2],[a,-q/2]])n(`wall`,new M(-o,s).rotateY(t),e,s/2,o/2),r(`satin`,St,e,s-.34,o/2,.85,.68,-o,.06),r(`satin`,St,e,.68,o/2,.36,1.36,-o,.03);n(`wall`,new M(c,s),l,s/2,o),n(`wall`,new M(c,-o).rotateX(q/2),l,s,o/2),r(`satin`,St,l,s-.34,o,c,.68,.85,.06),r(`satin`,`#422a19`,l,-.07,o/2,c,.11,-o);let u=V(34);for(let e=0;e<13;e++){let t=i;for(;t<a-.01;){let n=Math.min(a,t+8.5+u()*9.2);r(u()<.22?`oak`:`timber`,null,(t+n)/2,-.05,o*(e+.5)/13,Math.max(.06,n-t-.018),.124,-o/13-.015,.025),t=n}}r(`metal`,xt,(t.door[0]+t.door[1])/2,.035,-.08,t.door[1]-t.door[0],.042,.23)}function Mt({box:e},t,n,r,i,a=!1,o=xt){for(let s of[-1,1])e(`metal`,o,t+(a?0:s*i*.41),n+(a?s*i*.41:0),r+.13,.105,.105,.32);e(`metal`,o,t,n,r+.33,a?.119:i,a?i:.119,.13,.055)}function Nt(e,t,n,r,i,a,o,s){let{box:c,put:l}=e,u=Math.min(.47,.2*a);c(`satin`,o,t,n,r,i,a,.147,.031);for(let e of[-1,1])c(`satin`,o,t+e*(i-u)/2,n,r+.115,u,a,.11,.024),c(`satin`,o,t,n+e*(a-u)/2,r+.115,i-u*2,u,.11,.024);if(s){let e=t+s*(i/2-.26),o=n+(n<10?1:-1)*(a/2-.72);l(`metal`,new b(.15,.093,.21,12).rotateX(q/2),e,o,r+.247,xt),l(`metal`,Ot(.16).scale(1,1,.53),e,o,r+.37,xt)}else Mt(e,t,n,r+.11,Math.min(1.65,i*.57))}function Pt(e,t,n,r=!0,i=!0){let{box:a}=e,o=(t+n)/2,s=n-t,c=Math.ceil(s/4.7);if(i){a(`satin`,`#23382f`,o,.56,2.64,s-.13,1.06,5.26),a(`satin`,`#364b42`,o,4.84,2.88,s-.045,7.78,5.76,.04),a(`timber`,null,o,8.91,3.13,s-.01,.4,6.26,.065),a(`timber`,null,o,9.38,.24,s,.55,.22,.03);for(let n=0;n<c;n++){let r=t+(n+.5)*s/c;Nt(e,r,3.94,5.83,s/c-.08,5.77,Ct,n%2?-1:1),Nt(e,r,7.77,5.83,s/c-.08,1.78,Ct,0)}}if(r){a(`satin`,`#baad97`,o,18.74,1.65,s,7.88,3.3,.048);for(let n=0;n<c;n++)Nt(e,t+(n+.5)*s/c,18.75,3.37,s/c-.073,7.75,St,n%2?-1:1);a(`satin`,St,o,22.8,1.84,s,.39,3.69,.046),a(`satin`,St,o,23.07,1.92,s,.16,3.84,.046),a(`satin`,St,o,14.72,1.71,s,.21,3.42),a(`lamp`,null,o,14.61,2.64,s-.32,.094,.31)}}function Ft(e,t){let{box:n,put:r}=e,i=-t.kitchen.pot[1],a=t.kitchen.pot[0]-t.kitchen.x0;n(`satin`,bt,i,4.46,3,7.57,8.84,5.98,.067),n(`enamel`,St,i,4.63,6.07,7.48,8.32,.4,.082),n(`metal`,J,i,4.35,6.29,6.92,4.99,.16,.064),n(`enamel`,bt,i,4.33,6.41,6.64,4.74,.17,.078),n(`enamel`,`#432c23`,i,4.1,6.51,5.95,3.29,.063,.026);for(let e of[2.91,3.72])n(`metal`,`#786352`,i,e,6.548,5.82,.05,.043);Mt(e,i,6.61,6.51,6.38),Mt(e,i,1.14,6.27,4.85),n(`metal`,J,i,8.07,6.31,7.5,1.47,.22,.08);for(let e=0;e<6;e++){let t=(e-2.5)*1.19;r(`metal`,new b(.385,.432,.28,20).rotateX(q/2),i+t,8.06,6.54,xt),r(`enamel`,new b(.282,.31,.154,16).rotateX(q/2),i+t,8.06,6.738,wt),n(`satin`,St,i+t,8.21,6.818,.046,.164,.019)}n(`enamel`,`#49484a`,i,8.99,3.19,7.62,.26,6.39,.058);for(let e of[1.71,a])for(let t of e===a?[-2.49,0,2.49]:[-1.61,1.61]){let a=t===0,o=a?1.19:.858;r(`metal`,new b(o,o+.08,.066,24),i+t,9.156,e,`#857f74`),r(`enamel`,new b(o-.065,o,.074,24),i+t,9.19,e,`#383735`),r(`metal`,Et(o-.179,.043),i+t,9.24,e,`#898179`),r(`metal`,Et(o-.38,.036),i+t,9.24,e,`#625d58`),a&&r(new P({color:`#b63e11`,emissive:`#fc3e09`,emissiveIntensity:2.39}),Et(1.115,.055),i,9.277,e);for(let r of[-1,1])n(`metal`,`#474441`,i+t+.78*r,9.24,e,.099,.26,2.54)}r(`enamel`,Tt([[0,0],[1.02,0],[1.18,.13],[1.24,1.31],[1.27,1.48],[1.14,1.48],[1.12,1.22],[0,1.22]]),i,9.32,a,wt),r(`metal`,Et(1.22,.061),i,10.798,a,xt),r(`enamel`,new b(1.14,1.14,.12,24),i,10.63,a,`#692019`),r(`satin`,new b(.489,.504,.077,24),i-.37,10.703,a+.21,`#f3a137`),r(`satin`,Et(.453,.023),i-.37,10.736,a+.21,`#ffe4a0`);for(let e=0;e<5;e++)r(`satin`,new L(.897,.009,.021).rotateY(q*e/5),i-.37,10.744,a+.21,`#ffe2b1`);for(let e of[.38,.54])r(`satin`,new b(.047,.063,1.22,8).rotateX(q/2).rotateY(-.44),i+e,10.728,a,`#83401b`);for(let e of[-1,1])r(`enamel`,Dt([[e*1.13,0,-.42],[e*1.75,.13,-.32],[e*1.75,.13,.32],[e*1.13,0,.42]],.11),i,10.51,a,wt);let o=new L(7.59,4.7,5.1),s=o.attributes.position;for(let e=0;e<s.count;e++)s.getY(e)>0&&s.setXYZ(e,s.getX(e)*.52,s.getY(e),s.getZ(e)*.49-1.3);o.computeVertexNormals(),r(`satin`,o,i,19.12,2.55,St),n(`satin`,St,i,24.16,1.29,4,5.42,2.58),n(`satin`,St,i,16.56,2.59,7.8,.87,5.24,.048),n(`metal`,xt,i,16.69,5.24,7.78,.095,.08),n(`oak`,null,i,16.11,2.69,7.81,.31,5.38,.049),n(`lamp`,null,i,15.92,3.86,6.57,.11,.48)}function It(e){let t=kt(768,384,e=>{let t=V(191);e.fillStyle=`#b7b3a5`,e.fillRect(0,0,768,384);for(let n=0;n<8;n++)for(let r=-1;r<8;r++){let i=r*96+n%2*48,a=n*48,o=e.createLinearGradient(0,a+1,0,a+47);o.addColorStop(0,`#d6d3bf`),o.addColorStop(.06,`#fffdf0`),o.addColorStop(.16,`#efe9d8`),o.addColorStop(.92,`#e8e4d7`),o.addColorStop(1,`#c1baac`),e.globalAlpha=.81+.19*t(),e.fillStyle=o,e.beginPath(),e.roundRect?e.roundRect(i+1.1,a+1.1,93.8,45.8,3.3):e.rect(i+1.1,a+1.1,93.8,45.8),e.fill()}});return t.roughness=.28,t.map.wrapS=le,t.emissive=e.kitchen.value,t.emissiveMap=kt(16,64,e=>{let t=e.createLinearGradient(0,0,0,64);t.addColorStop(0,`#876a4a`),t.addColorStop(.2,`#735542`),t.addColorStop(.64,`#4b3928`),t.addColorStop(1,`#2c1e0f`),e.fillStyle=t,e.fillRect(0,0,16,64)}).map,t.emissiveIntensity=.63,t}function Lt(){let e=kt(1024,1024,e=>{for(let t=0;t<2;t++){e.save(),e.translate(t*256,0),e.fillStyle=`#fff2d6`,e.fillRect(0,0,256,512),e.fillStyle=t?`#1855497d`:`#b4122699`;for(let t=0;t<512;t+=48)e.fillRect(t,0,24,512),e.fillRect(0,t,256,24);e.fillStyle=t?`#123933`:`#981229`;for(let t of[435,446,489])e.fillRect(0,t,256,6);e.restore()}let t=V(431);e.fillStyle=`#fbf7da`,e.fillRect(512,0,256,512),e.save(),e.translate(522,104),e.fillStyle=`#e6e4cc`;for(let t=0;t<6;t++)e.fillRect(0,72+53*t,236,1);e.font=`italic 31px Georgia`,e.fillStyle=`#433b33`,e.fillText(`Cookies`,54,51),e.font=`italic 24px Georgia`;for(let[t,n]of[`cinnamon`,`butter`,`brown sugar`,`eggs`,`chocolate`].entries())e.fillText(n,42,110+t*53),e.strokeStyle=`#50443b`,e.strokeRect(14,94+t*53,14,14),(t===0||t===2)&&(e.strokeStyle=`#9b2528`,e.lineWidth=3,e.beginPath(),e.moveTo(14,98+t*53),e.lineTo(22,107+t*53),e.lineTo(33,89+t*53),e.stroke());e.restore(),e.fillStyle=`#fffaeb`,e.fillRect(768,0,256,512),e.fillStyle=`#425776`,e.fillRect(783,23,226,184),e.fillStyle=`#fff3ce`,e.beginPath(),e.arc(948,65,20,0,2*q),e.fill(),e.fillStyle=`#bbcce0`,e.beginPath(),e.moveTo(783,175),e.lineTo(856,69),e.lineTo(920,164),e.lineTo(1009,126),e.lineTo(1009,207),e.lineTo(783,207),e.fill(),e.fillStyle=`#254036`;for(let n of[815,847,946,962,982])e.beginPath(),e.moveTo(n,65+t()*64),e.lineTo(n+16,184),e.lineTo(n-16,184),e.fill();e.fillStyle=`#47a16a`;for(let n=0;n<26;n++){let r=n*2.94;e.fillRect(896-r,307+n*5+t()*5,2*r,7)}e.fillStyle=`#66331a`,e.fillRect(887,438,18,30);for(let n=0;n<10;n++)e.fillStyle=n%2?`#c72d33`:`#ffc43e`,e.beginPath(),e.arc(896+(t()-.5)*112,332+t()*97,8,0,q*2),e.fill();e.fillStyle=`#efa71c`,e.beginPath(),e.arc(896,310,18,0,2*q),e.fill(),e.fillStyle=`#893e36`,e.fillRect(0,512,1024,512);for(let t of[0,1]){e.save(),e.translate(0,512+t*512),e.scale(1,1-t*2);for(let[t,n,r]of[[4,`#f4cc98`,7],[16,`#2a4140`,32],[54,`#d5a26d`,9],[116,`#f4cba3`,4]])e.fillStyle=n,e.fillRect(0,t,1024,r);e.fillStyle=`#b07055`;for(let t=0;t<20;t++)e.fillRect(t*53+7,25,16,16);e.restore()}for(let t=0;t<5;t++){e.save(),e.translate(102+t*205,768),e.rotate(q/4);for(let[t,n]of[[72,`#c69d69`],[63,`#254644`],[51,`#d8b381`],[37,`#794437`],[16,`#f2cf99`]])e.fillStyle=n,e.fillRect(-t,-t,2*t,2*t);e.restore()}for(let t=0;t<1024;t+=3)e.fillStyle=`#61221b17`,t<512?e.fillRect(0,t,512,1):e.fillRect(0,t,1024,1)});function t(e,t,n,r,i){let a=e.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,(t+a.getX(e)*r)/1024,1-(n+(1-a.getY(e))*i)/1024);return e}return{mat:e,patch:t}}function Rt(e,t,n,r){let{mat:i,patch:a}=n;for(let[t,n,o,s]of[[0,r-1.41,2.31,4.12],[1,r+.73,1.72,3.55]]){let r=a(new M(o,s,22,9),t*256+1,0,254,510),c=r.attributes.position;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getY(e)/s+.5,r=(.087+.048*n)*Math.sin(t*8+.7*n)+.033*Math.sin(t*17);c.setXYZ(e,t*(1-.15*n),c.getY(e)+.13*t*(1-n),r+(n>.99?-.109:.061))}r.computeVertexNormals(),e.put(i,r,n,6.78-s/2,6.988),e.box(`satin`,t?Ct:wt,n,6.704,6.854,o*.86,.13,.29,.05)}let o=a(new M(11,5.2),0,513,1024,510);t.put(i,o.rotateX(-q/2).rotateY(q/2-.04),-8.13,.069,-7.98),t.box(`satin`,`#62302b`,-8.13,.04,-7.98,4.95,.055,10.77)}function zt(e,t){let{put:n,box:r}=e,i=-3.25;r(`satin`,bt,i,9.16,3.08,8.67,18.21,6.14,.16),r(`metal`,J,i,9.35,3.16,8.76,17.93,6.14,.16),r(`satin`,`#313339`,i,9.31,6.24,8.65,17.63,.17);for(let t of[-1,1])r(`metal`,`#e1e3df`,i+t*2.19,12.06,6.56,4.31,12.41,.72,.115),Mt(e,i+t*.44,11.6,6.95,8.09,!0,J);r(`metal`,`#d2d3d1`,i,3.09,6.51,8.71,5.34,.78,.12),Mt(e,i,5.12,6.92,7.64,!1,J),r(`satin`,bt,-5.8100000000000005,11.6,6.945,2.36,3.86,.145,.069),r(`enamel`,`#0a1219`,-5.8100000000000005,12.95,7.082,2.25,.87,.21,.072),r(`metal`,J,-5.8100000000000005,9.72,7.21,2.34,.128,.69,.049),r(`metal`,J,-5.8100000000000005,11.17,7.127,.94,1.57,.102,.045),r(`metal`,bt,-5.8100000000000005,12.29,7.18,.43,.36,.38,.035);for(let e=0;e<3;e++)r(`lamp`,null,-6.46+e*.63,13,7.19,.26,.074,.02);for(let[e,a,o,s,c,l,u]of[[2.34,14.76,St,-.15,769,257,254],[2.77,11.26,`#efd6a4`,.13,513,0,511],[-2.27,16.03,`#fffaeb`,.08,769,0,254]])r(`satin`,o,i+e,a,6.942,1.55,2.03,.026,0,s),n(t.mat,t.patch(new M(1.51,1.981),c,l,254,u).rotateZ(s),i+e,a,6.96),n(`enamel`,Ot(.218).scale(1,1,.74),i+e,a+.79,7.01,a>13?wt:Ct);for(let t of[-1,1])Nt(e,i+t*2.19,20.86,5.99,4.28,4.24,St,-t);r(`satin`,`#b9ad9c`,i,20.81,2.96,8.78,4.38,5.93),r(`satin`,St,i,23.07,3.13,8.81,.29,6.29,.05)}function Bt(e,t){let{put:n,box:r}=e,i=9.11,a=V(685);for(let[e,t,a,o]of[[1.29,.63,2.26,St],[2.78,.54,1.78,`#176455`]])n(`enamel`,Tt([[0,0],[t*.9,0],[t,.08],[t,a-.24],[t*.93,a-.19],[0,a-.19]]),e,i,1.32,o),n(`oak`,new b(t,t,.18,20),e,i+a-.09,1.32),n(`metal`,Ot(.13),e,i+a+.069,1.32,xt),n(`metal`,Et(t,.018),e,i+a-.35,1.32,xt),r(`satin`,`#ddc39a`,e,i+a*.47,1.32+t,t,.44,.038,.013);n(`oak`,new b(1.37,1.37,.18,26).rotateX(1.42),4.31,10.54,.67),r(`oak`,null,4.16,12.12,.428,.58,1.25,.19,.081,.028),n(`metal`,new _(.093,.032,5,12),4.15,12.52,.529,xt),n(`enamel`,new b(.58,.52,1.51,24),5.09,9.865,2.14,`#d4a044`);for(let e=0;e<4;e++){let t=-.413+e*.29,r=1.94+a()*.72,i=Math.sin(t),o=Math.cos(t),s=2.03+e*.11;n(`oak`,new b(.052,.044,r,6).rotateZ(-t),5.09+i*r/2,9.649999999999999+o*r/2,s),n(`timber`,Ot(.23,1.61).scale(1,1,.34).rotateZ(-t),5.09+i*r,9.649999999999999+o*r,s)}n(`enamel`,Tt([[0,0],[.65,0],[1.01,.31],[1.19,.85],[1.11,.87],[.94,.36],[0,.28]]),1.85,i,4.02,`#1b5b4b`),n(`metal`,Et(1.152,.031),1.85,9.972999999999999,4.02,xt);for(let[e,t,r]of[[0,0,.66],[0,-.73,.77],[.61,-.19,.88],[-.62,-.25,.86],[-.42,.54,.86],[.39,.59,.93],[0,0,1.34]])n(`satin`,Ot(.39,.94),1.85+e,i+r,4.02+t,a()<.32?`#be3222`:`#f7951a`),n(`satin`,Ot(.047),1.85+e,i+r+.36,4.02+t,`#685432`);for(let e of[-1,1])n(`satin`,Ot(.29).scale(1,.17,.46).rotateZ(.51*e),1.85+e*.23,10.899999999999999,4.05,`#417638`);n(`timber`,new at(2.42,.145,2.25,1,.07).rotateY(-.1),4.53,9.187999999999999,4.74);for(let[e,t,r]of[[4.13,4.27,.41],[4.94,4.63,.37],[4.02,5.25,.408]]){let i=Tt([[0,0],[.81,.004],[.96,.021],[1,.063],[.962,.085],[.89,.116],[.8,.129],[.68,.145],[.49,.156],[.28,.162],[0,.164]],26),o=i.attributes.position,s=[],c=a()*6.28;for(let e=0;e<o.count;e++){let t=Math.atan2(o.getX(e),o.getZ(e)),n=Math.hypot(o.getX(e),o.getZ(e)),i=1+.044*Math.sin(c+3*t)+.038*Math.cos(7*t)+.03*Math.sin(c+11*t),l=.011*Math.cos(c+9*t+16*n)+.009*Math.sin(13*t-20*n);o.setXYZ(e,o.getX(e)*r*i,o.getY(e)+l*n,o.getZ(e)*r*i);let u=new E(`#e0a059`).lerp(new E(`#844620`),Math.min(1,n**6*.68+.34*a()));u.multiplyScalar(.7+.55*a()),s.push(u.r,u.g,u.b)}i.computeVertexNormals(),i.setAttribute(`color`,new d(s,3)),n(`satin`,i,e,9.261999999999999,t);for(let i=0;i<12;i++){let o=i*2.4+c,s=Math.sqrt((i+.5)/12)*.858;n(`satin`,Ot(.023+.041*a(),.75).scale(.8+a()*.69,1,.62+.64*a()).rotateY(o),e+s*r*Math.cos(o),9.413-s*s*.05,t+s*r*Math.sin(o),i%3?`#522916`:`#361b10`)}}for(let e=0;e<26;e++)n(`satin`,new b(.009+a()*.038,.046,.01,5),4.74+a()*.87,9.269,5.16+a()*.56,`#e8b584`);for(let e=0;e<6;e++)t.put(`enamel`,Tt([[0,0],[.94,0],[1.26,.165],[1.32,.21],[1.25,.22],[.88,.085],[0,.085]]),3.22,i+e*.12,3.74,St);for(let e=0;e<3;e++)t.put(`enamel`,Tt([[0,0],[.55,.02],[1.16,.63],[1.23,1.25],[1.15,1.25],[.98,.67],[0,.18]]),6.01,i+e*.22,3.22,e===1?`#c73838`:`#517661`)}function Vt(){let e=new E(`#ffe1a0`),t=new E(`#fffae5`),n=[[.89,-.34],[.955,-.098]];for(let e=14;e>=0;e--)n.push([e/15,0]);let r=Tt(n,60),i=r.attributes.position,a=[];for(let n=0;n<i.count;n++){let r=i.getX(n),o=i.getZ(n),s=Math.hypot(r,o),c=Math.atan2(r,o),l=3*c+8.7*s,u=(.5+.5*Math.sin(l))**2,d=Math.sin(q*s),f=.078*s+d*(.09+.165*u+.036*Math.cos(2*c+3*s));i.getY(n)===0&&i.setY(n,f);let p=e.clone().lerp(t,.25+.71*u*d);a.push(p.r,p.g,p.b)}r.setAttribute(`color`,new d(a,3)),r.computeVertexNormals();let o=r.attributes.normal,s=new B;for(let e=0;e<n.length;e++){let t=i.count-n.length+e;s.fromBufferAttribute(o,e).add(new B().fromBufferAttribute(o,t)).normalize(),o.setXYZ(e,s.x,s.y,s.z),o.setXYZ(t,s.x,s.y,s.z)}return new f(r,new P({vertexColors:!0,roughness:.47}))}function Ht(e,t){let n=new p;n.name=`Stand mixer`,n.position.set(-9.56,t.floor+9.11,t.kitchen.back+3.98);let r=-.54;e.box(`enamel`,wt,0,.18,0,3.35,.36,2.29,.17),e.box(`enamel`,wt,1.06,1.69,0,1.14,3.24,1.39,.44),e.box(`enamel`,wt,0,3.53,0,3.76,1.29,1.66,.53),e.box(`metal`,J,0,3.44,.835,3.22,.21,.044,.014),e.box(`metal`,bt,.94,3.45,.876,.77,.078,.058),e.put(`metal`,new b(.56,.49,.151,24),r,2.846,0,J),e.put(`metal`,Tt([[0,0],[.62,0],[.62,.18],[.91,.55],[1.02,1.63],[.97,1.69],[.85,.56],[0,.46]]),r,.36,0,J),e.put(`metal`,Et(1,.049),r,2.01,0,J),e.put(`metal`,Dt([[-.91,1.81,0],[-1.27,1.77,0],[-1.32,1.51,0],[-.81,.899,0]],.057),r,0,0,J);let i=[new b(.137,.076,.46,12).translate(0,.69,0)];for(let e=0;e<5;e++)i.push(new _(.47,.032,5,20).scale(.76,1.32,1).rotateY(e*q/5));let a=new f(me(i),new P({color:`#edf0f2`,metalness:.79,roughness:.18})),o=new p,s=Vt();o.position.set(r,1.91,0),a.name=`Wire whisk`,a.position.x=.289,o.add(a),s.position.set(r,1.985,0),s.name=`Batter`;let c=new P({color:`#272221`,emissive:`#ff9419`,emissiveIntensity:0,roughness:.24}),l=new f(Ot(.142),c);l.position.set(1.18,3.45,.986),n.add(o,s,l);let u=!1,d=0,m=.43;s.scale.y=m;function h(){return u=!u,c.emissiveIntensity=u?2.55:0,l.position.x=u?.69:1.18,u}function g(e,t,n){n?(d=0,s.scale.y=m=u?1:.43):(u||d!==0||m!==.43)&&(d+=(Number(u)-d)*(1-Math.exp(-t*(u?6:8))),!u&&d<.001&&(d=0),m+=(.43+.57*d-m)*(1-Math.exp(-t*3.7)),!u&&m<.431&&(m=.43),o.rotation.y+=3.16*t*d,a.rotation.y-=11.59*t*d,s.rotation.y+=3.37*t*(m-.43),s.scale.y=m)}return{group:n,update:g,toggle:h,get running(){return u}}}function Ut(e,t,n){let r=V(105),i=-.49;e.put(`satin`,new _(1.27,.216,7,36).rotateX(i),n,19.24,4.19,`#183a26`);for(let t=0;t<56;t++){let a=t*q/28,o=1.267+.41*(r()-.5),s=o*Math.cos(a),c=n+o*Math.sin(a),l=19.24+s*Math.cos(i),u=4.19+s*Math.sin(i),d=t%3?`#326545`:`#254530`;e.put(`satin`,new z(.267,7,4).scale(.43,1.62,.43).rotateZ(q/2-a+.93*(r()-.5)).rotateX(i),c,l,u,d),t%4==1&&e.put(`enamel`,Ot(.121),c,l,u+.213,wt),t%8==0&&e.put(`lamp`,Ot(.058),c,l,u+.24)}for(let t of[-1,1])e.put(`satin`,Ot(.43).scale(1.26,.61,.36).rotateZ(.35*t),n+t*.384,18.11,5.08,wt),e.box(`satin`,wt,n+t*.255,17.62,5.176,.297,1,.089,.03,t*.33);e.put(`metal`,Ot(.201),n,18.02,5.226,xt);for(let e of[-10.1,-8.6,-7.42]){let n=1.65+r()*1.29;t.put(`satin`,new b(.03,.61,n,11),e,23.216+n/2,2.43,e<-9?Ct:St),t.put(`metal`,Ot(.125),e,23.2+n,2.43,xt)}let a=[];for(let e=0;e<=32;e++){let n=-12.56+e*.534,r=23.295-.611*Math.abs(Math.sin(e*q/8));a.push([n,r,6.423]),e%2==0&&t.put(`lamp`,Ot(.084,1.22),n,r-.087,6.423)}t.put(`satin`,Dt(a,.018,72),0,0,0,`#294637`)}function Wt(e,t,n){let r=-n.back;for(let[i,a,o]of[[e,.35,r],[t,n.x0,n.x1]]){let e=new M(o-a,7.04),t=e.attributes.uv;for(let e=0;e<t.count;e++)t.setX(e,t.getX(e)*(o-a)/14.08);i.put(`tiles`,e,(a+o)/2,12.54,.134)}e.box(`timber`,null,r-3.24,9.38,.24,6.04,.55,.22,.029),e.box(`satin`,St,r-3.42,18.74,3.22,.65,8.19,.65,.025),e.box(`satin`,St,r-3.52,14.72,1.71,.47,.21,3.42),t.box(`satin`,St,n.x0+3.52,14.72,1.71,.47,.21,3.42);let i=V(371),a=-14.77,o=2.73;t.put(`enamel`,Tt([[0,0],[.72,0],[.89,1.25],[.94,1.27],[.96,1.51],[.84,1.55],[.81,1.35],[0,1.35]]),a,9.11,o,`#a42632`),t.put(`metal`,Et(.958,.018),a,10.54,o,xt),t.put(`satin`,new b(.828,.829,.064,16),a,10.482,o,`#4d3021`);for(let e=0;e<22;e++){let n=e*q*.764,r=i()*.67,s=2.29-r*.8+i()*.43,c=r*.69,l=new b(.019,.046,s,5).translate(0,s*.5,0).rotateZ(-c).rotateY(n),u=a+Math.cos(n)*r,d=o-Math.sin(n)*r;t.put(`satin`,l,u,10.501,d,`#476336`);for(let e=0;e<12;e++){let r=(e+1)/12,i=new z(.074,5,3).scale(1,4.48,.5).rotateZ((e%2?1:-1)*.84).rotateY(e*2.4).translate(0,s*r,0).rotateZ(-c).rotateY(n);t.put(`satin`,i,u,10.501,d,e%3?`#406436`:`#658749`)}}for(let[e,n]of[[.301,3.31],[.106,4.77]])t.put(`timber`,new b(e,e,n,18).rotateZ(q/2).rotateY(.31),-14.1,9.418,5.19)}function Gt(e,t){let{put:n}=e,[r,i,a]=t.kitchen.lamp,o=t.ceil-i,s=i-t.floor;n(`metal`,new b(.046,.046,o,8),r,s+o/2,a,bt),n(`metal`,new b(.46,.32,.245,16),r,s+o-.13,a,xt),n(`metal`,new b(.217,.49,.6,16),r,s+1.57,a,xt),n(`enamel`,Tt([[1.89,0],[1.71,.26],[1.16,.52],[.87,.81],[.69,1.34],[.26,1.52],[0,1.52]]),r,s+.03,a,`#235448`),n(`metal`,Et(1.879,.061),r,s+.05,a,xt),n(`lamp`,new b(1.82,1.81,.041,32),r,s+.042,a),n(`lamp`,Ot(.425,1.18),r,s-.01,a)}function Kt(e,t,n,r){let{frame:i,finish:a}=At(e,t,r),o=t.kitchen,s=i(!0),c=i(!1,o.back),l=i();jt(l,t);let u=-o.pot[1],d=Lt();Pt(s,.35,u-3.83),Ft(s,t),Pt(s,u+3.83,-o.back-6.27),Pt(s,-o.back-6.27,-o.back-3.72,!0,!1),Pt(c,o.x0,-7.67,!1),Pt(c,o.x0+3.72,-7.67,!0,!1),Wt(s,c,o),zt(c,d),Rt(s,l,d,u),Pt(c,1.18,o.x1-.12),Gt(l,t),Bt(s,c),Ut(s,c,u),a();let f=Ht(i(!1,0,0),t);a(f.group),e.add(f.group),e.userData.mixer=f}var qt=Math.PI*2,Jt=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function Yt(e,t,n){let r=new x;for(let i=0;i<2*e;i++){let a=qt*i/(2*e),o=i%2?t*n:t,s=Math.sin(a)*o,c=Math.cos(a)*o;i===0?r.moveTo(s,c):r.lineTo(s,c)}return r.closePath(),r}var Xt=[[0,62,.44],[0,78],[1,81],[2,86],[4,85],[5,81],[6,59,.42],[6,78],[8,74],[9,76],[10,78],[11,81],[12,55,.4],[12,83],[13,86],[15,90],[17,86],[18,57,.39],[18,85],[20,81],[22,76],[23,78],[24,62,.4],[24,81],[25,78],[27,74],[28,81,.53],[30,86,.49]];function Zt(){let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;let t;try{t=new e;let n=t.createGain();n.gain.value=.56,n.connect(t.destination);let r=[],i=!1,a=()=>{i||(i=!0,t.close().catch(()=>{}))};t.resume().catch(a);let o=t.currentTime+.125;for(let[e,i,a=1]of Xt){let s=o+e*.273,c=440*2**((i-69)/12);for(let[e,i,o]of[[1,1.71,.085],[2.756,.33,.013]]){let l=t.createOscillator(),u=t.createGain();l.frequency.value=c*e,u.gain.setValueAtTime(0,s),u.gain.linearRampToValueAtTime(o*a,s+.007),u.gain.exponentialRampToValueAtTime(5e-5,s+i),l.connect(u),u.connect(n),l.start(s),l.stop(s+i+.015),r.push(l)}}return r[r.length-2].onended=a,()=>{if(i)return;let e=t.currentTime;n.gain.setTargetAtTime(0,e,.009);for(let t of r)t.stop(e+.045);t.state!==`running`&&a()}}catch{return t==null||t.close().catch(()=>{}),null}}function Qt({group:e,hinge:t,base:n,lid:r,workshop:a,rbox:o,ring:s,tube:c}){let l=new P({color:`#ffc364`,roughness:.23,metalness:.64,emissive:`#5f2d05`,emissiveIntensity:.54}),u=new P({roughness:.26,metalness:.18,vertexColors:!0}),d=new i({vertexColors:!0,toneMapped:!1}),f=`#123b3b`,m=new E(3.55,1.85,.57);for(let e of[-1,1])n.add(l,new b(.051,.051,.36,12).rotateZ(Math.PI/2),e*.625,1.513,-.91),n.add(l,o(1.91,.032,.087,.013,1),0,1.509,e*.839),n.add(l,o(.075,.032,1.62,.013,1),e*.919,1.509,0);n.add(u,o(1.79,.056,1.614,.023,1),0,.143,0,f),r.add(l,o(1.703,.042,1.521,.018,1),0,-.014,.92),r.add(u,o(1.639,.031,1.458,.011,1),0,-.043,.92,f);for(let e of[.585,.623])r.add(l,s(e,.009),0,-.06,.92);for(let e=0;e<16;e++){let t=qt*e/16;r.add(l,new z(e%2?.017:.029,8,5),.511*Math.sin(t),-.058,.92+Math.cos(t)*.511)}for(let e of[-.647,.647])for(let t of[.386,1.454])r.add(l,new F(Yt(4,.103,.29),{depth:.012,bevelEnabled:!1}).rotateX(Math.PI/2),e,-.061,t);n.finish(),r.finish(),t.children.forEach(e=>{e.castShadow=!1});let h=new p;e.add(h);let{add:g,finish:_}=a(h);g(u,new b(.688,.65,.134,48),0,0,0,f);for(let e of[-.05,.065])g(l,s(.676,.027),0,e,0);g(l,new b(.048,.091,1.53,16),0,.815,0);for(let e=0;e<32;e++){let t=qt*e/32;g(l,new z(.023,7,5),Math.cos(t)*.612,.074,Math.sin(t)*.612)}for(let e=0;e<3;e++){let t=.568-e*.132,n=.344+e*.384,r=10-e*2;g(l,s(t*.74,.015),0,n+.108,0);for(let i=0;i<r;i++){let a=qt*i/r+e*.37;g(l,c([[.06,.502,0],[.61,.19,-.232],[1,0,0],[.92,.055,.177],[.49,.237,.221],[.057,.502,0]].map(([e,r,i])=>[t*e*Math.cos(a+i),n+r,t*e*Math.sin(a+i)]),.022,20,5),0,0,0);let o=t*Math.cos(a),s=t*Math.sin(a);g(l,new b(.012,.016,.091,6),o,n-.038,s),g(u,new z(.065,10,7),o,n-.119,s,i%2?`#cc1939`:`#00a37d`),g(d,new z(.027,8,6),o,n+.009,s,m)}}let v={depth:.035,bevelSize:.012,bevelThickness:.012,bevelSegments:2};for(let e=0;e<2;e++){let t=e*Math.PI/2;g(l,new F(Yt(5,.239,.454),v).translate(0,0,-.0175).rotateY(t),0,1.775,0);for(let e of[-1,1])g(d,new F(Yt(5,.173,.48),{depth:.008,bevelEnabled:!1}).translate(0,0,.033).rotateY(t+(e<0?Math.PI:0)),0,1.775,0,m)}_(),h.children.forEach(e=>{e.castShadow=!1});let x=V(2426),S=Array.from({length:28},()=>[qt*x(),x(),x(),x()]),C=new y(new ue(Yt(4,1,.194)),new i({color:new E(3.3,1.8,.56),side:2,transparent:!0,blending:2,depthWrite:!1}),S.length);e.add(C),C.raycast=()=>{},C.frustumCulled=!1,C.material.forceSinglePass=!0;let w=new re,T=!1,D=0,O=0,k=null;function A(){return T=!T,T?k=Zt():(k==null||k(),k=null),T}function j(e,n,r){if(!T&&D===0)return;D=r?Number(T):Math.max(0,Math.min(1,D+n*(T?.63:-.89)));let i=Jt(.39,1,D);t.rotation.x=-1.988*Jt(0,.56,D),h.position.y=.25+1.285*i,h.scale.y=.569+.431*i,O+=n*i*.91,h.rotation.y=r?.235:O,C.visible=i>.02&&!r,C.visible&&(S.forEach(([t,n,r,a],o)=>{let s=(e*.37+n)%1,c=t+s*2.7,l=(.536+.53*a)*(1-s*.55);w.position.set(Math.sin(c)*l,1.503+s*2.313,Math.cos(c)*l),w.rotation.z=.235*Math.sin(t+e*3.1);let u=Math.max(0,Math.sin(e*5.8+t))**4,d=(.078+.068*r)*u*Math.sin(s*Math.PI)*i;w.scale.set(d*.62,d,1),w.updateMatrix(),C.setMatrixAt(o,w.matrix)}),C.instanceMatrix.needsUpdate=!0)}return h.position.y=.25,h.scale.y=.569,C.visible=!1,{group:e,update:j,toggle:A,get open(){return T}}}var $t=Math.PI*2,en=(e,t)=>new _(e,t,6,48).rotateX(-Math.PI/2),tn=(e,t=48)=>new v(e.map(([e,t])=>new m(e,t)),t),nn=(e,t,n=20,r=8,i=!1)=>new c(new T(e.map(e=>new B(...e)),i),n,t,r,i),rn=()=>dt(`brass`,[.97,.63,.21],{rough:.23});function an(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new ce(r);return i.colorSpace=ae,i.anisotropy=4,i}function on(e){let t=new Map;function n(e,n,r,i,a,o){if(n.translate(r,i,a),!n.index){let e=n.attributes.position.count;n.setIndex(Array.from({length:e},(e,t)=>t))}if(o!==void 0){let e=new E(o),t=n.attributes.position.count,r=new d(new Float32Array(3*t),3);for(let n=0;n<t;n++)r.setXYZ(n,e.r,e.g,e.b);n.setAttribute(`color`,r)}t.has(e)||t.set(e,[]),t.get(e).push(n)}function r(){for(let[n,r]of t){let t=new f(r.length===1?r[0]:me(r),n);t.castShadow=t.receiveShadow=!n.transparent,e.add(t)}}return{add:n,finish:r}}function sn(e,t,n,r){e.save(),e.translate(t,n),e.scale(r,r),e.beginPath();for(let t=0;t<6;t++){e.moveTo(.13,0),e.lineTo(1,0),e.moveTo(.13,0),e.lineTo(.065,.113);for(let t of[-1,1])e.moveTo(.55,0),e.lineTo(.78,t*.23),e.moveTo(.33,0),e.lineTo(.44,t*.11);e.rotate($t/6)}e.lineWidth=.075,e.lineCap=`round`,e.stroke(),e.restore()}function cn(){let e=an(768,256,e=>{let t=V(42),n=e.createLinearGradient(0,0,0,256);n.addColorStop(0,`#711225`),n.addColorStop(.5,`#be273c`),n.addColorStop(1,`#861025`),e.fillStyle=n,e.fillRect(0,0,768,256),e.strokeStyle=e.fillStyle=`#fff1cb`;for(let t of[25,30,218,223])e.fillRect(0,t,768,2.4);for(let n=0;n<768;n+=192){sn(e,n+96,123,69),sn(e,n,123,21),sn(e,n+192,123,21);for(let r=0;r<17;r++){let r=t()*176+8,i=39+t()*168;Math.hypot(r-96,i-123)>74&&(e.beginPath(),e.arc(n+r,i,1+t()*2.5,0,$t),e.fill())}}for(let n=0;n<5200;n++)e.fillStyle=t()<.5?`#23071a38`:`#fbbb551d`,e.fillRect(t()*768,t()*256,t()*2+.5,1.6)});return new se({map:e,roughness:.23,clearcoat:.7,clearcoatRoughness:.12})}function ln({add:e,gold:t,enamel:n,matte:r,rbox:i,shade:a},o,s){let c=4.5;a(o,s,1.64,1.5);let l=tn([[0,.02],[.32,.01],[.36,.03],[.37,.07],[.43,.105],[.472,.18],[.499,.35],[.502,.61],[.486,.91],[.49,1.015]]),{position:u,uv:d}=l.attributes;for(let e=0;e<u.count;e++)d.setY(e,u.getY(e));e(cn(),l.rotateY(-Math.PI/4),o,c,s),e(n,tn([[.49,1.015],[.486,1.035],[.466,1.045],[.446,1.032],[.441,1.01],[.44,.83]]),o,c,s,`#fff3d4`),e(t,en(.49,.009),o,5.513,s),e(t,en(.369,.008),o,4.562,s),e(n,nn([[-.45,.84,0],[-.71,.87,.055],[-.85,.73,.08],[-.83,.48,.09],[-.675,.33,.05],[-.45,.26,0]],.068,25,10),o,c,s,`#af2036`),e(n,tn([[.444,.966],[.415,.94],[0,.94]]),o,c,s,`#562616`);let f=V(346);for(let t=0;t<32;t++){let n=t*.176,i=.382+f()*.042;e(r,new z(.009+f()*.015,6,4),o+Math.sin(n)*i,5.446,s+Math.cos(n)*i,`#dba475`)}for(let[t,n,a]of[[-.18,.06,.6],[.11,.14,.2],[.13,-.13,1.3]])e(r,i(.22,.2,.208,.066,2).rotateY(a).rotateZ(.28-.4*a),o+t,5.485,s+n,`#fff5e0`);let p=nn([[0,0,0],[-.15,.68,0],[-.21,.83,0],[-.36,.89,0],[-.5,.83,0],[-.56,.68,0]],.054,48,10),m=an(256,64,e=>{e.fillStyle=`#fff8e6`,e.fillRect(0,0,256,64),e.fillStyle=`#cf1633`;for(let t=-1;t<10;t++)e.beginPath(),e.moveTo(32*t,0),e.lineTo(32*t+12,0),e.lineTo(32*t-20,64),e.lineTo(32*t-32,64),e.fill()});return e(new P({map:m,roughness:.24}),p,o-.12,5.35,s-.22),e(n,new z(.054,10,7),o-.68,6.03,s-.22,`#fff8e6`),new B(o,5.545,s)}function un({add:e,gold:t,enamel:n,matte:r,shade:i},a,o){i(a,o,2.45,2.45),e(n,tn([[0,.02],[.41,.005],[.44,.045],[.68,.085],[.835,.154],[.835,.18],[.8,.188],[.62,.125],[.49,.108],[0,.108]]),a,4.5,o,`#fff3da`),e(t,en(.823,.009),a,4.687,o),e(n,en(.733,.016),a,4.663,o,`#1d6452`);let s=new x,c=[];for(let e=0;e<12;e++){let t=e*$t/12+.35,n=e%2?.296:.506,r=Math.cos(t)*n,i=Math.sin(t)*n;e===0?s.moveTo(r,i):s.lineTo(r,i),c.push([r*.93,0,-i*.93])}s.closePath(),e(r,new F(s,{depth:.082,bevelSize:.032,bevelThickness:.03,bevelSegments:3}).rotateX(-Math.PI/2),a,4.64,o,`#bc632d`),e(r,nn(c,.018,96,5,!0),a,4.759,o,`#fff7df`);for(let t=0;t<6;t++){let n=t*$t/6+.35;e(r,new b(.015,.016,.331,6).rotateZ(Math.PI/2).translate(.168,0,0).rotateY(n),a,4.757,o,`#fff7df`),e(r,new z(.026,7,5),a+Math.cos(n)*.33,4.76,o-Math.sin(n)*.33,`#fff7df`)}e(n,new z(.073,12,8).scale(1,.7,1),a,4.772,o,`#cc1427`);for(let[t,n,i]of[[.35,.43,.026],[.28,.494,.013],[.46,.315,.018],[-.38,.26,.018]])e(r,new z(i,6,4),a+t,4.62+i*.4,o+n,`#b66833`)}function dn(e,{rbox:t,shade:n}){let r=3.65,i=.805,a=new se({color:`#f0b857`,metalness:.46,roughness:.36,side:2,sheen:.8,sheenColor:`#ffe6ad`}),o=new P({roughness:.55,map:an(384,384,e=>{e.fillStyle=`#9b1b38`,e.fillRect(0,0,384,384),e.strokeStyle=`#e9b865`;for(let t=0;t<6;t++)for(let n=0;n<5;n++)sn(e,t*64+16+n%2*32,38+n*77,n%2?12:16)})});n(r,i,3.55,3.34);let s=new p,c=new p;s.name=`Spieluhr`,s.position.set(r,4.51,i),s.rotation.y=-.1,c.position.set(0,1.52,-.92),s.add(c),e.add(s);let l=on(s),u=on(c);l.add(o,t(1.94,.14,1.77,.034,2),0,.07,0);for(let e of[-1,1])l.add(o,t(1.94,1.412,.085,.029,2),0,.805,e*.843),l.add(o,t(.086,1.412,1.623,.032,2),e*.927,.805,0),l.add(a,t(.245,1.501,.049,.014,1),0,.751,e*.887),l.add(a,t(.048,1.501,.245,.012,1),e*.966,.751,0);let d=(e,t,n)=>u.add(e,t,0,n-1.52,.92),f=t(2.02,.302,1.84,.032,2),m=f.attributes.uv;for(let{start:e,count:t,materialIndex:n}of f.groups)if(n!==2&&n!==3)for(let n=e;n<e+t;n++)m.setY(n,.5+(m.getY(n)-.5)*.16);d(o,f,1.675),d(a,t(.245,.312,1.864,.025,2),1.682),d(a,t(2.044,.318,.245,.025,2),1.685);for(let e of[-1,1]){let n=nn([[0,.08],[.4,.38],[.715,.43],[.77,.195],[.56,.065],[0,.06]].map(([t,n])=>[e*t,n*(e<0?1:.89),0]),.1,24,8),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=n.attributes.uv.getX(e),i=n.parameters.path.getPointAt(t),a=.07+.11*Math.sin(t*Math.PI);r.setXYZ(e,i.x+(r.getX(e)-i.x)*.13,i.y+(r.getY(e)-i.y)*.13,r.getZ(e)*a*10)}n.computeVertexNormals(),d(a,n.rotateY(.34),1.84),d(a,t(.24,.038,.935,.016,1).translate(0,0,.465).rotateY(e*.675),1.867)}return d(a,t(.31,.262,.31,.094,3).rotateY(.15),1.967),Qt({group:s,hinge:c,base:l,lid:u,workshop:on,rbox:t,ring:en,tube:nn})}function fn({add:e,gold:t,matte:n,rbox:r}){let i=(i,a,o,s,c,l,u,d,f)=>{let p=(t,n,r,s,c,l)=>e(t,n.translate(r,s,c).rotateY(u),i,a,o,l);for(let e of[.018,c-.018])p(n,r(s,.036,l,.017,1),0,e,0,d);p(n,r(s-.11,c-.062,l-.106,.02,1),0,c/2,-.02,f),p(n,r(s,c,.182,.09,2),0,c/2,l/2-.06,d);for(let e of[-1,1])for(let n of[.22,.3])p(t,r(.026,c*.81,.012,.005,1),e*(s/2-n),c/2,l/2+.033);for(let e of[-s*.25,0,s*.25])for(let n=0;n<3;n++)p(t,new z(c*.255,8,4).scale(1,.19,.06).rotateZ(n*Math.PI/3),e,c/2,l/2+.036)};i(2.66,1.15,.44,3.28,.37,2.38,.15,`#8a2130`,`#e4cda6`),i(2.53,1.52,.38,2.97,.28,2.26,.07,`#25435c`,`#f7e5cd`),i(2.45,1.8,.36,3.15,.39,2.31,Math.PI-.24,`#493033`,`#f7deb0`),i(2.57,2.19,.53,2.76,.4,2.13,.3,`#245349`,`#ead4b5`),i(-2.87,1.15,-.43,3.37,.22,2.45,Math.PI+.19,`#90332c`,`#f4dfbb`)}function pn(e,{rbox:t,candle:n,contactShadow:r}){let{add:i,finish:a}=on(e),o=rn(),s=new P({roughness:.22,vertexColors:!0}),c=new P({roughness:.83,vertexColors:!0}),l=(t,n,i,a)=>{let o=r(i,a,.83);o.position.set(t,4.51,n),e.add(o)},u={add:i,gold:o,enamel:s,matte:c,rbox:t,shade:l};fn(u);let d=ln(u,-3.72,.28);un(u,-1.6,1.8),e.userData.gift=dn(e,u);let f=new se({color:`#ffcb82`,roughness:.09,metalness:.18,transparent:!0,opacity:.28,depthWrite:!1});for(let[t,r]of[[-4.9,-1.96],[2.4,-1.86]]){l(t,r,1.45,1.45);let a=tn([[.366,0],[.399,.08],[.419,.53],[.413,.59],[.38,.59],[.36,.07]],72),{position:s}=a.attributes;for(let e=0;e<s.count;e++){let t=1+.035*Math.sin(18*Math.atan2(s.getX(e),s.getZ(e)));s.setXYZ(e,s.getX(e)*t,s.getY(e),s.getZ(e)*t)}a.computeVertexNormals(),i(f,a,t,4.512,r),i(o,en(.402,.019),t,5.103,r),i(o,en(.376,.028),t,4.549,r),n(e,t,4.51,r,.345,.318)}for(let[e,t,n]of[[1.14,.81,.22],[1.32,.78,.96],[1.71,.49,-.65],[-1.6,-.84,.6],[-2,.18,-.3]])i(c,new b(.003,.015,.32,4).rotateZ(1.556).rotateY(n),e,4.515,t,`#365633`);return a(),d}var mn=[[`.......x.......`,`.x....xxx....x.`,`..xx..xxx..xx..`,`..xxx..x..xxx..`,`...xxx.x.xxx...`,`....xx.x.xx....`,`.xx...x.x...xx.`,`xxxxxx...xxxxxx`,`.xx...x.x...xx.`,`....xx.x.xx....`,`...xxx.x.xxx...`,`..xxx..x..xxx..`,`..xx..xxx..xx..`,`.x....xxx....x.`,`.......x.......`],[`.......x.......`,`......xxx......`,`.......x.......`,`......xxx......`,`.x...xxxxx...x.`,`....xxxxxxx....`,`......xxx......`,`.....xxxxx.....`,`....xxxxxxx....`,`...xxxxxxxxx...`,`.....xxxxx.....`,`....xxxxxxx....`,`...xxxxxxxxx...`,`..xxxxxxxxxxx..`,`......xxx......`],[`...............`,`...xxx...xxx...`,`..xxxxx.xxxxx..`,`.xxxxxxxxxxxxx.`,`.xx..xxxxxxxxx.`,`.xx.xxxxxxxxxx.`,`.xxxxxxxxxxxxx.`,`..xxxxxxxxxxx..`,`...xxxxxxxxx...`,`....xxxxxxx....`,`.....xxxxx.....`,`......xxx......`,`.......x.......`,`...............`,`...............`]];function hn(e){let t=[`#b51c35`,`#135247`,`#a72130`][e],n=`#fff0d4`,r=`#e6b866`,i=V(503+e),a=an(440,600,a=>{a.lineCap=`round`;for(let o=0;o<60;o++)for(let s=0;s<44;s++){let c=s-13,l=o-12,u=(s-43)**2+(o-48)**2<125,d=(s-1)**2+(o-45)**2<63,f=t;if(u||d)f=e===1?`#b93831`:n;else if([0,3,21,24].includes(l))f=n;else if(l===1||l===23)f=s%2?t:r;else if(l>=5&&l<=19){let i=mn[e][l-5][c+7]===`x`;f=i?n:t,e===2&&(f=i?t:n),e===1&&Math.abs(c)>5&&s%4==l%8&&l%4==1&&(f=r),Math.abs(c)>7&&(Math.abs(c)+Math.abs(l-12))%6==0&&(f=r)}else l>25&&(e===1&&l%4==0?f=n:e===2&&(l+s)%8==0?f=r:l%5==3&&(s+l%2*2)%5==0&&(f=n));let p=s*10,m=o*10,h=i();a.fillStyle=f,a.fillRect(p,m,10,10),a.fillStyle=`rgba(32,12,8,`+(.03+h*.1)+`)`,a.fillRect(p,m,10,10),a.beginPath(),a.moveTo(p+1,m+1),a.lineTo(p+5,m+9),a.lineTo(p+9,m+1),a.lineWidth=3,a.strokeStyle=`#2c031433`,a.stroke(),a.lineWidth=1.65,a.strokeStyle=`#fffaea4a`,a.translate(-.4,-1.22),a.stroke(),a.translate(.4,1.22)}});return new se({map:a,roughness:.95,sheen:.6,sheenColor:`#f6dfc9`,sheenRoughness:.66})}function gn(){let e=new x;e.moveTo(-.87,-.5).lineTo(.87,-.5).quadraticCurveTo(.76,-2.68,.87,-3.2),e.quadraticCurveTo(.96,-3.74,1.68,-3.95).lineTo(2.24,-4.06),e.bezierCurveTo(3.2,-4.29,2.85,-5.48,1.48,-5.46).lineTo(-.17,-5.35),e.quadraticCurveTo(-1.11,-5.32,-1,-4.09).lineTo(-.87,-.5);let t=new F(e,{depth:.31,bevelThickness:.34,bevelSize:.259,bevelSegments:4,curveSegments:8}),{position:n,uv:r}=t.attributes;for(let e=0;e<n.count;e++){let t=n.getX(e),i=n.getY(e),a=n.getZ(e);r.setXY(e,(t+1.35)/4.4,1+i/6),n.setXYZ(e,t+Math.sin(i*2.17+a)*.048,i,a-.155+.07*Math.cos(2.45*i+t*.45))}return t.computeVertexNormals(),t}function _n(e,{rbox:t,white:n,MT:r,hh:i,d:a,w:o,O:s}){let{add:c,finish:l}=on(e),u=rn(),d=dt(`boucle`,[.94,.9,.79],{bump:1.55}),f=dt(`knit`,[.88,.72,.46],{bump:.3});for(let e of[-1,1]){let o=e*(s+.75);for(let[e,r,s,l]of[[.38,1.74,.76,.97],[.82,1.8,.14,1.02],[.97,1.58,.18,.86]])c(n,t(r,s,l,.038,1),o,i+e,a+l/2);let l=r-i-2.18;for(let e=-1;e<=1;e++)c(n,t(.19,l,.114,.053,2),o+e*.386,i+1+l/2,a+.714)}c(n,t(2*o-.44,.29,1.04,.077,2),0,r-.831,a+.52),c(n,t(2*o-.78,.18,.91,.055,2),0,r-1.031,a+.455);for(let[e,n,i,o]of[[0,-5.61,.11,1],[1,-.11,-.045,.966],[2,4.72,.083,.89]]){let s=r-.91,l=a+1.88,p=(e,t,r=0,a=0,u=0)=>c(e,t.translate(r,a,u).scale(o,o,o).rotateZ(i),n,s,l);p(hn(e),gn()),p(d,t(2.46,1.1,1.22,.38,3),0,-.535,0),c(u,new b(.052,.052,.42,8).rotateX(Math.PI/2),n-.45,r-.378,a+2.01),c(u,new z(.104,10,7),n-.45,r-.378,a+2.24),c(f,nn([[-.74,-.18,.2],[-.5,.58,.19],[-.42,.602,.2],[-.29,-.13,.23]],.048,12,6),n,s,l);for(let[e,t]of[[-.64,-1.56],[-.94,-1.26]])p(f,nn([[-.83,-.67,.52],[-.82,-.82,.61],[e,t,.55]],.028,8,6)),p(d,new z(.167,10,7),e,t,.571)}l()}var vn=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,yn=`
uniform float uTime;
uniform float uCh;
uniform float uSw;
uniform float uTv;   // its brightness (app.js: it comes on with the room)
varying vec2 vUv;
${ot}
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
}`,Y=(e,t,n,r,i=3)=>new at(e,t,n,i,Math.min(r,e/2-.001,t/2-.001,n/2-.001)),bn=null;function xn(e,t,n=.6){if(!bn){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`#fff`),n.addColorStop(.45,`#bbb`),n.addColorStop(1,`#000`),t.fillStyle=n,t.fillRect(0,0,128,128),bn=new ce(e)}let r=new f(new M(e,t),new i({color:0,alphaMap:bn,transparent:!0,opacity:n,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.renderOrder=1,r.raycast=()=>{},r}function Sn(e,t){let n=V(23),r=(e=0,t=1)=>e+(t-e)*n(),i=(e,t,n)=>dt(e,t,n),a={lamp:{value:new E},kitchen:{value:new E},sconce:{value:new E},candle:{value:new E},fire:{value:new E}},o=e.floor,s=(e,t,n,r,i=[0,0,0],a=!0)=>{let o=new f(t,n);return o.position.set(...r),o.rotation.set(...i),o.castShadow=a,o.receiveShadow=!0,e.add(o),o},c=e=>{let t=new p;return t.position.set(e.x,o,e.z),t.rotation.y=e.yaw||0,t},l=(e,t,n,r=.03,i=.6)=>{let a=xn(t,n,i);a.position.y=r,e.add(a)},u=[.66,.6,.5],m=[.42,.24,.11],h=[.17,.085,.04],g=[.78,.55,.22],v=[.02,.02,.022],y=[.8,.78,.72],x=new b(.012,.016,.085,6),S=[],w=(e,t,n,r,o,c=.32)=>{s(e,new b(c,c,o,28),i(`wax`,[.82,.76,.64],{emit:a.candle,k:[0,o/2,0,0]}),[t,n+o/2,r]),s(e,x,i(`iron`,v),[t,n+o+.033,r],[0,0,-.08],!1),S.push([e,new B(t,n+o+.075,r)])},T=c(e.couch);{let e=i(`boucle`,u);for(let e of[-9.7,9.7])for(let t of[-3.6,3.6])s(T,new b(.32,.22,1.2,10),i(`wood`,h),[e,.6,t]);s(T,Y(21.6,1.8,9,.6),e,[0,2.1,.2]),s(T,Y(21.6,6,2.2,.9),e,[0,5.4,-3.6]);for(let t of[-9.85,9.85])s(T,Y(1.9,4.7,9.3,.85),e,[t,3.95,.15]);[-6,0,6].forEach((t,n)=>{s(T,Y(5.95,1.75,7.2,.75,4),e,[t+r(-.08,.08),3.85-(n===1?.18:r(0,.06)),.8+r(-.15,.1)],[r(-.02,.02),r(-.02,.02),r(-.015,.015)]),s(T,Y(5.8,4.1,1.9,.95,4),e,[t+r(-.1,.1),6.55,-2.05],[-.2+r(-.05,.05),r(-.04,.04),r(-.03,.03)])}),T.userData.pillows=[s(T,Y(2.5,2.5,.8,.38,4),i(`velvet`,[.4,.025,.04]),[-7.4,5.95,-.7],[-.32,.28,.14]),s(T,Y(2.3,2.3,.85,.38,4),i(`knit`,[.74,.68,.56],{c2:[.5,.04,.05],k:[1,0,0,0]}),[-1.1,5.2,1.4],[-1.25,.55,.12]),s(T,Y(2.4,2.4,.8,.38,4),i(`velvet`,[.03,.17,.09]),[6.9,5.95,-.7],[-.3,-.3,-.16])];for(let e of T.userData.pillows)e.userData.y=e.position.y;let t=(e,t,n,r,i)=>{let a=e.slice(1).map((t,n)=>Math.hypot(t[0]-e[n][0],t[1]-e[n][1])),o=a.reduce((e,t)=>e+t,0),s=t=>{let n=t*o;for(let t=0;t<a.length;t++){if(n<=a[t]||t===a.length-1){let i=Math.min(1,n/a[t]),o=e[t],s=e[t+1];return[o[0]+(s[0]-o[0])*i,o[1]+(s[1]-o[1])*i,-r*(s[1]-o[1])/a[t],r*(s[0]-o[0])/a[t]]}n-=a[t]}},c=[],l=[],u=[];for(let e=0;e<=34;e++)for(let r=0;r<=60;r++){let a=r/60,o=e/34,[u,d,f,p]=s(a),m=.22+.2*Math.sin(o*11+a*3)*Math.sin(a*7+1)+.12*Math.sin(o*23+a*13),h=Math.max(0,a-.62)/.38;c.push(...i(u+f*m+h*h*.5*Math.sin(o*9),d+p*m-h*1.2*o,t+o*(n-t)+.25*Math.sin(a*9))),l.push(o,a)}for(let e=0;e<34;e++)for(let t=0;t<60;t++){let n=e*61+t,r=n+1,i=n+60+1,a=i+1;u.push(n,i,r,r,i,a)}let f=new C;return f.setAttribute(`position`,new d(c,3)),f.setAttribute(`uv`,new d(l,2)),f.setIndex(u),f.computeVertexNormals(),f};s(T,t([[5.6,4.85],[8.7,4.85],[9,6.45],[10.9,6.45],[11.05,1.6]],-2.8,5,1,(e,t,n)=>[e,t,n]),i(`knit`,[.76,.7,.58],{side:2}),[0,0,0]),s(T,t([[-.95,6.4],[-1.35,8.8],[-3,9.1],[-4.95,8.6],[-5.1,2.2]],-1.2,5.6,-1,(e,t,n)=>[n,t,e]),i(`plaid`,[.42,.025,.03],{side:2}),[0,0,0]),l(T,24,11.5,.04,.75)}let D=c(e.table),O=new p,k=new B;{let e=i(`wood`,m);s(D,Y(11,.5,6,.12),i(`wood`,m,{k:[1,0,0,0]}),[0,4.25,0]);let t=i(`wood`,m,{k:[0,1,0,0]});for(let e of[-5,5])for(let n of[-2.5,2.5])s(D,Y(.55,4,.55,.1),t,[e,2,n]);s(D,Y(10.2,.3,5.2,.08),e,[0,1,0]),k.copy(pn(D,{rbox:Y,candle:w,contactShadow:xn})),O.position.set(-3.5,4.5,1.7),O.rotation.y=.4,l(O,2.55,.87,.008,.74),s(O,Y(1.8,.24,.5,.1),i(`gloss`,v),[0,.12,0]),s(O,Y(.22,.06,.22,.05),i(`velvet`,[.6,.04,.04],{sheen:0,rough:.5}),[.62,.26,0]);for(let e=0;e<6;e++)s(O,Y(.16,.05,.13,.03),i(`gloss`,[.2,.2,.22]),[.25-e%3*.22,.25,(Math.floor(e/3)-.5)*.2]);D.add(O),l(D,13,8,.38,.55)}let j=c(e.kommode),ee={uTime:t,uCh:{value:1},uSw:{value:-10},uTv:{value:0}};{let e=i(`wood`,h),t=i(`brass`,g);s(j,Y(12,6.8,4.5,.15),e,[0,4,0]),s(j,Y(12.3,.35,4.75,.1),e,[0,7.55,.05]);for(let e of[-5.6,5.6])for(let n of[-1.8,1.8])s(j,new b(.2,.14,.62,8),t,[e,.31,n]);for(let[e,n,r]of[[-2.95,5.7,0],[2.95,5.7,0],[-2.95,2.75,0],[2.95,2.75,.9]])s(j,Y(5.6,2.7,.3,.06),i(`wood`,[.2,.1,.05]),[e,n,2.35+r]),s(j,new z(.22,12,8),t,[e,n,2.62+r]),r&&s(j,Y(5.2,2.2,.9,.05),i(`wood`,[.26,.15,.07]),[e,n+.1,1.95+r/2]);let n=i(`gloss`,v);s(j,Y(3.2,.16,1.8,.06),n,[0,7.8,0]),s(j,Y(.6,1.1,.3,.1),n,[0,8.4,-.35]),s(j,Y(9.8,5.8,.38,.1),n,[0,11.75,-.15]);let r=new f(new M(9.4,5.35),new A({vertexShader:vn,fragmentShader:yn,uniforms:ee}));r.position.set(0,11.75,.05),j.add(r),w(j,-5,7.72,.6,1.8),w(j,-4.2,7.72,.6,1.2),l(j,14,6.5,.04,.7)}let N=c(e.lamp);{let e=i(`brass`,g);s(N,new b(1.35,1.45,.25,32),e,[0,.13,0]),s(N,new b(.11,.11,14.2,10),e,[0,7.3,0]);let t=new b(1.75,2.25,3,144,1,!0),n=t.attributes.position;for(let e=0;e<n.count;e++){let r=1+.016*Math.cos(t.attributes.uv.getX(e)*Math.PI*72);n.setXYZ(e,n.getX(e)*r,n.getY(e),n.getZ(e)*r)}t.computeVertexNormals(),s(N,t,i(`shade`,[.92,.84,.7],{side:2,emit:a.lamp}),[0,15.3,0]);for(let[t,n]of[[2.25,13.8],[1.75,16.8]])s(N,new _(t,.049,6,48),e,[0,n,0],[Math.PI/2,0,0],!1);s(N,new b(.018,.018,2.45,6),e,[.45,13.53,.24],[0,0,0],!1),s(N,new z(.124,10,7),e,[.45,12.28,.24]),s(N,new z(.42,16,12),i(`bulb`,[1,1,1],{emit:a.lamp}),[0,15,0],[0,0,0],!1),l(N,4.5,4.5,.04,.6)}let te=new p,P=[];{let[t,n,r,o]=e.sconce,c=i(`brass`,g);for(let e of[t,n])s(te,new b(.42,.42,.15,24),c,[e,r-.6,o+.07],[Math.PI/2,0,0]),s(te,new _(.6,.06,8,16,Math.PI/2),c,[e,r,o+.6],[0,Math.PI/2,Math.PI],!1),s(te,new b(.55,.85,1.25,28,1,!0),i(`shade`,[.94,.86,.72],{side:2,emit:a.sconce}),[e,r+.55,o+1.2],[0,0,0],!1),s(te,new z(.22,12,8),i(`bulb`,[1,1,1],{emit:a.sconce}),[e,r+.45,o+1.2],[0,0,0],!1),P.push(new B(e,r+.5,o+1.25))}let F=c(e.hearth),ne={};{let{s:t,hh:n,w:r,d:c}=e.hearth,l=e.ceil-o,u=e.hearth.open*t,d=n+e.hearth.openH*t,f=n+(e.hearth.mantel+.2)*t,p=i(`brick`,[.44,.17,.1]),m=i(`trim`,y);for(let e of[-1,1])s(F,Y(r-u,l,c,.08),p,[e*(r+u)/2,l/2,c/2]);s(F,Y(2*u,l-d,c,.08),p,[0,(l+d)/2,c/2]),s(F,new M(2*u,d-n),i(`soot`,[.06,.045,.04],{emit:a.fire,k:[o+n,0,0,0]}),[0,(d+n)/2,.27]),s(F,Y(2*r+1,n,c+5,.12),i(`slate`,[.2,.2,.2]),[0,n/2,(c+5)/2]);for(let e of[-1,1])s(F,Y(1.5,f-.7-n,.7,.08),m,[e*(u+.75),(f-.7+n)/2,c+.35]);s(F,Y(2*u+3,f-.7-d,.7,.08),m,[0,(f-.7+d)/2,c+.35]),s(F,Y(2*r+1.5,.7,2.6,.15),m,[0,f-.35,c+.6]);let h=i(`iron`,[.05,.045,.04]);for(let e of[-2.4,2.4])s(F,Y(.3,.7,2.6,.08),h,[e,n+.35,1.5]);s(F,Y(5.4,.18,.18,.06),h,[0,n+.62,2.4]),s(F,new b(3.2,3.4,.12,24),i(`embers`,[.1,.09,.08],{emit:a.fire}),[0,n+.06,1.4],[0,0,0],!1);let _=i(`bark`,[.2,.13,.08],{emit:a.fire});for(let[e,t,r,i,a]of[[n+1.15,1,6.4,.55,.08],[n+1.05,2.1,6,.5,-.1],[n+1.95,1.55,5.6,.48,.35]])s(F,new b(i,i*1.05,r,16,4),_,[0,e,t],[0,a,Math.PI/2]);Object.assign(ne,{fire:new B(0,n+2.6,1.8),flames:new B(0,n+.9,1.55),open:u,top:d}),_n(F,{rbox:Y,white:m,MT:f,hh:n,d:c,w:r,O:u});let v=i(`brass`,g);for(let e of[-(r-.9),r-.9])s(F,new b(.5,.6,.4,20),v,[e,f+.2,c+.6]),w(F,e,f+.4,c+.6,e<0?2.6:2,.34);ne.mantel=new B(0,f,c+.6),ne.chimney=new B(0,f+5.2,c)}let I=new p;for(let t of e.windows){let n=new p;t.wall===`left`?(n.position.set(e.x0,0,t.c),n.rotation.y=Math.PI/2):n.position.set(t.c,0,e.back);let{hw:r,sill:a,top:o}=t,c=o-a,l=i(`trim`,y),u=i(`paint`,[.6,.53,.42]);for(let e of[-1,1])s(n,Y(.7,c+.2,.3,.06),l,[e*(r+.35),(a+o)/2+.1,.15]),s(n,Y(.06,c,1.2,.02),u,[e*(r-.03),(a+o)/2,-.6]);s(n,Y(2*r+2,.8,.4,.08),l,[0,o+.4,.2]),s(n,Y(2*r,.06,1.2,.02),u,[0,o-.03,-.6]),s(n,Y(2*r+2,.35,1.9,.1),l,[0,a-.175,.55]),s(n,Y(2*r+1.2,.7,.25,.06),l,[0,a-.7,.12]);for(let e of[-1,1])s(n,Y(.4,c,.3,.04),l,[e*(r-.2),(a+o)/2,-.3]);s(n,Y(2*r,.4,.3,.04),l,[0,o-.2,-.3]),s(n,Y(2*r,.5,.3,.04),l,[0,a+.25,-.3]),s(n,Y(.3,c,.25,.04),l,[0,(a+o)/2,-.3]),s(n,Y(2*r,.3,.25,.04),l,[0,a+.58*c,-.3]);let d=s(n,new M(2*r-.2,c-.2),new se({color:0xffffff,roughness:.04,metalness:0,transparent:!0,opacity:.07,depthWrite:!1}),[0,(a+o)/2,-.36],[0,0,0],!1);d.receiveShadow=!1,t.wall===`back`&&(w(n,-(r-1.1),a,.6,1.5),w(n,r-1.4,a,.7,1)),I.add(n)}let re=new p,ie=new p;for(let t of[re,ie])t.position.x=e.x1,t.rotation.y=-Math.PI/2;{let[n,r,c]=e.door,l=i(`trim`,y);s(re,Y(.7,c-o+.7,.9,.1),l,[n-.35,(c+o+.7)/2,.2]),s(re,Y(.7,c-o+.7,.9,.1),l,[r+.35,(c+o+.7)/2,.2]),s(re,Y(r-n+2.1,.7,.9,.1),l,[(n+r)/2,c+.35,.2]);let u=new p;u.position.set(r-.1,o,-.2),u.rotation.y=1.45;let d=r-n-.2;s(u,Y(d,c-o-.2,.4,.05),l,[d/2,(c-o)/2,0]);for(let e of[5.5,14.5])s(u,Y(d-1.8,e>10?9:6.5,.1,.05),i(`trim`,[.7,.68,.62]),[d/2,e,.24]);s(u,new z(.3,12,8),i(`brass`,g),[d-.8,10,.45]),re.add(u),Kt(ie,e,t,a)}for(let e of[T,D,j,N,F,I,re,ie,te])e.updateMatrixWorld(!0);let ae=S.map(([e,t])=>e.localToWorld(t.clone()));F.updateMatrixWorld(!0);for(let e of[`fire`,`flames`,`mantel`,`chimney`])ne[e]=F.localToWorld(ne[e].clone());return D.localToWorld(k),{couch:T,table:D,remote:O,cocoaTop:k,kommode:j,lamp:N,sconces:te,hearth:F,windows:I,door:re,kitchen:ie,screen:ee,glow:a,flames:ae,sconceAt:P,hearthAt:ne}}var Cn=Math.PI*2,{sin:wn,cos:Tn,PI:En}=Math,Dn=e=>e<=0?0:e>=1?1:e*e*(3-2*e),On=(e,t,n=16)=>new c(new T(e.map(e=>new B(...e))),n,t,6);function kn(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),V(114));let i=new ce(r);return i.colorSpace=ae,i.anisotropy=4,i}function An(e){let t=new Map,n=(e,n,r,i=0,a=0)=>(o,s,c=0,l=0,u=0,f)=>{if(s.translate(c,l,u).rotateZ(a).rotateY(i).translate(e,n,r),s.index||s.setIndex(Array.from({length:s.attributes.position.count},(e,t)=>t)),f!==void 0){let e=new d(new Float32Array(s.attributes.position.count*3),3),t=new E(f);for(let n=0;n<e.count;n++)e.setXYZ(n,t.r,t.g,t.b);s.setAttribute(`color`,e)}t.has(o)||t.set(o,[]),t.get(o).push(s)};function r(){for(let[n,r]of t){let t=new f(r.length===1?r[0]:me(r),n);t.castShadow=t.receiveShadow=!0,e.add(t)}}return{at:n,finish:r}}function jn(){let e=kn(192,1024,(e,t)=>{e.fillStyle=`#a22a3e`,e.fillRect(0,0,192,1024),e.fillStyle=`#521526`,e.fillRect(0,971,192,53),e.fillRect(0,0,14,1024),e.fillStyle=`#f2c07b`;for(let t of[3,10])e.fillRect(t,0,2.1,1024);for(let t of[974,982,1017])e.fillRect(0,t,192,2.4);for(let t=16;t<969;t+=14)e.beginPath(),e.ellipse(7,t,1.5,3.8,0,0,Cn),e.fill();for(let n=0;n<6700;n++)e.fillStyle=t()>.5?`#20051e42`:`#f392572a`,e.fillRect(t()*192,t()*1024,.9,1+t()*8)});return new se({map:e,roughness:.79,sheen:.58,sheenColor:new E(`#e29482`),sheenRoughness:.5,vertexColors:!0,side:2})}function Mn(e,t,n,r,i){let a=jn(),o=`#e1ae5e`,s=`#ce8d40`,c=r.top-i+1.75,l=r.hw+3.45;e(t,new b(.081,.081,2*l,12).rotateZ(En/2),0,c,1.22,o);for(let i of[-1,1]){let u=i>0,f=u?10.1:9.54,p=c-.22,m=p-f,h=new M(1,1,60,36),{position:g,uv:v}=h.attributes,y=new d(new Float32Array(g.count*3),3);for(let e=0;e<=36;e++){let t=e/36,n=p*(1-t),a=Dn((n-f)/m),o=Dn((f-n)/f),s=r.hw+1.23-a*(u?2.71:2.96)-o*(u?1.02:1.52),c=r.hw+2.39+.69*a+(u?0:.87)*o,l=u?1-Dn((n-2.4)/5.1):0;for(let r=0;r<=60;r++){let d=e*61+r,f=u?r/60:1-r/60,p=Cn*(5*f+.16*wn(7*f+4*t+i)*wn(En*t)),m=Tn(p)+.24*wn(2*p+3*t),h=(.157+.19*a+.16*o)*(1-.51*l),_=1.22-.62*l+h*m*Dn(t*11)+.07*wn(4*t)*wn(En*t),b=.05+.073*(1+wn(13*f+i))+.031*Tn(p),x=.26*(1-f)*wn(t*En)*(1-a);g.setXYZ(d,i*(s+f*(c-s)-x),n+o*b,_),v.setXY(d,f,1-t);let S=.76+.19*m+.047*wn(7.7*f+t);y.setXYZ(d,S,S,S)}}h.setAttribute(`color`,y),h.computeVertexNormals(),e(a,h),e(t,new b(.06,.06,1.22,8).rotateX(En/2),i*(l-.2),c,.61,o),e(t,new z(.22,16,10).scale(1.38,1,1),i*(l+.23),c,1.22,o);for(let n=0;n<=5;n++){let r=g.getX(n*60/5);e(t,new _(.168,.035,6,14).rotateY(En/2+.14*wn(n)),r,c-.06,1.22,o)}let x=i*(r.hw+1.8);for(let t of[0,.112])e(n,new _(.61,.059,6,32).scale(1.11,.59,1).rotateX(En/2).rotateZ(-i*.13),x,f+t,1.25,s);e(n,On([[0,0,0],[-i*.32,-.37,.13],[-i*.25,-.98,.05]],.058),x,f,1.61,o);let S=x-i*.25;e(t,new z(.145,12,8),S,f-1,1.66,o),e(t,new b(.125,.136,.145,12),S,f-1.19,1.66,o);for(let t=0;t<11;t++){let r=t*Cn/11;e(n,new b(.033,.062,.67+.081*wn(4*t),5).translate(.142,0,0).rotateZ(.146).rotateY(r),S,f-1.56,1.66,t%2?s:o)}}}function Nn(){let e=kn(768,512,(e,t)=>{e.fillStyle=`#ede0bd`,e.fillRect(0,0,768,512);let n=(t,n,r,i,a,o,s)=>{e.save(),e.translate(t,n),e.rotate(r),e.scale(a,i);let c=e.createLinearGradient(-1,0,1,0);c.addColorStop(0,o),c.addColorStop(.51,s),c.addColorStop(.54,o),c.addColorStop(1,s),e.fillStyle=c,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(-1,-.5,-.82,-.85,.12,-1),e.bezierCurveTo(.48,-.78,1.07,-.67,0,0),e.fill(),e.restore()},r=(t,n,r,i)=>{e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,Cn),e.fill()};for(let i=0;i<2;i++){e.save(),e.translate(i*384,0),e.strokeStyle=`#a47a39`;for(let t of[22,27])e.strokeRect(t,t,384-2*t,512-2*t);e.lineWidth=6,e.strokeStyle=`#526339`,e.beginPath(),e.moveTo(144,444),e.bezierCurveTo(244,263,211,238,170,170),e.stroke();for(let[e,t,r,i,a]of[[169,384,-.72,152,28],[177,367,.92,161,41],[200,307,-.99,132,28],[206,259,1.04,135,32],[182,191,.48,121,31]])n(e,t,r,i,a,`#7d8d51`,`#224c39`);if(i===0){for(let e=0;e<6;e++)n(172,168,.27+e*Cn/6,116-26*t(),49,`#e66949`,`#912036`);for(let n=0;n<6;n++){let n=138+56*t(),i=124+44*t();e.lineWidth=2,e.strokeStyle=`#fde49d`,e.beginPath(),e.moveTo(172,168),e.lineTo(n,i),e.stroke(),r(n,i,4,`#713b1a`)}}else{for(let e=0;e<18;e++)n(171-e*2.4,176-4.7*e,e%2?.7:-1.32,42+t()*27,8,`#467c5c`,`#214233`);for(let[e,n]of[[174,178],[242,264],[140,324]])for(let i=0;i<9;i++){let i=e+65*(t()-.5),a=n+74*(t()-.5);r(i,a,15,`#952538`),r(i-3,a-4,10.5,`#d24933`),r(i-7,a-7,3.2,`#fff4bd`)}}e.restore()}for(let n=0;n<8500;n++)e.fillStyle=t()>.5?`#31241822`:`#f6e8aa38`,e.fillRect(t()*768,t()*512,.75+2*t(),2)});return new P({map:e,roughness:.8})}function Pn(e,t,n,r,i){let a=3.32,o=4.44;for(let[n,r,i]of[[.59,.12,`#5e3926`],[.51,.21,`#d2a361`],[.38,.23,`#87512d`],[.22,.29,`#ebbc68`],[.1,.32,`#6d4e33`]])e(t,new L(a+n,o+n,r),0,0,r/2+.01,i);e(n,On([[-1.28,2.4,.058],[0,3.05,.052],[1.28,2.4,.058]],.024,10),0,0,0,`#69442d`),e(t,new z(.073,8,6),0,3.05,.055,`#ba8041`);let s=new M(a,o),c=s.attributes.uv;for(let e=0;e<c.count;e++)c.setX(e,(i+.006+.988*c.getX(e))/2);e(r,s,0,0,.337)}function Fn(e,t){let n=`#b4773d`,r=`#d7a563`,i=V(716);e(t,new b(1.9,1.39,1.78,28).scale(1,1,.72),0,.95,0,`#55311e`);for(let n=0;n<22;n++){let i=n*Cn/22;e(t,On([[1.46*Tn(i),.1,1.09*wn(i)],[1.87*Tn(i),1.08,1.32*wn(i)],[2.05*Tn(i),1.92,1.44*wn(i)]],.072,5),0,0,0,r)}for(let r=0;r<=12;r++){let i=r/12,a=new _(1,r===12?.118:.082,5,66).rotateX(En/2),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getX(e),n=o.getZ(e),a=Math.atan2(n,t),s=r===12?0:.057*Tn(11*a+r*En);o.setXYZ(e,t*(1.47+.58*i**.73+s),o.getY(e)+.028*wn(3*a),n*(1.1+.34*i+s))}a.computeVertexNormals(),e(t,a,0,.12+1.78*i,0,[n,`#a86939`,`#bf8747`][r%3])}for(let n of[-1,1])e(t,On([[n*1.73,1.8,.71],[n*2.13,2.61,.48],[n*2.18,2.76,0],[n*2.13,2.61,-.48],[n*1.73,1.8,-.71]],.106),0,0,0,r);for(let[r,a,o]of[[-1.24,1.58,.37],[-.44,1.49,.46],[.4,1.59,.42],[1.15,1.68,.35],[-.86,2.22,.4],[.08,2.31,.49],[.98,2.27,.33]]){let s=(a<2?2.06-.51*Math.abs(r):2.08)+.29*i(),c=.06+.19*i(),l=i()*.22-.11,u=(n,i,o)=>e(t,n.translate(0,0,i).rotateX(-c).rotateY(l),r,a,0,o),f=new b(o,o*.9,s,18,3),p=f.attributes.position,m=new d(new Float32Array(p.count*3),3);for(let e=0;e<p.count;e++){let t=Math.atan2(p.getX(e),p.getZ(e)),n=wn(8*t+r)+.5*Tn(5*t+p.getY(e)*2.6);p.setX(e,p.getX(e)*(1+.06*n)),p.setZ(e,p.getZ(e)*(1+.06*n));let a=.87+n*.4+i()*.32;m.setXYZ(e,.16*a,.065*a,.032*a)}f.setAttribute(`color`,m),f.computeVertexNormals(),u(f.rotateX(En/2),0),u(new b(o*.88,o*.88,.018,17).rotateX(En/2),s/2,`#d59c62`);for(let e of[.29,.61])u(new _(o*e,.011,4,14).scale(1,.84,1).translate(.03,-.02,0),s/2+.01,n);i()<.7&&u(new L(.023,o*.66,.015).translate(0,.63*o,0).rotateZ(Cn*i()),s/2+.016,`#663c28`)}}function In(e,t){let{floor:n,x0:r,x1:i,windows:a,hearth:o,door:s}=t,c=new P({vertexColors:!0,metalness:.73,roughness:.32}),l=new P({vertexColors:!0,roughness:.74}),u=Nn(),{at:d,finish:f}=An(e),m=d(-12.4,n,t.front-.62,En),h=`#663728`,g=V(244);m(l,new L(12.4,18.4,.3),0,9.2,.16,`#3c241e`);for(let e of[-6.04,6.04])m(l,new L(.35,18.3,3.3),e,9.17,1.66,h);let v=[`#184c37`,`#942d23`,`#9e5a36`,`#264647`,`#8e2542`,`#e1b45f`,`#486047`,`#d6ae81`];for(let e=0;e<6;e++){let t=.56+e*3.54;if(m(l,new L(e===5?12.96:12.06,e===5?.48:.29,3.53),0,t,1.75,h),e===5)break;for(let e=-5.74;e<5.24;){let n=.31+g()*.49,r=1.96+g()*1.1,i=1.69+g()*.32,a=v[Math.floor(g()*v.length)];m(l,new L(n,r,2.38),e+n/2,t+.15+r/2,i,a);for(let a of[.19,.84])m(c,new L(n,.052,.03),e+n/2,t+.15+a*r,i+1.195,`#dfa345`);e+=n+.035,g()<.1&&(e+=g()*1.15)}}let y=d(2.4,n+16.25,t.front,En);y(l,new b(3.21,3.21,.3,48).rotateX(En/2),0,0,.17,`#eedfc4`),y(c,new _(3.12,.18,7,48),0,0,.38,`#cb9645`);for(let e=0;e<12;e++){let t=En*e/6;y(l,new L(.07,.28,.035).rotateZ(t),-2.67*wn(t),2.67*Tn(t),.34,`#301913`)}for(let[e,t]of[[1.94,1.68],[.92,2.51]])y(l,new L(.092,t,.08).translate(0,t*.5,0).rotateZ(e),0,0,.42,`#301913`);let x=a.find(e=>e.wall===`left`);Mn(d(r,n,x.c,En/2),c,l,x,n),Pn(d(r,n+15.58,x.c-x.hw-7.84,En/2,-.037),c,l,u,0),Pn(d(i,n+16.36,s[1]+4.44,-En/2,.023),c,l,u,1);let S=o.x-o.w+.66,C=o.z+o.d+7.02;Fn(d(S,n,C,-.15),l);let w=xn(6.11,4.84,.76);w.position.set(S,n+.034,C),e.add(w),f();let T=new p,E=An(T),D=E.at(i,n+12.06,s[0]-1.87,-En/2,.015);D(l,new L(.78,1.25,.09),0,0,.052,`#eadbc2`),D(c,new L(.68,1.14,.02),0,0,.098,`#b68046`),D(l,new L(.26,.46,.03),0,0,.116,`#583d2a`),D(l,new L(.17,.21,.26).rotateX(-.56),0,.06,.21,`#f4e3bf`);for(let e of[-.41,.41])D(c,new z(.044,8,6),0,e,.11,`#735035`);return E.finish(),e.add(T),{switchPlate:T}}var Ln=n.lights_physical_pars_fragment.replace(`vec3 irradiance = dotNL * directLight.color;`,`vec3 irradiance = dotNL * directLight.color;
  vec3 pThrough;
  {
    float through = saturate( - dot( geometryNormal, directLight.direction ) );
    vec3 dc = material.diffuseColor;
    vec3 pigment = dc / max( 1e-3, max( max( dc.r, dc.g ), dc.b ) );
    pThrough = uPTrans * through * directLight.color * mix( vec3( 1.0 ), pigment, 0.65 );
  }`).replace(`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );`,`reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F ) + pThrough * diffuseBRDF;`);Ln.includes(`pThrough * diffuseBRDF`)||console.warn(`[petal] translucency hook not found (three changed?)`);function Rn(e,{back:t=`#ffffff`,backMix:n=.35,veins:r=.05,veinCount:i=18,glow:a=.35,glowColor:o=null,trans:s=.55}={}){var c;let l={uPBack:{value:new E(t).convertSRGBToLinear()},uPBackMix:{value:n},uPVein:{value:r},uPVeinN:{value:i},uPGlow:{value:a},uPGlowC:{value:o?new E(o).convertSRGBToLinear():new B(-1,0,0)},uPTrans:{value:s}};e.userData.petal=l;let u=e.onBeforeCompile,d=(c=e.customProgramCacheKey)==null?void 0:c.bind(e);return e.onBeforeCompile=(t,n)=>{u==null||u.call(e,t,n),Object.assign(t.uniforms,l),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vPUv;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPUv = uv;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vPUv;
        uniform vec3 uPBack; uniform float uPBackMix; uniform float uPVein; uniform float uPVeinN; uniform float uPGlow; uniform vec3 uPGlowC; uniform float uPTrans;
        float pHash(float n) { return fract(sin(n) * 43758.5453); }`).replace(`#include <lights_physical_pars_fragment>`,Ln).replace(`#include <color_fragment>`,`#include <color_fragment>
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
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`${d?d():e.type}|petal-skin`,e}function zn(e){"@babel/helpers - typeof";return zn=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},zn(e)}function Bn(e,t){if(zn(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(zn(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Vn(e){var t=Bn(e,`string`);return zn(t)==`symbol`?t:t+``}function Hn(e,t,n){return(t=Vn(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var X=Math.PI,Un=2*X,{sin:Z,cos:Wn,pow:Gn,abs:Kn,max:qn,min:Jn}=Math,Q=(e=0,t=0,n=0)=>new B(e,t,n),$=e=>new E(e),Yn=(e,t,n)=>Q(Wn(e)*t,Z(e)*t,n),Xn=(e,t,n)=>{let r=Jn(1,qn(0,(n-e)/(t-e)));return r*r*(3-2*r)},Zn=Q(0,0,1),Qn=class{constructor(){Hn(this,`xyz`,[]),Hn(this,`tint`,[]),Hn(this,`uv`,[]),Hn(this,`index`,[]),Hn(this,`furled`,[])}patch(e,t,n){let r=this.xyz.length/3;for(let i=0;i<=e;i++)for(let a=0;a<=t;a++){let o=i/e,s=2*a/t-1,[c,l,u]=n(o,s);this.xyz.push(c.x,c.y,c.z),this.tint.push(l.r,l.g,l.b),this.uv.push((s+1)*.5,o);let d=u||c;if(this.furled.push(d.x,d.y,d.z),!i||!a)continue;let f=r+i*(t+1)+a;this.index.push(f-t-2,f-1,f,f-t-2,f,f-t-1)}}pod(e,t,n,r,i,a=8){let o=new de().setFromUnitVectors(Zn,t.clone().normalize());this.patch(Math.ceil(a*.68),a,(t,a)=>[Yn(X*a,n*Z(t*X),-r*Wn(t*X)).applyQuaternion(o).add(e),i])}tube(e,t,n,r=9,i=5,a=0){let o=new T(e),s=new c(o,r,t,i,!1),l=s.attributes.position;this.patch(r,i,(e,t)=>{let s=Math.round(e*r)*(i+1)+Math.round((t+1)*.5*i),c=Q().fromBufferAttribute(l,s);return a&&c.lerp(o.getPointAt(e),a*Gn(e,1.3)),[c,n]}),s.dispose()}mesh(e,t,n=!1){let r=new C;if(r.setIndex(this.index),r.setAttribute(`position`,new d(this.xyz,3)),r.setAttribute(`color`,new d(this.tint,3)),r.setAttribute(`uv`,new d(this.uv,2)),r.computeVertexNormals(),n){let e=new C;e.setIndex(r.index),e.setAttribute(`position`,new d(this.furled,3)),e.computeVertexNormals(),r.morphAttributes.position=[e.attributes.position],r.morphAttributes.normal=[e.attributes.normal]}let i=new f(r,t);return i.receiveShadow=!0,e.add(i),i}};function $n(){let e=new P({vertexColors:!0,side:2,roughness:.64});Rn(e,{back:`#fff0df`,backMix:.05,veins:.008,veinCount:21,glow:.27,trans:.63});let t=e.onBeforeCompile;return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.fragmentShader=n.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
      vec2 uvPetal=vPUv;
      float crossV=uvPetal.x*2.0-1.0, l=uvPetal.y;
      float threads=crossV*(32.0-7.5*l)+0.29*sin(33.0*crossV+l*4.3)+0.08*sin(crossV*57.0+9.7*l);
      threads += 0.029*sin(crossV*436.0+l*41.0) + 0.08*sin(crossV*98.0-l*15.0);
      float vein=1.0-smoothstep(0.0,0.12+fwidth(threads),abs(fract(threads)-0.5));
      diffuseColor.rgb *= 1.0-0.088*vein*(1.0-smoothstep(0.18,1.,fwidth(threads)))*sin(l*3.14159);
      totalEmissiveRadiance += diffuseColor.rgb * vec3(0.096,0.103,0.128);
      #include <roughnessmap_fragment>`)},e.customProgramCacheKey=()=>`lily-cut-petal-v3`,e}function er(e,t,n,r,i){let a=$(`#fffaf1`),o=$(r?`#ed4d85`:`#ffe6d4`),s=$(r?`#ac264d`:`#bed154`);for(let c=0;c<6;c++){let l=i+c*X/3+(n()-.5)*.13,u=c%2,d=.93+.12*n(),f=n()*Un,p=.44+n()*.31,m=(e,t)=>{let n=Gn(qn(0,Z(X*Gn(e,1.05))),.89),i=(.245+u*.106)*n*(1+.06*Wn(f+e*12))+.006,c=Gn(Kn(t),3.7)*n,m=(.03-.038*Math.exp(-t*t*58))*n,h=.74*Z(e*1.87)-p*Gn(e,4)+(u-.45)*n*.17,g=.009+d*(1.1*e+.044*Z(X*e)-.115*Gn(e,7)),_=h+m+.093*n*t*t+c*(.046*Z(f+25*e+1.23*t)+.026*Z(54*e)+.012*Z(81*e+f))+.089*e*t*Z(f+e*5),v=l+.072*Z(f+e*3.4)*e,y=Yn(v,g,_).add(Yn(v+X/2,t*i,0)),b=(1-Xn(r?.34:.12,.98,Kn(t)))*(1-Xn(.72,1,e)),x=a.clone().lerp(o,b*(.65+.32*Z(e*4.4)));x.lerp(s,(1-Xn(.05,.46,e))*(1-.54*Kn(t))),x.multiplyScalar((u?1:.9)*(.66+.34*Xn(0,.42,e))*(1-.12*Math.exp(-t*t*110)));let S=.92*Gn(e,.73);return[y,x,Yn(v,g*Wn(S)-.44*_*Z(S),g*Z(S)+_*Wn(S)).add(Yn(v+X/2,t*i,0))]};e.patch(49,26,m);for(let t=0;t<(r?33:15);t++){let i=(n()*.73+.08)*(t%2?1:-1),[a,,o]=m(.15+.49*n(),i),s=.004+n()*(r?.011:.006),c=$(r?`#9b103a`:`#d48943`);a.z+=.002,o.z+=.002,e.patch(4,7,(e,t)=>{let n=Yn(t*X,s*Z(e*X),s*(e-.5));return[a.clone().add(n),c,o.clone().add(n)]})}let h=l+.34,g=Yn(h,.275+n()*.095,.68+n()*.21);t.tube([Q(0,0,.035),Yn(h,.083,.39),g],.015,$(`#fff1aa`),18,12,.65);let _=Yn(h+X*.5+n()*.72,1,n()*.61-.23),v=new de().setFromUnitVectors(Zn,_.clone().normalize());for(let e of[-1,1])t.patch(29,15,(t,n)=>{let r=Z(n*18+f+t*45)*Wn(t*123-4.1*n),i=Yn(n*X,(.02+.0016*r)*Z(X*t),-.113*Wn(X*t));i.x+=e*(.012+.003*Z(X*t)),i.y+=.012*(Z(X*t)-1);let a=$(c%2?`#b6490d`:`#d17819`).multiplyScalar(1.02+.71*r);return[i.applyQuaternion(v).add(g),a]})}t.pod(Q(0,0,.067),Zn,.076,.086,$(`#9baa3c`),10);let c=Q(.031,.084,.938);t.tube([Q(),Q(.01,.014,.58),c],.021,$(`#d6d87c`),18,12,.2);for(let e=0;e<3;e++)t.pod(c.clone().add(Yn(e*Un/3,.022,0)),Zn,.028,.023,$(`#d1c55f`),16)}function tr(e,t,n){let[r,i,a]=n.map($),o=t()*Un;for(let n=0;n<38;n++){let s=Gn((n+.6)/38,.78),c=o+=2.39996+(t()-.5)*.22,l=1.23-.57*s+.18*t(),u=.04+.98*s,d=.87-.16*s-.28*Gn(s,4)+t()*.085,f=t()*6.28,p=(t()-.5)*.15;e.patch(16,23,(e,t)=>{let n=c+t*l*(.51+.49*Z(e*1.95))+.41*(1-e)*(1-s),o=Xn(.63,1,e),m=.034*Z(t*6+f)+.009*Z(t*13+2*f)+.006*Z(23*t+f),h=u*(.16+.85*Gn(Z(1.47*e),.73)-.19*e*e)+o*(.18*s*s+m)+.068*t*s*e,g=d*e*(1-.28*t*t)+o*(m-.066*s*Wn(4.5*t+f)-.035*Math.exp(-t*t*60))+p*e*t,_=Yn(n,h,g),v=r.clone().lerp(i,Xn(0,.74,e)).lerp(a,(.12+.79*o)*s);return v.multiplyScalar((.42+.58*e)*(1-.2*Kn(t))*(.79+.21*s)),[_,v,Yn(n,h*(1-.21*e),g+.26*s*e)]})}}function nr(e,t,n,r){for(let t=0;t<5;t++){let i=r+Un*t/5,a=n()*6.28;e.patch(25,21,(e,t)=>{let n=i+t*(.21+.63*Z(1.94*e))+.22*e,r=.021*Z(a+19*t)+.032*Wn(9*t+a),o=.037+.92*e*(1-.21*t*t)+e*e*r,s=.41*Z(2.94*e)+e*(.125*t+.09*t*t+r)+.037*e*Z(a+9*e+t*4),c=$(`#920d39`).lerp($(`#fc7481`),Xn(.12,.49,e)).lerp($(`#ffd7c7`),Xn(.49,1,e)*.74);return[Yn(n,o,s),c,Yn(n,o*(1-.34*e),s+.48*e*e)]})}t.tube([Q(),Q(.014,.01,.5),Q(0,.15,.86)],.032,$(`#f18565`));for(let e=0;e<41;e++){let r=Yn(2.4*e,n()*.074+.023,.44+e*.009);r.y+=.012+.1*Gn(e/41,1.6),t.pod(r,Zn,.018,.03,$(`#ffbf36`),5)}for(let e=0;e<5;e++)t.pod(Yn(e*Un/5,.053,.873).add(Q(0,.147,0)),Zn,.029,.031,$(`#d52740`))}function rr(e,t,n,r){function i(t,n,r,i,a,o=!1){let s=n.clone().sub(t),c=s.clone().cross(Q(.43*Wn(i),.48*Z(i),1)).normalize(),l=c.clone().cross(s).normalize();e.patch(10,6,(e,n)=>{let u=r*Gn(qn(1e-5,Z(X*Gn(e,o?1.32:.87))),o?.48:.85),d=t.clone().addScaledVector(s,e).addScaledVector(c,u*n).addScaledVector(l,u*(.6+.29*n*n+n*.36*Z(3*e+i)));return d.y+=.09*Z(X*e),[d,$(a).multiplyScalar((.59+e*.58)*(n===0?1.45:n>0?1.05:.88))]})}let a=[`#32684d`,`#749885`,`#325d39`,`#417150`,`#1b5439`],o=Q(0,1.97,0);for(let t=0;t<34;t++){let n=2.39996*t,s=1.69+r()*1.23,c=Q(Wn(n)*s,3.12+r()*1.68-.72*Z(n),(Z(n)>0?.86:1.85)*Z(n)),l=o.clone().lerp(c,.65),u=a[t%a.length];e.tube([o,o.clone().lerp(l,.48).add(Q(0,.2,0)),l],.023,$(u)),i(l,c,.17+r()*.22,n,u),i(l,c.clone().add(Q(.22*Z(n),.41,-.26*Wn(n))),.14+r()*.14,n+2.25,u)}let s=(a,s)=>{let c=o.clone(),l=new T([c,c.clone().lerp(a,.55).add(Q(-.15,.13,0)),a]);e.tube(l.points,.018,$(`#597043`));let u=s===1?10:9,d=l.getTangent(1),f=d.clone().cross(Q(0,0,1)).normalize();for(let a=0;a<u;a++){let o=a%2?1:-1,c=.62+.37*a/(u-1),p=l.getPoint(c),m=p.clone().addScaledVector(f,(.28-.1*c)*o).addScaledVector(d,.14);if(m.z+=r()*.22,s===0)i(p,m.clone().addScaledVector(d,.14),.13+r()*.074,a,`#7aa390`,!0);else if(e.tube([p,p.clone().lerp(m,.47),m],.009,$(`#71633b`),4,3),s===1){let e=.058+r()*.037;t.pod(m,d,e,e*1.04,$(a%3?`#bd0c26`:`#ef303e`),10),t.pod(m.clone().addScaledVector(d,e),d,e*.19,.006,$(`#582617`),5)}else{for(let e=0;e<3;e++){let t=Yn(e*Un/3,r()*.072,0);n.pod(m.clone().add(t),Zn,.042,.036,$(`#fff9ec`),9)}n.pod(m.clone().add(Q(0,0,.039)),Zn,.018,.017,$(`#e5b548`),5)}}};for(let[t,n,r,a,s,c,l,u]of[[-2.42,5.25,-.05,-.57,.84,.08,.83,0],[-2.25,5.37,-.1,-.08,.93,.24,.66,1],[1.75,5.28,.52,.5,1,.12,.88,1],[2.43,4.16,-.28,.99,.24,.14,.74,0],[1.44,2.88,1.05,.61,-.32,.93,.73,1],[-1.28,5.5,-.26,-.25,.91,.44,.47,0]]){let d=Q(t,n,r),f=Q(a,s,c).normalize(),p=new de().setFromUnitVectors(Zn,f),m=d.clone().addScaledVector(f,-.34);e.tube([o,o.clone().lerp(m,.63).add(Q(0,.21,0)),m,d],.026,$(`#647d3f`),12),i(m,d.clone().add(Q(.13,.47,.05)),.072,2,`#44733b`),e.patch(24,28,(e,t)=>{let n=t*X+.7*e,r=Gn(.5+.5*Wn(t*X*6+.07),4),i=Yn(n,l*(.187-.017*r+.016*Z(t*X*3))*Gn(qn(0,Z(e*X)),.59)*(1.12-.4*e),l*e);i.x+=.073*Z(X*e);let a=$(`#68872e`).lerp($(`#eee789`),Xn(.06,.68,e));return a.lerp($(u?`#fe84a3`:`#fff9e2`),Xn(.18,.94,e)*(1-.5*r)),[i.applyQuaternion(p).add(d),a.multiplyScalar(1-r*.19)]})}for(let[e,t,n]of[[-3.57,3.98,.04],[-3.13,5.41,-.84],[-1.88,2.52,1.12],[3.47,4.25,-.45],[2.78,2.81,1.34],[1.94,6.35,-1.03],[-.88,6.31,-1.16],[.8,2.69,1.35],[-2.94,2.88,1.17],[2.23,5.52,.13],[-.27,5.88,.57]])s(Q(e,t,n),0);for(let[e,t,n]of[[-3.12,4.27,.44],[2.89,3.34,.74],[2.51,5.22,.13],[-1.64,2.82,1.41],[.05,2.64,1.57],[-1.59,5.88,.27]])s(Q(e,t,n),1);for(let[e,t,n]of[[-2.85,3.36,.81],[2.94,5.22,.07],[-1.81,5.75,.28],[1.54,3.07,1.39],[-.03,6.07,.16],[-1.13,3.04,1.47],[2.81,3.08,.88],[-3.21,4.91,.01],[1.65,5.45,.83],[-.59,5.25,1.12]])s(Q(e,t,n),2)}var ir=[`#e77882`,`#ffa496`,`#ffe7ce`],ar=[`#dd9853`,`#ffe8d9`,`#fffaf0`],or=[`#760328`,`#d81644`,`#ff7480`],sr=[`#d24667`,`#ff96af`,`#ffe3e4`],cr=[[`white`,-.17,4.43,1.12,-.09,.43,1.09,.56],[`pink`,-2.14,4.36,.49,-.51,.45,.88,-.24],[`white`,1.87,4.49,.56,.73,.25,.84,1.44],[`pink`,.41,5.54,.04,.42,1.16,.99,.27],[`hibiscus`,-1.67,3.53,1.01,-.54,-.18,.79,.3],[`hibiscus`,2.24,3.64,-.16,.82,.66,.76,1.5],[sr,-.9,5.5,-.33,-.57,1.54,.72],[or,-1.29,5.02,.72,-.54,.59,.546],[ir,1.11,5.02,1.08,.24,.78,.55],[or,.83,3.55,1.36,.36,.06,.65],[ar,-.6,3.35,1.52,-.04,.06,.53],[sr,1.97,3.43,.91,.83,.18,.56],[ar,1.13,4.06,.93,.32,.14,.42],[ir,-2.14,3.77,-.06,-.93,.1,.63],[or,1.92,4.84,-.42,.77,.93,.67],[ar,.07,5.03,-1.57,-.31,1.1,.63],[or,-1.85,4.35,-1.14,-1.04,.79,.71],[sr,1.18,4.42,-1.37,.34,1.13,.73],[ar,-1.17,4.83,-1.36,-.95,.79,.67],[or,-.7,3.82,-1.44,-.26,1.4,.71]];function lr(e,t){let n=new p;n.position.copy(e.position),e.parent.add(n);let r=V(1262026),i=new Qn,a=new Qn,o=new Qn,s=$n(),c=new P({vertexColors:!0,side:2,roughness:.72}),l=[];for(let[e,t,a,o,u,d,f,m]of cr){let h=Q(t,a,o),g=Q(u,d,1).normalize(),_=new Qn,v=new Qn;Array.isArray(e)?tr(_,r,e):e===`hibiscus`?nr(_,v,r,m):er(_,v,r,e===`pink`,m);let y=new p;y.position.copy(h),y.quaternion.setFromUnitVectors(Zn,g),y.scale.setScalar(f);let b=Q((r()-.5)*.45,1.82,(r()-.5)*.45),x=h.clone().addScaledVector(g,-.34);i.tube([b,b.clone().lerp(x,.44).add(Q(.05,.08,-.05)),x,h.clone().addScaledVector(g,.092)],.032+r()*.015,$(`#658240`),16,7),i.pod(h.clone().addScaledVector(g,-.025),g,.12,.15,$(`#476632`)),n.add(y);let S=_.mesh(y,s,!0);v.xyz.length&&v.mesh(y,c),l.push({head:y,flower:S,q:y.quaternion.clone(),phase:r()*Un,delay:r()*.68})}rr(i,a,o,r),i.mesh(n,c).castShadow=!0,a.mesh(n,new P({vertexColors:!0,roughness:.24,side:2})),o.mesh(n,c);let u=-100,d=new de,f=Q(.27,.98,.11).normalize();return{group:n,heads:l,bloom(e){u=e},update(e,n){for(let{head:r,flower:i,q:a,phase:o,delay:s}of l){if(t)continue;let c=e-u-s,l=.014*Z(e*.88+o)+.006*Z(e*1.6+o*2);d.setFromAxisAngle(f,l+n*.086*Z(e*5+o)),r.quaternion.copy(a).multiply(d);let p=1-Xn(1.7+s,4.9+s,e),m=Xn(0,.43,c)*(1-Xn(.43,2.18,c));i.morphTargetInfluences[0]=.79*p+.68*m}}}}var ur=Math.PI*2;function dr(e,t,n,{vcut:r=!1,n:i=48,fold:a=0}={}){let o=new T(e,!1,`centripetal`),s=[],c=[],l=[];for(let e=0;e<=i;e++){let l=e/i,u=o.getPointAt(l),d=o.getTangentAt(l),f=n(l,u,d).clone();f.addScaledVector(d,-f.dot(d)).normalize();for(let n of[-1,0,1]){let o=r&&e===i&&n===0?-t*.9:0,p=u.clone().addScaledVector(f,n*t/2).addScaledVector(d,o);a&&n===0&&p.addScaledVector(new B().crossVectors(d,f).normalize(),a*t*(.8+.4*Math.sin(l*9))),s.push(p.x,p.y,p.z),c.push((n+1)/2,l)}}for(let e=0;e<i;e++)for(let t=0;t<2;t++){let n=e*3+t,r=n+3;l.push(n,r,n+1,r,r+1,n+1)}let u=new C;return u.setAttribute(`position`,new d(s,3)),u.setAttribute(`uv`,new d(c,2)),u.setIndex(l),u.computeVertexNormals(),u}function fr(e=1,t=.13){let n=[],r=new B(0,0,1);for(let i of[-1,1]){let a=[];for(let t=0;t<=18;t++){let n=t/18*ur,r=i*(.23-.23*Math.cos(n))*e,o=(.11*Math.sin(n)+.05*(1-Math.cos(n)))*e,s=.06*Math.sin(n*.5)*(1-Math.cos(n))*.6*e;a.push(new B(r,o,s))}n.push(dr(a,t*e,(e,t,n)=>r.clone().cross(n).normalize().lerp(r,.25+.15*Math.sin(e*ur)),{n:64,fold:.16}))}let i=.08*e;return n.push(dr([new B(0,i,-.02*e),new B(0,0,.06*e),new B(0,-i,-.02*e)],t*.85*e,()=>new B(1,0,0),{n:12,fold:.25})),n}var pr=null;function mr(){if(pr)return pr;let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.clearRect(0,0,512,256);let n=V(77),r=(e,i,a,o,s,c)=>{t.strokeStyle=`#5b3a22`,t.lineWidth=s,t.lineCap=`round`,t.beginPath(),t.moveTo(e,i),t.lineTo(a,o),t.stroke();let l=Math.hypot(a-e,o-i),u=Math.floor(l/3.2),d=(a-e)/l,f=(o-i)/l;for(let r=0;r<u;r++){let a=r/u,o=e+d*l*a,s=i+f*l*a;for(let e of[-1,1]){let r=(16+n()*10)*(.55+.45*Math.sin(Math.PI*Math.min(1,a*1.1+.05)))*(c?.8:1),i=Math.atan2(f,d)+e*(.95+n()*.3)-.15*e,l=a>.72?(a-.72)/.28:0,u=26+n()*18,p=u+(70+n()*30-u)*l*.8;t.strokeStyle=`hsl(${128+n()*18-l*22}, ${34+n()*14}%, ${p*.42}%)`,t.lineWidth=2.4,t.beginPath(),t.moveTo(o,s),t.lineTo(o+Math.cos(i)*r,s+Math.sin(i)*r),t.stroke()}}if(c===0)for(let t=0;t<7;t++){let a=.18+t*.1+n()*.04,o=e+d*l*a,s=i+f*l*a,c=t%2?1:-1,u=Math.atan2(f,d)+c*(.55+n()*.2),p=l*(.42-.3*a)+18;r(o,s,o+Math.cos(u)*p,s+Math.sin(u)*p,2.2,1)}};return r(10,128,500,128,4,0),pr=new ce(e),pr.colorSpace=ae,pr.anisotropy=4,pr}function hr(){let e=new M(1,.5,8,2),t=e.attributes.position,n=e.attributes.normal;for(let e=0;e<t.count;e++){let r=t.getX(e)+.5,i=t.getY(e),a=-.16*Math.sin(Math.PI*r)+.12*r*r*r;t.setXYZ(e,r,a+Math.abs(i)*.12,i),n.setXYZ(e,-.25*r,1,0)}return n.needsUpdate=!0,e}function gr(e=`#ffffff`){return new P({map:mr(),color:e,alphaTest:.42,side:2,roughness:.78,metalness:0})}function _r(){return new A({uniforms:{uTime:{value:0},uOn:{value:1},uPx:{value:1},uWave:{value:new a(0,0,0,-1e3)}},vertexShader:`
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
      }`,transparent:!0,blending:2,depthWrite:!1})}function vr(e,{thick:t=.5,bulbs:n=40,seed:r=3}={}){let a=new p,o=new T(e),s=o.getLength(),l=V(r),u=Math.round(s/(t*.22)),d=new y(hr(),gr(`#dfe8d6`),u),m=new re,h=new E,g=new B,_=new B;for(let e=0;e<u;e++){let n=(e+l()*.5)/u;o.getPointAt(Math.min(1,n),g),o.getTangentAt(Math.min(1,n),_),m.position.copy(g).add(new B((l()-.5)*t*.4,(l()-.5)*t*.5,(l()-.5)*t*.4)),m.rotation.set(0,Math.atan2(-_.z,_.x)+(l()-.5)*2.4,0),m.rotateZ((l()-.5)*1.6),m.rotateX((l()-.5)*3);let r=t*(1+l()*.6);m.scale.set(r,r,r*.6),m.translateX(-r*.4),m.updateMatrix(),d.setMatrixAt(e,m.matrix),h.setHSL(.33+(l()-.5)*.03,.28,.5+l()*.3),d.setColorAt(e,h)}d.receiveShadow=!0,a.add(d);let v=new z(.06*t*2,8,6),b=new i({color:new E(`#ffd9a0`).multiplyScalar(2.2),toneMapped:!1}),x=new y(v,b,n),D=new Float32Array(n*4);for(let e=0;e<n;e++)o.getPointAt((e+.5)/n,g),g.add(new B((l()-.5)*t*.5,(l()-.3)*t*.4,t*.3)),m.position.copy(g),m.rotation.set(0,0,0),m.scale.setScalar(1),m.updateMatrix(),x.setMatrixAt(e,m.matrix),D.set([g.x,g.y,g.z,l()],e*4);a.add(x);let O=new C;O.setAttribute(`position`,new N(new Float32Array(n*3),3)),O.setAttribute(`aH`,new N(D,4)),O.boundingSphere=new w(o.getPointAt(.5),s);let k=_r();a.add(new S(O,k));let A=new f(new c(new T(o.getSpacedPoints(80).map((e,n)=>e.clone().add(new B(0,-.12*t*Math.abs(Math.sin(n*.9)),t*.32)))),300,.04*t*2,5,!1),new se({color:`#d8b56a`,metalness:1,roughness:.22}));return a.add(A),{group:a,update(e){k.uniforms.uTime.value=e},setLights(e){k.uniforms.uOn.value=e,b.color.set(`#ffd9a0`).multiplyScalar(.25+1.95*e)},setPixelRatio(e){k.uniforms.uPx.value=e},wave(e,t){k.uniforms.uWave.value.set(e.x,e.y,e.z,t)}}}function yr({x:e=0,z:t=0,H:n=16,R:r=5.4,seed:a=5,tier:o=`mid`}={}){let s=new p;s.position.set(e,0,t);let l=V(a),u=[],d=2.2,m=e=>r*Math.max(0,1-(e-d)/(n-d))**.92+.25,h=new P({color:`#4a3020`,roughness:.9}),g=new f(new b(.22,.42,n-2.2,10),h);g.position.y=(n-2.2)/2;let _=new P({color:`#0f2218`,roughness:1}),v=new f(new ie(r*.78,n-d-.6,24,1,!0),_);v.position.y=d+(n-d-.6)/2-.3,s.add(g,v),u.push(g.geometry,v.geometry,h,_);let D=o===`low`?24:32,O=o===`low`?11:14,k=D*O*2,A=hr(),j=gr(),ee=new y(A,j,k),M=new re,te=new E,ne=0;for(let e=0;e<D;e++){let t=d+e/(D-1)*(n-d-1),i=m(t),a=Math.max(5,Math.round(O*Math.min(1,i/r+.35)));for(let n=0;n<O;n++)for(let o of[0,1]){if(n>=a){M.scale.setScalar(0),M.updateMatrix(),ee.setMatrixAt(ne++,M.matrix);continue}let s=n/a*Math.PI*2+e*.61+(l()-.5)*.3,c=i*(.85+l()*.3)+.4;M.position.set(Math.cos(s)*.15,t+(l()-.5)*.25,Math.sin(s)*.15),M.rotation.set(0,-s,0),M.rotateZ(-.12-.25*(1-i/r)+(l()-.5)*.12),M.rotateX(o?Math.PI/2+(l()-.5)*.3:(l()-.5)*.25),M.scale.set(c,1,c*(.5+l()*.15)),M.updateMatrix(),ee.setMatrixAt(ne,M.matrix),te.setHSL(.33+(l()-.5)*.03,.25+l()*.12,.55+l()*.25),ee.setColorAt(ne++,te)}}ee.instanceMatrix.needsUpdate=!0,ee.castShadow=!1,ee.receiveShadow=!0,s.add(ee),u.push(A,j);let I=(e,t,n=.82)=>new B(Math.cos(t)*m(e)*n,e,Math.sin(t)*m(e)*n),ae=o===`low`?48:70,oe=new z(1,20,14),R=new se({color:`#ffffff`,metalness:.85,roughness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.4}),ce=new y(oe,R,ae),le=[`#7a1526`,`#c9a35e`,`#e8d6b0`,`#8a2a42`,`#b8863b`,`#24433a`].map(e=>new E(e));for(let e=0;e<ae;e++){let t=I(2.8000000000000003+l()*(n-d-2.6),e*2.39996+l()*.5,.86+l()*.08);M.position.copy(t),M.rotation.set(0,0,0),M.scale.setScalar(.24+l()*.14),M.updateMatrix(),ce.setMatrixAt(e,M.matrix),ce.setColorAt(e,le[e%le.length])}s.add(ce),u.push(oe,R);let ue=o===`low`?110:160,de=new z(.07,8,6),fe=new i({color:new E(`#ffd9a0`).multiplyScalar(2.2),toneMapped:!1}),pe=new y(de,fe,ue),me=new Float32Array(ue*4);for(let e=0;e<ue;e++){let t=(e+.5)/ue,r=I(2.5+t*(n-d-1.6),t*Math.PI*2*9+l()*.25,.9+l()*.06);M.position.copy(r),M.scale.setScalar(1),M.updateMatrix(),pe.setMatrixAt(e,M.matrix),me.set([r.x,r.y,r.z,l()],e*4)}s.add(pe);let he=new C;he.setAttribute(`position`,new N(new Float32Array(ue*3),3)),he.setAttribute(`aH`,new N(me,4)),he.boundingSphere=new w(new B(0,n/2,0),n);let ge=_r(),_e=new S(he,ge);s.add(_e),u.push(de,fe,he,ge);let ve=[];for(let e=0;e<=260;e++){let t=e/260,r=3+t*(n-d-3.2),i=t*Math.PI*2*4.5+1.2,a=I(r,i,.93);a.y-=.35*Math.abs(Math.sin(i*2.5)),ve.push(a)}let ye=new se({color:`#d8b56a`,metalness:1,roughness:.22}),be=new f(new c(new T(ve),700,.045,5,!1),ye);s.add(be),u.push(be.geometry,ye);let xe=new x;for(let e=0;e<10;e++){let t=Math.PI/2+e*Math.PI/5,n=e%2?.4:1;e?xe.lineTo(Math.cos(t)*n,Math.sin(t)*n):xe.moveTo(Math.cos(t)*n,Math.sin(t)*n)}let Se=new F(xe,{depth:.16,bevelEnabled:!0,bevelThickness:.07,bevelSize:.05,bevelSegments:3});Se.center();let Ce=new se({color:`#f1d08a`,metalness:.6,roughness:.25,emissive:`#ffd27a`,emissiveIntensity:1.6}),we=new f(Se,Ce);we.position.y=n+.35,we.scale.setScalar(.85),s.add(we),u.push(Se,Ce);let Te=new se({color:`#c6a66b`,metalness:.25,roughness:.38,sheen:1,sheenColor:`#fff1d6`,side:2});for(let[e,t,n,r,i]of[[3.4,3.2,2,1.6,`#7a1f33`],[5.2,.9,1.6,1.2,`#efe3c8`],[1.3,4.7,1.5,2,`#24433a`],[4.7,4.9,1.2,.9,`#c9a35e`],[-1.6,4.4,1.3,1.1,`#efe3c8`]]){let a=new P({color:i,roughness:.55}),o=new p;o.position.set(e,0,t),o.rotation.y=e*.35;let c=new f(new L(n,r,n),a);c.position.y=r/2;let l=new f(new L(n+.03,r+.03,.2),Te);l.position.y=r/2;let d=new f(new L(.2,r+.03,n+.03),Te);d.position.y=r/2;let m=new p;for(let e of fr(n*.9,.16))m.add(new f(e,Te)),u.push(e);m.position.set(0,r+.05,.05),m.rotation.x=-1.2;for(let e of[c,l,d])e.castShadow=e.receiveShadow=!0;o.add(c,l,d,m),s.add(o),u.push(c.geometry,l.geometry,d.geometry,a)}return u.push(Te),{group:s,lightSpot:new B(e+2.5,8,t+3),update(e){ge.uniforms.uTime.value=e},setLights(e){ge.uniforms.uOn.value=e,fe.color.set(`#ffd9a0`).multiplyScalar(.25+1.95*e),Ce.emissiveIntensity=.3+1.5*e},setPixelRatio(e){ge.uniforms.uPx.value=e},wave(e){ge.uniforms.uWave.value.set(0,0,0,e)},dispose(){for(let e of u)e.dispose()}}}function br({r:e=1.2,seed:t=9}={}){let n=new p,r=V(t),i=new y(hr(),gr(`#e8f0e0`),120),a=new re,o=new E;for(let t=0;t<120;t++){let n=t/120*Math.PI*2+r()*.1,s=e+(r()-.5)*.25;a.position.set(Math.cos(n)*s,Math.sin(n)*s,(r()-.5)*.2),a.rotation.set(0,0,n+Math.PI/2+(r()-.5)*.8),a.rotateX(Math.PI/2+(r()-.5)*.9),a.scale.set(.9+r()*.4,1,.45),a.translateX(-.45),a.updateMatrix(),i.setMatrixAt(t,a.matrix),o.setHSL(.33,.3,.55+r()*.25),i.setColorAt(t,o)}n.add(i);let s=new se({color:`#7a1526`,roughness:.5,sheen:1,sheenColor:`#e06a7a`,sheenRoughness:.4}),c=new _(.32,.09,10,24);for(let t of[-1,1]){let r=new f(c,s);r.position.set(t*.32,-e+.05,.25),r.scale.set(1,.6,1),r.rotation.set(0,t*.4,t*.3),n.add(r);let i=new f(new L(.16,.9,.03),s);i.position.set(t*.18,-e-.45,.24),i.rotation.z=t*.22,n.add(i)}let l=new se({color:`#d8b56a`,metalness:1,roughness:.2});for(let t=0;t<12;t++){let i=t/12*Math.PI*2+.3,a=new f(new z(.11+r()*.05,14,10),t%3?l:s);a.position.set(Math.cos(i)*e,Math.sin(i)*e,.22),n.add(a)}return n}function xr(e,t,n,r,i,a){let o=new f(t,n);return o.position.set(r,i,a),o.receiveShadow=!0,e.add(o),o}var Sr=new P({color:`#e9b65a`,metalness:.84,roughness:.26});function Cr(e,t){let n=new p;n.position.set(-.15,t,-.5),n.rotation.y=-.16,e.add(n);let r=new p;n.add(r);let i=new v([[.08,.06],[.59,.06],[.61,0],[.68,0],[.71,.07],[.75,.17],[.83,.34],[.89,.59],[.91,.85],[.9,1.04],[.84,1.28],[.72,1.48],[.55,1.65],[.49,1.74],[.47,1.86],[.47,2],[.5,2.1],[.54,2.13],[.54,2.18],[.46,2.18],[.42,2.11],[.4,1.77],[.62,1.41],[.65,.48],[.46,.2],[0,.2]].map(e=>new m(...e)),200),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getY(e),r=a.getZ(e),i=Math.sin(Math.atan2(r,t)*18),o=1-.034*i*i*Math.min(1,Math.max(0,Math.min(n-.12,1.76-n)*4));a.setXYZ(e,t*o,n,r*o)}i.computeVertexNormals();let o=new se({color:`#256456`,roughness:.29,clearcoat:.7,clearcoatRoughness:.16});xr(r,i,o,0,0,0).castShadow=!0;for(let[e,t,n]of[[.54,2.16,.028],[.715,.09,.018],[.742,.147,.011]])xr(r,new _(e,n,8,64),Sr,0,t,0).rotation.x=Math.PI/2;let s=new se({color:`#a91730`,roughness:.43,sheen:.85,sheenColor:`#f39279`,side:2});xr(r,new b(.485,.503,.18,64,1,!0),s,0,1.86,0);for(let e of fr(1.38,.14))xr(r,e,s,0,1.87,.51);for(let e of[-1,1]){let t=[],n=(t,n)=>{let r=t/18;return[e*(.03+.28*r+.077*Math.sin(r*3.8)+n*.076),1.87-(.97+.095*e)*r+(t===18&&!n?.075:0),.535+.428*Math.sin(1.71*r)+n*.055*Math.sin(r*5+e)]};for(let e=0;e<18;e++)for(let r=-1;r<1;r++){let i=n(e,r),a=n(e+1,r),o=n(e+1,r+1),s=n(e,r+1);t.push(...i,...a,...o,...i,...o,...s)}let i=new C;i.setAttribute(`position`,new d(t,3)),i.computeVertexNormals(),xr(r,i,s,0,0,0)}let c=xn(3,2.45,.87);return c.position.set(.06,.012,-.07),r.add(c),n}function wr(e,t,n){let r=[],i=n=>{let r=n*Math.PI/e,i=n%2?t:1;return[Math.sin(r)*i,Math.cos(r)*i,n%2?-.05:0]};for(let t=0;t<e*2;t++)r.push(0,0,n,...i(t+1),...i(t));let a=new C;return a.setAttribute(`position`,new d(r,3)),a.computeVertexNormals(),a}function Tr(e,t,n,r,a){let o=V(202612),s=new i({color:new E(1,.53,.17)}),l=new P({color:`#ffd699`,side:2,flatShading:!0,emissive:`#ff9d38`}),u=new P({color:`#594332`,roughness:.48,metalness:.4}),d=t.group.children.find(e=>e.isInstancedMesh&&e.material.map),f=t.group.children.find(e=>{var t;return((t=e.geometry)==null?void 0:t.type)===`ExtrudeGeometry`});f.visible=!1;let m=xr(t.group,wr(5,.49,.44),l,0,15.46,0);m.rotation.y=-.27,xr(t.group,new b(.053,.132,1.64,12),Sr,0,14.4,0);for(let e of[t.group,n,r.group]){let t=e.children.find(e=>e.isInstancedMesh&&e.material.map);t.material.emissiveMap=t.material.map,t.material.emissive.setRGB(.32,.56,.42),t.material.alphaTest=.31}d.castShadow=!0;let h=xn(12,10,.79);h.position.y=.01,t.group.add(h);for(let e of t.group.children.filter(e=>e.isGroup)){let t=e.children[0].geometry.parameters.width,n=xn(t*1.94,t*1.75,.79);n.position.set(-.09,.014,-.04),e.add(n)}let g=new y(new b(.074,.091,.086,10),Sr,t.group.children.find(e=>e.isInstancedMesh&&e.material.isMeshPhysicalMaterial).count),_=new re;for(let e of t.group.children.filter(e=>e.isInstancedMesh&&e!==d)){let n=e.material.isMeshBasicMaterial,r=t.group.children.find(e=>e.isPoints).geometry.attributes.aH;for(let t=0;t<e.count;t++){if(e.getMatrixAt(t,_.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),n)_.position.x*=1.13,_.position.z*=1.13,r.setXYZ(t,_.position.x,_.position.y,_.position.z);else{let n=Math.sqrt((t+2.8)/(e.count+3)),r=14.93-n*12.73,i=2.399963*t+(o()-.5)*.31,a=(5*((15.5-r)/13.3)**.92+.25)*(.98+(o()-.5)*.11);_.position.set(a*Math.cos(i),r,a*Math.sin(i));let s=(.162+.105*o())*(.84+.44*n);_.scale.setScalar(1),_.position.y+=s,_.updateMatrix(),g.setMatrixAt(t,_.matrix),_.position.y-=s,_.scale.setScalar(s);let c=new E([`#d72f2d`,`#ffcd57`,`#fff1cb`,`#ba1231`,`#ce821e`,`#b42232`][t%6]);e.setColorAt(t,c)}_.updateMatrix(),e.setMatrixAt(t,_.matrix)}n||(e.material.metalness=.56,e.material.roughness=.26)}t.group.add(g);let v=r.group.children.find(e=>e.isInstancedMesh&&e.material.map),x=new y(v.geometry,v.material,v.count*3);for(let e=0;e<x.count;e++)v.getMatrixAt(e%v.count,_.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.rotateZ((o()-.5)*1.8),_.rotateX(o()*3.14),_.position.y+=(o()-.5)*.43,_.position.z-=o()*.32,_.scale.z*=1.55,_.scale.x*=1.32,_.updateMatrix(),x.setMatrixAt(e,_.matrix);r.group.add(x);let S=new p;S.position.set(0,0,a.back+.57),e.add(S);let C=new T([[-8.1,17.1],[-5.2,15.88],[-2.8,15.65],[1.3,17.35],[4.4,16.58],[7.35,17.3]].map(([e,t])=>new B(e,t,.04*Math.sin(e))));xr(S,new c(C,100,.021,5),u,0,0,0);let w=new y(new z(.087,8,6),s,32);for(let e=0;e<32;e++)_.position.copy(C.getPointAt((e+.5)/32)),_.scale.setScalar(.75+.55*o()),_.updateMatrix(),w.setMatrixAt(e,_.matrix);S.add(w);let D=wr(7,.43,.41);for(let[e,t,n]of[[.15,1.1,.49],[.29,2.1,.81],[.46,1.14,.48],[.67,2.52,.94],[.85,1.36,.57]]){let r=C.getPointAt(e);xr(S,new b(.012,.012,t,5),Sr,r.x,r.y-t/2,r.z);let i=xr(S,D,l,r.x,r.y-t-n*.82,r.z);i.rotation.y=(o()-.5)*1.25,i.scale.setScalar(n)}return{update(e,t){l.emissiveIntensity=.05+t*(.73+.08*Math.sin(e*1.3)),s.color.setRGB(1,.52,.15).multiplyScalar(.25+4.5*t)}}}function Er(e,t,n){let r=new be({defines:n?{PRINTING:1,TAPS:32}:{TAPS:16},uniforms:{tDiffuse:{value:null},tDepth:{value:null},size:{value:new m},clip:{value:new m(e.near,e.far)},focalPx:{value:500},focus:{value:0},macro:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D tDiffuse, tDepth;
      uniform vec2 size, clip;
      uniform float focalPx, focus, macro;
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
        // Use a tile-periodic dither. Changing the azimuth removes flat
        // bands of occlusion around the very thin stamens and rose petals.
        vec2 pixel = mod(floor(gl_FragCoord.xy), 32.0);
        float phase = fract(dot(pixel, vec2(0.75487766,0.56984029))) * 3.14159265;
        vec2 dir = vec2(cos(phase), sin(phase));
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
        col *= exp(-0.109 * occ);
        // Focusing on the table leaves the near field sharp. Gather the room's
        // highlights in a disk in HDR, rejecting samples from the foreground.
        float onset = mix(14.5, 4.5, macro);
        float blur = focus * smoothstep(onset, mix(33.0, 10.0, macro), z) * focalPx * 0.004;
        #ifndef PRINTING
          blur = min(blur, 7.);
        #endif
        if (blur > 0.45) {
          // A print's blur disk can span dozens of pixels. Integrate small
          // footprints instead of replicating sharp highlights at every tap.
          float lod = max(0., log2(blur * 0.42));
          vec3 sum = textureLod(tDiffuse, vUv, lod).rgb;
          float n = 1.0;
          for (int i = 0; i < TAPS; ++i) {
            dir = mat2(-0.73737, 0.67549, -0.67549, -0.73737) * dir;
            vec2 q = vUv + (dir / size) * sqrt((float(i) + 0.5) / float(TAPS)) * blur;
            float w = smoothstep(onset - 0.4, onset + mix(5.5,1.3,macro), distanceAt(q));
            sum += min(textureLod(tDiffuse, q, lod).rgb, vec3(10.0)) * w;
            n += w;
          }
          col = mix(col, sum / n, smoothstep(0.45, 1.0, blur));
        }
        gl_FragColor = vec4(col, 1.);
      }
    `});return r.uniforms.tDepth.value=t,r.setSize=(e,t)=>r.uniforms.size.value.set(e,t),r}function Dr(e){let t=V(241226),n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=(e,t)=>e.map(e=>e*t),u=(e,t,a=0)=>(n.push(...e),r.push(...t),i.push(a),i.length-1),d=(e,t,n,r)=>{a.push(e,t,n),r!==void 0&&a.push(e,n,r)},p=(e,t,n)=>[t*Math.sin(e),n,-t*Math.cos(e)],m=[.18,.31,.53],h=(e,t)=>-25+2.2*Math.sin(e*.039+t*.072)+1.6*Math.cos(e*.13-t*.025);for(let e=0;e<19;e++)for(let n=0;n<113;n++){let r=p(-1.5+1.6*n/112,88+e*16,0);r[1]=h(r[0],r[2]);let i=u(r,l(m,.49+.07*(r[1]+25)+t()*.08));n&&e&&d(i,i-1,i-1-113,i-113)}function g(e,n,r,i,a){let[f,,g]=p(e,n,0);o.push([f,g,18*i]);let y=h(f,g)-1.3,b=Math.sin(e+r)*i,x=Math.cos(e+r)*i,S=(e,t,n,r,a)=>u([f+e*x-n*b,y+t*i,g+e*b+n*x],r,a),C=(t,n,r,a,o,l)=>{for(let[u,d]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])s.push(f+(t+u*a)*x-r*b,y+(n+d*o)*i,g+(t+u*a)*b+r*x),c.push(u,d,l,e*113)},w=(e,t,n,r,i)=>d(...[e,t,n,r].map(e=>S(...e,i))),T=(e,t,n,r,i,a,o=0)=>d(S(e-r,t,n,a,o),S(e+r,t,n,a,o),S(e+r,t+i,n,a,o*.65),S(e-r,t+i,n,a,o*.65)),E=[.014,.018,.034],D=[.105,.136,.19];T(0,-4,10,11,18,a),d(S(-11,14,10,a),S(11,14,10,a),S(0,23,10,E));for(let e=0;e<13;e++)T(0,1+e,10.06,11,.11,E);for(let e of[-1,1]){let n=11*e,r=13*e;w([n,-4,-10],[n,14,-10],[n,14,10],[n,-4,10],l(a,.56)),w([0,24,12],[0,24,-12],[r,13,-12],[r,13,12],E),w([0,24,12],[r,13,12],[r,12,12],[0,23,12],E);let i=l(m,e>0?.54:1.12);w([0,25.4,12],[0,25.4,-12],[r,14,-12],[r,14,12],i),w([r,14,12],[r,14,-12],[r,13,-12],[r,13,12],l(i,.6));for(let e=0;e<16;e++){let n=e/16,i=(e+1)/16,a=24-n*11-.45*t();w([r*n,a,12],[r*i,a-.7,12],[r*i,25.4-i*11.4,12],[r*n,25.4-n*11.4,12],m)}T(n*.96,0,10.14,.38,13,E);for(let t of[-5,3]){let r=n+e*.1;w([r,5,t-2],[r,9,t-2],[r,9,t+2],[r,5,t+2],D);for(let r of[-1.6,.15]){let i=n+e*.2,a=t>0?1.1:-1;d(S(i,5.4,t+r,E,a),S(i,8.7,t+r,E,a),S(i,8.7,t+r+1.45,E,a),S(i,5.4,t+r+1.45,E,a))}}}let O=(e,t,n,r)=>{T(e,t-.45,10.18,n+.43,n*2.4+.9,D),T(e,t,10.24,n,n*2.4,E,r),T(e,t,10.32,.11,n*2.4,E),T(e,t+1.42*n,10.32,n,.2,E),T(e,t-.6,10.45,n+.55,.57,m),C(e,t-n*3,10.6,4*n,8.4*n,r)};O(-6.3,5,2,t()<.45&&a!==_?-1.65:1.55),O(6.3,5,2,1.2+t()*.85),O(0,15,1.35,a===v?.85:-1.25),T(0,0,10.16,2.2,9.5,E),T(0,5.2,10.2,1.25,3,a,.87),T(0,9,10.58,3.2,.85,m),T(6.5,17,-2,1.7,10,a),w([4.8,17,-2],[4.8,27,-2],[4.8,27,-5],[4.8,17,-5],E),w([8.2,17,-2],[8.2,27,-2],[8.2,27,-5],[8.2,17,-5],E),T(6.5,26.4,-1.8,2.1,.75,m),C(6.5,27.1,-3,18,19+6*Math.sin(e*5),0)}let _=[.085,.043,.043],v=[.023,.055,.091],y=[.021,.05,.054];g(-.219,253,-.5,1.02,_),g(-.319,341,.56,1.15,v),g(-.385,230,-.21,.85,y),g(-.762,274,.75,1.17,v),g(-.65,328,-.55,1.08,_),g(-.55,263,.46,1.2,y),g(-.931,336,.4,1.1,v),g(-1.082,243,-.74,.98,_);function b(e,n,r,i){let[a,,s]=p(e,n,0);if(o.some(([e,t,n])=>Math.hypot(a-e,s-t)<n))return;let c=h(a,s)-1,f=[.006,.015,.024],g=(e,t,n,i,o=0)=>u([a+t*Math.cos(e),c+n*r,s+t*Math.sin(e)],i,3+o),_=(.13+t()*.13)*r;d(g(0,.43,-.1,f),g(Math.PI,.43,-.1,f),g(0,0,1,f));for(let e=0;e<i;e++){let n=1-.8*e/i,r=g(0,0,n,f),a=t()*6.28;for(let e=0;e<8;e++){let i=a+(e+t()*.4)*Math.PI/4,o=(.17+(1-n)*1.06)*_*(.7+t()*.59),s=n-(.043+.071*t())*(1.45-n*.5),c=g(i-.59,o*.68,s,f,1),u=g(i+.59,o*.68,s+.013,f,1),p=g(i,o,s-.016,f,1);if(d(r,c,p,u),t()<.25)continue;let h=l(m,(.73-.28*Math.cos(i))*(.4+t()*.6)),v=g(i,o*.74,s+.032,h,.47);d(r,c,v),d(r,v,u),d(c,v,p),d(u,v,p)}}}for(let e=0;e<42;e++)b(-1.25+e*.029+t()*.015,322+t()*38,19+t()*18,6);for(let[e,t,n]of[[-.144,165,42],[-.169,135,23],[-.274,210,40],[-.295,174,28],[-.369,157,51],[-.408,185,42],[-.479,134,43],[-.587,146,50],[-.616,187,39],[-.705,224,52],[-.721,163,27],[-.833,162,46],[-.858,187,36],[-.97,185,39],[-1.016,147,55],[-1.154,152,49]])b(e,t,n,16);let x=new C;x.setAttribute(`position`,new N(new Float32Array(n),3)),x.setAttribute(`albedo`,new N(new Float32Array(r),3)),x.setAttribute(`lamp`,new N(new Float32Array(i),1)),x.setIndex(a);let S=new f(x,new A({side:2,uniforms:e,vertexShader:`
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
      }`}));S.name=`Snowbound village`,S.renderOrder=1,S.raycast=()=>{};let w=new C;w.setAttribute(`position`,new N(new Float32Array(s),3)),w.setAttribute(`field`,new N(new Float32Array(c),4));let T=new f(w,new A({uniforms:e,side:2,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      }`}));return T.forceSinglePass=!0,T.raycast=()=>{},S.add(T),S}var Or=`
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
}`,kr=`gl_PointSize = size * uScale / max(0.5, -mv.z);`;function Ar(e,t,n){let r=new p;r.position.copy(e);let i={uTime:{value:0},uK:{value:0},uScale:{value:500}},a=new M(t,n,1,1).translate(0,n/2,0);for(let e=0;e<3;e++){let t=new A({uniforms:{...i,uSeed:{value:e*3.7+1}},vertexShader:`
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform float uTime, uK, uSeed;
        varying vec2 vUv;
        ${Or}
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
        }`,transparent:!0,blending:2,depthWrite:!1,side:2}),n=new f(a,t);n.rotation.y=e*Math.PI/3,n.renderOrder=5,r.add(n)}let o=V(5),s=new Float32Array(280);for(let e=0;e<70;e++)s.set([o(),o(),o(),o()],e*4);let c=new C;c.setAttribute(`position`,new N(new Float32Array(210),3)),c.setAttribute(`aS`,new N(s,4));let l=new S(c,new A({uniforms:i,vertexShader:`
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
        ${kr}
      }`,fragmentShader:`
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vec3(4.0, 1.6, 0.4) * vA * exp(-d * d * 4.0), 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return l.frustumCulled=!1,r.add(l),{group:r,uniforms:i}}function jr(e){let t=e.length,n=new Float32Array(t*3),r=new Float32Array(t);e.forEach((e,t)=>(n.set([e.x,e.y,e.z],t*3),r[t]=t*.618+.13));let i=new C;i.setAttribute(`position`,new N(n,3)),i.setAttribute(`aSeed`,new N(r,1));let a={uTime:{value:0},uK:{value:0},uFlare:{value:0},uMotion:{value:1},uScale:{value:500}},o=new S(i,new A({uniforms:a,vertexShader:`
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
        ${kr}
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
      }`,transparent:!0,blending:2,depthWrite:!1}));return o.frustumCulled=!1,o.renderOrder=6,{points:o,uniforms:a}}function Mr(e,t){let n={uTime:{value:0},uLit:{value:0},uTap:{value:-1e3},uMoon:{value:t.clone().normalize()},uC:{value:e.clone()}},r=new f(new z(390,48,24),new A({uniforms:n,side:1,depthWrite:!1,vertexShader:`
      varying vec3 vW;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
      uniform float uTime, uLit, uTap;
      uniform vec3 uMoon, uC;
      varying vec3 vW;
      ${Or}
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
      }`}));return r.position.copy(e),r.renderOrder=1,r.add(Dr(n)),{mesh:r,uniforms:n}}function Nr(e,t,n,r,i){let a=V(17),o=new Float32Array(3600);for(let r=0;r<900;r++)o.set([(a()-.5)*e,a()*t,-1.5-a()*n,a()],r*4);let s=new C;s.setAttribute(`position`,new N(new Float32Array(2700),3)),s.setAttribute(`aS`,new N(o,4));let c=new S(s,new A({uniforms:i,vertexShader:`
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
        ${kr}
        vA = (0.29 + 0.39 * aS.w) * min(1.0, gl_PointSize * 0.56);
        gl_PointSize = max(gl_PointSize, 1.6);
      }`,fragmentShader:`
      varying float vA;
      void main() {
        vec2 q = (gl_PointCoord - 0.5) * vec2(2.15, 1.83);
        float a = exp(-dot(q,q)*3.25);
        gl_FragColor = vec4(vec3(0.72, 0.81, 1.0) * vA * a, 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return c.frustumCulled=!1,c}function Pr(e,t,n,r,i){let a=V(Math.round(e.x*13+e.z*7)+3),o=new Float32Array(r*4);for(let e=0;e<r;e++)o.set([(a()-.5)*t,(a()-.5)*t,a(),a()],e*4);let s=new C;s.setAttribute(`position`,new N(new Float32Array(r*3),3)),s.setAttribute(`aS`,new N(o,4));let c=new S(s,new A({uniforms:{...i,uAt:{value:e.clone()}},vertexShader:`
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
        ${kr}
      }`,fragmentShader:`
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vec3(1.0, 0.92, 0.82) * vA * exp(-d * d * 3.0), 1.0);
      }`,transparent:!0,blending:2,depthWrite:!1}));return c.frustumCulled=!1,c}var Fr=new B(-.318,.105,-1).normalize(),Ir=[[`Liebe Sila, höre zu,`,`ein herzensguter Mensch bist du,`,`Das sagt man dir nicht jeden Tag,`,`Und trotzdem für andre da.`],[`Du liest die Bücher Seit’ für Seit’,`,`doch Filme? Lücken weit und breit,`,`Und Süßkartoffeln, goldbraun und frisch,`,`kommen als Pommes auf den Tisch.`],[`Dein Bett ist voll mit Kuscheltieren,`,`die jeden freien Platz blockieren,`,`Doch Liebling deiner Kuschelgala,`,`bleibt nur einer, dein Koala.`],[`Mit Mathe, da hapert’s,`,`und manche Rechnung fängst du zweimal an.`,`Doch Geld gibst du gern aus…`],[`Und klopft der Grinch an deine Tür,`,`klaut er dir nichts, er bleibt bei dir,`,`Sein Herz, sonst viel zu eng und klein,`,`wächst neben dir ganz von allein.`],[`Drum sag ich’s heut mal ohne Scherz,`,`Ich dank dir für dein großes Herz,`,`Was du so tust, ich staune jedes Mal,`,`Du bist als Mensch einfach genial.`,`O Sila, bleib so, wie du bist,`,`weil’s mit dir einfach schöner ist.`]],Lr=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]);function Rr(e,t,n,r,i,a){let o=``;for(let s=0;s<i*2;s++){let c=s/(i*2)*Math.PI*2,l=s%2?1+a:1;o+=`${s?`L`:`M`}${(e+Math.cos(c)*n*l).toFixed(1)} ${(t+Math.sin(c)*r*l).toFixed(1)}`}return`${o}Z`}var zr=`<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
  <path d="${Rr(50,62,31,29,22,.09)}" fill="#6fae2f"/>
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
</svg>`;function Br(e,{name:t=`Sila`,onOpen:n=null,onClose:r=null}={}){let i=document.createElement(`button`);i.type=`button`,i.className=`ax-env`,i.setAttribute(`aria-label`,`Ein Brief für ${t} — öffnen`);let a=document.createElement(`div`);a.className=`ax-letter`,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-hidden`,`true`),a.setAttribute(`aria-label`,`Ein Brief für ${t}`);let o=0,s=Ir.map(e=>`<p class="ax-st">${e.map(e=>`<span class="ax-ln" style="--i:${o++}">${Lr(e)}</span>`).join(``)}</p>`).join(``);a.innerHTML=`
    <div class="ax-paper">
      <button class="ax-close" type="button" aria-label="Brief schließen">×</button>
      <h2 class="ax-to">Für ${Lr(t)}<span class="ax-grump">${zr}</span></h2>
      ${s}
    </div>`,e.append(i,a);let c=a.querySelector(`.ax-close`);c.tabIndex=-1;let l=()=>{i.classList.contains(`is-open`)||(i.classList.add(`is-open`),setTimeout(()=>{i.classList.contains(`is-open`)&&(a.removeAttribute(`aria-hidden`),a.classList.add(`on`),c.tabIndex=0,c.focus({preventScroll:!0}),a.querySelector(`.ax-paper`).scrollTop=0,n==null||n())},matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:650))},u=()=>{a.classList.remove(`on`),i.classList.remove(`is-open`),i.focus({preventScroll:!0}),c.tabIndex=-1,a.setAttribute(`aria-hidden`,`true`),r==null||r()};return i.addEventListener(`click`,l),a.addEventListener(`click`,e=>{(e.target===a||e.target.closest(`.ax-close`))&&u()}),addEventListener(`keydown`,e=>{i.classList.contains(`is-open`)&&(e.key===`Escape`&&(e.preventDefault(),u()),e.key===`Tab`&&a.classList.contains(`on`)&&(e.preventDefault(),c.focus({preventScroll:!0})))}),{env:i,show(e){i.classList.toggle(`on`,e)},get isOpen(){return a.classList.contains(`on`)},get envelopeOpen(){return i.classList.contains(`is-open`)},open:l,close:u}}function Vr(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=new ce(n);return r.colorSpace=ae,r.anisotropy=8,{map:r,g:n.getContext(`2d`)}}function Hr(e,t,n,r){e.save(),e.translate(t,n),e.rotate(t*.1),e.lineWidth=Math.max(1.45,.07*r),e.beginPath();for(let t=0;t<6;t++){e.moveTo(0,0),e.lineTo(0,r);for(let t of[-1,1])e.moveTo(0,r*.52),e.lineTo(t*.24*r,r*.75);e.rotate(Math.PI/3)}e.stroke(),e.restore()}function Ur(e,t,n,r){let i=V(1225),a=e=>{let{map:t,g:n}=Vr(1024,704),r=n.createLinearGradient(0,0,160,704);r.addColorStop(0,e?`#286455`:`#103a32`),r.addColorStop(1,e?`#0c3f35`:`#225847`),n.fillStyle=r,n.fillRect(0,0,1024,704);for(let e=0;e<36e3;e++)n.fillStyle=e%2?`#f5edb51b`:`#0b180b33`,n.fillRect(1024*i(),704*i(),.55+i()*3,.8+i());n.strokeStyle=`#d9ac6290`,n.lineWidth=2,n.strokeRect(16,16,992,672),e||(n.lineWidth=5,n.strokeStyle=`#071d17a0`,n.beginPath(),n.moveTo(0,704),n.lineTo(512,265),n.lineTo(1024,704),n.stroke());for(let t=0;t<7;t++)for(let r=0;r<10;r++){let a=r*99+51+t%2*52,o=55+96*t;e&&Math.abs(a-512)>(640-o)*.68||(n.strokeStyle=i()>.69?`#f8d980df`:`#b6d2adaa`,Hr(n,a+21*(i()-.5),o+18*(i()-.5),6+13*i()))}if(e)for(let[e,t]of[[0,512],[1024,-512]]){let r=(t,r,i,a,o=[])=>{n.strokeStyle=i,n.lineWidth=a,n.setLineDash(o),n.beginPath(),n.moveTo(e+t,r),n.lineTo(512+t,704+r),n.stroke()};r(0,0,`#deb967`,50),r(0,0,`#f8eaca`,42),r(0,0,`#b6282b`,42,[34,34]),r(Math.sign(t)*38,0,`#f1cc86`,3,[7,6])}return new se({map:t,roughness:.87,sheen:.23,sheenColor:`#c7c594`,side:2})},o=new f(new M(n,r).rotateX(-Math.PI/2),a(!1));o.position.y=.026,o.receiveShadow=!0,e.add(o);let s=new p;s.position.set(0,.02,r*.72),t.add(s);let c=new P({color:`#a71426`,roughness:.41}),l=new P({color:`#ffc975`,roughness:.28,metalness:.69}),u=new b(.302,.31,.046,80),d=u.attributes.position;for(let e=0;e<d.count;e++){let t=d.getX(e),n=d.getZ(e),r=Math.atan2(t,n),i=1+.017*Math.sin(7*r)+.023*Math.cos(4*r+.4)+.014*Math.cos(13*r);d.setXYZ(e,t*i,d.getY(e),n*i)}u.computeVertexNormals(),s.add(new f(u,c));let m=new f(new _(.255,.021,12,72).rotateX(-Math.PI/2),l);m.position.y=.03,s.add(m);let{map:h,g}=Vr(384,384);g.fillStyle=`#fbe5b9`,g.fillRect(0,0,384,384);let v=new Image;v.onload=()=>{g.drawImage(v,8,7,368,368),h.needsUpdate=!0},v.src=`data:image/svg+xml;charset=utf-8,`+encodeURIComponent(zr.replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" width="384" height="384" `));let y=new f(new I(.249,64).rotateX(-Math.PI/2),new P({map:h,roughness:.53}));return y.position.y=.027,s.add(y),a(!0)}var Wr={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new m(1,1)},uGrain:{value:.008},uFrame:{value:[0,0,1,1]}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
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
    }`},Gr=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};async function Kr(n=new URLSearchParams(location.search),i){var a;document.documentElement.classList.add(`art`);let o=document.getElementById(`app`),c=document.createElement(`div`);c.className=`ax-logo`,c.innerHTML=`LILY<span>.exe</span>`;let d=document.createElement(`div`);d.className=`ax-wait`,d.setAttribute(`role`,`status`),d.setAttribute(`aria-label`,`Lädt`),o.append(c,d);let _=(n.get(`to`)||`Sila`).trim().slice(0,24)||`Sila`,v=matchMedia(`(prefers-reduced-motion: reduce)`).matches||n.get(`motion`)===`reduce`,y=n.has(`capture`),b=y&&n.has(`print`),S=(e,t)=>n.has(e)?Number(n.get(e)):t,C=matchMedia(`(pointer: coarse)`).matches,w=document.getElementById(`stage`),T=new e({canvas:w,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1});if(!T.capabilities.isWebGL2)throw Error(`WebGL2 required`);let D=Math.min(window.devicePixelRatio||1,C?2:1.75),O=Math.min(D,1),k=D;T.setPixelRatio(k),T.outputColorSpace=ae,T.toneMapping=4,T.toneMappingExposure=S(`expo`,1),T.shadowMap.enabled=!0,T.shadowMap.type=1,T.shadowMap.autoUpdate=!1;let A=new ee;A.background=new E(131850);{let e=new t(T);try{let t=await new r().loadAsync(i||`./bloom/env/christmas_photo_studio_01_512.hdr`);A.environment=e.fromEquirectangular(t).texture,t.dispose()}catch(e){console.warn(`[art] env`,e)}e.dispose(),A.environmentIntensity=S(`envk`,.135)}let M=new oe(60,1,.3,420),N=-2.15,P=-6.65,F={x0:-25,x1:25,floor:P,ceil:20.35,back:-27.5,front:32,rail:9},ne=(e,t,n)=>new B(F.x1-n,t,e),I={floor:P,ceil:F.ceil,front:F.front,back:F.back,x0:F.x0,x1:F.x1,couch:{x:0,z:11.8,yaw:Math.PI},table:{x:0,z:0},kommode:{x:0,z:F.back+2.55},lamp:{x:22,z:-17},door:[-13,-2,15.35],kitchen:{x0:-18,x1:8,back:-22,pot:[-13.51,-9.8],lamp:[-6.6,13.15,-8.8]},hearth:{x:14.5,z:F.back,s:5,hh:1,w:7,d:3,open:1.02,openH:1.72,mantel:2.55},windows:[{wall:`back`,c:-13.5,sill:2.3499999999999996,hw:5,top:15.35},{wall:`left`,c:-9,sill:2.3499999999999996,hw:5,top:15.35}],sconce:[-6.9,6.9,11.35,F.back+.8]},re={value:0},ie=yt({...F,windows:I.windows,door:I.door,rug:[0,2,12.5,8.5],skin:[I.hearth.x,F.back+12.5,4.2,.35]});A.add(ie.group);let R=Sn(I,re);for(let e of[`couch`,`table`,`kommode`,`lamp`,`sconces`,`hearth`,`windows`,`door`,`kitchen`])A.add(R[e]);let se=R.table.userData.gift,ce=R.kitchen.userData.mixer,{switchPlate:le}=In(A,I),de=nt({floor:P,reduced:v});A.add(de.group);let fe=Mr(new B(0,11.35,22),Fr);fe.mesh.renderOrder=1,A.add(fe.mesh);let z={uTime:re,uGust:{value:0},uDrift:{value:0},uScale:{value:500},uMotion:{value:+!v}};for(let e of I.windows){let t=new p;e.wall===`left`?(t.position.set(F.x0,0,e.c),t.rotation.y=Math.PI/2):t.position.set(e.c,0,F.back),t.add(Nr(e.hw*2+10,32,22,-8.65,z)),A.add(t)}let me=yr({x:0,z:0,H:15.5,R:5,seed:5,tier:C?`low`:`mid`}),V=1.36;me.group.position.set(-15.67,P,-18.14),me.group.scale.set(V*.928,V,V*.928),me.group.rotation.y=.6,A.add(me.group);let he=R.hearthAt,ge=br({r:1.2,seed:9});ge.position.set(he.chimney.x,he.chimney.y,he.chimney.z+.35),ge.scale.setScalar(2.1),A.add(ge);let _e=he.mantel.z+1.15,ve=he.mantel.y+.25,ye=I.hearth.w+.3,xe=vr([[-ye-.2,ve-3.2,_e-.4],[-ye,ve,_e],[-ye/2,ve-1.1,_e+.25],[0,ve-.05,_e],[ye/2,ve-1.1,_e+.25],[ye,ve,_e],[ye+.2,ve-3.2,_e-.4]].map(([e,t,n])=>new B(he.mantel.x+e,t,n)),{thick:1.14,bulbs:29,seed:4});A.add(xe.group);let Se=Tr(A,me,ge,xe,F),Te=Ar(he.flames,5.4,4.6);A.add(Te.group);let De=jr(R.flames);De.uniforms.uMotion.value=+!v,A.add(De.points);let ke={uTime:re,uScale:z.uScale,uMotion:z.uMotion};A.add(Pr(R.cocoaTop,.32,3.2,26,ke)),A.add(Pr(ne(I.kitchen.pot[0],4.3100000000000005,I.kitchen.pot[1]),.9,7,34,ke));let Ae=Cr(A,N),je=lr(Ae,v),H=(()=>{let e=2.6,t=1.8,n=new p,r=new p,i=dt(`felt`,[.016,.097,.053]),a=new f(new L(e,.05,t),i);a.position.set(0,.025,-.9);let o=new x().moveTo(-1.3,0).lineTo(e/2,0).lineTo(0,-1.692).lineTo(-1.3,0),s=new ue(o),c=s.attributes.uv,l=s.attributes.position;for(let n=0;n<c.count;n++)c.setXY(n,(l.getX(n)+e/2)/e,1+l.getY(n)/(t*.94));s.rotateX(-Math.PI/2);let u=new p,d=Ur(a,u,e,t);u.position.set(0,.065,-1.8);let m=new f(s,d);u.add(m);let h=new f(new L(e*.9,.02,t*.85),dt(`trim`,[.85,.8,.68]));h.position.set(0,.03,-.9),r.add(a,u,h);for(let e of[a,m,h])e.castShadow=!0,e.receiveShadow=!0;n.add(r),n.position.set(I.table.x+3.45,-2.138,I.table.z+2.75),n.rotation.y=-.1,r.rotation.x=Math.PI/2-.6;let g=xn(3.2,.48,.67);return g.position.z=-.08,n.add(g),{group:n,flap:u,paper:h,open:0,corners:[new B(-1.3,0,0),new B(e/2,0,0),new B(-1.3,0,-1.8),new B(e/2,0,-1.8)],lean:r}})();A.add(H.group);let Ne=S(`lk`,1),Pe=S(`key`,218),U={fire:new j(0xff8a3a,0,0,2),lamp:new j(0xffcf9a,0,0,2),sconceL:new j(0xffc98f,0,0,2),sconceR:new j(0xffc98f,0,0,2),tree:new j(0xffb870,0,0,2),tv:new j(0xffffff,0,0,2),candle:new j(0xffaa52,0,8,2),candleR:new j(0xffaf55,0,8,2),key:new h(0xfff0d7,0,31,.68,.95,2),kitchen:new h(0xffdeb6,0,0,1.16,.67,2),kitchenFill:new j(0xffe6c6,0,16,2),moon:new s(9086207,0)};U.fire.position.copy(he.fire).add(new B(0,.8,I.hearth.d-.6)),U.lamp.position.set(I.lamp.x,8.65,I.lamp.z),U.sconceL.position.copy(R.sconceAt[0]),U.sconceR.position.copy(R.sconceAt[1]),U.tree.position.set(-12,3.3499999999999996,-12.4),U.tv.position.set(I.kommode.x,5.1,I.kommode.z+3),U.candle.position.set(-4.9,-1.43,-1.96),U.candleR.position.set(2.4,-1.43,-1.86),U.key.position.set(-5.4,10.049999999999999,5.2),U.key.target.position.set(0,N,-.15),A.add(U.key.target),U.kitchen.position.copy(ne(I.kitchen.lamp[0],I.kitchen.lamp[1]-.4,I.kitchen.lamp[2])),U.kitchen.target.position.copy(ne(-10.9,-.6500000000000004,-11.2)),U.kitchenFill.position.copy(ne(-4.3,5.969999999999999,-5.73)),A.add(U.kitchen.target);let Fe=new B(-6,P,-8);U.moon.position.copy(Fe).addScaledVector(new B(-.45,.62,-.65).normalize(),90),U.moon.target.position.copy(Fe),A.add(U.moon.target);let Ie=(e,t,n,r,i=-6e-4,a=.06)=>{e.castShadow=!0,e.shadow.mapSize.set(t,t),e.shadow.camera.near=n,e.shadow.camera.far=r,e.shadow.bias=i,e.shadow.normalBias=a,e.shadow.radius=4};Ie(U.fire,C?512:1024,.5,90,-.002,.05),Ie(U.moon,C?1024:2048,10,200,-4e-4,.08),Object.assign(U.moon.shadow.camera,{left:-45,right:45,top:45,bottom:-45}),Ie(U.key,C?512:1024,4,24,-7e-4,.018),U.key.shadow.radius=3,Ie(U.kitchen,512,1,70,-.001,.05);for(let e of Object.values(U))A.add(e);let W={ch:2,lamp:0,lampOn:1,sconce:0,sconceOn:1,kitchen:0,kitchenOn:1,puff:-1e3,fireK:0,candleK:0,gust:0,stir:0,snow:0,lit:0,last:null},Le=[[0,0,0],[1,.45,.15],[.35,.45,.9],[.7,.7,.72]],G=new Ce(T,new l(2,2,{type:pe,samples:4}));G.renderTarget1.samples=0,G.renderTarget1.depthBuffer=!1,G.renderTarget2.depthTexture=new g(2,2),b&&(G.renderTarget2.texture.generateMipmaps=!0,G.renderTarget2.texture.minFilter=u),G.addPass(new we(A,M));let Re=Er(M,G.renderTarget2.depthTexture,b);G.addPass(Re);let ze=new Ee(new m(2,2),S(`bloom`,.28),.27,S(`bth`,1.25)),Be=ze.materialHighPassFilter;Be.fragmentShader=Be.fragmentShader.replace(`vec4 texel = texture2D( tDiffuse, vUv );`,`vec4 texel = texture2D( tDiffuse, vUv );
      if ( any( isnan( texel.rgb ) ) || any( isinf( texel.rgb ) ) ) texel.rgb = vec3( 0.0 );
      texel.rgb *= min( 1.0, 12.0 / max( 1e-4, max( texel.r, max( texel.g, texel.b ) ) ) );`),Be.fragmentShader.includes(`isinf`)||console.warn(`[art] bloom clamp hook not found (three changed?)`);let Ve=ze.setSize.bind(ze);b||(ze.setSize=(e,t)=>Ve(Math.max(2,e>>1),Math.max(2,t>>1))),G.addPass(ze),G.addPass(new Oe);let He=new be(Wr);He.uniforms.uGrain.value=S(`grain`,.008),He.needsSwap=!1,G.addPass(He);let Ue=Br(o,{name:_}),We=1,Ge=1,K={base:new B,pitch:0,look:{yaw:0,pitch:0,ty:0,tp:0,idle:0,max:.4}},Ke=[`room`,`table`,`flowers`,`kitchen`,`train`,`gift`,`ride`,`macro`],qe=Ke.includes(n.get(`view`))?n.get(`view`):`room`,Je=Object.fromEntries(Ke.map(e=>[e,Number(qe===e)])),Ye=new B(-.4,2.43,1.2),Xe=Ye.clone(),Ze=Me(o,et),Qe=()=>Ze(qe,{gift:se,railway:de,mixer:ce,live:W,reduced:v}),$e=e=>{if(Ke.includes(e)){if(e===`ride`||qe===`ride`){var t;for(let t of Ke)Je[t]=Number(t===e);K.look.yaw=K.look.pitch=0,v||(t=w.animate)==null||t.call(w,[{filter:`brightness(.52)`},{filter:`none`}],{duration:420})}qe=e,K.look.ty=K.look.tp=0,Qe()}};function et(e){if(!Ue.envelopeOpen){switch(e){case`back`:return $e(qe===`macro`?`flowers`:qe===`ride`?`train`:`room`);case`lamp`:W.kitchenOn=1-W.kitchenOn;break;case`rail`:de.toggle();break;case`mix`:ce.toggle();break;case`ride`:return de.running||de.toggle(),$e(`ride`);case`chime`:return se.toggle(),$e(se.open?`gift`:`table`);case`letter`:Ue.open();return;case`bloom`:W.gust=1,je.bloom(re.value);break;case`macro`:return Xe.copy(Ye),$e(`macro`);case`flowers`:return et(`bloom`),$e(`flowers`);default:return $e(e)}Qe()}}Qe();let tt=e=>{let t=e/(2*Math.tan(M.fov*Math.PI/360));Re.uniforms.focalPx.value=t,z.uScale.value=Te.uniforms.uScale.value=De.uniforms.uScale.value=t,me.setPixelRatio(t/420*1.85),xe.setPixelRatio(t/420*1.1)},rt=()=>{let e=document.getElementById(`stage-wrap`)||w.parentElement;We=Math.max(1,e.clientWidth||innerWidth),Ge=Math.max(1,e.clientHeight||innerHeight),T.setSize(We,Ge,!1),G.setPixelRatio(k),G.setSize(We,Ge),M.aspect=We/Ge;let t=1-Gr(.65,1.32,M.aspect);K.base.set(-1.65*(1-t),7.6+t*.6,17.4-t),K.fov=Math.max(58,Math.min(85,Math.atan(.94/M.aspect)*360/Math.PI)),K.nearFov=Math.max(46.5,Math.min(81,Math.atan(.72/M.aspect)*360/Math.PI)),K.pitch=Math.atan2(F.ceil-K.base.y-.65,K.base.z-F.back)-K.fov*Math.PI/360,K.look.max=M.aspect<.8?.8:.45,fe.mesh.position.copy(K.base),fe.uniforms.uC.value.copy(K.base),He.uniforms.uRes.value.set(w.width,w.height)};rt(),addEventListener(`resize`,rt),(a=window.visualViewport)==null||a.addEventListener(`resize`,rt);let it=new te,at=new m,ot=new Map,st=[],ct=(e,...t)=>t.forEach(t=>(ot.set(t,e),st.push(t)));ct(`bouquet`,je.group,Ae),ct(`train`,de.group),ct(`switch`,le),ct(`envelope`,H.group),ct(`window`,R.windows,fe.mesh),ct(`tree`,me.group),ct(`hearth`,R.hearth,Te.group),ct(`garland`,xe.group,ge),ct(`table`,R.table),ot.set(se.group,`gift`),ct(`remote`,R.remote),ct(`tv`,R.kommode),ct(`lamp`,R.lamp),ct(`sconce`,R.sconces),ct(`door`,R.door,R.kitchen),ot.set(ce.group,`mixer`),ct(`couch`,R.couch);let lt=(e,t)=>{it.setFromCamera(at.set(e*2-1,t*2-1),M),it.params.Points.threshold=.2;for(let e of it.intersectObjects([ie.group,...st],!0))if(e.object.visible&&!e.object.isPoints){for(let t=e.object;t;t=t.parent)if(ot.has(t))return{name:ot.get(t),point:e.point};return null}return null},ut=(e,t)=>{var n;return((n=lt(e,t))==null?void 0:n.name)??null},ft=(e,t)=>{let n=w.getBoundingClientRect(),r=lt((e-n.left)/n.width,1-(t-n.top)/n.height);if(!r)return $e(`room`),null;let i=r.name,a=re.value;return W.last=i,i===`gift`&&et(`chime`),i===`table`&&$e(qe===`table`?`room`:`table`),i===`bouquet`?(et(`bloom`),(qe===`flowers`||qe===`macro`)&&r.point.y>.050000000000000266?(Xe.copy(r.point),$e(`macro`)):$e(`flowers`)):i===`envelope`?Ue.env.click():i===`window`?(fe.uniforms.uTap.value=a,W.snow=1,W.lit=1):i===`tree`?me.wave(a):i===`train`?et(`rail`):i===`mixer`?et(`mix`):i===`hearth`?W.stir=1:i===`garland`?xe.wave(r.point,a):i===`table`?W.candleK=1:i===`remote`||i===`tv`?(W.ch=(W.ch+1)%4,R.screen.uCh.value=W.ch,R.screen.uSw.value=a):i===`lamp`?W.lampOn=1-W.lampOn:i===`sconce`?W.sconceOn=1-W.sconceOn:i===`door`&&qe!==`kitchen`?$e(`kitchen`):i===`switch`||i===`door`?et(`lamp`):i===`couch`&&(W.puff=a),i};addEventListener(`keydown`,e=>{Ue.envelopeOpen||e.defaultPrevented||(e.key===`Escape`&&$e(`room`),e.key===`Enter`&&e.target===w&&$e(qe===`room`?`table`:`room`))}),w.tabIndex=0,w.setAttribute(`aria-label`,`Weihnachtszimmer. Mit Eingabe zum Tisch oder zurück, mit Escape zur Übersicht.`);let pt=null;w.addEventListener(`pointerdown`,e=>{e.isPrimary&&(pt={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:e.timeStamp})}),addEventListener(`pointermove`,e=>{if(!pt||!e.isPrimary)return;let t=e.clientX-pt.x,n=e.clientY-pt.y;pt.x=e.clientX,pt.y=e.clientY;let r=M.fov*Math.PI/180/Ge,i=K.look;i.ty=Math.max(-i.max,Math.min(i.max,i.ty+t*r)),i.tp=Math.max(-.16,Math.min(.16,i.tp+n*r)),i.idle=0}),addEventListener(`pointerup`,e=>{let t=pt;pt=null,t&&e.isPrimary&&e.timeStamp-t.t0<400&&Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<12&&ft(e.clientX,e.clientY)}),addEventListener(`pointercancel`,()=>pt=null),T.shadowMap.needsUpdate=!0,T.setRenderTarget(G.renderTarget1);try{await T.compileAsync(A,M)}catch{}T.setRenderTarget(null);let mt=0,ht=!1,gt=!1,_t=new B,vt=U.candleR.position.clone(),q=(e,t=!0)=>{mt+=e;let n=v?mt+8:mt;re.value=n;let r=+!v,i=Math.min(1,e*5),a=Gr(.5,1.6,n),o=Gr(1.1,2.3,n),s=Gr(1.8,3.2,n),c=Gr(2.5,3.6,n),l=Gr(3.3,4.1,n),u=Math.exp(-e*.7);W.stir*=u,W.candleK*=Math.exp(-e*1.2),W.gust*=Math.exp(-e*.55),W.snow*=Math.exp(-e*.5),W.lit*=Math.exp(-e*.35),z.uGust.value=W.snow,z.uDrift.value+=e*2*W.snow*r,fe.uniforms.uLit.value=+(W.lit>.2),fe.uniforms.uTime.value=n,je.update(n,W.gust),de.update(n,e),se.update(n,e,v),ce.update(n,e,v);let d=n*r,f=.82+.1*Math.sin(d*7.3)+.06*Math.sin(d*12.9+1.3)+.05*Math.sin(d*23.1+4);W.fireK=s*(1+.8*W.stir),Te.uniforms.uTime.value=n,Te.uniforms.uK.value=W.fireK,U.fire.intensity=127*Ne*W.fireK*f,R.glow.fire.value.setRGB(1.6,.42,.08).multiplyScalar(W.fireK*(.7+.3*f));let p=.9+.06*Math.sin(d*11)+.04*Math.sin(d*17.3+2);De.uniforms.uTime.value=n,De.uniforms.uK.value=s,De.uniforms.uFlare.value=W.candleK,U.key.intensity=Pe*Ne*(.18+.82*s),U.candleR.intensity=U.candle.intensity=1.55*Ne*s*p*(1+.8*W.candleK),qe===`ride`?(U.candleR.position.lerpVectors(de.engine.position,de.carriage.position,.42).setY(-2.9000000000000004),U.candleR.intensity=10*Ne):U.candleR.position.copy(vt),R.glow.candle.value.setRGB(.5,.25,.08).multiplyScalar(s*p),me.update(n),me.setLights(o),xe.update(n),xe.setLights(o),Se.update(n*r,o),U.tree.intensity=32*Ne*o*(.96+.04*Math.sin(d*2.1)),W.lamp+=(W.lampOn*c-W.lamp)*i,W.sconce+=(W.sconceOn*c-W.sconce)*i,U.lamp.intensity=110*Ne*W.lamp,R.glow.lamp.value.setRGB(1,.72,.42).multiplyScalar(2.2*W.lamp),U.sconceL.intensity=U.sconceR.intensity=22*Ne*W.sconce,R.glow.sconce.value.setRGB(1,.7,.4).multiplyScalar(2.2*W.sconce),W.kitchen+=(W.kitchenOn*a-W.kitchen)*i,U.kitchenFill.intensity=17*Ne*W.kitchen,U.kitchen.intensity=658*Ne*W.kitchen,R.glow.kitchen.value.setRGB(2.3,1.72,1.15).multiplyScalar(W.kitchen);let m=Math.exp(-Math.max(0,n-R.screen.uSw.value)*7),h=Le[W.ch];R.screen.uCh.value=W.ch,R.screen.uTv.value=l,U.tv.color.setRGB(h[0]+.5*m,h[1]+.5*m,h[2]+.5*m),U.tv.intensity=41*Ne*l*(W.ch===1?f:.94+.06*Math.sin(d*3.1))*(W.ch||m?1:0),U.moon.intensity=2.5*Ne;let g=n-W.puff;for(let e of R.couch.userData.pillows)e.position.y=e.userData.y+(g<2?.35*Math.sin(g*(12+e.userData.y))*Math.exp(-g*3.5)*r:0);!ht&&n>4.6&&(ht=!0,Ue.show(!0)),H.open+=(+!!Ue.envelopeOpen-H.open)*Math.min(1,e*(v?30:6)),H.flap.rotation.x=-2.5*H.open,H.paper.position.z=-.9-.7*H.open,H.paper.position.y=.03+.25*H.open,!gt&&n>5.2&&(gt=!0,v||(me.wave(n),xe.wave(_t.copy(he.mantel),n+1.2)));{let t=v?1:1-(1-Math.min(1,mt/6.5))**3,n=K.look;if(!pt&&(n.idle+=e,n.idle>5)){let t=Math.min(1,e*.6);n.ty-=n.ty*t,n.tp-=n.tp*t}n.yaw+=(n.ty-n.yaw)*Math.min(1,e*8),n.pitch+=(n.tp-n.pitch)*Math.min(1,e*8);let i=mt*r,a=1-Gr(.52,.83,M.aspect),o=v?1:1-Math.exp(-e*(qe===`kitchen`||qe===`train`?2.45:3.4)),s=de.carriage.position,c=de.engine.position,l=Math.atan2(s.x-c.x,s.z-c.z),u={room:[K.base.x,K.base.y,K.base.z,K.pitch,K.base.x/24,K.fov,0],table:[.95+1.05*a,4.72,10.67-.35*a,-.415,.08,K.nearFov,1],flowers:[.37,3.72,7.07+a*1.6,-.253+.048*a,.072,Math.max(45,Math.min(87,Math.atan(.51/M.aspect)*360/Math.PI)),2.08],kitchen:[22.9-1.9*a,7.5,-7.25,-.214,-1.25,70+11*a,0],ride:[s.x,-3.6700000000000004,s.z,-.165,l,60+19*a,.3],macro:[Xe.x+.18,Xe.y+.9,Xe.z+3.84+a*.65,-.218,.041,37+23*a,2.4],train:[-10.65,-3.0000000000000004,-.85+a*1.1,-.177,.32+.03*a,48+28*a,1.1],gift:[3.27,1.93,7.72+.65*a,-.367,-.06,44+17*a,1.84]},d=[0,0,0,0,0,0,0],f=0;for(let e of Ke){Je[e]+=(+(e===qe)-Je[e])*o;let t=Gr(0,1,Je[e]);f+=t;for(let n=0;n<d.length;n++)d[n]+=t*u[e][n]}let[p,m,h,g,_,y,b]=d.map(e=>e/f),x=(1-t)*Je.room,S=4*Je.train*(1-Je.train);M.fov=y,M.updateProjectionMatrix(),Re.uniforms.focus.value=b,Re.uniforms.macro.value=Je.macro,tt(w.height),M.position.set(p+.06*Math.sin(i*.31)+.03*Math.sin(i*.77+1)+x*1.5,m+.05*Math.sin(i*.27+2)+.02*Math.sin(i*.93)+x*3.5+S*3.2,h+x*10+S*1.1),M.rotation.set(g+n.pitch+.004*Math.sin(i*.23+.5)-x*.06,_+n.yaw+.005*Math.sin(i*.19+3)+x*.05,.003*Math.sin(i*.17),`YXZ`),M.updateMatrixWorld()}{H.lean.updateMatrixWorld();let e=w.getBoundingClientRect(),t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a of H.corners){_t.copy(a),H.lean.localToWorld(_t).project(M);let o=e.left+(_t.x+1)/2*e.width,s=e.top+(1-_t.y)/2*e.height;t=Math.min(t,o),r=Math.max(r,o),n=Math.min(n,s),i=Math.max(i,s)}let a=Math.max(48,r-t),o=Math.max(48,i-n),s=(t+r)/2,c=(n+i)/2,l=Ue.env.style;l.display=Je.room+Je.table+Je.gift>.7&&_t.z<1?``:`none`,l.left=`${s-a/2}px`,l.top=`${c-o/2}px`,l.width=`${a}px`,l.height=`${o}px`}He.uniforms.uTime.value=mt,t&&G.render(e)},J={n:0,t:0,slow:0,calm:0,ceiling:D},bt=()=>{for(let e of[G.renderTarget1,G.renderTarget2])e.samples=0,e.dispose()},xt=e=>{k=Math.round(e*100)/100,T.setPixelRatio(k),rt()},St=e=>{if(J.n++,J.t+=e,e>.034&&J.slow++,J.n<12||J.n<60&&J.t<1)return;let t=J.slow/J.n;J.n=J.slow=J.t=0,t>.2&&k>O?(J.calm>=6&&(J.ceiling=k-.01),J.calm=0,xt(Math.max(O,k-.25))):t>.2&&G.renderTarget2.samples?bt():t<.015?++J.calm>=6&&k+.25<=J.ceiling&&xt(k+.25):J.calm=0},Ct=performance.now(),wt=e=>{requestAnimationFrame(wt);let t=(e-Ct)/1e3;Ct=e,(t>1||document.hidden)&&(t=1/60),q(Math.max(0,t)),St(t)};if(y?q(0):requestAnimationFrame(wt),requestAnimationFrame(()=>{d.classList.add(`gone`),setTimeout(()=>d.remove(),1200)}),n.has(`debug`)||navigator.webdriver){let e={mixer:ce.group,gift:se.group,train:de.engine,switch:le,bouquet:je.group,envelope:H.lean,tree:me.group,hearth:Te.group,garland:xe.group,table:R.table,remote:R.remote,tv:R.kommode,lamp:R.lamp,sconce:R.sconces,door:R.door,couch:R.couch,window:R.windows};window.__ART={renderer:T,scene:A,camera:M,composer:G,letter:Ue,living:R,live:W,LAY:I,atelier:je,tree:me,garland:xe,envelope:H,lights:U,touch:ft,pick:ut,targets:e,setScale:tt,film:He,lens:Re,gift:se,mixer:ce,railway:de,setView:$e,get view(){return qe},seek(e){q(e,!1),q(0)},get clock(){return mt},advance(e=1,t=1/30){for(let n=0;n<e;n++)q(t,n===e-1)}}}}export{Kr as startArt};