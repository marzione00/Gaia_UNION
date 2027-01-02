/** La molecola di idrogeno nella base più piccola (3.22.0): due orbitali, ciascuno fatto di tre gaussiane per atomo (STO-3G,
 * W. J. Hehre, R. F. Stewart, J. A. Pople, 1969). Gli integrali si calcolano qui, con le formule di Szabo e Ostlund; per
 * simmetria restano due configurazioni, e quindi un qubit. Le energie sono in hartree, le distanze in ångström. */
const ESPONENTI = [2.227660584, 0.405771156, 0.109818],
    PESI = [0.154328967, 0.535328142, 0.444634542],
    ZETA = 1.24;
export const BOHR = 0.529177210903;
/** Un'energia chimica si dice precisa entro una millesima e mezza di hartree, una chilocaloria per mole. */
export const PRECISIONE_CHIMICA = 0.0015936;

/** La funzione di Boys di ordine zero, dalla serie per gli argomenti piccoli e dalla funzione degli errori per gli altri. */
export function boys(x) {
    if (x > 30) return Math.sqrt(Math.PI / x) / 2;
    let somma = 0,
        termine = 1;
    for (let k = 0; k < 200; k++) {
        somma += termine;
        termine *= (2 * x) / (2 * k + 3);
        if (termine < 1e-17 * somma) break;
    }
    return Math.exp(-x) * somma;
}
/** Gli integrali fra gli orbitali atomici di due protoni a distanza R, in raggi di Bohr. */
export function integrali(R) {
    const g = ESPONENTI.map((e, i) => {
            const a = e * ZETA ** 2;
            return { a, d: PESI[i] * ((2 * a) / Math.PI) ** 0.75 };
        }),
        doppia = f => g.reduce((s, p) => s + g.reduce((t, q) => t + p.d * q.d * f(p.a, q.a), 0), 0),
        // due gaussiane, una per centro A e B, si riducono a una sola fra i due
        coppia = (A, B) => (a, b) => {
            const p = a + b;
            return { p, P: (a * A + b * B) / p, k: Math.exp(((-a * b) / p) * (A - B) ** 2) };
        },
        S = (A, B) => doppia((a, b) => (({ p, k }) => (Math.PI / p) ** 1.5 * k)(coppia(A, B)(a, b))),
        T = (A, B) =>
            doppia((a, b) => {
                const { p, k } = coppia(A, B)(a, b),
                    m = (a * b) / p;
                return m * (3 - 2 * m * (A - B) ** 2) * (Math.PI / p) ** 1.5 * k;
            }),
        V = (A, B, C) =>
            doppia((a, b) => {
                const { p, P, k } = coppia(A, B)(a, b);
                return ((-2 * Math.PI) / p) * k * boys(p * (P - C) ** 2);
            }),
        due = (A, B, C, D) =>
            doppia((a, b) => {
                const u = coppia(A, B)(a, b);
                return doppia((c, d) => {
                    const v = coppia(C, D)(c, d);
                    return (
                        ((2 * Math.PI ** 2.5) / (u.p * v.p * Math.sqrt(u.p + v.p))) *
                        u.k *
                        v.k *
                        boys(((u.p * v.p) / (u.p + v.p)) * (u.P - v.P) ** 2)
                    );
                });
            });
    return {
        s: S(0, R),
        uno: T(0, 0) + V(0, 0, 0) + V(0, 0, R),
        salto: T(0, R) + V(0, R, 0) + V(0, R, R),
        stesso: due(0, 0, 0, 0),
        vicino: due(0, 0, R, R),
        scambio: due(0, R, 0, R),
        misto: due(0, 0, 0, R)
    };
}
/** Le energie delle due configurazioni, tutti e due gli elettroni nell'orbitale basso oppure in quello alto, e il termine che
 * le mescola: la molecola come grandezza di un qubit, m + z Z + x X. */
export function idrogeno(distanza) {
    const R = distanza / BOHR,
        { s, uno, salto, stesso, vicino, scambio, misto } = integrali(R),
        basso = (uno + salto) / (1 + s),
        alto = (uno - salto) / (1 - s),
        base = stesso / 2 + vicino / 2 + scambio,
        J1 = (base + 2 * misto) / (1 + s) ** 2,
        J2 = (base - 2 * misto) / (1 - s) ** 2,
        K = (stesso - vicino) / 2 / (1 - s * s),
        a = 2 * basso + J1 + 1 / R,
        b = 2 * alto + J2 + 1 / R;
    return { m: (a + b) / 2, z: (a - b) / 2, x: K, media: a, esatta: (a + b) / 2 - Math.hypot((a - b) / 2, K) };
}
/** L'energia media della molecola sullo stato cos(θ/2)|0⟩ + sin(θ/2)|1⟩, e l'angolo che la rende minima. */
export const energiaMolecola = ({ m, z, x }, theta) => m + z * Math.cos(theta) + x * Math.sin(theta);
export const angoloMigliore = ({ z, x }) => Math.atan2(-x, -z);
