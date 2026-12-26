/** Relazioni fra insiemi finiti (3.8.0). Una relazione è una tabella di righe `R[x][y]`, con 1 dove x è in relazione
 * con y: quantificatori, proprietà con un controesempio, chiusure, classi, ordini, funzioni. */

export const vuota = (righe, colonne = righe) => Array.from({ length: righe }, () => Array(colonne).fill(0));
/** Una relazione da righe scritte come testo: `['110', '011']`. */
export const daRighe = righe => righe.map(r => [...r].map(Number));

/** Le quattro affermazioni con due quantificatori, ognuna con chi la fa valere o chi la smentisce. */
export function quantifica(R) {
    const righe = R.map((r, x) => x),
        colonne = R[0].map((_, y) => y),
        riga = x => colonne.filter(y => R[x][y]),
        colonna = y => righe.filter(x => R[x][y]);
    const orfana = righe.find(x => !riga(x).length),
        piena = colonne.find(y => colonna(y).length === righe.length),
        sola = colonne.find(y => !colonna(y).length),
        generosa = righe.find(x => riga(x).length === colonne.length);
    return {
        /** per ogni x esiste un y */
        ogniX: { vera: orfana === undefined, riga: orfana },
        /** esiste un y che va bene per ogni x */
        unY: { vera: piena !== undefined, colonna: piena },
        /** per ogni y esiste un x */
        ogniY: { vera: sola === undefined, colonna: sola },
        /** esiste un x che va bene per ogni y */
        unX: { vera: generosa !== undefined, riga: generosa }
    };
}

/** Le proprietà di una relazione su un insieme: `true`, oppure le caselle che la smentiscono. */
export function proprieta(R) {
    const n = R.length,
        cerca = prova => {
            for (let a = 0; a < n; a++)
                for (let b = 0; b < n; b++) {
                    const guasto = prova(a, b);
                    if (guasto) return guasto;
                }
            return true;
        };
    return {
        riflessiva: cerca((a, b) => a === b && !R[a][a] && [[a, a]]),
        simmetrica: cerca(
            (a, b) =>
                R[a][b] &&
                !R[b][a] && [
                    [a, b],
                    [b, a]
                ]
        ),
        antisimmetrica: cerca(
            (a, b) =>
                a < b &&
                R[a][b] &&
                R[b][a] && [
                    [a, b],
                    [b, a]
                ]
        ),
        transitiva: cerca((a, b) => {
            if (!R[a][b]) return null;
            const c = R[b].findIndex((r, k) => r && !R[a][k]);
            return (
                c >= 0 && [
                    [a, b],
                    [b, c],
                    [a, c]
                ]
            );
        })
    };
}

/** La più piccola relazione con le proprietà richieste che contiene R; la parte transitiva è l'algoritmo di Warshall. */
export function chiusura(R, { riflessiva = false, simmetrica = false, transitiva = false } = {}) {
    const n = R.length,
        C = R.map(r => [...r]);
    for (let a = 0; a < n; a++) {
        if (riflessiva) C[a][a] = 1;
        if (simmetrica) for (let b = 0; b < n; b++) if (R[a][b]) C[b][a] = 1;
    }
    if (transitiva)
        for (let k = 0; k < n; k++)
            for (let a = 0; a < n; a++) if (C[a][k]) for (let b = 0; b < n; b++) if (C[k][b]) C[a][b] = 1;
    return C;
}
export const diEquivalenza = R => {
    const p = proprieta(R);
    return p.riflessiva === true && p.simmetrica === true && p.transitiva === true;
};
export const diOrdine = R => {
    const p = proprieta(R);
    return p.riflessiva === true && p.antisimmetrica === true && p.transitiva === true;
};
/** Le classi di una relazione di equivalenza, ciascuna come elenco di elementi. */
export function classi(R) {
    const messi = new Set();
    return R.flatMap((r, a) => {
        if (messi.has(a)) return [];
        const classe = r.flatMap((x, b) => (x ? [b] : []));
        classe.forEach(b => messi.add(b));
        return [classe];
    });
}
/** Una fila che rispetta tutte le precedenze «a prima di b», o null se le precedenze girano in tondo. */
export function inFila(R) {
    const n = R.length,
        fila = [],
        restano = new Set(R.keys());
    while (restano.size) {
        const libero = [...restano].find(b => ![...restano].some(a => a !== b && R[a][b]));
        if (libero === undefined) return null;
        fila.push(libero);
        restano.delete(libero);
    }
    return fila.length === n ? fila : null;
}
/** Che cosa si può dire di una relazione letta come frecce da un insieme all'altro. */
export function frecce(R) {
    const uscite = R.map(r => r.reduce((s, x) => s + x, 0)),
        arrivi = R[0].map((_, y) => R.reduce((s, r) => s + r[y], 0)),
        funzione = uscite.every(u => u === 1);
    return {
        funzione,
        iniettiva: funzione && arrivi.every(a => a <= 1),
        suriettiva: funzione && arrivi.every(a => a >= 1),
        senza: uscite.findIndex(u => u === 0),
        doppio: uscite.findIndex(u => u > 1),
        scontro: arrivi.findIndex(a => a > 1),
        scoperto: arrivi.findIndex(a => a === 0)
    };
}
