/** The WebGL 2 renderer. The class GPU keeps the context and the programs; its methods live in renderer/, by subject. */
import { compose } from './compose.js';
import { uploadMethods } from './renderer/upload.js';
import { passesMethods } from './renderer/passes.js';
import { cloudsMethods } from './renderer/clouds.js';
import { fsUI, interfaceMethods, vsUI } from './renderer/interface.js';
import { transform } from './renderer/math.js';
import { program } from './renderer/program.js';
import { starExtinction } from './scene/cosmic-shader.js';
import { fsCopy, fsEnvironment, fsMesh, fsPost, fsShadow, vsFullscreen, vsMesh, vsShadow } from './scene/shaders.js';

const vsStars = `#version 300 es
layout(location=0) in vec3 aPos;layout(location=1) in vec3 aRGB;layout(location=2) in float aSize;
uniform mat4 uVP;uniform float uPixels,uTime;uniform int uHoverStar;out vec3 vRGB;out float vAlpha;
${starExtinction}
void main(){vec4 p=uVP*vec4(aPos,1.);gl_Position=p;gl_PointSize=clamp(aSize*(gl_VertexID==uHoverStar?1.5:1.)*uPixels/max(8.,p.w),.6,aSize>3.?14.:9.);vRGB=aRGB*(gl_VertexID==uHoverStar?1.6:aSize>3.?1.25:1.);vAlpha=extinction(aPos);}`;

const fsStars = `#version 300 es
precision mediump float;in vec3 vRGB;in float vAlpha;uniform float uGain;out vec4 outColor;
void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float h=exp(-r*r*4.8);outColor=vec4(vRGB,vAlpha*h*.13*uGain);}`;

