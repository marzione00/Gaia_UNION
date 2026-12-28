/** I nove qubit di Shor. Si sceglie un errore, si toccano i qubit, e si leggono otto risposte: sei cercano gli scambi dentro i
 * blocchi, due confrontano i segni dei blocchi. */
import { correggiNove } from '../../quantistica.js';
import { scelta, sv } from '../comune.js';
import { lettera, luce, qubit, vicinoAlDito } from './posti.js';

export const titolo = 'Sindromi: nove qubit contro ogni errore';
export const predefiniti = { x: [], z: [], tipo: 'X' };
/** Tre file di tre qubit, dal numero 8 allo 0. */
const POSTI = Array.from({ length: 9 }, (_, i) => {
    const k = 8 - i;
    return [70 + 78 * (k % 3), 52 + 84 * Math.floor(k / 3)];
});
const lista = quali => Array.from({ length: 9 }, (_, i) => +quali.includes(i));

export function apri(q) {
    const { conf } = q;
    let X = lista(conf.x),
        Z = lista(conf.z),
        { tipo } = conf;
    q.comandi.append(
        scelta(
            'Errore',
            [
                ['X', 'X, scambio'],
                ['Z', 'Z, segno'],
                ['Y', 'Y, tutti e due']
            ],
            tipo,
            v => (tipo = v)
        )
    );
    return {
        disegna() {
            const C = correggiNove(X, Z),
                colpiti = X.filter((v, i) => v || Z[i]).length,
                rimedi = [
                    ...C.colpiti.filter(i => i !== null).map(i => `X su ${i}`),
                    ...(C.blocco === null ? [] : [`Z su ${8 - 3 * C.blocco}`])
                ];
            q.conti([
                ['risposte dentro i blocchi', C.dentro.map(s => s.join('')).join(' ')],
                ['risposte fra i blocchi', C.fuori.join('')],
                ['rimedio', rimedi.length ? rimedi.join(', ') : 'nessuno'],
                ['che cosa resta sul qubit protetto', C.resta || 'nulla']
            ]);
            return {
                figura: [
                    ...[0, 1, 2].map(b =>
                        sv('rect', { x: 38, y: 22 + 84 * b, width: 220, height: 60, rx: 10, class: 'blocco-s' })
                    ),
                    ...C.dentro.flatMap((s, b) => s.map((v, k) => luce([109 + 78 * k, 52 + 84 * b], v))),
                    ...C.fuori.map((v, k) => luce([286, 94 + 84 * k], v, 11)),
                    ...C.fuori.map((_, k) =>
                        sv('path', { d: `M262 ${56 + 84 * k}h24v24m0 28v24h-24`, class: 'filo-s' })
                    ),
                    ...X.flatMap((v, i) =>
                        qubit(POSTI[i], {
                            nome: String(i),
                            errore: lettera(v, Z[i]),
                            rimedio: C.colpiti.includes(i) || (C.blocco !== null && i === 8 - 3 * C.blocco),
                            r: 17
                        })
                    ),
                    luce([326, 40], 0, 8),
                    sv('text', { x: 342, y: 44, class: 'tacca sinistra' }, 'risposta 0'),
                    luce([326, 64], 1, 8),
                    sv('text', { x: 342, y: 68, class: 'tacca sinistra' }, 'risposta 1'),
                    sv('circle', { cx: 326, cy: 88, r: 8, class: 'anello-s' }),
                    sv('text', { x: 342, y: 92, class: 'tacca sinistra' }, 'rimedio')
                ],
                alto: 280,
                toccato: vicinoAlDito(POSTI, 30),
                bene: colpiti > 0 && C.giusto,
                frase:
                    colpiti === 0
                        ? 'Tocca un qubit per colpirlo con l’errore scelto in alto.'
                        : C.giusto
                          ? colpiti === 1
                              ? 'Un errore qualunque su un qubit solo: le otto risposte bastano per rimediare.'
                              : 'Più di un errore, e il rimedio riesce lo stesso: questi colpi cadono in domande diverse o si annullano.'
                          : 'Il rimedio ha chiuso il danno in un errore del qubit protetto: le risposte tacciono, e il dato è cambiato.'
            };
        },
        tocca([i]) {
            if (tipo !== 'Z') X[i] = 1 - X[i];
            if (tipo !== 'X') Z[i] = 1 - Z[i];
        },
        riparti() {
            X = lista(conf.x);
            Z = lista(conf.z);
        },
        stato: () => ({ X: [...X], Z: [...Z], tipo, ...correggiNove(X, Z) })
    };
}
