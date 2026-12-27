/** Grafi (3.8.0): visite in ampiezza e in profondità, cammini minimi, albero di costo minimo, colorazione, percorsi che
 * usano ogni arco una volta. Ogni algoritmo restituisce i suoi passi, uno stato completo per ciascuno. */

/** Un grafo da `{ nodi: { A: [x, y] }, archi: [['A', 'B', 4]], orientato }`: nodi e archi diventano numeri. */
export function leggiGrafo({ nodi, archi, orientato = false }) {
    const nomi = Object.keys(nodi),
        chi = Object.fromEntries(nomi.map((n, k) => [n, k])),
        G = {
            nomi,
            posti: nomi.map(n => nodi[n]),
            orientato,
            archi: archi.map(([a, b, peso = 1]) => ({ a: chi[a], b: chi[b], peso })),
            vicini: nomi.map(() => [])
        };
    G.archi.forEach(({ a, b, peso }, arco) => {
        G.vicini[a].push({ v: b, peso, arco });
        if (!orientato) G.vicini[b].push({ v: a, peso, arco });
    });
    // a parità di scelta si va in ordine di nome, come farebbe chi segue l'algoritmo su un foglio
    G.vicini.forEach(l => l.sort((p, q) => p.v - q.v));
    return G;
}
export const gradi = G => G.vicini.map(l => l.length);

/** Le parti collegate, ciascuna come elenco di nodi. */
export function componenti(G) {
    const messi = new Set();
    return G.nomi.flatMap((_, da) => {
        if (messi.has(da)) return [];
        const parte = visita(G, da, 'ampiezza').at(-1).ordine;
        parte.forEach(v => messi.add(v));
        return [parte];
    });
}

/** Una visita a partire da un nodo. In ampiezza i nodi aspettano in fila, in profondità in una pila: è l'unica
 * differenza. */
export function visita(G, da, modo) {
    const passi = [],
        ordine = [],
        distanza = Array(G.nomi.length).fill(Infinity),
        padre = Array(G.nomi.length).fill(null);
    let attesa = [{ v: da, arco: null, d: 0 }];
    const annota = nodo =>
        passi.push({
            nodo,
            ordine: [...ordine],
            attesa: [...new Set(attesa.filter(x => !ordine.includes(x.v)).map(x => x.v))],
            albero: padre.filter(x => x !== null),
            distanza: [...distanza]
        });
    annota(null);
    while (attesa.length) {
        const x = modo === 'ampiezza' ? attesa.shift() : attesa.pop();
        if (ordine.includes(x.v)) continue;
        ordine.push(x.v);
        distanza[x.v] = x.d;
        padre[x.v] = x.arco;
        const nuovi = G.vicini[x.v]
            .filter(y => !ordine.includes(y.v) && !(modo === 'ampiezza' && attesa.some(z => z.v === y.v)))
            .map(y => ({ v: y.v, arco: y.arco, d: x.d + 1 }));
        attesa.push(...(modo === 'ampiezza' ? nuovi : nuovi.reverse()));
        attesa = attesa.filter(y => !ordine.includes(y.v));
        annota(x.v);
    }
    return passi;
}

/** Il cammino più breve da un nodo a tutti gli altri, con pesi positivi: l'algoritmo di Dijkstra. */
export function dijkstra(G, da) {
    const n = G.nomi.length,
        distanza = Array(n).fill(Infinity),
        padre = Array(n).fill(null),
        fissati = [],
        passi = [];
    distanza[da] = 0;
    const annota = (nodo, migliorati) =>
        passi.push({ nodo, migliorati, fissati: [...fissati], distanza: [...distanza], padre: [...padre] });
    annota(null, [da]);
    for (;;) {
        const v = G.nomi
            .map((_, k) => k)
            .filter(k => !fissati.includes(k) && distanza[k] < Infinity)
            .sort((a, b) => distanza[a] - distanza[b] || a - b)[0];
        if (v === undefined) return passi;
        fissati.push(v);
        const migliorati = [];
        for (const { v: w, peso, arco } of G.vicini[v])
            if (distanza[v] + peso < distanza[w]) {
                distanza[w] = distanza[v] + peso;
                padre[w] = arco;
                migliorati.push(w);
            }
        annota(v, migliorati);
    }
}
/** Gli archi del cammino fino a `v`, dal fondo, seguendo i padri. */
export function cammino(G, padre, v) {
    const via = [];
    while (padre[v] !== null) {
        const { a, b } = G.archi[padre[v]];
        via.push(padre[v]);
        v = a === v ? b : a;
    }
    return via.reverse();
}

