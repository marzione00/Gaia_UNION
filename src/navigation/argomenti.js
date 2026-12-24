/** L'elenco degli argomenti (3.1.0): le unità raccolte per area, nell'ordine di studio, con quello che è già stato
 * fatto. Qui si prepara soltanto l'HTML del foglio; la pagina lo mostra e risponde ai tocchi (src/app.js). */
import { escapeHtml } from '../book/markdown.js';
import { html } from '../ui/html.js';
import { DISCIPLINE_HEX } from '../ui/toolkit.js';

const percento = q => Math.round(100 * Math.max(0, Math.min(1, q || 0)));
/** Quanta parte dell'unità è fatta: i moduli letti pesano metà, il percorso l'altra metà. */
export function quota(p, stato) {
    const corso = stato === 'complete' ? 1 : stato === 'experiment' ? 0.6 : stato === 'started' ? 0.3 : 0,
        letti = p?.total ? p.read / p.total : 0;
    return p?.total ? (corso + letti) / 2 : corso;
}
/** Che cosa è stato fatto, a parole. */
export function fatto(p, stato) {
    const corso = {
        complete: 'percorso completato',
        experiment: 'esperimento registrato',
        started: 'percorso iniziato'
    }[stato];
    const parti = [p?.total ? `moduli letti ${p.read} di ${p.total}` : '', corso || ''].filter(Boolean);
    return parti.join(' · ') || 'da iniziare';
}
/** Le sezioni dell'elenco: `unita(i)` dà l'unità del pianeta `i`, o null se il filtro la esclude. */
export function sezioni(aree, unita) {
    return aree
        .map((a, id) => ({
            id,
            nome: a.name,
            settore: a.sector,
            unita: a.units.map(unita).filter(Boolean),
            tutte: a.units.length
        }))
        .filter(s => s.unita.length)
        .sort((a, b) => a.settore - b.settore || a.id - b.id);
}
export function elenco(sez, { discipline, scelta = null, vuoto = '' } = {}) {
    if (!sez.length)
        return html`
            <p class="vuoto">${escapeHtml(vuoto)}</p>
        `;
    return sez
        .map(s => {
            const q = percento(s.unita.reduce((a, u) => a + u.quota, 0) / s.unita.length),
                finite = s.unita.filter(u => u.stato === 'complete').length;
            const n = s.unita.length;
            return html`
                <section style="--c:${DISCIPLINE_HEX[s.settore]}">
                    <header style="--c:${DISCIPLINE_HEX[s.settore]}">
                        <i class="anello" style="--q:${q}" role="img" aria-label="${q}%"></i>
                        <h2>
                            <small>${escapeHtml(discipline[s.settore])}</small>
                            ${escapeHtml(s.nome)}
                        </h2>
                        <span>${finite ? `${finite} di ${n} completate` : n === 1 ? 'una unità' : `${n} unità`}</span>
                    </header>
                    <ul>
                        ${s.unita
                            .map(
                                u => html`
                                    <li
                                        class="${u.id === scelta ? 'scelta' : ''}"
                                        style="--c:${DISCIPLINE_HEX[s.settore]}"
                                    >
                                        <button type="button" class="unita" data-azione="unita" data-unita="${u.id}">
                                            <span class="codice">${escapeHtml(u.codice)}</span>
                                            <span class="titolo">${escapeHtml(u.titolo)}</span>
                                            <span class="fatto">${escapeHtml(u.fatto)}</span>
                                            <span class="barra" aria-hidden="true">
                                                <i style="--q:${percento(u.quota)}"></i>
                                            </span>
                                        </button>
                                        ${
                                            u.capitolo
                                                ? html`
                                                      <button
                                                          type="button"
                                                          class="lezione"
                                                          data-azione="capitolo"
                                                          data-unita="${u.id}"
                                                          aria-label="${escapeHtml('Leggi il capitolo ' + u.titolo)}"
                                                      >
                                                          Capitolo
                                                      </button>
                                                  `
                                                : ''
                                        }
                                    </li>
                                `
                            )
                            .join('')}
                    </ul>
                </section>
            `;
        })
        .join('');
}
