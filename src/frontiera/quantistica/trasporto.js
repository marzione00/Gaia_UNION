/** Comunicare con una coppia intrecciata (3.24.0): due bit dentro un qubit, lo stato trasferito con due bit, le coppie imperfette
 * e la loro distillazione, le catene di collegamenti. Una coppia imperfetta è una miscela dei quattro stati di Bell, scritta
 * con i quattro pesi [Φ⁺, Φ⁻, Ψ⁺, Ψ⁻]; il primo è la fedeltà. */
import { applica, base, circuito, stati } from '../circuiti.js';
import { entropia } from '../probabilita.js';

/** Le porte di Ada per ciascun messaggio di due bit: la cifra di sinistra chiede Z, quella di destra X. */
export const CODIFICHE = { '00': '', '01': 'X', 10: 'Z', 11: 'XZ' };
const porta = (p, su, con = []) => ({ p, su: [su], con });
/** Le porte della codifica superdensa: la coppia, le porte di Ada sul qubit 1, la lettura di Bruno. */
export const portesuperdense = messaggio => [
    porta('H', 1),
    porta('X', 0, [1]),
    ...[...CODIFICHE[messaggio]].map(p => porta(p, 1)),
    porta('X', 0, [1]),
    porta('H', 1)
];
/** Gli stati del registro dopo ogni porta. */
export const superdensa = messaggio => stati(circuito(2, portesuperdense(messaggio)));

/** Il teletrasporto: il qubit 2 porta lo stato da spedire, 1 e 0 sono le metà di Ada e di Bruno. `esito` è la coppia di
 * cifre lette da Ada, [qubit 2, qubit 1]. Restituisce un passo per ogni momento, con lo stato dei tre qubit. */
export function teletrasporto(theta, phi, [m2, m1]) {
    const inizio = [
            { p: 'RY', su: [2], con: [], a: theta },
            { p: 'P', su: [2], con: [], a: phi }
        ].reduce(applica, base(3)),
        passi = [{ nome: 'partenza', s: inizio }],
        avanti = (nome, s) => passi.push({ nome, s });
    avanti('coppia', [porta('H', 1), porta('X', 0, [1])].reduce(applica, inizio));
    avanti('legame', applica(passi.at(-1).s, porta('X', 1, [2])));
    avanti('mescola', applica(passi.at(-1).s, porta('H', 2)));
    const prima = passi.at(-1).s,
        tiene = i => ((i >> 2) & 1) === m2 && ((i >> 1) & 1) === m1,
        p = prima.re.reduce((t, a, i) => t + (tiene(i) ? a * a + prima.im[i] ** 2 : 0), 0),
        k = 1 / Math.sqrt(p);
    avanti('misura', {
        n: 3,
        re: prima.re.map((a, i) => (tiene(i) ? a * k : 0)),
        im: prima.im.map((a, i) => (tiene(i) ? a * k : 0))
    });
    passi.at(-1).p = p;
    avanti('correzione X', m1 ? applica(passi.at(-1).s, porta('X', 0)) : passi.at(-1).s);
    avanti('correzione Z', m2 ? applica(passi.at(-1).s, porta('Z', 0)) : passi.at(-1).s);
    return passi;
}

/** I pesi di una coppia con fedeltà F, secondo il difetto: `bianco` sparge il resto su tutti e tre gli altri stati, `fase` lo
 * mette in Φ⁻, `scambio` in Ψ⁺. */
export const coppiaCon = (F, difetto = 'bianco') =>
    ({
        bianco: [F, (1 - F) / 3, (1 - F) / 3, (1 - F) / 3],
        fase: [F, 1 - F, 0, 0],
        scambio: [F, 0, 1 - F, 0]
    })[difetto];
/** I bit che passano con la codifica superdensa su una coppia imperfetta: due meno l'entropia dei pesi. */
export const bitSuperdensi = pesi => 2 - entropia(pesi);
/** Lo stato che arriva a Bruno, come punto della sfera: ogni errore è una porta Z, X o XZ in più. */
export function arriva([f, z, x, y], [a, b, c]) {
    return [(f - z + x - y) * a, (f - z - x + y) * b, (f + z - x - y) * c];
}
/** Quanto lo stato arrivato somiglia a quello spedito. */
export const fedeltaDi = (pesi, v) => (1 + arriva(pesi, v).reduce((s, x, k) => s + x * v[k], 0)) / 2;
/** La media su tutti gli stati spediti, e quella di chi misura e riprepara senza nessuna coppia. */
export const fedeltaTrasporto = F => (2 * F + 1) / 3;
export const SENZA_COPPIA = 2 / 3;

/** La distillazione di Bennett e colleghi: due coppie di Werner con fedeltà F, una CNOT per parte, si tiene la prima se le
 * letture della seconda coincidono. */
export function distilla(F) {
    const g = (1 - F) / 3,
        p = F * F + 2 * F * g + 5 * g * g;
    return { p, F: (F * F + g * g) / p };
}
/** I giri di distillazione fino alla fedeltà voluta: quanto si sale e quante coppie di partenza servono in media per una. */
export function scalaDistilla(F, meta = 0.99, massimo = 12) {
    const scala = [{ F, coppie: 1 }];
    while (scala.at(-1).F < meta && scala.length <= massimo && F > 0.5) {
        const q = scala.at(-1),
            d = distilla(q.F);
        scala.push({ F: d.F, coppie: (2 * q.coppie) / d.p });
    }
    return scala;
}

/** La fedeltà di una coppia ottenuta unendo `n` collegamenti di Werner uguali. */
export const fedeltaCatena = (F, n) => 0.25 + 0.75 * ((4 * F - 1) / 3) ** n;
/** La probabilità che un fotone superi `km` di fibra, con `db` decibel per chilometro. */
export const passaFibra = (km, db = 0.2) => 10 ** ((-db * km) / 10);
/** Il numero medio di tentativi perché `n` collegamenti, ciascuno con probabilità p a giro, siano tutti pronti. */
export function tentativi(p, n) {
    let attesi = 0;
    // P(non tutti pronti dopo k giri) = 1 − (1 − (1 − p)^k)^n, sommata su k: in formula chiusa con i binomiali
    for (let k = 1, c = n; k <= n; c = (c * (n - k)) / (k + 1), k++)
        attesi += ((k % 2 ? 1 : -1) * c) / -Math.expm1(k * Math.log1p(-p));
    return attesi;
}
/** Una linea lunga `km` divisa in `n` tratti con memorie: durata di un giro, tempo medio per una coppia, fedeltà finale. La luce
 * in fibra fa 200.000 km al secondo, e ogni tentativo aspetta la risposta dall'altro capo del tratto. */
export function ripetitori({ km, n, F, db = 0.2 }) {
    const giro = km / n / 2e5,
        p = passaFibra(km / n, db),
        giri = tentativi(p, n);
    return { giro, p, giri, secondi: giro * giri, F: fedeltaCatena(F, n) };
}
