/** Tipi di un termine (3.11.0): ogni parte riceve un tipo da scoprire, ogni applicazione un'equazione, e le equazioni si
 * risolvono sostituendo. Un tipo è `{ v }` per un'incognita, `{ n }` per un tipo base, `{ da, a }` per una funzione. */
import { eFunzione, eNome, scriviTermine } from './lambda.js';

const freccia = (da, a) => ({ da, a });
const PARI = freccia({ n: 'Num' }, { n: 'Bool' }),
    SOMMA = freccia({ n: 'Num' }, freccia({ n: 'Num' }, { n: 'Num' }));
/** I nomi con un tipo già deciso che gli esempi possono usare, in italiano e in inglese. */
export const CON_TIPO = {
    zero: { n: 'Num' },
    succ: freccia({ n: 'Num' }, { n: 'Num' }),
    pari: PARI,
    even: PARI,
    somma: SOMMA,
    add: SOMMA,
    vero: { n: 'Bool' },
    true: { n: 'Bool' }
};
/** Il tipo scritto, con le parentesi soltanto a sinistra delle frecce. `nomi` traduce le incognite. */
export function scriviTipo(t, nomi = x => x) {
    if (t.v) return nomi(t.v);
    if (t.n) return t.n;
    const da = scriviTipo(t.da, nomi);
    return `${t.da.da ? `(${da})` : da} → ${scriviTipo(t.a, nomi)}`;
}
const cambia = (t, v, con) => (t.v === v ? con : t.da ? freccia(cambia(t.da, v, con), cambia(t.a, v, con)) : t);
const contiene = (t, v) => t.v === v || Boolean(t.da && (contiene(t.da, v) || contiene(t.a, v)));
const uguali = (a, b) => scriviTipo(a) === scriviTipo(b);

/** Le parti del termine con il loro tipo provvisorio, e le equazioni che le legano. */
export function equazioni(termine) {
    let k = 0;
    const nuova = () => ({ v: 't' + ++k }),
        parti = [],
        eq = [];
    function guarda(t, ambiente) {
        let tipo;
        if (eNome(t)) {
            tipo = ambiente[t.x] ?? CON_TIPO[t.x];
            if (!tipo) throw new Error(`il nome ${t.x} è libero e senza tipo`);
        } else if (eFunzione(t)) {
            const x = nuova();
            tipo = freccia(x, guarda(t.corpo, { ...ambiente, [t.x]: x }));
        } else {
            const f = guarda(t.f, ambiente),
                a = guarda(t.a, ambiente);
            tipo = nuova();
            eq.push({ s: f, d: freccia(a, tipo), di: scriviTermine(t) });
        }
        parti.push({ t: scriviTermine(t), tipo });
        return tipo;
    }
    const tipo = guarda(termine, {});
    return { parti, eq, tipo };
}
/** Risolve le equazioni un passo alla volta. Ogni passo dice che cosa si è fatto: `sostituisce` un'incognita, `divide` una
 * freccia, `uguali` se non c'è nulla da fare; l'ultimo può essere `scontro` fra tipi base, o `giro` se un'incognita dovrebbe
 * contenere sé stessa. */
export function deduci(termine) {
    const { parti, eq, tipo } = equazioni(termine),
        passi = [{ fa: 'parte', parti, eq, tipo }];
    let P = parti,
        E = eq,
        T = tipo;
    while (E.length) {
        const [{ s, d, di }, ...resto] = E;
        let fa, v, con;
        if (uguali(s, d)) {
            fa = 'uguali';
            E = resto;
        } else if (s.v || d.v) {
            [v, con] = s.v ? [s.v, d] : [d.v, s];
            if (contiene(con, v)) {
                passi.push({ fa: 'giro', s, d, di, parti: P, eq: E, tipo: T });
                return { passi, tipo: null };
            }
            fa = 'sostituisce';
            E = resto.map(e => ({ ...e, s: cambia(e.s, v, con), d: cambia(e.d, v, con) }));
            P = P.map(p => ({ ...p, tipo: cambia(p.tipo, v, con) }));
            T = cambia(T, v, con);
        } else if (s.da && d.da) {
            fa = 'divide';
            E = [{ s: s.da, d: d.da, di }, { s: s.a, d: d.a, di }, ...resto];
        } else {
            passi.push({ fa: 'scontro', s, d, di, parti: P, eq: E, tipo: T });
            return { passi, tipo: null };
        }
        passi.push({ fa, s, d, di, v, con, parti: P, eq: E, tipo: T });
    }
    return { passi, tipo: T };
}
/** Il tipo con le incognite rinominate a, b, c nell'ordine in cui compaiono. */
export function tipoPulito(t) {
    const visti = [];
    return scriviTipo(t, v => {
        if (!visti.includes(v)) visti.push(v);
        return 'abcdefghij'[visti.indexOf(v)];
    });
}
