/** C'è un oggetto che scoppia appena un fotone lo tocca: come saperlo senza toccarlo? Un fotone passa molte volte, ogni volta
 * con una piccola probabilità di trovarsi dalla parte dell'oggetto, e a ogni giro l'oggetto lo rimette al suo posto. */
import { numero } from '../../calcolo.js';
import { interroga } from '../../quantistica.js';
import { generatore } from '../../probabilita.js';
import { casella, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Strade: trovare un oggetto senza toccarlo';
export const predefiniti = { giri: 6, presente: true };
const [CX, CY, R] = [46, 236, 168],
    PROVE = 1000;

export function apri(q) {
    const { conf } = q;
    let { giri, presente } = conf;
    const cg = q.corsa('giri del fotone', giri, { min: 1, max: 60, al: v => (giri = v) }),
        spunta = casella('L’oggetto c’è', presente, v => {
            presente = v;
            q.mostra();
        });
    q.aggiungi(spunta);
    return {
        disegna() {
            const { trovato, scoppio } = interroga(giri),
                r = generatore(giri + 7);
            let intere = 0;
            for (let k = 0; k < PROVE; k++) intere += r() < trovato;
            const passo = Math.PI / 2 / giri,
                punta = a => [CX + R * Math.sin(a), CY - R * Math.cos(a)],
                raggi = Array.from({ length: Math.min(giri, 60) + 1 }, (_, k) => punta(k * passo)),
                arco = `M${punta(0).join(' ')}A${R} ${R} 0 0 1 ${punta(Math.PI / 2).join(' ')}`,
                F = new Piano([0, 60], [0, 1], { alto: 60, basso: 262, sinistra: 286, destra: 446 }),
                curva = Array.from({ length: 60 }, (_, k) => [k + 1, interroga(k + 1).trovato]),
                [fx, fy] = presente ? punta(0) : punta(Math.PI / 2);
            q.conti([
                ['rotazione a ogni giro', `${numero(90 / giri, 1)}°`],
                ...(presente
                    ? [
                          ['trovato senza toccarlo', percento(trovato)],
                          ['scoppiato', percento(scoppio)],
                          [`salvi su ${PROVE} prove`, String(intere)]
                      ]
                    : [['il fotone esce dall’altra parte', percento(1, 0)]])
            ]);
            return {
                figura: [
                    sv('path', { d: arco, class: 'arco-q' }),
                    ...raggi.map(([x, y], k) =>
                        sv('line', {
                            x1: CX,
                            y1: CY,
                            x2: x,
                            y2: y,
                            class: `giro-q${!presente || k <= 1 ? ' fatto' : ''}`
                        })
                    ),
                    sv('line', { x1: CX, y1: CY, x2: fx, y2: fy, class: 'vettore-q' }),
                    pallino({ x: fx, y: fy, r: 6 }, 'due'),
                    sv('text', { x: CX, y: CY - R - 12, class: 'tacca' }, 'libero'),
                    sv('text', { x: CX + R + 6, y: CY + 20, class: 'tacca' }, 'lato dell’oggetto'),
                    sv('text', { x: 286, y: 42, class: 'tacca sinistra' }, 'trovato intatto, secondo i giri'),
                    ...quote(F, [0.5, 1], v => percento(v, 0)),
                    F.spezzata(curva, 'spezzata due'),
                    ...assi(F, { segni: [1, 20, 40, 60] }),
                    pallino({ x: F.X(giri), y: F.Y(trovato), r: 5 }, 'due')
                ],
                alto: 300,
                bene: presente && trovato > 0.9,
                frase: !presente
                    ? 'Niente oggetto: le piccole rotazioni si sommano, e il fotone passa tutto dall’altra parte.'
                    : giri === 1
                      ? 'Con un giro solo il fotone va dritto sull’oggetto: scoppia sempre.'
                      : trovato > 0.9
                        ? 'L’oggetto si trova quasi sempre, e quasi mai scoppia: a ogni giro il fotone viene rimandato indietro.'
                        : 'A ogni giro l’oggetto interroga il fotone, e quasi sempre lo trova dal lato libero.'
            };
        },
        riparti() {
            ({ giri, presente } = conf);
            cg.scrivi(giri);
            spunta.querySelector('input').checked = presente;
        },
        stato: () => ({ giri, presente, trovato: interroga(giri).trovato })
    };
}
