/** Un filtro di nove pesi scorre su un'immagine: a ogni posto moltiplica, somma e scrive un quadretto della mappa. */
import { numero } from '../../calcolo.js';
import { FILTRI, finestra, resta, scorri } from '../../neurali.js';
import { casella, scelta, sv } from '../comune.js';
import { foglio, IMMAGINI } from './foglio.js';

export const titolo = 'Convoluzione di un’immagine con un filtro';
export const predefiniti = { immagine: 'quadrato', filtro: 'verticali', bordo: 0, passo: 1, posto: null };
const NOMI = {
    verticali: 'bordi verticali',
    orizzontali: 'bordi orizzontali',
    contorno: 'contorno',
    media: 'media dei vicini',
    identita: 'copia'
};
const LATO = 15;

export function apri(q) {
    const { conf } = q;
    let { filtro, bordo, passo } = conf;
    let I = IMMAGINI[conf.immagine]();
    const misura = () => resta(12, 3, { bordo, passo }),
        P = q.passi({ ritmo: 220 });
    const nuovi = posto => P.nuovi(misura() ** 2, posto);
    nuovi(conf.posto ?? 0);
    const menu = scelta('Filtro', Object.entries(NOMI), filtro, v => {
            filtro = v;
            q.mostra();
        }),
        cp = q.corsa('passo', passo, {
            min: 1,
            max: 3,
            al: v => {
                passo = v;
                nuovi(0);
            }
        }),
        spunta = casella('Una cornice di zeri attorno', bordo > 0, v => {
            bordo = +v;
            nuovi(0);
            q.mostra();
        });
    q.aggiungi(menu);
    q.aggiungi(spunta);
    return {
        disegna() {
            const n = misura(),
                M = scorri(I, FILTRI[filtro], { bordo, passo }),
                [r, c] = [Math.floor(P.i / n), P.i % n],
                [a, b] = [r * passo - bordo, c * passo - bordo],
                dentro = finestra(I, FILTRI[filtro], a, b),
                forte = Math.max(1, ...M.flat().map(Math.abs)),
                visti = M.map((riga, i) => riga.map((v, j) => (i * n + j <= P.i ? v : 0))),
                X = 24,
                Y = 30,
                X2 = 262,
                scrivi = v => numero(v, Math.abs(v) < 1 ? 2 : 1);
            q.conti([
                ['misure della mappa', `${n} × ${n}`],
                ['pesi del filtro', '9'],
                ['somma in questo posto', numero(M[r][c], 2)]
            ]);
            return {
                figura: [
                    sv('text', { x: X, y: 20, class: 'tacca sinistra' }, 'immagine, 12 × 12'),
                    sv('text', { x: X2, y: 20, class: 'tacca sinistra' }, `mappa, ${n} × ${n}`),
                    ...foglio(I, X, Y, LATO),
                    ...foglio(visti, X2, Y, LATO, { massimo: forte }),
                    sv('rect', {
                        x: X + b * LATO,
                        y: Y + a * LATO,
                        width: 3 * LATO,
                        height: 3 * LATO,
                        class: 'finestra-filtro'
                    }),
                    sv('rect', {
                        x: X2 + c * LATO,
                        y: Y + r * LATO,
                        width: LATO,
                        height: LATO,
                        class: 'finestra-filtro'
                    }),
                    ...dentro.flatMap(({ peso, tono }, k) => {
                        const x = 24 + (k % 3) * 62,
                            y = 232 + Math.floor(k / 3) * 26;
                        return [
                            sv('rect', {
                                x,
                                y,
                                width: 60,
                                height: 24,
                                rx: 4,
                                class: `prodotto ${peso * tono ? 'piena' : ''}`
                            }),
                            sv('text', { x: x + 30, y: y + 16, class: 'tacca' }, `${scrivi(peso)} · ${scrivi(tono)}`)
                        ];
                    }),
                    sv('text', { x: 222, y: 274, class: 'tacca sinistra nome-tappa' }, `somma: ${numero(M[r][c], 2)}`)
                ],
                alto: 322,
                frase:
                    Math.abs(M[r][c]) < 0.005
                        ? 'Qui il filtro tace: i prodotti si annullano a vicenda oppure sono tutti nulli.'
                        : M[r][c] > 0
                          ? 'Qui il filtro risponde: la finestra somiglia al suo disegno.'
                          : 'Qui la risposta è negativa: la finestra somiglia al disegno rovesciato.'
            };
        },
        riparti() {
            ({ filtro, bordo, passo } = conf);
            I = IMMAGINI[conf.immagine]();
            menu.querySelector('select').value = filtro;
            cp.scrivi(passo);
            spunta.querySelector('input').checked = bordo > 0;
            nuovi(conf.posto ?? 0);
        },
        stato: () => {
            const n = misura(),
                M = scorri(I, FILTRI[filtro], { bordo, passo });
            return {
                filtro,
                lato: n,
                posto: P.i,
                qui: M[Math.floor(P.i / n)][P.i % n],
                massimo: Math.max(...M.flat())
            };
        }
    };
}
