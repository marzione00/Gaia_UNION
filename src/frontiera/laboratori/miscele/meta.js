/** Metà di una coppia. Ada tiene un qubit, Bruno l'altro: Bruno sceglie come misurare e così sceglie la ricetta con cui arriva
 * lo stato di Ada. Il punto di Ada, da solo, resta dov'è. */
import { numero } from '../../calcolo.js';
import { entropiaDi, metaDi, ricettaLontana } from '../../quantistica.js';
import { sv } from '../comune.js';
import { percento } from '../punti.js';
import { Sezione } from './sezione.js';

export const titolo = 'Stato ridotto di una coppia di Bell';
export const predefiniti = { legame: 90, misura: 0 };
const S = new Sezione(136, 160, 106);

export function apri(q) {
    const { conf } = q;
    let { legame, misura } = conf;
    const cl = q.corsa('quanto i due qubit sono legati', legame, {
            min: 0,
            max: 90,
            passo: 5,
            scritto: v => percento(Math.sin((v * Math.PI) / 180), 0),
            al: v => (legame = v)
        }),
        cm = q.corsa('direzione scelta da Bruno', misura, {
            min: 0,
            max: 180,
            passo: 5,
            scritto: v => `${numero(v, 0)}°`,
            al: v => (misura = v)
        }),
        stato = () => {
            const t = (legame * Math.PI) / 360;
            return [Math.cos(t), 0, 0, Math.sin(t)];
        };
    return {
        disegna() {
            const s = stato(),
                r = metaDi(s),
                R = ricettaLontana(s, misura);
            q.conti([
                ['Ada legge 0', percento((1 + r[2]) / 2)],
                ['Ada legge +', percento((1 + r[0]) / 2)],
                ['entropia della sua metà', `${numero(entropiaDi(r), 3)} bit`]
            ]);
            return {
                figura: [
                    ...S.fondo(),
                    S.tratto(R[0][1], R[1][1], 'asse-misura'),
                    ...R.map(([quota, v], k) => (quota > 1e-6 ? S.freccia(v, k ? 'totale' : '') : null)),
                    S.pallino(r, 'tre', 7),
                    sv('text', { x: 286, y: 30, class: 'tacca sinistra' }, 'Bruno legge'),
                    ...R.flatMap(([quota], k) => [
                        sv(
                            'text',
                            { x: 286, y: 62 + 58 * k, class: `tacca sinistra nome-${k ? 'due' : 'uno'}` },
                            k ? '−, Ada ha la gialla' : '+, Ada ha l’azzurra'
                        ),
                        sv('rect', { x: 286, y: 70 + 58 * k, width: 110, height: 16, rx: 3, class: 'corsia-q' }),
                        quota > 1e-4
                            ? sv('rect', {
                                  x: 286,
                                  y: 70 + 58 * k,
                                  width: 110 * quota,
                                  height: 16,
                                  rx: 3,
                                  class: `barra-q ${k ? 'uno' : 'zero'}`
                              })
                            : null,
                        sv('text', { x: 402, y: 83 + 58 * k, class: 'tacca sinistra' }, percento(quota, 0))
                    ]),
                    sv('text', { x: 286, y: 196, class: 'tacca sinistra nome-tre' }, 'ciò che Ada sa da sola'),
                    sv('text', { x: 286, y: 214, class: 'tacca sinistra' }, 'finché Bruno tace')
                ],
                alto: 298,
                bene: legame === 90,
                frase:
                    legame === 0
                        ? 'Nessun legame: qualunque cosa faccia Bruno, Ada ha sempre lo stato |0⟩.'
                        : legame === 90
                          ? 'La coppia è in uno stato certo, e ogni sua metà è puro caso. Bruno sceglie solo la ricetta.'
                          : 'Bruno cambia le due frecce, la loro media resta ferma: Ada non può accorgersi di nulla.'
            };
        },
        riparti() {
            ({ legame, misura } = conf);
            cl.scrivi(legame);
            cm.scrivi(misura);
        },
        stato: () => ({ legame, misura, meta: metaDi(stato()) })
    };
}
