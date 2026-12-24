/** Automi finiti e macchine di Turing (3.2.0): riconoscere una parola un simbolo alla volta, passare da un automa non
 * deterministico a uno deterministico, minimizzarlo, eseguire una macchina di Turing. Funzioni pure. */

/** Un automa: `stati`, `alfabeto`, `iniziale`, `finali` e `delta[stato][simbolo]` = elenco di stati; 'ε' è la mossa vuota. */
export function automa({ stati, alfabeto, iniziale, finali, delta }) {
    const S = new Set(stati),
        T = {};
    if (!S.has(iniziale)) throw Error('Stato iniziale sconosciuto');
    for (const f of finali) if (!S.has(f)) throw Error('Stato finale sconosciuto: ' + f);
    for (const q of stati) {
        T[q] = {};
        for (const [a, v] of Object.entries(delta[q] || {})) {
            const l = [...new Set([].concat(v))];
            if (a !== 'ε' && !alfabeto.includes(a)) throw Error('Simbolo fuori alfabeto: ' + a);
            for (const x of l) if (!S.has(x)) throw Error('Transizione verso uno stato sconosciuto: ' + x);
            if (l.length) T[q][a] = l;
        }
    }
    return { stati: [...stati], alfabeto: [...alfabeto], iniziale, finali: [...finali], delta: T };
}
export const deterministico = A =>
    A.stati.every(q => !A.delta[q]['ε'] && A.alfabeto.every(a => (A.delta[q][a] || []).length === 1));
/** Gli stati raggiungibili senza leggere nulla, nell'ordine dell'automa. */
export function chiusura(A, insieme) {
    const v = new Set(insieme),
        coda = [...v];
    while (coda.length)
        for (const x of A.delta[coda.pop()]['ε'] || [])
            if (!v.has(x)) {
                v.add(x);
                coda.push(x);
            }
    return A.stati.filter(q => v.has(q));
}
/** La lettura passo per passo: a ogni passo gli stati attivi, il simbolo letto e le frecce percorse. */
export function leggi(A, parola) {
    const simboli = [...parola],
        passi = [{ stati: chiusura(A, [A.iniziale]), letto: null, frecce: [] }];
    for (const a of simboli) {
        if (!A.alfabeto.includes(a)) return { passi, accetta: false, estraneo: a };
        const da = passi.at(-1).stati,
            frecce = da.flatMap(q => (A.delta[q][a] || []).map(x => [q, x]));
        passi.push({
            stati: chiusura(
                A,
                frecce.map(f => f[1])
            ),
            letto: a,
            frecce
        });
    }
    return { passi, accetta: passi.at(-1).stati.some(q => A.finali.includes(q)), estraneo: null };
}
export const accetta = (A, parola) => leggi(A, parola).accetta;
/** La costruzione dei sottoinsiemi: ogni stato nuovo è un insieme di stati vecchi, «∅» compreso quando serve. */
export function determinizza(A) {
    const nome = l => (l.length ? '{' + l.join(',') + '}' : '∅'),
        inizio = chiusura(A, [A.iniziale]),
        visti = new Map([[nome(inizio), inizio]]),
        coda = [inizio],
        delta = {};
    while (coda.length) {
        const l = coda.shift(),
            n = nome(l);
        delta[n] = {};
        for (const a of A.alfabeto) {
            const m = chiusura(
                    A,
                    l.flatMap(q => A.delta[q][a] || [])
                ),
                k = nome(m);
            delta[n][a] = [k];
            if (!visti.has(k)) {
                visti.set(k, m);
                coda.push(m);
            }
        }
    }
    return automa({
        stati: [...visti.keys()],
        alfabeto: A.alfabeto,
        iniziale: nome(inizio),
        finali: [...visti].filter(([, l]) => l.some(q => A.finali.includes(q))).map(([k]) => k),
        delta
    });
}
/** L'automa deterministico con il minimo numero di stati: si separano gli stati che qualche parola distingue. */
export function minimizza(D) {
    if (!deterministico(D)) D = determinizza(D);
    const vivi = [D.iniziale];
    for (const q of vivi)
        for (const a of D.alfabeto) {
            const x = D.delta[q][a][0];
            if (!vivi.includes(x)) vivi.push(x);
        }
    let classe = Object.fromEntries(vivi.map(q => [q, D.finali.includes(q) ? 1 : 0])),
        n = new Set(Object.values(classe)).size;
    for (;;) {
        const firme = new Map(),
            nuova = {};
        for (const q of vivi) {
            const k = [classe[q], ...D.alfabeto.map(a => classe[D.delta[q][a][0]])].join('|');
            if (!firme.has(k)) firme.set(k, firme.size);
            nuova[q] = firme.get(k);
        }
        classe = nuova;
        if (firme.size === n) break;
        n = firme.size;
    }
    const nome = q => 's' + classe[q],
        uno = [...new Map(vivi.map(q => [nome(q), q])).entries()];
    return automa({
        stati: uno.map(([k]) => k),
        alfabeto: D.alfabeto,
        iniziale: nome(D.iniziale),
        finali: uno.filter(([, q]) => D.finali.includes(q)).map(([k]) => k),
        delta: Object.fromEntries(
            uno.map(([k, q]) => [k, Object.fromEntries(D.alfabeto.map(a => [a, [nome(D.delta[q][a][0])]]))])
        )
    });
}

