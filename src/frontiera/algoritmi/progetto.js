/** Progettare algoritmi (3.10.0): scelte golose sugli intervalli, tabelle di sottoproblemi, un giro fra le città. */

// ── Golosi ──────────────────────────────────────────────────────────────────────────────────────────────────────────

/** Le regole per scegliere il prossimo intervallo `[nome, inizio, fine]`. */
export const REGOLE_GOLOSE = {
    fine: (a, b) => a[2] - b[2] || b[1] - a[1],
    inizio: (a, b) => a[1] - b[1] || a[2] - b[2],
    durata: (a, b) => a[2] - a[1] - (b[2] - b[1]) || a[2] - b[2]
};
const compatibili = (a, b) => a[2] <= b[1] || b[2] <= a[1];
/** Guarda gli intervalli nell'ordine della regola e tiene quelli che vanno d'accordo con i già scelti. */
export function goloso(intervalli, regola = 'fine') {
    const scelti = [];
    return intervalli.toSorted(REGOLE_GOLOSE[regola]).map(x => {
        const contro = scelti.find(y => !compatibili(x, y)) ?? null;
        if (!contro) scelti.push(x);
        return { x, preso: !contro, contro, scelti: scelti.map(y => y[0]) };
    });
}
/** Il massimo numero di intervalli compatibili, provando tutti i sottoinsiemi: serve a controllare. */
export function massimoCompatibili(intervalli) {
    let m = 0;
    for (let k = 0; k < 2 ** intervalli.length; k++) {
        const s = intervalli.filter((_, i) => (k >> i) & 1);
        if (s.length > m && s.every((a, i) => s.slice(i + 1).every(b => compatibili(a, b)))) m = s.length;
    }
    return m;
}

// ── Tabelle ─────────────────────────────────────────────────────────────────────────────────────────────────────────

/** La distanza fra due parole: il numero minimo di lettere da aggiungere, togliere o cambiare. Ogni casella ricorda da dove
 * viene: `uguale`, `cambia`, `togli` (dall'alto) o `metti` (da sinistra). */
export function distanza(a, b) {
    const [x, y] = [[...a], [...b]],
        T = [y.reduce((r, _, j) => [...r, { v: j + 1, da: 'metti' }], [{ v: 0, da: null }])];
    for (let i = 1; i <= x.length; i++) {
        const riga = [{ v: i, da: 'togli' }];
        for (let j = 1; j <= y.length; j++) {
            const stessa = x[i - 1] === y[j - 1],
                prove = [
                    [T[i - 1][j - 1].v + (stessa ? 0 : 1), stessa ? 'uguale' : 'cambia'],
                    [T[i - 1][j].v + 1, 'togli'],
                    [riga[j - 1].v + 1, 'metti']
                ],
                [v, da] = prove.reduce((m, p) => (p[0] < m[0] ? p : m));
            riga.push({ v, da });
        }
        T.push(riga);
    }
    return T;
}
const PRIMA = { uguale: [1, 1], cambia: [1, 1], togli: [1, 0], metti: [0, 1] };
/** Le caselle attraversate risalendo dall'ultima alla prima. */
export function risali(T) {
    let [i, j] = [T.length - 1, T[0].length - 1];
    const via = [[i, j]];
    while (T[i][j].da) {
        const [di, dj] = PRIMA[T[i][j].da];
        [i, j] = [i - di, j - dj];
        via.push([i, j]);
    }
    return via.reverse();
}
/** Lo zaino: `oggetti` sono `[nome, peso, valore]`. T[i][c] è il valore migliore con i primi i oggetti e capienza c. */
export function zaino(oggetti, capienza) {
    const T = [Array.from({ length: capienza + 1 }, () => ({ v: 0, preso: false }))];
    for (const [, peso, valore] of oggetti)
        T.push(
            T.at(-1).map(({ v }, c, sopra) => {
                const con = c >= peso ? sopra[c - peso].v + valore : -1;
                return con > v ? { v: con, preso: true } : { v, preso: false };
            })
        );
    const scelti = [];
    for (let i = oggetti.length, c = capienza; i > 0; i--)
        if (T[i][c].preso) {
            scelti.unshift(oggetti[i - 1][0]);
            c -= oggetti[i - 1][1];
        }
    return { T, scelti, valore: T.at(-1)[capienza].v };
}

