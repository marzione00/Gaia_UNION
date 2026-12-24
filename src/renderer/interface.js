/** The interface drawn over the scene: shapes, text, graphs, images. */
import { color } from './math.js';

export const vsUI = `#version 300 es
layout(location=0) in vec2 aPos;layout(location=1) in vec2 aUV;layout(location=2) in vec4 aCol;layout(location=3) in float aMode;
uniform vec2 uRes;out vec2 vUV;out vec4 vCol;out float vMode;
void main(){gl_Position=vec4(aPos.x/uRes.x*2.-1.,1.-aPos.y/uRes.y*2.,0.,1.);vUV=aUV;vCol=aCol;vMode=aMode;}`;

export const fsUI = `#version 300 es
precision highp float;in vec2 vUV;in vec4 vCol;in float vMode;uniform sampler2D uFont;out vec4 outColor;
void main(){vec4 tex=texture(uFont,vUV);if(vMode>3.5){outColor=vec4(tex.rgb*vCol.rgb,vCol.a);}else if(vMode>1.5){vec3 rgb=vMode>2.5?vec3(1.)-tex.rgb:tex.rgb;outColor=vec4(rgb*vCol.rgb,tex.a*vCol.a);}else{float a=vMode>.5?tex.r:1.;outColor=vec4(vCol.rgb,vCol.a*a);}}`;

/** Characters drawn with the glyph of another that looks the same: the micro sign of «µs» with the Greek mu of the atlas. */
const GLYPH_ALIAS = { '\u00b5': '\u03bc' };

export const interfaceMethods = {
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
    },

    poly(points, c) {
        if (points.length < 3) return;
        const [x, y] = points[0];
        for (let i = 1; i < points.length - 1; i++) {
            for (const p of [[x, y], points[i], points[i + 1]]) this.uiData.push(p[0], p[1], 0, 0, ...c, 0);
        }
    },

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
    },

    rect(x, y, w, h, c) {
        this.quad(x, y, w, h, c);
    },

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
    },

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
    },

    roundRect(x, y, w, h, r, fill, stroke = null, glow = 0) {
        const p = this.roundPoints(x, y, w, h, r);
        this.poly([[x + w / 2, y + h / 2], ...p, p[0]], fill);
        if (stroke) this.polyline([...p, p[0]], stroke, 1.05, glow);
    },

    hexagon(cx, cy, r, fill, stroke = null) {
        const p = Array.from({ length: 6 }, (_, i) => [
            cx + Math.cos((Math.PI / 3) * i + Math.PI / 6) * r,
            cy + Math.sin((Math.PI / 3) * i + Math.PI / 6) * r
        ]);
        this.poly([[cx, cy], ...p, p[0]], fill);
        if (stroke) this.polyline([...p, p[0]], stroke, 1.5, 3);
    },

    line(a, b, c, width = 1, glow = 0) {
        this.polyline([a, b], c, width, glow);
    },

    textWidth(s, style = 'body', tracking = 0) {
        const m = this.metrics?.styles[style];
        if (!m) return s.length * 10;
        let w = 0;
        for (const c of String(s)) {
            const g = m.glyphs[c] || m.glyphs[GLYPH_ALIAS[c]] || m.glyphs['?'];
            w += (g?.advance || 7) + tracking;
        }
        return w;
    },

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
    },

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
    },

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
    },

    lineGraph(points, x, y, w, h, c, width = 1.8) {
        const pts = points.map(([px, py]) => [x + px * w, y + (1 - py) * h]);
        this.polyline(pts, c, width, 4);
    },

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
    },

    /** The image kept by snapshot over the whole canvas, opaque in proportion to `alpha`. */
    drawSnapshot(alpha) {
        if (!this.snapTexture) return;
        this.drawUI();
        this.uiData.length = 0;
        this.quad(0, 0, this.w, this.h, [1, 1, 1, alpha], 4, [0, 1, 1, 0]);
        this.drawUI(this.snapTexture);
        this.uiData.length = 0;
    },

    drawImage(texture, x, y, w, h, uv = [0, 0, 1, 1], invert = false) {
        this.drawUI();
        this.uiData.length = 0;
        this.quad(x, y, w, h, [1, 1, 1, 1], invert ? 3 : 2, uv);
        this.drawUI(texture);
        this.uiData.length = 0;
    },

    flush() {
        this.drawUI();
        this.uiData.length = 0;
    },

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
};
