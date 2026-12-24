// Un codice QR in SVG (2.7.0), composto sul posto: il collegamento di una prova resta sul dispositivo del docente.
// Modalità a byte, correzione M, versioni da 1 a 40 secondo ISO/IEC 18004; si sceglie la maschera con meno penalità.
const ECC = [
    0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28,
    28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28
];
const BLOCCHI = [
    0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33,
    35, 37, 38, 40, 43, 45, 47, 49
];

/** I moduli disponibili per i dati, prima di dividerli in parole. */
function capienza(v) {
    let n = (16 * v + 128) * v + 64;
    if (v >= 2) {
        const a = Math.floor(v / 7) + 2;
        n -= (25 * a - 10) * a - 55;
        if (v >= 7) n -= 36;
    }
    return n;
}
const parole = v => Math.floor(capienza(v) / 8) - ECC[v] * BLOCCHI[v];
/** Il prodotto nel campo di Galois a 256 elementi. */
function per(a, b) {
    let z = 0;
    for (let i = 7; i >= 0; i--) {
        z = (z << 1) ^ ((z >>> 7) * 0x11d);
        z ^= ((b >>> i) & 1) * a;
    }
    return z & 255;
}
function divisore(g) {
    const r = new Array(g).fill(0);
    r[g - 1] = 1;
    let root = 1;
    for (let i = 0; i < g; i++) {
        for (let j = 0; j < g; j++) {
            r[j] = per(r[j], root);
            if (j + 1 < g) r[j] ^= r[j + 1];
        }
        root = per(root, 2);
    }
    return r;
}
function resto(dati, div) {
    const r = div.map(() => 0);
    for (const b of dati) {
        const f = b ^ r.shift();
        r.push(0);
        div.forEach((c, i) => {
            r[i] ^= per(c, f);
        });
    }
    return r;
}
function allineamenti(v) {
    if (v === 1) return [];
    const n = Math.floor(v / 7) + 2,
        passo = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2,
        out = [6];
    for (let p = v * 4 + 10; out.length < n; p -= passo) out.splice(1, 0, p);
    return out;
}
const MASCHERE = [
    (x, y) => (x + y) % 2,
    (x, y) => y % 2,
    x => x % 3,
    (x, y) => (x + y) % 3,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2,
    (x, y) => ((x * y) % 2) + ((x * y) % 3),
    (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2,
    (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2
];

/** La matrice dei moduli di un testo: righe di valori veri dove il modulo è nero. */
export function matrice(testo) {
    const byte = [...new TextEncoder().encode(testo)];
    let v = 1;
    while (v <= 40 && parole(v) * 8 < 4 + (v < 10 ? 8 : 16) + byte.length * 8) v++;
    if (v > 40) throw Error('Testo troppo lungo per un codice QR');
    const bit = [],
        metti = (x, n) => {
            for (let i = n - 1; i >= 0; i--) bit.push((x >>> i) & 1);
        };
    metti(4, 4);
    metti(byte.length, v < 10 ? 8 : 16);
    byte.forEach(b => metti(b, 8));
    const cap = parole(v) * 8;
    metti(0, Math.min(4, cap - bit.length));
    metti(0, (8 - (bit.length % 8)) % 8);
    for (let p = 0xec; bit.length < cap; p ^= 0xec ^ 0x11) metti(p, 8);
    const dati = [];
    for (let i = 0; i < bit.length; i += 8) dati.push(parseInt(bit.slice(i, i + 8).join(''), 2));
    // I blocchi con la loro correzione, poi intrecciati.
    const nb = BLOCCHI[v],
        ecc = ECC[v],
        grezze = Math.floor(capienza(v) / 8),
        corti = nb - (grezze % nb),
        lungo = Math.floor(grezze / nb),
        div = divisore(ecc),
        blocchi = [];
    for (let i = 0, k = 0; i < nb; i++) {
        const d = dati.slice(k, k + lungo - ecc + (i < corti ? 0 : 1));
        k += d.length;
        const r = resto(d, div);
        if (i < corti) d.push(null);
        blocchi.push(d.concat(r));
    }
    const flusso = [];
    for (let i = 0; i < blocchi[0].length; i++) for (const b of blocchi) if (b[i] !== null) flusso.push(b[i]);
    const n = v * 4 + 17,
        m = Array.from({ length: n }, () => new Array(n).fill(false)),
        fisso = Array.from({ length: n }, () => new Array(n).fill(false));
    const f = (x, y, on) => {
        if (x >= 0 && y >= 0 && x < n && y < n) {
            m[y][x] = !!on;
            fisso[y][x] = true;
        }
    };
    for (let i = 0; i < n; i++) {
        f(6, i, i % 2 === 0);
        f(i, 6, i % 2 === 0);
    }
    for (const [cx, cy] of [
        [3, 3],
        [n - 4, 3],
        [3, n - 4]
    ])
        for (let dy = -4; dy <= 4; dy++)
            for (let dx = -4; dx <= 4; dx++) {
                const d = Math.max(Math.abs(dx), Math.abs(dy));
                f(cx + dx, cy + dy, d !== 2 && d !== 4);
            }
    const al = allineamenti(v),
        ult = al.length - 1;
    al.forEach((x, i) =>
        al.forEach((y, j) => {
            if ((i === 0 && j === 0) || (i === 0 && j === ult) || (i === ult && j === 0)) return;
            for (let dy = -2; dy <= 2; dy++)
                for (let dx = -2; dx <= 2; dx++) f(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
        })
    );
    const formato = k => {
        let r = k;
        for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
        const b = ((k << 10) | r) ^ 0x5412,
            q = i => (b >>> i) & 1;
        for (let i = 0; i <= 5; i++) f(8, i, q(i));
        f(8, 7, q(6));
        f(8, 8, q(7));
        f(7, 8, q(8));
        for (let i = 9; i < 15; i++) f(14 - i, 8, q(i));
        for (let i = 0; i < 8; i++) f(n - 1 - i, 8, q(i));
        for (let i = 8; i < 15; i++) f(8, n - 15 + i, q(i));
        f(8, n - 8, 1);
    };
    formato(0);
    if (v >= 7) {
        let r = v;
        for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
        const b = (v << 12) | r;
        for (let i = 0; i < 18; i++) {
            const x = n - 11 + (i % 3),
                y = Math.floor(i / 3);
            f(x, y, (b >>> i) & 1);
            f(y, x, (b >>> i) & 1);
        }
    }
    let i = 0;
    for (let d = n - 1; d >= 1; d -= 2) {
        if (d === 6) d = 5;
        for (let w = 0; w < n; w++)
            for (let j = 0; j < 2; j++) {
                const x = d - j,
                    su = ((d + 1) & 2) === 0,
                    y = su ? n - 1 - w : w;
                if (!fisso[y][x] && i < flusso.length * 8) {
                    m[y][x] = !!((flusso[i >>> 3] >>> (7 - (i & 7))) & 1);
                    i++;
                }
            }
    }
    const applica = k => {
        for (let y = 0; y < n; y++)
            for (let x = 0; x < n; x++) if (!fisso[y][x] && !MASCHERE[k](x, y)) m[y][x] = !m[y][x];
    };
    let scelta = 0,
        minimo = Infinity;
    for (let k = 0; k < 8; k++) {
        applica(k);
        formato(k);
        const p = penalita(m);
        if (p < minimo) {
            minimo = p;
            scelta = k;
        }
        applica(k);
    }
    applica(scelta);
    formato(scelta);
    return m;
}
function penalita(m) {
    const n = m.length;
    let p = 0,
        neri = 0;
    const linea = l => {
        let s = 0,
            c = null;
        for (const x of [...l, null]) {
            if (x === c) s++;
            else {
                if (s >= 5) p += s - 2;
                s = 1;
                c = x;
            }
        }
        const t = l.map(Number).join('');
        for (const z of ['10111010000', '00001011101'])
            for (let i = t.indexOf(z); i >= 0; i = t.indexOf(z, i + 1)) p += 40;
    };
    for (let i = 0; i < n; i++) {
        linea(m[i]);
        linea(m.map(r => r[i]));
    }
    for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
            if (m[y][x]) neri++;
            if (
                x + 1 < n &&
                y + 1 < n &&
                m[y][x] === m[y][x + 1] &&
                m[y][x] === m[y + 1][x] &&
                m[y][x] === m[y + 1][x + 1]
            )
                p += 3;
        }
    return p + (Math.ceil(Math.abs(neri * 20 - n * n * 10) / (n * n)) - 1) * 10;
}
/** Il codice come SVG, con il margine bianco di quattro moduli che i lettori si aspettano. */
export function qrSvg(testo, titolo = 'Codice QR') {
    const m = matrice(testo),
        n = m.length,
        d = [];
    m.forEach((r, y) =>
        r.forEach((on, x) => {
            if (on) d.push(`M${x + 4} ${y + 4}h1v1h-1z`);
        })
    );
    return `<svg class="qr" viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="${titolo}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path fill="#000" d="${d.join('')}"/></svg>`;
}
