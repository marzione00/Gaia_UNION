/** The passes of a frame: targets, shadow, reflection, light and final image. */
import { COSMIC_QUALITY, orderedVolumes } from '../scene/cosmos.js';
import { cross, mul, norm, transform } from './math.js';

export const passesMethods = {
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
    },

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
    },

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
    },

    drawEnvironment(
        mode,
        eye,
        target,
        fov,
        light = [-0.6, 0.7, 0.3],
        fogColor = [0.33, 0.4, 0.37],
        exposure = 1,
        sky = null,
        lens = [0, 0]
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
            // the ray through the point where the lens brings the axis of the view
            uForward: forward.map(
                (v, i) => v - Math.tan(fov / 2) * (right[i] * lens[0] * (this.w / this.h) + up[i] * lens[1])
            ),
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
    },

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
    },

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
};
