/** Che cosa serve a ogni laboratorio sugli algoritmi (3.10.0) perché il disegno abbia senso: una regola per laboratorio,
 * applicata da conti-algoritmi.test.mjs a ogni configurazione scritta nelle lezioni. */
import assert from 'node:assert/strict';
import { leggiGrafo } from '../../src/frontiera/discreta/grafi.js';
import {
    CRESCITE,
    cresci,
    discesa,
    eseguiPassi,
    giriDiArchi,
    flussoMassimo,
    inFila,
    mucchio,
    ORDINA,
    REGOLE_GOLOSE,
    spargi
} from '../../src/frontiera/algoritmi.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    diverse = (v, nota) => assert.equal(new Set(v).size, v.length, `${nota}: valori ripetuti`),
    DISPOSIZIONI = ['caso', 'ordinata', 'quasi', 'rovesciata', 'ripetuta'],
    PERNI = ['primo', 'mezzo', 'caso'];

/** Un programma si ferma da solo, senza guasti, e sta in poche righe; la promessa si controlla almeno due volte. */
function programma({ codice, invariante }) {
    intero(codice.length, 3, 16, 'righe');
    assert.ok(
        codice.every(r => r.length <= 60),
        'una riga di programma è troppo larga'
    );
    const e = eseguiPassi(codice.join('\n'), { invariante });
    assert.equal(e.guasto, null);
    assert.ok(!e.sospesa && e.passi.length >= 4 && e.passi.length <= 160, `${e.passi.length} passi`);
    if (invariante)
        assert.ok(e.passi.filter(p => p.vale !== undefined && p.vale !== null).length >= 2, 'promessa muta');
    return e;
}
const STRUTTURE = {
    hash({ chiavi, posti, modo }) {
        assert.ok(['liste', 'vicini'].includes(modo));
        intero(posti, 4, 16, 'caselle');
        diverse(chiavi, 'chiavi');
        assert.ok(modo === 'liste' || chiavi.length < posti, 'tabella piena');
        assert.ok(spargi(chiavi, { posti, modo }).at(-1).scontri >= 1, 'nessuno scontro da raccontare');
    },
    albero({ chiavi, pari, cerca = null }) {
        diverse(chiavi, 'chiavi');
        const { radice } = cresci(chiavi, pari).at(-1);
        assert.deepEqual(
            inFila(radice),
            chiavi.toSorted((a, b) => a - b)
        );
        if (cerca !== null) assert.ok(discesa(radice, cerca).length);
    },
    mucchio({ mosse }) {
        assert.ok(mosse.every(m => m === 'togli' || Number.isInteger(m)));
        let quanti = 0;
        for (const m of mosse) assert.ok((quanti += m === 'togli' ? -1 : 1) >= 0, 'si toglie da un mucchio vuoto');
        assert.ok(Math.max(...mucchio(mosse).map(p => p.v.length)) <= 15);
    },
    gruppi({ nomi, legami, basso, accorcia }) {
        diverse([...nomi], 'nomi');
        assert.ok([basso, accorcia].every(v => typeof v === 'boolean'));
        for (const [a, b] of legami) assert.ok(nomi.includes(a) && nomi.includes(b) && a !== b);
    }
};
const ORDINAMENTI = {
    passi({ algoritmo, dati, perno = 'primo' }) {
        assert.ok(ORDINA[algoritmo] && PERNI.includes(perno), algoritmo);
        intero(dati.length, 4, 12, 'elementi');
    },
    gara({ quanti, disposizione, perno }) {
        intero(Math.log2(quanti), 3, 10, 'potenza di due');
        assert.ok(DISPOSIZIONI.includes(disposizione) && PERNI.includes(perno));
    },
    decisioni({ valori }) {
        assert.equal(valori.length, 3);
        diverse(valori, 'valori');
    }
};
const COSTI = {
    curve({ curve, n }) {
        assert.ok(curve.length >= 2 && curve.every(c => CRESCITE[c]));
        assert.ok(Number.isInteger(Math.log2(n)) && n <= 4096, 'n');
    },
    lista({ quanti, crescita }) {
        intero(quanti, 8, 200, 'elementi');
        assert.ok(crescita === 'doppio' || Number.isInteger(crescita));
    },
    livelli({ a, b, p, n }) {
        intero(a, 1, 9, 'sottoproblemi');
        intero(p, 0, 3, 'esponente');
        const livelli = Math.log2(n) / Math.log2(b);
        assert.ok(Math.abs(livelli - Math.round(livelli)) < 1e-9, 'n è una potenza di b');
    }
};
function rete({ nodi, archi, da, a }) {
    const G = leggiGrafo({ nodi, archi, orientato: true });
    assert.ok(G.posti.flat().every(v => v >= 0 && v <= 100) && nodi[da], 'nodi');
    for (const [x, y] of archi) assert.ok(nodi[x] && nodi[y] && x !== y, `arco da ${x} a ${y}`);
    if (a !== undefined) assert.ok(nodi[a]);
}
const TECNICHE = {
    intervalli({ impegni, regola }) {
        assert.ok(REGOLE_GOLOSE[regola] && impegni.length <= 9);
        for (const [nome, inizio, fine] of impegni) assert.ok(nome.length === 1 && inizio < fine);
    },
    tabella({ problema, a, b, oggetti, capienza }) {
        if (problema === 'parole') return [a, b].forEach(p => intero([...p].length, 2, 8, 'lettere'));
        assert.equal(problema, 'zaino');
        intero(capienza, 3, 12, 'capienza');
        for (const [, peso, valore] of oggetti) assert.ok(peso >= 1 && peso <= capienza && valore >= 1);
    },
    cammini(c) {
        rete(c);
        assert.ok(giriDiArchi(c.archi, c.da).passi.length <= 40);
    },
    flusso(c) {
        rete(c);
        assert.ok(c.archi.every(([, , capienza]) => Number.isInteger(capienza) && capienza > 0));
        assert.ok(flussoMassimo(c.archi, c.da, c.a).valore > 0);
    },
    giro({ citta, metodo }) {
        assert.ok(['vicino', 'albero'].includes(metodo));
        intero(citta.length, 4, 10, 'città');
        assert.ok(citta.flat().every(v => v >= 0 && v <= 100));
    }
};

export const REGOLE = {
    programma,
    strutture: c => STRUTTURE[c.vista](c),
    ordina: c => ORDINAMENTI[c.vista](c),
    crescita: c => COSTI[c.vista](c),
    progetto: c => TECNICHE[c.vista](c)
};
export const DI_ALGORITMI = Object.keys(REGOLE);
