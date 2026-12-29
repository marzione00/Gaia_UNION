/** Le Artes (3.23.0): le altre opere dell'autore, dove i temi di GAIA continuano per esteso. Il registro,
 * content/artes/registro.json, dice da quale pagina riprende ogni stazione della frontiera e ogni capitolo; nasce dai
 * rimandi scritti in sources/artes (tools/artes/LEGGIMI.md). Le pagine lasciano un posto vuoto con `posto`, che si riempie
 * quando il registro arriva: senza rete restano com'erano. */
import { escapeHtml } from './book/markdown.js';
import { LINGUA } from './lingua.js';
import { html } from './ui/html.js';

const REGISTRO = 'content/artes/registro.json';

/** La lingua di un'opera, quando è diversa da quella della pagina. */
const straniera = o => (o.lingua === 'it-en' || o.lingua === LINGUA ? '' : o.lingua),
    NOMI = { it: 'in italiano', en: 'in inglese' };
const collegamento = (indirizzo, dentro) =>
    `<li><a href="${escapeHtml(indirizzo)}" target="_blank" rel="noopener">${dentro}</a></li>`;

export class Artes {
    constructor({ opere, rimandi }) {
        this.opere = opere;
        this.rimandi = rimandi;
        this.per = new Map(opere.map(o => [o.id, o]));
    }
    /** Una pagina di un'opera: il suo titolo, poi l'opera, la lingua e il formato quando cambiano. */
    pagina({ opera, titolo, indirizzo }) {
        const o = this.per.get(opera),
            l = straniera(o),
            note = [o.nome, l && NOMI[l], /\.pdf$/.test(indirizzo) && 'PDF'].filter(Boolean);
        return collegamento(
            indirizzo,
            `<strong${l ? ` lang="${l}"` : ''}>${escapeHtml(titolo)}</strong><small>${escapeHtml(note.join(' · '))}</small>`
        );
    }
    opera(o) {
        const l = straniera(o);
        return collegamento(
            o.indirizzo,
            `<strong>${escapeHtml(o.nome)}</strong><span>${escapeHtml(o.testo)}</span>${l ? `<small>${NOMI[l]}</small>` : ''}`
        );
    }
    riquadro(testa, voci) {
        return voci.length
            ? html`
                  <section class="artes">
                      ${testa}
                      <ul>
                          ${voci.join('')}
                      </ul>
                  </section>
              `
            : '';
    }
    /** Le quattro forme di un posto: il seguito di un luogo già scritto, quello di una stazione in allestimento, le opere di
     * una galassia, tutte le opere. */
    scrivi(forma, id) {
        const pagine = (this.rimandi[id] || []).map(r => this.pagina(r));
        if (forma === 'luogo') return this.riquadro('<h3>Continua nelle Artes</h3>', pagine);
        if (forma === 'attesa') return this.riquadro('<h3>Nel frattempo, nelle Artes</h3>', pagine);
        if (forma === 'galassia')
            return this.riquadro(
                '<h3>Nelle Artes</h3>',
                this.opere.filter(o => o.galassia === id).map(o => this.opera(o))
            );
        return this.riquadro(
            '<h2>Le Artes</h2><p class="fr-dove">Le altre opere dell’autore riprendono per esteso i temi di GAIA. Le stazioni e molti capitoli indicano la pagina da cui continuare.</p>',
            this.opere.map(o => this.opera(o))
        );
    }
}

let artes = null,
    attesa = null;
const riempi = () => {
    for (const p of document.querySelectorAll?.('[data-artes]:empty') || [])
        p.innerHTML = artes.scrivi(...p.dataset.artes.split(':'));
};
/** Legge il registro una volta sola, con la funzione della pagina che lo chiede. */
export function caricaArtes(leggi) {
    attesa ||= leggi(REGISTRO)
        .then(r => {
            artes = new Artes(r);
            const foglio = document.createElement('link');
            foglio.rel = 'stylesheet';
            foglio.href = 'src/artes.css';
            (document.head || document.body)?.append?.(foglio);
            riempi();
        })
        .catch(e => {
            attesa = null;
            console.warn('GAIA Artes:', e.message);
        });
    return attesa;
}
/** Il posto di un riquadro nella pagina: `luogo`, `attesa` e `galassia` vogliono il nome, `opere` le elenca tutte. */
export const posto = (forma, id = '') =>
    `<div data-artes="${forma}:${escapeHtml(id)}">${artes ? artes.scrivi(forma, id) : ''}</div>`;
