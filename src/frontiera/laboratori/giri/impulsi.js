/** Un mezzo giro dato con una spinta un poco sbagliata: in un colpo solo l'errore resta, in tre colpi la strada si corregge
 * da sola. A destra la probabilità di fallire, per ogni errore della spinta. */
import { numero } from '../../calcolo.js';
import { COLPI, impulsi, manca, porta, strada } from '../../quantistica.js';
import { sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento, quote } from '../punti.js';
import { Palla } from './palla.js';

export const titolo = 'Impulsi composti: compensazione dell’errore';
export const predefiniti = { errore: 10 };
const LIMITE = 30;

export function apri(q) {
    const { conf } = q;
    let errore = conf.errore;
    const ce = q.corsa('errore della spinta', errore, {
        min: -LIMITE,
        max: LIMITE,
        passo: 1,
        scritto: v => `${v > 0 ? '+' : ''}${numero(v, 0)}%`,
        al: v => (errore = v)
    });
    /** Le strade di una fila di impulsi a partire da |0⟩, una dopo l'altra, e il punto d'arrivo. */
    const percorso = fila => {
        let qui = [0, 0, 1];
        const vie = impulsi(fila, errore / 100).map(g => {
            const v = strada(g, qui);
            qui = porta(g, qui);
            return v;
        });
        return { vie, qui };
    };
    return {
        disegna() {
            const S = new Palla(112, 146, 88),
                [uno, tre] = [COLPI.uno, COLPI.tre].map(percorso),
                [pu, pt] = [COLPI.uno, COLPI.tre].map(f => manca(f, errore / 100)),
                F = new Piano([-LIMITE, LIMITE], [0, 0.22], { alto: 52, basso: 238, sinistra: 276, destra: 438 }),
                curva = fila =>
                    Array.from({ length: 61 }, (_, k) => [k - LIMITE, manca(fila, (k - LIMITE) / 100)]).filter(
                        ([, y]) => y <= 0.22
                    );
            q.conti([
                ['un colpo: il qubit resta in 0', percento(pu, 2)],
                ['tre colpi: il qubit resta in 0', percento(pt, 3)],
                ['angolo di ogni mezzo giro', `${numero(180 * (1 + errore / 100), 1)}°`]
            ]);
            return {
                figura: [
                    ...S.fondo(),
                    ...uno.vie.map(v => S.via(v, 'traccia-giro')),
                    ...tre.vie.map(v => S.via(v, 'traccia-giro seconda')),
                    S.pallino(uno.qui, 'punta-q uno', 5.5),
                    S.pallino(tre.qui, 'punta-q due', 5.5),
                    sv('text', { x: 276, y: 20, class: 'tacca sinistra nome-uno' }, 'un colpo'),
                    sv('text', { x: 350, y: 20, class: 'tacca sinistra nome-due' }, 'tre colpi'),
                    sv('text', { x: 276, y: 40, class: 'tacca sinistra' }, 'probabilità di fallire'),
                    ...quote(F, [0, 0.1, 0.2], v => percento(v, 0)),
                    F.spezzata(curva(COLPI.uno), 'spezzata uno'),
                    F.spezzata(curva(COLPI.tre), 'spezzata due'),
                    ...assi(F, { segni: [-30, 0, 30], scrivi: v => `${numero(v, 0)}%` }),
                    ...[
                        [pu, 'uno'],
                        [pt, 'due']
                    ].map(([p, c]) => pallino({ x: F.X(errore), y: F.Y(p), r: 5 }, c))
                ],
                alto: 272,
                bene: errore !== 0 && pt < pu / 20,
                frase: !errore
                    ? 'Con la spinta esatta le due strade arrivano entrambe in |1⟩.'
                    : pt < pu / 20
                      ? 'I tre colpi arrivano quasi in fondo: il secondo colpo rovescia l’errore del primo.'
                      : 'Con una spinta così sbagliata anche i tre colpi si allontanano.'
            };
        },
        riparti() {
            errore = conf.errore;
            ce.scrivi(errore);
        },
        stato: () => ({ errore, uno: manca(COLPI.uno, errore / 100), tre: manca(COLPI.tre, errore / 100) })
    };
}
