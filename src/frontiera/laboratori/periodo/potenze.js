/** Le potenze di un numero, in resti: prima o poi si ripetono. Dal passo con cui si ripetono, quando è pari, escono i
 * fattori con due massimi comuni divisori. */
import { basiBuone, daPeriodo, eleva } from '../../quantistica.js';
import { mcd } from '../../discreta.js';
import { scelta, sv } from '../comune.js';
import { Piano } from '../piano.js';
import { assi, pallino, percento } from '../punti.js';

export const titolo = 'Periodo: potenze che si ripetono';
export const predefiniti = { n: 15, base: 7 };
const NUMERI = [15, 21, 33, 35, 39, 51, 55, 77, 91];

export function apri(q) {
    const { conf } = q;
    let { n, base } = conf;
    const cb = q.corsa('base a', base, {
            min: 2,
            max: 90,
            al: v => {
                base = Math.min(v, n - 1);
                cb.scrivi(base);
            }
        }),
        menu = scelta(
            'Numero da scomporre',
            NUMERI.map(v => [v, String(v)]),
            n,
            v => {
                n = Number(v);
                base = Math.min(base, n - 1);
                cb.scrivi(base);
                q.mostra();
            }
        );
    q.aggiungi(menu);
    return {
        disegna() {
            const E = daPeriodo(n, base),
                quanti = E.r ? Math.max(12, Math.min(48, 3 * E.r)) : 12,
                punti = Array.from({ length: quanti + 1 }, (_, x) => [x, eleva(base, x, n)]),
                F = new Piano([0, quanti], [0, n], { alto: 30, basso: 236, sinistra: 40, destra: 444 }),
                buone = basiBuone(n);
            q.conti([
                ['periodo', E.r ? String(E.r) : `a e ${n} hanno in comune ${E.comune}`],
                ['a alla metà del periodo', E.meta ? String(E.meta) : 'non serve'],
                ['fattori', E.fattori ? `${E.fattori[0]} e ${E.fattori[1]}` : 'questa base fallisce'],
                ['basi che funzionano', `${buone.buone} su ${buone.tutte}, il ${percento(buone.quota, 0)}`]
            ]);
            return {
                figura: [
                    sv('text', { x: 14, y: 18, class: 'tacca sinistra' }, `resto di ${base} elevato a x, diviso ${n}`),
                    ...(E.r
                        ? Array.from({ length: Math.floor(quanti / E.r) + 1 }, (_, k) =>
                              F.verticale(k * E.r, 'limite-q vera')
                          )
                        : []),
                    F.spezzata(punti, 'spezzata uno'),
                    ...punti.map(([x, y]) =>
                        pallino({ x: F.X(x), y: F.Y(y), r: quanti > 30 ? 2.8 : 4 }, y === 1 ? 'due' : 'uno')
                    ),
                    ...assi(F, { segni: E.r ? [0, E.r, 2 * E.r].filter(v => v <= quanti) : [0, 6, 12] }),
                    sv('text', { x: 34, y: F.Y(1) + 4, class: 'tacca destra' }, '1'),
                    sv('text', { x: 34, y: F.Y(n) + 10, class: 'tacca destra' }, String(n))
                ],
                alto: 266,
                bene: Boolean(E.fattori),
                frase:
                    E.motivo === 'comune'
                        ? `Colpo di fortuna: ${base} e ${n} hanno già un divisore in comune, ${E.comune}. Il periodo non serve.`
                        : E.motivo === 'dispari'
                          ? `Il periodo è ${E.r}, dispari: non si può dividere a metà, e si cambia base.`
                          : E.motivo === 'menouno'
                            ? `A metà periodo si trova ${n - 1}, cioè −1: i due divisori sono 1 e ${n}, e si cambia base.`
                            : `A metà periodo si trova ${E.meta}: i divisori comuni di ${n} con ${E.meta - 1} e ${E.meta + 1} sono i fattori.`
            };
        },
        riparti() {
            ({ n, base } = conf);
            cb.scrivi(base);
            menu.querySelector('select').value = String(n);
        },
        stato: () => ({ n, base, primi: mcd(base, n) === 1, ...daPeriodo(n, base) })
    };
}
