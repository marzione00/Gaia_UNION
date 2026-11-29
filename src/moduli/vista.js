/** The teaching modules of a planet on screen (1.82.0): the list of the modules, grouped by family, with filters
 * by family and level, and the module itself in the reading layer of the book (src/book/reader.js). Both are
 * HTML over the 3D scene, so the exploration under them keeps its place. The index of the modules
 * (content/moduli/index.json, written by scripts/moduli.mjs) is small; the text of a module is fetched when it
 * is opened, and its numbers are those of its planet (src/moduli/moduli.js). */
import { BookReader } from '../book/reader.js';
import { escapeHtml } from '../book/markdown.js';
import { TYPES, FAMILIES, LEVELS, moduleChapter, planetVars } from './moduli.js';

/** Key of a module in the reader and in the diary: unit and module, as «physics-16/m03». */
export const moduleKey = (unit, id) => unit + '/' + id;
export const splitKey = key => { const [unit, id] = String(key).split('/'); return { unit, id }; };

export class ModuleView {
    constructor({ index, fetchText, onClose, onGo = null, canGo = () => false, onChapter = () => {}, isRead = () => false, onRead = () => {}, onSolved = null, isSolved = () => false, top = () => 82 }) {
        Object.assign(this, { index, fetchText, onClose, onGo, canGo, onChapter, isRead, top });
        this.unit = null; this.open = false; this.moduleId = null; this.filter = 'tutti';
        this.root = Object.assign(document.createElement('div'), { className: 'libro moduli', hidden: true });
        this.root.setAttribute?.('role', 'region'); this.root.setAttribute?.('aria-label', 'Moduli del pianeta');
        document.body?.append?.(this.root);
        this.root.addEventListener?.('click', e => this.click(e));
        this.root.addEventListener?.('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); this.back(); } });
        this.reader = new BookReader({
            index: [], fetchText: path => this.chapter(path), onClose: () => this.back(),
            onUnit: (unit, anchor) => { if (unit.includes('/')) this.openModule(unit); else this.onChapter(unit, anchor); },
            onRead: (key, section) => onRead(key, section), isRead: (key, section) => isRead(key, section),
            onSolved: onSolved && ((key, exercise, value) => onSolved(key, exercise, value)), isSolved: (key, exercise) => isSolved(key, exercise),
            unitInfo: key => { const m = this.entry(key); return m ? { title: m.titolo, area: this.planet(splitKey(key).unit)?.area } : null; },
            top, labels: { close: 'Elenco dei moduli', closeShort: 'Elenco', region: 'Modulo didattico' }
        });
    }
    planet(unit) { return this.index?.pianeti?.[unit] || null; }
    has(unit) { return !!this.planet(unit)?.moduli?.length; }
    entry(key) { const { unit, id } = splitKey(key); return this.planet(unit)?.moduli.find(m => m.id === id) || null; }
    /** The module of planet `unit` that stands at place (type, index) of its zone, if any. */
    at(unit, type, index) { return this.planet(unit)?.moduli.find(m => m.luogo.type === type && m.luogo.index === index) || null; }
    /** The text of a module for the reader: its file with the numbers and names of its planet. */
    async chapter(path) {
        const unit = path.split('/').at(-2), P = this.planet(unit), m = P.moduli.find(x => x.file === path);
        const vars = planetVars(P.indice, { pianeta: P.pianeta, colonia: P.colonia, villaggio: P.villaggio });
        return moduleChapter(await this.fetchText(path), vars, { place: m.luogo.type === 'base' ? '' : m.luogo.name });
    }
    readCount(unit, m) { return (m.sezioni || []).filter(s => this.isRead(moduleKey(unit, m.id), s)).length; }
    /** Shows the list of the modules of `unit`. */
    showList(unit) {
        const P = this.planet(unit); if (!P) return;
        this.unit = unit; this.open = true; this.moduleId = null; this.reader.hide();
        this.root.style?.setProperty?.('--libro-top', this.top() + 'px'); this.root.hidden = false;
        const done = P.moduli.filter(m => m.sezioni?.length && this.readCount(unit, m) >= m.sezioni.length).length, hours = P.moduli.reduce((a, m) => a + m.minuti, 0) / 60;
        const chips = [['tutti', 'Tutti'], ...Object.entries(FAMILIES), ...Object.entries(LEVELS)].map(([k, v]) => `<button data-filtro="${k}" aria-pressed="${this.filter === k}">${escapeHtml(v)}</button>`).join('');
        const go = this.canGo(unit);
        const card = m => {
            const t = TYPES[m.tipo], read = this.readCount(unit, m), n = m.sezioni?.length || 0, key = moduleKey(unit, m.id);
            const state = !read ? 'Da leggere' : read >= n ? 'Letto ✓' : `Sezioni lette: ${read} di ${n}`;
            const place = m.luogo.type === 'base' ? 'Alla base delle stazioni' : 'Luogo: ' + m.luogo.name;
            return `<li class="moduli-voce" data-famiglia="${t.family}" data-livello="${m.livello}"><button class="moduli-apri" data-modulo="${key}"><span class="moduli-tipo">${escapeHtml(t.name)} · ${LEVELS[m.livello]} · ${m.minuti} min · ${m.parole.toLocaleString('it-IT')} parole</span><span class="moduli-titolo">${escapeHtml(m.titolo)}</span><span class="moduli-luogo">${escapeHtml(place)}</span><span class="moduli-stato">${state}</span></button>${go && m.luogo.type !== 'base' ? `<button class="moduli-vai" data-vai="${key}">Vai al luogo</button>` : ''}</li>`;
        };
        const groups = Object.entries(FAMILIES).map(([f, name]) => { const list = P.moduli.filter(m => TYPES[m.tipo].family === f); return list.length ? `<section class="moduli-famiglia" data-famiglia="${f}"><h2>${escapeHtml(name)}</h2><ul class="moduli-elenco">${list.map(card).join('')}</ul></section>` : ''; }).join('');
        this.root.innerHTML = `<main class="libro-pagina" tabindex="-1"><div class="libro-colonna">
 <div class="libro-strumenti-mobile"><button data-azione="chiudi">Stazioni</button></div>
 <header class="libro-testata"><p class="libro-occhiello">Moduli del pianeta · ${escapeHtml(P.area)}</p><h1>${escapeHtml(P.titolo)}</h1><p class="libro-sottotitolo">${escapeHtml(P.carta.angolo)}</p>
 <p class="libro-dati">${P.moduli.length} moduli di ${new Set(P.moduli.map(m => m.tipo)).size} tipi · ${P.parole.toLocaleString('it-IT')} parole · circa ${Math.round(hours)} ore · letti ${done} di ${P.moduli.length}</p></header>
 <div class="moduli-intro">${P.carta.filo.map(p => `<p>${escapeHtml(p)}</p>`).join('')}</div>
 <div class="moduli-filtri" role="group" aria-label="Filtra i moduli per famiglia o livello">${chips}</div>
 ${groups}
 <footer class="libro-piede"><button data-azione="chiudi">Torna alle stazioni</button></footer>
</div></main>`;
        this.applyFilter();
        this.root.querySelector('.libro-pagina')?.focus?.({ preventScroll: true });
    }
    applyFilter() {
        const f = this.filter;
        for (const li of this.root.querySelectorAll?.('.moduli-voce') || []) li.hidden = !(f === 'tutti' || li.dataset.famiglia === f || li.dataset.livello === f);
        for (const s of this.root.querySelectorAll?.('.moduli-famiglia') || []) s.hidden = ![...s.querySelectorAll('.moduli-voce')].some(li => !li.hidden);
        for (const b of this.root.querySelectorAll?.('[data-filtro]') || []) b.setAttribute('aria-pressed', String(b.dataset.filtro === f));
    }
    /** Opens module `key` («unit/mNN») in the reader. */
    openModule(key) {
        const { unit, id } = splitKey(key), P = this.planet(unit); if (!P || !this.entry(key)) return;
        this.unit = unit; this.open = true; this.moduleId = id; this.root.hidden = true;
        this.reader.index = P.moduli.map(m => ({ unit: moduleKey(unit, m.id), file: m.file, titolo: m.titolo }));
        this.reader.show(key);
    }
    /** One step back: from a module to the list, from the list out. */
    back() { if (this.moduleId) this.showList(this.unit); else this.close(); }
    close() { const was = this.open; this.open = false; this.moduleId = null; this.root.hidden = true; this.root.innerHTML = ''; this.reader.hide(); if (was) this.onClose?.(); }
    /** Hidden while a menu of the canvas is open. */
    setVisible(on) { const v = on ? '' : 'hidden'; this.root.style.visibility = v; this.reader.root.style.visibility = v; }
    click(e) {
        const a = e.target.closest('button,a'); if (!a || !this.root.contains(a)) return;
        if (a.dataset.azione === 'chiudi') { e.preventDefault(); this.close(); return; }
        if (a.dataset.filtro) { e.preventDefault(); this.filter = a.dataset.filtro; this.applyFilter(); return; }
        if (a.dataset.modulo) { e.preventDefault(); this.openModule(a.dataset.modulo); return; }
        if (a.dataset.vai) { e.preventDefault(); const m = this.entry(a.dataset.vai), unit = this.unit; this.close(); this.onGo?.(unit, m); }
    }
}
