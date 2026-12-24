import { COSMIC_QUALITY, orderedVolumes } from './scene/cosmos.js';
import { starExtinction } from './scene/cosmic-shader.js';
import { vsMesh, fsMesh, vsFullscreen, fsEnvironment, vsShadow, fsShadow, fsPost, fsCopy } from './scene/shaders.js';
// GAIA · WebGL 2 renderer. No CSS background images, SVG or Canvas2D drawing.
export const TAU = Math.PI * 2;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
};
export function color(hex, a = 1) {
    let v = hex.replace('#', '');
    if (v.length === 3)
        v = v
            .split('')
            .map(x => x + x)
            .join('');
    return [parseInt(v.slice(0, 2), 16) / 255, parseInt(v.slice(2, 4), 16) / 255, parseInt(v.slice(4, 6), 16) / 255, a];
}
export const mul = (a, b) => {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++)
        for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
    return o;
};
export function perspective(fov, ar, near, far) {
    const f = 1 / Math.tan(fov / 2),
        o = new Float32Array(16);
    o[0] = f / ar;
    o[5] = f;
    o[10] = (far + near) / (near - far);
    o[11] = -1;
    o[14] = (2 * far * near) / (near - far);
    return o;
}
const norm = v => {
    const l = Math.hypot(...v) || 1;
    return v.map(x => x / l);
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
export function lookAt(eye, center, up = [0, 1, 0]) {
    const z = norm(eye.map((x, i) => x - center[i])),
        x = norm(cross(up, z)),
        y = cross(z, x);
    return new Float32Array([
        x[0],
        y[0],
        z[0],
        0,
        x[1],
        y[1],
        z[1],
        0,
        x[2],
        y[2],
        z[2],
        0,
        -dot(x, eye),
        -dot(y, eye),
        -dot(z, eye),
        1
    ]);
}
export function transform(x = 0, y = 0, z = 0, s = 1, ry = 0, rx = 0) {
    const a = Math.cos(ry),
        b = Math.sin(ry),
        c = Math.cos(rx),
        d = Math.sin(rx);
    return new Float32Array([
        s * a,
        s * b * d,
        -s * b * c,
        0,
        0,
        s * c,
        s * d,
        0,
        s * b,
        -s * a * d,
        s * a * c,
        0,
        x,
        y,
        z,
        1
    ]);
}
export function project(point, vp, w, h) {
    const x = point[0],
        y = point[1],
        z = point[2];
    const q = [
        vp[0] * x + vp[4] * y + vp[8] * z + vp[12],
        vp[1] * x + vp[5] * y + vp[9] * z + vp[13],
        vp[2] * x + vp[6] * y + vp[10] * z + vp[14],
        vp[3] * x + vp[7] * y + vp[11] * z + vp[15]
    ];
    return [((q[0] / q[3] + 1) * w) / 2, ((1 - q[1] / q[3]) * h) / 2, q[3]];
}
function shader(gl, kind, src) {
    const s = gl.createShader(kind);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error('Shader: ' + gl.getShaderInfoLog(s));
    return s;
}
function program(gl, vs, fs) {
    const p = gl.createProgram(),
        v = shader(gl, gl.VERTEX_SHADER, vs),
        f = shader(gl, gl.FRAGMENT_SHADER, fs);
    gl.attachShader(p, v);
    gl.attachShader(p, f);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error('Link: ' + gl.getProgramInfoLog(p));
    gl.deleteShader(v);
    gl.deleteShader(f);
    return p;
}
export function mesh(verts, ind) {
    return { v: new Float32Array(verts), i: new Uint32Array(ind) };
}
const emit = (v, x, y, z, nx, ny, nz, u, vv, c) => v.push(x, y, z, nx, ny, nz, u, vv, ...c);
export function sphereMesh(U = 32, V = 20) {
    const v = [],
        ix = [];
    for (let j = 0; j <= V; j++) {
        const theta = (j * Math.PI) / V;
        for (let i = 0; i <= U; i++) {
            const phi = (i * TAU) / U,
                p = [Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta)];
            emit(v, ...p, ...p, 1 - i / U, j / V, [1, 1, 1, 1]);
        }
    }
    for (let j = 0; j < V; j++)
        for (let i = 0; i < U; i++) {
            const a = j * (U + 1) + i,
                b = a + U + 1;
            ix.push(a, b, a + 1, b, b + 1, a + 1);
        }
    return mesh(v, ix);
}
export function prismHexWorld(cols = 35, rows = 25, seed = 37) {
    const v = [],
        ix = [],
        topHeight = new Map();
    const rand = (x, y) => {
        const t = Math.sin((x + seed) * 12.9898 + (y - seed) * 78.233) * 43758.5453;
        return t - Math.floor(t);
    };
    const height = (x, y) => {
        const p =
            Math.sin(x * 0.32) * Math.cos(y * 0.23) +
            0.55 * Math.sin(x * 0.9 + y * 0.34) +
            0.37 * Math.cos(y * 0.55 - x * 0.3);
        return -0.1 + Math.max(-0.45, p * 0.42);
    };
    const dx = 1.12,
        dz = 0.97,
        R = 0.62;
    for (let z = 0; z < rows; z++)
        for (let x = 0; x < cols; x++) {
            const cx = (x - cols / 2 + (z % 2) * 0.5) * dx,
                cz = (z - rows / 2) * dz,
                h = height(x, z),
                wet = h < -0.03,
                peak = h > 0.42;
            const veg = rand(x, z),
                water = [0.065, 0.29, 0.4, 1],
                shallow = [0.14, 0.39, 0.48, 1],
                land = [0.19 + 0.12 * veg, 0.41 + 0.21 * veg, 0.32 + 0.07 * veg, 1],
                sand = [0.62, 0.53, 0.38, 1],
                rock = [0.49, 0.48, 0.46, 1],
                c = wet ? (h < -0.35 ? water : shallow) : peak ? rock : h < 0.08 ? sand : land;
            const corners = [];
            for (let a = 0; a < 6; a++) {
                const t = ((a * 60 + 30) * Math.PI) / 180;
                corners.push([cx + R * Math.cos(t), h, cz + R * Math.sin(t)]);
            }
            const center = v.length / 12;
            emit(v, cx, h, cz, 0, 1, 0, 0, 0, c);
            for (let a = 0; a < 6; a++) emit(v, ...corners[a], 0, 1, 0, 0, 0, c);
            for (let a = 0; a < 6; a++) ix.push(center, center + 1 + a, center + 1 + ((a + 1) % 6));
            // Walls are genuine vertical faces; edges give the world real thickness.
            for (let a = 0; a < 6; a++) {
                const p = corners[a],
                    q = corners[(a + 1) % 6];
                const nor = norm([p[2] - q[2], 0, q[0] - p[0]]);
                const cc = [c[0] * 0.45, c[1] * 0.5, c[2] * 0.52, 1];
                const start = v.length / 12;
                emit(v, p[0], h, p[2], ...nor, 0, 0, cc);
                emit(v, q[0], h, q[2], ...nor, 0, 0, cc);
                emit(v, p[0], h - 0.46, p[2], ...nor, 0, 0, cc);
                emit(v, q[0], h - 0.46, q[2], ...nor, 0, 0, cc);
                ix.push(start, start + 2, start + 1, start + 1, start + 2, start + 3);
            }
            topHeight.set(`${x},${z}`, { x: cx, y: h, z: cz, wet, veg });
        }
    return { geometry: mesh(v, ix), height: topHeight };
}
export function coneMesh(n = 7) {
    const v = [],
        ix = [];
    const c = [0.21, 0.46, 0.34, 1];
    for (let i = 0; i < n; i++) {
        const a = (i * TAU) / n,
            b = ((i + 1) * TAU) / n;
        const p = [Math.cos(a), 0, Math.sin(a)],
            q = [Math.cos(b), 0, Math.sin(b)],
            normal = norm([p[0] + q[0], 0.8, p[2] + q[2]]),
            o = v.length / 12;
        emit(v, ...p, ...normal, 0, 0, c);
        emit(v, ...q, ...normal, 0, 0, c);
        emit(v, 0, 1.8, 0, ...normal, 0, 0, [0.32, 0.66, 0.44, 1]);
        ix.push(o, o + 1, o + 2);
    }
    return mesh(v, ix);
}
export function daisyDiskMesh(petals = 7) {
    const v = [],
        ix = [],
        center = [0, 0.06, 0],
        r = 0.48;
    for (let i = 0; i < petals; i++) {
        const a = (TAU * i) / petals;
        const off = v.length / 12,
            q = [Math.cos(a + 0.2) * r, 0.06, Math.sin(a + 0.2) * r],
            t = [Math.cos(a - 0.2) * r, 0.06, Math.sin(a - 0.2) * r];
        const c = [1, 1, 1, 1];
        emit(v, ...center, 0, 1, 0, 0, 0, c);
        emit(v, ...q, 0, 1, 0, 0, 0, c);
        emit(v, ...t, 0, 1, 0, 0, 0, c);
        ix.push(off, off + 1, off + 2);
    }
    return mesh(v, ix);
}
const vsStars = `#version 300 es
layout(location=0) in vec3 aPos;layout(location=1) in vec3 aRGB;layout(location=2) in float aSize;
uniform mat4 uVP;uniform float uPixels,uTime;uniform int uHoverStar;out vec3 vRGB;out float vAlpha;
${starExtinction}
void main(){vec4 p=uVP*vec4(aPos,1.);gl_Position=p;gl_PointSize=clamp(aSize*(gl_VertexID==uHoverStar?1.5:1.)*uPixels/max(8.,p.w),.6,aSize>3.?14.:9.);vRGB=aRGB*(gl_VertexID==uHoverStar?1.6:aSize>3.?1.25:1.);vAlpha=extinction(aPos);}`;
const fsStars = `#version 300 es
precision mediump float;in vec3 vRGB;in float vAlpha;uniform float uGain;out vec4 outColor;
void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float h=exp(-r*r*4.8);outColor=vec4(vRGB,vAlpha*h*.13*uGain);}`;
const vsUI = `#version 300 es
layout(location=0) in vec2 aPos;layout(location=1) in vec2 aUV;layout(location=2) in vec4 aCol;layout(location=3) in float aMode;
uniform vec2 uRes;out vec2 vUV;out vec4 vCol;out float vMode;
void main(){gl_Position=vec4(aPos.x/uRes.x*2.-1.,1.-aPos.y/uRes.y*2.,0.,1.);vUV=aUV;vCol=aCol;vMode=aMode;}`;
const fsUI = `#version 300 es
precision highp float;in vec2 vUV;in vec4 vCol;in float vMode;uniform sampler2D uFont;out vec4 outColor;
void main(){vec4 tex=texture(uFont,vUV);if(vMode>3.5){outColor=vec4(tex.rgb*vCol.rgb,vCol.a);}else if(vMode>1.5){vec3 rgb=vMode>2.5?vec3(1.)-tex.rgb:tex.rgb;outColor=vec4(rgb*vCol.rgb,tex.a*vCol.a);}else{float a=vMode>.5?tex.r:1.;outColor=vec4(vCol.rgb,vCol.a*a);}}`;
/** Characters drawn with the glyph of another that looks the same: the micro sign of «µs» with the Greek mu of the atlas. */
const GLYPH_ALIAS = { '\u00b5': '\u03bc' };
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
    uploadTexture(img) {
        const gl = this.gl,
            t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.generateMipmap(gl.TEXTURE_2D);
        return t;
    }
    /** Texture from raw RGBA bytes (generated maps): repeats in longitude, clamps at the poles, mipmapped. */
    uploadPixels(width, height, data, texture = null) {
        const gl = this.gl,
            t = texture || gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            width,
            height,
            0,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            data instanceof Uint8Array ? data : new Uint8Array(data.buffer, data.byteOffset, data.byteLength)
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.generateMipmap(gl.TEXTURE_2D);
        return t;
    }
    setFontAtlas(img, metrics) {
        const gl = this.gl;
        this.metrics = metrics;
        this.atlas = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, this.atlas);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    deleteMesh(id) {
        const m = this.meshes.get(id);
        if (m) {
            this.gl.deleteVertexArray(m.vao);
            this.gl.deleteBuffer(m.vertexBuffer);
            this.gl.deleteBuffer(m.indexBuffer);
            this.meshes.delete(id);
        }
    }
    makeMesh(id, data) {
        const gl = this.gl,
            vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        const b = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.bufferData(gl.ARRAY_BUFFER, data.v, gl.STATIC_DRAW);
        const ib = gl.createBuffer();
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, data.i, gl.STATIC_DRAW);
        for (const [i, size, offset] of [
            [0, 3, 0],
            [1, 3, 12],
            [2, 2, 24],
            [3, 4, 32]
        ]) {
            gl.enableVertexAttribArray(i);
            gl.vertexAttribPointer(i, size, gl.FLOAT, false, (data.stride || 12) * 4, offset);
        }
        if (data.stride === 16) {
            gl.enableVertexAttribArray(4);
            gl.vertexAttribPointer(4, 4, gl.FLOAT, false, 64, 48);
        }
        if (this.meshes.has(id)) this.deleteMesh(id);
        this.meshes.set(id, { vao, vertexBuffer: b, indexBuffer: ib, count: data.i.length, stride: data.stride || 12 });
        return id;
    }
    /** Instances of an existing mesh: 8 floats each (x, y, z, scale, r, g, b, heading or phase). */
    makeInstances(key, meshId, data) {
        const gl = this.gl,
            m = this.meshes.get(meshId);
        if (!m) throw Error('Mesh mancante per le istanze: ' + meshId);
        this.instanceSets ||= new Map();
        if (this.instanceSets.has(key)) this.deleteInstances(key);
        const vao = gl.createVertexArray();
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, m.vertexBuffer);
        for (const [i, size, offset] of [
            [0, 3, 0],
            [1, 3, 12],
            [2, 2, 24],
            [3, 4, 32]
        ]) {
            gl.enableVertexAttribArray(i);
            gl.vertexAttribPointer(i, size, gl.FLOAT, false, m.stride * 4, offset);
        }
        if (m.stride === 16) {
            gl.enableVertexAttribArray(4);
            gl.vertexAttribPointer(4, 4, gl.FLOAT, false, 64, 48);
        }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.indexBuffer);
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
        for (const [i, offset] of [
            [5, 0],
            [6, 16]
        ]) {
            gl.enableVertexAttribArray(i);
            gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, offset);
            gl.vertexAttribDivisor(i, 1);
        }
        gl.bindVertexArray(null);
        this.instanceSets.set(key, { vao, buffer, mesh: meshId, n: data.length / 8, capacity: data.length / 8 });
        return key;
    }
    /** Replace instance data; a larger set reallocates the buffer. */
    updateInstances(key, data) {
        const set = this.instanceSets?.get(key);
        if (!set) return;
        const gl = this.gl;
        gl.bindBuffer(gl.ARRAY_BUFFER, set.buffer);
        if (data.length / 8 > set.capacity) {
            gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
            set.capacity = data.length / 8;
        } else gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
        set.n = data.length / 8;
    }
    deleteInstances(key) {
        const set = this.instanceSets?.get(key);
        if (!set) return;
        this.gl.deleteVertexArray(set.vao);
        this.gl.deleteBuffer(set.buffer);
        this.instanceSets.delete(key);
    }
    makeStars(data, background = false) {
        const gl = this.gl;
        if (background && !this.backgroundVao) this.backgroundVao = gl.createVertexArray();
        gl.bindVertexArray(background ? this.backgroundVao : this.starVao);
        const b = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        for (const [i, n, off] of [
            [0, 3, 0],
            [1, 3, 12],
            [2, 1, 24]
        ]) {
            gl.enableVertexAttribArray(i);
            gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, off);
        }
        if (background) {
            this.backgroundCount = data.length / 7;
            this.backgroundBuffer = b;
        } else {
            this.starCount = data.length / 7;
            this.starBuffer = b;
        }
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
    createTargets() {
        const g = this.gl,
            scale =
                (this.sceneQuality === 'low' ? 0.6 : this.sceneQuality === 'balanced' ? 0.8 : 1) *
                Math.min(1, 1.4 / (this.dpr || 1)),
            w = Math.max(1, Math.round(this.canvas.width * scale)),
            h = Math.max(1, Math.round(this.canvas.height * scale));
        this.sceneScale = scale;
        if (this.sceneWidth === w && this.sceneHeight === h) return;
        if (this.sceneFbo) {
            g.deleteFramebuffer(this.sceneFbo);
            g.deleteTexture(this.sceneColor);
            g.deleteRenderbuffer(this.sceneDepth);
        }
        this.sceneWidth = w;
        this.sceneHeight = h;
        this.sceneFbo = g.createFramebuffer();
        g.bindFramebuffer(g.FRAMEBUFFER, this.sceneFbo);
        this.sceneColor = g.createTexture();
        g.bindTexture(g.TEXTURE_2D, this.sceneColor);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, this.sceneColor, 0);
        this.sceneDepth = g.createRenderbuffer();
        g.bindRenderbuffer(g.RENDERBUFFER, this.sceneDepth);
        g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT24, w, h);
        g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, this.sceneDepth);
        if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE)
            throw Error('Framebuffer della scena incompleto');
        g.bindFramebuffer(g.FRAMEBUFFER, null);
    }
    begin() {
        this.resize();
        this.createTargets();
        const g = this.gl;
        g.bindFramebuffer(g.FRAMEBUFFER, this.sceneFbo);
        g.viewport(0, 0, this.sceneWidth, this.sceneHeight);
        g.depthMask(true);
        g.clearColor(0.004, 0.012, 0.024, 1);
        g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
        g.enable(g.DEPTH_TEST);
        g.disable(g.BLEND);
        this.uiData.length = 0;
        this.resolved = false;
        this.frameStats = { stars: 0, starDrawCalls: 0 };
    }
    resolveScene() {
        if (this.resolved) return;
        const g = this.gl,
            p = this.pPost;
        g.bindFramebuffer(g.FRAMEBUFFER, null);
        g.viewport(0, 0, this.canvas.width, this.canvas.height);
        g.disable(g.DEPTH_TEST);
        g.disable(g.BLEND);
        g.useProgram(p);
        g.bindVertexArray(this.fullscreenVao);
        g.activeTexture(g.TEXTURE0);
        g.bindTexture(g.TEXTURE_2D, this.sceneColor);
        g.uniform1i(this.uniform(p, 'uScene'), 0);
        g.uniform2f(this.uniform(p, 'uPixel'), 1 / this.sceneWidth, 1 / this.sceneHeight);
        g.uniform1f(this.uniform(p, 'uBloom'), this.sceneQuality === 'low' ? 0 : 1);
        g.drawArrays(g.TRIANGLES, 0, 3);
        this.resolved = true;
    }
    drawEnvironment(
        mode,
        eye,
        target,
        fov,
        light = [-0.6, 0.7, 0.3],
        fogColor = [0.33, 0.4, 0.37],
        exposure = 1,
        sky = null
    ) {
        const g = this.gl,
            p = this.pEnvironment,
            forward = norm(target.map((x, i) => x - eye[i])),
            right = norm(cross(forward, [0, 1, 0])),
            up = cross(right, forward);
        const quality = COSMIC_QUALITY[this.sceneQuality] || COSMIC_QUALITY.high,
            cosmic = mode === 1 && this.cosmos;
        this.cosmicEye = eye;
        if (cosmic) {
            const w = Math.max(1, Math.round(this.sceneWidth * quality.scale)),
                h = Math.max(1, Math.round(this.sceneHeight * quality.scale));
            if (this.cosmicWidth !== w || this.cosmicHeight !== h) {
                if (this.cosmicFbo) {
                    g.deleteFramebuffer(this.cosmicFbo);
                    g.deleteTexture(this.cosmicColor);
                }
                this.cosmicWidth = w;
                this.cosmicHeight = h;
                this.cosmicFbo = g.createFramebuffer();
                g.bindFramebuffer(g.FRAMEBUFFER, this.cosmicFbo);
                this.cosmicColor = g.createTexture();
                g.bindTexture(g.TEXTURE_2D, this.cosmicColor);
                g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null);
                for (const [key, value] of [
                    [g.TEXTURE_MIN_FILTER, g.LINEAR],
                    [g.TEXTURE_MAG_FILTER, g.LINEAR],
                    [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
                    [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]
                ])
                    g.texParameteri(g.TEXTURE_2D, key, value);
                g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, this.cosmicColor, 0);
                if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE)
                    throw Error('Framebuffer cosmico incompleto');
            }
            g.bindFramebuffer(g.FRAMEBUFFER, this.cosmicFbo);
            g.viewport(0, 0, w, h);
        }
        g.disable(g.DEPTH_TEST);
        g.depthMask(false);
        g.disable(g.BLEND);
        g.useProgram(p);
        g.bindVertexArray(this.fullscreenVao);
        for (const [name, value] of Object.entries({
            uEye: eye,
            uForward: forward,
            uRight: right,
            uUp: up,
            uLight: light,
            uFogColor: fogColor,
            uSkyTop: sky?.top || [0.035, 0.073, 0.1],
            uSunColor: sky?.sun || [1, 0.73, 0.42]
        }))
            g.uniform3fv(this.uniform(p, name), value);
        g.uniform1f(this.uniform(p, 'uStars'), sky?.stars || 0);
        const volumes = cosmic ? orderedVolumes(this.cosmos, eye) : [];
        g.uniform1i(this.uniform(p, 'uVolumeCount'), volumes.length);
        g.uniform1i(this.uniform(p, 'uSteps'), quality.steps);
        volumes.forEach((v, i) => {
            g.uniform4fv(this.uniform(p, 'uVolumeCenter[' + i + ']'), [...v.center, v.seed]);
            g.uniform4fv(this.uniform(p, 'uVolumeAxes[' + i + ']'), [...v.axes, v.kind]);
            g.uniform4fv(this.uniform(p, 'uVolumeColor[' + i + ']'), [...v.color, v.strength]);
        });
        g.uniform1f(this.uniform(p, 'uExposure'), exposure);
        g.uniform1i(this.uniform(p, 'uMode'), mode);
        g.uniform1f(this.uniform(p, 'uAspect'), this.w / this.h);
        g.uniform1f(this.uniform(p, 'uTanHalf'), Math.tan(fov / 2));
        g.uniform1f(this.uniform(p, 'uTime'), this.time);
        g.drawArrays(g.TRIANGLES, 0, 3);
        if (cosmic) {
            g.bindFramebuffer(g.FRAMEBUFFER, this.sceneFbo);
            g.viewport(0, 0, this.sceneWidth, this.sceneHeight);
            g.useProgram(this.pCopy);
            g.activeTexture(g.TEXTURE0);
            g.bindTexture(g.TEXTURE_2D, this.cosmicColor);
            g.uniform1i(this.uniform(this.pCopy, 'uScene'), 0);
            g.drawArrays(g.TRIANGLES, 0, 3);
            this.frameStats.cosmicVolumes = volumes.length;
            this.frameStats.volumeSteps = quality.steps;
        }
        g.depthMask(true);
        g.enable(g.DEPTH_TEST);
    }
    renderShadow(key, ids, lightVP) {
        const g = this.gl;
        this.lightVP = lightVP;
        if (this.shadowKey === key) return;
        if (!this.shadowFbo) {
            this.shadowSize = Math.min(2048, g.getParameter(g.MAX_TEXTURE_SIZE));
            this.shadowFbo = g.createFramebuffer();
            this.shadowTexture = g.createTexture();
            g.bindTexture(g.TEXTURE_2D, this.shadowTexture);
            g.texImage2D(
                g.TEXTURE_2D,
                0,
                g.DEPTH_COMPONENT24,
                this.shadowSize,
                this.shadowSize,
                0,
                g.DEPTH_COMPONENT,
                g.UNSIGNED_INT,
                null
            );
            for (const [name, value] of [
                [g.TEXTURE_MIN_FILTER, g.NEAREST],
                [g.TEXTURE_MAG_FILTER, g.NEAREST],
                [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
                [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]
            ])
                g.texParameteri(g.TEXTURE_2D, name, value);
            g.bindFramebuffer(g.FRAMEBUFFER, this.shadowFbo);
            g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.TEXTURE_2D, this.shadowTexture, 0);
            g.drawBuffers([g.NONE]);
            g.readBuffer(g.NONE);
            if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE)
                throw Error('Framebuffer delle ombre incompleto');
        }
        g.bindFramebuffer(g.FRAMEBUFFER, this.shadowFbo);
        g.viewport(0, 0, this.shadowSize, this.shadowSize);
        g.depthMask(true);
        g.enable(g.DEPTH_TEST);
        g.disable(g.BLEND);
        g.clear(g.DEPTH_BUFFER_BIT);
        g.useProgram(this.pShadow);
        g.uniformMatrix4fv(this.uniform(this.pShadow, 'uLightVP'), false, lightVP);
        g.enable(g.POLYGON_OFFSET_FILL);
        g.polygonOffset(1.5, 2.0);
        for (const id of ids) {
            const m = this.meshes.get(id);
            if (m) {
                g.bindVertexArray(m.vao);
                g.drawElements(g.TRIANGLES, m.count, g.UNSIGNED_INT, 0);
            }
        }
        g.disable(g.POLYGON_OFFSET_FILL);
        g.bindFramebuffer(g.FRAMEBUFFER, this.sceneFbo);
        g.viewport(0, 0, this.sceneWidth, this.sceneHeight);
        this.shadowKey = key;
    }
    renderReflection(vp, eye, ids, light, waterLevel = -0.12) {
        const g = this.gl,
            w = Math.max(1, Math.round(this.sceneWidth / 2)),
            h = Math.max(1, Math.round(this.sceneHeight / 2));
        if (this.reflectionWidth !== w || this.reflectionHeight !== h) {
            if (this.reflectionFbo) {
                g.deleteFramebuffer(this.reflectionFbo);
                g.deleteTexture(this.reflectionTexture);
                g.deleteRenderbuffer(this.reflectionDepth);
            }
            this.reflectionWidth = w;
            this.reflectionHeight = h;
            this.reflectionFbo = g.createFramebuffer();
            g.bindFramebuffer(g.FRAMEBUFFER, this.reflectionFbo);
            this.reflectionTexture = g.createTexture();
            g.bindTexture(g.TEXTURE_2D, this.reflectionTexture);
            g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null);
            for (const [name, value] of [
                [g.TEXTURE_MIN_FILTER, g.LINEAR],
                [g.TEXTURE_MAG_FILTER, g.LINEAR],
                [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
                [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]
            ])
                g.texParameteri(g.TEXTURE_2D, name, value);
            g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, this.reflectionTexture, 0);
            this.reflectionDepth = g.createRenderbuffer();
            g.bindRenderbuffer(g.RENDERBUFFER, this.reflectionDepth);
            g.renderbufferStorage(g.RENDERBUFFER, g.DEPTH_COMPONENT24, w, h);
            g.framebufferRenderbuffer(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, g.RENDERBUFFER, this.reflectionDepth);
            if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE)
                throw Error('Framebuffer dei riflessi incompleto');
        }
        const mirror = transform();
        mirror[5] = -1;
        mirror[13] = 2 * waterLevel;
        this.reflectionVP = mul(vp, mirror);
        g.bindFramebuffer(g.FRAMEBUFFER, this.reflectionFbo);
        g.viewport(0, 0, w, h);
        g.depthMask(true);
        g.clearColor(0.09, 0.15, 0.18, 1);
        g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
        this.inReflection = true;
        for (const id of ids)
            this.drawMesh(id, this.reflectionVP, transform(), {
                material: 10,
                eye: [eye[0], 2 * waterLevel - eye[1], eye[2]],
                light
            });
        this.inReflection = false;
        g.bindFramebuffer(g.FRAMEBUFFER, this.sceneFbo);
        g.viewport(0, 0, this.sceneWidth, this.sceneHeight);
    }
    drawStars(vp, count = this.starCount, offset = 0, background = false, gain = 1) {
        if (!background && (offset !== 0 || count < 1000000 || this.starCount < 1000000))
            throw Error('La galassia deve disegnare almeno 1.000.000 di punti');
        const g = this.gl,
            p = this.pStars;
        g.enable(g.BLEND);
        g.blendFunc(g.SRC_ALPHA, g.ONE);
        g.depthMask(false);
        g.useProgram(p);
        g.bindVertexArray(background ? this.backgroundVao : this.starVao);
        const dust = !background && this.cosmos ? this.cosmos.volumes.slice(0, 10) : [];
        g.uniform1i(this.uniform(p, 'uDustCount'), dust.length);
        g.uniform3fv(this.uniform(p, 'uCosmicEye'), this.cosmicEye || [0, 0, 0]);
        dust.forEach((v, i) => {
            g.uniform4fv(this.uniform(p, 'uDustCenter[' + i + ']'), [...v.center, v.strength]);
            g.uniform4fv(this.uniform(p, 'uDustAxes[' + i + ']'), [...v.axes, v.kind]);
        });
        g.uniformMatrix4fv(this.uniform(p, 'uVP'), false, vp);
        g.uniform1f(this.uniform(p, 'uPixels'), this.h * this.dpr * this.sceneScale * (background ? 0.22 : 0.087));
        g.uniform1f(this.uniform(p, 'uTime'), this.time);
        g.uniform1i(this.uniform(p, 'uHoverStar'), background ? -1 : (this.hoverStarIndex ?? -1));
        g.uniform1f(this.uniform(p, 'uGain'), gain);
        const submitted = Math.min(count, (background ? this.backgroundCount : this.starCount) - offset);
        g.drawArrays(g.POINTS, offset, submitted);
        this.frameStats.stars += submitted;
        this.frameStats.starDrawCalls++;
        g.depthMask(true);
        g.disable(g.BLEND);
    }
    /** Nuvole di stelle con un nome (3.4.0), per le galassie della frontiera: il posto si riserva subito e si riempie a
     * tratti, un tratto per quadro. La nuvola «gaia» è un tratto iniziale delle stelle già caricate della prima galassia. */
    makeCloud(id, capacity) {
        const g = this.gl,
            vao = g.createVertexArray(),
            buffer = g.createBuffer();
        this.deleteCloud(id);
        (this.clouds ??= new Map()).set(id, { vao, buffer, capacity, count: 0 });
        g.bindVertexArray(vao);
        g.bindBuffer(g.ARRAY_BUFFER, buffer);
        g.bufferData(g.ARRAY_BUFFER, capacity * 28, g.STATIC_DRAW);
        for (const [i, n, off] of [
            [0, 3, 0],
            [1, 3, 12],
            [2, 1, 24]
        ]) {
            g.enableVertexAttribArray(i);
            g.vertexAttribPointer(i, n, g.FLOAT, false, 28, off);
        }
        g.bindVertexArray(null);
    }
    deleteCloud(id) {
        const c = this.clouds?.get(id);
        if (!c) return;
        this.gl.deleteVertexArray(c.vao);
        this.gl.deleteBuffer(c.buffer);
        this.clouds.delete(id);
    }
    fillCloud(id, data) {
        const c = this.clouds.get(id),
            n = Math.min(data.length / 7, c.capacity - c.count),
            g = this.gl;
        if (n <= 0) return;
        g.bindBuffer(g.ARRAY_BUFFER, c.buffer);
        g.bufferSubData(g.ARRAY_BUFFER, c.count * 28, data, 0, n * 7);
        c.count += n;
    }
    drawCloud(id, vp, { count = Infinity, gain = 1, pixels = 1 } = {}) {
        const c = id === 'gaia' ? { vao: this.starVao, count: this.starCount || 0 } : this.clouds?.get(id),
            n = c ? Math.min(count, c.count) : 0,
            g = this.gl,
            p = this.pStars;
        if (!n) return;
        g.enable(g.BLEND);
        g.blendFunc(g.SRC_ALPHA, g.ONE);
        g.depthMask(false);
        g.useProgram(p);
        g.bindVertexArray(c.vao);
        g.uniform1i(this.uniform(p, 'uDustCount'), 0);
        g.uniformMatrix4fv(this.uniform(p, 'uVP'), false, vp);
        g.uniform1f(this.uniform(p, 'uPixels'), this.h * this.dpr * this.sceneScale * 0.087 * pixels);
        g.uniform1f(this.uniform(p, 'uTime'), this.time);
        g.uniform1i(this.uniform(p, 'uHoverStar'), -1);
        g.uniform1f(this.uniform(p, 'uGain'), gain);
        g.drawArrays(g.POINTS, 0, n);
        this.frameStats.stars += n;
        this.frameStats.starDrawCalls++;
        g.depthMask(true);
        g.disable(g.BLEND);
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
    // GPU-rendered rounded panels, borders, data glyphs and all text.
    quad(x, y, w, h, rgba, mode = 0, uv = [0, 0, 1, 1]) {
        const d = this.uiData;
        const [p, q, r, s] = uv;
        const v = [
            [x, y, p, q],
            [x + w, y, r, q],
            [x + w, y + h, r, s],
            [x, y + h, p, s]
        ];
        for (const k of [0, 1, 2, 0, 2, 3]) d.push(v[k][0], v[k][1], v[k][2], v[k][3], ...rgba, mode);
    }
    poly(points, c) {
        if (points.length < 3) return;
        const [x, y] = points[0];
        for (let i = 1; i < points.length - 1; i++) {
            for (const p of [[x, y], points[i], points[i + 1]]) this.uiData.push(p[0], p[1], 0, 0, ...c, 0);
        }
    }
    polyline(points, c, w = 1, glow = 0) {
        if (glow > 0) this.polyline(points, [c[0], c[1], c[2], c[3] * 0.13], w + glow, 0);
        for (let i = 0; i < points.length - 1; i++) {
            const [a, b] = [points[i], points[i + 1]],
                dx = b[0] - a[0],
                dy = b[1] - a[1],
                l = Math.hypot(dx, dy) || 1,
                ox = ((-dy / l) * w) / 2,
                oy = ((dx / l) * w) / 2;
            this.poly(
                [
                    [a[0] + ox, a[1] + oy],
                    [a[0] - ox, a[1] - oy],
                    [b[0] - ox, b[1] - oy],
                    [b[0] + ox, b[1] + oy]
                ],
                c
            );
        }
    }
    rect(x, y, w, h, c) {
        this.quad(x, y, w, h, c);
    }
    // Rectangle whose alpha varies smoothly over a grid of vertices, for shades behind text.
    shadeRect(x, y, w, h, rgba, alpha, n = 8) {
        const d = this.uiData,
            at = (i, j) => [x + (w * j) / n, y + (h * i) / n, rgba[3] * alpha(j / n, i / n)];
        for (let i = 0; i < n; i++)
            for (let j = 0; j < n; j++) {
                const v = [at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)];
                for (const k of [0, 1, 2, 0, 2, 3])
                    d.push(v[k][0], v[k][1], 0, 0, rgba[0], rgba[1], rgba[2], v[k][2], 0);
            }
    }
    roundPoints(x, y, w, h, r) {
        r = Math.min(r, w / 2, h / 2);
        const a = [];
        for (const [xx, yy, offset] of [
            [x + w - r, y + r, -Math.PI / 2],
            [x + w - r, y + h - r, 0],
            [x + r, y + h - r, Math.PI / 2],
            [x + r, y + r, Math.PI]
        ])
            for (let k = 0; k <= 5; k++) {
                const t = offset + ((k / 5) * Math.PI) / 2;
                a.push([xx + Math.cos(t) * r, yy + Math.sin(t) * r]);
            }
        return a;
    }
    roundRect(x, y, w, h, r, fill, stroke = null, glow = 0) {
        const p = this.roundPoints(x, y, w, h, r);
        this.poly([[x + w / 2, y + h / 2], ...p, p[0]], fill);
        if (stroke) this.polyline([...p, p[0]], stroke, 1.05, glow);
    }
    hexagon(cx, cy, r, fill, stroke = null) {
        const p = Array.from({ length: 6 }, (_, i) => [
            cx + Math.cos((Math.PI / 3) * i + Math.PI / 6) * r,
            cy + Math.sin((Math.PI / 3) * i + Math.PI / 6) * r
        ]);
        this.poly([[cx, cy], ...p, p[0]], fill);
        if (stroke) this.polyline([...p, p[0]], stroke, 1.5, 3);
    }
    line(a, b, c, width = 1, glow = 0) {
        this.polyline([a, b], c, width, glow);
    }
    textWidth(s, style = 'body', tracking = 0) {
        const m = this.metrics?.styles[style];
        if (!m) return s.length * 10;
        let w = 0;
        for (const c of String(s)) {
            const g = m.glyphs[c] || m.glyphs[GLYPH_ALIAS[c]] || m.glyphs['?'];
            w += (g?.advance || 7) + tracking;
        }
        return w;
    }
    text(s, x, y, style = 'body', c = color('#f0f6f5'), opts = {}) {
        const m = this.metrics?.styles[style];
        if (!m) return;
        const str = String(s),
            tracking = opts.track || 0;
        const ww = this.textWidth(str, style, tracking);
        if (opts.align === 'right') x -= ww;
        else if (opts.align === 'center') x -= ww / 2;
        const atlasW = this.metrics.width,
            atlasH = this.metrics.height;
        const base = y + m.size * 0.86;
        for (const chr of str) {
            const g = m.glyphs[chr] || m.glyphs[GLYPH_ALIAS[chr]] || m.glyphs['?'];
            if (!g) continue;
            if (chr !== ' ' && g.w > 1) {
                const yy = base + g.by,
                    tw = g.tw ?? g.w,
                    th = g.th ?? g.h;
                this.quad(x + g.bx, yy, g.w, g.h, c, 1, [
                    g.x / atlasW,
                    g.y / atlasH,
                    (g.x + tw) / atlasW,
                    (g.y + th) / atlasH
                ]);
            }
            x += g.advance + tracking;
        }
    }
    multiline(s, x, y, maxW, style = 'body', c = color('#d2dfdf'), lh = 26, maxLines = 99) {
        const words = String(s).split(/\s+/);
        let line = '',
            n = 0;
        // The last line allowed ends with an ellipsis when words are left out (1.104.3), so a cut text says so.
        const put = (t, more) => {
            if (more) {
                let e = t + '…';
                while (e.length > 1 && this.textWidth(e, style) > maxW) e = e.slice(0, -2) + '…';
                t = e;
            }
            this.text(t, x, y + n * lh, style, c);
            n++;
        };
        for (const w of words) {
            const cand = line ? line + ' ' + w : w;
            if (this.textWidth(cand, style) > maxW && line) {
                put(line, n === maxLines - 1);
                line = w;
                if (n >= maxLines) return n;
            } else line = cand;
        }
        if (line && n < maxLines) put(line, false);
        return n;
    }
    /** Number of lines multiline() would draw, without drawing them. */
    multilineCount(s, maxW, style = 'body', maxLines = 99) {
        let line = '',
            n = 0;
        for (const w of String(s).split(/\s+/)) {
            const cand = line ? line + ' ' + w : w;
            if (this.textWidth(cand, style) > maxW && line) {
                n++;
                line = w;
                if (n >= maxLines) return n;
            } else line = cand;
        }
        return line ? Math.min(maxLines, n + 1) : n;
    }
    lineGraph(points, x, y, w, h, c, width = 1.8) {
        const pts = points.map(([px, py]) => [x + px * w, y + (1 - py) * h]);
        this.polyline(pts, c, width, 4);
    }
    /** The image of the scene of the last frame kept aside (1.98.0), for a passage between two scenes without a cut:
     * the colour of the scene, before the light pass, copied into a texture of its own. */
    snapshot() {
        const g = this.gl,
            w = this.sceneWidth,
            h = this.sceneHeight;
        if (!this.sceneFbo || !w || !h) return null;
        if (!this.snapFbo || this.snapW !== w || this.snapH !== h) {
            if (this.snapFbo) {
                g.deleteFramebuffer(this.snapFbo);
                g.deleteTexture(this.snapTexture);
            }
            this.snapTexture = g.createTexture();
            g.bindTexture(g.TEXTURE_2D, this.snapTexture);
            g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
            g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
            this.snapFbo = g.createFramebuffer();
            g.bindFramebuffer(g.FRAMEBUFFER, this.snapFbo);
            g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, this.snapTexture, 0);
            this.snapW = w;
            this.snapH = h;
        }
        g.bindFramebuffer(g.READ_FRAMEBUFFER, this.sceneFbo);
        g.bindFramebuffer(g.DRAW_FRAMEBUFFER, this.snapFbo);
        g.blitFramebuffer(0, 0, w, h, 0, 0, w, h, g.COLOR_BUFFER_BIT, g.NEAREST);
        g.bindFramebuffer(g.FRAMEBUFFER, null);
        return this.snapTexture;
    }
    /** The image kept by snapshot over the whole canvas, opaque in proportion to `alpha`. */
    drawSnapshot(alpha) {
        if (!this.snapTexture) return;
        this.drawUI();
        this.uiData.length = 0;
        this.quad(0, 0, this.w, this.h, [1, 1, 1, alpha], 4, [0, 1, 1, 0]);
        this.drawUI(this.snapTexture);
        this.uiData.length = 0;
    }
    drawImage(texture, x, y, w, h, uv = [0, 0, 1, 1], invert = false) {
        this.drawUI();
        this.uiData.length = 0;
        this.quad(x, y, w, h, [1, 1, 1, 1], invert ? 3 : 2, uv);
        this.drawUI(texture);
        this.uiData.length = 0;
    }
    flush() {
        this.drawUI();
        this.uiData.length = 0;
    }
    drawUI(texture = this.atlas) {
        this.resolveScene();
        const g = this.gl;
        if (!this.atlas) return;
        g.disable(g.DEPTH_TEST);
        g.enable(g.BLEND);
        g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA);
        g.useProgram(this.pUI);
        g.bindVertexArray(this.uiVao);
        g.bindBuffer(g.ARRAY_BUFFER, this.uiBuffer);
        g.bufferData(g.ARRAY_BUFFER, new Float32Array(this.uiData), g.DYNAMIC_DRAW);
        for (const [i, n, off] of [
            [0, 2, 0],
            [1, 2, 8],
            [2, 4, 16],
            [3, 1, 32]
        ]) {
            g.enableVertexAttribArray(i);
            g.vertexAttribPointer(i, n, g.FLOAT, false, 36, off);
        }
        g.uniform2f(g.getUniformLocation(this.pUI, 'uRes'), this.w, this.h);
        g.activeTexture(g.TEXTURE0);
        g.bindTexture(g.TEXTURE_2D, texture);
        g.uniform1i(g.getUniformLocation(this.pUI, 'uFont'), 0);
        g.drawArrays(g.TRIANGLES, 0, this.uiData.length / 9);
        g.disable(g.BLEND);
        g.enable(g.DEPTH_TEST);
        return 0;
    }
}
