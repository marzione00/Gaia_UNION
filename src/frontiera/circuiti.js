/** Il simulatore dei circuiti quantistici (3.2.0): il vettore di stato di al più otto qubit, una porta alla volta. I qubit si
 * contano da destra nel ket, a partire da zero, come in Mermin (3.16.0): il qubit q pesa 2^q, anche per Qiskit. */
import { c, cx, complessoTeX, esatto, faseTeX } from './calcolo.js';

export const MASSIMO = 8;
const R = 1 / Math.SQRT2,
    cis = t => cx.polare(1, t);
/** Le porte a un qubit come matrici 2×2 di numeri complessi; quelle con un angolo lo ricevono. */
export const PORTE = {
    I: () => [
        [c(1), c(0)],
        [c(0), c(1)]
    ],
    X: () => [
        [c(0), c(1)],
        [c(1), c(0)]
    ],
    Y: () => [
        [c(0), c(0, -1)],
        [c(0, 1), c(0)]
    ],
    Z: () => [
        [c(1), c(0)],
        [c(0), c(-1)]
    ],
    H: () => [
        [c(R), c(R)],
        [c(R), c(-R)]
    ],
    S: () => [
        [c(1), c(0)],
        [c(0), c(0, 1)]
    ],
    T: () => [
        [c(1), c(0)],
        [c(0), cis(Math.PI / 4)]
    ],
    Sdg: () => [
        [c(1), c(0)],
        [c(0), c(0, -1)]
    ],
    Tdg: () => [
        [c(1), c(0)],
        [c(0), cis(-Math.PI / 4)]
    ],
    /** La radice di X: due volte di seguito fanno X. */
    SX: () => [
        [c(0.5, 0.5), c(0.5, -0.5)],
        [c(0.5, -0.5), c(0.5, 0.5)]
    ],
    SXdg: () => [
        [c(0.5, -0.5), c(0.5, 0.5)],
        [c(0.5, 0.5), c(0.5, -0.5)]
    ],
    P: a => [
        [c(1), c(0)],
        [c(0), cis(a)]
    ],
    RX: a => [
        [c(Math.cos(a / 2)), c(0, -Math.sin(a / 2))],
        [c(0, -Math.sin(a / 2)), c(Math.cos(a / 2))]
    ],
    RY: a => [
        [c(Math.cos(a / 2)), c(-Math.sin(a / 2))],
        [c(Math.sin(a / 2)), c(Math.cos(a / 2))]
    ],
    RZ: a => [
        [cis(-a / 2), c(0)],
        [c(0), cis(a / 2)]
    ]
};
export const CON_ANGOLO = ['P', 'RX', 'RY', 'RZ'];
/** Un circuito: `n` qubit e le porte in ordine, `{ p, su, con, a }`: nome, qubit bersaglio, controlli, angolo. */
export function circuito(n, porte = []) {
    if (!Number.isInteger(n) || n < 1 || n > MASSIMO) throw Error(`Un circuito ha da 1 a ${MASSIMO} qubit`);
    return {
        n,
        porte: porte.map(g => {
            const con = g.con || [],
                su = [].concat(g.su),
                tutti = [...con, ...su];
            if (!(g.p in PORTE) && g.p !== 'SWAP') throw Error('Porta sconosciuta: ' + g.p);
            if (
                su.length !== (g.p === 'SWAP' ? 2 : 1) ||
                tutti.some(q => !Number.isInteger(q) || q < 0 || q >= n) ||
                new Set(tutti).size !== tutti.length
            )
                throw Error('Qubit non validi per ' + g.p);
            if (CON_ANGOLO.includes(g.p) && !Number.isFinite(g.a)) throw Error('Manca l’angolo di ' + g.p);
            return { p: g.p, su, con: [...con], ...(CON_ANGOLO.includes(g.p) ? { a: g.a } : {}) };
        })
    };
}
const NOMI = {
    CNOT: ['X', 1],
    CX: ['X', 1],
    CZ: ['Z', 1],
    CY: ['Y', 1],
    CH: ['H', 1],
    CS: ['S', 1],
    CT: ['T', 1],
    CSX: ['SX', 1],
    CSXdg: ['SXdg', 1],
    CP: ['P', 1],
    CRX: ['RX', 1],
    CRY: ['RY', 1],
    CRZ: ['RZ', 1],
    CSWAP: ['SWAP', 1],
    CCX: ['X', 2],
    TOFFOLI: ['X', 2],
    CCZ: ['Z', 2]
};
/** Un angolo scritto come «pi/4», «-3pi/2» o in radianti. */
export function angolo(s) {
    const m = /^(-?)(\d*(?:\.\d+)?)\*?pi(?:\/(\d+))?$/.exec(s);
    const v = m ? ((m[1] ? -1 : 1) * (m[2] ? Number(m[2]) : 1) * Math.PI) / (m[3] ? Number(m[3]) : 1) : Number(s);
    if (!Number.isFinite(v)) throw Error('Angolo non valido: ' + s);
    return v;
}
/** Un circuito scritto a parole: «H 0; CNOT 0 1; RZ(pi/4) 1». I controlli vengono prima del bersaglio. */
export function daTesto(n, testo) {
    return circuito(
        n,
        String(testo)
            .split(/[;\n]/)
            .map(x => x.trim())
            .filter(Boolean)
            .map(r => {
                const m = /^([A-Za-z]+)(?:\(([^)]+)\))?((?:\s+\d+)+)$/.exec(r);
                if (!m) throw Error('Istruzione non valida: ' + r);
                const nome = m[1].endsWith('dg') ? m[1] : m[1].toUpperCase(),
                    q = m[3].trim().split(/\s+/).map(Number),
                    [p, k] = NOMI[nome] || [nome, 0];
                return {
                    p,
                    con: q.slice(0, k),
                    su: q.slice(k),
                    ...(m[2] ? { a: angolo(m[2].replace(/\s/g, '')) } : {})
                };
            })
    );
}
/** Lo stato |i⟩ come due vettori, parte reale e parte immaginaria. */
export function base(n, i = 0) {
    const re = new Float64Array(2 ** n),
        im = new Float64Array(2 ** n);
    re[i] = 1;
    return { n, re, im };
}
/** Lo stato dopo una porta. */
export function applica(s, g) {
    const { n } = s,
        re = s.re.slice(),
        im = s.im.slice(),
        bit = q => 1 << q,
        acceso = i => g.con.every(q => i & bit(q));
    if (g.p === 'SWAP') {
        const a = bit(g.su[0]),
            b = bit(g.su[1]);
        for (let i = 0; i < re.length; i++)
            if (i & a && !(i & b) && acceso(i)) {
                const j = i ^ a ^ b;
                [re[i], re[j]] = [re[j], re[i]];
                [im[i], im[j]] = [im[j], im[i]];
            }
        return { n, re, im };
    }
    const [[a, b], [d, e]] = PORTE[g.p](g.a),
        m = bit(g.su[0]);
    for (let i = 0; i < re.length; i++) {
        if (i & m || !acceso(i)) continue;
        const j = i | m,
            xr = re[i],
            xi = im[i],
            yr = re[j],
            yi = im[j];
        re[i] = a.re * xr - a.im * xi + b.re * yr - b.im * yi;
        im[i] = a.re * xi + a.im * xr + b.re * yi + b.im * yr;
        re[j] = d.re * xr - d.im * xi + e.re * yr - e.im * yi;
        im[j] = d.re * xi + d.im * xr + e.re * yi + e.im * yr;
    }
    return { n, re, im };
}
/** Gli stati dall'inizio alla fine: uno prima di ogni porta e uno dopo l'ultima. */
export function stati(C, inizio = 0) {
    const l = [base(C.n, inizio)];
    for (const g of C.porte) l.push(applica(l.at(-1), g));
    return l;
}
export const finale = (C, inizio = 0) => stati(C, inizio).at(-1);
export const probabilita = s => Array.from(s.re, (x, i) => x * x + s.im[i] * s.im[i]);
export const ampiezza = (s, i) => c(s.re[i], s.im[i]);
export const etichetta = (n, i) => i.toString(2).padStart(n, '0');
/** Il vettore di Bloch di un qubit, dalla matrice densità ridotta: lunghezza 1 per uno stato separato, meno se è intrecciato. */
export function bloch(s, q) {
    const m = 1 << q;
    let x = 0,
        y = 0,
        z = 0;
    for (let i = 0; i < s.re.length; i++) {
        if (i & m) continue;
        const j = i | m;
        x += 2 * (s.re[i] * s.re[j] + s.im[i] * s.im[j]);
        y += 2 * (s.re[i] * s.im[j] - s.im[i] * s.re[j]);
        z += s.re[i] ** 2 + s.im[i] ** 2 - s.re[j] ** 2 - s.im[j] ** 2;
    }
    return [x, y, z];
}
/** `colpi` misure di tutti i qubit nella base computazionale, ripetibili con lo stesso seme. */
export function misura(s, colpi, seme = 1) {
    let a = seme >>> 0;
    const p = probabilita(s),
        conti = new Array(p.length).fill(0),
        caso = () => {
            a = (a + 0x6d2b79f5) >>> 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    for (let k = 0; k < colpi; k++) {
        let r = caso(),
            i = 0;
        while (i < p.length - 1 && r >= p[i]) r -= p[i++];
        while (p[i] < 1e-15 && i) i--;
        conti[i]++;
    }
    return conti;
}
/** Lo stato in notazione di Dirac. Con ampiezze dello stesso modulo il fattore comune si raccoglie; oltre `massimo` termini, i puntini. */
export function ketTeX(s, massimo = 8) {
    const vivi = [...s.re.keys()].filter(i => Math.hypot(s.re[i], s.im[i]) > 1e-9),
        k = i => `\\ket{${etichetta(s.n, i)}}`,
        mod = Math.hypot(s.re[vivi[0]], s.im[vivi[0]]),
        pari = vivi.length > 1 && vivi.every(i => Math.abs(Math.hypot(s.re[i], s.im[i]) - mod) < 1e-9);
    const termini =
        vivi
            .slice(0, massimo)
            .map((i, n) => {
                const z = pari ? c(s.re[i] / mod, s.im[i] / mod) : ampiezza(s, i);
                let t = complessoTeX(z);
                if (pari && !/^-?(1|i)$/.test(t)) {
                    const f = faseTeX(cx.fase(z));
                    if (f) t = `e^{${f.startsWith('-') ? '-' : ''}i${f.replace('-', '')}}`;
                }
                t =
                    t === '1'
                        ? ''
                        : t === '-1'
                          ? '-'
                          : /[^{^]\+|[^{^]-/.test(t.slice(1)) && !t.startsWith('e') && !t.includes('e^')
                            ? `\\left(${t}\\right)`
                            : t;
                return (n && !t.startsWith('-') ? '+' : '') + t + k(i);
            })
            .join('') + (vivi.length > massimo ? '+\\cdots' : '');
    if (!pari) return termini;
    const f = esatto(mod, 1) ?? esatto(mod);
    return f === '1' ? termini : `${f ?? complessoTeX(c(mod))}\\left(${termini}\\right)`;
}
/** Il nome di una porta come si scrive sul circuito e nelle formule. */
export const nomePorta = g =>
    ({
        Sdg: 'S^\\dagger',
        Tdg: 'T^\\dagger',
        SX: '\\sqrt X',
        SXdg: '\\sqrt X^\\dagger',
        RX: 'R_x',
        RY: 'R_y',
        RZ: 'R_z'
    })[g.p] || g.p;
/** Il circuito a colonne: porte su qubit diversi e senza sovrapposizioni stanno nella stessa colonna. */
export function colonne(C) {
    const libero = new Array(C.n).fill(0),
        out = [];
    C.porte.forEach((g, i) => {
        const q = [...g.con, ...g.su],
            a = Math.min(...q),
            b = Math.max(...q);
        let k = 0;
        for (let x = a; x <= b; x++) k = Math.max(k, libero[x]);
        (out[k] ||= []).push(i);
        for (let x = a; x <= b; x++) libero[x] = k + 1;
    });
    return out;
}
/** Le porte con un controllo che in Qiskit hanno un metodo tutto loro. */
const UN_CONTROLLO = ['x', 'y', 'z', 'h', 's', 'sdg', 'sx', 'p', 'rx', 'ry', 'rz', 'swap'];
/** Un angolo scritto per un programma: «pi/4», «3*pi/2», oppure il numero. */
export const angoloPython = a => {
    const f = faseTeX(a);
    return f && f !== '0' ? f.replace(/(\d)\\pi/, '$1*pi').replace('\\pi', 'pi') : String(Number(a.toFixed(6)));
};
/** Lo stesso circuito in Qiskit: i numeri dei qubit sono gli stessi. */
export function qiskit(C, nota = '') {
    const arg = angoloPython;
    const righe = C.porte.map(g => {
        const p = g.p.toLowerCase(),
            q = [...g.con, ...g.su].join(', '),
            a = 'a' in g ? arg(g.a) + ', ' : '',
            k = g.con.length;
        if (!k || (k === 1 && UN_CONTROLLO.includes(p)) || (g.p === 'X' && k === 2))
            return `qc.${'c'.repeat(k) + p}(${a}${q})`;
        return `qc.append(${{ P: 'PhaseGate', SWAP: 'SwapGate' }[g.p] || g.p + 'Gate'}(${'a' in g ? arg(g.a) : ''}).control(${k}), [${q}])`;
    });
    return [
        'from math import pi',
        'from qiskit import QuantumCircuit',
        ...(righe.some(r => r.includes('append')) ? ['from qiskit.circuit.library import *'] : []),
        '',
        ...(nota ? ['# ' + nota] : []),
        `qc = QuantumCircuit(${C.n})`,
        ...righe
    ].join('\n');
}
