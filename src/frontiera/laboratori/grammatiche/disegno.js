/** L'albero di una parola disegnato: la radice in alto, le foglie in basso nell'ordine in cui si leggono. */
import { el, sv } from '../comune.js';
import { LARGO } from '../piano.js';

/** Un albero, nell'area data. `classe(nodo)` colora un nodo; `chiuso(nodo)` dice che è una foglia della parola. */
export function disegnaAlbero(radice, { x0 = 12, largo = LARGO - 24, y0 = 24, passo = 46, classe = () => '' } = {}) {
    const posti = new Map();
    let colonna = 0,
        fondo = 0;
    const metti = (n, piano) => {
        fondo = Math.max(fondo, piano);
        const sotto = (n.figli ?? []).map(f => metti(f, piano + 1)),
            // una regola vuota occupa comunque una colonna, con il suo segno
            c = sotto.length ? (sotto[0] + sotto.at(-1)) / 2 : colonna++;
        posti.set(n, [c, piano]);
        return c;
    };
    metti(radice, 0);
    const vuoto = [...posti.keys()].some(n => n.figli && !n.figli.length),
        c = Math.min(46, largo / Math.max(1, colonna)),
        h = Math.min(passo, 250 / Math.max(1, fondo + (vuoto ? 1 : 0))),
        r = Math.max(9.5, Math.min(15, c / 2 - 1.5)),
        X = n => x0 + (largo - c * (colonna - 1)) / 2 + posti.get(n)[0] * c,
        Y = n => y0 + posti.get(n)[1] * h,
        figura = [];
    for (const n of posti.keys())
        for (const f of n.figli ?? [])
            figura.push(sv('line', { x1: X(n), y1: Y(n), x2: X(f), y2: Y(f), class: 'ramo-albero' }));
    for (const n of posti.keys()) {
        const tipo = n.figli ? 'variabile-gr' : 'foglia-gr',
            stretto = [...n.s].length > 2 || r < 12;
        if (n.figli && !n.figli.length)
            figura.push(
                sv('line', { x1: X(n), y1: Y(n), x2: X(n), y2: Y(n) + h - 8, class: 'ramo-albero' }),
                sv('text', { x: X(n), y: Y(n) + h + 5, class: 'segno-vuoto' }, 'ε')
            );
        figura.push(
            sv(
                'g',
                { class: `nodo-albero ${tipo} ${classe(n)}`, 'data-nodo': '' },
                n.figli || n.aperto
                    ? sv('circle', { cx: X(n), cy: Y(n), r })
                    : sv('rect', { x: X(n) - r, y: Y(n) - r, width: 2 * r, height: 2 * r, rx: 5 }),
                sv('text', { x: X(n), y: Y(n) + 5, class: stretto ? 'stretto' : '' }, n.s)
            )
        );
    }
    return {
        figura,
        alto: y0 + (fondo + (vuoto ? 1 : 0)) * h + r + 10,
        /** Il nodo più vicino a un punto toccato. */
        vicino: (x, y) => [...posti.keys()].find(n => Math.hypot(X(n) - x, Y(n) - y) < r + 7) ?? null
    };
}
/** Le regole della grammatica come elenco; `qui` accende quella in uso. */
export function elencoRegole(G, scrivi) {
    const righe = G.regole.map(r => el('li', {}, scrivi(r))),
        nodo = el('ul', { class: 'lab-regole' }, righe);
    return {
        nodo,
        accendi: regola =>
            righe.forEach((li, k) => {
                const { da, a } = G.regole[k];
                li.classList.toggle('qui', Boolean(regola) && regola.da === da && String(regola.a) === String(a));
            })
    };
}
/** Un campo per scrivere una parola: `al(testo)` risponde a ogni cambiamento. */
export function campoParola(nome, valore, al) {
    const campo = el('input', {
        type: 'text',
        value: valore,
        maxlength: 24,
        spellcheck: 'false',
        autocapitalize: 'none',
        autocomplete: 'off',
        oninput: () => al(campo.value)
    });
    return { nodo: el('label', { class: 'lab-campo' }, el('span', {}, nome), campo), campo };
}
