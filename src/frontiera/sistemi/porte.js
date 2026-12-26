/** Circuiti logici (3.9.0): porte collegate da fili, valori che si propagano, memorie che cambiano al colpo di orologio.
 * Una rete è `{ ingressi, porte: [{ nome, tipo, da }], memorie: [{ nome, da, prima }], uscite }`, dove i nomi indicano i fili. */

/** Che cosa fa ogni porta con i suoi ingressi. */
export const PORTE = {
    non: ([a]) => 1 - a,
    e: v => v.reduce((x, y) => x & y, 1),
    o: v => v.reduce((x, y) => x | y, 0),
    oppure: v => v.reduce((x, y) => x ^ y, 0),
    none: v => 1 - v.reduce((x, y) => x & y, 1),
    ne: v => 1 - v.reduce((x, y) => x | y, 0)
};

/** I valori di tutti i fili. Con un anello di porte si ricalcola finché nulla cambia, partendo da `prima`: è così che un
 * circuito ricorda. `stabile` è falso se i valori continuano a girare. */
export function propaga(rete, ingressi, prima = {}) {
    const fili = { ...prima, ...ingressi };
    for (const g of rete.porte) fili[g.nome] ??= 0;
    for (const m of rete.memorie || []) fili[m.nome] ??= m.prima ?? 0;
    for (let giro = 0; giro <= 2 * rete.porte.length + 2; giro++) {
        let cambia = false;
        for (const g of rete.porte) {
            const v = PORTE[g.tipo](g.da.map(x => fili[x]));
            if (v !== fili[g.nome]) {
                fili[g.nome] = v;
                cambia = true;
            }
        }
        if (!cambia) return { fili, stabile: true };
    }
    return { fili, stabile: false };
}
/** Un colpo di orologio: ogni memoria prende insieme alle altre il valore che trova al suo ingresso. */
export function colpo(rete, fili) {
    return Object.fromEntries((rete.memorie || []).map(m => [m.nome, fili[m.da]]));
}
/** Quante porte attraversa il segnale prima di ogni filo: il ritardo, contando uno per porta. */
export function livelli(rete) {
    const L = Object.fromEntries([...rete.ingressi, ...(rete.memorie || []).map(m => m.nome)].map(n => [n, 0]));
    for (let giro = 0; giro < rete.porte.length; giro++)
        for (const g of rete.porte)
            if (g.da.every(x => L[x] !== undefined)) L[g.nome] = 1 + Math.max(...g.da.map(x => L[x]));
    return L;
}
/** Tutte le righe della tavola: valori in ingresso e in uscita. */
export function righe(rete) {
    const n = rete.ingressi.length;
    return Array.from({ length: 2 ** n }, (_, k) => {
        const dentro = Object.fromEntries(rete.ingressi.map((x, i) => [x, (k >> (n - 1 - i)) & 1]));
        return { dentro, fuori: rete.uscite.map(u => propaga(rete, dentro).fili[u]) };
    });
}

