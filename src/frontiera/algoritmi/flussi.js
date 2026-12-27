/** Cammini con pesi di ogni segno e flussi in una rete (3.10.0). Un grafo è un elenco di archi con verso `[da, a, peso]`. */

export const nodiDi = archi => [...new Set(archi.flatMap(([a, b]) => [a, b]))].sort();

/** Le distanze da `partenza` guardando tutti gli archi, un giro dopo l'altro: dopo k giri sono giusti i cammini con al più k
 * archi. Un giro in più che migliora ancora denuncia un ciclo di peso negativo. */
export function giriDiArchi(archi, partenza) {
    const nodi = nodiDi(archi),
        d = Object.fromEntries(nodi.map(x => [x, x === partenza ? 0 : Infinity])),
        prima = {},
        passi = [{ giro: 0, d: { ...d }, prima: {}, arco: null }];
    for (let giro = 1; giro <= nodi.length; giro++) {
        let cambia = false;
        for (const [a, b, p] of archi) {
            const migliora = d[a] + p < d[b];
            if (migliora) {
                [d[b], prima[b], cambia] = [d[a] + p, a, true];
                if (giro === nodi.length) return { passi, d, prima, negativo: true };
            }
            passi.push({ giro, arco: [a, b, p], migliora, d: { ...d }, prima: { ...prima } });
        }
        if (!cambia) return { passi, d, prima, negativo: false, giri: giro };
    }
    return { passi, d, prima, negativo: false, giri: nodi.length };
}
/** Un ordine in cui ogni arco va in avanti, togliendo ogni volta i nodi senza frecce in arrivo; `null` se c'è un ciclo. */
export function inOrdineDiFrecce(archi, nodi = nodiDi(archi)) {
    const entrano = Object.fromEntries(nodi.map(x => [x, archi.filter(([, b]) => b === x).length])),
        pronti = nodi.filter(x => !entrano[x]),
        via = [];
    while (pronti.length) {
        const x = pronti.shift();
        via.push(x);
        for (const [a, b] of archi) if (a === x && --entrano[b] === 0) pronti.push(b);
    }
    return via.length === nodi.length ? via : null;
}

/** Il flusso massimo da `s` a `t`: si cerca ogni volta il cammino più corto con posto libero, anche tornando indietro su un
 * flusso già mandato, e si spinge quanto ci sta. L'ultimo passo porta il taglio: i nodi ancora raggiungibili. */
export function flussoMassimo(archi, s, t) {
    const f = archi.map(() => 0),
        passi = [];
    let valore = 0;
    for (;;) {
        const da = { [s]: null },
            fila = [s];
        while (fila.length && !(t in da)) {
            const x = fila.shift();
            archi.forEach(([a, b, c], k) => {
                if (a === x && !(b in da) && f[k] < c) {
                    da[b] = { k, avanti: true, prima: x };
                    fila.push(b);
                }
                if (b === x && !(a in da) && f[k] > 0) {
                    da[a] = { k, avanti: false, prima: x };
                    fila.push(a);
                }
            });
        }
        if (!(t in da)) {
            const lato = Object.keys(da),
                taglio = archi.flatMap(([a, b], k) => (lato.includes(a) && !lato.includes(b) ? [k] : []));
            passi.push({ f: [...f], valore, cammino: null, lato, taglio });
            return { passi, valore, f, lato, taglio };
        }
        const cammino = [];
        for (let x = t; da[x]; x = da[x].prima) cammino.unshift(da[x]);
        const spinta = Math.min(...cammino.map(({ k, avanti }) => (avanti ? archi[k][2] - f[k] : f[k])));
        passi.push({ f: [...f], valore, cammino, spinta });
        for (const { k, avanti } of cammino) f[k] += avanti ? spinta : -spinta;
        valore += spinta;
    }
}
