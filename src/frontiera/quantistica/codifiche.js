/** Dati dentro uno stato quantistico (3.22.0): codifiche, somiglianze fra stati, circuiti che imparano una curva, somiglianze che
 * svaniscono quando i qubit sono tanti. */
import { ruota } from '../bloch.js';
import { circuito, finale } from '../circuiti.js';
import { generatore } from '../probabilita.js';
import { somiglianza } from './catene.js';

/** Un numero per qubit, scritto come angolo: la somiglianza è un prodotto di coseni. */
export const nucleoAngoli =
    ({ scala = 1 } = {}) =>
    (a, b) =>
        a.reduce((p, x, j) => p * Math.cos((scala * (x - b[j])) / 2) ** 2, 1);
/** Il circuito di V. Havlíček e altri (2019) per due misure: H, una fase per ogni qubit e una per la coppia, due volte. */
export const circuitoIncrociato = ([x, y], volte = 2) => {
    const porta = (p, q, a, con = []) => ({ p, su: [q], con, ...(a === undefined ? {} : { a }) }),
        incrocio = 2 * (Math.PI - x) * (Math.PI - y);
    return circuito(
        2,
        Array.from({ length: volte }, () => [
            porta('H', 0),
            porta('H', 1),
            porta('P', 0, 2 * x),
            porta('P', 1, 2 * y),
            porta('X', 1, undefined, [0]),
            porta('P', 1, incrocio),
            porta('X', 1, undefined, [0])
        ]).flat()
    );
};
export function nucleoIncrociato({ scala = 1, volte = 2 } = {}) {
    const visti = new Map(),
        stato = p => {
            const chiave = p.join();
            if (!visti.has(chiave))
                visti.set(
                    chiave,
                    finale(
                        circuitoIncrociato(
                            p.map(v => scala * v),
                            volte
                        )
                    )
                );
            return visti.get(chiave);
        };
    return (a, b) => somiglianza(stato(a), stato(b));
}
/** Un vettore di 2ⁿ numeri scritto nelle ampiezze: serve soltanto che il quadrato della lunghezza valga uno. */
export function ampiezzeDi(dati) {
    const lungo = Math.hypot(...dati);
    return { lungo, ampiezze: dati.map(v => v / lungo) };
}

/** Un qubit che riceve lo stesso numero più volte, con giri regolabili fra l'una e l'altra. `angoli` contiene due giri, attorno a
 * y e a z, per ognuno degli strati e per l'inizio. Restituisce il valore medio di Z. */
export function ricarica(angoli, x) {
    let v = [0, 0, 1];
    for (let k = 0; k < angoli.length; k += 2) {
        if (k) v = ruota(v, [1, 0, 0], x);
        v = ruota(ruota(v, [0, 1, 0], angoli[k]), [0, 0, 1], angoli[k + 1]);
    }
    return v[2];
}
/** I coefficienti di Fourier di una funzione con periodo 2π, fino alla frequenza `massima`: costante, coseni, seni. */
export function armonicheDi(f, massima) {
    const N = 4 * massima + 4,
        punti = Array.from({ length: N }, (_, j) => (2 * Math.PI * j) / N),
        y = punti.map(f),
        media = g => punti.reduce((s, x, j) => s + y[j] * g(x), 0) / N;
    return {
        costante: media(() => 1),
        coseni: Array.from({ length: massima }, (_, k) => 2 * media(x => Math.cos((k + 1) * x))),
        seni: Array.from({ length: massima }, (_, k) => 2 * media(x => Math.sin((k + 1) * x)))
    };
}
export const BERSAGLI = {
    onda: x => 0.8 * Math.sin(x),
    doppia: x => 0.45 * Math.cos(x) + 0.4 * Math.sin(2 * x),
    gradino: x => 0.8 * Math.tanh(4 * Math.sin(x)),
    tripla: x => 0.5 * Math.sin(3 * x) - 0.3 * Math.cos(x)
};
/** Addestra `ricarica` a imitare una funzione: discesa con il passo di Adam, derivate dalla regola dello spostamento. Restituisce
 * gli angoli finali e le tappe, una ogni `ogni` giri, con l'errore quadratico medio. */
export function addestraRicarica(f, strati, { giri = 300, passo = 0.1, seme = 1, quanti = 32, ogni = 10 } = {}) {
    const caso = generatore(seme),
        xs = Array.from({ length: quanti }, (_, j) => (2 * Math.PI * j) / quanti),
        ys = xs.map(f),
        errore = a => xs.reduce((s, x, j) => s + (ricarica(a, x) - ys[j]) ** 2, 0) / quanti;
    let a = Array.from({ length: 2 * strati + 2 }, () => 2 * Math.PI * caso() - Math.PI);
    const m = a.map(() => 0),
        v = a.map(() => 0),
        tappe = [{ angoli: a, errore: errore(a) }];
    for (let t = 1; t <= giri; t++) {
        const scarti = xs.map((x, j) => ricarica(a, x) - ys[j]),
            g = a.map((_, k) => {
                const di = e => a.map((w, i) => (i === k ? w + e : w)),
                    [su, giu] = [di(Math.PI / 2), di(-Math.PI / 2)];
                return xs.reduce((s, x, j) => s + scarti[j] * (ricarica(su, x) - ricarica(giu, x)), 0) / quanti;
            });
        a = a.map((w, k) => {
            m[k] = 0.9 * m[k] + 0.1 * g[k];
            v[k] = 0.99 * v[k] + 0.01 * g[k] ** 2;
            return w - (passo * (m[k] / (1 - 0.9 ** t))) / (Math.sqrt(v[k] / (1 - 0.99 ** t)) + 1e-8);
        });
        if (t % ogni === 0) tappe.push({ angoli: a, errore: errore(a) });
    }
    return { angoli: a, errore: errore(a), tappe };
}

/** Le somiglianze fra dati a caso, un angolo uniforme per qubit: in media (1/2)ⁿ, con varianza (3/8)ⁿ − (1/4)ⁿ. */
export function somiglianzeACaso(n, coppie, seme = 1) {
    const caso = generatore(seme),
        punto = () => Array.from({ length: n }, () => 2 * Math.PI * caso()),
        k = nucleoAngoli();
    return Array.from({ length: coppie }, () => k(punto(), punto()));
}
export const mediaSomiglianza = n => ({ media: 0.5 ** n, varianza: (3 / 8) ** n - (1 / 4) ** n });
/** Quante esecuzioni servono per conoscere una somiglianza `k` con un errore relativo dato. */
export const colpiPerSomiglianza = (k, errore) => Math.ceil((1 - k) / (k * errore ** 2) - 1e-9);
