/** The places of the teaching modules seen from the exploration. */
import { arrivalText, moduleSignals, signalHere } from '../../moduli/segnali.js';
import { color } from '../../renderer/math.js';
import { theme } from '../../ui/toolkit.js';
import { distanceText } from '../../worlds/compass.js';
import { moduleShelf, renderer, ui, world } from '../core/context.js';
import { say } from '../core/messages.js';
import { state, store } from '../core/state.js';
import { exploreReady, selected } from '../core/units.js';

// Exploration of a generated surface: species and places of the planet, registered in the diary.
export const PLACE_KINDS = {
    vetta: 'Luogo · punto più alto',
    forma: 'Luogo · forma del paesaggio',
    costa: 'Luogo · costa',
    evento: 'Luogo · fenomeno raro',
    colonia: 'Luogo · colonia umana',
    villaggio: 'Luogo · villaggio nativo'
};

/** Colours of the signals of the teaching modules (1.91.0): golden while some module of the place is still to
 * read, pale once all are read. */
export const MODULE_TINT = color('#ffd27a'),
    MODULE_DONE = color('#a8ece0');

const moduleDone = (unit, m) => (m.sezioni?.length || 0) > 0 && moduleShelf.readCount(unit, m) >= m.sezioni.length;

/** Signals of the teaching modules in the zone (1.91.0, src/moduli/segnali.js), computed again when the zone or the
 * sections read change; the first arrival on each planet of a session says how many modules the zone holds. */
export function signalTick() {
    // The modules stand at the places of the zone of the base: a wild region of the planet (1.96.0) has none.
    const unit = selected()?.id,
        P = state.scene === 'surface' && exploreReady() && !world.surface.region ? moduleShelf?.planet(unit) : null;
    if (!P) {
        state.moduleSignals = null;
        state.signalBase = null;
        return;
    }
    const base = world.surface.key + ':' + store.data.read.length;
    if (state.signalBase !== base) {
        state.signalBase = base;
        state.moduleSignals = moduleSignals(world.surface, P, m => moduleDone(unit, m));
    }
    // The column of the place where the explorer stands is hidden, so that the place itself can be seen.
    const A = state.avatar,
        near =
            state.explore && A?.planet === state.selected && !A.aboard
                ? signalHere(state.moduleSignals, A.x, A.z)
                : null;
    state.signalNear = near && near.type !== 'base' ? near.id : null;
    state.moduleSignalKey =
        base + ':' + state.moduleSignals.map(g => (g.done ? 1 : 0)).join('') + ':' + (state.signalNear || '');
    if (state.moduleSignals.length && !(state.signalSaid ||= new Set()).has(state.selected)) {
        state.signalSaid.add(state.selected);
        say(arrivalText(state.moduleSignals));
    }
}

/** The places of the teaching modules still to read, seen from the exploration (1.91.0): over each column in front
 * of the camera a golden mark, kept below the bar at the top when the column rises behind it, and on wide screens
 * a label with the name and the distance for the five nearest. */
export function signalBeacons(mobile) {
    const sig = state.moduleSignals || [],
        A = state.avatar;
    if (!sig.length || !A || A.aboard) return;
    const w = renderer.w,
        h = renderer.h,
        top = mobile ? 104 : 88;
    const items = world.projections
        .filter(
            p => p.type === 'module' && p.depth > 0 && Number.isFinite(p.x) && p.x > 10 && p.x < w - 10 && sig[p.index]
        )
        .map(p => ({ p, g: sig[p.index], d: Math.hypot(sig[p.index].x - A.x, sig[p.index].z - A.z) }))
        .filter(o => o.d > 40)
        .sort((a, b) => a.d - b.d);
    // A mark that would cover the button ← of the row of levels is left out: the compass shows the place too.
    const up = ui.buttons.find(b => b.id === 'level-up'),
        hidden = (x, y) => up && x > up.x - 10 && x < up.x + up.w + 10 && y < up.y + up.h + 4;
    for (const { p } of items) {
        const y = Math.max(top, Math.min(p.y - 26, h - 150));
        if (hidden(p.x, y)) continue;
        renderer.rect(p.x - 2, y, 4, 17, MODULE_TINT);
        renderer.poly(
            [
                [p.x - 8, y + 16],
                [p.x + 8, y + 16],
                [p.x, y + 26]
            ],
            MODULE_TINT
        );
    }
    if (mobile) return;
    for (const { p, g, d } of items.slice(0, 5)) {
        const label = `${g.modules.length > 1 ? g.modules.length + ' MODULI' : 'MODULO'} · ${g.name} · ${distanceText(d)}`,
            tw = renderer.textWidth(label, 'mini') + 24,
            x = p.x - tw / 2,
            y = Math.max(top + 26, Math.min(p.y - 13, h - 150) + 8);
        if (x < 20 || x + tw > w - 370 || (y < 250 && x < 760) || y > h - 120) continue;
        renderer.roundRect(x, y, tw, 26, 13, color(theme.bg, 0.88), MODULE_TINT);
        ui.text(label, x + 12, y + 6, 'mini', MODULE_TINT);
    }
}
