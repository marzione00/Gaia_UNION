/** Le cinque galassie della frontiera nella prima pagina della versione leggera (3.13.1): disegni piccoli e collegamenti, che
 * arrivano dopo l'elenco delle unità senza farlo aspettare. */
import { escapeHtml as e } from '../book/markdown.js';
import { indirizzo } from '../frontiera/ammasso.js';
import { html } from '../ui/html.js';
import { json } from './fogli.js';

/** Finché i disegni mancano, e dove la rete non li porta, resta il collegamento all'elenco delle galassie. */
export const vetrina = () => html`
    <section class="vetrina" aria-labelledby="vetrina-titolo">
        <h2 id="vetrina-titolo">La frontiera: argomenti dell’università</h2>
        <p>
            Cinque galassie con lezioni e laboratori di livello universitario.
            <a href="#/frontiera">Apri l’elenco delle galassie</a>
        </p>
        <ul></ul>
    </section>
`;

export async function riempiVetrina(sezione) {
    const [{ tracciato }, { galassie }] = await Promise.all([
        import('../frontiera/forme.js'),
        json('content/frontiera/index.json')
    ]);
    sezione.querySelector('ul').innerHTML = galassie
        .map(
            g => html`
                <li>
                    <a href="${indirizzo({ galassia: g.id })}" style="--tinta: ${g.colore}">
                        <svg viewBox="0 0 160 160" aria-hidden="true"><path d="${tracciato(g)}" /></svg>
                        <strong>${e(g.nome)}</strong>
                        <span>${e(g.materia)}</span>
                    </a>
                </li>
            `
        )
        .join('');
}
