/** Circuiti scritti come programmi (3.17.0): il piccolo Python del laboratorio «Esecuzione di un programma» con un
 * oggetto in più, il circuito di Qiskit; lo stesso circuito in Q# e in OpenQASM; quante esecuzioni servono; un
 * esperimento con le sue barre d'errore. */
import { eseguiPassi, insegna, Oggetto, Sbaglio } from '../algoritmi.js';
import { elementi } from '../algoritmi/valori.js';
import { angoloPython, circuito, CON_ANGOLO, MASSIMO } from '../circuiti.js';
import { generatore } from '../probabilita.js';

/** I metodi di Qiskit che posano una porta: nome, controlli. */
const METODI = {
    id: ['I', 0],
    x: ['X', 0],
    y: ['Y', 0],
    z: ['Z', 0],
    h: ['H', 0],
    s: ['S', 0],
    t: ['T', 0],
    sdg: ['Sdg', 0],
    tdg: ['Tdg', 0],
    sx: ['SX', 0],
    sxdg: ['SXdg', 0],
    p: ['P', 0],
    rx: ['RX', 0],
    ry: ['RY', 0],
    rz: ['RZ', 0],
    swap: ['SWAP', 0],
    cx: ['X', 1],
    cy: ['Y', 1],
    cz: ['Z', 1],
    ch: ['H', 1],
    cs: ['S', 1],
    csx: ['SX', 1],
    cp: ['P', 1],
    crx: ['RX', 1],
    cry: ['RY', 1],
    crz: ['RZ', 1],
    cswap: ['SWAP', 1],
    ccx: ['X', 2],
    ccz: ['Z', 2]
};
/** I qubit indicati da un numero o da un elenco. Come in Python, −1 è l'ultimo. */
const elenco = (x, n) =>
        (x instanceof Oggetto ? [...elementi(x)] : [x]).map(Number).map(q => (q < 0 && q >= -n ? q + n : q)),
    controlla = (C, l) => {
        for (const q of l)
            if (!Number.isInteger(q) || q < 0 || q >= C.n)
                throw new Sbaglio(`il qubit ${q} manca: questo circuito va da 0 a ${C.n - 1}`);
        if (new Set(l).size < l.length) throw new Sbaglio('una porta vuole qubit diversi fra loro');
    };
function posa(nome, [p, k]) {
    const angolo = CON_ANGOLO.includes(p) ? 1 : 0,
        quanti = k + (p === 'SWAP' ? 2 : 1);
    return (o, ...v) => {
        const C = o.v;
        if (v.length !== angolo + quanti)
            throw new Sbaglio(
                `${nome} vuole ${angolo ? 'un angolo e ' : ''}${quanti} qubit, e ne riceve ${v.length - angolo}`
            );
        if (C.misure.length) throw new Sbaglio('qui le porte vanno posate prima delle misure');
        const file = v.slice(angolo).map(x => elenco(x, C.n)),
            lunga = Math.max(...file.map(f => f.length));
        for (let i = 0; i < lunga; i++) {
            const q = file.map(f => f[f.length === 1 ? 0 : i]);
            controlla(C, q);
            C.porte.push({ p, con: q.slice(0, k), su: q.slice(k), ...(angolo ? { a: Number(v[0]) } : {}) });
        }
        return null;
    };
}
insegna('circuito', {
    ...Object.fromEntries(Object.entries(METODI).map(([nome, m]) => [nome, posa(nome, m)])),
    barrier: () => null,
    measure_all: o => {
        o.v.misure = Array.from({ length: o.v.n }, (_, q) => [q, q]);
        return null;
    },
    measure: (o, q, b) => {
        const [quali, bit] = [elenco(q, o.v.n), elenco(b ?? q, o.v.n)];
        controlla(o.v, quali);
        if (quali.length !== bit.length) throw new Sbaglio('measure vuole tanti bit quanti sono i qubit');
        o.v.misure.push(...quali.map((k, i) => [k, bit[i]]));
        return null;
    }
});
/** Esegue un programma scritto con i comandi di Qiskit e raccoglie il primo circuito che costruisce. Le righe `import` si
 * accettano e si saltano. Restituisce il circuito, le misure, ciò che è stato stampato e, se c'è, il guasto. */
export function leggiQiskit(righe) {
    let fatto = null;
    const QuantumCircuit = n => {
            const k = Number(n);
            if (!Number.isInteger(k) || k < 1 || k > MASSIMO)
                throw new Sbaglio(`un circuito qui ha da 1 a ${MASSIMO} qubit`);
            const o = new Oggetto('circuito', { n: k, porte: [], misure: [] });
            o.nome = 'QuantumCircuit';
            fatto ??= o;
            return o;
        },
        corsa = eseguiPassi(
            righe.map(r => (/^\s*(from|import)\s/.test(r) ? '' : r)),
            { valori: { QuantumCircuit, pi: Math.PI }, massimo: 3000 }
        );
    return {
        guasto: corsa.sospesa ? { riga: null, motivo: 'il programma non finisce' } : corsa.guasto,
        uscita: corsa.uscita,
        misure: fatto?.v.misure ?? [],
        circuito: fatto ? circuito(fatto.v.n, fatto.v.porte) : null
    };
}

