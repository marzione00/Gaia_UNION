/** The exploration ship and its instruments. */
import { explorerMode, INSTRUMENTS, obtainedBy, onBoard, sectionsLeft } from '../../navigation/instruments.js';
import { clamp } from '../../renderer/math.js';
import { palette } from '../../ui/toolkit.js';
import { book, instrumentSections, renderer, ui } from '../core/context.js';
import { capital } from '../core/numbers.js';
import { state, store } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { moduleById } from '../core/units.js';
import { title } from '../frame/title.js';
import { openChapter, openCourse, route } from '../navigation/routes.js';

/** One line per instrument: how it came on board, or what to study to obtain it. */
function instrumentStatus(i, short = false) {
    const how = obtainedBy(i, store.data, instrumentSections),
        chapter = moduleById(i.unit)?.title || i.unit,
        { left, total } = sectionsLeft(i, store.data, instrumentSections);
    if (how)
        return {
            on: true,
            text: how === 'percorso' ? 'A bordo: percorso guidato completato.' : 'A bordo: capitolo letto per intero.'
        };
    if (!total)
        return {
            on: false,
            text: short
                ? 'Completa il percorso guidato.'
                : `Da ottenere: completa il percorso guidato dell’unità «${chapter}».`
        };
    return {
        on: false,
        text: short
            ? `Mancano ${left} sezioni su ${total} di «${chapter}», oppure il percorso guidato.`
            : `Da ottenere: leggi le ${total} sezioni del capitolo «${chapter}» (ne mancano ${left}) oppure completa il suo percorso guidato.`
    };
}

/** The instruments, two in a row on wide screens, in pages. */
function drawInstruments({ page, per, x, cols, cw, y0, ch, mobile }) {
    INSTRUMENTS.slice(page * per, (page + 1) * per).forEach((ins, k) => {
        const cx = x + (k % cols) * (cw + 16),
            cy = y0 + Math.floor(k / cols) * (ch + 12),
            st = instrumentStatus(ins, mobile),
            unit = moduleById(ins.unit);
        ui.panel(cx, cy, cw, ch, st.on ? palette.lime : palette.cyan, 0.9);
        ui.text(capital(ins.name), cx + 16, cy + 14, 'sub', st.on ? palette.pale : palette.muted);
        // Short phones keep one line of description, so the status always fits in the card.
        const descLines = mobile ? (ch >= 160 ? 4 : 1) : 2,
            y =
                cy +
                46 +
                18 *
                    wrapClipText(
                        capital(ins.measures) + '. Rivela: ' + ins.rows.join(', ') + '.',
                        cx + 16,
                        cy + 46,
                        cw - 32,
                        'micro',
                        palette.muted,
                        descLines
                    );
        // On phones the study button sits in the bottom right corner, beside the status, clear of the name.
        const study = !st.on && unit,
            side = study && mobile ? 112 : 0;
        wrapClipText(
            st.text,
            cx + 16,
            y + 4,
            cw - 32 - side,
            'micro',
            st.on ? palette.lime : palette.pale,
            Math.max(1, Math.floor((cy + ch - y - 8) / 18))
        );
        if (study) {
            const label = book?.has(ins.unit)
                ? mobile
                    ? 'CAPITOLO'
                    : 'LEGGI IL CAPITOLO'
                : mobile
                  ? 'UNITÀ'
                  : 'APRI L’UNITÀ';
            ui.button(
                'ship-study-' + ins.id,
                label,
                mobile ? cx + cw - 116 : cx + cw - 196,
                mobile ? cy + ch - 42 : cy + 10,
                mobile ? 100 : 180,
                32,
                () => (book?.has(ins.unit) ? openChapter(ins.unit) : openCourse(ins.unit)),
                { aria: 'Studia ' + unit.title + ' per ottenere ' + ins.the }
            );
        }
    });
}

function drawPages({ mobile, w, h, bw, page }) {
    ui.button(
        'ship-prev',
        'INDIETRO',
        mobile ? 18 : w - 2 * 130 - 40,
        h - 134,
        mobile ? bw : 120,
        36,
        () => {
            state.shipPage = page - 1;
        },
        { disabled: page === 0 }
    );
}

