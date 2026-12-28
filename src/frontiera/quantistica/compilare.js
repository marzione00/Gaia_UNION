/** Dalle porte che si vogliono a quelle che ci sono (3.17.0): parole di H e T sempre più vicine a una porta, una porta
 * controllata smontata in tre pezzi, circuiti riscritti con meno porte, scambi per avvicinare due qubit lontani, e il
 * piccolo elenco di segni che basta a seguire i circuiti senza T. */
import { circuito, finale } from '../circuiti.js';
import { cx } from '../calcolo.js';
import { divario, giro, catena, nota, poi, treGiri } from './giri.js';

const X = [1, 0, 0],
    Z = [0, 0, 1],
    Y = [0, 1, 0];
/** Le ventiquattro porte che si ottengono con H e S soltanto, ognuna con una parola più breve possibile. */
export const SENZA_T = (() => {
    const viste = [{ parola: '', q: [1, 0, 0, 0] }];
    for (const { parola, q } of viste)
        for (const l of ['H', 'S']) {
            const nuovo = poi(q, nota(l));
            if (viste.every(v => divario(v.q, nuovo) > 1e-5)) viste.push({ parola: parola + l, q: nuovo });
        }
    return viste;
})();
/** Tutte le porte con esattamente t lettere T, una volta ciascuna, nella forma di K. Matsumoto e K. Amano. Le parole si
 * leggono da sinistra a destra nell'ordine in cui le porte agiscono. */
export function* conT(t) {
    if (!t) {
        yield* SENZA_T;
        return;
    }
    const T = nota('T'),
        code = ['HT', 'SHT'].map(p => ({
            parola: [...p].toReversed().join(''),
            q: catena([...p].toReversed().map(nota))
        }));
    // la forma è (T o niente)(HT o SHT)…(una porta senza T): scritta da destra a sinistra, come le matrici
    function* fila(q, parola, restano) {
        if (!restano) {
            yield { q, parola };
            yield { q, parola, resta: true };
            return;
        }
        for (const s of code) yield* fila(poi(q, s.q), parola + s.parola, restano - 1);
    }
    for (const inizio of SENZA_T)
        for (const { q, parola, resta } of fila(inizio.q, inizio.parola, t - 1)) {
            if (resta) yield { q: poi(q, T), parola: parola + 'T' };
            else for (const s of code) yield { q: poi(q, s.q), parola: parola + s.parola };
        }
}
/** Quante porte diverse hanno al più t lettere T. */
export const quanteConT = t => 24 * (3 * 2 ** t - 2);
/** La parola più vicina a un giro con al più `massimo` lettere T: per ogni numero di T, la migliore trovata fin lì. */
export function piuVicine(q, massimo) {
    const via = [];
    let migliore = { divario: Infinity };
    for (let t = 0; t <= massimo; t++) {
        let alta = Math.cos((Math.min(180, migliore.divario) * Math.PI) / 360);
        for (const v of conT(t)) {
            const w = Math.abs(v.q[0] * q[0] + v.q[1] * q[1] + v.q[2] * q[2] + v.q[3] * q[3]);
            if (w > alta + 1e-12) {
                alta = w;
                migliore = { parola: v.parola, q: v.q, divario: divario(v.q, q), t };
            }
        }
        via.push(migliore);
    }
    return via;
}

/** Una porta controllata smontata: tre pezzi che senza controllo si annullano, e con due X in mezzo fanno il giro. `primo`
 * agisce per primo. Il giro ha i tre angoli di `treGiri`. */
export function smonta(q) {
    const [a, b, d] = treGiri(q);
    return {
        primo: giro(Z, (a - d) / 2),
        mezzo: catena([giro(Z, -(a + d) / 2), giro(Y, -b / 2)]),
        ultimo: catena([giro(Y, b / 2), giro(Z, d)]),
        angoli: [a, b, d]
    };
}
/** I tre pezzi rimessi in fila: spenti fanno niente, accesi fanno il giro. */
export const rimonta = ({ primo, mezzo, ultimo }, acceso) =>
    catena(acceso ? [primo, giro(X, 180), mezzo, giro(X, 180), ultimo] : [primo, mezzo, ultimo]);

