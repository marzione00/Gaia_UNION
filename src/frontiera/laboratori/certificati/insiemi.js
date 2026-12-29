/** Lo stesso grafo con tre domande: nodi senza archi in comune, nodi che coprono ogni arco, nodi tutti collegati fra loro. Una
 * risposta a una delle tre si trasforma in una risposta alle altre. */
import { inConflitto, indipendenteMassimo, scoperti } from '../../teorica.js';
import { el, pulsante, scelta, sv } from '../comune.js';
import { LARGO, toccato } from '../piano.js';

export const titolo = 'Insieme indipendente, copertura, cricca';
export const predefiniti = {
    nodi: { A: [50, 6], B: [90, 34], C: [76, 84], D: [24, 84], E: [10, 34], F: [50, 46] },
    archi: ['AB', 'BC', 'CD', 'DE', 'EA', 'FA', 'FC', 'FD'],
    domanda: 'indipendente',
    scelti: []
};
const DOMANDE = [
    ['indipendente', 'nessun arco fra i nodi scelti'],
    ['copertura', 'ogni arco tocca un nodo scelto'],
    ['cricca', 'tutti collegati fra loro, nel grafo rovesciato']
];

export function apri(q) {
    const { conf } = q;
    let nomi, archi, rovesci, domanda, scelti;
    const campo = scelta('Domanda', DOMANDE, conf.domanda, v => {
        // la risposta passa da una domanda all'altra: la copertura è fatta dei nodi rimasti fuori
        if ((v === 'copertura') !== (domanda === 'copertura'))
            scelti = nomi.map((_, k) => k).filter(k => !scelti.includes(k));
        domanda = v;
        q.mostra();
    });
    q.aggiungi(campo);
    q.aggiungi(
        el(
            'div',
            { class: 'lab-riga' },
            pulsante('Svuota', () => {
                scelti = [];
                q.mostra();
            }),
            pulsante('Mostra una risposta migliore', () => {
                const v = indipendenteMassimo(nomi.length, archi);
                scelti = domanda === 'copertura' ? nomi.map((_, k) => k).filter(k => !v.includes(k)) : v;
                q.mostra();
            })
        )
    );
    function parti() {
        nomi = Object.keys(conf.nodi);
        archi = conf.archi.map(([a, b]) => [nomi.indexOf(a), nomi.indexOf(b)]);
        rovesci = nomi.flatMap((_, a) =>
            nomi.slice(a + 1).flatMap((_, k) => {
                const b = a + 1 + k;
                return archi.some(([x, y]) => (x === a && y === b) || (x === b && y === a)) ? [] : [[a, b]];
            })
        );
        ({ domanda } = conf);
        campo.querySelector('select').value = domanda;
        scelti = conf.scelti.map(n => nomi.indexOf(n));
    }
    parti();
    /** Gli archi che contraddicono la risposta. */
    const guai = () => (domanda === 'copertura' ? scoperti(archi, scelti) : inConflitto(archi, scelti));
    return {
        disegna() {
            const X = k => 24 + (conf.nodi[nomi[k]][0] / 100) * (LARGO - 48),
                Y = k => 22 + (conf.nodi[nomi[k]][1] / 100) * 250,
                male = guai(),
                disegnati = domanda === 'cricca' ? rovesci : archi,
                dentro = ([a, b]) => scelti.includes(a) && scelti.includes(b),
                quanti = scelti.length;
            const nome = l => l.map(k => nomi[k]).join(', ') || 'nessuno',
                copre = domanda === 'copertura';
            q.conti([
                ['nodi scelti', String(quanti)],
                [copre ? 'archi scoperti' : 'coppie che non vanno', String(male.length)]
            ]);
            return {
                figura: [
                    disegnati.map(a =>
                        sv('line', {
                            x1: X(a[0]),
                            y1: Y(a[0]),
                            x2: X(a[1]),
                            y2: Y(a[1]),
                            class: `arco-insieme ${domanda === 'cricca' ? (dentro(a) ? 'buono' : 'rovescio') : male.includes(a) ? 'guasto' : copre ? 'buono' : ''}`
                        })
                    ),
                    nomi.map((n, k) =>
                        sv(
                            'g',
                            {
                                class: `nodo-albero ${scelti.includes(k) ? (male.some(a => a.includes(k)) && !copre ? 'girato' : 'trovato') : ''}`
                            },
                            sv('circle', { cx: X(k), cy: Y(k), r: 16 }),
                            sv('text', { x: X(k), y: Y(k) + 5 }, n)
                        )
                    )
                ],
                alto: 294,
                bene: !male.length && quanti > 0,
                frase: male.length
                    ? copre
                        ? `Restano scoperti ${male.length} archi: aggiungi un nodo che li tocchi.`
                        : domanda === 'cricca'
                          ? `Fra ${nome(male[0])} manca l’arco nel grafo rovesciato.`
                          : `Fra ${nome(male[0])} c’è un arco: insieme non possono stare.`
                    : !quanti
                      ? 'Tocca i nodi per sceglierli.'
                      : copre
                        ? `${nome(scelti)} toccano ogni arco. I nodi rimasti fuori sono senza archi in comune: cambia domanda e li ritrovi scelti.`
                        : `${nome(scelti)}: ${quanti} nodi vanno bene insieme. Tutti gli altri toccano ogni arco.`,
                toccato: {
                    valori(svg, evento) {
                        const [x, y] = toccato(svg, evento),
                            k = nomi.findIndex((_, i) => Math.hypot(X(i) - x, Y(i) - y) < 24);
                        return k < 0 ? null : k;
                    }
                }
            };
        },
        riparti: parti,
        tocca: k => (scelti = scelti.includes(k) ? scelti.filter(x => x !== k) : [...scelti, k].sort((a, b) => a - b)),
        stato: () => ({ domanda, scelti: scelti.map(k => nomi[k]), guai: guai().length })
    };
}
