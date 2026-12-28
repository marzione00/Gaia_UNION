/** Ciò che i laboratori di statistica hanno in comune (3.13.0): dati impilati su un asse, colonne di un istogramma, fasce
 * attorno a una curva, tabelle, percentuali e p scritti come nelle lezioni. */
import { numero } from '../calcolo.js';
import { media, scatola } from '../statistica.js';
import { el, sv } from './comune.js';
import { LARGO, Piano } from './piano.js';
import { tacche } from './leggi.js';

export const TINTE = ['uno', 'due', 'tre', 'quattro', 'cinque'];
export const percento = (x, cifre = 1) => `${numero(100 * x, cifre)}%`;
/** Un p con tre cifre utili; sotto un decimillesimo si dice soltanto che è più piccolo. */
export const scriviP = p => (p < 0.0001 ? 'meno di 0,0001' : numero(p, p < 0.001 ? 5 : p < 0.1 ? 4 : 3));
/** Una finestra che contiene tutti i valori, con un margine. */
export function finestraDi(valori, margine = 0.06) {
    const [a, b] = [Math.min(...valori), Math.max(...valori)],
        d = (b - a || 1) * margine;
    return [a - d, b + d];
}
/** Un asse orizzontale con i suoi numeri; `P` è il piano a cui appartiene, `segni` i soli valori da scrivere. */
export const assi = (P, { quante = 7, scrivi = x => numero(x, 3), segni = null, sotto = 16 } = {}) => [
    sv('line', { x1: P.sinistra, y1: P.basso, x2: P.destra, y2: P.basso, class: 'asse' }),
    ...(segni ?? tacche(P.x0, P.x1, quante)).map(x =>
        sv('text', { x: P.X(x).toFixed(1), y: P.basso + sotto, class: 'tacca' }, scrivi(x))
    )
];
/** Le sole righe orizzontali con i loro numeri, quando l'asse di sotto ha nomi invece di valori. */
export const altezze = (P, ny = 6) =>
    tacche(P.y0, P.y1, ny).flatMap(y => [
        P.orizzontale(y, Math.abs(y) < 1e-9 ? 'asse' : 'fine'),
        sv('text', { x: P.sinistra - 6, y: (P.Y(y) + 4).toFixed(1), class: 'tacca destra' }, numero(y, 3))
    ]);
/** Righe orizzontali alle altezze scelte, con il loro numero a sinistra. */
export const quote = (P, valori, scrivi = v => numero(v, 3)) =>
    valori.flatMap(v => [
        P.orizzontale(v, 'fine'),
        sv('text', { x: P.sinistra - 5, y: (P.Y(v) + 4).toFixed(1), class: 'tacca destra' }, scrivi(v))
    ]);
/** Un piano per una fila di dati: l'altezza conta poco, i valori stanno sull'asse orizzontale. */
export const fila = (finestra, alto, basso, { sinistra = 16, destra = LARGO - 16 } = {}) =>
    new Piano(finestra, [0, 1], { alto, basso, sinistra, destra });

/** Pallini uno sopra l'altro: chi cade nello stesso tratto dell'asse si impila. Se la pila è troppo alta i passi si
 * stringono. Restituisce i posti, nell'ordine dei dati. */
export function impila(P, valori, { r = 5, base = P.basso - r - 1 } = {}) {
    const conta = new Map(),
        posti = valori.map(v => {
            const casella = Math.round((P.X(v) - P.sinistra) / (2 * r + 0.6)),
                k = conta.get(casella) ?? 0;
            conta.set(casella, k + 1);
            return { v, k };
        }),
        massima = Math.max(1, ...conta.values()),
        passo = Math.min(2 * r + 0.6, (base - r - P.alto) / Math.max(1, massima - 1));
    return posti.map(({ v, k }) => ({ v, x: P.X(v), y: base - k * passo, r }));
}
export const pallino = ({ x, y, r }, classe, titolo) =>
    sv(
        'circle',
        { cx: x.toFixed(1), cy: y.toFixed(1), r, class: `dato ${classe}` },
        titolo ? sv('title', {}, titolo) : null
    );
/** Le colonne di un istogramma; `scala` porta il conteggio all'altezza del piano, `scelta` accende una colonna. */
export const colonne = (P, I, { altezza = c => c.quanti, scelta = () => false } = {}) =>
    I.map(c => {
        const y = altezza(c),
            [x0, x1] = [Math.max(P.x0, c.da), Math.min(P.x1, c.a)];
        return y > 0 && x1 > x0
            ? sv('rect', {
                  x: (P.X(x0) + 0.4).toFixed(1),
                  y: P.Y(y).toFixed(1),
                  width: Math.max(0.6, P.X(x1) - P.X(x0) - 0.8).toFixed(1),
                  height: (P.basso - P.Y(y)).toFixed(1),
                  class: 'colonna' + (scelta(c) ? ' scelta' : '')
              })
            : null;
    });
