/** The page of the search of the whole site (1.92.0): a field and the results in groups, an HTML page over the
 * scene as the library of the modules. It opens from the button CERCA of the bar at the top, with the key / or
 * with Ctrl+K; with the field empty it shows «Riprendi», the modules and units opened last and the pages of the
 * site. The arrows move among the results, Enter opens the first one from the field, Escape closes the page. The
 * entries and their order come from src/navigation/ricerca.js; src/app.js turns the `go` of an entry into a route. */
import { escapeHtml } from '../book/markdown.js';
import { html } from '../ui/html.js';
import { searchAll } from './ricerca.js';

const MORE = 40;

export class SiteSearch {
    constructor({
        entries = () => [],
        load = () => Promise.resolve(),
        onGo = () => {},
        onClose = () => {},
        resume = () => null,
        recent = () => [],
        top = () => 82
    }) {
        Object.assign(this, { entries, load, onGo, onClose, resume, recent, top });
        this.visible = false;
        this.query = '';
        this.open = {};
        this.shown = [];
        this.loading = false;
        this.loaded = false;
        this.root = Object.assign(document.createElement('div'), {
            className: 'libro moduli cerca-sito',
            hidden: true
        });
        this.root.setAttribute?.('role', 'dialog');
        this.root.setAttribute?.('aria-modal', 'true');
        this.root.setAttribute?.('aria-label', 'Cerca nel sito');
        document.body?.append?.(this.root);
        this.root.addEventListener?.('click', e => this.click(e));
        this.root.addEventListener?.('input', e => {
            if (e.target.matches?.('[data-cerca-sito]') && e.target.value !== this.query) {
                this.query = e.target.value;
                this.open = {};
                this.results();
            }
        });
        this.root.addEventListener?.('submit', e => {
            e.preventDefault();
            this.go(0);
        });
        this.root.addEventListener?.('keydown', e => this.key(e));
    }
    /** Shows the page with the field ready for typing, and loads the rest of the index the first time. */
    show(query = null) {
        if (query !== null) {
            this.query = query;
            this.open = {};
        }
        if (!this.visible) {
            this.visible = true;
            this.root.hidden = false;
            this.root.style?.setProperty?.('--libro-top', this.top() + 'px');
            this.root.innerHTML = html`
                <main class="libro-pagina" tabindex="-1">
                    <div class="libro-colonna">
                        <div class="libro-strumenti-mobile"><button data-azione="chiudi">Chiudi</button></div>
                        <form class="cerca-sito-campo" role="search">
                            <label class="biblioteca-campo biblioteca-testo">
                                <span>Cerca in GAIA</span>
                                <input
                                    type="search"
                                    data-cerca-sito
                                    value="${escapeHtml(this.query)}"
                                    placeholder="per esempio entropia, Keplero, faro, felce"
                                    autocomplete="off"
                                    aria-describedby="cerca-sito-aiuto"
                                />
                            </label>
                        </form>
                        <p class="biblioteca-nota" id="cerca-sito-aiuto">
                            Pagine, unità, capitoli e loro sezioni, moduli, percorsi, laboratori, aree della mappa,
                            luoghi e specie dei 125 pianeti. Invio apre il primo risultato, le frecce scorrono l'elenco,
                            Esc chiude.
                        </p>
                        <div data-risultati-sito aria-live="polite"></div>
                        <footer class="libro-piede"><button data-azione="chiudi">Chiudi la ricerca</button></footer>
                    </div>
                </main>
            `;
        }
        this.results();
        const input = this.root.querySelector('[data-cerca-sito]');
        input?.focus?.({ preventScroll: true });
        input?.select?.();
        if (!this.loaded && !this.loading) {
            this.loading = true;
            this.load()
                .then(
                    () => {
                        this.loaded = true;
                    },
                    () => {
                        this.loaded = true;
                    }
                )
                .finally(() => {
                    this.loading = false;
                    if (this.visible) this.results();
                });
        }
    }
    hide() {
        if (!this.visible) return;
        this.visible = false;
        this.root.hidden = true;
        this.root.innerHTML = '';
    }
    setVisible(on) {
        this.root.style.visibility = on ? '' : 'hidden';
    }
    /** One result: a button that opens it, and for modules and units a second way in. */
    item(e) {
        const i = this.shown.push(e) - 1;
        const extra =
            e.go.to === 'module'
                ? html`
                      <button class="moduli-vai" data-luogo="${i}">Vai al luogo</button>
                  `
                : e.go.to === 'unit'
                  ? html`
                        <button class="moduli-vai" data-pianeta="${i}">Pianeta</button>
                    `
                  : '';
        return html`
            <li class="moduli-voce">
                <button class="moduli-apri cerca-sito-voce" data-i="${i}">
                    <span class="moduli-tipo">${escapeHtml(e.sub)}</span>
                    <span class="moduli-titolo">${escapeHtml(e.title)}</span>
                </button>
                ${extra}
            </li>
        `;
    }
    group(name, list, more = '') {
        return list.length
            ? html`
                  <section class="biblioteca-sezione">
                      <h2>${escapeHtml(name)}</h2>
                      <ul class="moduli-elenco">
                          ${list.map(e => this.item(e)).join('')}
                      </ul>
                      ${more}
                  </section>
              `
            : '';
    }
    results() {
        const box = this.root.querySelector('[data-risultati-sito]');
        if (!box) return;
        this.shown = [];
        const q = this.query.trim();
        if (q.length < 2) {
            const R = this.resume(),
                recent = this.recent(),
                pages = this.entries().filter(e => e.kind === 'pagina');
            box.innerHTML =
                (R ? this.group('Riprendi', [R]) : '') +
                this.group('Aperti di recente', recent) +
                this.group('Pagine del sito', pages);
            return;
        }
        const groups = searchAll(this.entries(), q, { limit: 5 });
        const total = groups.reduce((a, g) => a + g.total, 0);
        const head = html`
            <p class="biblioteca-conteggio">
                ${total ? `${total.toLocaleString('it-IT')} risultati` : 'Nessun risultato'}${this.loading ? ' · caricamento dei luoghi, delle specie e delle sezioni…' : ''}
            </p>
        `;
        box.innerHTML =
            head +
            groups
                .map(g => {
                    const n = this.open[g.kind] || 5,
                        list = g.all.slice(0, n);
                    const more =
                        g.total > n
                            ? html`
                                  <button class="cerca-sito-altri" data-gruppo="${g.kind}">
                                      Mostra altri ${Math.min(MORE, g.total - n)} di ${g.total}
                                  </button>
                              `
                            : '';
                    return this.group(`${g.name} · ${g.total}`, list, more);
                })
                .join('') +
            (total
                ? ''
                : '<p class="biblioteca-nota">Prova con una parola sola o con un sinonimo; la ricerca ignora gli accenti e le maiuscole.</p>');
    }
    /** Opens result `i` of those on screen (`how`: 'luogo' or 'pianeta' for the second way in). */
    go(i, how = null) {
        const e = this.shown[i];
        if (!e) return;
        this.hide();
        this.onGo(
            how === 'luogo'
                ? { ...e.go, to: 'module-place' }
                : how === 'pianeta'
                  ? { to: 'planet', id: e.go.id }
                  : e.go,
            e
        );
    }
    click(e) {
        const a = e.target.closest('button');
        if (!a || !this.root.contains(a)) return;
        e.preventDefault();
        if (a.dataset.azione === 'chiudi') {
            this.onClose();
            return;
        }
        if (a.dataset.gruppo) {
            this.open[a.dataset.gruppo] = (this.open[a.dataset.gruppo] || 5) + MORE;
            this.results();
            this.root.querySelector(`[data-gruppo="${a.dataset.gruppo}"]`)?.focus?.();
            return;
        }
        if (a.dataset.luogo) {
            this.go(Number(a.dataset.luogo), 'luogo');
            return;
        }
        if (a.dataset.pianeta) {
            this.go(Number(a.dataset.pianeta), 'pianeta');
            return;
        }
        if (a.dataset.i) this.go(Number(a.dataset.i));
    }
    key(e) {
        if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            this.onClose();
            return;
        }
        if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
        const items = [...this.root.querySelectorAll('.cerca-sito-voce')],
            at = items.indexOf(document.activeElement);
        if (!items.length) return;
        e.preventDefault();
        if (e.key === 'ArrowDown') items[Math.min(items.length - 1, at + 1)].focus();
        else if (at <= 0) this.root.querySelector('[data-cerca-sito]')?.focus();
        else items[at - 1].focus();
    }
}
