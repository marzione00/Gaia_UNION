// La prova per la classe (2.7.0): il docente sceglie le unità e ne ricava un collegamento, un codice QR e i fogli da
// stampare con le soluzioni a parte. Le versioni A, B, C e D hanno semi consecutivi, quindi quesiti diversi.
import { escapeHtml } from '../book/markdown.js';
import { svg } from '../quiz/figura.js';
import { html } from '../ui/html.js';
import { matematica } from './prova.js';
import { qrSvg } from './qr.js';

export const LETTERE = ['A', 'B', 'C', 'D'];
/** Il seme di ciascuna versione, dentro il limite degli indirizzi. */
export const semi = (seme, n) => LETTERE.slice(0, n).map((lettera, i) => ({ lettera, seme: (seme + i) % 1000000 }));

/** Alternative tanto brevi da stare su due colonne, per risparmiare carta. */
const corte = q => q.options.every(o => o.text.replace(/\\[a-zA-Z]+|[{}()\\]/g, '').length <= 24);
export function foglioTesto({ titolo, versione, sola, prova, link }) {
    return html`
        <section class="foglio testo" aria-label="Testo, versione ${versione.lettera}">
            <div class="capo">
                <div>
                    <h2>${escapeHtml(titolo)}${sola ? '' : ' · versione ' + versione.lettera}</h2>
                    <p>
                        ${prova.questions.length === 1 ? 'Un quesito' : prova.questions.length + ' quesiti'}. Una sola
                        risposta esatta: 1 punto se esatta, 0 se omessa, −0,25 se errata.
                    </p>
                </div>
                ${link ? qrSvg(link, 'Codice QR della prova, versione ' + versione.lettera) : ''}
            </div>
            <div class="compila">
                <span>Nome</span>
                <span>Classe</span>
                <span>Data</span>
            </div>
            <ol class="quesiti">
                ${prova.questions
                    .map(
                        q => html`
                            <li>
                                ${matematica(q.prompt)}${q.figura ? svg(q.figura) : ''}
                                <ol class="alternative${corte(q) ? ' corte' : ''}">
                                    ${q.options
                                        .map(
                                            o => html`
                                                <li>${matematica(o.text)}</li>
                                            `
                                        )
                                        .join('')}
                                </ol>
                            </li>
                        `
                    )
                    .join('')}
            </ol>
        </section>
    `;
}
export function foglioSoluzioni({ titolo, versioni }) {
    const n = versioni[0].prova.questions.length;
    const griglia = html`
        <div class="tabella">
            <table>
                <thead>
                    <tr>
                        <th scope="col">Quesito</th>
                        ${versioni
                            .map(
                                v => html`
                                    <th scope="col">Versione ${v.lettera}</th>
                                `
                            )
                            .join('')}
                    </tr>
                </thead>
                <tbody>
                    ${Array.from(
                        { length: n },
                        (_, i) => html`
                            <tr>
                                <th scope="row">${i + 1}</th>
                                ${versioni
                                    .map(
                                        v => html`
                                            <td>${v.prova.questions[i]?.correctOptionId || ''}</td>
                                        `
                                    )
                                    .join('')}
                            </tr>
                        `
                    ).join('')}
                </tbody>
            </table>
        </div>
    `;
    return html`
        <section class="foglio soluzioni" aria-label="Soluzioni">
            <h2>${escapeHtml(titolo)} · soluzioni</h2>
            <p>Semi: ${versioni.map(v => `${v.lettera} ${v.seme}`).join(', ')}.</p>
            ${griglia}${versioni
                .map(
                    v => html`
                        <h3>Versione ${v.lettera}</h3>
                        <ol class="quesiti">
                            ${v.prova.questions.map(q => `<li><b>${q.correctOptionId}.</b> ${matematica(q.options.find(o => o.id === q.correctOptionId).text)}<br>${matematica(q.explanation)}</li>`).join('')}
                        </ol>
                    `
                )
                .join('')}
        </section>
    `;
}
