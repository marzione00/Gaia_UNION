/** La tavola di verità come tabella: una colonna per lettera, una per ogni parte utile, le righe che si possono
 * scegliere. */
import { assegnazioni, parti, scrivi, valuta } from '../../discreta.js';
import { el } from '../comune.js';

const VALORE = v => (v ? 'V' : 'F');

/** `scegli(valori)` risponde a chi tocca una riga. */
export function tavola(scegli) {
    const testa = el('tr'),
        corpo = el('tbody'),
        nodo = el('div', { class: 'lab-scorre' }, el('table', { class: 'lab-righe' }, el('thead', {}, testa), corpo)),
        T = { nodo, righe: [] };

    T.leggi = (formule, nomi, vista) => {
        // le parti intermedie aiutano quando la formula è una sola
        const colonne = vista === 'tavola' ? parti(formule[0]) : formule;
        if (!colonne.length) colonne.push(formule[0]);
        const forte = k =>
            vista === 'segue' ? k === colonne.length - 1 : vista === 'confronto' || k === colonne.length - 1;
        testa.replaceChildren(
            ...nomi.map(n => el('th', { scope: 'col' }, n)),
            ...colonne.map((f, k) => el('th', { scope: 'col', class: forte(k) ? 'forte' : 'parte' }, scrivi(f)))
        );
        T.righe = assegnazioni(nomi).map(valori => {
            const esiti = formule.map(f => valuta(f, valori)),
                spenta = vista === 'segue' && !esiti.slice(0, -1).every(Boolean),
                contro = vista === 'segue' ? !spenta && !esiti.at(-1) : vista === 'confronto' && esiti[0] !== esiti[1],
                riga = el(
                    'tr',
                    {
                        tabindex: '0',
                        class: `${spenta ? 'spenta' : ''}${contro ? ' contro' : ''}`,
                        onclick: () => scegli(valori),
                        onkeydown: e => {
                            if (e.key !== 'Enter' && e.key !== ' ') return;
                            e.preventDefault();
                            scegli(valori);
                        }
                    },
                    nomi.map(n => el('td', { class: valori[n] ? 'v' : 'f' }, VALORE(valori[n]))),
                    colonne.map((f, k) => {
                        const v = valuta(f, valori);
                        return el('td', { class: `${v ? 'v' : 'f'} ${forte(k) ? 'forte' : 'parte'}` }, VALORE(v));
                    })
                );
            return { valori, esiti, riga };
        });
        corpo.replaceChildren(...T.righe.map(r => r.riga));
    };
    T.segna = valori => {
        for (const r of T.righe) {
            const qui = Object.entries(valori).every(([n, v]) => r.valori[n] === v);
            r.riga.classList.toggle('qui', qui);
            r.riga.setAttribute('aria-selected', String(qui));
        }
    };
    return T;
}
