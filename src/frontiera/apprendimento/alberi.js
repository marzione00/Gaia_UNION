/** Alberi di domande (3.14.0): il taglio migliore, un albero che cresce e che si pota, molti alberi che votano, alberi piccoli
 * che correggono uno dopo l'altro gli errori rimasti. */
import { generatore } from '../probabilita.js';
import { media, somma } from '../statistica/descrivi.js';
import { mescola } from '../statistica/estrai.js';

/** Quanto è mescolato un gruppo, dati i conteggi delle classi. */
export const DISORDINE = {
    gini: c => 1 - somma(c.map(v => (v / somma(c)) ** 2)),
    entropia: c => -somma(c.filter(v => v > 0).map(v => (v / somma(c)) * Math.log2(v / somma(c)))),
    errore: c => 1 - Math.max(...c) / somma(c)
};
const conta = (y, chi, classi) => {
    const c = new Array(classi).fill(0);
    for (const i of chi) c[y[i]]++;
    return c;
};
/** Il guadagno di una divisione: il disordine prima, meno quello dei due pezzi pesato con la loro grandezza. */
export const guadagno = (sinistra, destra, misura = 'gini') => {
    const f = DISORDINE[misura],
        [a, b] = [somma(sinistra), somma(destra)],
        tutto = sinistra.map((v, k) => v + destra[k]);
    return f(tutto) - (a * f(sinistra) + b * f(destra)) / (a + b);
};
/** Il taglio con il guadagno più alto fra le variabili `quali`; le soglie stanno a metà fra due valori vicini. */
export function taglioMigliore(X, y, chi, { classi, misura = 'gini', minimo = 1, quali = X[0].map((_, j) => j) }) {
    let migliore = null;
    for (const j of quali) {
        const ordine = [...chi].sort((a, b) => X[a][j] - X[b][j]),
            sinistra = new Array(classi).fill(0),
            destra = conta(y, chi, classi);
        for (let k = 0; k < ordine.length - 1; k++) {
            sinistra[y[ordine[k]]]++;
            destra[y[ordine[k]]]--;
            const [v, w] = [X[ordine[k]][j], X[ordine[k + 1]][j]];
            if (v === w || k + 1 < minimo || ordine.length - k - 1 < minimo) continue;
            const g = guadagno(sinistra, destra, misura);
            if (g > (migliore?.guadagno ?? 1e-12) + 1e-12)
                migliore = {
                    variabile: j,
                    soglia: (v + w) / 2,
                    guadagno: g,
                    sinistra: [...sinistra],
                    destra: [...destra]
                };
        }
    }
    return migliore;
}
/** Un albero di classificazione. `quante` variabili estratte a sorte per ogni taglio, se si dà un generatore `r`. */
export function cresci(X, y, opzioni = {}) {
    const { classi = 2, profondita = 20, minimo = 1, misura = 'gini', quante = null, r = null } = opzioni,
        p = X[0].length;
    const nodo = (chi, livello) => {
        const conteggi = conta(y, chi, classi),
            N = { conteggi, quanti: chi.length, classe: conteggi.indexOf(Math.max(...conteggi)), livello };
        if (livello >= profondita || conteggi.some(c => c === chi.length)) return N;
        const tutte = Array.from({ length: p }, (_, j) => j),
            quali = quante ? mescola(tutte, r).slice(0, quante) : tutte,
            T = taglioMigliore(X, y, chi, { classi, misura, minimo, quali });
        if (!T) return N;
        const sotto = i => X[i][T.variabile] <= T.soglia;
        return Object.assign(N, {
            variabile: T.variabile,
            soglia: T.soglia,
            guadagno: T.guadagno,
            si: nodo(chi.filter(sotto), livello + 1),
            no: nodo(
                chi.filter(i => !sotto(i)),
                livello + 1
            )
        });
    };
    return nodo(opzioni.chi ?? X.map((_, i) => i), 0);
}
export const foglia = (N, x) => {
    while (N.si) N = x[N.variabile] <= N.soglia ? N.si : N.no;
    return N;
};
export const foglie = N => (N.si ? [...foglie(N.si), ...foglie(N.no)] : [N]);
export const altezzaDi = N => (N.si ? 1 + Math.max(altezzaDi(N.si), altezzaDi(N.no)) : 0);
export const sbagliati = N => N.quanti - Math.max(...N.conteggi);
/** I tagli da togliere uno dopo l'altro: ogni volta quello che costa meno errori per foglia risparmiata. Restituisce la fila
 * degli alberi, dal più grande alla radice sola, con il prezzo a cui ognuno diventa conveniente. */
