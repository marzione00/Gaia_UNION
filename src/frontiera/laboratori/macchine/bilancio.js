/** Il conto degli errori: un circuito a strati, un errore per ogni tipo di operazione, e la probabilità che nessuna porta abbia
 * sbagliato. Dice quanto può essere lungo un programma prima che il rumore lo copra. */
import { numero } from '../../calcolo.js';
import { MACCHINE, senzaGuasti, stratiFinoA } from '../../quantistica.js';
import { PER_POTENZE, sv } from '../comune.js';
import { aDieci, quanto } from '../periodo/misure.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Bilancio degli errori di un circuito';
export const predefiniti = { qubit: 98, strati: 15, uno: 2.5e-5, due: 7.9e-4, lettura: 4.8e-4 };
/** Le quote pubblicate, a disposizione delle lezioni. */
export { MACCHINE };
const VOCI = ['porte su un qubit', 'porte su due qubit', 'letture'];

export function apri(q) {
    const { conf } = q;
    let { qubit, strati, due } = conf;
    const errore = v => (v < 1e-3 ? aDieci(Math.log10(v), 1) : percento(v, 2)),
        cq = q.corsa('qubit usati', qubit, { min: 2, max: 200, passo: 1, al: v => (qubit = v) }),
        cs = q.corsa('strati del circuito', strati, { min: 1, max: 60, al: v => (strati = v) }),
        cd = q.corsa('errore di una porta su due qubit', due, {
            ...PER_POTENZE,
            min: -7,
            max: -1.5,
            passo: 0.01,
            scritto: errore,
            al: v => (due = v)
        }),
        M = () => ({ qubit, strati, uno: conf.uno, due, lettura: conf.lettura });
    return {
        disegna() {
            const m = M(),
                C = senzaGuasti(m),
                meta = stratiFinoA(m, 0.5),
                F = new Piano([0, 60], [0, 1], { alto: 34, basso: 178, sinistra: 48, destra: 438 }),
                curva = Array.from({ length: 61 }, (_, s) => [s, senzaGuasti({ ...m, strati: s }).tutto]);
            q.conti([
                ['porte su due qubit', String(C.porte[1])],
                ['esecuzioni senza un guasto', percento(C.tutto, C.tutto < 0.1 ? 2 : 0)],
                ['esecuzioni per averne una pulita, in media', C.tutto > 1e-15 ? quanto(1 / C.tutto) : 'più di 10¹⁵'],
                ['strati per scendere a metà', meta >= 1e4 ? aDieci(Math.log10(meta), 1) : String(meta)]
            ]);
            return {
                figura: [
                    sv(
                        'text',
                        { x: 14, y: 20, class: 'tacca sinistra' },
                        'esecuzioni senza guasti, secondo gli strati'
                    ),
                    ...quote(F, [0, 0.5, 1], v => percento(v, 0)),
                    F.spezzata(curva, 'spezzata uno'),
                    pallino({ x: F.X(strati), y: F.Y(C.tutto), r: 6 }, 'due'),
                    ...assi(F, { segni: [0, 20, 40, 60], scrivi: v => numero(v, 0) }),
                    sv('text', { x: 14, y: 222, class: 'tacca sinistra' }, 'quanto sopravvive a ciascuna parte'),
                    ...VOCI.flatMap((nome, k) => [
                        sv('text', { x: 158, y: 248 + 26 * k, class: 'tacca destra' }, nome),
                        sv('rect', { x: 166, y: 235 + 26 * k, width: 210, height: 17, rx: 3, class: 'corsia-q' }),
                        C.parti[k] > 1e-3
                            ? sv('rect', {
                                  x: 166,
                                  y: 235 + 26 * k,
                                  width: (210 * C.parti[k]).toFixed(1),
                                  height: 17,
                                  rx: 3,
                                  class: `barra-q ${['zero', 'uno', 'terzo'][k]}`
                              })
                            : null,
                        sv('text', { x: 384, y: 248 + 26 * k, class: 'tacca sinistra' }, percento(C.parti[k], 0))
                    ])
                ],
                alto: 316,
                bene: C.tutto >= 0.5,
                frase:
                    C.tutto >= 0.5
                        ? 'La maggior parte delle esecuzioni finisce pulita: il risultato si legge quasi direttamente.'
                        : C.tutto > 0.001
                          ? 'Quasi ogni esecuzione contiene un guasto. Il risultato è ancora lì, sotto il rumore, e si ricostruisce con molte ripetizioni.'
                          : 'Il rumore ha coperto tutto: servono porte migliori, un circuito più corto, oppure la correzione degli errori.'
            };
        },
        riparti() {
            ({ qubit, strati, due } = conf);
            cq.scrivi(qubit);
            cs.scrivi(strati);
            cd.scrivi(due);
        },
        stato: () => ({ ...M(), tutto: senzaGuasti(M()).tutto })
    };
}