/** L'albero che collega tutto con la spesa minima: l'algoritmo di Kruskal, che guarda gli archi dal meno costoso e scarta
 * quelli che chiuderebbero un giro. */
export function kruskal(G) {
    const gruppo = G.nomi.map((_, k) => k),
        presi = [],
        scartati = [],
        passi = [{ arco: null, preso: false, presi: [], scartati: [], gruppo: [...gruppo], costo: 0 }],
        fila = G.archi.map((_, k) => k).sort((p, q) => G.archi[p].peso - G.archi[q].peso || p - q);
    let costo = 0;
    for (const arco of fila) {
        const { a, b, peso } = G.archi[arco],
            [ga, gb] = [gruppo[a], gruppo[b]],
            preso = ga !== gb;
        if (preso) {
            presi.push(arco);
            costo += peso;
            gruppo.forEach((g, k) => {
                if (g === Math.max(ga, gb)) gruppo[k] = Math.min(ga, gb);
            });
        } else scartati.push(arco);
        passi.push({ arco, preso, presi: [...presi], scartati: [...scartati], gruppo: [...gruppo], costo });
        if (presi.length === G.nomi.length - 1) break;
    }
    return passi;
}

/** Colora i nodi uno dopo l'altro, ognuno con il primo colore che nessun vicino usa già. */
export function colora(G, fila = G.nomi.map((_, k) => k)) {
    const colori = Array(G.nomi.length).fill(null),
        passi = [{ nodo: null, colori: [...colori] }];
    for (const v of fila) {
        const vicini = new Set(G.vicini[v].map(x => colori[x.v]));
        let c = 0;
        while (vicini.has(c)) c++;
        colori[v] = c;
        passi.push({ nodo: v, colori: [...colori] });
    }
    return passi;
}
/** Il minor numero di colori, provando tutte le possibilità con quanti ne servono. */
export function numeroCromatico(G) {
    const n = G.nomi.length;
    for (let k = 1; ; k++) {
        const colori = Array(n).fill(-1),
            prova = v => {
                if (v === n) return true;
                const usati = Math.max(-1, ...colori.slice(0, v)) + 1;
                for (let c = 0; c < Math.min(k, usati + 1); c++)
                    if (G.vicini[v].every(x => colori[x.v] !== c)) {
                        colori[v] = c;
                        if (prova(v + 1)) return true;
                        colori[v] = -1;
                    }
                return false;
            };
        if (prova(0)) return { quanti: k, colori };
    }
}

/** Un percorso che usa ogni arco una volta sola (Hierholzer): i nodi in ordine, o null; con i nodi di grado dispari. */
export function euleriano(G) {
    const dispari = gradi(G).flatMap((g, k) => (g % 2 ? [k] : [])),
        conArchi = componenti(G).filter(p => p.some(v => G.vicini[v].length));
    if (dispari.length > 2 || conArchi.length > 1) return { via: null, dispari };
    const usati = new Set(),
        pila = [dispari[0] ?? conArchi[0]?.[0] ?? 0],
        via = [];
    while (pila.length) {
        const v = pila.at(-1),
            x = G.vicini[v].find(y => !usati.has(y.arco));
        if (x) {
            usati.add(x.arco);
            pila.push(x.v);
        } else via.push(pila.pop());
    }
    return { via: via.reverse(), dispari };
}
