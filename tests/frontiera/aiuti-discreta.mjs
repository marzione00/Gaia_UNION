/** Che cosa serve a ogni laboratorio di matematica discreta (3.8.0) perché il disegno abbia senso: una regola per
 * laboratorio, applicata da conti-discreta.test.mjs a ogni configurazione scritta nelle lezioni. */
import assert from 'node:assert/strict';
import {
    assiomi,
    componenti,
    daRighe,
    leggiFormula,
    leggiGrafo,
    lettere,
    mcd,
    ricorri,
    struttura,
    zone
} from '../../src/frontiera/discreta.js';

const intero = (v, min, max, nota) =>
    assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`);

const RELAZIONI = {
    quantificatori: ({ righe, x, y }) => assert.deepEqual([righe.length, righe[0].length], [x.length, y.length]),
    proprieta: ({ righe, nomi }) => assert.deepEqual([righe.length, righe[0].length], [nomi.length, nomi.length]),
    funzione: ({ righe, x, y }) => assert.deepEqual([righe.length, righe[0].length], [x.length, y.length])
};
const OROLOGI = {
    giri({ n, a, operazione }) {
        intero(n, 3, 24, 'ore');
        intero(a, 1, 23, 'passo');
        assert.ok(['piu', 'per'].includes(operazione));
    },
    euclide({ a, b }) {
        intero(a, 1, 90, 'base');
        intero(b, 1, 90, 'altezza');
    },
    potenze({ a, n }) {
        intero(n, 3, 97, 'ore');
        intero(a, 2, 60, 'base');
        assert.ok(mcd(a, n) >= 1);
    }
};

export const REGOLE = {
    verita({ vista, formule }) {
        const quante = { tavola: 1, confronto: 2 }[vista];
        assert.ok(quante ? formule.length === quante : formule.length >= 2, `${formule.length} formule`);
        intero(lettere(...formule.map(leggiFormula)).length, 1, 4, 'lettere');
    },
    relazioni(c) {
        const R = daRighe(c.righe);
        assert.ok(R.every(r => r.length === R[0].length && r.every(v => v === 0 || v === 1)));
        RELAZIONI[c.vista](c);
    },
    ricorrenze(c) {
        if (c.vista === 'figure') {
            assert.ok(['dispari', 'triangolari'].includes(c.figura));
            return intero(c.n, 1, 12, 'strati');
        }
        intero(c.quanti, 4, 24, 'termini');
        for (const v of [c.p, c.q]) assert.ok(v >= -7 && v <= 7 && Number.isInteger(2 * v), `coefficiente ${v}`);
        assert.ok(ricorri(c, c.quanti).every(Number.isFinite));
    },
    contare(c) {
        if (c.vista === 'tartaglia') {
            intero(c.n, 0, c.modulo ? 23 : 9, 'riga');
            return intero(c.k, 0, c.n, 'posto');
        }
        if (!c.quanti) return c.divisori.forEach(d => intero(d, 2, 12, 'divisore'));
        const [A, B, C, AB, AC, BC, ABC] = c.quanti;
        assert.ok(zone({ A, B, C, AB, AC, BC, ABC }).possibile, 'una zona ha meno di zero elementi');
        assert.equal(c.nomi.length, 3);
    },
    orologio: c => OROLOGI[c.vista](c),
    gruppi(c) {
        if (c.vista === 'simmetrie') {
            assert.ok(c.mosse.every(m => 'rs'.includes(m)));
            return intero(c.lati, 3, 8, 'lati');
        }
        const G = struttura(c.struttura);
        intero(G.n, 2, 16, 'elementi');
        intero(c.scelto, 0, G.n - 1, 'elemento scelto');
        const { associativa, inversi } = assiomi(G);
        assert.ok(!c.classi || (associativa && inversi), 'le classi chiedono un gruppo');
    },
    grafi(c) {
        assert.ok(c.nodi && c.archi, 'una scelta senza nodi o senza archi prenderebbe il grafo di riserva');
        const G = leggiGrafo(c),
            coppie = c.archi.map(([a, b]) => [a, b].sort().join(''));
        assert.ok(G.posti.flat().every(v => v >= 0 && v <= 100));
        assert.ok(G.archi.every(({ a, b, peso }) => a !== undefined && b !== undefined && a !== b && peso > 0));
        // al più due archi fra gli stessi nodi: il disegno li piega da parti opposte
        assert.ok(coppie.every(x => coppie.filter(y => y === x).length <= 2));
        for (const v of [c.da, c.a]) assert.ok(v === undefined || G.nomi.includes(v), `manca il nodo ${v}`);
        if (['cammino', 'albero'].includes(c.vista)) assert.equal(componenti(G).length, 1);
    }
};

export const DI_DISCRETA = Object.keys(REGOLE);
