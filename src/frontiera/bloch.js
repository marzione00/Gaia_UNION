/** La sfera di Bloch (3.3.0): stati di un qubit come punti, porte come rotazioni, misure lungo un asse. Funzioni pure; gli
 * angoli sono in radianti, con θ dal polo |0⟩ e φ dall'asse x, come in Nielsen-Chuang. */
const R = 1 / Math.SQRT2;
export const scalare = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
export const vettore = (t, f) => [Math.sin(t) * Math.cos(f), Math.sin(t) * Math.sin(f), Math.cos(t)];
/** Gli angoli di un punto della sfera; ai poli la longitudine è indifferente e vale zero. */
export function angoli([x, y, z]) {
    const t = Math.acos(Math.min(1, Math.max(-1, z))),
        f = Math.hypot(x, y) < 1e-9 ? 0 : Math.atan2(y, x);
    return { t, f: f < -1e-12 ? f + 2 * Math.PI : Math.max(0, f) };
}
/** La rotazione di un vettore attorno a un asse di lunghezza uno. */
export function ruota(v, n, a) {
    const c = Math.cos(a),
        s = Math.sin(a),
        k = scalare(n, v) * (1 - c);
    return [
        v[0] * c + (n[1] * v[2] - n[2] * v[1]) * s + n[0] * k,
        v[1] * c + (n[2] * v[0] - n[0] * v[2]) * s + n[1] * k,
        v[2] * c + (n[0] * v[1] - n[1] * v[0]) * s + n[2] * k
    ];
}
/** Ogni porta è una rotazione: asse e angolo. */
export const GIRI = {
    H: [[R, 0, R], Math.PI],
    X: [[1, 0, 0], Math.PI],
    Y: [[0, 1, 0], Math.PI],
    Z: [[0, 0, 1], Math.PI],
    S: [[0, 0, 1], Math.PI / 2],
    T: [[0, 0, 1], Math.PI / 4]
};
export const ASSI = {
    z: { n: [0, 0, 1], esiti: ['0', '1'] },
    x: { n: [1, 0, 0], esiti: ['+', '-'] },
    y: { n: [0, 1, 0], esiti: ['i', '-i'] }
};
/** La probabilità dell'esito «più» quando si misura lungo un asse: metà di uno più la proiezione. */
export const probabilitaLungo = (v, n) => Math.min(1, Math.max(0, (1 + scalare(v, n)) / 2));
/** Le due ampiezze dello stato, con la prima reale e positiva. */
export const ampiezze = (t, f) => [
    { re: Math.cos(t / 2), im: 0 },
    { re: Math.sin(t / 2) * Math.cos(f), im: Math.sin(t / 2) * Math.sin(f) }
];
/** La sfera vista di fronte, un poco da destra e dall'alto: proiezione ortogonale, quindi ogni punto resta dentro il
 * contorno. Restituisce ascissa e ordinata, con l'ordinata verso l'alto. */
const [CA, SA, CE, SE] = [Math.cos(0.41), Math.sin(0.41), Math.cos(0.26), Math.sin(0.26)];
export const proietta = ([x, y, z]) => [CA * y - SA * x, CE * z - SE * (CA * x + SA * y)];