/** Le reti pronte. `posti` dà a ogni porta il suo posto nel disegno, da 0 a 100 nelle due direzioni. */
export const RETI = {
    scelta: {
        ingressi: ['s', 'a', 'b'],
        porte: [
            { nome: 'n', tipo: 'non', da: ['s'], posto: [30, 22] },
            { nome: 'p', tipo: 'e', da: ['n', 'a'], posto: [55, 34] },
            { nome: 'q', tipo: 'e', da: ['s', 'b'], posto: [55, 78] },
            { nome: 'y', tipo: 'o', da: ['p', 'q'], posto: [82, 56] }
        ],
        uscite: ['y']
    },
    mezzo: {
        ingressi: ['a', 'b'],
        porte: [
            { nome: 'somma', tipo: 'oppure', da: ['a', 'b'], posto: [60, 28] },
            { nome: 'riporto', tipo: 'e', da: ['a', 'b'], posto: [60, 74] }
        ],
        uscite: ['riporto', 'somma']
    },
    sommatore: {
        ingressi: ['a', 'b', 'c'],
        porte: [
            { nome: 'x', tipo: 'oppure', da: ['a', 'b'], posto: [34, 20] },
            { nome: 'somma', tipo: 'oppure', da: ['x', 'c'], posto: [68, 28] },
            { nome: 'p', tipo: 'e', da: ['x', 'c'], posto: [58, 58] },
            { nome: 'q', tipo: 'e', da: ['a', 'b'], posto: [58, 88] },
            { nome: 'riporto', tipo: 'o', da: ['p', 'q'], posto: [84, 73] }
        ],
        uscite: ['riporto', 'somma']
    },
    decodificatore: {
        ingressi: ['a', 'b'],
        porte: [
            { nome: 'na', tipo: 'non', da: ['a'], posto: [28, 14] },
            { nome: 'nb', tipo: 'non', da: ['b'], posto: [28, 50] },
            { nome: 'u0', tipo: 'e', da: ['na', 'nb'], posto: [72, 12] },
            { nome: 'u1', tipo: 'e', da: ['na', 'b'], posto: [72, 38] },
            { nome: 'u2', tipo: 'e', da: ['a', 'nb'], posto: [72, 64] },
            { nome: 'u3', tipo: 'e', da: ['a', 'b'], posto: [72, 90] }
        ],
        uscite: ['u0', 'u1', 'u2', 'u3']
    },
    nand: {
        ingressi: ['a', 'b'],
        porte: [
            { nome: 'm', tipo: 'none', da: ['a', 'b'], posto: [32, 50] },
            { nome: 'p', tipo: 'none', da: ['a', 'm'], posto: [58, 20] },
            { nome: 'q', tipo: 'none', da: ['m', 'b'], posto: [58, 80] },
            { nome: 'y', tipo: 'none', da: ['p', 'q'], posto: [84, 50] }
        ],
        uscite: ['y']
    },
    ricorda: {
        ingressi: ['s', 'r'],
        porte: [
            { nome: 'q', tipo: 'ne', da: ['r', 'nq'], posto: [62, 26] },
            { nome: 'nq', tipo: 'ne', da: ['s', 'q'], posto: [62, 76] }
        ],
        uscite: ['q', 'nq']
    },
    chiavistello: {
        ingressi: ['d', 'k'],
        porte: [
            { nome: 'nd', tipo: 'non', da: ['d'], posto: [24, 82] },
            { nome: 's', tipo: 'none', da: ['d', 'k'], posto: [48, 24] },
            { nome: 'r', tipo: 'none', da: ['k', 'nd'], posto: [48, 76] },
            { nome: 'q', tipo: 'none', da: ['s', 'nq'], posto: [80, 28] },
            { nome: 'nq', tipo: 'none', da: ['r', 'q'], posto: [80, 72] }
        ],
        uscite: ['q', 'nq']
    },
    contatore: {
        ingressi: ['on'],
        porte: [
            { nome: 'd0', tipo: 'oppure', da: ['on', 'q0'], posto: [30, 18] },
            { nome: 'r0', tipo: 'e', da: ['on', 'q0'], posto: [30, 46] },
            { nome: 'd1', tipo: 'oppure', da: ['r0', 'q1'], posto: [58, 50] },
            { nome: 'r1', tipo: 'e', da: ['r0', 'q1'], posto: [58, 78] },
            { nome: 'd2', tipo: 'oppure', da: ['r1', 'q2'], posto: [82, 82] }
        ],
        memorie: [
            { nome: 'q0', da: 'd0' },
            { nome: 'q1', da: 'd1' },
            { nome: 'q2', da: 'd2' }
        ],
        uscite: ['q2', 'q1', 'q0']
    },
    scorrimento: {
        ingressi: ['d'],
        porte: [],
        memorie: [
            { nome: 'q0', da: 'd' },
            { nome: 'q1', da: 'q0' },
            { nome: 'q2', da: 'q1' },
            { nome: 'q3', da: 'q2' }
        ],
        uscite: ['q0', 'q1', 'q2', 'q3']
    }
};

/** Che cosa accade colpo dopo colpo: `segnali` dà a ogni ingresso una stringa di 0 e 1, un valore per periodo. */
export function onda(rete, segnali) {
    const n = Math.max(...Object.values(segnali).map(s => s.length));
    let memoria = {};
    return Array.from({ length: n }, (_, k) => {
        const dentro = Object.fromEntries(rete.ingressi.map(x => [x, Number(segnali[x][k] ?? 0)])),
            { fili } = propaga(rete, dentro, memoria);
        memoria = { ...fili, ...colpo(rete, fili) };
        return fili;
    });
}
