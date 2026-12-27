/** La storia di un progetto e le sue parti (3.12.0): versioni legate ai loro genitori, antenati comuni, l'unione di due testi che
 * partono dallo stesso, la ricerca della versione che ha introdotto un errore, le dipendenze fra i moduli. */

/** Tutti gli antenati di una versione, lei compresa. `storia` è `{ nome: [genitori] }`. */
export function antenati(storia, da) {
    const visti = new Set(),
        fila = [da];
    for (const v of fila)
        if (!visti.has(v)) {
            visti.add(v);
            fila.push(...storia[v]);
        }
    return visti;
}
/** Gli antenati comuni che non sono superati da un altro antenato comune. */
export function basi(storia, a, b) {
    const B = antenati(storia, b),
        comuni = [...antenati(storia, a)].filter(v => B.has(v));
    return comuni.filter(v => !comuni.some(w => w !== v && antenati(storia, w).has(v)));
}
/** Le coppie di righe uguali di due testi, prese in ordine: la sottosequenza comune più lunga. */
export function comuni(a, b) {
    const L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--)
        for (let j = b.length - 1; j >= 0; j--)
            L[i][j] = a[i] === b[j] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
    const via = [];
    for (let i = 0, j = 0; i < a.length && j < b.length;)
        if (a[i] === b[j]) via.push([i++, j++]);
        else if (L[i + 1][j] >= L[i][j + 1]) i++;
        else j++;
    return via;
}
/** L'unione a tre: `base` è il testo da cui sono partiti `a` e `b`. I tratti intatti in tutti e tre fanno da appiglio; in mezzo,
 * vince chi ha cambiato, e se hanno cambiato in due modi diversi resta un conflitto. */
export function unione(base, a, b) {
    const conA = new Map(comuni(base, a)),
        conB = new Map(comuni(base, b)),
        appigli = [...base.keys()].filter(k => conA.has(k) && conB.has(k)),
        pezzi = [];
    let [i, j, k] = [0, 0, 0];
    const tratto = (fino, finoA, finoB) => {
        const [o, x, y] = [base.slice(i, fino), a.slice(j, finoA), b.slice(k, finoB)],
            [so, sx, sy] = [o, x, y].map(v => v.join('\n') + v.length);
        if (sx === sy) {
            if (x.length || o.length) pezzi.push({ da: sx === so ? 'base' : 'entrambi', righe: x });
        } else if (sx === so) pezzi.push({ da: 'b', righe: y });
        else if (sy === so) pezzi.push({ da: 'a', righe: x });
        else pezzi.push({ da: 'conflitto', righe: [], a: x, b: y, base: o });
    };
    for (const p of appigli) {
        tratto(p, conA.get(p), conB.get(p));
        pezzi.push({ da: 'base', righe: [base[p]] });
        [i, j, k] = [p + 1, conA.get(p) + 1, conB.get(p) + 1];
    }
    tratto(base.length, a.length, b.length);
    return {
        pezzi: pezzi.filter(p => p.da === 'conflitto' || p.righe.length || p.da !== 'base'),
        conflitti: pezzi.filter(p => p.da === 'conflitto').length
    };
}

/** I moduli raggiunti seguendo le frecce. `usa` è `{ modulo: [moduli di cui ha bisogno] }`. */
export function raggiunge(usa, da) {
    const visti = new Set(),
        fila = [...(usa[da] ?? [])];
    for (const m of fila)
        if (!visti.has(m)) {
            visti.add(m);
            fila.push(...(usa[m] ?? []));
        }
    return visti;
}
export const alContrario = usa =>
    Object.fromEntries(Object.keys(usa).map(m => [m, Object.keys(usa).filter(k => usa[k].includes(m))]));
/** I gruppi di moduli che si servono a vicenda, direttamente o passando per altri. */
export function cicli(usa) {
    const nomi = Object.keys(usa),
        R = Object.fromEntries(nomi.map(m => [m, raggiunge(usa, m)])),
        visti = new Set(),
        via = [];
    for (const m of nomi) {
        if (visti.has(m) || !R[m].has(m)) continue;
        const gruppo = nomi.filter(k => R[m].has(k) && R[k].has(m));
        gruppo.forEach(k => visti.add(k));
        via.push(gruppo);
    }
    return via;
}
/** I piani di un progetto senza cicli: a terra chi non ha bisogno di nessuno. */
export function piani(usa) {
    if (cicli(usa).length) return null;
    const p = {},
        di = m => (p[m] ??= usa[m].length ? 1 + Math.max(...usa[m].map(di)) : 0);
    Object.keys(usa).forEach(di);
    return p;
}
/** Quante coppie (chi cambia, chi ne risente) su tutte quelle possibili, contando ogni modulo anche con se stesso. */
export function propagazione(usa) {
    const nomi = Object.keys(usa),
        n = nomi.length,
        coppie = nomi.reduce((s, m) => s + new Set([m, ...raggiunge(usa, m)]).size, 0);
    return { coppie, quota: coppie / n ** 2 };
}
/** Confronta due numeri di versione scritti come `2.10.3`. */
export function primaVersione(a, b) {
    const [x, y] = [a, b].map(v => v.split('.').map(Number)),
        k = [0, 1, 2].find(i => x[i] !== y[i]);
    return k === undefined ? 0 : x[k] - y[k];
}
/** Una versione va bene per chi chiede `^2.4.1`: stesso primo numero, e nessuna più vecchia. */
export const compatibile = (chiesta, v) => {
    const c = chiesta.replace('^', '');
    return v.split('.')[0] === c.split('.')[0] && primaVersione(v, c) >= 0;
};