// ── Un giro fra le città ────────────────────────────────────────────────────────────────────────────────────────────

export const lontano = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
/** La lunghezza di un giro chiuso, dato come elenco di posti. */
export const lungo = (giro, P) => giro.reduce((s, x, k) => s + lontano(P[x], P[giro[(k + 1) % giro.length]]), 0);
/** Dal punto dove ci si trova si va sempre al più vicino ancora da visitare. */
export function alPiuVicino(P, da = 0) {
    const giro = [da];
    while (giro.length < P.length) {
        const qui = P[giro.at(-1)],
            liberi = P.map((_, k) => k).filter(k => !giro.includes(k));
        giro.push(liberi.reduce((m, k) => (lontano(P[k], qui) < lontano(P[m], qui) - 1e-12 ? k : m)));
    }
    return giro;
}
/** Finché due tratti si possono scambiare con guadagno, si rovescia il pezzo fra loro. Un giro per ogni miglioramento. */
export function raddrizza(giro, P) {
    const via = [giro],
        n = giro.length;
    for (;;) {
        const g = via.at(-1);
        let meglio = { guadagno: 1e-9 };
        for (let i = 0; i < n - 1; i++)
            for (let j = i + 2; j < n; j++) {
                if (i === 0 && j === n - 1) continue;
                const [a, b, c, d] = [g[i], g[i + 1], g[j], g[(j + 1) % n]].map(k => P[k]),
                    guadagno = lontano(a, b) + lontano(c, d) - lontano(a, c) - lontano(b, d);
                if (guadagno > meglio.guadagno) meglio = { guadagno, i, j };
            }
        if (meglio.i === undefined) return via;
        const { i, j } = meglio;
        via.push([...g.slice(0, i + 1), ...g.slice(i + 1, j + 1).reverse(), ...g.slice(j + 1)]);
    }
}
/** L'albero di costo minimo percorso in profondità, saltando i posti già visti: al più il doppio del giro migliore. */
export function perAlbero(P) {
    const dentro = [0],
        figli = P.map(() => []);
    while (dentro.length < P.length) {
        let meglio = [Infinity];
        for (const a of dentro)
            for (let b = 0; b < P.length; b++)
                if (!dentro.includes(b) && lontano(P[a], P[b]) < meglio[0]) meglio = [lontano(P[a], P[b]), a, b];
        figli[meglio[1]].push(meglio[2]);
        dentro.push(meglio[2]);
    }
    const visita = k => [k, ...figli[k].flatMap(visita)];
    return { giro: visita(0), rami: figli.flatMap((f, a) => f.map(b => [a, b])) };
}
/** Il giro più corto, con una tabella su tutti i sottoinsiemi di città: fino a tredici posti. */
export function giroMigliore(P) {
    const n = P.length,
        tutte = 2 ** (n - 1),
        costo = Array.from({ length: tutte }, () => Array(n).fill(Infinity)),
        prima = Array.from({ length: tutte }, () => Array(n).fill(0));
    for (let k = 1; k < n; k++) costo[1 << (k - 1)][k] = lontano(P[0], P[k]);
    for (let s = 1; s < tutte; s++)
        for (let k = 1; k < n; k++) {
            if (!((s >> (k - 1)) & 1) || costo[s][k] === Infinity) continue;
            for (let m = 1; m < n; m++) {
                if ((s >> (m - 1)) & 1) continue;
                const t = s | (1 << (m - 1)),
                    c = costo[s][k] + lontano(P[k], P[m]);
                if (c < costo[t][m]) [costo[t][m], prima[t][m]] = [c, k];
            }
        }
    let k = 1;
    for (let m = 2; m < n; m++)
        if (costo[tutte - 1][m] + lontano(P[m], P[0]) < costo[tutte - 1][k] + lontano(P[k], P[0])) k = m;
    const giro = [];
    for (let s = tutte - 1; s;) {
        giro.unshift(k);
        const p = prima[s][k];
        s ^= 1 << (k - 1);
        k = p;
    }
    return [0, ...giro];
}
