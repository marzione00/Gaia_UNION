/** Le porte a un qubit come giri di una sfera (3.17.0). Un giro è una quaterna [w, x, y, z]: la porta è w·I − i(xX + yY + zZ),
 * con w = cos(θ/2) e (x, y, z) = sin(θ/2) per l'asse. Una porta qualunque è un giro moltiplicato per una fase. Gli angoli
 * di questo modulo sono in gradi, tranne dove è scritto. */
import { c, cx } from '../calcolo.js';
import { ruota, scalare } from '../bloch.js';

const RAD = Math.PI / 180,
    R = Math.SQRT1_2,
    norma = v => Math.hypot(...v);
/** Il giro di `gradi` attorno a un asse di lunghezza qualunque. */
export function giro(asse, gradi) {
    const n = norma(asse),
        s = Math.sin((gradi * RAD) / 2) / n;
    return [Math.cos((gradi * RAD) / 2), ...asse.map(v => v * s)];
}
/** Prima `a`, poi `b`: nelle matrici è il prodotto B·A. */
export const poi = (a, b) => [
    b[0] * a[0] - b[1] * a[1] - b[2] * a[2] - b[3] * a[3],
    b[0] * a[1] + b[1] * a[0] + b[2] * a[3] - b[3] * a[2],
    b[0] * a[2] - b[1] * a[3] + b[2] * a[0] + b[3] * a[1],
    b[0] * a[3] + b[1] * a[2] - b[2] * a[1] + b[3] * a[0]
];
/** Una fila di giri, dal primo all'ultimo. */
export const catena = giri => giri.reduce(poi, [1, 0, 0, 0]);
export const contrario = ([w, x, y, z]) => [w, -x, -y, -z];
/** L'asse, lungo uno, e l'angolo fra 0 e 360 gradi. Senza giro l'asse è quello verticale. */
export function asseAngolo([w, ...v]) {
    const n = norma(v);
    if (n < 1e-9) return { asse: [0, 0, 1], angolo: w > 0 ? 0 : 360 };
    return { asse: v.map(x => x / n), angolo: (2 * Math.atan2(n, w)) / RAD };
}
/** Dove finisce un punto della sfera. */
export function porta(q, punto) {
    const { asse, angolo } = asseAngolo(q);
    return ruota(punto, asse, angolo * RAD);
}
/** La matrice di un giro, moltiplicata per e^{iα} se si dà α, in gradi. */
export function matriceDi([w, x, y, z], fase = 0) {
    const e = cx.polare(1, fase * RAD);
    return [
        [c(w, -z), c(-y, -x)],
        [c(y, -x), c(w, z)]
    ].map(r => r.map(v => cx.per(e, v)));
}
/** Il giro e la fase nascosti in una matrice unitaria 2×2. Fra le due scelte possibili si prende quella con w ≥ 0. */
export function diMatrice(U) {
    const det = cx.meno(cx.per(U[0][0], U[1][1]), cx.per(U[0][1], U[1][0]));
    let fase = cx.fase(det) / 2;
    const quaterna = f => {
        const e = cx.polare(1, -f),
            [[a, b], [d]] = U.map(r => r.map(v => cx.per(e, v)));
        return [a.re, -(b.im + d.im) / 2, (d.re - b.re) / 2, -a.im];
    };
    let q = quaterna(fase);
    const primo = q.find(v => Math.abs(v) > 1e-9);
    if (primo < 0) {
        fase += Math.PI;
        q = q.map(v => -v);
    }
    return { giro: q.map(v => (Math.abs(v) < 1e-15 ? 0 : v)), fase: (((fase / RAD) % 360) + 360) % 360 };
}
/** Le porte con un nome: asse, angolo e fase che separa la matrice abituale dal giro puro. */
export const NOTE = {
    I: [[0, 0, 1], 0, 0],
    X: [[1, 0, 0], 180, 90],
    Y: [[0, 1, 0], 180, 90],
    Z: [[0, 0, 1], 180, 90],
    H: [[R, 0, R], 180, 90],
    S: [[0, 0, 1], 90, 45],
    T: [[0, 0, 1], 45, 22.5],
    SX: [[1, 0, 0], 90, 45]
};
export const nota = nome => giro(NOTE[nome][0], NOTE[nome][1]);
/** I tre angoli [primo, secondo, terzo] per cui il giro è Rz(primo), poi Ry(secondo), poi Rz(terzo). */
export function treGiri([w, x, y, z]) {
    const mezzo = 2 * Math.atan2(Math.hypot(x, y), Math.hypot(w, z)),
        somma = Math.hypot(w, z) < 1e-9 ? 0 : 2 * Math.atan2(z, w),
        scarto = Math.hypot(x, y) < 1e-9 ? 0 : 2 * Math.atan2(-x, y);
    // somma = primo + terzo, scarto = terzo − primo
    return [(somma - scarto) / 2, mezzo, (somma + scarto) / 2].map(v => v / RAD);
}
/** Quanto due giri differiscono, trascurando la fase: l'angolo, fra 0 e 180, del giro che porta dal primo al secondo. */
export function divario(a, b) {
    const w = Math.min(1, Math.abs(a.reduce((s, v, k) => s + v * b[k], 0)));
    return (2 * Math.acos(w)) / RAD;
}
/** La distanza fra le due porte, cioè il massimo allungamento della differenza su uno stato, scelta la fase migliore. */
export const distanza = (a, b) => 2 * Math.sin((divario(a, b) * RAD) / 4);
/** Il caso peggiore: la probabilità più alta con cui una misura distingue l'uscita di `b` da quella di `a`. */
export const smentita = (a, b) => Math.sin((divario(a, b) * RAD) / 2) ** 2;

