/** Un piccolo compilatore (3.12.0): dal testo ai pezzi, all'albero, ai nomi controllati, al codice con una sola operazione per
 * riga, alle istruzioni di una macchina a pila che si può far girare. Il linguaggio è un ritaglio del piccolo Python. */
import { leggiProgramma, pezzi, Sbaglio } from '../algoritmi/leggi.js';
import { conto, vero } from '../algoritmi/valori.js';
import { calcola, scriviEspressione } from '../teorica/prove.js';

/** Un'espressione come nodo da disegnare: la scritta e i figli. */
export function alberoDi(e) {
    if (e.op === 'valore') return { s: scriviEspressione(e), figli: [] };
    if (e.op === 'nome') return { s: e.nome, figli: [] };
    if (e.op === 'meno') return { s: '−', figli: [alberoDi(e.a)] };
    if (e.op === 'not') return { s: 'not', figli: [alberoDi(e.a)] };
    if (e.op === 'conto') return { s: e.segno, figli: [alberoDi(e.a), alberoDi(e.b)] };
    if (e.op === 'and' || e.op === 'or') return { s: e.op, figli: [alberoDi(e.a), alberoDi(e.b)] };
    if (e.op === 'confronto' && e.v.length === 2) return { s: e.segni[0], figli: e.v.map(alberoDi) };
    throw new Sbaglio('questo compilatore non conosce l’espressione');
}
/** I nomi letti da un'espressione, nell'ordine in cui compaiono. */
export function letti(e) {
    if (e.op === 'nome') return [e.nome];
    return [e.a, e.b, ...(e.op === 'confronto' ? e.v : [])].filter(x => x?.op).flatMap(letti);
}
/** I nomi usati prima di ricevere un valore, seguendo il programma dall'alto. */
export function ignoti(istruzioni, noti = []) {
    const N = new Set(noti),
        via = [];
    const guarda = (e, riga) => letti(e).forEach(n => N.has(n) || via.push({ nome: n, riga }));
    const percorri = lista => {
        for (const s of lista) {
            if (s.fa === 'assegna') {
                guarda(s.e, s.riga);
                N.add(s.a.nome);
            } else if (s.fa === 'aggiorna') {
                guarda(s.a, s.riga);
                guarda(s.e, s.riga);
            } else if (s.fa === 'sceglie' || s.fa === 'finche') {
                guarda(s.se, s.riga);
                percorri(s.corpo);
                percorri(s.altrimenti ?? []);
            }
        }
    };
    percorri(istruzioni);
    return via;
}
/** Codice a tre indirizzi per righe senza salti: ogni riga ha una destinazione e un'operazione sola. */
export function treIndirizzi(istruzioni) {
    const righe = [];
    let t = 0;
    const metti = (e, dove = null) => {
        if (e.op === 'valore' && !dove) return { v: Number(e.v) };
        if (e.op === 'nome' && !dove) return { n: e.nome };
        const nuova =
            e.op === 'conto'
                ? { segno: e.segno, a: metti(e.a), b: metti(e.b) }
                : e.op === 'meno'
                  ? { segno: '-', a: { v: 0 }, b: metti(e.a) }
                  : { segno: null, a: metti(e) };
        const d = dove ?? `t${++t}`;
        righe.push({ d, ...nuova });
        return { n: d };
    };
    for (const s of istruzioni) {
        if (s.fa === 'assegna') metti(s.e, s.a.nome);
        else if (s.fa === 'aggiorna') metti({ op: 'conto', segno: s.segno, a: s.a, b: s.e }, s.a.nome);
        else throw new Sbaglio('qui servono righe senza salti', s.riga);
    }
    return righe;
}
export const scriviPosto = p => (p.n !== undefined ? p.n : String(p.v).replace('-', '−'));
export const scriviRiga = r => `${r.d} = ${scriviPosto(r.a)}${r.segno ? ` ${r.segno} ${scriviPosto(r.b)}` : ''}`;

/** Istruzioni per una macchina a pila: `metti` un numero, `leggi` e `scrivi` un nome, un'operazione, `salta`,
 * `evita` (salta se la cima è falsa). Un salto porta il numero dell'istruzione di arrivo. */
export function perPila(istruzioni) {
    const via = [];
    const dai = (cosa, x = null, riga = null) => via.push({ cosa, x, riga }) - 1;
    const conta = (e, riga) => {
        if (e.op === 'valore') return dai('metti', Number(e.v), riga);
        if (e.op === 'nome') return dai('leggi', e.nome, riga);
        if (e.op === 'meno') {
            dai('metti', 0, riga);
            conta(e.a, riga);
            return dai('fai', '-', riga);
        }
        if (e.op === 'confronto' && e.v.length !== 2) throw new Sbaglio('un confronto per volta', riga);
        const [a, b] = e.op === 'confronto' ? e.v : [e.a, e.b];
        if (!['conto', 'confronto'].includes(e.op))
            throw new Sbaglio('questo compilatore non conosce l’espressione', riga);
        conta(a, riga);
        conta(b, riga);
        return dai('fai', e.op === 'confronto' ? e.segni[0] : e.segno, riga);
    };
    const blocco = lista => {
        for (const s of lista) {
            if (s.fa === 'assegna') {
                conta(s.e, s.riga);
                dai('scrivi', s.a.nome, s.riga);
            } else if (s.fa === 'aggiorna') {
                dai('leggi', s.a.nome, s.riga);
                conta(s.e, s.riga);
                dai('fai', s.segno, s.riga);
                dai('scrivi', s.a.nome, s.riga);
            } else if (s.fa === 'finche') {
                const inizio = via.length;
                conta(s.se, s.riga);
                const esce = dai('evita', null, s.riga);
                blocco(s.corpo);
                dai('salta', inizio, s.riga);
                via[esce].x = via.length;
            } else if (s.fa === 'sceglie') {
                conta(s.se, s.riga);
                const falso = dai('evita', null, s.riga);
                blocco(s.corpo);
                if (s.altrimenti.length) {
                    const fine = dai('salta', null, s.riga);
                    via[falso].x = via.length;
                    blocco(s.altrimenti);
                    via[fine].x = via.length;
                } else via[falso].x = via.length;
            } else throw new Sbaglio('questo compilatore non conosce la riga', s.riga);
        }
    };
    blocco(istruzioni);
    return via;
}
/** Fa girare le istruzioni a pila e ricorda ogni passo: dove si è arrivati, la pila, i nomi, quante volte ogni istruzione ha
 * agito. */
