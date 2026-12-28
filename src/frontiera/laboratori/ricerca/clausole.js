/** Una formula trasformata in scatola: ogni clausola si calcola su un qubit di servizio, un segno se sono tutte vere, e poi
 * si disfa. Sotto, che cosa si legge dopo qualche passo di ricerca. */
import {
    ampiezzeRicerca,
    circuitoClausole,
    leggiClausole,
    passiGiusti,
    profondita,
    soluzioniDi
} from '../../quantistica.js';
import { colonneQ, nomiSotto, postiPer } from '../oracolo/barre.js';
import { percento, quote } from '../punti.js';
import { altezzaSchema, schema } from '../registro/schema.js';

export const titolo = 'Ricerca: una formula dentro la scatola';
export const predefiniti = { lettere: 3, clausole: ['a b', '¬a c', '¬b ¬c'], passi: 1, passo: 0 };
const PASSO = 25;

export function apri(q) {
    const { conf } = q;
    let { passi } = conf,
        C,
        soluzioni;
    const P = q.passi({ nome: 'Tempi della scatola', ritmo: 1500 }),
        cp = q.corsa('passi di ricerca', passi, { min: 0, max: 4, al: v => (passi = v) }),
        parti = () => {
            const F = leggiClausole(conf.clausole, conf.lettere);
            C = circuitoClausole(F, conf.lettere);
            soluzioni = soluzioniDi(F, conf.lettere);
            P.nuovi(4, conf.passo);
        };
    parti();
    return {
        disegna() {
            const n = conf.lettere,
                N = 2 ** n,
                m = conf.clausole.length,
                a = ampiezzeRicerca(N, soluzioni, passi).at(-1).ampiezze,
                p = a.map(v => v * v),
                bene = soluzioni.reduce((s, i) => s + p[i], 0),
                tempi = [0, C.parti[0], C.parti[1], C.porte.length],
                alto = altezzaSchema(C.n, PASSO),
                F = postiPer(N, [0, 1], { alto: alto + 30, basso: alto + 118 });
            q.conti([
                ['soluzioni', `${soluzioni.length} su ${N}`],
                ['qubit di servizio', String(m)],
                ['porte della scatola', String(C.porte.length)],
                ['profondità', String(profondita(C))],
                ['probabilità di leggere una soluzione', percento(bene)]
            ]);
            return {
                figura: [
                    schema(C, {
                        passo: PASSO,
                        ket: false,
                        stretto: 30,
                        classe: k =>
                            k >= tempi[P.i] ? 'dopo' : k >= tempi[P.i - 1] ? (P.i === 2 ? 'ritocco' : 'qui') : ''
                    }),
                    ...quote(F, [0, 0.5, 1], v => percento(v, 0)),
                    ...colonneQ(F, p, { classe: i => (soluzioni.includes(i) ? 'uno' : 'zero') }),
                    ...nomiSotto(F, n, alto + 136, { classe: i => (soluzioni.includes(i) ? 'esito-si' : '') })
                ],
                alto: alto + 148,
                bene: bene > 0.9,
                frase: [
                    `La formula chiede che siano vere tutte: ${conf.clausole.map(c => `(${c.replaceAll(' ', ' o ')})`).join(', ')}.`,
                    'Ogni clausola scrive se è vera sul proprio qubit di servizio.',
                    'Un segno meno, soltanto se tutti i qubit di servizio sono a 1.',
                    'Le stesse porte al contrario riportano a 0 i qubit di servizio: la scatola è pronta per un altro passo.'
                ][P.i]
            };
        },
        riparti() {
            ({ passi } = conf);
            cp.scrivi(passi);
            parti();
        },
        stato: () => ({
            passi,
            passo: P.i,
            soluzioni: [...soluzioni],
            giusti: passiGiusti(2 ** conf.lettere, soluzioni.length)
        })
    };
}