/** Una fila di impulsi: ognuno gira di `gradi` attorno all'asse orizzontale a `verso` gradi da x. Se la spinta è più
 * forte del voluto di una frazione `errore`, ogni impulso gira troppo della stessa frazione. */
export const impulsi = (fila, errore = 0) =>
    fila.map(([gradi, verso]) => giro([Math.cos(verso * RAD), Math.sin(verso * RAD), 0], gradi * (1 + errore)));
/** Un mezzo giro in un colpo solo, e lo stesso mezzo giro in tre colpi, di M. Levitt e R. Freeman. */
export const COLPI = {
    uno: [[180, 0]],
    tre: [
        [90, 0],
        [180, 90],
        [90, 0]
    ]
};
/** Con quale probabilità un mezzo giro lascia il qubit in |0⟩ invece di portarlo in |1⟩. */
export const manca = (fila, errore) => (1 + porta(catena(impulsi(fila, errore)), [0, 0, 1])[2]) / 2;
/** Un punto e la strada che fa mentre un giro si compie: `passi` posizioni oltre alla partenza. */
export function strada(q, punto, passi = 24) {
    const { asse, angolo } = asseAngolo(q);
    return Array.from({ length: passi + 1 }, (_, k) => ruota(punto, asse, (angolo * RAD * k) / passi));
}
/** Un'eco: il qubit sull'equatore accumula una fase per un tempo, riceve un mezzo giro, ne accumula altrettanta. Con
 * `eco` falso il mezzo giro manca. Restituisce quanto resta della freccia iniziale, mediato sugli scarti in gradi. */
export function eco(scarti, conEco) {
    const finali = scarti.map(g => {
        const libero = giro([0, 0, 1], g);
        return porta(catena(conEco ? [libero, giro([1, 0, 0], 180), libero] : [libero, libero]), [1, 0, 0]);
    });
    return scalare(
        [1, 0, 0],
        [0, 1, 2].map(k => finali.reduce((s, v) => s + v[k], 0) / finali.length)
    );
}
