/** What goes to the graphics card: textures, the font atlas, meshes, instances, stars. */

export const uploadMethods = {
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
    },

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
    },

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
    },

    deleteMesh(id) {
        const m = this.meshes.get(id);
        if (m) {
            this.gl.deleteVertexArray(m.vao);
            this.gl.deleteBuffer(m.vertexBuffer);
            this.gl.deleteBuffer(m.indexBuffer);
            this.meshes.delete(id);
        }
    },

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
    },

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
    },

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
    },

    deleteInstances(key) {
        const set = this.instanceSets?.get(key);
        if (!set) return;
        this.gl.deleteVertexArray(set.vao);
        this.gl.deleteBuffer(set.buffer);
        this.instanceSets.delete(key);
    },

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
};