/** Una scatola orizzontale con i baffi, attorno all'altezza `y`. */
export function disegnaScatola(P, valori, y, alta = 22) {
    const { q1, q2, q3, baffi, oltre } = scatola(valori),
        segmento = (x1, y1, x2, y2, classe) => sv('line', { x1, y1, x2, y2, class: classe });
    return [
        segmento(P.X(baffi[0]), y, P.X(q1), y, 'baffo'),
        segmento(P.X(q3), y, P.X(baffi[1]), y, 'baffo'),
        ...baffi.map(b => segmento(P.X(b), y - alta / 3, P.X(b), y + alta / 3, 'baffo')),
        sv('rect', { x: P.X(q1), y: y - alta / 2, width: P.X(q3) - P.X(q1), height: alta, class: 'scatola' }),
        segmento(P.X(q2), y - alta / 2, P.X(q2), y + alta / 2, 'mezzo'),
        ...oltre.map(v => sv('circle', { cx: P.X(v), cy: y, r: 4, class: 'isolato' }))
    ];
}
/** L'area fra due curve date per punti [x, y]. */
/** I nomi delle due grandezze, dentro il riquadro accanto agli assi. */
export const nomiAssi = (P, [x, y]) => [
    sv('text', { x: P.destra - 6, y: P.basso - 8, class: 'tacca destra' }, x),
    sv('text', { x: P.sinistra + 6, y: P.alto + 12, class: 'tacca sinistra' }, y)
];
export const banda = (P, sopra, sotto, classe) =>
    P.spezzata([...sopra, ...[...sotto].reverse()], classe, { chiusa: true });
/** L'area sotto una curva fra a e b, fino alla base del piano. */
export function sottoLaCurva(P, f, a, b, classe, passi = 90) {
    [a, b] = [Math.max(a, P.x0), Math.min(b, P.x1)];
    if (b <= a) return null;
    const punti = Array.from({ length: passi + 1 }, (_, k) => {
        const x = a + ((b - a) * k) / passi;
        return [x, Math.min(P.y1, f(x))];
    });
    return P.spezzata([[a, P.y0], ...punti, [b, P.y0]], classe, { chiusa: true });
}
/** Una tabella con la prima riga di intestazioni; `qui` accende una riga. */
export function tabellina(testa, righe, { qui = () => false } = {}) {
    return el(
        'div',
        { class: 'lab-tabella' },
        el(
            'table',
            {},
            el(
                'thead',
                {},
                el(
                    'tr',
                    {},
                    testa.map(t => el('th', { scope: 'col' }, t))
                )
            ),
            el(
                'tbody',
                {},
                righe.map((r, i) =>
                    el(
                        'tr',
                        { class: qui(i) ? 'qui' : null },
                        r.map((c, j) => el(j ? 'td' : 'th', j ? {} : { scope: 'row' }, c))
                    )
                )
            )
        )
    );
}
/** Quello che un piano deve offrire per essere toccato: con `piani` uno sotto l'altro risponde quello sotto il dito. */
export const sotto = (...piani) => ({
    valori: (disegno, evento) => {
        for (const [k, P] of piani.entries()) {
            const v = P.valori(disegno, evento);
            if (v) return [...v, k];
        }
        return null;
    }
});
/** Il posto del punto più vicino a quello toccato, misurato sullo schermo, o −1 se è lontano. */
export function vicinoA(P, punti, [x, y], raggio = 16) {
    const d = punti.map(([a, b]) => Math.hypot(P.X(a) - P.X(x), P.Y(b) - P.Y(y))),
        minima = Math.min(...d);
    return minima <= raggio ? d.indexOf(minima) : -1;
}
/** Aggiunge un punto dove si tocca, oppure toglie quello toccato; ne restano sempre almeno `minimo`. */
export function aggiungiOTogli(P, punti, dove, minimo = 3) {
    const k = vicinoA(P, punti, dove);
    if (k < 0) return [...punti, dove.slice(0, 2).map(v => +v.toFixed(2))];
    return punti.length > minimo ? punti.toSpliced(k, 1) : punti;
}
export const mediaDi = (punti, k) => media(punti.map(p => p[k]));
