/** The three expeditions of a planet and their progress. */
import { expeditionProgress } from '../../../navigation/expeditions.js';
import { color } from '../../../renderer/math.js';
import { palette, theme } from '../../../ui/toolkit.js';
import { book, catalogue, expeditionLists, renderer, ui } from '../../core/context.js';
import { capital } from '../../core/numbers.js';
import { state, store } from '../../core/state.js';
import { moduleById, sectorColors } from '../../core/units.js';
import { openChapter, openCourse } from '../../navigation/routes.js';

let expeditionCache = { key: '', map: new Map() };

/** Progress of the three expeditions of planet `index`, cached until the save changes. */
export function expeditionsOf(index) {
    const key = store.data.updatedAt + '|' + store.data.solved.length;
    if (expeditionCache.key !== key) expeditionCache = { key, map: new Map() };
    const unit = catalogue.modules[index]?.id;
    if (!expeditionCache.map.has(index))
        expeditionCache.map.set(index, unit ? expeditionProgress(unit, store.data, expeditionLists) : []);
    return expeditionCache.map.get(index);
}

/** One line on the expeditions of a unit, for the book and the diary. */
export function expeditionLine(unit, withHead = true) {
    const m = moduleById(unit);
    if (!m) return '';
    const parts = expeditionsOf(m.planetIndex).map(x =>
        x.kind === 'attesa'
            ? `${x.place} in attesa del capitolo`
            : `${x.place} ${x.done ? 'completata' : x.solved + ' di ' + x.total}`
    );
    return (withHead ? 'Spedizioni del pianeta: ' : '') + parts.join('; ') + '.';
}

const EXPEDITION_HOW = {
    libro: x => x.levelName + ' del capitolo',
    percorso: () => 'domande del percorso guidato',
    attesa: () => 'in attesa del capitolo di matematica'
};

export function expeditionStatus(x) {
    return x.kind === 'attesa' ? 'in attesa' : x.done ? 'completata' : `${x.solved} di ${x.total}`;
}

function expeditionsIntro(m) {
    return book?.has(m.id)
        ? `Gli esercizi del capitolo «${m.title}», in tre livelli. Un esercizio conta quando lo segni come risolto nel libro, dopo aver confrontato il tuo svolgimento con la soluzione.`
        : 'Questa unità di matematica è senza capitolo; la spedizione in orbita usa le domande del percorso guidato, corrette dal percorso stesso.';
}

/** The three expeditions of the planet in orbit, in place of the unit panel. */
export function expeditionsPanel(m, mobile) {
    // Short screens leave the introduction to the screen reader text and pack the cards closer, so the panel
    // stays above the buttons.
    const w = renderer.w,
        short = renderer.h < 700,
        tint = sectorColors[m.sector],
        list = expeditionsOf(state.selected),
        intro = short ? '' : expeditionsIntro(m);
    const pw = mobile ? w - 36 : 420,
        px = mobile ? 18 : w - pw - 36,
        py = mobile ? 108 : 247,
        line = 18,
        introRows = intro ? renderer.multilineCount(intro, pw - 36, 'micro') : 0,
        ch = 92,
        gap = short ? 6 : 10;
    const ph = 56 + introRows * line + 8 + list.length * (ch + gap) + 4;
    ui.panel(px, py, pw, ph, tint, 0.92);
    ui.tag(pw < 330 ? 'Spedizioni' : 'Spedizioni del pianeta', px + 18, py + 18, tint);
    ui.button(
        'expeditions-close',
        'CHIUDI',
        px + pw - 104,
        py + 8,
        86,
        32,
        () => {
            state.expeditionsFor = null;
        },
        { aria: 'Chiudi le spedizioni e torna alla scheda dell’unità' }
    );
    if (intro) ui.wrap(intro, px + 18, py + 48, pw - 36, palette.muted, line, 8, 'micro');
    list.forEach((x, k) => {
        const y = py + 56 + introRows * line + 8 + k * (ch + gap),
            on = x.done,
            color2 = on ? palette.lime : x.kind === 'attesa' ? palette.dim : palette.pale;
        renderer.roundRect(
            px + 12,
            y,
            pw - 24,
            ch,
            10,
            color(theme.raised, 0.55),
            on ? palette.lime : color(theme.line, 1)
        );
        ui.text(x.name, px + 26, y + 12, 'mini', color2);
        ui.text(expeditionStatus(x), px + pw - 26, y + 13, 'micro', on ? palette.lime : palette.muted, {
            align: 'right'
        });
        ui.text(capital(EXPEDITION_HOW[x.kind](x)), px + 26, y + 36, 'micro', palette.muted);
        const bar = pw - 24 - 28 - (x.kind === 'attesa' ? 0 : 124),
            frac = x.total ? x.solved / x.total : 0;
        if (x.kind !== 'attesa') renderer.rect(px + 26, y + 66, bar, 8, color(theme.line, 0.9));
        if (frac) renderer.rect(px + 26, y + 66, bar * frac, 8, on ? palette.lime : tint);
        if (x.kind === 'libro') {
            ui.button(
                'expedition-' + x.level,
                'ESERCIZI',
                px + pw - 132,
                y + 52,
                106,
                32,
                () => openChapter(m.id, x.next || expeditionLists[m.id][x.level][0]),
                { aria: 'Apri nel libro gli ' + x.levelName + ' della ' + x.name.toLowerCase() }
            );
        }
        if (x.kind === 'percorso') {
            ui.button('expedition-' + x.level, 'DOMANDE', px + pw - 132, y + 52, 106, 32, () => openCourse(m.id, 4), {
                aria: 'Apri le domande del percorso guidato'
            });
        }
    });
}

export function expeditionsText(m) {
    return (
        'Spedizioni del pianeta ' +
        m.title +
        '. ' +
        expeditionsIntro(m) +
        ' ' +
        expeditionsOf(state.selected)
            .map(x => `${x.name}, ${EXPEDITION_HOW[x.kind](x)}: ${expeditionStatus(x)}.`)
            .join(' ')
    );
}
