/** The teaching modules of a planet on screen (1.82.0): the list of the modules, grouped by family, with filters
 * by family and level, and the module itself in the reading layer of the book (src/book/reader.js). Both are
 * HTML over the 3D scene, so the exploration under them keeps its place. The index of the modules
 * (content/moduli/index.json, written by scripts/moduli.mjs) is small; the text of a module is fetched when it
 * is opened, and its numbers are those of its planet (src/moduli/moduli.js). */
import { escapeHtml } from '../book/markdown.js';
import { BookReader } from '../book/reader.js';
import { avviso } from '../lingua.js';
import { html } from '../ui/html.js';
import { catalogueOf, conceptWeights, DISCIPLINES, relatedModules, sharedWords } from './biblioteca.js';
import { FAMILIES, LEVELS, moduleChapter, planetVars, TYPES } from './moduli.js';

/** Key of a module in the reader and in the diary: unit and module, as «physics-16/m03». */
export const moduleKey = (unit, id) => unit + '/' + id;
export const splitKey = key => {
    const [unit, id] = String(key).split('/');
    return { unit, id };
};

export class ModuleView {
    constructor({
        index,
        fetchText,
        onClose,
        onGo = null,
        canGo = () => false,
        onChapter = () => {},
        isRead = () => false,
        onRead = () => {},
        onSolved = null,
        isSolved = () => false,
        onReview = null,
        isReview = () => false,
        onOpen = () => {},
        onLibrary = () => {},
        onList = () => {},
        labels = {},
        top = () => 82
    }) {
        // onOpen(key) and onLibrary() (1.91.0): a module opened, for the list of the recent ones, and the way back to
        // the library of the modules when the module was opened from there.
        Object.assign(this, {
            index,
            fetchText,
            onClose,
            onGo,
            canGo,
            onChapter,
            isRead,
            onOpen,
            onLibrary,
            onList,
            top
        });
        // Le parole dei pulsanti dell'elenco e l'avviso della sua apertura (2.7.0): la versione leggera è senza stazioni.
        this.labels = {
            chiudi: 'Torna alle stazioni',
            chiudiBreve: 'Stazioni',
            biblioteca: 'Tutti i moduli della galassia',
            ...labels
        };
        this.unit = null;
        this.open = false;
        this.moduleId = null;
        this.filter = 'tutti';
        this.from = null;
        this.root = Object.assign(document.createElement('div'), { className: 'libro moduli', hidden: true });
        document.body?.append?.(this.root);
        this.root.addEventListener?.('click', e => this.click(e));
        this.root.addEventListener?.('keydown', e => {
            if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                this.back();
            }
        });
        this.reader = new BookReader({
            index: [],
            fetchText: path => this.chapter(path),
            onClose: () => this.back(),
            onUnit: (unit, anchor) => {
                if (unit.includes('/')) this.openModule(unit);
                else this.onChapter(unit, anchor);
            },
            onRead: (key, section) => onRead(key, section),
            isRead: (key, section) => isRead(key, section),
            onSolved: onSolved && ((key, exercise, value) => onSolved(key, exercise, value)),
            isSolved: (key, exercise) => isSolved(key, exercise),
            onReview: onReview && ((key, exercise, title, value) => onReview(key, exercise, title, value)),
            isReview: (key, exercise) => isReview(key, exercise),
            after: key => this.relatedHtml(key),
            unitInfo: key => {
                const m = this.entry(key);
                return m ? { title: m.titolo, area: this.planet(splitKey(key).unit)?.area } : null;
            },
            top,
            labels: {
                close: 'Elenco dei moduli',
                closeShort: 'Elenco',
                region: 'Modulo didattico',
                toc: 'Indice del modulo'
            }
        });
    }
    planet(unit) {
        return this.index?.pianeti?.[unit] || null;
    }
    has(unit) {
        return !!this.planet(unit)?.moduli?.length;
    }
    entry(key) {
        const { unit, id } = splitKey(key);
        return this.planet(unit)?.moduli.find(m => m.id === id) || null;
    }
    /** The module of planet `unit` that stands at place (type, index) of its zone, if any. */
    at(unit, type, index) {
        return this.planet(unit)?.moduli.find(m => m.luogo.type === type && m.luogo.index === index) || null;
    }
    /** The text of a module for the reader: its file with the numbers and names of its planet. */
    async chapter(path) {
        const unit = path.split('/').at(-2),
            P = this.planet(unit),
            m = P.moduli.find(x => x.file === path);
        const vars = planetVars(P.indice, { pianeta: P.pianeta, colonia: P.colonia, villaggio: P.villaggio });
        return moduleChapter(await this.fetchText(path), vars, { place: m.luogo.type === 'base' ? '' : m.luogo.name });
    }
    readCount(unit, m) {
        return (m.sezioni || []).filter(s => this.isRead(moduleKey(unit, m.id), s)).length;
    }
    /** Shows the list of the modules of `unit`. */
    showList(unit) {
        const P = this.planet(unit);
        if (!P) return;
        this.unit = unit;
        this.open = true;
        this.moduleId = null;
        this.reader.hide();
        this.root.style?.setProperty?.('--libro-top', this.top() + 'px');
        this.root.hidden = false;
        const done = P.moduli.filter(m => m.sezioni?.length && this.readCount(unit, m) >= m.sezioni.length).length,
            hours = P.moduli.reduce((a, m) => a + m.minuti, 0) / 60;
        const chips = [['tutti', 'Tutti'], ...Object.entries(FAMILIES), ...Object.entries(LEVELS)]
            .map(
                ([k, v]) => html`
                    <button data-filtro="${k}" aria-pressed="${this.filter === k}">${escapeHtml(v)}</button>
                `
            )
            .join('');
        const go = this.canGo(unit),
            nota = P.moduli.some(m => avviso(m))
                ? 'I testi di questa pagina e dei suoi moduli per ora esistono soltanto in italiano; titoli e concetti sono tradotti.'
                : '',
            it = nota ? ' lang="it"' : '';
        const card = m => {
            const t = TYPES[m.tipo],
                read = this.readCount(unit, m),
                n = m.sezioni?.length || 0,
                key = moduleKey(unit, m.id);
            const state = !read ? 'Da leggere' : read >= n ? 'Letto ✓' : `Sezioni lette: ${read} di ${n}`;
            const place = m.luogo.type === 'base' ? 'Alla base delle stazioni' : 'Luogo: ' + m.luogo.name;
            return html`
                <li class="moduli-voce" data-famiglia="${t.family}" data-livello="${m.livello}">
                    <button class="moduli-apri" data-modulo="${key}">
                        <span class="moduli-tipo">
                            ${escapeHtml(t.name)} · ${LEVELS[m.livello]} · ${m.minuti} min ·
                            ${m.parole.toLocaleString('it-IT')} parole
                        </span>
                        <span class="moduli-titolo">${escapeHtml(m.titolo)}</span>
                        <span class="moduli-luogo">${escapeHtml(place)}</span>
                        <span class="moduli-stato">${state}</span>
                    </button>
                    ${
                        go && m.luogo.type !== 'base'
                            ? html`
                                  <button class="moduli-vai" data-vai="${key}">Vai al luogo</button>
                              `
                            : ''
                    }
                </li>
            `;
        };
        const groups = Object.entries(FAMILIES)
            .map(([f, name]) => {
                const list = P.moduli.filter(m => TYPES[m.tipo].family === f);
                return list.length
                    ? html`
                          <section class="moduli-famiglia" data-famiglia="${f}">
                              <h2>${escapeHtml(name)}</h2>
                              <ul class="moduli-elenco">
                                  ${list.map(card).join('')}
                              </ul>
                          </section>
                      `
                    : '';
            })
            .join('');
        this.root.innerHTML = `<main class="libro-pagina" tabindex="-1" aria-label="Moduli del pianeta"><div class="libro-colonna">
 <div class="libro-strumenti-mobile"><button data-azione="chiudi">${escapeHtml(this.labels.chiudiBreve)}</button></div>
 <header class="libro-testata"><p class="libro-occhiello">Moduli del pianeta · ${escapeHtml(P.area)}</p><h1>${escapeHtml(P.titolo)}</h1><p class="libro-sottotitolo"${it}>${escapeHtml(P.carta.angolo)}</p>
 <p class="libro-dati">${P.moduli.length} moduli di ${new Set(P.moduli.map(m => m.tipo)).size} tipi · ${P.parole.toLocaleString('it-IT')} parole · circa ${Math.round(hours)} ore · letti ${done} di ${P.moduli.length}</p></header>
 ${
     nota
         ? html`
               <p class="libro-lingua">${escapeHtml(nota)}</p>
           `
         : ''
 }
 <div class="moduli-intro"${it}>${P.carta.filo
     .map(
         p => html`
             <p>${escapeHtml(p)}</p>
         `
     )
     .join('')}</div>
 <div class="moduli-filtri" role="group" aria-label="Filtra i moduli per famiglia o livello">${chips}</div>
 ${groups}
 <footer class="libro-piede"><button data-azione="chiudi">${escapeHtml(this.labels.chiudi)}</button>${this.labels.biblioteca ? ` <button data-azione="biblioteca">${escapeHtml(this.labels.biblioteca)}</button>` : ''}</footer>
</div></main>`;
        this.applyFilter();
        this.root.querySelector('.libro-pagina')?.focus?.({ preventScroll: true });
        this.onList?.(unit);
    }
    applyFilter() {
        const f = this.filter;
        for (const li of this.root.querySelectorAll?.('.moduli-voce') || [])
            li.hidden = !(f === 'tutti' || li.dataset.famiglia === f || li.dataset.livello === f);
        for (const s of this.root.querySelectorAll?.('.moduli-famiglia') || [])
            s.hidden = ![...s.querySelectorAll('.moduli-voce')].some(li => !li.hidden);
        for (const b of this.root.querySelectorAll?.('[data-filtro]') || [])
            b.setAttribute('aria-pressed', String(b.dataset.filtro === f));
    }
    /** Opens module `key` («unit/mNN») in the reader, at `section` when given. Opened from the library of the
     * modules (`from` 'biblioteca', 1.91.0), the way back leads there instead of to the list of the planet. */
    openModule(key, { from, section = null } = {}) {
        const { unit, id } = splitKey(key),
            P = this.planet(unit);
        if (!P || !this.entry(key)) return;
        if (from !== undefined) this.from = from;
        this.unit = unit;
        this.open = true;
        this.moduleId = id;
        this.root.hidden = true;
        this.reader.labels = {
            ...this.reader.labels,
            ...(this.from === 'biblioteca'
                ? { close: 'Biblioteca dei moduli', closeShort: 'Biblioteca' }
                : this.from === 'ricerca'
                  ? { close: 'Chiudi il modulo', closeShort: 'Chiudi' }
                  : { close: 'Elenco dei moduli', closeShort: 'Elenco' })
        };
        this.reader.index = P.moduli.map(m => ({
            unit: moduleKey(unit, m.id),
            file: m.file,
            titolo: m.titolo,
            italiano: m.italiano
        }));
        if (this.reader.visible && this.reader.unit !== key) this.reader.hide();
        this.reader.show(key, section);
        this.onOpen?.(key);
    }
    /** One step back: from a module to the list (or to the library), from the list out; a module opened from the
     * search of the site or from «Riprendi» (1.92.0) closes. */
    back() {
        if (this.moduleId && this.from === 'biblioteca') {
            this.close();
            this.onLibrary?.();
            return;
        }
        if (this.moduleId && this.from === 'ricerca') {
            this.close();
            return;
        }
        if (this.moduleId) this.showList(this.unit);
        else this.close();
    }
    close() {
        const was = this.open;
        this.open = false;
        this.moduleId = null;
        this.from = null;
        this.root.hidden = true;
        this.root.innerHTML = '';
        this.reader.hide();
        if (was) this.onClose?.();
    }
    /** The modules of other planets that treat concepts close to those of module `key` (1.91.0,
     * src/moduli/biblioteca.js), as the block «Lo stesso concetto altrove» at the end of the module. */
    relatedHtml(key) {
        if (!this.index?.pianeti) return '';
        this.catalogue ||= catalogueOf(this.index);
        this.weights ||= conceptWeights(this.catalogue);
        const near = relatedModules(this.catalogue, key, { weights: this.weights });
        if (!near.length) return '';
        const item = ({ entry: e, shared }) => html`
            <li class="moduli-voce">
                <a href="#" class="moduli-apri" data-unit="${e.key}">
                    <span class="moduli-tipo">
                        ${escapeHtml(DISCIPLINES[e.discipline] || '')} · ${escapeHtml(e.planet)} ·
                        ${escapeHtml(e.typeName)}
                    </span>
                    <span class="moduli-titolo">${escapeHtml(e.title)}</span>
                    <span class="moduli-luogo">
                        Concetti in comune: ${escapeHtml(sharedWords(e, shared).join(', '))}
                    </span>
                </a>
            </li>
        `;
        return html`
            <section class="moduli-collegati" aria-label="Lo stesso concetto altrove">
                <h2>Lo stesso concetto altrove</h2>
                <p class="moduli-collegati-nota">
                    Moduli di altri pianeti che lavorano su concetti vicini a quelli di questo modulo.
                </p>
                <ul class="moduli-elenco">
                    ${near.map(item).join('')}
                </ul>
            </section>
        `;
    }
    /** Hidden while a menu of the canvas is open. */
    setVisible(on) {
        const v = on ? '' : 'hidden';
        this.root.style.visibility = v;
        this.reader.root.style.visibility = v;
    }
    click(e) {
        const a = e.target.closest('button,a');
        if (!a || !this.root.contains(a)) return;
        if (a.dataset.azione === 'chiudi') {
            e.preventDefault();
            this.close();
            return;
        }
        if (a.dataset.azione === 'biblioteca') {
            e.preventDefault();
            this.close();
            this.onLibrary?.();
            return;
        }
        if (a.dataset.filtro) {
            e.preventDefault();
            this.filter = a.dataset.filtro;
            this.applyFilter();
            return;
        }
        if (a.dataset.modulo) {
            e.preventDefault();
            this.openModule(a.dataset.modulo);
            return;
        }
        if (a.dataset.vai) {
            e.preventDefault();
            const m = this.entry(a.dataset.vai),
                unit = this.unit;
            this.close();
            this.onGo?.(unit, m);
        }
    }
}
