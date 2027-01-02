/** Ogni strada è una freccia, girata della sua fase. Si mettono in fila dalla coda alla punta: la probabilità è il quadrato
 * della freccia che va dall'inizio alla fine. */
import { numero } from '../../calcolo.js';
import { frecce } from '../../quantistica.js';
import { freccia, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';

export const titolo = 'Somma delle ampiezze lungo più cammini';
export const predefiniti = { strade: 2, fase: 60 };
const O = [128, 176],
    R = 104;

export function apri(q) {
    const { conf } = q;
    let { strade, fase } = conf;
    const cn = q.corsa('numero di strade', strade, { min: 2, max: 8, al: v => (strade = v) }),
        cf = q.corsa('fase fra una strada e la seguente', fase, {
            min: 0,
            max: 360,
            passo: 5,
            scritto: v => `${v}°`,
            al: v => (fase = v)
        });
    const conti = () => frecce(strade, (fase * Math.PI) / 180);
    return {
        disegna() {
            const { punti, probabilita, senza } = conti(),
                // la figura si centra sul suo ingombro, a grandezza fissa
                [xs, ys] = [0, 1].map(j => punti.map(p => p[j])),
                [mx, my] = [xs, ys].map(v => (Math.max(...v) + Math.min(...v)) / 2),
                qui = ([x, y]) => [O[0] + (x - mx) * 2 * R, O[1] - (y - my) * 2 * R],
                F = new Piano([0, 360], [0, 1], { alto: 60, basso: 270, sinistra: 284, destra: 438 }),
                curva = Array.from({ length: 181 }, (_, k) => [
                    2 * k,
                    frecce(strade, (2 * k * Math.PI) / 180).probabilita
                ]),
                [a, b] = [qui(punti[0]), qui(punti.at(-1))];
            q.conti([
                ['probabilità, sommando le frecce', percento(probabilita)],
                ['somma delle probabilità di ogni strada da sola', percento(senza)],
                ['lunghezza della freccia totale', numero(Math.sqrt(probabilita), 3)]
            ]);
            return {
                figura: [
                    ...punti.slice(1).map((p, k) => freccia(...qui(punti[k]), ...qui(p), { classe: 'freccia-q' })),
                    probabilita > 1e-4 ? freccia(...a, ...b, { classe: 'freccia-q totale' }) : null,
                    pallino({ x: a[0], y: a[1], r: 4 }, 'forte'),
                    sv('text', { x: 24, y: 24, class: 'tacca sinistra nome-uno' }, 'una freccia per strada'),
                    sv('text', { x: 24, y: 42, class: 'tacca sinistra nome-due' }, 'la loro somma'),
                    sv('text', { x: 446, y: 42, class: 'tacca destra' }, 'probabilità, secondo la fase'),
                    ...quote(F, [0.5, 1], v => percento(v, 0)),
                    F.orizzontale(senza, 'livella'),
                    F.spezzata(curva, 'spezzata due'),
                    ...assi(F, { segni: [0, 180, 360], scrivi: v => `${v}°` }),
                    pallino({ x: F.X(fase), y: F.Y(probabilita), r: 5 }, 'due')
                ],
                alto: 330,
                bene: probabilita < 0.005 || probabilita > 0.995,
                frase:
                    probabilita > 0.995
                        ? 'Le frecce sono allineate: la probabilità è la più alta possibile.'
                        : probabilita < 0.005
                          ? 'Le frecce tornano al punto di partenza: qui non arriva nulla, anche se le strade sono tutte aperte.'
                          : probabilita > senza
                            ? 'Le strade si rinforzano: insieme valgono più della somma di ciascuna.'
                            : 'Le strade si ostacolano: insieme valgono meno della somma di ciascuna.'
            };
        },
        riparti() {
            ({ strade, fase } = conf);
            cn.scrivi(strade);
            cf.scrivi(fase);
        },
        stato: () => ({ strade, fase, probabilita: conti().probabilita })
    };
}
