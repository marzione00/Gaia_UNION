/** Un rumore visto da fuori: ogni stato si sposta, e la sfera intera diventa una palla schiacciata. La forma dice che cosa si
 * perde e che cosa resta. */
import { numero } from '../../calcolo.js';
import { fedeltaMedia, passaPer, ripeti, RUMORI, sulBordo } from '../../quantistica.js';
import { sv } from '../comune.js';
import { percento } from '../punti.js';
import { Sezione } from './sezione.js';

export const titolo = 'Canali quantistici: deformazione della sfera';
export const predefiniti = { rumore: 'scambio', p: 0.1, volte: 1, stato: 60 };
const S = new Sezione(136, 160, 106),
    FRASI = {
        scambio: 'Lo scambio fra 0 e 1 schiaccia la palla verso l’asse orizzontale: |+⟩ e |−⟩ passano indenni.',
        segno: 'Il rovescio del segno schiaccia la palla verso l’asse verticale: 0 e 1 passano, l’accordo fra loro svanisce.',
        perdita: 'Chi perde lo stato rimpicciolisce tutto allo stesso modo, verso il centro.',
        caduta: 'Chi perde energia scivola verso |0⟩: è il solo di questi rumori che può rendere lo stato più certo.'
    };

export function apri(q) {
    const { conf } = q;
    let { p, volte, stato } = conf;
    const cp = q.corsa('probabilità del guasto', p, {
            min: 0,
            max: 1,
            passo: 0.01,
            scritto: v => percento(v, 0),
            al: v => (p = v)
        }),
        cv = q.corsa('volte di fila', volte, { min: 1, max: 20, al: v => (volte = v) }),
        cs = q.corsa('stato di partenza, gradi dalla verticale', stato, {
            min: 0,
            max: 355,
            passo: 5,
            scritto: v => `${numero(v, 0)}°`,
            al: v => (stato = v)
        }),
        /** Il rumore ripetuto è ancora un rumore: lo si legge dalle immagini del centro e dei tre assi. */
        intero = () => {
            const R = RUMORI[conf.rumore](p),
                t = ripeti(R, [0, 0, 0], volte),
                k = [0, 1, 2].map(
                    i =>
                        ripeti(
                            R,
                            [0, 1, 2].map(j => +(i === j)),
                            volte
                        )[i] - t[i]
                );
            return { k, t };
        };
    return {
        disegna() {
            const R = intero(),
                v = sulBordo(stato),
                w = passaPer(R, v);
            q.conti([
                ['quanto resta, in orizzontale', numero(R.k[0], 3)],
                ['quanto resta, in verticale', numero(R.k[2], 3)],
                ['fedeltà media', percento(fedeltaMedia(R))],
                ['lunghezza della freccia', numero(Math.hypot(...w), 3)]
            ]);
            return {
                figura: [
                    ...S.fondo(),
                    S.ellisse(R, 'ellisse-q'),
                    S.freccia(v, 'ombra'),
                    S.freccia(w, 'totale'),
                    S.pallino(w, 'due', 5),
                    sv('text', { x: 292, y: 30, class: 'tacca sinistra' }, 'da dove parte lo stato'),
                    sv('line', { x1: 292, y1: 42, x2: 340, y2: 42, class: 'lancetta-q ombra' }),
                    sv('text', { x: 292, y: 76, class: 'tacca sinistra nome-due' }, 'dove arriva'),
                    sv('line', { x1: 292, y1: 88, x2: 340, y2: 88, class: 'lancetta-q due' }),
                    sv('text', { x: 292, y: 122, class: 'tacca sinistra nome-tre' }, 'dove arriva la sfera'),
                    sv('rect', { x: 292, y: 132, width: 48, height: 12, rx: 6, class: 'ellisse-q' })
                ],
                alto: 298,
                bene: Math.hypot(...w) > 0.999 && p > 0,
                frase: p === 0 ? 'Nessun guasto: la palla resta com’è.' : FRASI[conf.rumore]
            };
        },
        riparti() {
            ({ p, volte, stato } = conf);
            cp.scrivi(p);
            cv.scrivi(volte);
            cs.scrivi(stato);
        },
        stato: () => ({ rumore: conf.rumore, p, volte, stato, resta: intero() })
    };
}
