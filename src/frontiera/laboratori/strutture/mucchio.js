/** Un mucchio con il minimo in cima: la stessa lista vista come fila di posti e come albero, mentre un elemento sale o scende. */
import { mucchio } from '../../algoritmi.js';
import { sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Mucchio: inserimento ed estrazione del minimo';
export const predefiniti = { mosse: [9, 5, 7, 2, 8, 3, 'togli'], passo: 0 };

export function apri(q) {
    const { conf } = q;
    let passi = mucchio(conf.mosse);
    const P = q.passi({ ritmo: 1000, nome: 'Confronti e scambi' }),
        parti = () => {
            passi = mucchio(conf.mosse);
            P.nuovi(passi.length, Math.min(conf.passo, passi.length - 1));
        };
    parti();
    function frase(p) {
        if (p.fine && !p.v.length) return 'Il mucchio è vuoto.';
        if (p.fine)
            return p.mossa === 'togli'
                ? 'Il mucchio è di nuovo in regola: in cima sta il più piccolo di quelli rimasti.'
                : 'Ogni padre è al più quanto i suoi figli: il mucchio è in regola.';
        if ('fuori' in p) return `Esce ${p.fuori}, il minimo. L’ultimo elemento prende il suo posto e dovrà scendere.`;
        if (!p.guarda) return `Entra ${p.mossa}, in fondo alla lista. Se è più piccolo del padre dovrà salire.`;
        const [a, b] = p.guarda.map(k => p.v[k]);
        return p.scambia
            ? `Il padre ${a} supera il figlio ${b}: si scambiano.`
            : `Il padre ${a} e il figlio ${b} sono già in ordine: ci si ferma.`;
    }
    return {
        disegna() {
            const p = passi[P.i],
                n = p.v.length,
                piano = k => Math.floor(Math.log2(k + 1)),
                // le misure vengono dal mucchio più pieno: il disegno resta fermo mentre gli elementi entrano ed escono
                pieno = Math.max(1, ...passi.map(x => x.v.length)),
                X = k => {
                    const q = 2 ** piano(k);
                    return ((k + 1 - q + 0.5) / q) * (LARGO - 20) + 10;
                },
                Y = k => 28 + piano(k) * 56,
                classe = k => (p.guarda?.includes(k) ? (p.scambia ? 'girato' : 'trovato') : p.qui === k ? 'nuovo' : ''),
                sotto = Y(pieno - 1) + 38,
                c = Math.min(46, (LARGO - 20) / pieno),
                x0 = (LARGO - c * pieno) / 2;
            q.conti([
                ['elementi', String(n)],
                ['piani', String(n ? piano(n - 1) + 1 : 0)],
                [
                    'usciti finora',
                    passi
                        .slice(0, P.i + 1)
                        .flatMap(x => ('fuori' in x ? [x.fuori] : []))
                        .join(', ') || 'nessuno'
                ]
            ]);
            return {
                figura: [
                    p.v.map(
                        (_, k) =>
                            k > 0 &&
                            sv('line', {
                                x1: X((k - 1) >> 1),
                                y1: Y((k - 1) >> 1),
                                x2: X(k),
                                y2: Y(k),
                                class: 'ramo-albero'
                            })
                    ),
                    p.v.map((x, k) =>
                        sv(
                            'g',
                            { class: `nodo-albero ${classe(k)}` },
                            sv('circle', { cx: X(k), cy: Y(k), r: 19 }),
                            sv('text', { x: X(k), y: Y(k) + 6 }, x)
                        )
                    ),
                    p.v.map((x, k) =>
                        sv(
                            'g',
                            { class: `cella-fila ${classe(k)}` },
                            sv('rect', { x: x0 + k * c + 1, y: sotto, width: c - 2, height: 32, rx: 5 }),
                            sv('text', { x: x0 + (k + 0.5) * c, y: sotto + 22 }, x),
                            sv('text', { x: x0 + (k + 0.5) * c, y: sotto + 50, class: 'indice' }, k)
                        )
                    )
                ],
                alto: sotto + 62,
                bene: Boolean(p.fine),
                frase: frase(p)
            };
        },
        riparti: parti,
        stato: () => ({ passo: P.i, quanti: passi.length, v: passi[P.i].v })
    };
}
