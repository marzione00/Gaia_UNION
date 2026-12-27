/** Grammatiche libere dal contesto (3.11.0): regole scritte come testo, tutti gli alberi di una parola, derivazioni, tabella
 * di un analizzatore che guarda un simbolo avanti, tabella triangolare per le grammatiche con regole a due pezzi. */

/** Il segno della parola vuota nelle regole. */
export const NULLA = 'ε';
/** La fine della parola, nella tabella di un analizzatore. */
export const FINE = '$';

/** Legge una grammatica: una riga per simbolo, `E -> E + T | T`, con gli spazi fra un simbolo e l'altro. I simboli a
 * sinistra delle frecce sono quelli da sviluppare, il primo è quello di partenza. */
export function leggiGrammatica(righe) {
    const regole = [];
    for (const riga of [].concat(righe).filter(r => r.trim())) {
        const [sinistra, destra, ...altro] = riga.split(/->|→/);
        if (!destra?.trim() || altro.length || !/^\s*\S+\s*$/.test(sinistra))
            throw new Error(`regola da rivedere: ${riga.trim()}`);
        for (const via of destra.split('|')) {
            const simboli = via.trim().split(/\s+/).filter(Boolean);
            if (!simboli.length) throw new Error(`manca una strada in: ${riga.trim()}`);
            regole.push({ da: sinistra.trim(), a: simboli.filter(x => x !== NULLA) });
        }
    }
    if (!regole.length) throw new Error('la grammatica è vuota');
    const variabili = [...new Set(regole.map(r => r.da))],
        terminali = [...new Set(regole.flatMap(r => r.a).filter(x => !variabili.includes(x)))];
    return { inizio: regole[0].da, regole, variabili, terminali };
}
export const scriviRegola = ({ da, a }) => `${da} → ${a.join(' ') || NULLA}`;

/** Divide una parola nei terminali della grammatica: con gli spazi se ci sono, altrimenti prendendo il pezzo più lungo. */
export function pezziDi(G, parola) {
    const testo = parola.trim();
    if (!testo || testo === NULLA) return [];
    if (/\s/.test(testo)) return testo.split(/\s+/);
    const noti = G.terminali.toSorted((a, b) => b.length - a.length),
        via = [];
    for (let i = 0; i < testo.length;) {
        const x = noti.find(t => testo.startsWith(t, i)) ?? testo[i];
        via.push(x);
        i += x.length;
    }
    return via;
}

/** Tutti gli alberi che ricavano la parola dal simbolo di partenza, al più `massimo`. Un nodo è `{ s, figli }`, una foglia
 * `{ s }`; una regola vuota dà un nodo senza figli. Gli alberi che ripetono un simbolo sullo stesso tratto restano fuori. */
export function alberi(G, simboli, massimo = 60) {
    const aperti = new Set(),
        noti = new Map();
    /** I tratti rimandati perché già aperti: finché ce ne sono, un elenco è parziale e non si può ricordare. */
    const rimandati = new Set();
    function daSimbolo(s, i, j) {
        if (!G.variabili.includes(s)) return j === i + 1 && simboli[i] === s ? [{ s }] : [];
        const k = `${s} ${i} ${j}`;
        if (noti.has(k)) return noti.get(k);
        if (aperti.has(k)) {
            rimandati.add(k);
            return [];
        }
        aperti.add(k);
        const via = [];
        for (const r of G.regole.filter(x => x.da === s))
            for (const figli of daFila(r.a, i, j)) if (via.length < massimo) via.push({ s, figli });
        aperti.delete(k);
        rimandati.delete(k);
        if (!rimandati.size) noti.set(k, via);
        return via;
    }
    function daFila(a, i, j) {
        if (!a.length) return i === j ? [[]] : [];
        const [primo, ...resto] = a,
            via = [];
        for (let m = i; m <= j; m++) {
            if (!G.variabili.includes(primo) && m !== i + 1) continue;
            const teste = daSimbolo(primo, i, m);
            if (!teste.length) continue;
            for (const coda of daFila(resto, m, j))
                for (const t of teste) if (via.length < massimo) via.push([t, ...coda]);
        }
        return via;
    }
    return daSimbolo(G.inizio, 0, simboli.length);
}
/** La parola che si legge sulle foglie di un albero. */
export const foglieDi = n => (n.figli ? n.figli.flatMap(foglieDi) : [n.s]);