/** La porta di Toffoli in tre versioni: cinque porte a due qubit con la radice di X, sei CNOT con sette T, e quella che
 * scrive la stessa tabella a meno di un segno con tre CNOT. I controlli sono 2 e 1. */
export const TOFFOLI = {
    radici: 'CSX 1 0; CNOT 2 1; CSXdg 1 0; CNOT 2 1; CSX 2 0',
    sei: 'H 0; CNOT 1 0; Tdg 0; CNOT 2 0; T 0; CNOT 1 0; Tdg 0; CNOT 2 0; T 1; T 0; H 0; CNOT 2 1; T 2; Tdg 1; CNOT 2 1',
    quasi: 'RY(pi/4) 0; CNOT 1 0; RY(pi/4) 0; CNOT 2 0; RY(-pi/4) 0; CNOT 1 0; RY(-pi/4) 0'
};
/** Due circuiti fanno la stessa cosa, a meno di una fase comune: si confrontano le uscite di ogni configurazione. */
export function uguali(A, B) {
    if (A.n !== B.n) return false;
    let fase = null;
    for (let i = 0; i < 2 ** A.n; i++) {
        const [a, b] = [finale(A, i), finale(B, i)],
            k = a.re.findIndex((x, j) => Math.hypot(x, a.im[j]) > 1e-6),
            f = cx.diviso({ re: b.re[k], im: b.im[k] }, { re: a.re[k], im: a.im[k] });
        fase ??= f;
        for (let j = 0; j < a.re.length; j++) {
            const z = cx.per(fase, { re: a.re[j], im: a.im[j] });
            if (Math.hypot(z.re - b.re[j], z.im - b.im[j]) > 1e-7) return false;
        }
    }
    return true;
}
/** Quanti turni servono, se le porte senza qubit in comune agiscono insieme: la profondità di un circuito. */
export function profondita(C) {
    const turno = new Array(C.n).fill(0);
    for (const g of C.porte) {
        const q = [...g.con, ...g.su],
            t = 1 + Math.max(...q.map(k => turno[k]));
        for (const k of q) turno[k] = t;
    }
    return Math.max(...turno);
}
/** Il conto di un circuito: porte, CNOT e simili, lettere T, profondità. */
export const conta = C => ({
    porte: C.porte.length,
    doppie: C.porte.filter(g => g.con.length + g.su.length > 1).length,
    t: C.porte.filter(g => g.p === 'T' || g.p === 'Tdg').length,
    turni: profondita(C)
});

const INVERSE = { S: 'Sdg', Sdg: 'S', T: 'Tdg', Tdg: 'T', SX: 'SXdg', SXdg: 'SX' },
    GIRANO = { RX: 'RX', RY: 'RY', RZ: 'RZ', P: 'P' },
    DI_FASE = { Z: 4, S: 2, T: 1, Sdg: 6, Tdg: 7 },
    fili = g => [...g.con, ...g.su],
    stessi = (a, b) => String(a.con) === String(b.con) && String(a.su) === String(b.su),
    tocca = (a, b) => fili(a).some(q => fili(b).includes(q));
/** Due porte si possono scambiare di posto: non hanno qubit in comune, oppure su ognuno di quelli comuni agiscono lungo lo
 * stesso asse. */
