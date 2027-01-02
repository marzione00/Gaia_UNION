/** Che cosa serve a ogni laboratorio su comunicazione e sicurezza (3.24.0) perché il disegno abbia senso: una regola per
 * strumento, applicata da conti-comunicazione.test.mjs a ogni configurazione scritta nelle lezioni, completata con i valori
 * predefiniti dello strumento. */
import assert from 'node:assert/strict';
import { FIRME, maglia, SCAMBI } from '../../src/frontiera/quantistica.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fra = (v, min, max, nota) => assert.ok(v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    uno = (v, scelte, nota) => assert.ok(scelte.includes(v), `${nota}: ${v}`);

const STRUMENTI = {
    trasporto: {
        superdensa({ messaggio, fedelta, passo }) {
            assert.match(messaggio, /^[01]{2}$/);
            fra(fedelta, 0.25, 1, 'fedeltà');
            intero(passo, 0, 3, 'tempo');
        },
        trasferimento({ stato, esito, passo }) {
            intero(stato / 5, 0, 71, 'gradi');
            assert.equal(esito.length, 2);
            for (const v of esito) uno(v, [0, 1], 'lettura');
            intero(passo, 0, 6, 'tempo');
        },
        fedelta({ difetto, F, stato, giri }) {
            uno(difetto, ['bianco', 'fase', 'scambio'], 'difetto');
            fra(F, 0.25, 1, 'fedeltà');
            intero(stato / 5, 0, 71, 'gradi');
            intero(giri, 0, 8, 'giri');
        },
        catena({ km, tratti, F }) {
            intero(km / 50, 1, 40, 'chilometri');
            uno(tratti, [1, 2, 4, 8, 16, 32], 'tratti');
            fra(F, 0.9, 1, 'fedeltà');
        }
    },
    chiavi: {
        scambio({ eva, seme, basi }) {
            fra(eva, 0, 1, 'quota di Eva');
            intero(seme, 1, 99, 'seme');
            uno(basi, [true, false], 'basi annunciate');
        },
        intruso({ angolo, quota, confronti }) {
            fra(angolo, 0, 45, 'angolo');
            fra(quota, 0, 1, 'quota');
            intero(confronti, 1, 300, 'confronti');
        },
        riconcilia({ Q, blocco, seme }) {
            fra(Q, 0, 0.12, 'errori');
            uno(blocco, [8, 16, 32], 'blocco');
            intero(seme, 1, 99, 'seme');
        },
        fibra({ km, buio }) {
            intero(km / 5, 0, 60, 'chilometri');
            fra(buio, 1e-11, 1e-5, 'buio');
        }
    },
    reticoli: {
        base({ u, v, bersaglio }) {
            for (const w of [u, v]) for (const x of w) intero(x, -14, 14, 'vettore');
            assert.ok(maglia(u, v) >= 5, 'reticolo troppo fitto per il disegno');
            fra(bersaglio[0], -14, 14, 'bersaglio');
            fra(bersaglio[1], -9, 9, 'bersaglio');
        },
        errori({ segreto, equazioni, disturbo, seme }) {
            for (const x of segreto) intero(x, 0, 16, 'segreto');
            intero(equazioni, 1, 10, 'equazioni');
            uno(disturbo, [true, false], 'errori');
            intero(seme, 1, 99, 'seme');
        },
        cifra({ q, m, eta, bit }) {
            assert.equal(q, 97);
            intero(m / 4, 2, 20, 'equazioni');
            intero(eta, 1, 6, 'errori');
            uno(bit, [0, 1], 'bit');
        },
        moduli({ taglia, potenza, struttura }) {
            intero(taglia, 0, 2, 'taglia');
            intero(potenza, 0, 7, 'colonna');
            uno(struttura, [true, false], 'struttura');
        }
    },
    migrazione: {
        orologi({ migra, segreto, mediana, larghezza }) {
            intero(migra, 1, 15, 'migrazione');
            intero(segreto, 0, 30, 'segreto');
            intero(mediana, 2030, 2060, 'macchina');
            fra(larghezza, 0.5, 8, 'incertezza');
        },
        livelli({ profondita, nanosecondi }) {
            intero(profondita / 2, 15, 50, 'profondità');
            fra(nanosecondi, 1, 1e4, 'durata di una porta');
        },
        firme({ firmato, falso, w, controllo }) {
            assert.equal(firmato.length, falso.length);
            for (const c of [...firmato, ...falso]) intero(c, 0, w - 1, 'cifra');
            uno(controllo, [true, false], 'controllo');
        },
        misto({ scambio, firma, viaggio }) {
            assert.ok(SCAMBI[scambio], scambio);
            assert.ok(FIRME[firma], firma);
            intero(viaggio / 5, 1, 60, 'viaggio');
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
export const DI_COMUNICAZIONE = Object.keys(REGOLE);
