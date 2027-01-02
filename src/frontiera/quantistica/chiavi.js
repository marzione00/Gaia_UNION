/** La distribuzione di chiavi con lo schema BB84 (3.24.0): uno scambio fotone per fotone, l'intercettazione con una base
 * qualunque, la correzione degli errori con le parità, l'accorciamento della chiave, la fibra con le sue perdite. */
import { generatore } from '../probabilita.js';

/** L'entropia di una moneta che cade su un lato con probabilità p. */
export const entropiaBinaria = p => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));

/** La polarizzazione di un fotone in gradi: base + (0) o × (1), bit 0 o 1. */
export const gradiDi = (base, bit) => 45 * base + 90 * bit;
/** La probabilità di leggere 1 con un filtro ad `angolo` gradi su un fotone polarizzato a `gradi`. */
export const leggeUno = (gradi, angolo) => Math.sin(((gradi - angolo) * Math.PI) / 180) ** 2;

/** `n` fotoni, uno per uno. Eva ne ferma una parte `eva` e li misura con un filtro: a `angolo` gradi, oppure a sorte fra le due
 * basi se `angolo` è null; poi rispedisce ciò che ha letto. */
export function scambioBB84({ n, eva = 0, angolo = null, seme = 1 }) {
    const caso = generatore(seme),
        moneta = () => +(caso() < 0.5);
    return Array.from({ length: n }, () => {
        const a = moneta(),
            A = moneta(),
            B = moneta(),
            ferma = caso() < eva,
            [E, r, s] = [moneta(), caso(), caso()];
        let gradi = gradiDi(A, a),
            e = null;
        if (ferma) {
            const filtro = angolo ?? 45 * E;
            e = +(r < leggeUno(gradi, filtro));
            gradi = filtro + 90 * e;
        }
        const b = +(s < leggeUno(gradi, 45 * B));
        return {
            a,
            A,
            B,
            b,
            E: ferma ? (angolo === null ? E : angolo) : null,
            e,
            tenuto: A === B,
            errore: A === B && a !== b
        };
    });
}
/** Che cosa ottiene Eva misurando tutti i fotoni con un filtro ad `angolo` gradi: errori che lascia nelle due basi, probabilità di
 * indovinare il bit, bit di informazione per posizione tenuta. */
export function intercetta(angolo) {
    const t = (angolo * Math.PI) / 180,
        giusto = [Math.cos(t) ** 2, Math.cos(t - Math.PI / 4) ** 2],
        errori = giusto.map(p => 2 * p * (1 - p)),
        meglio = giusto.map(p => Math.max(p, 1 - p));
    return {
        giusto,
        errori,
        errore: (errori[0] + errori[1]) / 2,
        indovina: (meglio[0] + meglio[1]) / 2,
        bit: 1 - (entropiaBinaria(giusto[0]) + entropiaBinaria(giusto[1])) / 2
    };
}
/** La probabilità che `k` confronti scoprano almeno un errore, se ciascuno sbaglia con probabilità Q. */
export const scoperta = (Q, k) => 1 - (1 - Q) ** k;

/** I bit segreti per ogni bit tenuto, con errore Q: due volte l'entropia se ne va, una per correggere e una per cancellare ciò che
 * Eva può sapere. `f` dice quanto la correzione vera spende più del minimo. */
export const resaBB84 = (Q, f = 1) => Math.max(0, 1 - (1 + f) * entropiaBinaria(Q));
/** L'errore oltre il quale non resta nulla. */
export function sogliaBB84(f = 1) {
    let [a, b] = [0, 0.5];
    for (let k = 0; k < 60; k++) {
        const m = (a + b) / 2;
        if (1 - (1 + f) * entropiaBinaria(m) > 0) a = m;
        else b = m;
    }
    return a;
}

/** Due chiavi lunghe `n` che differiscono in ogni posto con probabilità Q. */
export function dueChiavi(n, Q, seme = 1) {
    const caso = generatore(seme),
        ada = Array.from({ length: n }, () => +(caso() < 0.5));
    return { ada, bruno: ada.map(x => (caso() < Q ? 1 - x : x)) };
}
const parita = (chiave, posti) => posti.reduce((s, k) => s ^ chiave[k], 0);
/** La correzione a blocchi: si confronta la parità di ogni blocco, e dove non torna si dimezza il blocco finché resta un bit solo.
 * Dal secondo giro i posti si rimescolano e i blocchi raddoppiano. Restituisce un passo per ogni blocco. */
export function riconcilia({ ada, bruno }, lungo, giri = 2, seme = 7) {
    const caso = generatore(seme),
        b = [...bruno],
        passi = [];
    let dette = 0,
        ordine = ada.map((_, k) => k);
    for (let g = 0; g < giri; g++) {
        if (g) {
            ordine = [...ordine];
            for (let k = ordine.length - 1; k > 0; k--) {
                const j = Math.floor(caso() * (k + 1));
                [ordine[k], ordine[j]] = [ordine[j], ordine[k]];
            }
        }
        const passo = lungo * 2 ** g;
        for (let da = 0; da < ordine.length; da += passo) {
            let posti = ordine.slice(da, da + passo);
            const blocco = posti;
            dette++;
            const diverso = parita(ada, posti) !== parita(b, posti);
            let corretto = null;
            if (diverso) {
                while (posti.length > 1) {
                    const meta = posti.slice(0, Math.ceil(posti.length / 2));
                    dette++;
                    posti = parita(ada, meta) !== parita(b, meta) ? meta : posti.slice(meta.length);
                }
                [corretto] = posti;
                b[corretto] ^= 1;
            }
            passi.push({ giro: g, blocco, diverso, corretto, dette, errori: ada.filter((x, k) => x !== b[k]).length });
        }
    }
    return { chiave: b, passi, dette };
}

/** Una linea con laser attenuato, in cui il numero di fotoni per impulso segue la legge di Poisson con media μ.
 * `esca` distingue chi sa misurare la quota dei fotoni soli (stati esca, caso ideale) da chi deve supporre il peggio. */
export function resaFibra({ km, mu, esca = true, db = 0.2, rivela = 0.2, buio = 1e-6, storto = 0.01, f = 1.16 }) {
    const canale = 10 ** ((-db * km) / 10),
        eta = canale * rivela,
        arriva = -Math.expm1(-eta * mu),
        Q = buio + arriva,
        E = (buio / 2 + storto * arriva) / Q,
        costo = f * Q * entropiaBinaria(E);
    let utile;
    if (esca) {
        const Y1 = buio + eta;
        utile = Y1 * mu * Math.exp(-mu) * (1 - entropiaBinaria((buio / 2 + storto * eta) / Y1));
    } else {
        const sicuri = 1 - (1 - (1 + mu) * Math.exp(-mu)) / Q;
        utile = sicuri > 0 && E / sicuri < 0.5 ? Q * sicuri * (1 - entropiaBinaria(E / sicuri)) : 0;
    }
    return { Q, E, resa: Math.max(0, (utile - costo) / 2) };
}
/** La migliore intensità a una distanza, cercata su una scala di potenze. */
export function migliorMu(opzioni) {
    let meglio = { mu: 0.5, resa: 0 };
    for (let k = 0; k <= 160; k++) {
        const mu = 10 ** (-4 + (4 * k) / 160),
            { resa } = resaFibra({ ...opzioni, mu });
        if (resa > meglio.resa) meglio = { mu, resa };
    }
    return meglio;
}
/** Il massimo di bit segreti per impulso su un collegamento senza ripetitori. */
export const limitePlob = (km, db = 0.2) => -Math.log2(1 - 10 ** ((-db * km) / 10));
