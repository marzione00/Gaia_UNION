/** Che cosa serve a ogni laboratorio di informatica teorica (3.11.0) perché il disegno abbia senso: una regola per strumento,
 * applicata da conti-teorica.test.mjs a ogni configurazione scritta nelle lezioni. */
import assert from 'node:assert/strict';
import { eseguiPassi, leggiEspressione } from '../../src/frontiera/algoritmi.js';
import { leggiFormula, lettere } from '../../src/frontiera/discreta/logica.js';
import { leggiMacchina, MACCHINE } from '../../src/frontiera/laboratori/turing/macchine.js';
import * as T from '../../src/frontiera/teorica.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fra = (v, ammessi, nota) => assert.ok(ammessi.includes(v), `${nota}: ${v}`),
    lette = (G, parola) => {
        const pezzi = T.pezziDi(G, parola);
        intero(pezzi.length, 1, 14, 'pezzi');
        return pezzi;
    };

const GRAMMATICHE = {
    deriva({ regole, meta }) {
        const G = T.leggiGrammatica(regole);
        assert.ok(T.alberi(G, lette(G, meta)).length, 'la meta è fuori dal linguaggio');
    },
    alberi({ regole, parola, valori }) {
        const G = T.leggiGrammatica(regole),
            A = T.alberi(G, lette(G, parola));
        assert.ok(A.length, 'nessun albero');
        if (valori) assert.ok(A.map(T.valoreDi).every(Number.isFinite), 'un albero è senza valore');
    },
    analizza({ regole, parola }) {
        const G = T.leggiGrammatica(regole);
        assert.equal(T.tabellaPredittiva(G).conflitti.length, 0);
        assert.ok(T.analizza(G, lette(G, parola)).passi.length >= 4);
    },
    triangolo({ regole, parola }) {
        const G = T.leggiGrammatica(regole),
            pezzi = lette(G, parola);
        intero(pezzi.length, 3, 9, 'lato del triangolo');
        assert.ok(T.triangolo(G, pezzi).accetta, 'la cima resta vuota');
    }
};
const LIMITI = {
    diagonale({ righe, accesa, spenta, nome }) {
        intero(righe.length, 4, 10, 'righe');
        assert.ok(righe.every(r => /^[01]+$/.test(r) && r.length === righe.length));
        assert.ok(accesa && spenta && nome);
    },
    tessere({ tessere }) {
        intero(tessere.length, 2, 5, 'tessere');
        assert.ok(tessere.flat().every(s => s.length >= 1 && s.length <= 5));
    },
    attesa({ quante, tempo }) {
        intero(quante, 10, 100, 'partenze');
        intero(tempo, 1, 130, 'tempo');
    },
    cellule({ regola, partenza }) {
        intero(regola, 0, 255, 'regola');
        fra(partenza, ['una', 'caso'], 'partenza');
    }
};
const CERTIFICATI = {
    somma({ numeri, totale }) {
        intero(numeri.length, 4, 12, 'numeri');
        assert.ok(numeri.every(x => Number.isInteger(x) && x > 0) && totale > 0);
    },
    insiemi({ nodi, archi, domanda }) {
        fra(domanda, ['indipendente', 'copertura', 'cricca'], 'domanda');
        assert.ok(
            Object.values(nodi)
                .flat()
                .every(v => v >= 0 && v <= 100)
        );
        for (const [a, b] of archi) assert.ok(nodi[a] && nodi[b] && a !== b, `arco ${a}${b}`);
        assert.equal(new Set(archi.map(a => [...a].sort().join(''))).size, archi.length, 'archi ripetuti');
    },
    riduzione({ clausole }) {
        intero(clausole.length, 2, 5, 'clausole');
        for (const c of clausole) {
            intero(c.length, 2, 3, 'letterali');
            assert.equal(new Set(T.nomiDi([c])).size, c.length, 'una lettera ripetuta nella clausola');
        }
    },
    soglia({ variabili, prove, rapporto }) {
        intero(variabili, 8, 30, 'variabili');
        intero(prove, 10, 60, 'prove');
        fra(rapporto, [1, 2, 3, 3.5, 4, 4.3, 4.6, 5, 5.5, 6, 7, 8], 'rapporto');
    }
};
const CLASSI = {
    gioco({ formula, ordine }) {
        assert.deepEqual(ordine.map(([, n]) => n).sort(), lettere(leggiFormula(formula)).sort());
        assert.ok(ordine.every(([chi]) => 'EA'.includes(chi)) && ordine.length <= 4);
    },
    testimoni({ n }) {
        intero(n, 9, 341, 'numero');
        assert.equal(n % 2, 1);
    },
    mappa: ({ classe }) => fra(classe, ['EXP', 'PSPACE', 'NP', 'BQP', 'BPP', 'P', 'L'], 'classe'),
    cammini({ tipo, mosse }) {
        assert.ok(mosse.length >= 1 && mosse.length <= 4 && mosse.every(m => T.MOSSE[tipo][m]));
    }
};
const LAMBDA = {
    riduci({ termine, strategia }) {
        fra(strategia, ['fuori', 'dentro', 'valore'], 'strategia');
        assert.ok(T.riduci(T.leggiTermine(termine), { strategia }).passi.length >= 2, 'nulla da ridurre');
    },
    tipi: ({ termine }) => assert.ok(T.deduci(T.leggiTermine(termine)).passi.length >= 2, 'nessuna equazione'),
    prove({ codice, fine, proprieta, inizio }) {
        const { note, giri } = T.risaliProgramma(codice, fine, proprieta);
        assert.ok(Object.keys(note).length >= 2 && inizio);
        assert.equal(giri.length > 0, Boolean(proprieta), 'un ciclo vuole la sua proprietà');
        const dati = [...T.nomiIn(leggiEspressione(inizio))].map(n => `${n} = 3`);
        assert.equal(eseguiPassi([...dati, ...codice].join('\n')).guasto, null);
    }
};

function turing({ macchina, parola, scelte = [], regole }) {
    for (const m of [macchina, ...scelte].filter(Boolean)) assert.ok(MACCHINE[m], m);
    if (regole) assert.ok(leggiMacchina(regole.join('\n')) && parola);
    else assert.ok(macchina);
}

export const REGOLE = {
    turing,
    grammatiche: c => GRAMMATICHE[c.vista](c),
    limiti: c => LIMITI[c.vista](c),
    certificati: c => CERTIFICATI[c.vista](c),
    classi: c => CLASSI[c.vista](c),
    lambda: c => LAMBDA[c.vista](c)
};
export const DI_TEORICA = Object.keys(REGOLE);
