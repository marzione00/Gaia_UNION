/** Intervalli di confidenza (3.13.0): per una media, una differenza, una quota; quante volte un metodo colpisce davvero;
 * il ricampionamento; più studi messi insieme. */
import { LEGGI } from '../probabilita.js';
import { deviazione, media, quantileDi, somma, varianza } from './descrivi.js';
import { betaFino, chi, quantile, tDi, zDi } from './distribuzioni.js';
import { FORME, campione, generatore, ripesca } from './estrai.js';

export const intervalloMedia = (v, livello = 0.95) => {
    const e = (tDi(livello, v.length - 1) * deviazione(v)) / Math.sqrt(v.length);
    return [media(v) - e, media(v) + e];
};
/** L'intervallo per la deviazione standard di una campana. */
export const intervalloDeviazione = (v, livello = 0.95) => {
    const g = v.length - 1,
        q = p => quantile(x => chi.F(x, g), p, [0, 2 * g + 10]);
    return [(1 + livello) / 2, (1 - livello) / 2].map(p => Math.sqrt((g * varianza(v)) / q(p)));
};
/** Dove cadrà una osservazione nuova. */
export const intervalloPrevisione = (v, livello = 0.95) => {
    const e = tDi(livello, v.length - 1) * deviazione(v) * Math.sqrt(1 + 1 / v.length);
    return [media(v) - e, media(v) + e];
};
/** La differenza fra due medie con varianze diverse: errore standard e gradi di libertà di Welch. */
export function differenza(a, b, livello = 0.95) {
    const [va, vb] = [a, b].map(v => varianza(v) / v.length),
        errore = Math.sqrt(va + vb),
        gradi = (va + vb) ** 2 / (va ** 2 / (a.length - 1) + vb ** 2 / (b.length - 1)),
        d = media(a) - media(b),
        e = tDi(livello, gradi) * errore;
    return { d, errore, gradi, intervallo: [d - e, d + e] };
}

/** Tre intervalli per una quota, da k successi in n prove. */
export const QUOTE = {
    /** Stima più o meno z errori standard, calcolati sulla stima. */
    semplice(k, n, livello = 0.95) {
        const p = k / n,
            e = zDi(livello) * Math.sqrt((p * (1 - p)) / n);
        return [p - e, p + e];
    },
    /** I valori di p che non sarebbero sorpresi dalla stima (Wilson, 1927). */
    wilson(k, n, livello = 0.95) {
        const z = zDi(livello),
            p = k / n,
            sotto = 1 + (z * z) / n,
            centro = (p + (z * z) / (2 * n)) / sotto,
            e = (z / sotto) * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n));
        return [centro - e, centro + e];
    },
    /** Con la legge binomiale esatta (Clopper e Pearson, 1934). */
    esatto(k, n, livello = 0.95) {
        const a = (1 - livello) / 2;
        return [
            k === 0 ? 0 : quantile(x => betaFino(x, k, n - k + 1), a, [1e-12, 1 - 1e-12]),
            k === n ? 1 : quantile(x => betaFino(x, k + 1, n - k), 1 - a, [1e-12, 1 - 1e-12])
        ];
    }
};
/** Gli intervalli di tutti i risultati possibili, da zero successi a n. */
export const tutteLeQuote = (metodo, n, livello = 0.95) =>
    Array.from({ length: n + 1 }, (_, k) => QUOTE[metodo](k, n, livello));
/** Con che probabilità l'intervallo contiene p, sommata su tutti i risultati possibili. */
export function copertura(metodo, n, p, elenco = tutteLeQuote(metodo, n)) {
    let s = 0;
    elenco.forEach(([a, b], k) => {
        if (a <= p && p <= b) s += LEGGI.binomiale.f(k, { n, p });
    });
    return s;
}
/** `quante` reti lanciate su una media nota: campioni di n dati, larghezza presa da Student oppure dalla campana. */
export function reti({ n, quante = 100, livello = 0.95, moltiplicatore = 'student', forma = 'campana', seme = 1 }) {
    const r = generatore(seme),
        q = moltiplicatore === 'student' ? tDi(livello, n - 1) : zDi(livello);
    return Array.from({ length: quante }, () => {
        const v = campione(r, n, FORME[forma]),
            m = media(v),
            e = (q * deviazione(v)) / Math.sqrt(n);
        return { m, da: m - e, a: m + e, presa: m - e <= 0 && 0 <= m + e };
    });
}
/** Una statistica ricalcolata su molti campioni ripescati dallo stesso campione, con l'intervallo dei percentili. */
export function ricampiona(v, statistica, { quante = 2000, seme = 1, livello = 0.95 } = {}) {
    const r = generatore(seme),
        valori = Array.from({ length: quante }, () => statistica(ripesca(v, r)));
    return {
        valori,
        stima: statistica(v),
        errore: deviazione(valori),
        intervallo: [(1 - livello) / 2, (1 + livello) / 2].map(p => quantileDi(valori, p))
    };
}
/** Più studi sulla stessa quantità, ognuno con stima ed errore standard: pesi, media pesata, quanto si contraddicono. Con
 * `fra` si aggiunge ai pesi la varianza fra gli studi (DerSimonian e Laird). */
export function unisci(studi, { livello = 0.95, fra = false } = {}) {
    const pesi = studi.map(s => 1 / s.errore ** 2),
        pesata = w => somma(studi.map((s, i) => w[i] * s.stima)) / somma(w),
        m = pesata(pesi),
        Q = somma(studi.map((s, i) => pesi[i] * (s.stima - m) ** 2)),
        gradi = studi.length - 1,
        tau2 = Math.max(0, (Q - gradi) / (somma(pesi) - somma(pesi.map(w => w * w)) / somma(pesi))),
        w = fra ? studi.map(s => 1 / (s.errore ** 2 + tau2)) : pesi,
        stima = pesata(w),
        errore = 1 / Math.sqrt(somma(w)),
        e = zDi(livello) * errore;
    return {
        stima,
        errore,
        intervallo: [stima - e, stima + e],
        pesi: w.map(x => x / somma(w)),
        Q,
        gradi,
        p: 1 - chi.F(Q, gradi),
        tau2
    };
}
