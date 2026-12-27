/** Le reti di cui parlano le lezioni, e il loro disegno. Ogni nodo ha un nome breve per i conti, la sua scritta e il suo posto
 * nella figura. */
import { freccia, sv } from '../comune.js';
import { toccato } from '../piano.js';
import { percento } from '../punti.js';

const nodo = (nome, scritta, posto, genitori, tabella) => ({ nome, scritta, posto, genitori, tabella });
export const RETI = {
    giardino: () => [
        nodo('N', 'nuvole', [230, 36], [], { '': 0.4 }),
        nodo('I', 'irrigatore', [96, 122], ['N'], { 0: 0.45, 1: 0.1 }),
        nodo('P', 'pioggia', [320, 122], ['N'], { 0: 0.1, 1: 0.7 }),
        nodo('E', 'erba bagnata', [180, 232], ['I', 'P'], { '00': 0.02, '01': 0.9, 10: 0.85, 11: 0.98 }),
        nodo('S', 'strada bagnata', [382, 232], ['P'], { 0: 0.05, 1: 0.92 })
    ],
    allarme: () => [
        nodo('L', 'intruso', [120, 36], [], { '': 0.02 }),
        nodo('T', 'temporale', [340, 36], [], { '': 0.1 }),
        nodo('A', 'allarme', [230, 128], ['L', 'T'], { '00': 0.002, '01': 0.2, 10: 0.95, 11: 0.97 }),
        nodo('V', 'chiama la vicina', [110, 232], ['A'], { 0: 0.03, 1: 0.85 }),
        nodo('C', 'chiama il custode', [350, 232], ['A'], { 0: 0.01, 1: 0.7 })
    ],
    cura: () => [
        nodo('G', 'caso grave', [230, 40], [], { '': 0.5 }),
        nodo('T', 'cura nuova', [110, 200], ['G'], { 0: 0.2, 1: 0.8 }),
        nodo('R', 'guarigione', [350, 200], ['G', 'T'], { '00': 0.8, '01': 0.9, 10: 0.3, 11: 0.45 })
    ]
};

const MEZZO = [62, 23];
/** Il punto in cui il segmento verso `da` esce dal riquadro attorno ad `a`. */
function bordo(a, da) {
    const [dx, dy] = [da[0] - a[0], da[1] - a[1]],
        t = Math.min(MEZZO[0] / Math.abs(dx || 1e-9), MEZZO[1] / Math.abs(dy || 1e-9));
    return [a[0] + dx * t, a[1] + dy * t];
}
/**
 * Il disegno della rete. `probabili` dà a ogni nodo la probabilità di sì; `noti` sono gli indizi, `aMano` i nodi fissati
 * dall'esterno, che perdono le loro frecce; `veste(nodo)` e `filo(da, a)` aggiungono una classe a nodi e frecce.
 */
export function disegnaRete(rete, { probabili, noti = {}, aMano = [], veste = () => '', filo = () => '' }) {
    const posto = n => rete.find(x => x.nome === n).posto;
    return [
        ...rete.flatMap(n =>
            n.genitori.map(g =>
                freccia(...bordo(posto(g), n.posto), ...bordo(n.posto, posto(g)), {
                    classe: `legame ${aMano.includes(n.nome) ? 'reciso' : ''} ${filo(g, n.nome)}`,
                    testa: 10
                })
            )
        ),
        ...rete.map(n => {
            const [x, y] = [n.posto[0] - MEZZO[0], n.posto[1] - MEZZO[1]],
                p = probabili[n.nome],
                noto = n.nome in noti;
            return sv(
                'g',
                { class: `credenza ${noto ? (noti[n.nome] ? 'si' : 'no') : ''} ${veste(n.nome)}` },
                sv('rect', { x, y, width: 2 * MEZZO[0], height: 2 * MEZZO[1], rx: 9, class: 'cassa' }),
                sv('text', { x: n.posto[0], y: y + 17, class: 'tacca' }, n.scritta),
                sv('rect', { x: x + 10, y: y + 26, width: 68, height: 9, rx: 4, class: 'binario' }),
                sv('rect', {
                    x: x + 10,
                    y: y + 26,
                    width: Math.max(1, 68 * p).toFixed(1),
                    height: 9,
                    rx: 4,
                    class: 'livello'
                }),
                sv(
                    'text',
                    { x: x + 2 * MEZZO[0] - 8, y: y + 35, class: 'tacca destra' },
                    noto ? (noti[n.nome] ? 'sì' : 'no') : percento(p, p < 0.0995 || p > 0.9005 ? 1 : 0)
                )
            );
        })
    ];
}
/** Il nodo sotto il dito, nella forma chiesta dal quadro dei laboratori. */
export const sottoIlDito = rete => ({
    valori(disegno, evento) {
        const [x, y] = toccato(disegno, evento),
            n = rete.find(n => Math.abs(n.posto[0] - x) <= MEZZO[0] && Math.abs(n.posto[1] - y) <= MEZZO[1]);
        return n ? [n.nome] : null;
    }
});
