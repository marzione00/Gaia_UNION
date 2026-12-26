/** La tabella di una relazione: una casella da accendere o spegnere per ogni coppia. */
import { daRighe } from '../../discreta.js';
import { el } from '../comune.js';

/** Restituisce il nodo, la relazione `R` e `leggi(conf)` per ricominciare; `cambiata()` risponde a ogni tocco. */
export function caselle(cambiata) {
    const tabella = el('table', { class: 'lab-caselle' }),
        C = { nodo: el('div', { class: 'lab-scorre' }, tabella), R: [], x: [], y: [] };
    let bottoni = [];

    C.leggi = ({ righe, nomi, x = nomi, y = nomi }) => {
        Object.assign(C, { R: daRighe(righe), x, y });
        bottoni = C.R.map((riga, a) =>
            riga.map((_, b) =>
                el('button', {
                    type: 'button',
                    'aria-label': `${x[a]}, ${y[b]}`,
                    onclick: () => {
                        C.R[a][b] = 1 - C.R[a][b];
                        cambiata();
                    }
                })
            )
        );
        tabella.replaceChildren(
            el('tr', {}, el('td'), ...y.map(n => el('th', { scope: 'col' }, n))),
            ...x.map((n, a) => el('tr', {}, el('th', { scope: 'row' }, n), ...bottoni[a].map(b => el('td', {}, b))))
        );
    };
    /** Accende le caselle della relazione e mette in risalto quelle date come `[riga, colonna]`. */
    C.segna = (scelte = []) =>
        bottoni.forEach((riga, a) =>
            riga.forEach((b, k) => {
                b.setAttribute('aria-pressed', String(Boolean(C.R[a][k])));
                b.classList.toggle(
                    'scelta',
                    scelte.some(([p, q]) => p === a && q === k)
                );
            })
        );
    return C;
}