/** Le righe della derivazione che sviluppa sempre il simbolo più a sinistra (o più a destra): ogni riga è la fila dei
 * simboli, con la regola usata e il posto del simbolo sviluppato. */
export function derivazione(albero, verso = 'sinistra') {
    let fila = [albero];
    const righe = [{ simboli: [albero.s], regola: null, posto: null }];
    for (;;) {
        const aperti = fila.map((n, k) => (n.figli ? k : -1)).filter(k => k >= 0),
            posto = verso === 'destra' ? aperti.at(-1) : aperti[0];
        if (posto === undefined) return righe;
        const n = fila[posto];
        fila = [...fila.slice(0, posto), ...n.figli, ...fila.slice(posto + 1)];
        righe.push({
            simboli: fila.map(x => x.s),
            regola: { da: n.s, a: n.figli.map(x => x.s) },
            posto,
            quanti: n.figli.length
        });
    }
}

/** Il valore di un albero di espressioni con +, −, ·, parentesi e numeri: serve a mostrare che cosa cambia fra due alberi. */
export function valoreDi(n) {
    if (!n.figli) return Number(n.s);
    const f = n.figli;
    if (f.length === 1) return valoreDi(f[0]);
    if (f.length === 3 && f[0].s === '(') return valoreDi(f[1]);
    if (f.length !== 3) return NaN;
    const [a, b] = [valoreDi(f[0]), valoreDi(f[2])];
    return { '+': a + b, '-': a - b, '·': a * b, '*': a * b }[f[1].s] ?? NaN;
}

/** I simboli che possono sparire, i terminali con cui può cominciare ciascun simbolo e quelli che possono seguirlo. */
export function insiemi(G) {
    const spariscono = new Set(),
        primi = Object.fromEntries(G.variabili.map(v => [v, new Set()])),
        seguenti = Object.fromEntries(G.variabili.map(v => [v, new Set()]));
    seguenti[G.inizio].add(FINE);
    for (let cambia = true; cambia;) {
        cambia = false;
        const metti = (dove, x) => {
            if (!dove.has(x)) {
                dove.add(x);
                cambia = true;
            }
        };
        for (const { da, a } of G.regole) {
            if (a.every(x => spariscono.has(x))) metti(spariscono, da);
            for (const x of primiDi(a, primi, spariscono)) metti(primi[da], x);
            a.forEach((x, k) => {
                if (!seguenti[x]) return;
                const coda = a.slice(k + 1);
                for (const y of primiDi(coda, primi, spariscono)) metti(seguenti[x], y);
                if (coda.every(y => spariscono.has(y))) for (const y of seguenti[da]) metti(seguenti[x], y);
            });
        }
    }
    return { spariscono, primi, seguenti };
}
/** I terminali con cui può cominciare una fila di simboli. */
function primiDi(fila, primi, spariscono) {
    const via = new Set();
    for (const x of fila) {
        for (const y of primi[x] ?? [x]) via.add(y);
        if (!spariscono.has(x)) break;
    }
    return via;
}

/** La tabella di un analizzatore LL(1): per ogni simbolo da sviluppare e ogni terminale in arrivo, le regole possibili. Dove
 * sono più d'una, un simbolo solo in avanti non basta a scegliere. */
