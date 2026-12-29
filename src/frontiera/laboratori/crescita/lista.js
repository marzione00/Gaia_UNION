/** Una lista che si allunga: quasi tutte le aggiunte costano uno, qualcuna costa una copia intera. La media racconta il resto. */
import { allunga } from '../../algoritmi.js';
import { numero } from '../../calcolo.js';
import { scelta, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Costo ammortizzato di una lista dinamica';
export const predefiniti = { quanti: 33, crescita: 'doppio' };

export function apri(q) {
    const { conf } = q;
    let { quanti, crescita } = conf;
    const campo = scelta(
        'Quando è piena',
        [
            ['doppio', 'se ne prende una doppia'],
            [8, 'otto posti in più'],
            [1, 'un posto in più']
        ],
        crescita,
        v => {
            crescita = v === 'doppio' ? v : Number(v);
            q.mostra();
        }
    );
    q.comandi.append(campo);
    const corsa = q.corsa('elementi aggiunti', quanti, { min: 4, max: 80, al: v => (quanti = v) });
    return {
        disegna() {
            const L = allunga(quanti, crescita),
                massimo = Math.max(...L.map(x => x.costo)),
                W = (LARGO - 44) / quanti,
                H = v => (v / massimo) * 180,
                X = k => 36 + k * W,
                fine = L.at(-1);
            q.conti([
                ['copie in tutto', numero(L.reduce((s, x) => s + x.copiati, 0))],
                ['costo in tutto', numero(fine.totale)],
                ['costo medio di un’aggiunta', numero(fine.medio, 2)],
                ['posti presi', numero(fine.posti)]
            ]);
            return {
                figura: [
                    sv('line', { x1: 34, y1: 206, x2: LARGO - 8, y2: 206, class: 'asse' }),
                    L.map((x, k) =>
                        sv('rect', {
                            x: X(k) + W * 0.1,
                            y: 206 - H(x.costo),
                            width: W * 0.8,
                            height: H(x.costo),
                            class: `colonna-costo ${x.copiati ? 'copia' : ''}`
                        })
                    ),
                    sv('path', {
                        d:
                            'M' +
                            L.map((x, k) => `${(X(k) + W / 2).toFixed(1)} ${(206 - H(x.medio)).toFixed(1)}`).join('L'),
                        class: 'media-costo'
                    }),
                    sv('text', { x: 30, y: 206 - H(massimo) + 5, class: 'tacca destra' }, massimo),
                    sv('text', { x: 30, y: 210, class: 'tacca destra' }, 0),
                    sv('text', { x: X(0) + W / 2, y: 224, class: 'tacca' }, 1),
                    sv('text', { x: X(quanti - 1) + W / 2, y: 224, class: 'tacca' }, quanti)
                ],
                alto: 232,
                bene: crescita === 'doppio',
                frase:
                    crescita === 'doppio'
                        ? 'Ogni copia è lunga, e arriva sempre più di rado: la linea della media resta sotto tre.'
                        : 'Le copie arrivano a ritmo fisso e sono sempre più lunghe: la media cresce con la lista.'
            };
        },
        riparti() {
            ({ quanti, crescita } = conf);
            campo.querySelector('select').value = crescita;
            corsa.scrivi(quanti);
        },
        stato: () => ({ quanti, crescita, medio: allunga(quanti, crescita).at(-1).medio })
    };
}
