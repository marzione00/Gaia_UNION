// L'avvio (2.8.0): mentre il sito si carica, la sua galassia si forma sullo schermo. I bracci sono quelli della mappa,
// con la stessa legge a spirale di src/scene/data.js e i colori delle quattro discipline, e si accendono uno alla volta
// con l'avanzamento vero dei caricamenti. La figura si disegna una volta e a ogni braccio che si accende; a girarla è
// il foglio di stile, così il moto resta fluido anche mentre la pagina prepara i pianeti. Il file entra prima di
// src/app.js e non dipende da altri.
const pagina = globalThis.document?.querySelector?.('#avvio') || null,
    trova = s => pagina?.querySelector?.(s) || null;
const BRACCI = [
        [1, 0.72, 0.36],
        [0.42, 0.66, 1],
        [0.68, 0.52, 1],
        [0.36, 0.88, 0.62]
    ],
    RAGGIO = 39,
    PASSO = 8;
/** I punti della galassia: posizione, colore, forza, misura e braccio (−1 per il nucleo, che è sempre acceso). */
export function polvere(stelle = 24000, seme = 554412) {
    const r = () => {
            seme = (Math.imul(seme, 1664525) + 1013904223) >>> 0;
            return seme / 4294967296;
        },
        g = () => r() + r() + r() + r() - 2,
        out = [];
    const punto = (raggio, braccio, apertura, tinta, forza, misura) => {
        const a = (braccio * Math.PI) / 2 + 1.85 * Math.log(raggio + 1) + g() * apertura;
        out.push((Math.cos(a) * raggio) / RAGGIO, (Math.sin(a) * raggio) / RAGGIO, ...tinta, forza, misura, braccio);
    };
    const chiara = (t, k) => t.map(v => v + (1 - v) * k);
    for (let i = 0; i < 2000; i++)
        punto(3 + Math.pow(r(), 0.75) * 35, i % 4, 0.3, BRACCI[i % 4], 0.035 + r() * 0.045, 30 + r() * 62);
    for (let i = 0; i < stelle; i++)
        punto(
            2 + Math.pow(r(), 0.72) * 37,
            i % 4,
            0.24,
            chiara(BRACCI[i % 4], r() * 0.7),
            0.25 + r() * 0.6,
            1.1 + r() * 1.7
        );
    for (let i = 0; i < 260; i++) punto(5 + r() * 32, i % 4, 0.26, chiara(BRACCI[i % 4], 0.8), 1, 4 + r() * 7);
    for (let i = 0; i < 3200; i++) {
        const d = Math.pow(r(), 1.7) * 9,
            a = r() * Math.PI * 2;
        out.push(
            (Math.cos(a) * d) / RAGGIO,
            (Math.sin(a) * d) / RAGGIO,
            1,
            0.84,
            0.62,
            0.3 + r() * 0.4,
            1.2 + r() * 2.2,
            -1
        );
    }
    for (let i = 0; i < 40; i++) {
        const d = r() * 4,
            a = r() * Math.PI * 2;
        out.push((Math.cos(a) * d) / RAGGIO, (Math.sin(a) * d) / RAGGIO, 1, 0.78, 0.5, 0.06, 60 + r() * 70, -1);
    }
    return new Float32Array(out);
}
/** Quanto è acceso ciascun braccio: uno per ogni quarto dell'avanzamento, con un fondo che lascia vedere la forma. */
export const luci = quota => BRACCI.map((_, i) => 0.13 + 0.87 * Math.min(1, Math.max(0, quota * 4 - i)));

function galassia(tela) {
    const gl = tela?.getContext?.('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return null;
    const pezzo = (tipo, testo) => {
            const s = gl.createShader(tipo);
            gl.shaderSource(s, testo);
            gl.compileShader(s);
            return s;
        },
        p = gl.createProgram();
    gl.attachShader(
        p,
        pezzo(
            gl.VERTEX_SHADER,
            'attribute vec2 p;attribute vec3 c;attribute vec3 d;uniform vec4 l;uniform float k;varying vec4 v;void main(){float b=d.z<0.?1.:d.z<.5?l.x:d.z<1.5?l.y:d.z<2.5?l.z:l.w;v=vec4(c*d.x*b,d.x*b);gl_Position=vec4(p*.96,0.,1.);gl_PointSize=d.y*k;}'
        )
    );
    gl.attachShader(
        p,
        pezzo(
            gl.FRAGMENT_SHADER,
            'precision mediump float;varying vec4 v;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;gl_FragColor=v*exp(-3.6*r)*(1.-r);}'
        )
    );
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    const dati = polvere();
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, dati, gl.STATIC_DRAW);
    [
        ['p', 2, 0],
        ['c', 3, 2],
        ['d', 3, 5]
    ].forEach(([n, q, o]) => {
        const a = gl.getAttribLocation(p, n);
        gl.enableVertexAttribArray(a);
        gl.vertexAttribPointer(a, q, gl.FLOAT, false, PASSO * 4, o * 4);
    });
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.viewport(0, 0, tela.width, tela.height);
    gl.uniform1f(gl.getUniformLocation(p, 'k'), tela.width / 1000);
    const l = gl.getUniformLocation(p, 'l');
    return {
        disegna(v) {
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform4f(l, ...v);
            gl.drawArrays(gl.POINTS, 0, dati.length / PASSO);
        },
        tempo() {
            const punto = new Uint8Array(4),
                prova = () => {
                    const t = performance.now();
                    this.disegna(luci(0));
                    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, punto);
                    return performance.now() - t;
                };
            prova();
            return prova();
        },
        spegni() {
            gl.getExtension('WEBGL_lose_context')?.loseContext();
        }
    };
}

