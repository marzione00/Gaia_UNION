/** Numeri da scegliere perché la somma faccia il totale: controllare una scelta è un attimo, trovarla può voler dire provarle
 * tutte. */
import { sommeGiuste } from '../../teorica.js';
import { el, pulsante, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Somma di sottoinsieme: ricerca e verifica';
export const predefiniti = { numeri: [14, 23, 31, 45, 52, 68, 77, 90], totale: 150, scelti: [] };

export function apri(q) {
    const { conf } = q;
    let scelti,
        cercato = null;
    const parti = () => {
        scelti = [...conf.scelti];
        cercato = null;
    };
    parti();
    q.aggiungi(
        el(
            'div',
            { class: 'lab-riga' },
            pulsante('Svuota', () => {
                scelti = [];
                cercato = null;
                q.mostra();
            }),
            pulsante('Prova tutte le scelte', () => {
                cercato = sommeGiuste(conf.numeri, conf.totale);
                scelti = cercato.giuste[0] ?? [];
                q.mostra();
            })
        )
    );
    return {
        disegna() {
            const { numeri, totale } = conf,
                perRiga = 5,
                c = (LARGO - 20) / perRiga,
                s = scelti.reduce((t, k) => t + numeri[k], 0),
                Y = k => 10 + Math.floor(k / perRiga) * 52,
                base = 10 + Math.ceil(numeri.length / perRiga) * 52 + 14,
                largo = LARGO - 20,
                scala = largo / Math.max(totale * 1.25, s);
            q.conti([
                ['somma', `${s} su ${totale}`],
                [
                    'scelte possibili',
                    `2${'⁰¹²³⁴⁵⁶⁷⁸⁹'[Math.floor(numeri.length / 10)] === '⁰' ? '' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[Math.floor(numeri.length / 10)]}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[numeri.length % 10]} = ${2 ** numeri.length}`
                ],
                ...(cercato ? [['scelte guardate prima di trovarla', String(cercato.guardate)]] : []),
                ...(cercato ? [['scelte giuste in tutto', String(cercato.giuste.length)]] : [])
            ]);
            let da = 10;
            return {
                figura: [
                    numeri.map((v, k) =>
                        sv(
                            'g',
                            { class: `numero-somma ${scelti.includes(k) ? 'preso' : ''}` },
                            sv('rect', { x: 10 + (k % perRiga) * c + 3, y: Y(k), width: c - 6, height: 42, rx: 9 }),
                            sv('text', { x: 10 + ((k % perRiga) + 0.5) * c, y: Y(k) + 27 }, String(v))
                        )
                    ),
                    scelti.map(k => {
                        const w = numeri[k] * scala,
                            r = sv('rect', {
                                x: da,
                                y: base,
                                width: Math.max(1, w - 1.5),
                                height: 22,
                                class: `pezzo-somma ${s > totale ? 'troppo' : ''}`
                            });
                        da += w;
                        return r;
                    }),
                    sv('line', {
                        x1: 10 + totale * scala,
                        y1: base - 8,
                        x2: 10 + totale * scala,
                        y2: base + 30,
                        class: 'meta-somma'
                    }),
                    sv('text', { x: 10 + totale * scala, y: base + 46, class: 'testata' }, String(totale))
                ],
                alto: base + 56,
                bene: s === totale,
                frase:
                    s === totale
                        ? `${scelti.map(k => numeri[k]).join(' + ')} = ${totale}: per crederci basta rifare questa somma.`
                        : cercato && !cercato.giuste.length
                          ? `Provate tutte le ${2 ** numeri.length} scelte: nessuna fa ${totale}. Una prova più corta di questa non la conosce nessuno.`
                          : s > totale
                            ? `La somma è ${s}: troppo, di ${s - totale}. Togli qualcosa.`
                            : scelti.length
                              ? `La somma è ${s}: mancano ${totale - s}.`
                              : `Tocca i numeri per sceglierli: la somma deve fare ${totale}.`,
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento),
                            k = Math.floor((y - 10) / 52) * perRiga + Math.floor((x - 10) / c);
                        return x > 10 && x < LARGO - 10 && y > 10 && k >= 0 && k < numeri.length ? k : null;
                    }
                }
            };
        },
        riparti: parti,
        tocca(k) {
            cercato = null;
            scelti = scelti.includes(k) ? scelti.filter(x => x !== k) : [...scelti, k];
        },
        stato: () => ({ scelti, somma: scelti.reduce((t, k) => t + conf.numeri[k], 0), cercato })
    };
}
