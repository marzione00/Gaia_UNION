/** Strutture dati un passo alla volta (3.10.0): tabelle hash, alberi di ricerca che si bilanciano, mucchi, insiemi che si
 * uniscono. Ogni funzione restituisce i passi, ciascuno con lo stato completo, così si può tornare indietro. */

// ── Tabelle hash ────────────────────────────────────────────────────────────────────────────────────────────────────

/** Il numero di una chiave: un intero vale sé stesso, un testo si legge come un numero in base 31. */
export const impronta = chiave =>
    typeof chiave === 'number' ? chiave : [...chiave].reduce((h, c) => (h * 31 + c.codePointAt(0)) % 1_000_003, 0);

/** Inserisce le chiavi in una tabella di `posti` caselle. Con `modo` `liste` ogni casella tiene un elenco; con `vicini` una
 * chiave che trova occupato prova le caselle seguenti. In ogni passo `prove` sono le caselle guardate, nell'ordine. */
export function spargi(chiavi, { posti, modo = 'liste' }) {
    const tabella = Array.from({ length: posti }, () => []),
        passi = [];
    let scontri = 0;
    for (const chiave of chiavi) {
        const casa = impronta(chiave) % posti,
            prove = [casa];
        if (modo === 'vicini') {
            while (tabella[prove.at(-1)].length && prove.length < posti) prove.push((prove.at(-1) + 1) % posti);
            if (tabella[prove.at(-1)].length) {
                passi.push({ chiave, casa, prove, piena: true, tabella: tabella.map(l => [...l]), scontri });
                break;
            }
        }
        const dove = prove.at(-1),
            confronti = modo === 'liste' ? tabella[dove].length : prove.length - 1;
        if (confronti) scontri++;
        tabella[dove].push(chiave);
        passi.push({ chiave, casa, prove, dove, confronti, scontri, tabella: tabella.map(l => [...l]) });
    }
    return passi;
}
/** Quanti confronti costa ritrovare in media una chiave che c'è. */
export function ricercaMedia(tabella, modo = 'liste') {
    const costi = tabella.flatMap((l, k) =>
        l.map((c, i) =>
            modo === 'liste' ? i + 1 : ((k - (impronta(c) % tabella.length) + tabella.length) % tabella.length) + 1
        )
    );
    return costi.length ? costi.reduce((s, x) => s + x, 0) / costi.length : 0;
}

// ── Alberi di ricerca ───────────────────────────────────────────────────────────────────────────────────────────────

/** L'altezza in nodi: un albero vuoto è alto zero. */
export const altezza = n => n?.h ?? 0;
/** Un nodo nuovo; gli alberi vecchi restano intatti. `s` e `d` sono i rami di sinistra e di destra. */
export const nodo = (k, s = null, d = null) => ({ k, s, d, h: 1 + Math.max(altezza(s), altezza(d)) });
const versoDestra = n => nodo(n.s.k, n.s.s, nodo(n.k, n.s.d, n.d)),
    versoSinistra = n => nodo(n.d.k, nodo(n.k, n.s, n.d.s), n.d.d);

/** Rimette in pari un nodo i cui rami differiscono di due piani, e annota le rotazioni fatte. */
function pareggia(n, giri) {
    const pende = altezza(n.s) - altezza(n.d);
    if (pende > 1) {
        const doppia = altezza(n.s.s) < altezza(n.s.d);
        giri.push({ attorno: n.k, verso: 'destra', doppia });
        return versoDestra(doppia ? nodo(n.k, versoSinistra(n.s), n.d) : n);
    }
    if (pende < -1) {
        const doppia = altezza(n.d.d) < altezza(n.d.s);
        giri.push({ attorno: n.k, verso: 'sinistra', doppia });
        return versoSinistra(doppia ? nodo(n.k, n.s, versoDestra(n.d)) : n);
    }
    return n;
}
/** Aggiunge una chiave; con `pari` l'albero si bilancia risalendo. */
export function aggiungi(n, k, pari = true, giri = []) {
    if (!n) return nodo(k);
    if (k === n.k) return n;
    const nuovo = k < n.k ? nodo(n.k, aggiungi(n.s, k, pari, giri), n.d) : nodo(n.k, n.s, aggiungi(n.d, k, pari, giri));
    return pari ? pareggia(nuovo, giri) : nuovo;
}
/** Le chiavi incontrate scendendo verso `k`. */
export function discesa(n, k) {
    const via = [];
    for (; n; n = k < n.k ? n.s : n.d) {
        via.push(n.k);
        if (k === n.k) break;
    }
    return via;
}
export const inFila = n => (n ? [...inFila(n.s), n.k, ...inFila(n.d)] : []);
/** La somma delle profondità, contando uno per la radice: divisa per il numero di chiavi dà la ricerca media. */
export const cammini = (n, p = 1) => (n ? p + cammini(n.s, p + 1) + cammini(n.d, p + 1) : 0);
/** Le chiavi entrano una alla volta. */
export function cresci(chiavi, pari = true) {
    let radice = null;
    return chiavi.map(chiave => {
        const strada = discesa(radice, chiave),
            giri = [],
            prima = radice;
        radice = aggiungi(radice, chiave, pari, giri);
        return { chiave, strada, giri, prima, radice };
    });
}

