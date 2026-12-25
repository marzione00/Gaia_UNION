/** Integrali in due variabili: colonne su una griglia, sezioni una dopo l'altra, cambi di variabili. */
import { gradiente } from './derivate.js';
import { integrale } from './integrali.js';

/** Le colonne che coprono una regione: una griglia n × n sul rettangolo, con l'altezza presa al centro di ogni cella. Le
 * celle con il centro fuori dalla regione restano vuote. */
export function colonne(f, { x: [a, b], y: [c, d] }, n, dentro = () => true) {
    const dx = (b - a) / n,
        dy = (d - c) / n,
        elenco = [];
    for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
            const x = a + (i + 0.5) * dx,
                y = c + (j + 0.5) * dy;
            if (dentro(x, y)) elenco.push({ x, y, dx, dy, z: f(x, y), volume: f(x, y) * dx * dy });
        }
    return elenco;
}

/** L'area della sezione in x: l'integrale di f fra le due curve che chiudono la regione. */
export const sezione = (f, sotto, sopra) => x => integrale(y => f(x, y), sotto(x), sopra(x), 16);
/** L'integrale doppio, sezione dopo sezione. */
export const doppio = (f, [a, b], sotto, sopra, quante = 80) => integrale(sezione(f, sotto, sopra), a, b, quante);

/** Il determinante delle derivate di una mappa (x, y) = (X, Y) nel punto { u, v }. */
export function jacobiano([X, Y], punto) {
    const x = gradiente(X, punto),
        y = gradiente(Y, punto);
    return x.u * y.v - x.v * y.u;
}

/** L'area di un poligono chiuso, positiva se i vertici girano in senso antiorario. */
export const area = punti =>
    punti.reduce((s, [x, y], k) => {
        const [p, q] = punti[(k + 1) % punti.length];
        return s + (x * q - p * y) / 2;
    }, 0);

/** Il contorno di un rettangolo [u0, u1] × [v0, v1], in senso antiorario, con `passi` punti per lato: lo si trasforma con
 * una mappa per vedere dove finisce. */
export function contorno([u0, u1], [v0, v1], passi = 16) {
    const lato = (da, a) =>
        Array.from({ length: passi }, (_, k) => da.map((valore, i) => valore + ((a[i] - valore) * k) / passi));
    const [A, B, C, D] = [
        [u0, v0],
        [u1, v0],
        [u1, v1],
        [u0, v1]
    ];
    return [...lato(A, B), ...lato(B, C), ...lato(C, D), ...lato(D, A)];
}
