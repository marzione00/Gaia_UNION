/** Due stati e quanto spesso arriva ciascuno. Il punto della miscela sta sul segmento che li unisce, e due ricette diverse che
 * cadono sullo stesso punto nessuna misura le distingue. */
import { numero } from '../../calcolo.js';
import { probabilitaLungo } from '../../bloch.js';
import { entropiaDi, puntoDi, purezza, sulBordo, tabellaDi } from '../../quantistica.js';
import { barraQuota } from '../giri/palla.js';
import { sv } from '../comune.js';
import { percento } from '../punti.js';
import { Sezione } from './sezione.js';

export const titolo = 'Miscela di due stati nella sfera di Bloch';
export const predefiniti = { primo: 0, secondo: 180, peso: 0.5 };
const S = new Sezione(136, 160, 106);

export function apri(q) {
    const { conf } = q;
    let { primo, secondo, peso } = conf;
    const gradi = (nome, v, al) =>
            q.corsa(nome, v, { min: 0, max: 355, passo: 5, scritto: g => `${numero(g, 0)}°`, al }),
        cp = q.corsa('quanto spesso arriva il primo', peso, {
            min: 0,
            max: 1,
            passo: 0.05,
            scritto: v => percento(v, 0),
            al: v => (peso = v)
        }),
        ca = gradi('primo stato, gradi dalla verticale', primo, v => (primo = v)),
        cb = gradi('secondo stato, gradi dalla verticale', secondo, v => (secondo = v)),
        punto = () =>
            puntoDi([
                [peso, sulBordo(primo)],
                [1 - peso, sulBordo(secondo)]
            ]);
    return {
        disegna() {
            const [a, b] = [sulBordo(primo), sulBordo(secondo)],
                r = punto(),
                T = tabellaDi(r),
                lunga = Math.hypot(...r),
                centro = lunga < 0.02,
                puro = lunga > 0.999,
                cella = (i, j, v) => [
                    sv('rect', { x: 300 + 72 * j, y: 34 + 44 * i, width: 68, height: 40, rx: 4, class: 'cella-q' }),
                    sv('text', { x: 334 + 72 * j, y: 59 + 44 * i, class: 'tacca cifre-q' }, numero(v, 3))
                ];
            q.conti([
                ['purezza', numero(purezza(r), 3)],
                ['entropia', `${numero(entropiaDi(r), 3)} bit`],
                ['lunghezza della freccia', numero(lunga, 3)]
            ]);
            return {
                figura: [
                    ...S.fondo(),
                    S.tratto(a, b, 'asse-misura'),
                    S.freccia(a, ''),
                    S.freccia(b, 'totale'),
                    S.pallino(r, 'tre', 7),
                    sv('text', { x: 300, y: 22, class: 'tacca sinistra' }, 'matrice densità'),
                    ...cella(0, 0, T.zero),
                    ...cella(0, 1, T.re),
                    ...cella(1, 0, T.re),
                    ...cella(1, 1, T.uno),
                    sv('text', { x: 300, y: 156, class: 'tacca sinistra' }, 'che cosa si legge'),
                    ...[
                        ['0', [0, 0, 1], 'zero'],
                        ['+', [1, 0, 0], 'uno']
                    ].flatMap(([nome, asse, classe], k) => {
                        const quota = probabilitaLungo(r, asse);
                        return barraQuota({
                            x: 312,
                            y: 170 + 32 * k,
                            nome,
                            quota,
                            classe,
                            larga: 84,
                            scritta: percento(quota, 0)
                        });
                    }),
                    sv('text', { x: 300, y: 250, class: 'tacca sinistra nome-uno' }, 'primo stato'),
                    sv('text', { x: 300, y: 268, class: 'tacca sinistra nome-due' }, 'secondo stato'),
                    sv('text', { x: 300, y: 286, class: 'tacca sinistra nome-tre' }, 'miscela')
                ],
                alto: 298,
                bene: centro,
                frase: puro
                    ? 'Il punto è sul bordo: si sa tutto, e lungo la sua direzione la risposta è certa.'
                    : centro
                      ? 'Il punto è al centro: qualunque misura dà una risposta a caso. Altre ricette portano nello stesso posto.'
                      : 'Il punto sta sul segmento, tanto più vicino a uno stato quanto più spesso quello arriva.'
            };
        },
        riparti() {
            ({ primo, secondo, peso } = conf);
            cp.scrivi(peso);
            ca.scrivi(primo);
            cb.scrivi(secondo);
        },
        stato: () => ({ primo, secondo, peso, punto: punto() })
    };
}