export function siScambiano(a, b) {
    const asse = (g, q) => {
        if (g.con.includes(q) || g.p in DI_FASE || g.p === 'RZ' || g.p === 'P') return 'z';
        return ['X', 'RX', 'SX', 'SXdg'].includes(g.p) ? 'x' : ['Y', 'RY'].includes(g.p) ? 'y' : null;
    };
    return fili(a)
        .filter(q => fili(b).includes(q))
        .every(q => asse(a, q) && asse(a, q) === asse(b, q));
}
/** Che cosa diventano due porte vicine sugli stessi fili: niente, una porta sola, oppure null se restano due. */
function fuse(a, b) {
    if (!stessi(a, b)) {
        const simmetriche = a.p === b.p && ['Z', 'SWAP'].includes(a.p) && fili(a).length === 2;
        return simmetriche && [...fili(a)].sort().join() === [...fili(b)].sort().join() ? [] : null;
    }
    if (a.p === b.p && ['X', 'Y', 'Z', 'H', 'SWAP'].includes(a.p)) return [];
    if (INVERSE[a.p] === b.p) return [];
    if (a.p in GIRANO && a.p === b.p) {
        const giri = (a.a + b.a) / Math.PI;
        return Math.abs(giri / 2 - Math.round(giri / 2)) < 1e-9 &&
            (a.p === 'P' || Math.abs(giri % 4) < 1e-9 || !a.con.length)
            ? []
            : [{ ...a, a: a.a + b.a }];
    }
    if (a.p in DI_FASE && b.p in DI_FASE) {
        const k = (DI_FASE[a.p] + DI_FASE[b.p]) % 8,
            p = Object.keys(DI_FASE).find(n => DI_FASE[n] === k);
        return !k ? [] : p ? [{ ...a, p }] : null;
    }
    if (a.p === b.p && a.p === 'SX') return [{ ...a, p: 'X' }];
    return null;
}
/** Una sola mossa: la prima coppia che si può accostare e fondere, oppure tre porte H·P·H che diventano una. */
function mossa(l) {
    for (let i = 0; i < l.length; i++)
        for (let j = i + 1; j < l.length; j++) {
            const f = fuse(l[i], l[j]);
            if (f) {
                const senza = l.toSpliced(j, 1);
                senza.splice(i, 1, ...f);
                return {
                    regola: j === i + 1 || !l.slice(i + 1, j).some(g => tocca(g, l[i])) ? 'vicine' : 'scambio',
                    quali: [i, j],
                    porte: senza
                };
            }
            if (!siScambiano(l[i], l[j])) break;
        }
    for (let i = 0; i < l.length; i++) {
        if (l[i].p !== 'H' || l[i].con.length) continue;
        const q = l[i].su[0],
            dopo = l.map((g, k) => k).filter(k => k > i && fili(l[k]).includes(q)),
            [m, n] = dopo;
        if (n === undefined || l[n].p !== 'H' || l[n].con.length || l[m].su[0] !== q || l[m].su.length > 1) continue;
        const cambia = { X: 'Z', Z: 'X' }[l[m].p];
        if (!cambia) continue;
        // La porta con un controllo resta al suo posto: gli altri suoi fili non si spostano.
        const porte = l.map((g, k) => (k === m ? { ...g, p: cambia } : g)).filter((_, k) => k !== i && k !== n);
        return { regola: 'panino', quali: [i, m, n], porte };
    }
    return null;
}
/** Le mosse che accorciano un circuito, una alla volta: ognuna dice la regola, le porte coinvolte e il circuito dopo. */
export function semplifica(C) {
    const via = [];
    let qui = C;
    for (let m; via.length < 60 && (m = mossa(qui.porte));) {
        const dopo = circuito(C.n, m.porte);
        via.push({ regola: m.regola, quali: m.quali, prima: qui, dopo });
        qui = dopo;
    }
    return via;
}

/** Il cammino più breve fra due posti di una mappa, dati i collegamenti. */
export function cammino(archi, da, a) {
    const prima = new Map([[da, null]]);
    for (const p of prima.keys())
        for (const [x, y] of archi)
            for (const [u, v] of [
                [x, y],
                [y, x]
            ])
                if (u === p && !prima.has(v)) prima.set(v, u);
    const via = [];
    for (let p = a; p !== null && p !== undefined; p = prima.get(p)) via.unshift(p);
    return via;
}
/** Un circuito portato su una macchina in cui agiscono insieme solo i qubit collegati: prima di ogni porta doppia fra posti
 * lontani si aggiungono scambi lungo il cammino più breve. `dove[q]` è il posto del qubit q. */
