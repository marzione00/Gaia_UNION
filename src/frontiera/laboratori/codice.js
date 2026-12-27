/** Un programma mostrato riga per riga (3.12.0): le righe si accendono e possono portare un'annotazione a destra. */
import { el } from './comune.js';

/** `scrivi(righe)` cambia il testo, `accendi(classe, quali)` segna le righe contate da zero, `annota(k, testo)` scrive accanto. */
export function codice(nome) {
    const nodo = el('ol', { class: 'lab-codice con-note', 'aria-label': nome });
    let voci = [];
    return {
        nodo,
        scrivi(righe) {
            voci = righe.map(r => {
                const nota = el('span', { class: 'nota-riga' });
                return { nota, li: el('li', {}, el('code', {}, r || ' '), nota) };
            });
            nodo.replaceChildren(...voci.map(v => v.li));
        },
        accendi: (classe, quali) => voci.forEach((v, k) => v.li.classList.toggle(classe, quali.includes(k))),
        annota: (k, testo) => voci[k] && (voci[k].nota.textContent = testo)
    };
}