// ── Mucchi ──────────────────────────────────────────────────────────────────────────────────────────────────────────

/** Un mucchio con il minimo in cima, tenuto in una lista: i figli del posto k stanno in 2k+1 e 2k+2. `mosse` sono numeri da
 * inserire oppure `'togli'`. Ogni passo ha la lista, i due posti che si guardano e se si scambiano. */
export function mucchio(mosse) {
    const v = [],
        passi = [],
        segna = altro => passi.push({ v: [...v], ...altro });
    for (const mossa of mosse) {
        if (mossa === 'togli') {
            if (!v.length) continue;
            const minimo = v[0],
                ultimo = v.pop();
            if (v.length) v[0] = ultimo;
            segna({ mossa, fuori: minimo, qui: v.length ? 0 : null });
            for (let k = 0; ;) {
                const figli = [2 * k + 1, 2 * k + 2].filter(j => j < v.length);
                if (!figli.length) break;
                const j = figli.reduce((a, b) => (v[b] < v[a] ? b : a)),
                    scambia = v[j] < v[k];
                segna({ mossa, guarda: [k, j], scambia });
                if (!scambia) break;
                [v[k], v[j]] = [v[j], v[k]];
                k = j;
            }
        } else {
            v.push(mossa);
            segna({ mossa, qui: v.length - 1 });
            for (let k = v.length - 1; k > 0;) {
                const p = (k - 1) >> 1,
                    scambia = v[k] < v[p];
                segna({ mossa, guarda: [p, k], scambia });
                if (!scambia) break;
                [v[k], v[p]] = [v[p], v[k]];
                k = p;
            }
        }
        segna({ mossa, fine: true });
    }
    return passi;
}
export const eMucchio = v => v.every((x, k) => k === 0 || v[(k - 1) >> 1] <= x);

// ── Insiemi che si uniscono ─────────────────────────────────────────────────────────────────────────────────────────

/** Gruppi disgiunti: ogni elemento indica un padre, la cima rappresenta il gruppo. `coppie` sono i legami da aggiungere. Con
 * `basso` l'albero più piccolo va sotto il più grande; con `accorcia` chi risale si attacca alla cima. */
export function unisci(quanti, coppie, { basso = true, accorcia = true } = {}) {
    const padre = Array.from({ length: quanti }, (_, k) => k),
        grande = Array(quanti).fill(1);
    const sali = x => {
        const via = [x];
        while (padre[via.at(-1)] !== via.at(-1)) via.push(padre[via.at(-1)]);
        if (accorcia) for (const y of via) padre[y] = via.at(-1);
        return via;
    };
    return coppie.map(([a, b]) => {
        const [va, vb] = [sali(a), sali(b)];
        let [ra, rb] = [va.at(-1), vb.at(-1)];
        const nuovo = ra !== rb;
        if (nuovo) {
            if (basso && grande[ra] < grande[rb]) [ra, rb] = [rb, ra];
            padre[rb] = ra;
            grande[ra] += grande[rb];
        }
        return { a, b, strade: [va, vb], nuovo, padre: [...padre], letti: va.length + vb.length };
    });
}
export const profondita = (padre, x) => (padre[x] === x ? 0 : 1 + profondita(padre, padre[x]));
