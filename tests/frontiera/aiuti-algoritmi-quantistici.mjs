/** Che cosa serve a ogni laboratorio sugli algoritmi quantistici (3.18.0) perché il disegno abbia senso: una regola per
 * strumento, applicata da conti-algoritmi-quantistici.test.mjs a ogni configurazione scritta nelle lezioni, completata con
 * i valori predefiniti dello strumento. */
import assert from 'node:assert/strict';
import { daPeriodo, leggiClausole, soluzioniDi } from '../../src/frontiera/quantistica.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fra = (v, min, max, nota) => assert.ok(v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    acceso = (v, nota) => assert.equal(typeof v, 'boolean', nota),
    seme = v => intero(v, 1, 99, 'seme'),
    base = ({ n, base }) => {
        intero(n, 15, 91, 'numero da scomporre');
        assert.ok(daPeriodo(n, base).r > 1, `la base ${base} non ha un periodo modulo ${n}`);
    };

const STRUMENTI = {
    oracolo: {
        deutsch({ f, passo }) {
            assert.equal(f.length, 2);
            for (const v of f) intero(v, 0, 1, 'valore');
            intero(passo, 0, 5, 'tempo');
        },
        jozsa({ valori }) {
            assert.equal(valori.length, 8);
            for (const v of valori) intero(v, 0, 1, 'valore');
        },
        segreto({ segreto, domanda, aperta, rovescia }) {
            intero(segreto, 1, 15, 'segreto');
            intero(domanda, 0, 15, 'domanda');
            acceso(aperta);
            acceso(rovescia);
        },
        simon(c) {
            intero(c.qubit, 3, 4, 'qubit');
            intero(c.periodo, 1, 2 ** c.qubit - 1, 'periodo');
            seme(c.seme);
        }
    },
    ricerca: {
        ampiezze({ qubit, buoni, giri, passo }) {
            intero(qubit, 2, 4, 'qubit');
            assert.ok(buoni.length && new Set(buoni).size === buoni.length);
            for (const b of buoni) intero(b, 0, 2 ** qubit - 1, 'soluzione');
            intero(giri, 1, 8, 'passi di ricerca');
            intero(passo, 0, 2 * giri, 'mezzo passo');
        },
        piano({ qubit, buoni, passi }) {
            intero(qubit, 2, 12, 'qubit');
            intero(buoni, 1, Math.min(16, 2 ** qubit - 1), 'soluzioni');
            intero(passi, 0, 40, 'passi');
        },
        clausole({ lettere, clausole, passi, passo }) {
            const F = leggiClausole(clausole, lettere);
            assert.ok(soluzioniDi(F, lettere).length, 'nessuna soluzione');
            intero(lettere + F.length, 4, 7, 'fili');
            intero(passi, 0, 4, 'passi');
            intero(passo, 0, 3, 'tempo');
        },
        conviene({ classiche, quantistiche }) {
            intero(classiche, 6, 18, 'esponente, macchina ordinaria');
            intero(quantistiche, 0, 9, 'esponente, macchina quantistica');
        }
    },
    trasformata: {
        ritmo({ qubit, periodo, inizio }) {
            intero(qubit, 4, 6, 'qubit');
            intero(periodo, 1, 2 ** (qubit - 1), 'passo');
            intero(inizio, 0, 15, 'prima battuta');
        },
        lancette({ qubit, x, y }) {
            assert.equal(qubit, 4);
            for (const v of [x, y]) intero(v, 0, 15, 'numero');
        },
        circuito({ qubit, x, taglio, passo }) {
            assert.equal(qubit, 4);
            intero(x, 0, 15, 'numero');
            intero(taglio, 1, 4, 'taglio');
            intero(passo, 0, 12, 'porta');
        },
        somma({ qubit, x, b }) {
            assert.equal(qubit, 4);
            for (const v of [x, b]) intero(v, 0, 15, 'addendo');
        }
    },
    fase: {
        prova({ fase, potenza, quarto, colpi, seme: s }) {
            fra(fase, 0, 0.99, 'fase');
            intero(potenza, 0, 4, 'potenza');
            acceso(quarto);
            intero(colpi, 10, 1000, 'esecuzioni');
            seme(s);
        },
        cifre({ cifre, fase, passo, seme: s }) {
            intero(cifre, 3, 5, 'cifre');
            fra(fase, 0, 0.999, 'fase');
            intero(passo, 0, cifre, 'cifre lette');
            seme(s);
        },
        picco({ qubit, fase }) {
            intero(qubit, 2, 8, 'qubit');
            fra(fase, 0, 0.999, 'fase');
        },
        livelli({ qubit, livelli, casi, buoni, seme: s }) {
            intero(qubit, 3, 9, 'qubit');
            assert.ok(Math.abs(livelli.reduce((t, [, p]) => t + p, 0) - 1) < 1e-9, 'i pesi sommano a uno');
            for (const [f] of livelli) fra(f, 0, 0.999, 'fase');
            if (casi) intero(buoni, 0, casi / 2, 'soluzioni');
            else assert.equal(buoni, 0);
            seme(s);
        }
    },
    periodo: {
        potenze: base,
        pettine(c) {
            base(c);
            intero(c.qubit, 5, 9, 'qubit');
            seme(c.seme);
        },
        frazioni(c) {
            base(c);
            assert.ok(2 ** c.qubit >= c.n ** 2, 'il primo registro è troppo corto');
            intero(c.lettura, 0, 2 ** c.qubit - 1, 'lettura');
            seme(c.seme);
        },
        chiave({ bit, ritmo }) {
            intero(bit / 256, 2, 32, 'lunghezza della chiave, a 256 bit per volta');
            intero(ritmo, 2, 8, 'esponente del ritmo');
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
export const DI_ALGORITMI_QUANTISTICI = Object.keys(REGOLE);
