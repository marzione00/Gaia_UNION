/** Che cosa serve a ogni laboratorio sui circuiti quantistici (3.17.0) perché il disegno abbia senso: una regola per
 * strumento, applicata da conti-circuiti.test.mjs a ogni configurazione scritta nelle lezioni, completata con i valori
 * predefiniti dello strumento. */
import assert from 'node:assert/strict';
import { daTesto, finale } from '../../src/frontiera/circuiti.js';
import { destini, elenchi, leggiQiskit, NOTE, SCARTI, semplifica, STATI } from '../../src/frontiera/quantistica.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fra = (v, min, max, nota) => assert.ok(v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fraQuesti = (v, elenco) => assert.ok(elenco.includes(v), `«${v}» non esiste`);

const STRUMENTI = {
    giri: {
        porta({ porta, stato, volte }) {
            fraQuesti(porta, Object.keys(NOTE));
            assert.equal(stato.length, 2);
            intero(volte, 0, 20, 'porte già applicate');
        },
        matrice({ teta, fi, angolo }) {
            intero(teta / 15, 0, 12, 'θ, a quindici gradi per volta');
            intero(fi / 15, 0, 23, 'φ, a quindici gradi per volta');
            intero(angolo / 15, 0, 24, 'angolo, a quindici gradi per volta');
        },
        tregiri({ meta: [asse, gradi], angoli }) {
            assert.ok(Math.hypot(...asse) > 0);
            fra(gradi, 1, 360, 'porta voluta');
            assert.equal(angoli.length, 3);
            for (const a of angoli) intero(a / 5, -36, 36, 'manopola, a cinque gradi per volta');
        },
        impulsi: ({ errore }) => intero(errore, -30, 30, 'errore')
    },
    registro: {
        tabellone({ qubit, porte, mosse, meta, scelta }) {
            intero(qubit, 2, 3, 'qubit');
            const fine = destini(daTesto(qubit, meta));
            assert.ok(fine && new Set(fine).size === 2 ** qubit, 'il circuito cercato mescola le configurazioni');
            assert.ok(destini(daTesto(qubit, porte)));
            intero(scelta, 0, 2 ** qubit - 1, 'configurazione');
            // il circuito cercato si raggiunge con le porte offerte, in non più di otto mosse
            let fronte = [destini(daTesto(qubit, ''))];
            const visti = new Set(fronte.map(String)),
                passi = mosse.map(m => destini(daTesto(qubit, m)));
            for (let k = 0; k < 8 && !visti.has(String(fine)); k++) {
                fronte = fronte.flatMap(d => passi.map(p => d.map(i => p[i]))).filter(d => !visti.has(String(d)));
                for (const d of fronte) visti.add(String(d));
            }
            assert.ok(visti.has(String(fine)), 'il circuito cercato è fuori portata');
        },
        rinculo({ controllo, bersaglio, porta }) {
            for (const s of [controllo, bersaglio]) fraQuesti(s, Object.keys(STATI));
            fraQuesti(porta, ['CNOT', 'CZ']);
        },
        scarto({ funzione, disfa }) {
            fraQuesti(funzione, Object.keys(SCARTI));
            assert.equal(typeof disfa, 'boolean');
        },
        valori({ valori }) {
            assert.equal(valori.length, 8);
            for (const v of valori) intero(v, 0, 1, 'valore');
        }
    },
    officina: {
        parole({ asse, angolo, lettere }) {
            assert.ok(Math.hypot(...asse) > 0);
            intero(angolo / 5, 1, 36, 'angolo, a cinque gradi per volta');
            intero(lettere, 0, 12, 'lettere T');
        },
        pezzi({ porta, acceso, stato, passo }) {
            fraQuesti(porta, ['RY', 'SX', 'H', 'T']);
            assert.equal(typeof acceso, 'boolean');
            assert.equal(stato.length, 2);
            intero(passo, 0, 5, 'passo');
        },
        riscrivi({ qubit, porte }) {
            const mosse = semplifica(daTesto(qubit, porte));
            assert.ok(mosse.length, 'il circuito è già corto');
        },
        mappa({ porte, mappa }) {
            fraQuesti(mappa, ['linea', 'anello', 'stella', 'tutti']);
            assert.ok(daTesto(4, porte).porte.length);
        },
        segni({ qubit, porte }) {
            intero(qubit, 2, 4, 'qubit');
            assert.ok(elenchi(daTesto(qubit, porte)).length > 1);
        }
    },
    esecuzioni: {
        scrivi({ codice, colpi }) {
            const { guasto, circuito, misure } = leggiQiskit(codice);
            assert.equal(guasto, null);
            assert.ok(circuito.porte.length && misure.length);
            assert.ok(codice.length <= 14 && codice.every(r => r.length <= 52), 'il programma è troppo largo');
            intero(colpi, 100, 10000, 'esecuzioni');
        },
        lingue({ qubit, porte, lingua, passo }) {
            const C = daTesto(qubit, porte);
            assert.ok(finale(C));
            fraQuesti(lingua, ['qiskit', 'qsharp', 'qasm']);
            intero(passo, 0, C.porte.length, 'porta accesa');
        },
        frequenze({ p, colpi, seme }) {
            intero(Math.round(p * 1e6) / 5e4, 1, 19, 'probabilità, a cinque centesimi per volta');
            intero(colpi, 10, 3000, 'esecuzioni');
            intero(seme, 1, 99, 'seme');
        },
        esperimento({ angoli, intatte, lettura, colpi, seme }) {
            assert.equal(angoli.length, 4);
            fra(intatte, 0.5, 1, 'coppie intatte');
            fra(lettura, 0, 0.15, 'errore di lettura');
            intero(colpi, 10, 10000, 'esecuzioni');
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
export const DI_CIRCUITI = Object.keys(REGOLE);
