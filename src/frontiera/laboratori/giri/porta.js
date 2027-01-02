/** Una porta applicata quante volte si vuole: lo stato gira sulla sfera attorno all'asse della porta e lascia la traccia. Due
 * volte la radice di X fanno X, e quattro volte riportano alla partenza. */
import { vettore } from '../../bloch.js';
import { numero } from '../../calcolo.js';
import { nota, NOTE, porta, strada } from '../../quantistica.js';
import { pulsante, scelta } from '../comune.js';
import { percento } from '../punti.js';
import { barraQuota, Palla } from './palla.js';

export const titolo = 'Ripetizione di una porta: traiettoria sulla sfera';
export const predefiniti = { porta: 'SX', stato: [0, 0], volte: 0 };
export const NOMI = { SX: '√X', X: 'X', Y: 'Y', Z: 'Z', H: 'H', S: 'S', T: 'T' };
const ATTORNO = { SX: 'x', X: 'x', Y: 'y', Z: 'z', H: 'x + z', S: 'z', T: 'z' },
    RAD = Math.PI / 180;

export function apri(q) {
    const { conf } = q;
    let quale, qui, fatte, traccia;
    const applica = () => {
            const giro = nota(quale);
            traccia = strada(giro, qui);
            qui = porta(giro, qui);
            fatte.push(quale);
        },
        ricomincia = () => {
            qui = vettore(conf.stato[0] * RAD, conf.stato[1] * RAD);
            fatte = [];
            traccia = null;
        },
        parti = () => {
            quale = conf.porta;
            ricomincia();
            for (let k = 0; k < conf.volte; k++) applica();
        };
    parti();
    const menu = scelta('Porta', Object.entries(NOMI), quale, v => {
        quale = v;
        traccia = null;
        q.mostra();
    });
    q.aggiungi(menu);
    q.comandi.append(
        pulsante('Applica la porta', () => {
            applica();
            q.mostra();
        }),
        pulsante('Ricomincia', () => {
            ricomincia();
            q.mostra();
        })
    );
    return {
        disegna() {
            const S = new Palla(124, 150, 100),
                uno = (1 - qui[2]) / 2,
                inizio = vettore(conf.stato[0] * RAD, conf.stato[1] * RAD),
                tornato = inizio.every((v, k) => Math.abs(v - qui[k]) < 1e-9),
                opposto = inizio.every((v, k) => Math.abs(v + qui[k]) < 1e-9),
                gradi = NOTE[quale][1];
            q.conti([
                ['giro di questa porta', `${numero(gradi, 0)}° attorno a ${ATTORNO[quale]}`],
                ['porte applicate', fatte.length ? fatte.map(n => NOMI[n]).join(' ') : 'nessuna'],
                ['probabilità di leggere 1', percento(uno)]
            ]);
            return {
                figura: [
                    ...S.fondo(),
                    ...S.asse(NOTE[quale][0]),
                    traccia ? S.via(traccia, 'traccia-giro') : null,
                    S.stato(qui, 'freccia-q totale'),
                    ...barraQuota({
                        x: 292,
                        y: 96,
                        nome: '|0⟩',
                        quota: 1 - uno,
                        classe: 'zero',
                        larga: 96,
                        scritta: percento(1 - uno, 0)
                    }),
                    ...barraQuota({
                        x: 292,
                        y: 128,
                        nome: '|1⟩',
                        quota: uno,
                        classe: 'uno',
                        larga: 96,
                        scritta: percento(uno, 0)
                    })
                ],
                alto: 296,
                bene: fatte.length > 0 && (tornato || opposto),
                frase: !fatte.length
                    ? `L’asse tratteggiato è quello di ${NOMI[quale]}: ogni applicazione gira di ${numero(gradi, 0)}°.`
                    : tornato
                      ? `Dopo ${fatte.length === 1 ? 'una porta' : `${fatte.length} porte`} lo stato è quello di partenza.`
                      : opposto
                        ? `Dopo ${fatte.length === 1 ? 'una porta' : `${fatte.length} porte`} lo stato è quello opposto alla partenza.`
                        : 'La traccia mostra la strada dell’ultima porta.'
            };
        },
        riparti() {
            parti();
            menu.querySelector('select').value = quale;
        },
        stato: () => ({ porta: quale, volte: fatte.length, punto: [...qui] })
    };
}
