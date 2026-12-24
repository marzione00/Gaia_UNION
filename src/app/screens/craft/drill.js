/** The exercises on a station of the catalogue. */
import { CHAIN_STATIONS, chainExercises, chainStation } from '../../../craft/esercizi-catene.js';
import { clamp } from '../../../renderer.js';
import { systemForPlanet } from '../../../scene/systems.js';
import { C } from '../../../ui/toolkit.js';
import { book, renderer, ui, world } from '../../core/context.js';
import { say } from '../../core/messages.js';
import { state } from '../../core/state.js';
import { moduleById } from '../../core/units.js';
import { openCourse, openCraft } from '../../navigation/routes.js';

/** Exercises on a station of the catalogue (1.53.0, src/craft/esercizi-catene.js): the stores are those of the
 * open system when the station is there; they stay fixed while the student answers. */
export function openStationDrill(e) {
    const seed = (state.craftDrill?.seed || 0) + 1,
        life = world.craft?.system === e.system ? world.craft.life : null,
        live = life?.stations.find(s => s.entry.id === e.id) || null;
    state.craftDrill = {
        id: e.id,
        seed,
        i: 0,
        chosen: [],
        live: !!live,
        list: chainExercises(chainStation(e, live, seed), seed)
    };
}

/** From the card of a unit on the map: a station of the unit's system with exercises, or the first one. */
export function openUnitStationDrill(id) {
    const m = moduleById(id),
        sys = m ? systemForPlanet(m.planetIndex) : 0,
        e = CHAIN_STATIONS.find(x => x.system === sys) || CHAIN_STATIONS[0];
    openCraft(e.id);
    state.craftModel = e.id;
    openStationDrill(e);
}

/** One exercise at a time in a panel: question, four options, then the right answer and the worked solution. */
export function drillPanel(D, x, y, w, h, tint, compact) {
    const e = D.list[(D.i = clamp(D.i, 0, D.list.length - 1))],
        pick = D.chosen[D.i],
        answered = pick !== undefined,
        right = D.chosen.filter((c, i) => c === D.list[i].correct).length,
        done = D.chosen.filter(c => c !== undefined).length,
        bottom = y + h - 60,
        score = done ? ` · ESATTE ${right} SU ${done}` : '';
    ui.panel(x, y, w, h, tint, 0.9);
    let yy = y + 18;
    ui.tag(`ESERCIZIO ${D.i + 1} DI ${D.list.length}${score}`, x + 18, yy, tint);
    yy += 22;
    ui.tag(e.title.toUpperCase(), x + 18, yy, C.lime);
    yy += 26;
    const wrap = (t, tint, lh, style, max) => {
        const n = ui.wrap(t, x + 18, yy, w - 36, tint, lh, max, style);
        yy += lh * Math.max(1, n || 1) + 6;
    };
    const cols = compact ? 2 : 1,
        ow = (w - 36 - (cols - 1) * 6) / cols,
        rows = Math.ceil(e.options.length / cols),
        lines = (t, style) => renderer.multilineCount(t, w - 36, style, 99);
    // Once answered, the solution needs room: first the options give way, then the question.
    const solution = 40 + e.steps.reduce((a, t) => a + 17 * lines(t, 'micro') + 6, 0),
        room = bottom - yy,
        ask = (compact ? 17 : 19) * lines(e.prompt, compact ? 'micro' : 'mini') + 6;
    const showOpts = !answered || ask + rows * 46 + solution <= room,
        showAsk = !answered || ask + (showOpts ? rows * 46 : 0) + solution <= room;
    if (showAsk) wrap(e.prompt, C.pale, compact ? 17 : 19, compact ? 'micro' : 'mini', 12);
    if (showOpts) {
        const top = yy;
        e.options.forEach((o, k) => {
            ui.button(
                'drill-option-' + k,
                o,
                x + 18 + (k % cols) * (ow + 6),
                top + Math.floor(k / cols) * 46,
                ow,
                40,
                () => {
                    if (D.chosen[D.i] === undefined) {
                        D.chosen[D.i] = k;
                        if (!compact)
                            say(k === e.correct ? 'Esatto.' : 'La risposta corretta è ' + e.options[e.correct] + '.');
                    }
                },
                {
                    active: answered && k === e.correct,
                    disabled: answered && k !== e.correct && k !== pick,
                    small: true
                }
            );
            ui.buttons.at(-1).label = `Risposta ${'ABCD'[k]}: ${o}`;
        });
        yy = top + rows * 46 + 4;
    }
    if (answered) {
        wrap(
            pick === e.correct
                ? `Esatto: ${e.options[e.correct]}.`
                : `Hai scelto ${e.options[pick]}; la risposta corretta è ${e.options[e.correct]}.`,
            pick === e.correct ? C.lime : C.amber,
            18,
            'micro',
            3
        );
        for (const t of e.steps) {
            if (yy + 17 > bottom) break;
            wrap(t, C.muted, 17, 'micro', Math.max(1, Math.floor((bottom - yy) / 17)));
        }
    }
    const bw = 44,
        mw = (w - 36 - 2 * bw - 12) / 2,
        by = y + h - 52,
        chapter = book?.has(e.unit);
    ui.button('drill-prev', '◂', x + 18, by, bw, 38, () => D.i--, { disabled: D.i <= 0 });
    ui.buttons.at(-1).label = 'Esercizio precedente';
    ui.button('drill-card', 'Scheda', x + 24 + bw, by, mw, 38, () => (state.craftDrill = null), { small: true });
    ui.buttons.at(-1).label = 'Torna alla scheda del modello';
    ui.button('drill-unit', 'Unità', x + 30 + bw + mw, by, mw, 38, () => openCourse(e.unit), {
        active: true,
        small: true
    });
    ui.buttons.at(-1).label = 'Apri l’unità ' + (moduleById(e.unit)?.title || e.unit);
    ui.button('drill-next', '▸', x + w - 18 - bw, by, bw, 38, () => D.i++, { disabled: D.i >= D.list.length - 1 });
    ui.buttons.at(-1).label = 'Esercizio successivo';
}