let quota = 0,
    mostrata = 0,
    figura = null,
    giro = 0,
    prima = 0,
    piano = false,
    chiuso = !pagina,
    osserva = null,
    attesa = 0;
function anima(ora) {
    giro = 0;
    if (chiuso || !figura) return;
    // Dove manca la scheda grafica ogni disegno toglie tempo al caricamento: la figura si aggiorna un braccio per volta.
    if (piano) {
        const q = Math.floor(quota * 4) / 4;
        if (q > mostrata) figura.disegna(luci((mostrata = q)));
        return;
    }
    mostrata += (quota - mostrata) * (1 - Math.exp(-Math.min(200, ora - (prima || ora - 16)) / 260));
    prima = ora;
    if (quota - mostrata < 0.002) mostrata = quota;
    figura.disegna(luci(mostrata));
    if (mostrata < quota) giro = requestAnimationFrame(anima);
    else prima = 0;
}
/** L'avanzamento, da zero a uno, e che cosa si sta preparando. Un passo più corto del precedente lascia la barra dov'è. */
export function avanza(q, fase) {
    if (chiuso) return;
    quota = Math.max(quota, Math.min(1, q));
    const barra = trova('.barra');
    barra?.style?.setProperty?.('--quota', String(quota));
    barra?.setAttribute?.('aria-valuenow', String(Math.round(quota * 100)));
    const cento = trova('.cento');
    if (cento) cento.textContent = Math.round(quota * 100) + '%';
    if (fase) {
        const f = trova('.fase');
        if (f && f.textContent !== fase) f.textContent = fase;
    }
    pagina.querySelectorAll?.('.bracci li')?.forEach?.((li, i) => li.classList.toggle('acceso', quota * 4 >= i + 0.6));
    if (!giro && figura) giro = requestAnimationFrame(anima);
}
/** Il sito è pronto: la galassia viene incontro e lascia vedere quella vera. Da subito i tocchi passano oltre. */
export function concludi() {
    if (chiuso) return;
    avanza(1, 'Si parte');
    chiuso = true;
    osserva?.disconnect?.();
    clearTimeout(attesa);
    figura?.disegna(luci(1));
    pagina.classList.add('via');
    setTimeout(() => {
        figura?.spegni();
        pagina.remove();
    }, 1500);
}
/** Un errore ha bisogno dello schermo: l'avvio si toglie senza scena. */
export function annulla() {
    if (chiuso) return;
    chiuso = true;
    osserva?.disconnect?.();
    clearTimeout(attesa);
    figura?.spegni();
    pagina.remove?.();
}

/** Le stelle di fondo: ombre di un punto solo, sparse a caso, che il foglio di stile muove insieme. */
export function cielo(quante, seme) {
    const r = () => {
            seme = (Math.imul(seme, 1664525) + 1013904223) >>> 0;
            return seme / 4294967296;
        },
        tinte = ['#fff', '#cfe0ff', '#ffe9cd', '#8fa6cc'];
    return Array.from(
        { length: quante },
        () =>
            `${(r() * 120 - 10).toFixed(1)}vw ${(r() * 120 - 10).toFixed(1)}vh ${r() < 0.12 ? '1px .6px' : '0 0'} ${tinte[Math.floor(r() * 4)]}`
    ).join(',');
}

if (pagina) {
    const fondo = trova('.cielo i'),
        vicine = trova('.cielo b');
    if (fondo?.style) fondo.style.boxShadow = cielo(230, 77);
    if (vicine?.style) vicine.style.boxShadow = cielo(60, 1234);
    try {
        figura = galassia(trova('canvas'));
        piano = figura?.tempo() > 30;
        pagina.classList.toggle('piano', piano);
    } catch {
        figura = null;
    }
    // I file del programma arrivano prima che src/app.js possa contare: qui si contano le richieste già concluse.
    try {
        osserva = new PerformanceObserver(() => {
            const n = performance.getEntriesByType('resource').filter(r => r.name.includes('/src/')).length;
            avanza(Math.min(0.16, (n / 170) * 0.16));
        });
        osserva.observe({ type: 'resource', buffered: true });
    } catch {
        /* senza conteggio la barra parte da src/app.js */
    }
    attesa = setTimeout(() => pagina.classList.add('lento'), 12000);
}
