/** «Riprendi»: the last activity, kept in the diary and opened again where it was left. */
import { splitKey } from '../../moduli/vista.js';
import { color } from '../../renderer/math.js';
import { palette, theme } from '../../ui/toolkit.js';
import { book, education, frontiera, moduleShelf, renderer, siteSearch, ui } from '../core/context.js';
import { labNames } from '../core/names.js';
import { state, store } from '../core/state.js';
import { moduleById, selected } from '../core/units.js';
import { apriFrontiera, openChapter, openCourse, route } from './routes.js';
import { searchData } from './search-index.js';

/** «Riprendi» (1.92.0): the last activity, kept in the diary (store.data.ultimo) and opened again where it was
 * left, from the bar at the top, from the menu of the phones and from the search of the site. */
const LAST_NAMES = {
    modulo: 'Modulo',
    capitolo: 'Capitolo del libro',
    unita: 'Unità',
    laboratorio: 'Laboratorio',
    pianeta: 'Esplorazione del pianeta',
    frontiera: 'Lezione di frontiera'
};

const LAST_WORDS = {
    modulo: 'il modulo',
    capitolo: 'il capitolo',
    unita: 'l’unità',
    laboratorio: 'il laboratorio',
    pianeta: 'l’esplorazione di',
    frontiera: 'la lezione'
};

export const resumeText = L => (L ? `Riprendi ${LAST_WORDS[L.k]} «${L.t}»` : 'Riprendi');

/** The share done of the last activity, when it can be measured: sections read of a module or of a chapter, stage
 * of a unit. */
function resumeProgress(L) {
    if (L?.k === 'modulo') {
        const m = moduleShelf?.entry(L.id);
        return m?.sezioni?.length ? moduleShelf.readCount(splitKey(L.id).unit, m) / m.sezioni.length : null;
    }
    if (L?.k === 'capitolo') {
        const s = (searchData.index?.capitoli?.[L.id] || []).filter(x => x[2] === 2);
        return s.length
            ? s.filter(x => store.data.read.includes('libro:' + L.id + '#' + x[0])).length / s.length
            : null;
    }
    if (L?.k === 'unita') {
        const r = store.data.courses?.[L.id],
            d = education?.byId?.get(L.id);
        return r && d?.steps?.length ? Math.min(1, ((r.stage || 0) + 1) / d.steps.length) : null;
    }
    return null;
}

export const resumeSub = L => {
    const p = resumeProgress(L);
    return LAST_NAMES[L.k] + (p !== null ? ` · avanzamento ${Math.round(p * 100)}%` : '');
};

export function resumeButton(x0, x1) {
    const L = store.data.ultimo,
        room = x1 - x0;
    if (!L || room < 170) return;
    const bw = Math.min(room, 330),
        bx = x1 - bw,
        p = resumeProgress(L);
    ui.button('resume', '▸ RIPRENDI · ' + L.t, bx, 23, bw, 36, resumeLast, { aria: resumeText(L) });
    if (p !== null) {
        renderer.rect(bx + 12, 54, bw - 24, 2, color(theme.line, 1));
        if (p > 0) renderer.rect(bx + 12, 54, (bw - 24) * p, 2, palette.lime);
    }
}

export function resumeLast() {
    const L = store.data.ultimo;
    if (!L) return;
    siteSearch?.hide();
    state.menu = false;
    if (L.k === 'modulo') moduleShelf?.openModule(L.id, { from: 'ricerca', section: L.s || null });
    else if (L.k === 'capitolo') openChapter(L.id, L.s || null);
    else if (L.k === 'unita') openCourse(L.id);
    else if (L.k === 'laboratorio' && labNames[L.id]) {
        state.lab = L.id;
        state.labCompare = null;
        route('lab');
    } else if (L.k === 'frontiera') apriFrontiera({ lezione: L.id, sezione: L.s || null });
    else if (L.k === 'pianeta') route('surface', { selected: Number(L.id), explore: true });
}

/** The activity on screen: a module, a chapter, a unit, a laboratory or the exploration of a planet, or null. */
function currentActivity() {
    const M = moduleShelf;
    if (M?.open && M.reader?.visible && M.reader.unit) {
        const m = M.entry(M.reader.unit);
        if (m) return { k: 'modulo', id: M.reader.unit, t: m.titolo, s: M.reader.current || null };
    }
    if (state.scene === 'libro' && book?.visible && book.unit) {
        const c = book.entry(book.unit);
        if (c) return { k: 'capitolo', id: c.unit, t: c.titolo, s: book.current || null };
    }
    if (state.scene === 'frontiera' && frontiera?.lettore.visible) {
        const l = frontiera.ammasso.lezione(frontiera.lettore.unit);
        if (l) return { k: 'frontiera', id: l.id, t: l.titolo, s: frontiera.lettore.current || null };
    }
    if (state.scene === 'mission' && education?.id) {
        const m = moduleById(education.id);
        if (m) return { k: 'unita', id: m.id, t: m.title };
    }
    if (state.scene === 'lab' && labNames[state.lab])
        return { k: 'laboratorio', id: state.lab, t: labNames[state.lab] };
    if (state.scene === 'surface' && state.explore)
        return { k: 'pianeta', id: String(state.selected), t: selected().title };
    return null;
}

/** Keeps the last activity in the diary when it changes. */
export function trackActivity() {
    const a = currentActivity();
    if (!a) return;
    const L = store.data.ultimo;
    if (L && L.k === a.k && L.id === a.id && (L.s || null) === (a.s || null)) return;
    store.data.ultimo = { k: a.k, id: a.id, t: a.t, ...(a.s ? { s: a.s } : {}), at: new Date().toISOString() };
    store.save();
}