export function instrada(C, archi, dove = Array.from({ length: C.n }, (_, q) => q)) {
    const posto = [...dove],
        porte = [];
    for (const g of C.porte) {
        const f = fili(g);
        if (f.length === 2) {
            const via = cammino(archi, posto[f[0]], posto[f[1]]);
            for (let k = 0; k < via.length - 2; k++) {
                porte.push({ p: 'SWAP', su: [via[k], via[k + 1]], aggiunta: true });
                const [a, b] = [posto.indexOf(via[k]), posto.indexOf(via[k + 1])];
                if (a >= 0) posto[a] = via[k + 1];
                if (b >= 0) posto[b] = via[k];
            }
        }
        porte.push({ ...g, con: g.con.map(q => posto[q]), su: g.su.map(q => posto[q]) });
    }
    return { porte, posto, scambi: porte.filter(g => g.aggiunta).length };
}

/** Un segno e una lettera per qubit, per esempio +XZ: si trasforma sotto H, S, CNOT e le porte che ne nascono. `x` e `z`
 * sono maschere di bit; Y ha entrambi. Restituisce null se la riga diventa una somma di righe. */
export function trasforma({ x, z, meno }, g) {
    const b = q => 1 << q,
        [q] = g.su,
        ha = (m, k) => Boolean(m & b(k));
    let segno = meno;
    if (g.con.length === 1 && g.p === 'X') {
        const [k] = g.con;
        if (ha(x, k) && ha(z, q) && ha(x, q) === ha(z, k)) segno = !segno;
        return { x: ha(x, k) ? x ^ b(q) : x, z: ha(z, q) ? z ^ b(k) : z, meno: segno };
    }
    if (g.con.length === 1 && g.p === 'Z') {
        const H = { p: 'H', con: [], su: [q] };
        return [H, { p: 'X', con: g.con, su: [q] }, H].reduce(trasforma, { x, z, meno });
    }
    if (g.con.length) return null;
    const [ax, az] = [ha(x, q), ha(z, q)];
    switch (g.p) {
        case 'I':
            return { x, z, meno };
        case 'X':
            return { x, z, meno: segno !== az };
        case 'Z':
            return { x, z, meno: segno !== ax };
        case 'Y':
            return { x, z, meno: segno !== (ax !== az) };
        case 'H':
            return {
                x: az ? x | b(q) : x & ~b(q),
                z: ax ? z | b(q) : z & ~b(q),
                meno: segno !== (ax && az)
            };
        case 'T':
        case 'Tdg':
            // un ottavo di giro attorno a z lascia ferme I e Z, e porta X e Y fuori elenco
            return ax ? null : { x, z, meno };
        case 'S':
            return { x, z: ax ? z ^ b(q) : z, meno: segno !== (ax && az) };
        case 'Sdg':
            return { x, z: ax ? z ^ b(q) : z, meno: segno !== (ax && !az) };
        case 'SWAP': {
            const r = g.su[1],
                cambia = m => (ha(m, q) === ha(m, r) ? m : m ^ b(q) ^ b(r));
            return { x: cambia(x), z: cambia(z), meno };
        }
    }
    return null;
}
/** L'elenco dopo ogni porta, partendo da tutti gli zeri: una riga Z per qubit, dal più alto. Dopo la prima porta fuori
 * elenco vale null. */
export function elenchi(C) {
    const via = [Array.from({ length: C.n }, (_, k) => ({ x: 0, z: 1 << (C.n - 1 - k), meno: false }))];
    for (const g of C.porte) {
        const dopo = via.at(-1)?.map(r => trasforma(r, g));
        via.push(!dopo || dopo.includes(null) ? null : dopo);
    }
    return via;
}
export const rigaDi = ({ x, z, meno }, n) =>
    (meno ? '−' : '+') +
    Array.from({ length: n }, (_, k) => n - 1 - k)
        .map(q => ['I', 'X', 'Z', 'Y'][((x >> q) & 1) + 2 * ((z >> q) & 1)])
        .join('');
