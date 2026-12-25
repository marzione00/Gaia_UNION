/** Aree: la somma delle strisce, con quattro regole, e il valore preciso con cui confrontarla. */

/** I cinque punti di Gauss in [−1, 1] con i loro pesi: danno esatto l'integrale di un polinomio fino al grado nove. */
const GAUSS = [
    [0, 0.5688888888888889],
    [0.5384693101056831, 0.47862867049936647],
    [-0.5384693101056831, 0.47862867049936647],
    [0.906179845938664, 0.23692688505618908],
    [-0.906179845938664, 0.23692688505618908]
];

/** L'integrale fra a e b, con cinque punti di Gauss in ogni striscia. */
export function integrale(f, a, b, quante = 400) {
    const h = (b - a) / quante;
    let s = 0;
    for (let k = 0; k < quante; k++) {
        const centro = a + (k + 0.5) * h;
        for (const [x, peso] of GAUSS) s += peso * f(centro + (x * h) / 2);
    }
    return (s * h) / 2;
}

/** Le altezze di una striscia ai due lati, secondo la regola. */
const ALTEZZE = {
    sinistra: (f, x) => [f(x), f(x)],
    destra: (f, x, h) => [f(x + h), f(x + h)],
    centro: (f, x, h) => [f(x + h / 2), f(x + h / 2)],
    trapezi: (f, x, h) => [f(x), f(x + h)]
};

/** Le n strisce di una somma: inizio, larghezza, altezza a sinistra e a destra, area. */
export function strisce(f, a, b, n, regola = 'centro') {
    const h = (b - a) / n;
    return Array.from({ length: n }, (_, k) => {
        const x = a + k * h,
            y = ALTEZZE[regola](f, x, h);
        return { x, h, y, area: (h * (y[0] + y[1])) / 2 };
    });
}
export const somma = elenco => elenco.reduce((s, r) => s + r.area, 0);
