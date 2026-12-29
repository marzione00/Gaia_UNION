/** Un numero in virgola mobile: segno, esponente, frazione, e il suo posto fra gli altri numeri del formato. */
import { arrotonda, FORMATI, griglia, virgola } from '../../sistemi.js';
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';
import { fila, ribalta, tocco } from './fila.js';

export const titolo = 'Virgola mobile: segno, esponente, frazione';
export const predefiniti = { formato: 'mini', numero: 2.5, bit: undefined, fino: 4 };
const Y = 50;

export function apri(q) {
    const { conf } = q;
    const parti = () => conf.bit || arrotonda(conf.numero, FORMATI[conf.formato]);
    let bit = parti();
    function disegna() {
        const F = FORMATI[conf.formato],
            v = virgola(bit, F),
            parte = k => (k === 0 ? 4 : k <= F.esponente ? 1 : 0),
            finito = Number.isFinite(v.valore),
            su = String(v.esponente).replace('-', '−');
        const X = x => 24 + (x / conf.fino) * (LARGO - 48),
            piccolo = conf.formato === 'mini',
            vicini = piccolo ? griglia(F).filter(x => x <= conf.fino) : [];
        q.conti([
            ['segno', v.segno < 0 ? 'meno' : 'più'],
            ['esponente', finito ? `${v.E || 1} − ${v.spostamento} = ${su}` : 'tutti uno'],
            ['cifre', finito ? `${v.uno},${bit.slice(1 + F.esponente)} in base due` : 'nessuna'],
            ['valore', finito ? numero(v.valore, 9) : v.tipo === 'nan' ? 'NaN' : (v.segno < 0 ? '−' : '') + '∞']
        ]);
        const a = Math.abs(v.valore);
        return {
            figura: [
                fila(bit, Y, { tinta: k => `tinta-${parte(k)}` }),
                [
                    ['segno', 0, 1, 4],
                    ['esponente', 1, F.esponente, 1],
                    ['frazione', 1 + F.esponente, F.frazione, 0]
                ].map(([nome, da, quanti, t]) => {
                    const lato = Math.min(46, (LARGO - 24) / bit.length),
                        x = (LARGO - lato * bit.length) / 2 + lato * da;
                    return sv(
                        'text',
                        { x: x + (lato * quanti) / 2, y: 40, class: `sopra tinta-${t} ${da ? '' : 'stretto'}` },
                        nome
                    );
                }),
                piccolo && [
                    sv('line', { x1: X(0), y1: 190, x2: X(conf.fino), y2: 190, class: 'asse' }),
                    vicini.map(x => sv('line', { x1: X(x), y1: 182, x2: X(x), y2: 198, class: 'fine tacchetta' })),
                    Array.from({ length: conf.fino + 1 }, (_, x) =>
                        sv('text', { x: X(x), y: 218, class: 'tacca' }, String(x))
                    ),
                    finito && a <= conf.fino && sv('circle', { cx: X(a), cy: 190, r: 6.5, class: 'punto forte' }),
                    sv('text', { x: LARGO / 2, y: 246, class: 'tacca' }, 'tutti i numeri del formato, senza il segno')
                ]
            ],
            bene: false,
            // la riga dei numeri si disegna soltanto per il formato piccolo
            alto: piccolo ? 258 : 98,
            frase: !finito
                ? v.tipo === 'nan'
                    ? 'Esponente tutto acceso e frazione diversa da zero: è il segnale «nessun numero».'
                    : 'Esponente tutto acceso e frazione nulla: è l’infinito, ciò che resta quando il numero è troppo grande.'
                : v.tipo === 'normale'
                  ? 'L’uno davanti alla virgola è sottinteso: un bit guadagnato. L’esponente sposta la virgola.'
                  : v.tipo === 'zero'
                    ? 'Tutto spento: è lo zero.'
                    : 'Esponente tutto spento: l’uno sottinteso sparisce, e i numeri scendono verso lo zero a passi uguali.',
            toccato: tocco(bit.length, [Y])
        };
    }
    return {
        disegna,
        riparti: () => (bit = parti()),
        tocca: ([, k]) => (bit = ribalta(bit, k)),
        stato: () => ({ bit, ...virgola(bit, FORMATI[conf.formato]) })
    };
}
