/** Reading layer of the GAIA book: an HTML page shown over the 3D scene for the chapter of a unit.
 * Text is selectable and searchable, formulas are typeset by MathJax (vendor/mathjax, loaded on first use),
 * figures are inline SVG. The app owns routing: it calls `show(unit, section)` and `hide()`, and receives
 * `onClose`, `onUnit(unit, anchor)` (a link to another chapter or planet) and `onRead(unit, sectionId)`.
 * Each exercise has a «Risolto» button, enabled once its solution has been opened, that calls
 * `onSolved(unit, exerciseId, value)`; `expeditionNote(unit)` is the line on the expeditions shown at the
 * start of the exercises. */
import { avviso, risorsa } from '../lingua.js';
import { html } from '../ui/html.js';
import { aCapo } from './a-capo.js';
import { escapeHtml, parseChapter } from './markdown.js';

let mathjax = null;
/** Loads MathJax once, with the macros of the physics handout (\vect, \dd) and \un{…} for units. */
export function loadMathJax(base = risorsa('vendor/mathjax/')) {
    if (mathjax) return mathjax;
    globalThis.MathJax = {
        tex: {
            inlineMath: [['$', '$']],
            displayMath: [['$$', '$$']],
            macros: {
                vect: ['\\boldsymbol{#1}', 1],
                vers: ['\\hat{\\boldsymbol{#1}}', 1],
                dd: '\\,\\mathrm{d}',
                un: ['\\,\\mathrm{#1}', 1],
                ket: ['\\lvert #1\\rangle', 1],
                bra: ['\\langle #1\\rvert', 1],
                braket: ['\\langle #1\\,\\vert\\,#2\\rangle', 2],
                parte: ['\\class{p-#1}{#2}', 2],
                oiint: '\\mathop{\\unicode{x222F}}\\nolimits'
            },
            packages: { '[+]': ['boldsymbol'] }
        },
        loader: { load: ['[tex]/boldsymbol'], paths: { mathjax: base.replace(/\/$/, '') } },
        svg: { fontCache: 'global' },
        startup: { typeset: false }
    };
    mathjax = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = base + 'tex-svg.js';
        s.async = true;
        s.onload = () =>
            (globalThis.MathJax.startup?.promise || Promise.resolve()).then(() => resolve(globalThis.MathJax), reject);
        s.onerror = () => {
            mathjax = null;
            reject(new Error('MathJax non disponibile'));
        };
        document.head.append(s);
    });
    return mathjax;
}

/** A heading as plain text for the table of contents, without the dollars of its formulas: «$p$–$V$» becomes
 * «p–V» (1.92.0). */
