/** Ordinare e cercare (3.10.0): sei algoritmi che raccontano ogni confronto e ogni spostamento, e l'albero dei confronti che
 * bastano per ordinare pochi elementi. */

/** Un generatore ripetibile di numeri fra 0 e 1. */
export function caso(seme) {
    let s = seme >>> 0;
    return () => {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        return s / 2 ** 32;
    };
}
/** Una fila di `n` valori diversi in una disposizione: `caso`, `ordinata`, `rovesciata`, `quasi`, oppure `ripetuta`. */
export function fila(n, disposizione = 'caso', seme = 7) {
    const r = caso(seme),
        v = Array.from({ length: n }, (_, k) => k + 1),
        scambia = (i, j) => ([v[i], v[j]] = [v[j], v[i]]);
    if (disposizione === 'rovesciata') return v.reverse();
    if (disposizione === 'ripetuta') return v.map(() => 1 + Math.floor(4 * r()));
    if (disposizione === 'quasi' && n > 2)
        for (let k = 0; k < Math.max(1, Math.round(n / 8)); k++) {
            const i = Math.floor(r() * (n - 2));
            scambia(i, i + 1 + Math.floor(2 * r()));
        }
    if (disposizione === 'caso') for (let i = n - 1; i > 0; i--) scambia(i, Math.floor(r() * (i + 1)));
    return v;
}

/** La fila su cui lavora un algoritmo: conta confronti e spostamenti, e a ogni gesto ricorda un passo. */
class Banco {
    constructor(v, ricorda) {
        Object.assign(this, { v: [...v], ricorda, passi: [], confronti: 0, spostamenti: 0, fermi: new Set() });
        this.zona = [0, v.length - 1];
        this.passo('inizio');
    }
    passo(gesto, posti = []) {
        if (!this.ricorda) return;
        const { confronti, spostamenti, zona } = this;
        this.passi.push({
            gesto,
            posti,
            v: [...this.v],
            fermi: new Set(this.fermi),
            zona: [...zona],
            confronti,
            spostamenti
        });
    }
    /** Il segno della differenza fra gli elementi di due posti. */
    guarda(i, j) {
        this.confronti++;
        this.passo('guarda', [i, j]);
        return Math.sign(this.v[i] - this.v[j]);
    }
    scambia(i, j) {
        if (i === j) return;
        [this.v[i], this.v[j]] = [this.v[j], this.v[i]];
        this.spostamenti += 2;
        this.passo('scambia', [i, j]);
    }
    scrivi(i, x) {
        this.v[i] = x;
        this.spostamenti++;
        this.passo('scrivi', [i]);
    }
    ferma(...posti) {
        posti.forEach(i => this.fermi.add(i));
    }
}
function selezione(B) {
    const n = B.v.length;
    for (let i = 0; i < n - 1; i++) {
        let m = i;
        B.zona = [i, n - 1];
        for (let j = i + 1; j < n; j++) if (B.guarda(j, m) < 0) m = j;
        B.scambia(i, m);
        B.ferma(i);
    }
}
function inserimento(B) {
    for (let i = 1; i < B.v.length; i++) {
        B.zona = [0, i];
        for (let j = i; j > 0 && B.guarda(j, j - 1) < 0; j--) B.scambia(j, j - 1);
    }
}
function fusione(B, a = 0, b = B.v.length - 1) {
    if (a >= b) return;
    const m = (a + b) >> 1;
    fusione(B, a, m);
    fusione(B, m + 1, b);
    B.zona = [a, b];
    const via = [];
    let i = a,
        j = m + 1;
    while (i <= m && j <= b) via.push(B.guarda(i, j) <= 0 ? B.v[i++] : B.v[j++]);
    while (i <= m) via.push(B.v[i++]);
    while (j <= b) via.push(B.v[j++]);
    via.forEach((x, k) => B.scrivi(a + k, x));
}
/** Divide attorno a un perno. `perno` dice quale: il `primo`, quello in `mezzo` o uno a `caso`. */
function rapido(B, { perno = 'primo', seme = 3 } = {}, a = 0, b = B.v.length - 1, r = caso(seme)) {
    if (a >= b) {
        if (a === b) B.ferma(a);
        return;
    }
    B.zona = [a, b];
    B.scambia(a, { primo: a, mezzo: (a + b) >> 1, caso: a + Math.floor(r() * (b - a + 1)) }[perno]);
    let m = a;
    for (let j = a + 1; j <= b; j++) if (B.guarda(j, a) < 0) B.scambia(++m, j);
    B.scambia(a, m);
    B.ferma(m);
    rapido(B, { perno, seme }, a, m - 1, r);
    rapido(B, { perno, seme }, m + 1, b, r);
}
/** Prima si fa un mucchio con il massimo in cima, poi la cima va in fondo e il resto si risistema. */
function aMucchio(B) {
    const scendi = (k, n) => {
        for (;;) {
            let j = 2 * k + 1;
            if (j >= n) return;
            if (j + 1 < n && B.guarda(j + 1, j) > 0) j++;
            if (B.guarda(j, k) <= 0) return;
            B.scambia(k, j);
            k = j;
        }
    };
    const n = B.v.length;
    for (let k = (n >> 1) - 1; k >= 0; k--) scendi(k, n);
    for (let fine = n - 1; fine > 0; fine--) {
        B.scambia(0, fine);
        B.ferma(fine);
        B.zona = [0, fine - 1];
        scendi(0, fine);
    }
}
/** Conta quante volte compare ogni valore, poi riscrive la fila: nessun confronto fra elementi. */
function conteggio(B) {
    const quanti = new Map();
    for (const [k, x] of B.v.entries()) {
        quanti.set(x, (quanti.get(x) ?? 0) + 1);
        B.passo('conta', [k]);
    }
    let i = 0;
    for (const x of [...quanti.keys()].sort((a, b) => a - b))
        for (let k = 0; k < quanti.get(x); k++) {
            B.ferma(i);
            B.scrivi(i++, x);
        }
}
export const ORDINA = { selezione, inserimento, fusione: B => fusione(B), rapido, mucchio: aMucchio, conteggio };
/** Ordina una copia della fila. `ricorda: false` conta soltanto. */
export function ordina(v, algoritmo, { ricorda = true, ...opzioni } = {}) {
    const B = new Banco(v, ricorda);
    ORDINA[algoritmo](B, opzioni);
    B.ferma(...B.v.keys());
    B.passo('fine');
    const { passi, confronti, spostamenti } = B;
    return { v: B.v, passi, confronti, spostamenti };
}
/** Le coppie fuori ordine: sono gli scambi fra vicini che l'inserimento deve fare. */
export const inversioni = v => v.reduce((s, x, i) => s + v.slice(i + 1).filter(y => y < x).length, 0);

