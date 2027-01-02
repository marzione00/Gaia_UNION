/** Che cosa serve a ogni laboratorio sulle applicazioni (3.22.0) perché il disegno abbia senso: una regola per strumento,
 * applicata da conti-applicazioni.test.mjs a ogni configurazione scritta nelle lezioni, completata con i valori predefiniti
 * dello strumento. */
import assert from 'node:assert/strict';
import { BERSAGLI } from '../../src/frontiera/quantistica.js';

const intero = (v, min, max, nota) =>
        assert.ok(Number.isInteger(v) && v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    fra = (v, min, max, nota) => assert.ok(v >= min && v <= max, `${nota}: ${v} fuori da ${min}…${max}`),
    uno = (v, scelte, nota) => assert.ok(scelte.includes(v), `${nota}: ${v}`);

const STRUMENTI = {
    catene: {
        livelli({ qubit, campo }) {
            intero(qubit, 2, 12, 'spin');
            fra(campo, 0, 2, 'campo');
        },
        passi({ qubit, campo, tempo, passi, ordine }) {
            intero(qubit, 2, 6, 'spin');
            fra(campo, 0, 2, 'campo');
            fra(tempo, 1, 8, 'tempo');
            intero(passi, 1, 40, 'passi');
            uno(ordine, [1, 2], 'ordine');
        },
        circuito({ parola, giro }) {
            assert.match(parola, /^[IXYZ]{4}$/);
            fra(giro, 0, 1, 'giro');
        },
        costi({ qubit, tempo, errore, guasto }) {
            intero(qubit, 10, 100, 'spin');
            fra(tempo, 1, 100, 'durata');
            fra(errore, 1e-4, 0.1, 'errore');
            fra(guasto, 1e-10, 0.01, 'guasto');
        }
    },
    variazioni: {
        molecola({ distanza, gradi }) {
            fra(distanza, 0.4, 3, 'distanza');
            intero(gradi, -180, 180, 'angolo');
        },
        paesaggio({ a, b, passo, colpi, campo }) {
            for (const v of [a, b]) fra(v, -Math.PI, Math.PI, 'angolo');
            fra(passo, 0.03, 2, 'passo');
            uno(colpi, [0, 10, 100, 1000], 'esecuzioni');
            fra(campo, 0, 2, 'campo');
        },
        taglio({ grafo, strati, gamma, beta }) {
            uno(grafo, ['anello', 'dispari', 'casa', 'cubo'], 'grafo');
            intero(strati, 1, 4, 'strati');
            fra(gamma, 0, Math.PI, 'γ');
            fra(beta, 0, Math.PI / 2, 'β');
        },
        rumore({ vero, guasto, porte, colpi, modo, seme }) {
            fra(vero, -1, 1, 'valore vero');
            fra(guasto, 1e-4, 0.04, 'guasto');
            intero(porte / 10, 1, 20, 'porte');
            fra(colpi, 100, 1e6, 'esecuzioni');
            uno(modo, ['retta', 'parabola', 'esponenziale'], 'curva');
            intero(seme, 1, 99, 'seme');
        }
    },
    codifiche: {
        angoli({ dati, scala, giro }) {
            uno(dati, ['lati', 'centro', 'alterni'], 'dati');
            fra(scala, 0.1, 5, 'scala');
            intero(giro / 5, -36, 36, 'giro');
        },
        nucleo({ dati, nucleo, scala }) {
            uno(dati, ['anelli', 'lune', 'scacchi'], 'dati');
            uno(nucleo, ['angoli', 'incrociato', 'gauss'], 'codifica');
            fra(scala, 0.1, 4, 'scala');
        },
        serie({ bersaglio, strati, giri }) {
            assert.ok(BERSAGLI[bersaglio], bersaglio);
            intero(strati, 1, 5, 'ricariche');
            intero(giri / 10, 0, 30, 'giri');
        },
        concentra({ qubit, guarda }) {
            intero(qubit, 1, 20, 'qubit');
            uno(guarda, ['somiglianze', 'pendenze'], 'che cosa');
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
export const DI_APPLICAZIONI = Object.keys(REGOLE);
