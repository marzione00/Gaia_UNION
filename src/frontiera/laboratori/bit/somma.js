/** Due file di bit sommate in colonna, con i riporti e le due letture del risultato. */
import { conSegno, senzaSegno, somma } from '../../sistemi.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';
import { fila, misure, ribalta, tocco } from './fila.js';

export const titolo = 'Addizione binaria: riporti e interpretazione';
export const predefiniti = { a: '01100100', b: '00110010' };
const RIGHE = [44, 100, 176];

export function apri(q) {
    const { conf } = q;
    let { a, b } = conf;
    function disegna() {
        const s = somma(a, b),
            { X, lato } = misure(a.length),
            meno = v => String(v).replace('-', '−'),
            secondo = v => (v < 0 ? `(${meno(v)})` : v),
            [p, r] = [senzaSegno(a) + senzaSegno(b), conSegno(a) + conSegno(b)];
        q.conti([
            ['senza segno', `${senzaSegno(a)} + ${senzaSegno(b)} = ${p}, si legge ${senzaSegno(s.bit)}`],
            [
                'con il segno',
                `${meno(conSegno(a))} + ${secondo(conSegno(b))} = ${meno(r)}, si legge ${meno(conSegno(s.bit))}`
            ]
        ]);
        return {
            figura: [
                s.riporti.map((x, k) => x > 0 && sv('text', { x: X(k) + lato / 2, y: 32, class: 'riporto-bit' }, '1')),
                s.riporto && sv('text', { x: X(0) - 9, y: 32, class: 'riporto-bit fuori' }, '1'),
                fila(a, RIGHE[0], { tinta: () => 'tinta-0' }),
                fila(b, RIGHE[1], { tinta: () => 'tinta-1' }),
                sv('line', { x1: X(0), y1: 160, x2: LARGO - X(0), y2: 160, class: 'riga-somma' }),
                fila(s.bit, RIGHE[2], { tinta: () => 'tinta-2' })
            ],
            bene: !s.riporto && !s.traboccamento,
            frase:
                s.riporto && s.traboccamento
                    ? 'Tutte e due le letture sbagliano: il risultato vero sta fuori dall’intervallo in entrambi i casi.'
                    : s.riporto
                      ? 'Un riporto esce a sinistra e si perde: senza segno il risultato è sbagliato, con il segno è giusto.'
                      : s.traboccamento
                        ? 'Due numeri dello stesso segno danno il segno opposto: con il segno il risultato è sbagliato, senza segno è giusto.'
                        : 'Il risultato è giusto in entrambe le letture. La macchina ha fatto una somma sola.',
            toccato: tocco(a.length, RIGHE.slice(0, 2))
        };
    }
    return {
        disegna,
        riparti: () => ({ a, b } = conf),
        tocca([riga, k]) {
            if (riga) b = ribalta(b, k);
            else a = ribalta(a, k);
        },
        stato: () => ({ a, b, ...somma(a, b) })
    };
}
