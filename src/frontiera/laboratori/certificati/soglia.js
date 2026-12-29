/** Formule a caso con tre letterali per clausola: finché le clausole sono poche si soddisfano quasi sempre, oltre una soglia
 * quasi mai, e lì in mezzo la ricerca fatica di più. */
import { numero } from '../../calcolo.js';
import { soglia } from '../../teorica.js';
import { el, pulsante, sv } from '../comune.js';
import { LARGO, Piano } from '../piano.js';

export const titolo = 'Formule 3-SAT casuali: soglia di soddisfacibilità';
export const predefiniti = { variabili: 20, prove: 40, rapporto: 4.3 };
const RAPPORTI = [1, 2, 3, 3.5, 4, 4.3, 4.6, 5, 5.5, 6, 7, 8];

export function apri(q) {
    const { conf } = q;
    let { variabili, rapporto } = conf,
        seme = 1,
        dati;
    const misura = () => (dati = soglia({ variabili, rapporti: RAPPORTI, prove: conf.prove, seme })),
        grandi = q.corsa('variabili', variabili, {
            min: 8,
            max: 30,
            al: v => {
                variabili = v;
                misura();
            }
        }),
        quale = q.corsa('clausole per variabile', RAPPORTI.indexOf(rapporto), {
            min: 0,
            max: RAPPORTI.length - 1,
            scritto: () => numero(rapporto),
            al: k => (rapporto = RAPPORTI[k])
        });
    q.aggiungi(
        el(
            'div',
            { class: 'lab-riga' },
            pulsante('Altre formule', () => {
                seme += 100000;
                misura();
                q.mostra();
            })
        )
    );
    misura();
    return {
        disegna() {
            const P = new Piano([0.5, 8.5], [0, 1], { sinistra: 48, destra: LARGO - 14, basso: 262 }),
                massimo = Math.max(...dati.map(d => d.vicoli), 1),
                ora = dati[RAPPORTI.indexOf(rapporto)],
                percento = `${numero(100 * ora.quota, 0)}%`;
            q.conti([
                ['clausole', String(Math.round(rapporto * variabili))],
                ['formule con soluzione', percento],
                ['vicoli ciechi in media', numero(ora.vicoli, 1)]
            ]);
            return {
                figura: [
                    [1, 2, 3, 4, 5, 6, 7, 8].map(x => [
                        P.verticale(x, 'fine'),
                        sv('text', { x: P.X(x), y: P.basso + 16, class: 'tacca' }, String(x))
                    ]),
                    [0, 0.5, 1].map(y => [
                        P.orizzontale(y, 'fine'),
                        sv('text', { x: P.sinistra - 6, y: P.Y(y) + 4, class: 'tacca destra' }, `${100 * y}%`)
                    ]),
                    dati.map(d =>
                        sv('rect', {
                            x: P.X(d.r) - 9,
                            y: P.Y((0.92 * d.vicoli) / massimo),
                            width: 18,
                            height: P.basso - P.Y((0.92 * d.vicoli) / massimo),
                            class: `colonna-soglia ${d === ora ? 'qui' : ''}`
                        })
                    ),
                    P.spezzata(
                        dati.map(d => [d.r, d.quota]),
                        'curva-soglia'
                    ),
                    dati.map(d =>
                        sv('circle', { cx: P.X(d.r), cy: P.Y(d.quota), r: d === ora ? 6.5 : 4, class: 'punto-soglia' })
                    ),
                    sv('text', { x: P.destra, y: P.basso + 32, class: 'tacca destra' }, 'clausole per variabile')
                ],
                alto: 302,
                bene: false,
                frase: `La linea dice quante formule hanno soluzione, qui il ${percento}. Le colonne dicono quante volte la ricerca finisce in un vicolo cieco: ${numero(ora.vicoli, 1)} in media.`
            };
        },
        riparti() {
            ({ variabili, rapporto } = conf);
            seme = 1;
            grandi.scrivi(variabili);
            quale.scrivi(RAPPORTI.indexOf(rapporto));
            misura();
        },
        stato: () => ({ variabili, rapporto, dati })
    };
}