/** Il simbolo della casella vuota sul nastro. */
export const VUOTO = '_';
/** Una macchina di Turing a un nastro: `delta['stato,simbolo'] = [stato, simbolo scritto, mossa]`, mossa -1, 0 oppure 1. */
export function macchina({ iniziale, accetta: si, rifiuta: no = null, delta }) {
    for (const [k, v] of Object.entries(delta)) {
        if (
            !/^[^,]+,.$/u.test(k) ||
            !Array.isArray(v) ||
            v.length !== 3 ||
            [...v[1]].length !== 1 ||
            ![-1, 0, 1].includes(v[2])
        )
            throw Error('Transizione non valida: ' + k);
    }
    return {
        iniziale,
        accetta: si,
        rifiuta: no,
        delta: { ...delta },
        stati: [
            ...new Set([
                iniziale,
                ...Object.entries(delta).flatMap(([k, v]) => [k.slice(0, k.lastIndexOf(',')), v[0]]),
                si,
                ...(no ? [no] : [])
            ])
        ]
    };
}
/** L'esecuzione, al più `massimo` passi. Il nastro cresce da entrambe le parti: `da` è la posizione della prima casella. */
export function esegui(M, parola, massimo = 400) {
    const nastro = new Map([...parola].map((x, i) => [i, x])),
        passi = [];
    let stato = M.iniziale,
        testa = 0;
    const foto = regola => {
        const k = [...nastro.keys(), testa],
            da = Math.min(...k),
            a = Math.max(...k);
        passi.push({
            stato,
            testa,
            da,
            celle: Array.from({ length: a - da + 1 }, (_, i) => nastro.get(da + i) ?? VUOTO),
            regola
        });
    };
    foto(null);
    for (let n = 0; n < massimo; n++) {
        if (stato === M.accetta || stato === M.rifiuta)
            return { passi, esito: stato === M.accetta ? 'accetta' : 'rifiuta' };
        const k = stato + ',' + (nastro.get(testa) ?? VUOTO),
            r = M.delta[k];
        if (!r) return { passi, esito: 'rifiuta' };
        nastro.set(testa, r[1]);
        stato = r[0];
        testa += r[2];
        foto(k);
    }
    return { passi, esito: stato === M.accetta ? 'accetta' : stato === M.rifiuta ? 'rifiuta' : 'continua' };
}
/** Che cosa resta scritto, senza le caselle vuote ai bordi. */
export const scritto = p => p.celle.join('').replace(/^_+|_+$/g, '');
