/** Curve di costo a confronto: quanto cresce il lavoro quando cresce n, e fin dove si arriva con un certo tempo. */
import { CRESCITE, finoA } from '../../algoritmi.js';
import { numero } from '../../calcolo.js';
import { casella, el, sv } from '../comune.js';
import { LARGO, Piano } from '../piano.js';

export const titolo = 'Ordini di crescita a confronto';
export const predefiniti = { curve: ['lineare', 'nlogn', 'quadrato'], n: 100, logaritmi: false, passi: 1e9 };
const NOMI = {
    log: 'log n',
    radice: '√n',
    lineare: 'n',
    nlogn: 'n log n',
    quadrato: 'n²',
    cubo: 'n³',
    esponenziale: '2ⁿ'
};
const APICI = [...'⁰¹²³⁴⁵⁶⁷⁸⁹'],
    /** Una potenza di dieci scritta con l'apice. */
    dieci = k => '10' + [...String(k)].map(c => APICI[c]).join(''),
    /** Le cifre a gruppi di tre; oltre il milione di miliardi basta l'ordine di grandezza. */
    grande = v =>
        v >= 1e15
            ? `più di ${dieci(Math.floor(Math.log10(v)))}`
            : numero(v, v < 10 ? 1 : 0).replace(/\B(?=(\d{3})+$)/g, '\u202f');

/** I nomi accanto alle curve. Chi arriva al bordo destro lo ha di fianco, a distanza dagli altri; chi esce in alto lo ha
 * nel punto in cui esce. Ogni curva è `{ nome, tinta, f }`, con `f` già nelle unità degli assi. */
function nomiAccanto(P, curve) {
    const scritta = (x, y, { nome, tinta }, fuori) =>
            sv('text', { x, y, class: `nome-curva ${fuori ? 'di-fianco' : ''} tinta-${tinta}` }, nome),
        dentro = curve.filter(c => c.f(P.x1) <= P.y1).sort((a, b) => a.f(P.x1) - b.f(P.x1)),
        escono = curve.filter(c => !dentro.includes(c));
    let sotto = Infinity;
    return [
        dentro.map(c => scritta(P.destra + 7, (sotto = Math.min(sotto - 17, P.Y(c.f(P.x1)) + 5)), c, true)),
        escono.map(c => {
            let [a, b] = [P.x0, P.x1];
            for (let k = 0; k < 40; k++) c.f((a + b) / 2) > P.y1 ? (b = (a + b) / 2) : (a = (a + b) / 2);
            return scritta(P.X(a) - 8, P.alto + 16, c, false);
        })
    ];
}

export function apri(q) {
    const { conf } = q;
    let { n, logaritmi } = conf,
        accese = new Set(conf.curve);
    const spunta = casella('scale logaritmiche', logaritmi, v => {
        logaritmi = v;
        q.mostra();
    });
    q.comandi.append(spunta);
    const corsa = q.corsa('grandezza n', Math.log10(n) * 10, {
            min: 5,
            max: 60,
            scritto: () => grande(n),
            al: k => (n = Math.max(3, Math.round(10 ** (k / 10))))
        }),
        scelte = q.aggiungi(el('div', { class: 'lab-riga lab-curve' })),
        tabella = el('table', { class: 'lab-righe stretta' });
    q.aggiungi(el('div', { class: 'lab-scorre' }, tabella));
    const disponi = () =>
        scelte.replaceChildren(
            ...Object.keys(CRESCITE).map((k, i) => {
                const c = casella(NOMI[k], accese.has(k), v => {
                    if (v) accese.add(k);
                    else accese.delete(k);
                    q.mostra();
                });
                c.classList.add(`tinta-${i}`);
                return c;
            })
        );
    disponi();
    /** Le ordinate arrivano alla seconda curva più alta, così la più ripida esce e le altre si distinguono. */
    function finestra() {
        const alti = [...accese].map(k => CRESCITE[k].f(n)).sort((a, b) => b - a);
        return Math.max(4, (alti.length > 2 ? alti[1] * 2.2 : alti[0]) || 4);
    }
    return {
        disegna() {
            const alto = finestra(),
                L = logaritmi ? Math.log10 : x => x,
                P = logaritmi
                    ? new Piano(
                          [0, Math.log10(n)],
                          [
                              0,
                              Math.max(
                                  1,
                                  Math.min(18, Math.log10(Math.max(...[...accese].map(k => CRESCITE[k].f(n))) || 10))
                              )
                          ],
                          { sinistra: 52, destra: LARGO - 62 }
                      )
                    : new Piano([1, n], [0, alto], { sinistra: 60, destra: LARGO - 62 });
            const curve = Object.keys(CRESCITE).flatMap((k, tinta) =>
                accese.has(k) ? [{ nome: NOMI[k], tinta, f: x => L(CRESCITE[k].f(logaritmi ? 10 ** x : x)) }] : []
            );
            tabella.replaceChildren(
                el(
                    'thead',
                    {},
                    el(
                        'tr',
                        {},
                        ['costo', 'con questo n', 'in un secondo'].map(t => el('th', { scope: 'col' }, t))
                    )
                ),
                el(
                    'tbody',
                    {},
                    Object.keys(CRESCITE)
                        .filter(k => accese.has(k))
                        .map(k =>
                            el(
                                'tr',
                                {},
                                [NOMI[k], grande(CRESCITE[k].f(n)), grande(finoA(k, conf.passi))].map(t =>
                                    el('td', {}, t)
                                )
                            )
                        )
                )
            );
            return {
                figura: [
                    logaritmi
                        ? [
                              Array.from({ length: Math.floor(P.x1) + 1 }, (_, k) => [
                                  P.verticale(k, 'fine'),
                                  sv('text', { x: P.X(k), y: P.basso + 16, class: 'tacca' }, dieci(k))
                              ]),
                              Array.from({ length: Math.floor(P.y1 / 3) + 1 }, (_, k) => [
                                  P.orizzontale(3 * k, 'fine'),
                                  sv(
                                      'text',
                                      { x: P.sinistra - 6, y: P.Y(3 * k) + 4, class: 'tacca destra' },
                                      dieci(3 * k)
                                  )
                              ])
                          ]
                        : P.assi({ nx: 5, ny: 5 }),
                    P.dentro(curve.map(c => P.curva(c.f, `curva-crescita tinta-${c.tinta}`, { salto: 9 }))),
                    nomiAccanto(P, curve)
                ],
                alto: 316,
                bene: false,
                frase: logaritmi
                    ? 'Con le scale logaritmiche una potenza è una retta, e l’esponente è la sua pendenza.'
                    : 'Aumenta n: la curva più ripida si stacca, e le altre si schiacciano contro l’asse.'
            };
        },
        riparti() {
            ({ n, logaritmi } = conf);
            accese = new Set(conf.curve);
            spunta.querySelector('input').checked = logaritmi;
            corsa.scrivi(Math.log10(n) * 10);
            disponi();
        },
        stato: () => ({ n, logaritmi, curve: [...accese] })
    };
}
