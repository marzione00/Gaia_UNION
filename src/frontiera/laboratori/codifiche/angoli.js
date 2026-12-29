/** Un numero scritto come angolo di un qubit: la scala decide quanti giri fa l'insieme dei dati, la lettura è un'onda, e il suo
 * segno divide i dati in due classi. */
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, quote } from '../punti.js';

export const titolo = 'Codifica in un angolo: scala e periodo';
export const predefiniti = { dati: 'lati', scala: 0.5, giro: 0 };
/** Dati su una linea, fra −3 e 3, con la loro classe. */
export const DATI = {
    lati: { x: [-2.8, -2.3, -1.9, -1.5, -1.1, 1.0, 1.4, 1.9, 2.4, 2.7], y: [0, 0, 0, 0, 0, 1, 1, 1, 1, 1] },
    centro: { x: [-2.8, -2.4, -2.0, -0.9, -0.4, 0.1, 0.6, 1.0, 2.1, 2.6], y: [0, 0, 0, 1, 1, 1, 1, 1, 0, 0] },
    alterni: { x: [-2.7, -2.3, -1.4, -1.0, -0.1, 0.3, 1.2, 1.6, 2.4, 2.8], y: [1, 1, 0, 0, 1, 1, 0, 0, 1, 1] }
};
const [CX, CY, R] = [92, 124, 74];

export function apri(q) {
    const { conf } = q;
    let { scala, giro } = conf;
    const cs = q.corsa('scala della codifica, w', scala, {
            min: 0.1,
            max: 5,
            passo: 0.1,
            scritto: v => numero(v, 1),
            al: v => (scala = v)
        }),
        cg = q.corsa('giro prima della lettura, φ', giro, {
            min: -180,
            max: 180,
            passo: 5,
            scritto: v => `${v}°`,
            al: v => (giro = v)
        }),
        fase = x => scala * x - (giro * Math.PI) / 180,
        giuste = () => DATI[conf.dati].x.filter((x, i) => +(Math.cos(fase(x)) > 0) === DATI[conf.dati].y[i]).length;
    return {
        disegna() {
            const D = DATI[conf.dati],
                F = new Piano([-3.2, 3.2], [-1.15, 1.15], { alto: 40, basso: 214, sinistra: 226, destra: 444 }),
                buone = giuste(),
                tinta = i => (D.y[i] ? 'due' : 'uno');
            q.conti([
                ['dati classificati bene', `${buone} su ${D.x.length}`],
                ['la lettura si ripete ogni', numero((2 * Math.PI) / scala, 2)],
                ['giri coperti dai dati', numero((scala * 6) / (2 * Math.PI), 2)]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 20, class: 'tacca sinistra' }, 'i dati sulla sfera'),
                    sv('path', {
                        d: `M${CX - R} ${CY}A${R} ${R} 0 0 1 ${CX + R} ${CY}Z`,
                        class: 'zona due',
                        'fill-opacity': 0.12
                    }),
                    sv('circle', { cx: CX, cy: CY, r: R, class: 'quadrante-q' }),
                    sv('line', { x1: CX - R, y1: CY, x2: CX + R, y2: CY, class: 'limite-q vera' }),
                    ...D.x.map((x, i) =>
                        pallino({ x: CX + R * Math.sin(fase(x)), y: CY - R * Math.cos(fase(x)), r: 5.4 }, tinta(i))
                    ),
                    sv('text', { x: CX, y: CY - R - 8, class: 'tacca cifre-q' }, '|0⟩'),
                    sv('text', { x: CX, y: CY + R + 18, class: 'tacca cifre-q' }, '|1⟩'),
                    sv('text', { x: 206, y: 20, class: 'tacca sinistra' }, 'media di Z, secondo il dato'),
                    ...quote(F, [-1, 0, 1], v => numero(v, 0)),
                    F.orizzontale(0, 'limite-q vera'),
                    F.curva(x => Math.cos(fase(x)), 'spezzata grigia', { passi: 300 }),
                    ...D.x.map((x, i) => pallino({ x: F.X(x), y: F.Y(Math.cos(fase(x))), r: 5 }, tinta(i))),
                    ...assi(F, { segni: [-3, 0, 3] }),
                    sv('text', { x: 444, y: 250, class: 'tacca destra' }, 'sopra la linea: classe arancio')
                ],
                alto: 262,
                bene: buone === D.x.length,
                frase:
                    buone === D.x.length
                        ? 'Tutti i dati arancio stanno sopra e tutti i blu sotto: la lettura li separa.'
                        : (scala * 6) / (2 * Math.PI) > 2.5
                          ? 'La scala è grande: i dati fanno più di due giri e quelli lontani finiscono accanto.'
                          : 'Cambia la scala e il giro: la sfera resta la stessa, i dati vi si avvolgono in modo diverso.'
            };
        },
        riparti() {
            ({ scala, giro } = conf);
            cs.scrivi(scala);
            cg.scrivi(giro);
        },
        stato: () => ({ dati: conf.dati, scala, giro, giuste: giuste() })
    };
}
