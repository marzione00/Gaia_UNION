/** Points in space: the stars and the clouds of the galaxy. */

export const cloudsMethods = {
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
    },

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
    },

    deleteCloud(id) {
        const c = this.clouds?.get(id);
        if (!c) return;
        this.gl.deleteVertexArray(c.vao);
        this.gl.deleteBuffer(c.buffer);
        this.clouds.delete(id);
    },

    fillCloud(id, data) {
        const c = this.clouds.get(id),
            n = Math.min(data.length / 7, c.capacity - c.count),
            g = this.gl;
        if (n <= 0) return;
        g.bindBuffer(g.ARRAY_BUFFER, c.buffer);
        g.bufferSubData(g.ARRAY_BUFFER, c.count * 28, data, 0, n * 7);
        c.count += n;
    },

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
};
