/** Un gioco fra due: chi vuole la formula vera e chi la vuole falsa scelgono i valori a turno. Per sapere chi vince si guarda
 * l'albero intero, ricordando soltanto la strada su cui ci si trova. */
import { leggiFormula, scrivi } from '../../discreta/logica.js';
import { gioco } from '../../teorica.js';
import { el, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Formule con quantificatori: valutazione in poca memoria';
export const predefiniti = {
    formula: '(x | y) & (!x | z) & (y | !z)',
    ordine: [
        ['E', 'x'],
        ['A', 'y'],
        ['E', 'z']
    ],
    passo: 0
};

/** I nodi nell'ordine in cui la visita in profondità conosce la loro risposta, ciascuno con la strada dalla radice. */
function visita(radice) {
    const fatti = [];
    (function scendi(n, strada) {
        (n.rami ?? []).forEach((r, k) => scendi(r, [...strada, k]));
        fatti.push({ n, strada });
    })(radice, []);
    return fatti;
}
export function apri(q) {
    const { conf } = q;
    let G, fatti;
    const P = q.passi({ ritmo: 800, nome: 'Risposte trovate' }),
        scritta = q.aggiungi(el('p', { class: 'lab-clausole' }));
    function parti() {
        G = gioco(conf.formula, conf.ordine);
        fatti = visita(G.radice);
        scritta.textContent = `${conf.ordine.map(([chi, n]) => `${chi === 'E' ? '∃' : '∀'}${n}`).join(' ')}: ${scrivi(leggiFormula(conf.formula))}`;
        P.nuovi(fatti.length + 1, conf.passo ?? 0);
    }
    parti();
    return {
        disegna() {
            const n = conf.ordine.length,
                foglie = 2 ** n,
                noti = new Map(fatti.slice(0, P.i).map(({ strada, n }) => [strada.join(''), n.vince])),
                ora = fatti[P.i - 1],
                attivi = ora ? ora.strada : [],
                X = strada => {
                    const da = strada.reduce((s, b) => 2 * s + b, 0),
                        larga = foglie / 2 ** strada.length;
                    return 14 + ((da + 0.5) * larga * (LARGO - 28)) / foglie;
                },
                Y = l => 26 + l * (212 / n),
                strade = Array.from({ length: n + 1 }, (_, l) =>
                    Array.from({ length: 2 ** l }, (_, k) =>
                        [...k.toString(2).padStart(l, '0')].slice(0, l).map(Number)
                    )
                ),
                sulla = s => s.every((b, k) => b === attivi[k]) && s.length <= attivi.length,
                foglieViste = [...noti.keys()].filter(k => k.length === n).length;
            q.conti([
                ['finali guardati', `${foglieViste} su ${foglie}`],
                ['valori da ricordare adesso', String(attivi.length)]
            ]);
            const chi = ora && ora.strada.length < n ? conf.ordine[ora.strada.length] : null,
                quale = ora?.strada.map((b, k) => `${conf.ordine[k][1]} ${b ? 'falsa' : 'vera'}`).join(', ');
            return {
                figura: [
                    strade.slice(1).flatMap((l, k) =>
                        l.map(s =>
                            sv('line', {
                                x1: X(s.slice(0, -1)),
                                y1: Y(k),
                                x2: X(s),
                                y2: Y(k + 1),
                                class: `ramo-albero ${sulla(s) ? 'qui' : ''}`
                            })
                        )
                    ),
                    strade.flatMap((l, k) =>
                        l.map(s => {
                            const v = noti.get(s.join('')),
                                tipo = v === undefined ? '' : v ? 'trovato' : 'girato',
                                r = k === n ? 12 : 16;
                            return sv(
                                'g',
                                {
                                    class: `nodo-albero ${tipo} ${ora && String(ora.strada) === String(s) ? 'ultimo' : ''}`
                                },
                                k < n && conf.ordine[k][0] === 'A'
                                    ? sv('rect', { x: X(s) - r, y: Y(k) - r, width: 2 * r, height: 2 * r, rx: 4 })
                                    : sv('circle', { cx: X(s), cy: Y(k), r }),
                                sv(
                                    'text',
                                    { x: X(s), y: Y(k) + 5, class: k === n ? 'stretto' : '' },
                                    k < n ? conf.ordine[k][1] : v === undefined ? '' : v ? 'V' : 'F'
                                )
                            );
                        })
                    )
                ],
                alto: 256,
                bene: P.i === fatti.length,
                frase: !ora
                    ? 'Cerchi: sceglie chi vuole la formula vera. Quadrati: chi la vuole falsa. A sinistra il valore vero, a destra il falso.'
                    : P.i === fatti.length
                      ? `Vince chi la vuole ${G.radice.vince ? 'vera' : 'falsa'}, qualunque cosa faccia l’altro. ${foglie} finali guardati, mai più di ${n} valori ricordati.`
                      : !chi
                        ? `Con ${quale} la formula è ${ora.n.vince ? 'vera' : 'falsa'}.`
                        : `${chi[0] === 'E' ? 'Chi la vuole vera' : 'Chi la vuole falsa'} sceglie ${chi[1]}: ${chi[0] === 'E' ? (ora.n.vince ? 'gli basta un ramo buono, e c’è' : 'nessuno dei due rami gli serve') : ora.n.vince ? 'nessuno dei due rami gli serve' : 'gli basta un ramo che la renda falsa, e c’è'}.`
            };
        },
        riparti: parti,
        stato: () => ({ passo: P.i, vince: G.radice.vince, foglie: G.foglie })
    };
}
