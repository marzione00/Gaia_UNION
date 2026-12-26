/** Un poligono da girare e ribaltare: le mosse si compongono, e il risultato è sempre una delle sue simmetrie. */
import { struttura } from '../../discreta.js';
import { el, freccia, pulsante, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Girare e ribaltare';
export const predefiniti = { lati: 4, mosse: ['r'] };

const R = 84,
    CY = 158,
    LETTERE = 'ABCDEFGH';

export function apri(q) {
    const { conf } = q;
    let mosse = [...conf.mosse];
    const G = () => struttura('D' + conf.lati),
        aggiungi = m => () => {
            if (mosse.length >= 12) mosse = [];
            mosse.push(m);
            q.mostra();
        };
    q.aggiungi(
        el(
            'div',
            { class: 'lab-riga' },
            pulsante('↻ gira', aggiungi('r')),
            pulsante('⇋ ribalta', aggiungi('s')),
            pulsante('Ricomincia', () => {
                mosse = [];
                q.mostra();
            })
        )
    );
    /** L'elemento del gruppo che corrisponde alle mosse fatte, dalla prima all'ultima. */
    const risultato = () => mosse.reduce((x, m) => G().op(m === 'r' ? 1 : conf.lati, x), 0);

    /** Dove finisce il vertice v: il gruppo agisce sui posti, s ribalta attorno alla verticale. */
    function posto(v) {
        const n = conf.lati;
        return mosse.reduce((p, m) => (m === 'r' ? (p + 1) % n : (n - p) % n), v);
    }
    function poligono(cx, dove, classe) {
        const n = conf.lati,
            angolo = k => -Math.PI / 2 + (2 * Math.PI * k) / n,
            punto = (k, r) => [cx + r * Math.cos(angolo(k)), CY + r * Math.sin(angolo(k))];
        return [
            sv('path', {
                d: `M${Array.from({ length: n }, (_, k) =>
                    punto(k, R)
                        .map(z => z.toFixed(1))
                        .join(' ')
                ).join('L')}Z`,
                class: 'poligono ' + classe
            }),
            ...Array.from({ length: n }, (_, v) => {
                const [x, y] = punto(dove(v), R);
                return sv(
                    'g',
                    { class: `elemento pieno tinta-${v % 6}` },
                    sv('circle', { cx: x, cy: y, r: 15 }),
                    sv('text', { x, y: y + 6 }, LETTERE[v])
                );
            })
        ];
    }
    function disegna() {
        const g = G(),
            x = risultato(),
            fermi = Array.from({ length: conf.lati }, (_, v) => v).filter(v => posto(v) === v).length;
        q.conti([
            ['mosse fatte', mosse.length ? mosse.join(', ') : 'nessuna'],
            ['equivalgono a', x === 0 ? 'nessuna mossa' : g.nomi[x]],
            ['simmetrie in tutto', String(g.n)],
            ['vertici tornati al loro posto', `${fermi} su ${conf.lati}`]
        ]);
        return {
            figura: [
                ...poligono(104, v => v, 'fermo'),
                freccia(LARGO / 2 - 17, CY, LARGO / 2 + 17, CY, { classe: 'legame', testa: 12 }),
                ...poligono(356, posto, ''),
                sv('line', { x1: 356, y1: 34, x2: 356, y2: 282, class: 'propria' })
            ],
            bene: mosse.length > 0 && x === 0,
            frase: !mosse.length
                ? 'Il poligono è come all’inizio. Gira di un vertice in senso orario, o ribalta attorno alla linea tratteggiata.'
                : x === 0
                  ? `Dopo ${mosse.length} mosse ogni vertice è tornato al suo posto: insieme valgono come nessuna mossa.`
                  : `Le mosse fatte valgono, tutte insieme, come ${g.nomi[x]}: una sola delle ${g.n} simmetrie.`
        };
    }
    return {
        disegna,
        riparti() {
            mosse = [...conf.mosse];
        },
        stato: () => ({ mosse, risultato: risultato(), posti: Array.from({ length: conf.lati }, (_, v) => posto(v)) })
    };
}