export class GPU {
    constructor(canvas) {
        this.canvas = canvas;
        this.gl = canvas.getContext('webgl2', {
            alpha: false,
            antialias: true,
            preserveDrawingBuffer: true,
            depth: true,
            stencil: false,
            powerPreference: 'high-performance'
        });
        if (!this.gl) throw new Error('WebGL 2 non disponibile: non è disponibile un renderer alternativo.');
        const gl = this.gl;
        this.versions = {
            gl: gl.getParameter(gl.VERSION),
            glsl: gl.getParameter(gl.SHADING_LANGUAGE_VERSION),
            renderer: gl.getParameter(gl.RENDERER)
        };
        this.pMesh = program(gl, vsMesh, fsMesh);
        this.pStars = program(gl, vsStars, fsStars);
        this.pUI = program(gl, vsUI, fsUI);
        this.pEnvironment = program(gl, vsFullscreen, fsEnvironment);
        this.pPost = program(gl, vsFullscreen, fsPost);
        this.pCopy = program(gl, vsFullscreen, fsCopy);
        this.pShadow = program(gl, vsShadow, fsShadow);
        this.locations = new Map();
        this.fullscreenVao = gl.createVertexArray();
        this.lightVP = transform();
        this.reflectionVP = transform();
        this.shadowKey = null;
        this.surfaceLight = [-0.643102, 0.7243, 0.248615];
        this.fogColor = [0.33, 0.4, 0.37];
        this.fogDensity = 0;
        this.mist = false;
        this.meshes = new Map();
        this.uiData = [];
        this.atlas = null;
        this.metrics = null;
        this.time = 0;
        this.sceneQuality = 'high';
        this.frameStats = { stars: 0, starDrawCalls: 0 };
        this.meshVao = gl.createVertexArray();
        this.starVao = gl.createVertexArray();
        this.uiVao = gl.createVertexArray();
        this.uiBuffer = gl.createBuffer();
        this._make1px();
        this.w = 1600;
        this.h = 900;
    }
    _make1px() {
        const gl = this.gl;
        this.blank = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, this.blank);
        gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            1,
            1,
            0,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            new Uint8Array([255, 255, 255, 255])
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    }
    resize() {
        // The interface is drawn at the full screen density (up to 3x) so text stays sharp; the 3D scene keeps
        // its previous resolution through sceneScale in createTargets.
        const w = this.canvas.clientWidth,
            h = this.canvas.clientHeight,
            dpr = Math.min(window.devicePixelRatio || 1, 3);
        const W = Math.round(w * dpr),
            H = Math.round(h * dpr);
        if (this.canvas.width !== W || this.canvas.height !== H) {
            this.canvas.width = W;
            this.canvas.height = H;
        }
        this.w = w;
        this.h = h;
        this.dpr = dpr;
        this.gl.viewport(0, 0, W, H);
    }
    uniform(p, name) {
        let map = this.locations.get(p);
        if (!map) this.locations.set(p, (map = new Map()));
        if (!map.has(name)) map.set(name, this.gl.getUniformLocation(p, name));
        return map.get(name);
    }
    drawMesh(
        id,
        vp,
        model,
        {
            texture = null,
            tint = [1, 1, 1, 1],
            opacity = 1,
            rim = 0,
            emission = 0,
            eye = [0, 8, 40],
            light = [0.4, 1, 0.7],
            material = 0,
            seed = 0,
            center = [0, 0, 0],
            radius = 5.3,
            atmosphere = [0.11, 0.36, 0.81],
            ocean = false,
            disguise = 0,
            lightColor = [1, 1, 1],
            occluders = [],
            instances = null,
            instanceMode = 1,
            count = null,
            motion = [0, 0, 0, 0],
            pbr = [0, 0.65, 0, 0],
            blend = false,
            textureFrom = null,
            textureFade = 1,
            shell = [0, 0, 0, 0],
            depthBias = 0,
            bend = true
        } = {}
    ) {
        const m = this.meshes.get(id);
        if (!m) return;
        const set = instances ? this.instanceSets?.get(instances) : null;
        if (instances && !set) return;
        const g = this.gl,
            p = this.pMesh;
        g.useProgram(p);
        g.bindVertexArray(set ? set.vao : m.vao);
        if (m.stride !== 16) g.vertexAttrib4f(4, ...pbr);
        g.uniform1i(this.uniform(p, 'uInstanced'), set ? instanceMode : 0);
        g.uniform4fv(this.uniform(p, 'uMotion'), motion);
        for (const [name, value] of Object.entries({
            uVP: vp,
            uModel: model,
            uLightVP: this.lightVP,
            uReflectionVP: this.reflectionVP
        }))
            g.uniformMatrix4fv(this.uniform(p, name), false, value);
        for (const [name, value] of Object.entries({
            uEye: eye,
            uLight: light,
            uCenter: center,
            uFogColor: this.fogColor,
            uAtmosColor: atmosphere,
            uLightColor: lightColor
        }))
            g.uniform3fv(this.uniform(p, name), value);
        g.uniform4fv(this.uniform(p, 'uTint'), tint);
        g.uniform4fv(this.uniform(p, 'uShell'), shell);
        g.uniform1i(this.uniform(p, 'uMaterial'), material);
        g.uniform1i(this.uniform(p, 'uOccluderCount'), Math.min(4, occluders.length));
        occluders.slice(0, 4).forEach((o, i) => g.uniform4fv(this.uniform(p, 'uOccluder[' + i + ']'), o));
        // The roundness of the planet in flight (1.96.0): set by the World on the surfaces, left out with bend false.
        const B = bend !== false ? this.bend : null;
        g.uniform4fv(this.uniform(p, 'uBend'), B ? [B.r, B.k, 0, 0] : [0, 0, 0, 0]);
        if (B) {
            g.uniform3fv(this.uniform(p, 'uBendC'), B.c);
            g.uniformMatrix3fv(this.uniform(p, 'uBendQ'), false, B.q);
        }
        g.uniform2fv(this.uniform(p, 'uHaze'), this.haze || [1250, 1750]);
        for (const [name, value] of Object.entries({
            uDisguise: disguise,
            uOcean: ocean ? 1 : 0,
            uTexWeight: texture ? 1 : 0,
            uOpacity: opacity,
            uRim: rim,
            uEmission: emission,
            uTime: this.time,
            uSeed: seed,
            uRadius: radius,
            uFog: this.fogDensity,
            uHasShadow: material === 10 && this.shadowKey ? 1 : 0,
            uMist: this.mist ? 1 : 0,
            uClipBelow: this.inReflection ? -0.13 : -10000
        }))
            g.uniform1f(this.uniform(p, name), value);
        g.activeTexture(g.TEXTURE0);
        g.bindTexture(g.TEXTURE_2D, texture || this.blank);
        g.uniform1i(this.uniform(p, 'uTex'), 0);
        g.activeTexture(g.TEXTURE1);
        g.bindTexture(g.TEXTURE_2D, this.shadowTexture || this.blank);
        g.uniform1i(this.uniform(p, 'uShadow'), 1);
        g.activeTexture(g.TEXTURE2);
        g.bindTexture(g.TEXTURE_2D, !this.inReflection && this.reflectionTexture ? this.reflectionTexture : this.blank);
        g.uniform1i(this.uniform(p, 'uReflection'), 2);
        // The previous map of a planet fades into the new one (1.62.0).
        g.activeTexture(g.TEXTURE3);
        g.bindTexture(g.TEXTURE_2D, textureFrom || this.blank);
        g.uniform1i(this.uniform(p, 'uTexPrev'), 3);
        g.uniform1f(this.uniform(p, 'uTexFade'), textureFrom ? Math.max(0, Math.min(1, textureFade)) : 1);
        const blended = opacity < 1 || blend;
        if (blended) {
            g.enable(g.BLEND);
            g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA);
            g.depthMask(false);
        }
        const fs = this.frameStats;
        fs.draws = (fs.draws || 0) + 1;
        // A surface that lies on another, as the sea on a shallow bed far away, is pulled towards the eye in the
        // depth buffer by `depthBias` steps, so it is not cut into a pattern by the limited precision (1.70.0).
        if (depthBias) {
            g.enable(g.POLYGON_OFFSET_FILL);
            g.polygonOffset(-1, -depthBias);
        }
        if (set) {
            const n = Math.min(set.n, count ?? set.n);
            if (n > 0) g.drawElementsInstanced(g.TRIANGLES, m.count, g.UNSIGNED_INT, 0, n);
            fs.triangles = (fs.triangles || 0) + (m.count / 3) * Math.max(0, n);
        } else {
            g.drawElements(g.TRIANGLES, m.count, g.UNSIGNED_INT, 0);
            fs.triangles = (fs.triangles || 0) + m.count / 3;
        }
        if (blended) {
            g.depthMask(true);
            g.disable(g.BLEND);
        }
        if (depthBias) g.disable(g.POLYGON_OFFSET_FILL);
        g.activeTexture(g.TEXTURE0);
    }
}

compose(GPU, uploadMethods, passesMethods, cloudsMethods, interfaceMethods);
