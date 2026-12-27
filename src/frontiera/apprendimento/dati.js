/** I dati e le nuvole di punti delle lezioni sull'apprendimento (3.14.0). */
import { generatore } from '../probabilita.js';
import { estraiNormale } from '../statistica/estrai.js';

/** Lunghezza e larghezza dei petali, in centimetri, di cinquanta Iris versicolor e cinquanta Iris virginica raccolte da Edgar
 * Anderson e pubblicate da R. A. Fisher nel 1936; archivio UCI, «Iris», licenza CC BY 4.0. */
export const PETALI = [
    [
        [4.7, 1.4],
        [4.5, 1.5],
        [4.9, 1.5],
        [4, 1.3],
        [4.6, 1.5],
        [4.5, 1.3],
        [4.7, 1.6],
        [3.3, 1],
        [4.6, 1.3],
        [3.9, 1.4],
        [3.5, 1],
        [4.2, 1.5],
        [4, 1],
        [4.7, 1.4],
        [3.6, 1.3],
        [4.4, 1.4],
        [4.5, 1.5],
        [4.1, 1],
        [4.5, 1.5],
        [3.9, 1.1],
        [4.8, 1.8],
        [4, 1.3],
        [4.9, 1.5],
        [4.7, 1.2],
        [4.3, 1.3],
        [4.4, 1.4],
        [4.8, 1.4],
        [5, 1.7],
        [4.5, 1.5],
        [3.5, 1],
        [3.8, 1.1],
        [3.7, 1],
        [3.9, 1.2],
        [5.1, 1.6],
        [4.5, 1.5],
        [4.5, 1.6],
        [4.7, 1.5],
        [4.4, 1.3],
        [4.1, 1.3],
        [4, 1.3],
        [4.4, 1.2],
        [4.6, 1.4],
        [4, 1.2],
        [3.3, 1],
        [4.2, 1.3],
        [4.2, 1.2],
        [4.2, 1.3],
        [4.3, 1.3],
        [3, 1.1],
        [4.1, 1.3]
    ],
    [
        [6, 2.5],
        [5.1, 1.9],
        [5.9, 2.1],
        [5.6, 1.8],
        [5.8, 2.2],
        [6.6, 2.1],
        [4.5, 1.7],
        [6.3, 1.8],
        [5.8, 1.8],
        [6.1, 2.5],
        [5.1, 2],
        [5.3, 1.9],
        [5.5, 2.1],
        [5, 2],
        [5.1, 2.4],
        [5.3, 2.3],
        [5.5, 1.8],
        [6.7, 2.2],
        [6.9, 2.3],
        [5, 1.5],
        [5.7, 2.3],
        [4.9, 2],
        [6.7, 2],
        [4.9, 1.8],
        [5.7, 2.1],
        [6, 1.8],
        [4.8, 1.8],
        [4.9, 1.8],
        [5.6, 2.1],
        [5.8, 1.6],
        [6.1, 1.9],
        [6.4, 2],
        [5.6, 2.2],
        [5.1, 1.5],
        [5.6, 1.4],
        [6.1, 2.3],
        [5.6, 2.4],
        [5.5, 1.8],
        [4.8, 1.8],
        [5.4, 2.1],
        [5.6, 2.4],
        [5.1, 2.3],
        [5.1, 1.9],
        [5.9, 2.3],
        [5.7, 2.5],
        [5.2, 2.3],
        [5, 1.9],
        [5.2, 2],
        [5.4, 2.3],
        [5.1, 1.8]
    ]
];
export const SPECIE = ['versicolor', 'virginica'];
/** Le 2201 persone del Titanic: classe (0, 1, 2 e 3 per l'equipaggio), sesso (0 uomo, 1 donna), età (0 adulto, 1 bambino),
 * salvati, morti. Conteggi di R. J. M. Dawson, 1995. */
export const TITANIC = [
    [0, 0, 0, 57, 118],
    [0, 0, 1, 5, 0],
    [0, 1, 0, 140, 4],
    [0, 1, 1, 1, 0],
    [1, 0, 0, 14, 154],
    [1, 0, 1, 11, 0],
    [1, 1, 0, 80, 13],
    [1, 1, 1, 13, 0],
    [2, 0, 0, 75, 387],
    [2, 0, 1, 13, 35],
    [2, 1, 0, 76, 89],
    [2, 1, 1, 14, 17],
    [3, 0, 0, 192, 670],
    [3, 1, 0, 20, 3]
];
/** Nuvole attorno a più centri: `gruppi` elenca centro, larghezza (una per asse) e quanti punti. */
export function macchie(gruppi, seme = 1) {
    const r = generatore(seme);
    return gruppi.map(({ centro: [x, y], larga: [a, b], quanti, giro = 0 }) =>
        Array.from({ length: quanti }, () => {
            const u = estraiNormale(r, 0, a),
                v = estraiNormale(r, 0, b);
            return [x + u * Math.cos(giro) - v * Math.sin(giro), y + u * Math.sin(giro) + v * Math.cos(giro)];
        })
    );
}
/** Due mezzelune che si abbracciano. */
export function lune(n, rumore = 0.12, seme = 1) {
    const r = generatore(seme),
        e = () => estraiNormale(r, 0, rumore),
        t = Array.from({ length: n }, () => Math.PI * r());
    return [
        t.map(a => [Math.cos(a) + e(), Math.sin(a) + e()]),
        t.map(a => [1 - Math.cos(a) + e(), 0.5 - Math.sin(a) + e()])
    ];
}
/** Un disco e l'anello che lo circonda. */
export function anelli(n, rumore = 0.1, seme = 1) {
    const r = generatore(seme);
    return [0.55, 1.6].map(raggio =>
        Array.from({ length: n }, () => {
            const a = 2 * Math.PI * r(),
                d = raggio + estraiNormale(r, 0, rumore);
            return [d * Math.cos(a), d * Math.sin(a)];
        })
    );
}
/** Le curve da indovinare e le loro misure disturbate. */
export const CURVE = {
    onda: x => Math.sin(2 * Math.PI * x),
    gobba: x => 2 * x * Math.exp(1.2 - 3 * x) - 0.6,
    gradino: x => (x < 0.45 ? -0.6 : 0.7)
};
export function misure(curva, n, rumore, seme = 1, posti = null) {
    const r = generatore(seme),
        // un posto a caso in ognuno degli n tratti uguali: sparsi, e senza grandi vuoti
        x = posti ?? Array.from({ length: n }, (_, k) => (k + r()) / n);
    return { x, y: x.map(v => CURVE[curva](v) + estraiNormale(r, 0, rumore)) };
}