export const plainTitle = s => String(s).replace(/\$([^$]*)\$/g, '$1');
export class BookReader {
    constructor({
        index,
        fetchText,
        onClose,
        onUnit,
        onRead,
        onMission = null,
        isRead = () => false,
        onSolved = null,
        isSolved = () => false,
        onReview = null,
        isReview = () => false,
        after = () => '',
        expeditionNote = () => '',
        unitInfo = () => null,
        top = () => 82,
        labels = {},
        leggi = parseChapter
    }) {
        // onReview and isReview (1.91.0): the button «Da rivedere» of each exercise; after(unit): HTML shown after the
        // text, before the links to the previous and next chapter, as the links of a module to other planets.
        // onMission(unit) (1.106.0): the button that opens the guided mission of the unit, with lab and quiz.
        Object.assign(this, {
            index,
            fetchText,
            onClose,
            onUnit,
            onRead,
            onMission,
            isRead,
            onSolved,
            isSolved,
            onReview,
            isReview,
            after,
            expeditionNote,
            unitInfo,
            top,
            leggi
        });
        // Words of the buttons and of the region; the teaching modules of the planets (1.82.0) use their own.
        this.labels = {
            close: 'Torna al pianeta',
            closeShort: 'Pianeta',
            region: 'Libro della galassia',
            toc: 'Indice del capitolo',
            risolto:
                'Segna un esercizio come risolto dopo aver confrontato il tuo svolgimento con la soluzione: è un’autovalutazione, e conta per le spedizioni del pianeta.',
            ...labels
        };
        this.cache = new Map();
        this.unit = null;
        this.visible = false;
        // Minimal DOMs (the Node application checks) may lack head, body or window events: the reader then stays inert.
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = 'src/book/reader.css';
        (document.head || document.body)?.append?.(css);
        this.root = Object.assign(document.createElement('div'), { className: 'libro', hidden: true });
        document.body?.append?.(this.root);
        this.root.addEventListener?.('click', e => this.click(e));
        // A formula inside a closed solution has no width until the solution opens (3.2.0).
        this.root.addEventListener?.(
            'toggle',
            e => {
                if (e.target.open) this.wideFormulas([e.target]);
            },
            true
        );
        this.root.addEventListener?.('keydown', e => {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                this.onClose?.();
            }
        });
        globalThis.addEventListener?.('beforeprint', () => {
            this.printOpen = [...this.root.querySelectorAll('details:not([open])')];
            this.printOpen.forEach(d => {
                d.open = true;
            });
        });
        globalThis.addEventListener?.('afterprint', () => {
            (this.printOpen || []).forEach(d => {
                d.open = false;
            });
            this.printOpen = [];
        });
    }
    has(unit) {
        return this.index.some(c => c.unit === unit);
    }
    entry(unit) {
        return this.index.find(c => c.unit === unit) || null;
    }
    /** Shows the chapter of `unit`, scrolling to `section` when given. Idempotent. */
    async show(unit, section = null) {
        this.root.style?.setProperty?.('--libro-top', this.top() + 'px');
        if (this.visible && this.unit === unit) {
            if (section && section !== this.section) this.scrollTo(section);
            return;
        }
        this.visible = true;
        this.unit = unit;
        this.section = section;
        this.root.hidden = false;
        const entry = this.entry(unit);
        if (!entry) {
            this.root.innerHTML = this.missing(unit);
            return;
        }
        this.root.innerHTML = html`
            <div class="libro-pagina">
                <div class="libro-colonna"><p class="libro-dati">Caricamento del capitolo…</p></div>
            </div>
        `;
        try {
            let chapter = this.cache.get(unit);
            if (!chapter) {
                chapter = this.leggi(await this.fetchText(entry.file));
                this.cache.set(unit, chapter);
            }
            if (this.unit !== unit) return;
            this.render(unit, entry, chapter);
            this.figures(entry.file.replace(/[^/]*$/, ''));
            this.monta(chapter);
            if (section) this.scrollTo(section);
            // Typesetting changes the height of the formulas: the sections up to the requested one are typeset
            // first, then the page scrolls there again and the rest is typeset in the background.
            await this.typeset(section);
            if (section && this.unit === unit && this.section === section) this.scrollTo(section);
        } catch (e) {
            this.root.innerHTML = html`
                <div class="libro-pagina">
                    <div class="libro-colonna">
                        <h1>Capitolo non disponibile</h1>
                        <p>${escapeHtml(e.message)}</p>
                        <button data-azione="chiudi">${escapeHtml(this.labels.close)}</button>
                    </div>
                </div>
            `;
        }
    }
    hide() {
        if (!this.visible) return;
        this.visible = false;
        this.unit = null;
        this.root.hidden = true;
        this.root.innerHTML = '';
        this.observer?.disconnect();
        this.figureObserver?.disconnect();
    }
    /** Called once the text is on the page: the frontier lessons light their laboratories here (3.2.0). */
    monta() {}
    missing(unit) {
        const info = this.unitInfo(unit);
        return html`
            <div class="libro-pagina">
                <div class="libro-colonna">
                    <p class="libro-occhiello">Il libro della galassia</p>
                    <h1>${escapeHtml(info?.title || unit)}</h1>
                    <p>
                        Il capitolo di questa unità è in preparazione. Il percorso guidato e le stazioni in superficie
                        restano disponibili.
                    </p>
                    <button data-azione="chiudi">Vai al pianeta</button>
                </div>
            </div>
        `;
    }
    render(unit, entry, ch) {
        const info = this.unitInfo(unit) || {},
            minutes = Math.max(1, Math.round(ch.words / 200)),
            sections = ch.toc.filter(t => t.level === 2);
        const toc = ch.toc
            .map(
                t => html`
                    <li>
                        <a
                            href="#"
                            data-anchor="${t.id}"
                            class="${t.level === 3 ? 'sotto' : ''}${this.isRead(unit, t.id) ? ' letta' : ''}"
                        >
                            ${escapeHtml(plainTitle(t.title))}
                        </a>
                    </li>
                `
            )
            .join('');
        const nota = avviso(entry),
            it = nota ? ' lang="it"' : '';
        const prev = this.index[this.index.indexOf(entry) - 1],
            next = this.index[this.index.indexOf(entry) + 1];
        this.root.innerHTML = html`
<nav class="libro-indice" aria-label="${escapeHtml(this.labels.toc)}"><h2>${escapeHtml(this.labels.toc)}</h2><ol${it}>${toc}</ol>
 <div class="libro-avanzamento"><span data-avanzamento></span><div class="libro-barra-progresso"><span data-barra></span></div></div>
 <div class="libro-azioni"><button data-azione="chiudi">${escapeHtml(this.labels.close)}</button><button data-azione="stampa">Stampa</button></div></nav>
<main class="libro-pagina" tabindex="-1" aria-label="${escapeHtml(this.labels.region)}"><div class="libro-colonna">
 <div class="libro-strumenti-mobile"><button class="libro-indice-mobile" data-azione="indice">Indice</button><button class="libro-chiudi-mobile" data-azione="chiudi">${escapeHtml(this.labels.closeShort)}</button></div>
 <header class="libro-testata"><p class="libro-occhiello">${escapeHtml(ch.meta.volume || 'Il libro della galassia')}${info.area ? ' · ' + escapeHtml(info.area) : ''}</p><h1>${escapeHtml((nota && entry.titolo) || ch.meta.titolo || info.title || unit)}</h1>${ch.meta.sottotitolo ? `<p class="libro-sottotitolo"${it}>${escapeHtml(ch.meta.sottotitolo)}</p>` : ''}${
     nota ? `<p class="libro-lingua">${escapeHtml(nota)}</p>` : ''
 }
 ${
     this.onMission
         ? html`
               <p class="libro-missione">
                   <button data-azione="missione">
                       Apri la missione dell’unità: lezione guidata, laboratorio e verifica
                   </button>
               </p>
           `
         : ''
 }
 <p class="libro-dati">${sections.length} sezioni · ${ch.figures.length ? ch.figures.length + (ch.figures.length === 1 ? ' figura · ' : ' figure · ') : ''}${ch.exercises.length} esercizi · circa ${ch.words.toLocaleString('it-IT')} parole, ${minutes} minuti di lettura${ch.meta.fonte ? ' · ' + escapeHtml(ch.meta.fonte) : ''}</p></header>
 <article class="libro-capitolo"${it}>${ch.html}</article>
 ${this.after(unit) || ''}
 <footer class="libro-piede"><div class="libro-navigazione">${
     prev ? `<a href="#" data-unit="${prev.unit}">◂ ${escapeHtml(prev.titolo)}</a>` : '<span></span>'
 }${next ? `<a href="#" data-unit="${next.unit}">${escapeHtml(next.titolo)} ▸</a>` : '<span></span>'}</div></footer>
</div></main>`;
        this.page = this.root.querySelector('.libro-pagina');
        this.exercises(unit);
        this.updateProgress();
        // A section counts as read once its end has stayed on screen for a second and a half (1.106.0): a jump from
        // the table of contents scrolls past the ends of the sections between, which before counted as read.
        this.observer?.disconnect();
        for (const t of (this.dwell || new Map()).values()) clearTimeout(t);
        this.dwell = new Map();
        const mark = id => {
            this.dwell.delete(id);
            if (!this.visible || this.unit !== unit) return;
            this.onRead?.(unit, id);
            this.root.querySelector(`.libro-indice a[data-anchor="${id}"]`)?.classList.add('letta');
            this.updateProgress();
        };
        this.observer = new IntersectionObserver(
            entries => {
                for (const e of entries) {
                    const id = e.target.dataset.fine;
                    if (!id) continue;
                    if (e.isIntersecting) {
                        if (!this.dwell.has(id))
                            this.dwell.set(
                                id,
                                setTimeout(() => mark(id), 1500)
                            );
                    } else if (this.dwell.has(id)) {
                        clearTimeout(this.dwell.get(id));
                        this.dwell.delete(id);
                    }
                }
            },
            { root: this.page, threshold: 0.1 }
        );
        for (const s of this.root.querySelectorAll('.libro-sezione')) {
            const end = document.createElement('div');
            end.dataset.fine = s.id;
            s.append(end);
            this.observer.observe(end);
        }
        // Highlight the section on screen in the table of contents.
        this.page.addEventListener('scroll', () => this.highlight(), { passive: true });
        this.highlight();
        this.page.focus({ preventScroll: true });
    }
    highlight() {
        const top = this.page.getBoundingClientRect().top + 80;
        let current = null;
        for (const h of this.root.querySelectorAll('.libro-sezione'))
            if (h.getBoundingClientRect().top <= top) current = h.id;
        for (const a of this.root.querySelectorAll('.libro-indice a'))
            a.classList.toggle('attiva', a.dataset.anchor === current);
        // The section on screen, which «Riprendi» (1.92.0) opens again.
        this.current = current;
    }
    /** Adds the «Risolto» button to every exercise and the expeditions line at the start of the exercises. */
    exercises(unit) {
        if (!this.onSolved) return;
        const section = this.root.querySelector('#esercizi');
        if (section)
            section.querySelector('h2')?.insertAdjacentHTML(
                'afterend',
                html`
                    <p class="libro-spedizioni" data-spedizioni></p>
                    <p class="libro-nota-spedizioni">${escapeHtml(this.labels.risolto)}</p>
                `
            );
        for (const ex of this.root.querySelectorAll('.libro-esercizio')) {
            const solution = ex.querySelector('details.libro-soluzione'),
                done = this.isSolved(unit, ex.id);
            const review = this.onReview ? this.isReview(unit, ex.id) : null,
                later =
                    review === null
                        ? ''
                        : html`
                              <button data-azione="rivedere" data-esercizio="${ex.id}" aria-pressed="${review}">
                                  ${review ? 'Da rivedere ✓' : 'Da rivedere'}
                              </button>
                          `;
            ex.insertAdjacentHTML(
                'beforeend',
                html`
                    <div class="libro-risolto-riga">
                        <button
                            data-azione="risolto"
                            data-esercizio="${ex.id}"
                            aria-pressed="${done}"
                            ${done || !solution ? '' : ' disabled'}
                        >
                            ${done ? 'Risolto ✓' : 'Segna come risolto'}
                        </button>
                        ${later}${done || !solution ? '' : '<span>Apri la soluzione per confrontarla con il tuo svolgimento.</span>'}
                    </div>
                `
            );
            // The button wakes up once the solution has been opened.
            solution?.addEventListener('toggle', () => {
                const b = ex.querySelector('[data-azione="risolto"]');
                if (solution.open && b) {
                    b.disabled = false;
                    ex.querySelector('.libro-risolto-riga > span')?.remove();
                }
            });
        }
    }
    updateProgress() {
        const all = [...this.root.querySelectorAll('.libro-sezione:not([hidden])')],
            read = all.filter(s => this.isRead(this.unit, s.id)).length,
            label = this.root.querySelector('[data-avanzamento]'),
            bar = this.root.querySelector('[data-barra]');
        if (label) label.textContent = `Sezioni lette: ${read} di ${all.length}`;
        if (bar) bar.style.width = (all.length ? (100 * read) / all.length : 0) + '%';
        const note = this.root.querySelector('[data-spedizioni]');
        if (note) note.textContent = this.expeditionNote(this.unit);
    }
    scrollTo(id, smooth = false) {
        const el = this.root.querySelector('#' + CSS.escape(id));
        if (el) {
            el.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'instant' });
            this.section = id;
        }
        this.root.classList.remove('indice-aperto');
    }
    async typeset(section = null) {
        const unit = this.unit;
        try {
            const MJ = await loadMathJax(),
                parts = [...this.root.querySelectorAll('.libro-capitolo > *')];
            const stop = section
                ? parts.findIndex(p => p.id === section || p.querySelector?.('#' + CSS.escape(section)))
                : -1;
            const first = parts.slice(0, Math.max(stop + 1, 2)),
                rest = parts.slice(first.length);
            if (first.length) {
                await MJ.typesetPromise(first);
                this.legaPunteggiatura(first);
                await this.wideFormulas(first);
            }
            if (section && this.unit === unit) this.scrollTo(section);
            // Long chapters: typeset the remaining sections a few at a time, keeping the page responsive.
            for (let i = 0; i < rest.length && this.unit === unit; i += 3) {
                const parti = rest.slice(i, i + 3);
                await MJ.typesetPromise(parti);
                this.legaPunteggiatura(parti);
                await this.wideFormulas(parti);
                await new Promise(r => setTimeout(r, 0));
            }
            if (this.unit === unit) this.root.dataset.formule = 'pronte';
        } catch (e) {
            this.root.dataset.formule = 'errore';
            console.warn('GAIA libro:', e.message);
        }
    }
    /** Lega a ogni formula il segno di interpunzione che la segue, perché non cada da solo all'inizio della riga dopo. */
    legaPunteggiatura(parts) {
        for (const p of parts)
            for (const c of p.querySelectorAll?.('mjx-container:not([display="true"])') || []) {
                const dopo = c.nextSibling,
                    segni = dopo?.nodeType === 3 && /^[.,;:!?)»”…]+/.exec(dopo.data)?.[0];
                if (!segni) continue;
                const unita = document.createElement('span');
                unita.className = 'libro-unita';
                c.replaceWith(unita);
                dopo.data = dopo.data.slice(segni.length);
                unita.append(c, segni);
            }
    }
    /** Formulas wider than their line (on phones) are broken before a relation; what is still too wide scrolls sideways. */
    async wideFormulas(parts) {
        const width = this.root.querySelector('.libro-capitolo')?.clientWidth || 0,
            MJ = globalThis.MathJax;
        if (!width || !MJ?.typesetPromise) return;
        const wide = [];
        for (const p of parts)
            for (const c of p.querySelectorAll?.('mjx-container') || []) {
                if (c.closest('.libro-a-capo')) continue;
                // Dentro un elenco o un passo la riga è più stretta della colonna: vale la larghezza del paragrafo che la contiene.
                const riga = c.closest('p, li, dd, .libro-formula'),
                    largo = c.closest('table') ? width : Math.min(width, riga?.clientWidth || width);
                if ((c.querySelector('svg')?.getBoundingClientRect().width || 0) > largo + 1) wide.push([c, largo]);
            }
        await aCapo(MJ, wide);
    }
    /** Loads the SVG figures of the chapter when they come near the screen (all of them before printing). */
    figures(base) {
        this.figureObserver?.disconnect();
        const load = async el => {
            if (el.dataset.stato) return;
            el.dataset.stato = 'carico';
            try {
                const svg = await this.fetchText(base + el.dataset.src);
                if (!/^\s*<svg[\s>]/.test(svg) || /<script|<foreignObject|\son\w+\s*=/i.test(svg))
                    throw new Error('figura non valida');
                el.innerHTML = svg;
                el.dataset.stato = 'pronta';
            } catch (e) {
                el.dataset.stato = 'errore';
                el.textContent = 'Figura non disponibile';
            }
        };
        const all = [...this.root.querySelectorAll('.libro-svg-esterno[data-src]')];
        this.loadAllFigures = () => Promise.all(all.map(load));
        if (typeof IntersectionObserver !== 'function') {
            this.loadAllFigures();
            return;
        }
        this.figureObserver = new IntersectionObserver(
            entries => {
                for (const e of entries)
                    if (e.isIntersecting) {
                        this.figureObserver.unobserve(e.target);
                        load(e.target);
                    }
            },
            { root: this.page, rootMargin: '900px 0px' }
        );
        for (const el of all) this.figureObserver.observe(el);
    }
    click(e) {
        const a = e.target.closest('a,button,[data-azione]');
        if (!a || !this.root.contains(a)) return;
        if (a.dataset.azione === 'chiudi') {
            e.preventDefault();
            this.onClose?.();
            return;
        }
        if (a.dataset.azione === 'missione') {
            e.preventDefault();
            this.onMission?.(this.unit);
            return;
        }
        if (a.dataset.azione === 'stampa') {
            e.preventDefault();
            Promise.resolve(this.loadAllFigures?.()).finally(() => print());
            return;
        }
        if (a.dataset.azione === 'indice') {
            e.preventDefault();
            this.root.classList.toggle('indice-aperto');
            return;
        }
        if (a.dataset.azione === 'risolto') {
            e.preventDefault();
            const value = a.getAttribute('aria-pressed') !== 'true';
            this.onSolved?.(this.unit, a.dataset.esercizio, value);
            a.setAttribute('aria-pressed', String(value));
            a.textContent = value ? 'Risolto ✓' : 'Segna come risolto';
            this.updateProgress();
            return;
        }
        if (a.dataset.azione === 'rivedere') {
            e.preventDefault();
            const value = a.getAttribute('aria-pressed') !== 'true',
                ex = a.closest('.libro-esercizio');
            this.onReview?.(
                this.unit,
                a.dataset.esercizio,
                ex?.querySelector('.libro-titolo-blocco')?.textContent ||
                    ex?.querySelector('.libro-etichetta')?.textContent ||
                    '',
                value
            );
            a.setAttribute('aria-pressed', String(value));
            a.textContent = value ? 'Da rivedere ✓' : 'Da rivedere';
            return;
        }
        if (a.dataset.unit) {
            e.preventDefault();
            this.onUnit?.(a.dataset.unit, a.dataset.anchor || null);
            return;
        }
        if (a.dataset.anchor) {
            e.preventDefault();
            this.scrollTo(a.dataset.anchor, true);
        }
    }
}