/** L'albero dei confronti che l'inserimento fa su `n` elementi diversi. Un nodo confronta due elementi, chiamati con il loro
 * posto di partenza; una foglia è l'ordine trovato, dal più piccolo. */
export function decisioni(n) {
    const inserisci = (ordine, i, j) => {
        if (i === n) return { ordine };
        if (j < 0) return inserisci([i, ...ordine], i + 1, i);
        const dopo = [...ordine.slice(0, j + 1), i, ...ordine.slice(j + 1)];
        return { a: i, b: ordine[j], minore: inserisci(ordine, i, j - 1), maggiore: inserisci(dopo, i + 1, i) };
    };
    return inserisci([0], 1, 0);
}
export const profonditaMassima = n =>
    n.ordine ? 0 : 1 + Math.max(profonditaMassima(n.minore), profonditaMassima(n.maggiore));
export const foglie = n => (n.ordine ? [n.ordine] : [...foglie(n.minore), ...foglie(n.maggiore)]);
/** I nodi attraversati ordinando la fila `v`. */
export function strada(n, v) {
    const via = [n];
    while (!n.ordine) via.push((n = v[n.a] < v[n.b] ? n.minore : n.maggiore));
    return via;
}
/** Il numero minimo di confronti che nessun algoritmo può evitare nel caso peggiore: il logaritmo in base due di n!. */
export function minimoConfronti(n) {
    let s = 0;
    for (let k = 2; k <= n; k++) s += Math.log2(k);
    return Math.ceil(s - 1e-9);
}
