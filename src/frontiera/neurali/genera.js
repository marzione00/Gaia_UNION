/** Inventare esempi nuovi (3.15.0): un codice di due numeri che si apre in una cifra, una campana che ne imita due, il rumore
 * che torna forma passo dopo passo. */
import { uscite } from './densa.js';
import { reteDelCodice } from './pesi.js';
import { sigmoide } from '../apprendimento/classifica.js';
import { generatore } from '../probabilita.js';
import { estraiNormale } from '../statistica/estrai.js';

/** Il punto del piano che riassume una cifra di 64 toni fra 0 e 1. */
export const codifica = toni => Array.from(uscite(reteDelCodice().codifica, toni));
/** La cifra che il disegnatore ricava da un punto del piano. */
export const disegna = z => Array.from(uscite(reteDelCodice().disegna, z), sigmoide);

/** Una somma pesata di campane [peso, media, larghezza] in una dimensione. */
export const miscela = campane => x =>
    campane.reduce((s, [p, m, l]) => s + (p / (l * Math.sqrt(2 * Math.PI))) * Math.exp(-(((x - m) / l) ** 2) / 2), 0);
/** Quanto costa in media, in nat, credere a `q` quando i valori vengono da `p`. L'integrale è una somma su passi uguali. */
export function divario(p, q, [a, b] = [-12, 12], passi = 1200) {
    const h = (b - a) / passi;
    let s = 0;
    for (let k = 0; k <= passi; k++) {
        const x = a + k * h,
            P = p(x);
        if (P > 1e-300) s += (k && k < passi ? 1 : 0.5) * P * Math.log(P / Math.max(q(x), 1e-300)) * h;
    }
    return s;
}
/** La campana sola che imita meglio una miscela, guardando il divario nei due versi: `copre` va da p a q, `sceglie` da q a p.
 * La seconda ricerca parte da più punti e tiene il risultato migliore. */
export function campanaMigliore(campane, verso = 'copre') {
    const p = miscela(campane);
    if (verso === 'copre') {
        const m = campane.reduce((s, [w, c]) => s + w * c, 0),
            v = campane.reduce((s, [w, c, l]) => s + w * (l * l + (c - m) ** 2), 0);
        return { media: m, larga: Math.sqrt(v) };
    }
    let migliore = null;
    for (const [, c, l] of campane) {
        let [m, s] = [c, l],
            passo = 0.3,
            qui = divario(miscela([[1, m, s]]), p);
        while (passo > 1e-4) {
            const vicini = [
                    [m + passo, s],
                    [m - passo, s],
                    [m, s * (1 + passo)],
                    [m, s / (1 + passo)]
                ].map(([a, b]) => [divario(miscela([[1, a, b]]), p), a, b]),
                meglio = vicini.reduce((a, b) => (b[0] < a[0] ? b : a));
            if (meglio[0] < qui - 1e-12) [qui, m, s] = meglio;
            else passo /= 2;
        }
        if (!migliore || qui < migliore.costo - 1e-9) migliore = { media: m, larga: s, costo: qui };
    }
    return { media: migliore.media, larga: migliore.larga };
}

// ---------- il rumore che torna forma ----------
/** Quanto resta del segno di partenza al tempo t fra 0 (tutto) e 1 (niente). */
export const resto = t => Math.cos((Math.PI * Math.min(1, Math.max(0, t))) / 2) ** 2;
/** Un punto dopo che il rumore ha lavorato fino al tempo t. */
export const sporca = (x, t, e) => x.map((v, j) => Math.sqrt(resto(t)) * v + Math.sqrt(1 - resto(t)) * e[j]);
/** La stima migliore del punto pulito, sapendo che gli esempi sono quelli dati, ognuno con una campana larga `alone`: è una
 * media degli esempi, pesati con la loro compatibilità. Con `alone` nullo gli unici punti possibili sono gli esempi stessi. */
export function pulisci(x, t, esempi, alone = 0) {
    const a = resto(t),
        larga = a * alone * alone + 1 - a,
        d = esempi.map(e => e.reduce((s, v, j) => s + (x[j] - Math.sqrt(a) * v) ** 2, 0) / (2 * larga)),
        vicino = Math.min(...d),
        w = d.map(v => Math.exp(vicino - v)),
        tot = w.reduce((s, v) => s + v, 0),
        tira = (Math.sqrt(a) * alone * alone) / larga;
    return x.map((_, j) =>
        esempi.reduce((s, e, i) => s + (w[i] / tot) * (e[j] + tira * (x[j] - Math.sqrt(a) * e[j])), 0)
    );
}
/** Il rumore che spiega x al tempo t, se il punto pulito è `pulito`. */
const rumoreIn = (x, t, pulito) => x.map((v, j) => (v - Math.sqrt(resto(t)) * pulito[j]) / Math.sqrt(1 - resto(t)));
/** Dal rumore a un esempio nuovo in `passi` passi, senza altro caso oltre al punto di partenza. `scelti` sono gli esempi della
 * classe chiesta: con `guida` 0 si ignorano, con 1 si usano soltanto loro, oltre 1 si esagera la differenza. */
export function togliRumore(x, esempi, { passi = 40, alone = 0.05, scelti = null, guida = 1 } = {}) {
    const via = [x];
    for (let k = passi; k > 0; k--) {
        const t = (k / passi) * 0.999,
            poi = ((k - 1) / passi) * 0.999,
            qui = via.at(-1),
            tutti = rumoreIn(qui, t, pulisci(qui, t, esempi, alone)),
            e = scelti
                ? rumoreIn(qui, t, pulisci(qui, t, scelti, alone)).map((v, j) => tutti[j] + guida * (v - tutti[j]))
                : tutti,
            pulito = qui.map((v, j) => (v - Math.sqrt(1 - resto(t)) * e[j]) / Math.sqrt(resto(t)));
        via.push(poi > 0 ? sporca(pulito, poi, e) : pulito);
    }
    return via;
}
/** Più punti di partenza a caso, uno per esempio da inventare. */
export function partenze(quanti, seme = 1, misure = 2) {
    const r = generatore(seme);
    return Array.from({ length: quanti }, () => Array.from({ length: misure }, () => estraiNormale(r)));
}
/** Quanto dista ogni punto inventato dall'esempio più vicino. */
export const novita = (punti, esempi) =>
    punti.map(p => Math.min(...esempi.map(e => Math.hypot(...e.map((v, j) => v - p[j])))));