export function giraPila(codice, valori = {}, massimo = 2000) {
    const passi = [],
        volte = codice.map(() => 0);
    let i = 0,
        pila = [],
        nomi = { ...valori };
    passi.push({ i, pila, nomi });
    while (i < codice.length && passi.length <= massimo) {
        const { cosa, x } = codice[i];
        volte[i]++;
        pila = [...pila];
        i++;
        if (cosa === 'metti') pila.push(x);
        else if (cosa === 'leggi') {
            if (!(x in nomi)) throw new Sbaglio(`${x} si legge prima di ricevere un valore`);
            pila.push(nomi[x]);
        } else if (cosa === 'scrivi') nomi = { ...nomi, [x]: pila.pop() };
        else if (cosa === 'salta') i = x;
        else if (cosa === 'evita') {
            if (!pila.pop()) i = x;
        } else {
            const b = pila.pop(),
                a = pila.pop();
            pila.push(opera(x, a, b));
        }
        passi.push({ i, pila, nomi });
    }
    return { passi, volte, nomi, massima: Math.max(...passi.map(p => p.pila.length)), sospesa: i < codice.length };
}
const CONFRONTA = {
    '==': (a, b) => a === b,
    '!=': (a, b) => a !== b,
    '<': (a, b) => a < b,
    '<=': (a, b) => a <= b,
    '>': (a, b) => a > b,
    '>=': (a, b) => a >= b
};
/** Un'operazione fra due numeri interi. */
export function opera(segno, a, b) {
    if (CONFRONTA[segno]) return CONFRONTA[segno](Number(a), Number(b));
    return Number(conto(segno, BigInt(a), BigInt(b)));
}
/** Tutte le fasi su un testo. Se una si ferma, `guasto` dice quale e perché, e le fasi successive mancano. */
export function compila(testo, noti = []) {
    const via = { testo, guasto: null },
        prova = (fase, f) => {
            if (via.guasto) return;
            try {
                f();
            } catch (e) {
                if (!(e instanceof Sbaglio)) throw e;
                via.guasto = { fase, motivo: e.message };
            }
        };
    prova('pezzi', () => {
        via.pezzi = testo.split('\n').flatMap(r => pezzi(r));
        if (!via.pezzi.length) throw new Sbaglio('manca il testo');
    });
    prova('albero', () => {
        via.istruzioni = leggiProgramma(testo);
        via.alberi = via.istruzioni.map(s => {
            if (!['assegna', 'aggiorna'].includes(s.fa) || s.a.op !== 'nome')
                throw new Sbaglio('qui servono righe come x = a + b');
            const figlio = alberoDi(s.e);
            return { s: s.fa === 'assegna' ? '=' : `${s.segno}=`, figli: [{ s: s.a.nome, figli: [] }, figlio] };
        });
    });
    prova('nomi', () => {
        const [primo] = ignoti(via.istruzioni, noti);
        if (primo) throw new Sbaglio(`${primo.nome} non ha ancora un valore`);
        via.nomi = [...new Set([...noti, ...via.istruzioni.map(s => s.a.nome)])];
    });
    prova('tre', () => (via.tre = treIndirizzi(via.istruzioni)));
    prova('pila', () => (via.pila = perPila(via.istruzioni)));
    return via;
}
/** Il risultato di un programma senza compilarlo: si percorre l'albero. Serve a confrontare i due modi. */
export function interpreta(istruzioni, valori = {}, passi = { n: 0 }) {
    let v = Object.fromEntries(Object.entries(valori).map(([k, x]) => [k, BigInt(x)]));
    for (const s of istruzioni) {
        if (++passi.n > 5000) throw new Sbaglio('troppi passi');
        if (s.fa === 'assegna') v[s.a.nome] = calcola(s.e, v);
        else if (s.fa === 'aggiorna') v[s.a.nome] = conto(s.segno, v[s.a.nome], calcola(s.e, v));
        else if (s.fa === 'finche') while (vero(calcola(s.se, v))) v = interpreta(s.corpo, v, passi);
        else if (s.fa === 'sceglie') v = interpreta(vero(calcola(s.se, v)) ? s.corpo : s.altrimenti, v, passi);
    }
    return v;
}
