/** Tre insiemi che si sovrappongono: quanti elementi ha l'unione, e perché si tolgono e si rimettono le intersezioni. */
import { mcd, zone } from '../../discreta.js';
import { numero } from '../../calcolo.js';
import { sv } from '../comune.js';

export const titolo = 'Inclusione ed esclusione su tre insiemi';
/** I multipli di tre numeri fra 1 e `n`; con `quanti`, invece, i sette conteggi di un'indagine già fatta. */
export const predefiniti = { n: 100, divisori: [2, 3, 5], quanti: undefined, nomi: undefined };

const n0 = x => numero(x, 0),
    CERCHI = { A: [186, 122], B: [274, 122], C: [230, 196] },
    ETICHETTE = { A: [92, 46], B: [368, 46], C: [230, 304] },
    ZONE = {
        soloA: [150, 104],
        soloB: [310, 104],
        soloC: [230, 246],
        soloAB: [230, 90],
        soloAC: [180, 172],
        soloBC: [280, 172],
        ABC: [230, 146]
    },
    COPPIE = ['A', 'B', 'C', 'AB', 'AC', 'BC', 'ABC'];

export function apri(q) {
    const { conf } = q;
    let n = conf.n,
        d = [...conf.divisori];
    const corse = [
        q.corsa('numeri da 1 a', n, { min: 10, max: 300, passo: 10, al: v => (n = v) }),
        ...d.map((x, i) =>
            q.corsa(['multipli di: primo numero', 'secondo numero', 'terzo numero'][i], x, {
                min: 2,
                max: 12,
                al: v => (d[i] = v)
            })
        )
    ];
    const mcm = (...l) => l.reduce((a, b) => (a * b) / mcd(a, b), 1);
    /** I sette conteggi: dall'indagine, oppure dai multipli. */
    function conteggi() {
        if (conf.quanti) return Object.fromEntries(COPPIE.map((k, i) => [k, conf.quanti[i]]));
        const quali = k => [...k].map(x => d['ABC'.indexOf(x)]);
        return Object.fromEntries(COPPIE.map(k => [k, Math.floor(n / mcm(...quali(k)))]));
    }
    function disegna() {
        const c = conteggi(),
            z = zone(c),
            nomi = conf.nomi || d.map(x => `multipli di ${x}`);
        corse.forEach(x => (x.nodo.hidden = Boolean(conf.quanti)));
        q.conti([
            ['somma dei tre insiemi', `${c.A} + ${c.B} + ${c.C} = ${c.A + c.B + c.C}`],
            ['si tolgono le coppie', `${c.AB} + ${c.AC} + ${c.BC} = ${c.AB + c.AC + c.BC}`],
            ['si rimette il centro', n0(c.ABC)],
            ['almeno in uno dei tre', n0(z.unione)]
        ]);
        return {
            figura: [
                ...Object.entries(CERCHI).map(([k, [cx, cy]]) => sv('circle', { cx, cy, r: 84, class: 'gruppo ' + k })),
                ...Object.entries(ZONE).map(([k, [x, y]]) => sv('text', { x, y: y + 6, class: 'dentro grande' }, z[k])),
                ...Object.entries(ETICHETTE).map(([k, [x, y]], i) => sv('text', { x, y, class: 'nome ' + k }, nomi[i]))
            ],
            bene: false,
            frase: `${c.A + c.B + c.C} − ${c.AB + c.AC + c.BC} + ${c.ABC} = ${z.unione}: chi sta in due insiemi era contato due volte, chi sta in tutti e tre torna in conto alla fine.`
        };
    }
    return {
        disegna,
        riparti() {
            n = conf.n;
            d = [...conf.divisori];
            [n, ...d].forEach((v, i) => corse[i].scrivi(v));
        },
        scritta: () =>
            '\\begin{aligned}|A\\cup B\\cup C|={}&|A|+|B|+|C|\\\\&-|A\\cap B|-|A\\cap C|-|B\\cap C|\\\\&+|A\\cap B\\cap C|\\end{aligned}',
        stato: () => ({ ...conteggi(), ...zone(conteggi()) })
    };
}
