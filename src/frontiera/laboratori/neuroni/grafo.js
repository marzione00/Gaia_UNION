/** Un conto disegnato: prima i valori vanno avanti, poi le derivate tornano indietro, freccia per freccia. */
import { numero } from '../../calcolo.js';
import { calcola } from '../../neurali.js';
import { aParole, freccia, sv } from '../comune.js';

export const titolo = 'Retropropagazione su un grafo di calcolo';
export const predefiniti = { conto: 'neurone' };

const foglia = (nome, scritta, valore, posto, corsa = null) => ({ nome, scritta, valore, posto, corsa }),
    nodo = (nome, op, da, posto) => ({ nome, scritta: op === '²' ? '( )²' : op, op, da, posto });
/** I conti da percorrere, con il posto di ogni nodo nel disegno. */
export const CONTI = {
    /** Un neurone con due ingressi e la sua perdita: (σ(w₁x₁ + w₂x₂ + b) − y)². */
    neurone: () => [
        foglia('w1', 'w₁', 1, [40, 34], [-3, 3]),
        foglia('x1', 'x₁', 2, [40, 88]),
        foglia('w2', 'w₂', -1, [40, 150], [-3, 3]),
        foglia('x2', 'x₂', 1, [40, 204]),
        foglia('b', 'b', 0, [140, 258], [-3, 3]),
        foglia('y', 'y', 0, [316, 34]),
        nodo('p1', '×', ['w1', 'x1'], [130, 60]),
        nodo('p2', '×', ['w2', 'x2'], [130, 176]),
        nodo('z', '+', ['p1', 'p2', 'b'], [214, 124]),
        nodo('a', 'σ', ['z'], [286, 124]),
        nodo('d', '−', ['a', 'y'], [358, 124]),
        nodo('L', '²', ['d'], [424, 124])
    ],
    /** Un peso usato due volte: le due strade si sommano. */
    doppio: () => [
        foglia('x1', 'x₁', 2, [40, 40]),
        foglia('w', 'w', 0.5, [40, 124], [-2, 2]),
        foglia('x2', 'x₂', -1, [40, 208]),
        nodo('p1', '×', ['w', 'x1'], [140, 70]),
        nodo('p2', '×', ['w', 'x2'], [140, 178]),
        nodo('t', 'tanh', ['p1'], [232, 70]),
        nodo('s', '+', ['t', 'p2'], [316, 124]),
        nodo('L', '²', ['s'], [410, 124])
    ],
    /** Due strati in fila: tre fattori lungo una strada sola. */
    strati: () => [
        foglia('x', 'x', 1, [40, 60]),
        foglia('w', 'w', 1.5, [40, 124], [-3, 3]),
        foglia('v', 'v', 2, [214, 208], [-3, 3]),
        foglia('y', 'y', 1, [366, 208]),
        nodo('z', '×', ['x', 'w'], [130, 92]),
        nodo('a', 'tanh', ['z'], [214, 92]),
        nodo('u', '×', ['a', 'v'], [290, 124]),
        nodo('d', '−', ['u', 'y'], [362, 124]),
        nodo('L', '²', ['d'], [426, 124])
    ]
};
const [MX, MY] = [27, 20];
const bordo = (a, da) => {
    const [dx, dy] = [da[0] - a[0], da[1] - a[1]],
        t = Math.min(MX / Math.abs(dx || 1e-9), MY / Math.abs(dy || 1e-9));
    return [a[0] + dx * t, a[1] + dy * t];
};
const n = x => numero(x, 3);

export function apri(q) {
    const { conf } = q;
    let G, corse;
    const P = q.passi({ ritmo: 1100 });
    const riparti = () => {
        G = CONTI[conf.conto]();
        for (const c of corse ?? []) c.nodo.remove();
        corse = G.filter(x => x.corsa).map(x =>
            q.corsa(x.scritta, x.valore, {
                min: x.corsa[0],
                max: x.corsa[1],
                passo: 0.25,
                scritto: v => numero(v, 2),
                al: v => (x.valore = v)
            })
        );
        P.nuovi(avanti().length + calcola(G).cammino.length + 1, 0);
    };
    const avanti = () => G.filter(x => x.op);
    riparti();
    return {
        disegna() {
            const C = calcola(G),
                conti = avanti(),
                i = P.i,
                fatti = new Set(conti.slice(0, i).map(x => x.nome)),
                indietro = C.cammino.slice(0, Math.max(0, i - conti.length)),
                ultima = indietro.at(-1),
                derivata = { [G.at(-1).nome]: i >= conti.length ? 1 : null };
            for (const { a, porta } of indietro) derivata[a] = (derivata[a] ?? 0) + porta;
            const nome = x => G.find(k => k.nome === x),
                calcolato = x => !x.op || fatti.has(x.nome);
            q.conti(
                G.filter(x => x.corsa).map(x => [
                    `derivata rispetto a ${x.scritta}`,
                    i === conti.length + C.cammino.length ? n(C.derivata[x.nome]) : '…'
                ])
            );
            const cambia = conti[i - 1];
            return {
                figura: [
                    ...conti.flatMap(x =>
                        x.da.map(d => {
                            const viva = ultima && ultima.da === x.nome && ultima.a === d,
                                passata = indietro.some(f => f.da === x.nome && f.a === d);
                            return freccia(...bordo(nome(d).posto, x.posto), ...bordo(x.posto, nome(d).posto), {
                                classe: `legame ${viva ? 'via-aperta' : passata ? 'percorsa' : ''}`,
                                testa: 9
                            });
                        })
                    ),
                    ...G.map(x => {
                        const [cx, cy] = x.posto,
                            vivo = ultima ? ultima.a === x.nome : cambia?.nome === x.nome;
                        return sv(
                            'g',
                            { class: `tappa ${x.op ? '' : 'ingresso-conto'} ${vivo ? 'viva' : ''}` },
                            sv('rect', { x: cx - MX, y: cy - MY, width: 2 * MX, height: 2 * MY, rx: 8 }),
                            sv('text', { x: cx, y: cy - 4, class: 'tacca nome-tappa' }, x.scritta),
                            sv('text', { x: cx, y: cy + 12, class: 'tacca' }, calcolato(x) ? n(C.valore[x.nome]) : '…'),
                            typeof derivata[x.nome] === 'number'
                                ? sv('text', { x: cx, y: cy + MY + 14, class: 'tacca derivata' }, n(derivata[x.nome]))
                                : null
                        );
                    })
                ],
                alto: 300,
                frase: ultima
                    ? `Da «${nome(ultima.da).scritta}» a «${nome(ultima.a).scritta}»: ${n(C.derivata[ultima.da])} per la derivata locale ${n(ultima.locale)} fa ${n(ultima.porta)}.`
                    : i === conti.length
                      ? 'Il risultato è pronto. La sua derivata rispetto a sé stesso vale 1: da qui si torna indietro.'
                      : i
                        ? `Avanti: «${cambia.scritta}» riceve ${aParole(cambia.da.map(d => n(C.valore[d])))} e dà ${n(C.valore[cambia.nome])}.`
                        : 'Prima i valori vanno avanti, da sinistra a destra. Poi le derivate tornano indietro.'
            };
        },
        riparti,
        stato: () => ({ passo: P.i, ...calcola(G).derivata, valore: calcola(G).valore[G.at(-1).nome] })
    };
}
