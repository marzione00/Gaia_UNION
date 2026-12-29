/** Una formula che diventa un grafo: un gruppo di nodi per clausola, un arco fra ogni letterale e il suo contrario. Scegliere un
 * nodo per gruppo senza archi in comune vuol dire trovare i valori che rendono vera la formula. */
import { contrari, grafoDiClausole, inConflitto, nomiDi, soddisfatte } from '../../teorica.js';
import { el, pulsante, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Riduzione da 3-SAT a insieme indipendente';
export const predefiniti = {
    clausole: [
        ['x', 'y', 'z'],
        ['!x', '!y', 'z'],
        ['!x', 'y', '!z']
    ],
    scelti: []
};
const scritto = s => s.replace('!', '¬');

export function apri(q) {
    const { conf } = q;
    let G, scelti;
    const formula = q.aggiungi(el('p', { class: 'lab-clausole' }));
    q.aggiungi(
        el(
            'div',
            { class: 'lab-riga' },
            pulsante('Svuota', () => {
                scelti = [];
                q.mostra();
            })
        )
    );
    function parti() {
        G = grafoDiClausole(conf.clausole);
        scelti = [...conf.scelti];
    }
    parti();
    /** I valori che la scelta impone: chi non compare resta libero. */
    const valori = () =>
        Object.fromEntries(scelti.map(k => [G.nodi[k].s.replace('!', ''), !G.nodi[k].s.startsWith('!')]));
    /** Il posto di un nodo: i gruppi in cerchio, i letterali di un gruppo agli angoli di un triangolo o ai capi di un tratto. */
    function posto({ i, j }) {
        const m = conf.clausole.length,
            n = conf.clausole[i].length,
            giro = -Math.PI / 2 + (2 * Math.PI * i) / m,
            [cx, cy] = [LARGO / 2 + Math.cos(giro) * 138, 150 + Math.sin(giro) * 84],
            angolo = giro + Math.PI + (2 * Math.PI * j) / n;
        return [cx + Math.cos(angolo) * 44, cy + Math.sin(angolo) * 36];
    }
    return {
        disegna() {
            const P = G.nodi.map(posto),
                male = inConflitto(G.archi, scelti),
                coperti = new Set(scelti.map(k => G.nodi[k].i)),
                tutti = coperti.size === conf.clausole.length && !male.length,
                v = valori(),
                vere = male.length ? [] : soddisfatte(conf.clausole, v),
                assegna = Object.entries(v)
                    .sort()
                    .map(([n, x]) => `${n} ${x ? 'vera' : 'falsa'}`)
                    .join(', '),
                liberi = nomiDi(conf.clausole).filter(n => !(n in v));
            formula.replaceChildren(
                ...conf.clausole.flatMap((c, i) => [
                    i ? ' ∧ ' : '',
                    el('span', { class: vere[i] ? 'soddisfatta' : '' }, `(${c.map(scritto).join(' ∨ ')})`)
                ])
            );
            q.conti([
                ['nodi scelti', `${scelti.length} su ${conf.clausole.length}`],
                ['valori imposti', male.length ? '…' : assegna || 'nessuno']
            ]);
            return {
                figura: [
                    G.archi.map(([a, b, tipo]) =>
                        sv('line', {
                            x1: P[a][0].toFixed(1),
                            y1: P[a][1].toFixed(1),
                            x2: P[b][0].toFixed(1),
                            y2: P[b][1].toFixed(1),
                            class: `arco-insieme ${tipo} ${scelti.includes(a) && scelti.includes(b) ? 'guasto' : ''}`
                        })
                    ),
                    G.nodi.map((n, k) =>
                        sv(
                            'g',
                            {
                                class: `nodo-albero ${scelti.includes(k) ? (male.some(a => a.slice(0, 2).includes(k)) ? 'girato' : 'trovato') : ''}`
                            },
                            sv('circle', { cx: P[k][0], cy: P[k][1], r: 16 }),
                            sv('text', { x: P[k][0], y: P[k][1] + 5 }, scritto(n.s))
                        )
                    )
                ],
                alto: 300,
                bene: tutti,
                frase: male.length
                    ? contrari(G.nodi[male[0][0]].s, G.nodi[male[0][1]].s)
                        ? `${scritto(G.nodi[male[0][0]].s)} e ${scritto(G.nodi[male[0][1]].s)} sono contrari: un arco li collega, e insieme non possono essere veri.`
                        : 'Due nodi dello stesso gruppo: ne basta uno per clausola.'
                    : tutti
                      ? `Un nodo per clausola, nessun arco fra loro: ${assegna}${liberi.length ? `, ${liberi.join(', ')} come vuoi` : ''}. La formula è vera.`
                      : 'Tocca un nodo in ogni gruppo, senza mai sceglierne due collegati.',
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento),
                            k = P.findIndex(p => Math.hypot(p[0] - x, p[1] - y) < 21);
                        return k < 0 ? null : k;
                    }
                }
            };
        },
        riparti: parti,
        tocca: k => (scelti = scelti.includes(k) ? scelti.filter(x => x !== k) : [...scelti, k]),
        stato: () => ({ scelti, guai: inConflitto(G.archi, scelti).length, valori: valori() })
    };
}