/** Lo stesso circuito in Q#: controlli e inverse sono parole davanti all'operazione. */
export function qsharp(C, nome = 'Esegui') {
    const NOMI = { P: 'R1', RX: 'Rx', RY: 'Ry', RZ: 'Rz' },
        q = k => `q[${k}]`,
        angolo = a =>
            angoloPython(a)
                .replace('pi', 'PI()')
                .replace(/\/(\d+)$/, '/$1.0')
                .replace(/^(-?)(\d+)\*/, '$1$2.0*'),
        riga = g => {
            const inversa = g.p.endsWith('dg'),
                p = inversa ? g.p.slice(0, -2) : g.p,
                su = g.su.map(q).join(', '),
                argomenti = 'a' in g ? `${angolo(g.a)}, ${su}` : su;
            if (g.p === 'X' && g.con.length === 1) return `CNOT(${q(g.con[0])}, ${su});`;
            if (g.p === 'X' && g.con.length === 2) return `CCNOT(${g.con.map(q).join(', ')}, ${su});`;
            if (g.p === 'Z' && g.con.length === 1) return `CZ(${q(g.con[0])}, ${su});`;
            const davanti = `${g.con.length ? 'Controlled ' : ''}${inversa ? 'Adjoint ' : ''}${NOMI[p] || p}`;
            if (!g.con.length) return `${davanti}(${argomenti});`;
            return `${davanti}([${g.con.map(q).join(', ')}], ${argomenti.includes(',') ? `(${argomenti})` : argomenti});`;
        };
    return [
        ...(C.porte.some(g => 'a' in g) ? ['import Std.Math.*;'] : []),
        'import Std.Measurement.*;',
        '',
        `operation ${nome}() : Result[] {`,
        `    use q = Qubit[${C.n}];`,
        ...C.porte.map(g => '    ' + riga(g)),
        '    return MResetEachZ(q);',
        '}'
    ].join('\n');
}
/** Le porte che OpenQASM 3 ha già nella sua raccolta. */
const PRONTE = 'x y z h s t sdg tdg sx p rx ry rz id swap cx cy cz ch cp crx cry crz cswap ccx'.split(' ');
/** Lo stesso circuito in OpenQASM 3, la lingua in cui i programmi si scambiano i circuiti. */
export function qasm(C) {
    const riga = g => {
        const nome = g.p === 'I' ? 'id' : g.p.toLowerCase(),
            breve = 'c'.repeat(g.con.length) + nome,
            angolo = 'a' in g ? `(${angoloPython(g.a)})` : '',
            fili = [...g.con, ...g.su].map(q => `q[${q}]`).join(', ');
        if (PRONTE.includes(breve)) return `${breve}${angolo} ${fili};`;
        const controlli = g.con.length ? `ctrl${g.con.length > 1 ? `(${g.con.length})` : ''} @ ` : '';
        return `${controlli}${nome === 'sxdg' ? 'inv @ sx' : nome}${angolo} ${fili};`;
    };
    return [
        'OPENQASM 3.0;',
        'include "stdgates.inc";',
        `qubit[${C.n}] q;`,
        `bit[${C.n}] c;`,
        ...C.porte.map(riga),
        'c = measure q;'
    ].join('\n');
}

/** Lo scarto tipico di una frequenza misurata con tante esecuzioni. */
export const scartoTipico = (p, colpi) => Math.sqrt((p * (1 - p)) / colpi);
/** Quante esecuzioni servono perché lo scarto tipico scenda a `errore`. */
export const quanteEsecuzioni = (p, errore) => Math.ceil((p * (1 - p)) / errore ** 2 - 1e-9);
/** Le frequenze di un esito dopo 1, 2, … `colpi` esecuzioni, una corsa per seme. */
export function corsaDi(p, colpi, seme = 1) {
    const caso = generatore(seme);
    let si = 0;
    return Array.from({ length: colpi }, (_, k) => {
        if (caso() < p) si++;
        return si / (k + 1);
    });
}
/** Il gioco di Clauser, Horne, Shimony e Holt fatto da una macchina: `angoli` sono i due di sinistra e i due di destra, in
 * gradi; una coppia ogni tanto si guasta e risponde a caso (`intatte` è la quota buona), e ogni lettura può sbagliare con
 * probabilità `lettura`. Per ogni scelta le esecuzioni sono `colpi`. */
export function esperimento({ angoli, intatte = 1, lettura = 0, colpi, seme = 1 }) {
    const caso = generatore(seme),
        [a0, a1, b0, b1] = angoli,
        scelte = [
            [a0, b0, 1],
            [a0, b1, 1],
            [a1, b0, 1],
            [a1, b1, -1]
        ].map(([a, b, segno]) => {
            const vero = intatte * (1 - 2 * lettura) ** 2 * Math.cos(((a - b) * Math.PI) / 180),
                conti = [0, 0, 0, 0];
            for (let k = 0; k < colpi; k++) {
                const concordi = caso() < (1 + vero) / 2,
                    x = caso() < 0.5 ? 0 : 1;
                conti[2 * x + (concordi ? x : 1 - x)]++;
            }
            const trovato = (conti[0] + conti[3] - conti[1] - conti[2]) / colpi;
            return { angoli: [a, b], segno, vero, conti, trovato, errore: Math.sqrt((1 - trovato ** 2) / colpi) };
        }),
        somma = f => scelte.reduce((s, x) => s + f(x), 0);
    return {
        scelte,
        S: somma(x => x.segno * x.trovato),
        vero: somma(x => x.segno * x.vero),
        errore: Math.sqrt(somma(x => x.errore ** 2))
    };
}
