/** La trasformata di Fourier quantistica (3.18.0): |x⟩ diventa la somma di e^{2πi·xy/2ⁿ}|y⟩. Qui ci sono la trasformata di
 * un elenco di ampiezze, il circuito di H e rotazioni controllate, le lancette di ogni qubit, la somma fatta con le fasi. */
import { applica, circuito, finale } from '../circuiti.js';

const GIRO = 2 * Math.PI;
/** La trasformata di un elenco di ampiezze complesse lungo quanto si vuole, con il segno di e^{+2πi·xy/N}; `inversa` la
 * disfa. Per lunghezze che sono potenze di due si divide a metà, altrimenti si somma. */
export function trasforma2(re, im = new Array(re.length).fill(0), inversa = false) {
    const N = re.length,
        verso = inversa ? -1 : 1,
        va = (a, b) => {
            const n = a.length;
            if (n === 1) return [a, b];
            if (n % 2) {
                const r = new Array(n).fill(0),
                    s = new Array(n).fill(0);
                for (let y = 0; y < n; y++)
                    for (let x = 0; x < n; x++) {
                        const t = (verso * GIRO * ((x * y) % n)) / n;
                        r[y] += a[x] * Math.cos(t) - b[x] * Math.sin(t);
                        s[y] += a[x] * Math.sin(t) + b[x] * Math.cos(t);
                    }
                return [r, s];
            }
            const pari = v => v.filter((_, k) => k % 2 === 0),
                dispari = v => v.filter((_, k) => k % 2),
                [pr, pi] = va(pari(a), pari(b)),
                [dr, di] = va(dispari(a), dispari(b)),
                r = new Array(n),
                s = new Array(n);
            for (let k = 0; k < n / 2; k++) {
                const t = (verso * GIRO * k) / n,
                    [c, z] = [Math.cos(t), Math.sin(t)],
                    [ur, ui] = [dr[k] * c - di[k] * z, dr[k] * z + di[k] * c];
                [r[k], s[k], r[k + n / 2], s[k + n / 2]] = [pr[k] + ur, pi[k] + ui, pr[k] - ur, pi[k] - ui];
            }
            return [r, s];
        },
        [r, s] = va([...re], [...im]),
        q = 1 / Math.sqrt(N);
    return { re: r.map(v => v * q), im: s.map(v => v * q) };
}
export const quoteDi = ({ re, im }) => re.map((v, i) => v * v + im[i] * im[i]);
/** Uno stato a pettine: ampiezze uguali in `inizio`, `inizio + r`, `inizio + 2r`, … fino a N. */
export function pettine(N, r, inizio = 0) {
    const denti = Array.from({ length: N }, (_, x) => (x >= inizio && (x - inizio) % r === 0 ? 1 : 0)),
        q = 1 / Math.sqrt(denti.reduce((s, v) => s + v, 0));
    return denti.map(v => v * q);
}

/** Il circuito: per ogni qubit, dal più alto, una H e le rotazioni comandate da quelli sotto; poi gli scambi. `taglio` tiene
 * soltanto i controlli a distanza minore di quel numero. Ogni porta dice a quale qubit di uscita lavora. */
export function circuitoFourier(n, { taglio = n, scambi = true, inversa = false } = {}) {
    const porte = [];
    for (let q = n - 1; q >= 0; q--) {
        porte.push({ p: 'H', con: [], su: [q] });
        for (let k = q - 1; k >= 0; k--)
            if (q - k < taglio) porte.push({ p: 'P', con: [k], su: [q], a: Math.PI / 2 ** (q - k) });
    }
    if (scambi) for (let q = 0; q < Math.floor(n / 2); q++) porte.push({ p: 'SWAP', con: [], su: [n - 1 - q, q] });
    if (!inversa) return circuito(n, porte);
    return circuito(
        n,
        porte.toReversed().map(g => ('a' in g ? { ...g, a: -g.a } : g))
    );
}
/** Quante porte servono: H, rotazioni controllate, scambi. */
export const porteFourier = (n, taglio = n) => {
    const giri = Array.from({ length: n }, (_, q) => Math.min(q, taglio - 1)).reduce((s, v) => s + v, 0);
    return { h: n, giri, scambi: Math.floor(n / 2) };
};
/** Quanto il circuito tagliato si allontana da quello intero, al più: la somma degli angoli buttati via. */
export const erroreTaglio = (n, taglio) => {
    let s = 0;
    for (let d = taglio; d < n; d++) s += (n - d) * 2 * Math.sin(Math.PI / 2 ** d / 2);
    return s;
};
/** La lancetta del qubit di uscita k quando l'ingresso è |x⟩, in giri: x·2^k/2^n, senza i giri interi. */
export const lancetta = (n, x, k) => ((((x * 2 ** k) / 2 ** n) % 1) + 1) % 1;
/** La fase del termine |y⟩, in giri. */
export const faseTermine = (N, x, y) => ((x * y) % N) / N;
/** La direzione, in giri, di un qubit che sta sull'equatore, o null se sta su un polo o è intrecciato. */
export function direzione(s, q) {
    const m = 1 << q;
    let [re, im] = [0, 0];
    for (let i = 0; i < s.re.length; i++) {
        if (i & m) continue;
        const j = i | m;
        re += s.re[i] * s.re[j] + s.im[i] * s.im[j];
        im += s.re[i] * s.im[j] - s.im[i] * s.re[j];
    }
    if (Math.hypot(re, im) < 0.5 - 1e-6) return null;
    const t = Math.atan2(im, re) / GIRO;
    return Math.abs(t) < 1e-9 ? 0 : (t + 1) % 1;
}

/** La somma di T. Draper: il registro contiene x, si trasforma, ogni qubit k gira di b·2^k/2^n, si torna indietro. */
export function sommaConLeFasi(n, x, b) {
    const N = 2 ** n,
        prima = Array.from({ length: n }, (_, k) => lancetta(n, x, k)),
        giri = Array.from({ length: n }, (_, k) => lancetta(n, b, k)),
        dopo = prima.map((v, k) => (v + giri[k]) % 1);
    return { prima, giri, dopo, somma: (((x + b) % N) + N) % N };
}
/** La stessa somma con il circuito vero: serve alle prove. */
export function circuitoSomma(n, b) {
    const avanti = circuitoFourier(n),
        indietro = circuitoFourier(n, { inversa: true }),
        giri = Array.from({ length: n }, (_, k) => ({ p: 'P', con: [], su: [k], a: GIRO * lancetta(n, b, k) }));
    return circuito(n, [...avanti.porte, ...giri, ...indietro.porte]);
}
/** Lo stato dopo il circuito di Fourier, partendo da una configurazione. */
export const fourierDi = (n, x, opzioni) => finale(circuitoFourier(n, opzioni), x);
/** Gli stati a ogni passo, partendo da |x⟩. */
export function passiFourier(n, x, opzioni) {
    const C = circuitoFourier(n, opzioni),
        via = [finale(circuito(n, []), x)];
    for (const g of C.porte) via.push(applica(via.at(-1), g));
    return { C, via };
}