export function tabellaPredittiva(G) {
    const { spariscono, primi, seguenti } = insiemi(G),
        celle = Object.fromEntries(G.variabili.map(v => [v, {}])),
        metti = (v, t, r) => (celle[v][t] ??= []).includes(r) || celle[v][t].push(r);
    for (const r of G.regole) {
        for (const t of primiDi(r.a, primi, spariscono)) metti(r.da, t, r);
        if (r.a.every(x => spariscono.has(x))) for (const t of seguenti[r.da]) metti(r.da, t, r);
    }
    const conflitti = G.variabili.flatMap(v =>
        Object.entries(celle[v]).flatMap(([t, l]) => (l.length > 1 ? [{ v, t, regole: l }] : []))
    );
    return { celle, conflitti, primi, seguenti, spariscono };
}
/** L'analisi con la pila: in cima il simbolo che ci si aspetta. Ogni passo dice pila, parola che resta, mossa e albero. */
export function analizza(G, simboli, massimo = 200) {
    const { celle, conflitti } = tabellaPredittiva(G);
    if (conflitti.length) throw new Error('un simbolo in avanti non basta per scegliere la regola');
    const radice = { s: G.inizio },
        pila = [{ s: FINE }, radice],
        resto = [...simboli, FINE],
        copia = n => (n.figli ? { s: n.s, figli: n.figli.map(copia) } : { s: n.s, letta: n.letta }),
        passi = [],
        foto = (mossa, altro = {}) =>
            passi.push({ pila: pila.map(n => n.s), resto: [...resto], mossa, albero: copia(radice), ...altro });
    foto('parte');
    while (passi.length < massimo) {
        const cima = pila.at(-1),
            t = resto[0];
        if (cima.s === FINE && t === FINE) {
            foto('accetta');
            return { passi, accetta: true };
        }
        if (cima.s === t) {
            pila.pop();
            cima.letta = true;
            resto.shift();
            foto('legge', { simbolo: t });
            continue;
        }
        const regola = celle[cima.s]?.[t]?.[0];
        if (!regola) {
            foto('errore', { cima: cima.s, simbolo: t, attesi: Object.keys(celle[cima.s] ?? { [cima.s]: 1 }) });
            return { passi, accetta: false };
        }
        pila.pop();
        cima.figli = regola.a.map(s => ({ s }));
        pila.push(...cima.figli.toReversed());
        foto('sviluppa', { regola, simbolo: t });
    }
    return { passi, accetta: false };
}

/** Vera se ogni regola ha a destra due simboli da sviluppare oppure un terminale solo: la forma che serve al triangolo. */
export const aDuePezzi = G =>
    G.regole.every(
        ({ a }) =>
            (a.length === 2 && a.every(x => G.variabili.includes(x))) || (a.length === 1 && !G.variabili.includes(a[0]))
    );
/** La tabella triangolare di Cocke, Younger e Kasami: `T[l][i]` elenca i simboli che ricavano il tratto lungo l+1 che
 * comincia al posto i, ciascuno con i modi in cui ci arriva. */
export function triangolo(G, simboli) {
    if (!aDuePezzi(G)) throw new Error('servono regole con due simboli, oppure con un terminale solo');
    const n = simboli.length,
        T = [
            simboli.map(x => G.regole.filter(r => r.a.length === 1 && r.a[0] === x).map(r => ({ s: r.da, modi: [] })))
        ];
    for (let l = 1; l < n; l++) {
        T.push(
            Array.from({ length: n - l }, (_, i) => {
                const trovati = new Map();
                for (let m = 0; m < l; m++)
                    for (const r of G.regole.filter(x => x.a.length === 2))
                        if (T[m][i].some(x => x.s === r.a[0]) && T[l - m - 1][i + m + 1].some(x => x.s === r.a[1])) {
                            if (!trovati.has(r.da)) trovati.set(r.da, { s: r.da, modi: [] });
                            trovati.get(r.da).modi.push({ taglio: m, a: r.a });
                        }
                return [...trovati.values()];
            })
        );
    }
    return { T, accetta: n > 0 && T[n - 1][0].some(x => x.s === G.inizio) };
}
