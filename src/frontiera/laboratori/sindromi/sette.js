/** I sette qubit di Steane, su un triangolo. Ogni zona colorata fa due domande sugli stessi quattro qubit, una per gli scambi e
 * una per i segni, e tre risposte lette in base due danno il numero del colpevole. */
import { correggiSette, DOMANDE_SETTE } from '../../quantistica.js';
import { scelta, sv } from '../comune.js';
import { lettera, luce, qubit, vicinoAlDito } from './posti.js';

export const titolo = 'Sindromi: sette qubit e tre domande';
export const predefiniti = { x: [], z: [], tipo: 'X' };
/** I qubit da 1 a 7: i vertici, i punti di mezzo, il centro. */
const POSTI = [
        [262, 262],
        [38, 262],
        [150, 262],
        [150, 48],
        [206, 155],
        [94, 155],
        [150, 190]
    ],
    ZONE = [
        [4, 5, 7, 6],
        [2, 6, 7, 3],
        [1, 3, 7, 5]
    ],
    CENTRI = [
        [150, 122],
        [92, 224],
        [208, 224]
    ];
const lista = quali => Array.from({ length: 7 }, (_, k) => +quali.includes(k + 1));

export function apri(q) {
    const { conf } = q;
    let X = lista(conf.x),
        Z = lista(conf.z),
        { tipo } = conf;
    q.comandi.append(
        scelta(
            'Errore',
            [
                ['X', 'X, scambio'],
                ['Z', 'Z, segno'],
                ['Y', 'Y, tutti e due']
            ],
            tipo,
            v => (tipo = v)
        )
    );
    return {
        disegna() {
            const [A, B] = [correggiSette(X), correggiSette(Z)],
                colpiti = X.filter((v, i) => v || Z[i]).length,
                giusto = A.giusto && B.giusto,
                numero = C => `${C.sindrome.join('')}, cioè ${C.colpevole ?? 0}`,
                resta = lettera(+!A.giusto, +!B.giusto);
            q.conti([
                ['domande sugli scambi', numero(A)],
                ['domande sui segni', numero(B)],
                ['che cosa resta sul qubit protetto', resta || 'nulla']
            ]);
            return {
                figura: [
                    ...ZONE.map((z, k) =>
                        sv('path', {
                            d: 'M' + z.map(n => POSTI[n - 1].join(' ')).join('L') + 'Z',
                            class: `zona-s ${['uno', 'due', 'tre'][k]}`
                        })
                    ),
                    ...CENTRI.flatMap(([x, y], k) => [
                        luce([x - 9, y], A.sindrome[k], 7),
                        luce([x + 9, y], B.sindrome[k], 7)
                    ]),
                    ...X.flatMap((v, i) =>
                        qubit(POSTI[i], {
                            nome: String(i + 1),
                            errore: lettera(v, Z[i]),
                            rimedio: A.colpevole === i + 1 || B.colpevole === i + 1,
                            r: 16
                        })
                    ),
                    sv('text', { x: 312, y: 42, class: 'tacca sinistra' }, 'le tre domande'),
                    ...DOMANDE_SETTE.flatMap((d, k) => [
                        sv('rect', {
                            x: 312,
                            y: 54 + 30 * k,
                            width: 14,
                            height: 14,
                            rx: 3,
                            class: `zona-s ${['uno', 'due', 'tre'][k]}`
                        }),
                        sv('text', { x: 336, y: 66 + 30 * k, class: 'tacca sinistra cifre-q' }, d.join(' '))
                    ]),
                    sv('text', { x: 312, y: 168, class: 'tacca sinistra' }, 'in ogni zona due luci:'),
                    sv('text', { x: 312, y: 186, class: 'tacca sinistra' }, 'scambi, segni'),
                    sv('circle', { cx: 320, cy: 210, r: 8, class: 'anello-s' }),
                    sv('text', { x: 336, y: 214, class: 'tacca sinistra' }, 'rimedio')
                ],
                alto: 290,
                toccato: vicinoAlDito(POSTI, 30),
                bene: colpiti > 0 && giusto,
                frase:
                    colpiti === 0
                        ? 'Tocca un qubit: le zone che lo contengono cambieranno risposta.'
                        : !giusto
                          ? 'Le risposte puntano al qubit sbagliato: con due errori dello stesso tipo il rimedio danneggia il dato.'
                          : colpiti === 1
                            ? 'Le tre risposte, lette in base due, sono il numero del qubit colpito.'
                            : 'Scambi e segni si cercano separatamente: ciascuno dei due ha al più un colpevole, e il rimedio riesce.'
            };
        },
        tocca([i]) {
            if (tipo !== 'Z') X[i] = 1 - X[i];
            if (tipo !== 'X') Z[i] = 1 - Z[i];
        },
        riparti() {
            X = lista(conf.x);
            Z = lista(conf.z);
        },
        stato: () => ({ X: [...X], Z: [...Z], tipo, scambi: correggiSette(X), segni: correggiSette(Z) })
    };
}
