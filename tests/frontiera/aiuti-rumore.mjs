/** Che cosa serve a ogni laboratorio sul rumore, sulle macchine e sui codici (3.19.0) perché il disegno abbia senso: una regola
 * per strumento, applicata da conti-rumore.test.mjs a ogni configurazione scritta nelle lezioni, completata con i valori
 * predefiniti dello strumento. */
import assert from 'node:assert/strict';
import { RUMORI } from '../../src/frontiera/quantistica.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fra = (v, min, max, nota) => assert.ok(v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    acceso = (v, nota) => assert.equal(typeof v, 'boolean', nota),
    /** Un angolo che la corsa sa mostrare: un multiplo di cinque gradi. */
    gradi = (v, max, nota) => intero(v / 5, 0, max / 5, nota),
    /** Un elenco di qubit colpiti, senza ripetizioni. */
    colpiti = (v, min, max, nota) => {
        assert.equal(new Set(v).size, v.length, `${nota}: qubit ripetuti`);
        for (const k of v) intero(k, min, max, nota);
    },
    codice = (min, max) => c => {
        colpiti(c.x, min, max, 'qubit con una X');
        colpiti(c.z, min, max, 'qubit con una Z');
        assert.ok(['X', 'Y', 'Z'].includes(c.tipo), c.tipo);
    };

const STRUMENTI = {
    miscele: {
        ricetta({ primo, secondo, peso }) {
            gradi(primo, 355, 'primo stato');
            gradi(secondo, 355, 'secondo stato');
            fra(peso, 0, 1, 'peso');
        },
        meta({ legame, misura }) {
            gradi(legame, 90, 'legame');
            gradi(misura, 180, 'direzione');
        },
        palla({ rumore, p, volte, stato }) {
            assert.ok(RUMORI[rumore], rumore);
            fra(p, 0, 1, 'probabilità');
            intero(volte, 1, 20, 'volte');
            gradi(stato, 355, 'stato');
        },
        tempi({ energia, segno, sparse, tempo, eco }) {
            fra(energia, 10, 300, 'tempo dell’energia');
            assert.ok(segno > 0);
            fra(sparse, 0, 0.3, 'dispersione');
            fra(tempo, 0, 100, 'tempo');
            acceso(eco);
        }
    },
    macchine: {
        freddo({ frequenza, temperatura }) {
            fra(Math.log10(frequenza), -1, 6, 'potenza di dieci della frequenza');
            fra(Math.log10(temperatura), 0, 6, 'potenza di dieci della temperatura');
        },
        transmon({ rapporto, durata }) {
            intero(rapporto, 2, 100, 'rapporto');
            intero(durata, 4, 40, 'durata');
        },
        blocco({ distanza, forza }) {
            fra(distanza, 3, 16, 'distanza');
            fra(forza, 0.5, 6, 'forza');
        },
        bilancio({ qubit, strati, uno, due, lettura }) {
            intero(qubit, 2, 200, 'qubit');
            intero(strati, 1, 60, 'strati');
            fra(Math.log10(due), -7, -1.5, 'potenza di dieci dell’errore');
            for (const e of [uno, lettura]) fra(e, 0, 0.1, 'errore');
        }
    },
    sindromi: {
        tre({ errori, p }) {
            assert.equal(errori.length, 3);
            for (const v of errori) intero(v, 0, 1, 'errore');
            fra(p, 0, 0.6, 'probabilità');
        },
        nove: codice(0, 8),
        sette: codice(1, 7),
        superficie({ distanza, errori, p, seme }) {
            assert.ok([3, 5, 7].includes(distanza), `distanza ${distanza}`);
            colpiti(errori, 0, distanza ** 2 - 1, 'qubit colpiti');
            fra(p, 0.01, 0.2, 'probabilità');
            intero(seme, 1, 99, 'seme');
        }
    }
};
const PREDEFINITI = Object.fromEntries(
    await Promise.all(
        Object.entries(STRUMENTI).flatMap(([id, regole]) =>
            Object.keys(regole).map(async vista => [
                `${id}/${vista}`,
                (await import(`../../src/frontiera/laboratori/${id}/${vista}.js`)).predefiniti
            ])
        )
    )
);
/** La configurazione di una lezione completata con i valori predefiniti dello strumento. */
export const completa = (id, c) => ({ ...PREDEFINITI[`${id}/${c.vista}`], ...c });
export const REGOLE = Object.fromEntries(
    Object.entries(STRUMENTI).map(([id, regole]) => [id, c => regole[c.vista](completa(id, c))])
);
export const DI_RUMORE = Object.keys(REGOLE);
