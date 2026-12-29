/** Gruppi che si uniscono: ogni elemento indica un padre, e due elementi stanno insieme se risalendo si trova la stessa cima. */
import { profondita, unisci } from '../../algoritmi.js';
import { casella, sv } from '../comune.js';
import { LARGO } from '../piano.js';

export const titolo = 'Struttura unisci e trova: gruppi disgiunti';
export const predefiniti = {
    nomi: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
    legami: ['AB', 'CD', 'AC', 'EF', 'GH', 'EG', 'AE'],
    basso: true,
    accorcia: false,
    passo: undefined
};

/** I posti di un bosco: ogni albero prende tante colonne quante foglie ha. */
function bosco(padre) {
    const figli = padre.map((_, k) => padre.flatMap((p, x) => (p === k && x !== k ? [x] : []))),
        posti = [];
    let colonna = 0;
    const metti = (x, piano) => {
        const sotto = figli[x].map(f => metti(f, piano + 1)),
            c = sotto.length ? (sotto[0] + sotto.at(-1)) / 2 : colonna++;
        posti[x] = [c, piano];
        return c;
    };
    padre.forEach((p, x) => p === x && metti(x, 0));
    return { posti, colonne: colonna };
}
export function apri(q) {
    const { conf } = q;
    let { basso, accorcia } = conf;
    const P = q.passi({ ritmo: 1200, nome: 'Legami aggiunti' }),
        prima = casella('il più piccolo va sotto', basso, v => {
            basso = v;
            q.mostra();
        }),
        seconda = casella('chi risale accorcia', accorcia, v => {
            accorcia = v;
            q.mostra();
        });
    q.comandi.append(prima, seconda);
    P.nuovi(conf.legami.length + 1, conf.passo ?? conf.legami.length);
    const numeri = () => conf.legami.map(([a, b]) => [conf.nomi.indexOf(a), conf.nomi.indexOf(b)]);

    return {
        disegna() {
            const n = conf.nomi.length,
                corsa = unisci(n, numeri(), { basso, accorcia }),
                p = corsa[P.i - 1],
                padre = p?.padre ?? conf.nomi.map((_, k) => k),
                { posti, colonne } = bosco(padre),
                alto = Math.max(...posti.map(x => x[1])),
                passo = Math.min(56, 240 / Math.max(1, alto)),
                c = Math.min(56, (LARGO - 30) / colonne),
                X = x => (LARGO - c * (colonne - 1)) / 2 + posti[x][0] * c,
                Y = x => 24 + posti[x][1] * passo,
                qui = x => p && [p.a, p.b].includes(x);
            q.conti([
                ['gruppi', String(padre.filter((x, k) => x === k).length)],
                ['piani dell’albero più alto', String(alto + 1)],
                [
                    'passi per risalire, nel caso peggiore',
                    String(Math.max(...padre.map((_, k) => profondita(padre, k))))
                ]
            ]);
            return {
                figura: [
                    padre.map(
                        (x, k) =>
                            x !== k && sv('line', { x1: X(k), y1: Y(k), x2: X(x), y2: Y(x), class: 'ramo-albero' })
                    ),
                    padre.map((x, k) =>
                        sv(
                            'g',
                            { class: `nodo-albero ${qui(k) ? 'nuovo' : x === k ? 'cima-gruppo' : ''}` },
                            sv('circle', { cx: X(k), cy: Y(k), r: 16 }),
                            sv('text', { x: X(k), y: Y(k) + 5 }, conf.nomi[k])
                        )
                    )
                ],
                alto: 24 + alto * passo + 30,
                bene: false,
                frase: !p
                    ? 'All’inizio ognuno sta da solo, e indica sé stesso.'
                    : p.nuovo
                      ? `${conf.nomi[p.a]} e ${conf.nomi[p.b]} risalgono a due cime diverse: una va sotto l’altra, e i due gruppi diventano uno.`
                      : `${conf.nomi[p.a]} e ${conf.nomi[p.b]} risalgono alla stessa cima: stavano già insieme, e il legame è superfluo.`
            };
        },
        riparti() {
            ({ basso, accorcia } = conf);
            prima.querySelector('input').checked = basso;
            seconda.querySelector('input').checked = accorcia;
            P.nuovi(conf.legami.length + 1, conf.passo ?? conf.legami.length);
        },
        stato: () => ({
            basso,
            accorcia,
            padre: unisci(conf.nomi.length, numeri(), { basso, accorcia })[P.i - 1]?.padre
        })
    };
}