/** The exploration ship: instruments on board and to obtain, and the explorer mode. */
export function shipUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        board = onBoard(store.data, instrumentSections),
        explorer = explorerMode(store.data);
    title(
        'DIARIO ▸ NAVE',
        'La nave da esplorazione',
        mobile
            ? `Strumenti a bordo: ${board.size} di ${INSTRUMENTS.length}.`
            : `Strumenti a bordo: ${board.size} di ${INSTRUMENTS.length}. Ogni strumento si ottiene studiando un’unità e mostra una parte dei dati fisici dei pianeti.`
    );
    const x = mobile ? 18 : 40,
        ww = mobile ? w - 36 : w - 80,
        top = 238;
    ui.button(
        'ship-explorer',
        explorer ? 'MODALITÀ ESPLORATORE: SÌ' : 'MODALITÀ ESPLORATORE: NO',
        x,
        top,
        mobile ? ww : 320,
        38,
        () => {
            store.data.preferences.explorer = !explorer;
            store.save();
        },
        {
            active: explorer,
            aria: explorer
                ? 'Modalità esploratore attiva: i dati fisici compaiono con gli strumenti. Premi per mostrarli tutti.'
                : 'Modalità esploratore disattivata: i dati fisici sono tutti visibili. Premi per farli comparire con gli strumenti.'
        }
    );
    if (!mobile)
        wrapClipText(
            explorer
                ? 'I dati fisici compaiono quando lo strumento che li misura è a bordo.'
                : 'Tutti i dati fisici sono visibili, come in un archivio.',
            x + 340,
            top + 9,
            ww - 340,
            'micro',
            palette.muted,
            2
        );
    const y0 = top + 54,
        cols = w >= 1100 ? 2 : 1,
        cw = (ww - (cols - 1) * 16) / cols,
        ch = mobile ? Math.min(172, Math.max(112, h - y0 - 162)) : 128;
    const per = cols * Math.max(1, Math.floor((h - y0 - 150) / (ch + 12))),
        pages = Math.ceil(INSTRUMENTS.length / per),
        page = (state.shipPage = clamp(state.shipPage || 0, 0, pages - 1));
    drawInstruments({ page, per, x, cols, cw, y0, ch, mobile });
    const bw = mobile ? (w - 48) / 2 : 220;
    if (pages > 1) {
        drawPages({ mobile, w, h, bw, page });
        ui.button(
            'ship-next',
            'AVANTI',
            mobile ? 30 + bw : w - 160,
            h - 134,
            mobile ? bw : 120,
            36,
            () => {
                state.shipPage = page + 1;
            },
            { disabled: page === pages - 1 }
        );
    }
    const nb = mobile ? (w - 60) / 3 : 220;
    ui.button('ship-orbit', mobile ? 'PIANETA' : 'TORNA AL PIANETA', mobile ? 18 : 35, h - 88, nb, 39, () =>
        route('orbit')
    );
    ui.button(
        'ship-journal',
        mobile ? 'DIARIO' : 'DIARIO DI ESPLORAZIONE',
        mobile ? 30 + nb : 267,
        h - 88,
        nb,
        39,
        () => {
            state.journalTab = 'explore';
            state.scroll = 0;
            route('journal');
        }
    );
    ui.button(
        'ship-gaia',
        mobile ? 'GAIA' : 'NUCLEO DI GAIA',
        mobile ? 42 + 2 * nb : 499,
        h - 88,
        nb,
        39,
        () => route('gaia'),
        { aria: 'Apri il Nucleo di Gaia: la diagnosi di Lovelock dei pianeti misurati' }
    );
}

export function shipText() {
    const board = onBoard(store.data, instrumentSections);
    return (
        `La nave da esplorazione. Strumenti a bordo: ${board.size} di ${INSTRUMENTS.length}. Modalità esploratore ${explorerMode(store.data) ? 'attiva: i dati fisici compaiono con gli strumenti' : 'disattivata: i dati fisici sono tutti visibili'}. ` +
        INSTRUMENTS.map(
            i =>
                `${capital(i.name)}: ${i.verb || 'misura'} ${i.measures}; rivela ${i.rows.join(', ')}. ${instrumentStatus(i).text}`
        ).join(' ')
    );
}