export function pota(albero) {
    const copia = N => (N.si ? { ...N, si: copia(N.si), no: copia(N.no) } : { ...N }),
        fila = [{ albero: copia(albero), prezzo: 0 }];
    let A = copia(albero);
    while (A.si) {
        A = copia(A);
        let debole = null;
        const cerca = N => {
            if (!N.si) return;
            const F = foglie(N),
                prezzo = (sbagliati(N) - somma(F.map(sbagliati))) / (F.length - 1);
            if (!debole || prezzo < debole.prezzo - 1e-12) debole = { N, prezzo };
            cerca(N.si);
            cerca(N.no);
        };
        cerca(A);
        for (const voce of ['si', 'no', 'variabile', 'soglia', 'guadagno']) delete debole.N[voce];
        const ultimo = fila.at(-1);
        if (Math.abs(ultimo.prezzo - debole.prezzo) < 1e-12 && fila.length > 1) ultimo.albero = A;
        else fila.push({ albero: A, prezzo: debole.prezzo });
    }
    return fila;
}
/** Molti alberi, ognuno su un campione ripescato e con poche variabili per taglio. `fuori` è l'errore di chi giudica ogni
 * punto con i soli alberi che non lo hanno visto. */
export function foresta(X, y, { classi = 2, alberi = 50, quante = null, seme = 1, ...altro } = {}) {
    const r = generatore(seme),
        n = X.length,
        voti = y.map(() => new Array(classi).fill(0)),
        F = [],
        fuori = [];
    for (let a = 0; a < alberi; a++) {
        const chi = Array.from({ length: n }, () => Math.floor(r() * n)),
            visto = new Set(chi),
            A = cresci(X, y, { classi, quante, r, chi, ...altro });
        F.push(A);
        y.forEach((_, i) => visto.has(i) || voti[i][foglia(A, X[i]).classe]++);
        const giudicati = voti.map((v, i) => [v, i]).filter(([v]) => somma(v) > 0);
        fuori.push(media(giudicati.map(([v, i]) => +(v.indexOf(Math.max(...v)) !== y[i]))));
    }
    return { alberi: F, fuori };
}
export const votiDi = (F, x, classi = 2) => {
    const v = new Array(classi).fill(0);
    for (const A of F) v[foglia(A, x).classe]++;
    return v.map(k => k / F.length);
};
/** Un albero che prevede un numero da un numero: ogni foglia risponde con la media dei suoi dati. */
export function scalino(x, y, profondita = 1, minimo = 1) {
    const nodo = (chi, livello) => {
        const m = media(chi.map(i => y[i])),
            N = { valore: m, quanti: chi.length };
        if (livello >= profondita || chi.length < 2 * minimo) return N;
        const o = [...chi].sort((a, b) => x[a] - x[b]),
            tot = somma(o.map(i => y[i]));
        let s = 0,
            migliore = null;
        for (let k = 0; k < o.length - 1; k++) {
            s += y[o[k]];
            if (x[o[k]] === x[o[k + 1]] || k + 1 < minimo || o.length - k - 1 < minimo) continue;
            // la somma degli scarti cala quanto cresce questa quantità
            const g = (s * s) / (k + 1) + (tot - s) ** 2 / (o.length - k - 1);
            if (!migliore || g > migliore.g + 1e-12) migliore = { g, soglia: (x[o[k]] + x[o[k + 1]]) / 2 };
        }
        if (!migliore || migliore.g - (tot * tot) / o.length < 1e-12) return N;
        return {
            ...N,
            soglia: migliore.soglia,
            si: nodo(
                chi.filter(i => x[i] <= migliore.soglia),
                livello + 1
            ),
            no: nodo(
                chi.filter(i => x[i] > migliore.soglia),
                livello + 1
            )
        };
    };
    const A = nodo(
        x.map((_, i) => i),
        0
    );
    return {
        albero: A,
        f: v => {
            let N = A;
            while (N.si) N = v <= N.soglia ? N.si : N.no;
            return N.valore;
        }
    };
}
/** Si parte dalla media; ogni passo aggiunge `quota` volte un alberello adattato sugli errori rimasti. */
export function spinta(x, y, { passi = 50, quota = 0.3, profondita = 1, minimo = 1 } = {}) {
    const base = media(y),
        pezzi = [];
    let resto = y.map(v => v - base);
    for (let k = 0; k < passi; k++) {
        const { albero, f } = scalino(x, resto, profondita, minimo);
        pezzi.push({ albero, f, resto });
        resto = resto.map((e, i) => e - quota * f(x[i]));
    }
    return { base, quota, pezzi, f: (v, fino = passi) => base + quota * somma(pezzi.slice(0, fino).map(p => p.f(v))) };
}
