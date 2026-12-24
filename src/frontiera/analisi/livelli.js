/** Funzioni di due variabili viste dall'alto: curve di livello e discesa lungo il gradiente. */

/** I tratti [[x, y], [x, y]] della curva f = valore nella finestra, cella per cella. In ogni cella si guarda da che parte
 * sta ciascun angolo e si unisce dove i lati attraversano il livello. */
export function isolinea(f, { x: [x0, x1], y: [y0, y1] }, valore, { nx = 96, ny = 66 } = {}) {
    const dx = (x1 - x0) / nx,
        dy = (y1 - y0) / ny,
        alto = Array.from({ length: ny + 1 }, (_, j) =>
            Array.from({ length: nx + 1 }, (_, i) => f(x0 + i * dx, y0 + j * dy) - valore)
        ),
        tratti = [];
    for (let j = 0; j < ny; j++)
        for (let i = 0; i < nx; i++) {
            const a = alto[j][i],
                b = alto[j][i + 1],
                c = alto[j + 1][i + 1],
                d = alto[j + 1][i];
            if (![a, b, c, d].every(Number.isFinite)) continue;
            const x = x0 + i * dx,
                y = y0 + j * dy,
                taglia = (u, v, punto) => (u < 0 !== v < 0 ? [punto(u / (u - v))] : []),
                incroci = [
                    ...taglia(a, b, t => [x + t * dx, y]),
                    ...taglia(b, c, t => [x + dx, y + t * dy]),
                    ...taglia(d, c, t => [x + t * dx, y + dy]),
                    ...taglia(a, d, t => [x, y + t * dy])
                ];
            for (let k = 0; k + 1 < incroci.length; k += 2) tratti.push([incroci[k], incroci[k + 1]]);
        }
    return tratti;
}

/** I punti della discesa: da (x, y) si fanno `passi` spostamenti di −η∇f. Si ferma se i valori scappano. */
export function discesa(pendenza, [x, y], eta, passi, tetto = 1e4) {
    const punti = [[x, y]];
    for (let k = 0; k < passi; k++) {
        const g = pendenza({ x, y });
        x -= eta * g.x;
        y -= eta * g.y;
        if (!(Math.hypot(x, y) < tetto)) break;
        punti.push([x, y]);
    }
    return punti;
}

/** Che cos'è un punto in cui il gradiente è zero, secondo le derivate seconde: 'minimo', 'massimo', 'sella' oppure null
 * quando il determinante è zero e il criterio tace. */
export function natura({ xx, xy, yy }) {
    const determinante = xx * yy - xy * xy;
    if (Math.abs(determinante) < 1e-9) return null;
    if (determinante < 0) return 'sella';
    return xx > 0 ? 'minimo' : 'massimo';
}
