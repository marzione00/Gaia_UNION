/** Una fila di bit disegnata: caselle con 0 o 1, un colore per parte, qualcosa scritto sopra e sotto. */
import { sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

/** Le misure di una fila di `quanti` bit: lato delle caselle e dove comincia. */
export function misure(quanti, largo = LARGO - 24) {
    const lato = Math.min(46, largo / quanti);
    return { lato, x0: (LARGO - lato * quanti) / 2, X: k => (LARGO - lato * quanti) / 2 + lato * k };
}
/** `tinta(k)` dà la classe di ogni casella, `sopra(k)` e `sotto(k)` le scritte. */
export function fila(bit, y, { tinta = () => '', sopra, sotto, classe = '' } = {}) {
    const { lato, X } = misure(bit.length),
        corpo = lato > 34 ? 'grande' : lato > 18 ? '' : 'piccolo';
    return [...bit].map((b, k) =>
        sv(
            'g',
            { class: `bit ${b === '1' ? 'acceso' : ''} ${tinta(k)} ${classe}` },
            sv('rect', { x: X(k) + 1.5, y, width: lato - 3, height: Math.max(28, Math.min(44, lato)), rx: 5 }),
            sv(
                'text',
                { x: X(k) + lato / 2, y: y + Math.max(28, Math.min(44, lato)) / 2 + 6, class: `cifra ${corpo}` },
                b
            ),
            // le scritte più larghe delle caselle si alternano su due righe
            sopra && sv('text', { x: X(k) + lato / 2, y: y - (lato < 34 && k % 2 ? 24 : 8), class: 'sopra' }, sopra(k)),
            sotto &&
                sv(
                    'text',
                    { x: X(k) + lato / 2, y: y + Math.max(28, Math.min(44, lato)) + 17, class: 'sopra' },
                    sotto(k)
                )
        )
    );
}
/** Quale casella è stata toccata: `[riga, posto]`, con le righe date come ordinate del bordo alto. */
export const tocco = (quanti, righe) => ({
    valori(disegno, evento) {
        const [x, y] = toccato(disegno, evento),
            { lato, x0 } = misure(quanti),
            k = Math.floor((x - x0) / lato),
            r = righe.findIndex(a => y >= a - 6 && y <= a + 50);
        return k >= 0 && k < quanti && r >= 0 ? [r, k] : null;
    }
});
export const ribalta = (bit, k) => bit.slice(0, k) + (bit[k] === '1' ? '0' : '1') + bit.slice(k + 1);
