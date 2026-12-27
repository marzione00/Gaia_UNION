/** Oggetti e funzioni (3.12.0): una proprietà che i metodi mantengono, la classe che risponde a una chiamata, una catena di
 * trasformazioni eseguita tutta insieme o un elemento per volta, ciò che si tocca quando un programma cresce. */
import { leggiEspressione } from '../algoritmi/leggi.js';
import { vero } from '../algoritmi/valori.js';
import { calcola } from '../teorica/prove.js';
import { interi, leggiMossa, mossa, normali } from './mossa.js';

/** Un oggetto con i suoi campi, la proprietà promessa e i metodi, scritti come righe del piccolo Python. */
export function leggiOggetto({ campi, promessa, metodi }) {
    const P = leggiEspressione(promessa),
        M = Object.fromEntries(Object.entries(metodi).map(([n, righe]) => [n, leggiMossa(righe)]));
    return {
        campi,
        metodi: Object.keys(metodi),
        mantiene: v => vero(calcola(P, interi(v))),
        dopo: (v, metodo) => normali(mossa(M[metodo], interi(v)))
    };
}
const chiave = v => Object.values(v).join(',');
/** Gli stati che i soli metodi raggiungono partendo da `da`, con i campi fra 0 e `massimo`; `rotto` è la strada più breve
 * verso uno stato che tradisce la promessa, oppure null. */
export function raggiunti(O, da = O.campi, massimo = 9) {
    const visti = new Map([[chiave(da), { v: da, strada: [] }]]),
        fila = [visti.get(chiave(da))];
    let rotto = null;
    for (const s of fila) {
        if (!O.mantiene(s.v)) {
            rotto ??= s;
            continue;
        }
        for (const m of O.metodi) {
            const v = O.dopo(s.v, m);
            if (visti.has(chiave(v)) || Object.values(v).some(x => x < -1 || x > massimo)) continue;
            const nuovo = { v, strada: [...s.strada, m] };
            visti.set(chiave(v), nuovo);
            fila.push(nuovo);
        }
    }
    return { visti, rotto };
}

/** Chi risponde a una chiamata. `classi` è un elenco di `{ nome, padre, metodi }`, e ogni metodo elenca le chiamate che fa:
 * `area` riparte dalla classe dell'oggetto, `super.area` dalla classe sopra quella in cui il metodo è scritto. Con `fissa` una
 * chiamata riparte dalla classe in cui è scritta, come quando la scelta avviene prima di eseguire. */
export function chiamate(classi, classe, metodo, fissa = false) {
    const C = Object.fromEntries(classi.map(c => [c.nome, c])),
        passi = [];
    const cerca = (da, nome, profondita, sopra) => {
        const visitate = [];
        let c = da;
        for (; c; c = C[c].padre) {
            visitate.push(c);
            if (nome in C[c].metodi) break;
        }
        passi.push({ metodo: nome, visitate, trovata: c || null, profondita, sopra });
        if (!c || passi.length > 40) return false;
        return C[c].metodi[nome].every(x =>
            x.startsWith('super.')
                ? cerca(C[c].padre, x.slice(6), profondita + 1, true)
                : cerca(fissa ? c : classe, x, profondita + 1, false)
        );
    };
    return { completa: cerca(classe, metodo, 0, false), passi };
}

/** Una catena di trasformazioni su un elenco di numeri. Ogni stadio è `{ fa, con }`: `trasforma` e `filtra` con
 * un'espressione in x, `prendi` con un numero. `pigra` manda avanti un elemento per volta. */
export function catena(valori, stadi, pigra) {
    const S = stadi.map(s => ({ ...s, e: s.fa === 'prendi' ? null : leggiEspressione(s.con), presi: 0 })),
        eventi = [];
    let memoria = 0;
    /** Un elemento davanti a uno stadio: il valore che esce, oppure null se viene fermato. */
    const passa = (s, k, x) => {
        let esce = x;
        if (s.fa === 'prendi') s.presi++;
        else {
            const y = calcola(s.e, { x: BigInt(x) });
            esce = s.fa === 'filtra' ? (vero(y) ? x : null) : Number(y);
        }
        eventi.push({ stadio: S.indexOf(s), k, x, esce });
        return esce;
    };
    const pieno = s => s.fa === 'prendi' && s.presi >= Number(s.con);
    let via = [];
    if (pigra) {
        for (const [k, inizio] of valori.entries()) {
            if (S.some(pieno)) break;
            let x = inizio;
            for (const s of S) if ((x = passa(s, k, x)) === null) break;
            if (x !== null) via.push(x);
            memoria = 1;
        }
    } else {
        let ora = valori.map((x, k) => [k, x]);
        for (const s of S) {
            const dopo = [];
            for (const [k, x] of ora) {
                if (pieno(s)) break;
                const y = passa(s, k, x);
                if (y !== null) dopo.push([k, y]);
            }
            memoria = Math.max(memoria, dopo.length);
            ora = dopo;
        }
        via = ora.map(([, x]) => x);
    }
    return { eventi, risultato: via, calcoli: eventi.filter(e => stadi[e.stadio].fa !== 'prendi').length, memoria };
}

/** Un programma che cresce. Con lo stile `classi` ogni tipo ha il suo file, con lo stile `funzioni` ce l'ha ogni operazione.
 * Restituisce i file nuovi e quelli da riaprire per un'aggiunta. */
export function aggiunta(stile, che, { tipi, operazioni }) {
    const perTipo = stile === 'classi';
    return che === 'tipo'
        ? { nuovi: perTipo ? 1 : 0, riaperti: perTipo ? 0 : operazioni, caselle: operazioni }
        : { nuovi: perTipo ? 0 : 1, riaperti: perTipo ? tipi : 0, caselle: tipi };
}
/** Una storia di aggiunte (`T` un tipo, `O` un'operazione), con ciò che si è toccato in tutto. */
export function cresciuto(stile, { tipi, operazioni }, storia) {
    const somma = { tipi, operazioni, nuovi: 0, riaperti: 0 };
    for (const c of storia) {
        const che = c === 'T' ? 'tipo' : 'operazione',
            { nuovi, riaperti } = aggiunta(stile, che, somma);
        somma.nuovi += nuovi;
        somma.riaperti += riaperti;
        somma[c === 'T' ? 'tipi' : 'operazioni']++;
    }
    return somma;
}
