/** Che cosa serve a ogni laboratorio sui fondamenti quantistici (3.16.0) perché il disegno abbia senso: una regola per
 * strumento, applicata da conti-quantistica.test.mjs a ogni configurazione scritta nelle lezioni, completata con i valori
 * predefiniti dello strumento. */
import assert from 'node:assert/strict';
import { daTesto } from '../../src/frontiera/circuiti.js';
import { ARRIVI } from '../../src/frontiera/laboratori/fenditure/schermo.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fra = (v, min, max, nota) => assert.ok(v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fraQuesti = (v, elenco) => assert.ok(elenco.includes(v), `«${v}» non esiste`),
    unitario = v => fra(Math.hypot(...v), 1 - 1e-9, 1 + 1e-9, 'lunghezza dello stato');

const STRUMENTI = {
    fenditure: {
        schermo({ aperte, distanza, onda, sapere, seme, momento }) {
            fraQuesti(aperte, ['entrambe', 'sinistra', 'destra']);
            fra(distanza, 130, 500, 'distanza');
            fra(onda, 20, 100, 'onda');
            fra(sapere, 0, 1, 'conoscenza');
            intero(seme, 1, 99, 'seme');
            intero(momento, 0, ARRIVI.length - 1, 'momento');
        },
        frecce({ strade, fase }) {
            intero(strade, 2, 8, 'strade');
            intero(fase / 5, 0, 72, 'fase, a cinque gradi per volta');
        },
        interferometro({ fase, chiusa }) {
            intero(fase / 5, 0, 72, 'fase, a cinque gradi per volta');
            fraQuesti(chiusa, ['nessuna', 'alta', 'bassa']);
        },
        bomba({ giri, presente }) {
            intero(giri, 1, 60, 'giri');
            assert.equal(typeof presente, 'boolean');
        }
    },
    misura: {
        porta({ qubit, porte, quale }) {
            intero(qubit, 1, 3, 'qubit');
            intero(quale, 0, qubit - 1, 'qubit da misurare');
            assert.ok(daTesto(qubit, porte));
        },
        filtri({ stato, filtri, tolti }) {
            fra(stato, 0, 180, 'polarizzazione');
            intero(filtri.length, 1, 3, 'filtri');
            for (const f of filtri) intero(f / 5, 0, 36, 'filtro, a cinque gradi per volta');
            for (const t of tolti) intero(t, 0, filtri.length - 1, 'filtro tolto');
        },
        distingui({ apertura, asse, quota }) {
            intero(apertura, 5, 90, 'angolo');
            intero(2 * asse, -180, 180, 'asse, a mezzo grado per volta');
            fra(quota, 0.05, 0.95, 'quota');
        },
        copia: ({ stato }) => intero(stato, 0, 90, 'stato')
    },
    grandezze: {
        letture({ scarto, asse, stato, quante }) {
            fra(scarto, 0.1, 10, 'scarto');
            for (const v of [asse, stato]) intero(v / 5, 0, 36, 'angolo, a cinque gradi per volta');
            intero(quante / 10, 1, 200, 'copie, a dieci per volta');
        },
        fila({ stato, mezzo }) {
            for (const v of [stato, mezzo]) intero(v / 5, 0, 36, 'angolo, a cinque gradi per volta');
        },
        incertezza({ coppia, teta, fi }) {
            assert.match(coppia, /^(xy|xz|yz)$/);
            intero(teta / 5, 0, 36, 'θ');
            intero(fi / 5, 0, 72, 'φ');
        },
        spinta({ spinta, scarto, tempo }) {
            fra(spinta, 0.2, 3, 'forza');
            fra(scarto, -4, 4, 'errore di frequenza');
            fra(tempo, 0, 3, 'durata');
        }
    },
    coppie: {
        tabella({ ampiezze }) {
            assert.equal(ampiezze.length, 4);
            for (const a of ampiezze) intero(2 * a, -8, 8, 'ampiezza, a mezzo per volta');
            assert.ok(ampiezze.some(Boolean));
        },
        lontani({ stato, alfa, beta }) {
            unitario(stato);
            for (const v of [alfa, beta]) intero(v / 5, 0, 72, 'angolo, a cinque gradi per volta');
        },
        gioco({ modo, angoli, accordo }) {
            fraQuesti(modo, ['coppia', 'accordo']);
            assert.equal(angoli.length, 4);
            for (const a of angoli) intero(a / 5, -36, 36, 'angolo, a cinque gradi per volta');
            assert.equal(accordo.length, 4);
            for (const a of accordo) intero(a, 0, 1, 'risposta');
        },
        tre({ risposte }) {
            assert.deepEqual(
                risposte.map(r => r.length),
                [2, 2, 2]
            );
            for (const v of risposte.flat()) intero(v, 0, 1, 'luce');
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
export const DI_QUANTISTICA = Object.keys(REGOLE);
