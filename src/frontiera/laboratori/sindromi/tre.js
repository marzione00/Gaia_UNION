/** Tre qubit per proteggerne uno. Si tocca un qubit per rovesciarlo; due domande dicono se i vicini sono uguali, e da lì si
 * ricava il colpevole. In basso, quanto conviene. */
import { correggiTre, maggioranza } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';
import { luce, qubit, vicinoAlDito } from './posti.js';

export const titolo = 'Codice a tre qubit: sindrome e rimedio';
export const predefiniti = { errori: [0, 0, 0], p: 0.1 };
/** I qubit 2, 1, 0 da sinistra. */
const POSTI = [2, 1, 0].map((_, k) => [70 + 80 * k, 62]).reverse(),
    LUCI = [
        [110, 62],
        [190, 62]
    ];

export function apri(q) {
    const { conf } = q;
    let errori = [...conf.errori],
        { p } = conf;
    const cp = q.corsa('probabilità che un qubit si rovesci', p, {
        min: 0,
        max: 0.6,
        passo: 0.01,
        scritto: v => percento(v, 0),
        al: v => (p = v)
    });
    return {
        disegna() {
            const C = correggiTre(errori),
                F = new Piano([0, 0.6], [0, 0.6], { alto: 160, basso: 292, sinistra: 48, destra: 300 }),
                sbaglia = maggioranza(3, p),
                quanti = errori.reduce((s, v) => s + v, 0),
                risposta = k => (C.sindrome[k] ? 'diversi' : 'uguali');
            q.conti([
                ['le due risposte', C.sindrome.join('')],
                ['rimedio', C.colpevole === null ? 'nessuno' : `X sul qubit ${C.colpevole}`],
                ['errore con un qubit solo', percento(p)],
                ['errore con tre qubit', percento(sbaglia)]
            ]);
            return {
                figura: [
                    sv('line', { x1: 70, y1: 62, x2: 230, y2: 62, class: 'cerchio-giro' }),
                    ...LUCI.map((posto, k) => luce(posto, C.sindrome[k])),
                    ...LUCI.map(([x], k) =>
                        sv('text', { x, y: 104, class: `tacca ${C.sindrome[k] ? 'nome-due' : ''}` }, risposta(k))
                    ),
                    ...errori.flatMap((v, i) =>
                        qubit(POSTI[i], { nome: String(i), errore: v ? 'X' : '', rimedio: C.colpevole === i, r: 18 })
                    ),
                    sv('text', { x: 300, y: 40, class: 'tacca sinistra' }, 'tocca un qubit'),
                    sv('text', { x: 300, y: 58, class: 'tacca sinistra' }, 'per rovesciarlo'),
                    sv('circle', { cx: 308, cy: 80, r: 8, class: 'anello-s' }),
                    sv('text', { x: 324, y: 84, class: 'tacca sinistra' }, 'rimedio'),
                    sv(
                        'text',
                        { x: 14, y: 146, class: 'tacca sinistra' },
                        'errore che resta, secondo quello di partenza'
                    ),
                    ...quote(F, [0, 0.25, 0.5], v => percento(v, 0)),
                    F.spezzata(
                        [
                            [0, 0],
                            [0.6, 0.6]
                        ],
                        'spezzata cinque'
                    ),
                    F.spezzata(
                        Array.from({ length: 61 }, (_, k) => [k / 100, maggioranza(3, k / 100)]),
                        'spezzata uno'
                    ),
                    pallino({ x: F.X(p), y: F.Y(sbaglia), r: 5 }, 'due'),
                    ...assi(F, { segni: [0, 0.25, 0.5], scrivi: v => percento(v, 0) }),
                    sv('text', { x: 312, y: 190, class: 'tacca sinistra' }, 'un qubit solo'),
                    sv('text', { x: 312, y: 210, class: 'tacca sinistra nome-uno' }, 'tre qubit')
                ],
                alto: 318,
                toccato: vicinoAlDito(POSTI, 34),
                bene: quanti > 0 && C.giusto,
                frase:
                    quanti === 0
                        ? 'Nessun errore: le due coppie sono uguali, e il valore protetto resta ignoto.'
                        : C.giusto
                          ? 'Un errore solo: le risposte indicano il colpevole, e il rimedio lo rimette a posto.'
                          : 'Più di un errore: le risposte indicano il qubit sbagliato, e il rimedio completa il danno.'
            };
        },
        tocca([i]) {
            errori[i] = 1 - errori[i];
        },
        riparti() {
            errori = [...conf.errori];
            ({ p } = conf);
            cp.scrivi(p);
        },
        stato: () => ({ errori: [...errori], p, ...correggiTre(errori) })
    };
}
