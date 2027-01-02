/** Una cifra scritta a mano rifatta con poche componenti: la cifra media più qualche ritocco, ciascuno con la sua dose. */
import { componenti, punteggiIn, ricostruisci } from '../../apprendimento.js';
import { IMPARATE, NUOVE } from '../../apprendimento/cifre.js';
import { numero } from '../../calcolo.js';
import { media, somma } from '../../statistica.js';
import { sv } from '../comune.js';
import { quadretti } from '../classifica/cifre.js';
import { Piano } from '../piano.js';
import { altezze, assi, pallino, percento } from '../punti.js';

export const titolo = 'Ricostruzione di una cifra da poche componenti';
export const predefiniti = { quale: 0, tenute: 5, massimo: 40 };

let pronto = null;
/** Le componenti delle trecento cifre viste, trovate una volta sola. */
export const modello = () => (pronto ??= componenti(IMPARATE.map(c => c.toni)));
/** Una componente è una figura con il segno: chiaro dove aggiunge, rosso dove toglie. */
const conSegno = (asse, x, y, lato) => {
    const forte = Math.max(...asse.map(Math.abs));
    return asse.map((v, i) =>
        sv('rect', {
            x: x + (i % 8) * lato,
            y: y + Math.floor(i / 8) * lato,
            width: lato + 0.2,
            height: lato + 0.2,
            class: v > 0 ? 'tono' : 'tono meno',
            'fill-opacity': (Math.abs(v) / forte).toFixed(3)
        })
    );
};

export function apri(q) {
    const { conf } = q;
    let { quale, tenute } = conf;
    const M = modello(),
        punteggi = NUOVE.map(c => punteggiIn(M, c.toni)),
        quota = k => somma(M.quote.slice(0, k)),
        errore = i => media(ricostruisci(M, punteggi[i], tenute).map((v, j) => (v - NUOVE[i].toni[j]) ** 2));
    q.corsa('componenti tenute', tenute, { min: 0, max: conf.massimo, al: v => (tenute = v) });
    const cq = q.corsa('quale cifra', quale, {
        min: 0,
        max: NUOVE.length - 1,
        scritto: v => String(v + 1),
        al: v => (quale = v)
    });
    return {
        disegna() {
            const c = NUOVE[quale],
                rifatta = ricostruisci(M, punteggi[quale], tenute),
                foglio = (x, nome, toni) => [
                    sv('text', { x: x + 64, y: 16, class: 'tacca' }, nome),
                    sv('rect', { x, y: 24, width: 128, height: 128, class: 'foglio-cifra' }),
                    ...quadretti(toni, x, 24, 16)
                ],
                G = new Piano([0, conf.massimo], [0, 1], { alto: 268, basso: 372, sinistra: 40, destra: 448 });
            q.conti([
                ['numeri da scrivere per questa cifra', `${tenute} al posto di 64`],
                ['quota di varianza tenuta', percento(quota(tenute))],
                ['errore medio per quadretto, al quadrato', numero(errore(quale), 2)],
                [
                    'le prime dosi',
                    tenute
                        ? punteggi[quale]
                              .slice(0, Math.min(4, tenute))
                              .map(v => numero(v, 1))
                              .join('; ')
                        : 'nessuna'
                ]
            ]);
            return {
                figura: [
                    ...foglio(12, 'cifra media', M.medie),
                    ...foglio(166, `rifatta con ${tenute}`, rifatta),
                    ...foglio(320, 'originale', c.toni),
                    sv('text', { x: 12, y: 176, class: 'tacca sinistra' }, 'i primi otto ritocchi'),
                    ...M.assi.slice(0, 8).flatMap((asse, k) => [
                        sv('rect', {
                            x: 12 + k * 55.6,
                            y: 184,
                            width: 48,
                            height: 48,
                            class: 'foglio-cifra' + (k < tenute ? ' usato' : '')
                        }),
                        ...conSegno(asse, 12 + k * 55.6, 184, 6)
                    ]),
                    sv('text', { x: 40, y: 258, class: 'tacca sinistra' }, 'quota di varianza tenuta'),
                    ...altezze(G, 3),
                    ...assi(G, { segni: [0, 10, 20, 30, 40].filter(v => v <= conf.massimo) }),
                    G.spezzata(
                        Array.from({ length: conf.massimo + 1 }, (_, k) => [k, quota(k)]),
                        'spezzata tre'
                    ),
                    G.verticale(tenute, 'livella'),
                    pallino({ x: G.X(tenute), y: G.Y(quota(tenute)), r: 5 }, 'tre')
                ],
                alto: 396,
                bene: quota(tenute) > 0.9,
                frase: !tenute
                    ? 'Senza ritocchi ogni cifra è uguale alla cifra media, una macchia che le somiglia tutte un poco.'
                    : quota(tenute) > 0.9
                      ? `Con ${tenute} numeri su 64 resta più del 90% della varianza: chi guarda riconosce la cifra.`
                      : `Con ${tenute} ${tenute === 1 ? 'ritocco' : 'ritocchi'} la figura prende forma: alza il cursore finché diresti che cifra è.`
            };
        },
        riparti() {
            ({ quale, tenute } = conf);
            cq.scrivi(quale);
        },
        stato: () => ({ quale, tenute, quota: quota(tenute), errore: errore(quale) })
    };
}
