/** I simboli delle porte e i fili ad angolo retto. Una porta ha il centro in (0, 0), gli ingressi a sinistra, l'uscita a
 * destra. */
import { sv } from '../comune.js';

const E = 'M-22 -16H0A16 16 0 0 1 0 16H-22Z',
    O = 'M-23 -16Q-13 0 -23 16Q6 16 21 0Q6 -16 -23 -16Z',
    FORME = {
        e: [E, 16],
        none: [E, 16, true],
        o: [O, 21],
        ne: [O, 21, true],
        oppure: [O, 21, false, 'M-29 -16Q-19 0 -29 16'],
        non: ['M-15 -13L13 0L-15 13Z', 13, true]
    };
/** Dove esce il segnale, contando il pallino della negazione. */
export const uscitaDi = tipo => FORME[tipo][1] + (FORME[tipo][2] ? 9 : 0);
export function simbolo(tipo, x, y, acceso) {
    const [forma, fine, negata, arco] = FORME[tipo];
    return sv(
        'g',
        { class: `porta ${acceso ? 'vero' : ''}`, transform: `translate(${x} ${y})` },
        sv('path', { d: forma }),
        arco && sv('path', { d: arco, class: 'arco-porta' }),
        negata && sv('circle', { cx: fine + 4.5, cy: 0, r: 4 })
    );
}
/** Un filo che va in orizzontale, scende o sale in `piega`, e arriva in orizzontale. */
export const filo = ([x1, y1], [x2, y2], piega, acceso) =>
    sv('path', { d: `M${x1} ${y1}H${piega}V${y2}H${x2}`, class: `filo ${acceso ? 'vero' : ''}` });
export const nodo = (x, y, acceso) => sv('circle', { cx: x, cy: y, r: 3.4, class: `giunto ${acceso ? 'vero' : ''}` });
