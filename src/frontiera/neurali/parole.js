/** Testi e parole (3.15.0): pezzi che si fondono, la parola che segue le ultime, i modi di scegliere fra quelle possibili. */
import { generatore } from '../probabilita.js';

/** Le parole di un testo, in minuscolo; l'apostrofo chiude la parola che lo porta, e il segno che chiude una frase vale come
 * parola. */
export const parole = testo => testo.toLowerCase().match(/\p{L}+['’](?=\p{L})|[\p{L}\d]+|[.!?]/gu) ?? [];
/** Le parole rimesse in fila, con gli spazi dove servono. */
export const inFila = p =>
    p.reduce((t, w, k) => t + (!k || /['’]$/.test(p[k - 1]) || /^[.!?]$/.test(w) ? '' : ' ') + w, '');

/** Fusioni successive: si parte dalle lettere, e a ogni giro la coppia di vicini più frequente diventa un pezzo solo. Le
 * parole si contano una volta sola, con quante volte compaiono; un segno in fondo dice dove finiscono. */
export function fondi(testo, giri) {
    const conta = new Map();
    for (const p of parole(testo)) if (p.length > 1 || /\p{L}/u.test(p)) conta.set(p, (conta.get(p) ?? 0) + 1);
    const voci = Array.from(conta, ([p, n]) => ({ pezzi: [...p, '_'], n })),
        fusioni = [];
    for (let g = 0; g < giri; g++) {
        const coppie = new Map();
        for (const { pezzi, n } of voci)
            for (let k = 0; k + 1 < pezzi.length; k++) {
                const c = pezzi[k] + ' ' + pezzi[k + 1];
                coppie.set(c, (coppie.get(c) ?? 0) + n);
            }
        let scelta = null;
        for (const [c, n] of coppie)
            if (!scelta || n > scelta[1] || (n === scelta[1] && c < scelta[0])) scelta = [c, n];
        if (!scelta || scelta[1] < 2) break;
        const [a, b] = scelta[0].split(' ');
        fusioni.push({ a, b, quante: scelta[1] });
        for (const v of voci) v.pezzi = unisci(v.pezzi, a, b);
    }
    return fusioni;
}
export function unisci(pezzi, a, b) {
    const o = [];
    for (let k = 0; k < pezzi.length; k++)
        if (pezzi[k] === a && pezzi[k + 1] === b) {
            o.push(a + b);
            k++;
        } else o.push(pezzi[k]);
    return o;
}
/** Una parola tagliata con le fusioni imparate, nell'ordine in cui sono nate. */
export const taglia = (parola, fusioni) =>
    fusioni.reduce((pezzi, { a, b }) => unisci(pezzi, a, b), [...parola.toLowerCase(), '_']);

/** Chi segue chi: per ogni gruppo di `ordine - 1` parole, quante volte è venuta ognuna delle altre. Tiene anche i gruppi più
 * corti, per quando quello lungo è nuovo. */
export function seguiti(testo, ordine = 3) {
    const p = Array.isArray(testo) ? testo : parole(testo),
        tavole = Array.from({ length: ordine }, () => new Map());
    for (let i = 0; i < p.length; i++)
        for (let k = 0; k < ordine && k <= i; k++) {
            const prima = p.slice(i - k, i).join(' ');
            if (!tavole[k].has(prima)) tavole[k].set(prima, new Map());
            const t = tavole[k].get(prima);
            t.set(p[i], (t.get(p[i]) ?? 0) + 1);
        }
    return { ordine, tavole, quante: p.length, diverse: new Set(p).size };
}
/** Le parole possibili dopo quelle date, dalla più frequente, con la loro quota; `usate` dice quante parole di contesto sono
 * servite. */
export function dopo(M, prima) {
    for (let k = Math.min(M.ordine - 1, prima.length); k >= 0; k--) {
        const t = M.tavole[k].get(prima.slice(prima.length - k).join(' '));
        if (!t) continue;
        const tot = [...t.values()].reduce((a, b) => a + b, 0);
        return {
            usate: k,
            viste: tot,
            voci: Array.from(t, ([parola, n]) => ({ parola, n, p: n / tot })).sort(
                (a, b) => b.n - a.n || (a.parola < b.parola ? -1 : 1)
            )
        };
    }
    return { usate: 0, viste: 0, voci: [] };
}
/** Le quote dopo una temperatura, dopo aver tenuto le prime `prime` e il gruppo più piccolo che raccoglie `massa`. */
export function filtra(p, { temperatura = 1, prime = Infinity, massa = 1 } = {}) {
    const ordine = p.map((_, i) => i).sort((a, b) => p[b] - p[a] || a - b),
        alto = Math.max(...p),
        calde = p.map(v => (v > 0 ? Math.exp(Math.log(v / alto) / Math.max(temperatura, 1e-6)) : 0)),
        tot = calde.reduce((a, b) => a + b, 0),
        q = calde.map(v => v / tot);
    let raccolta = 0;
    const tenute = new Set();
    for (const [posto, i] of ordine.entries()) {
        if (posto >= prime || (posto && raccolta >= massa - 1e-12)) break;
        tenute.add(i);
        raccolta += q[i];
    }
    return q.map((v, i) => (tenute.has(i) ? v / raccolta : 0));
}
/** Una scelta a sorte secondo le quote. */
export function pesca(p, r) {
    let u = r();
    for (let k = 0; k < p.length; k++) if ((u -= p[k]) < 0) return k;
    return p.findLastIndex(v => v > 0);
}
/** Scrive `quante` parole, una alla volta, ognuna scelta guardando le ultime. */
export function scrivi(M, inizio, quante, { seme = 1, ...scelta } = {}) {
    const r = generatore(seme),
        fila = [...inizio];
    for (let k = 0; k < quante; k++) {
        const { voci } = dopo(M, fila);
        if (!voci.length) break;
        const q = filtra(
            voci.map(v => v.p),
            scelta
        );
        fila.push(voci[pesca(q, r)].parola);
    }
    return fila;
}
/** Quanto sorprende un testo mai visto, in parole equiprobabili: ogni livello di contesto presta un po' della sua quota a
 * quello più corto, fino alla quota uguale per tutte. */
export function perplessita(M, testo, presta = 0.75) {
    const p = Array.isArray(testo) ? testo : parole(testo);
    let s = 0;
    for (let i = 0; i < p.length; i++) {
        let q = 1 / (M.diverse + 1);
        for (let k = 0; k < M.ordine && k <= i; k++) {
            const t = M.tavole[k].get(p.slice(i - k, i).join(' '));
            if (!t) break;
            const tot = [...t.values()].reduce((a, b) => a + b, 0);
            q = (Math.max(0, (t.get(p[i]) ?? 0) - presta) + presta * t.size * q) / tot;
        }
        s -= Math.log(q);
    }
    return Math.exp(s / p.length);
}
