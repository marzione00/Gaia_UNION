/** I sei algoritmi sulla stessa fila: quanti confronti e quanti spostamenti, al variare della lunghezza e della disposizione. */
import { fila, ordina, ORDINA } from '../../algoritmi.js';
import { numero } from '../../calcolo.js';
import { el, scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';
import { NOMI } from './passi.js';

export const titolo = 'Confronto fra sei algoritmi di ordinamento';
export const predefiniti = { quanti: 64, disposizione: 'caso', perno: 'primo' };
const DISPOSIZIONI = [
        ['caso', 'a caso'],
        ['ordinata', 'già in ordine'],
        ['quasi', 'quasi in ordine'],
        ['rovesciata', 'al contrario'],
        ['ripetuta', 'quattro valori soltanto']
    ],
    PERNI = [
        ['primo', 'il primo'],
        ['mezzo', 'quello in mezzo'],
        ['caso', 'uno a caso']
    ];

export function apri(q) {
    const { conf } = q;
    let { quanti, disposizione, perno } = conf;
    const campoD = scelta('Fila', DISPOSIZIONI, disposizione, v => {
            disposizione = v;
            q.mostra();
        }),
        campoP = scelta('Perno', PERNI, perno, v => {
            perno = v;
            q.mostra();
        });
    q.comandi.append(campoD, campoP);
    const corsa = q.corsa('elementi', Math.log2(quanti), {
            min: 3,
            max: 10,
            scritto: k => String(2 ** k),
            al: k => (quanti = 2 ** k)
        }),
        nota = q.aggiungi(el('p', { class: 'lab-spiega' }));
    const conta = () => {
        const v = fila(quanti, disposizione);
        return Object.keys(ORDINA).map(a => [a, ordina(v, a, { ricorda: false, perno })]);
    };
    return {
        disegna() {
            const C = conta(),
                lavoro = ([, o]) => o.confronti + o.spostamenti,
                massimo = Math.max(...C.map(lavoro)),
                vince = C.reduce((a, b) => (lavoro(b) < lavoro(a) ? b : a))[0],
                X = 128,
                W = x => (x / massimo) * (LARGO - X - 66);
            nota.textContent = 'La parte chiara di ogni barra conta i confronti, quella scura gli spostamenti.';
            q.conti([
                ['n al quadrato', numero(quanti ** 2)],
                ['n per il logaritmo in base due', numero(quanti * Math.log2(quanti))]
            ]);
            return {
                figura: C.map(([a, o], k) => {
                    const y = 14 + k * 34,
                        w = W(o.confronti);
                    return sv(
                        'g',
                        { class: `barra-gara ${a === vince ? 'vince' : ''}` },
                        sv('text', { x: X - 8, y: y + 17, class: 'tacca destra' }, NOMI[a].split(',')[0]),
                        sv('rect', { x: X, y: y + 3, width: Math.max(1, w), height: 20, rx: 3, class: 'confronti' }),
                        sv('rect', {
                            x: X + w,
                            y: y + 3,
                            width: Math.max(1, W(o.spostamenti)),
                            height: 20,
                            rx: 3,
                            class: 'spostamenti'
                        }),
                        sv(
                            'text',
                            { x: X + w + W(o.spostamenti) + 6, y: y + 18, class: 'tacca sinistra' },
                            numero(o.confronti + o.spostamenti)
                        )
                    );
                }),
                alto: 14 + 6 * 34 + 4,
                bene: false,
                frase: `Il lavoro più piccolo con ${quanti} elementi: ${NOMI[vince]}. Cambia la fila, e guarda chi crolla.`
            };
        },
        riparti() {
            ({ quanti, disposizione, perno } = conf);
            campoD.querySelector('select').value = disposizione;
            campoP.querySelector('select').value = perno;
            corsa.scrivi(Math.log2(quanti));
        },
        stato: () => ({
            quanti,
            disposizione,
            perno,
            confronti: Object.fromEntries(conta().map(([a, o]) => [a, o.confronti]))
        })
    };
}
