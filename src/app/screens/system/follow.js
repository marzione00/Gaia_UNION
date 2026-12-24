/** «Che cosa succede»: the panel of the followed object with its live numbers. */
import { CRAFT_BY_ID } from '../../../craft/registry.js';
import { whatHappens } from '../../../craft/succede.js';
import { instrumentForRow } from '../../../navigation/instruments.js';
import { color } from '../../../renderer.js';
import { followFrame } from '../../../scene/world/follow.js';
import { C, caseLabel } from '../../../ui/toolkit.js';
import { book, catalogue, renderer, ui, world } from '../../core/context.js';
import { state } from '../../core/state.js';
import { wrapClipText } from '../../core/text.js';
import { moduleById } from '../../core/units.js';
import { enterPlanet, openCourse, openCraft, stopFollow } from '../../navigation/routes.js';
import { CRAFT_STYLE } from '../craft/craft.js';
import { openStationDrill } from '../craft/drill.js';
import { cardReveal } from '../orbit/physics.js';

/** «Che cosa succede» (1.58.0): the live numbers of the followed object and the concept of a unit worked out on
 * them (src/craft/succede.js), right of the object on wide screens and under it on phones. */
function followView(F) {
    const sub = { ...F.subject };
    if (sub.kind === 'planet' && sub.unit) {
        const index = sub.unit.index,
            m = catalogue.modules[index],
            reveal = cardReveal(index);
        sub.unit = m ? { id: m.id, title: m.title, index } : null;
        // The rows measured by the instruments of the ship stay hidden until they are on board, as on the physical card.
        if (reveal) {
            sub.hidden = {};
            for (const label of ['Luce', 'Temperatura', 'Pressione', 'Effetto serra'])
                if (!reveal(label))
                    sub.hidden[label] = 'da misurare con ' + (instrumentForRow(label)?.the || 'uno strumento di bordo');
        }
    }
    return { sub, v: whatHappens(sub) };
}

/** The panel as text, for the accessible layer. */
export function followText() {
    const { v } = followView(world.followed);
    return (
        `Che cosa succede: ${v.tag.toLowerCase()}, ${v.title}. ` +
        (v.pages || [v])
            .map(
                p =>
                    (p.label ? caseLabel(p.label) + '. ' : '') +
                    p.rows.map(([l, x]) => l + ': ' + x).join('; ') +
                    `. Il concetto, ${p.concept.title}: ${p.concept.text}`
            )
            .join(' ')
    );
}

export function followPanel(F, areaTint, close = stopFollow, closeLabel = null) {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        { sub, v } = followView(F),
        hex = v.style && CRAFT_STYLE[v.style] ? CRAFT_STYLE[v.style][2] : sub.kind === 'star' ? '#ffae5c' : null,
        tint = hex ? color(hex) : areaTint;
    const { x, y, w: pw, h: ph } = followFrame(w, h).panel,
        short = mobile && h < 700,
        compact = mobile || ph < 520;
    ui.panel(x, y, pw, ph, tint, 0.92);
    ui.tag(v.tag, x + 18, y + 19, tint);
    ui.button('follow-close', 'CHIUDI', x + pw - 16 - 78, y + 11, 78, 28, close, { small: true });
    ui.buttons.at(-1).label =
        closeLabel ||
        (close === stopFollow
            ? 'Smetti di seguire e torna alla vista del sistema'
            : 'Chiudi il pannello e torna all’esplorazione');
    let yy = y + 46;
    // Phones and low windows show the numbers and the concept one at a time.
    const page = compact ? state.followPage || 'numeri' : 'tutto';
    if (compact) {
        ui.button(
            'follow-page',
            page === 'numeri' ? 'CONCETTO' : 'NUMERI',
            x + pw - 16 - 100,
            y + 42,
            100,
            28,
            () => {
                state.followPage = page === 'numeri' ? 'concetto' : 'numeri';
            },
            { small: true }
        );
        ui.buttons.at(-1).label = page === 'numeri' ? 'Mostra il concetto' : 'Mostra i numeri';
        wrapClipText(v.title, x + 18, yy, pw - 36 - 110, 'mini', C.pale, 1);
        yy += 28;
    } else {
        const n = renderer.multilineCount(v.title, pw - 36, 'sub', 2);
        wrapClipText(v.title, x + 18, yy, pw - 36, 'sub', C.pale, 2);
        yy += n * 25 + 2;
    }
    if (v.subtitle && !short && !(compact && v.pages)) {
        wrapClipText(v.subtitle, x + 18, yy, pw - 36, 'micro', hex ? color(hex) : C.lime, 1);
        yy += 20;
    }
    // Planets with an atmosphere (1.59.0) have three pages: orbit, atmosphere and sky.
    const tab = v.pages ? v.pages.find(p => p.key === state.followTab) || v.pages[0] : v;
    if (v.pages) {
        const n = v.pages.length,
            tw = (pw - 36 - (n - 1) * 6) / n;
        v.pages.forEach((p, k) => {
            ui.button(
                'follow-tab-' + p.key,
                p.label,
                x + 18 + k * (tw + 6),
                yy,
                tw,
                26,
                () => {
                    state.followTab = p.key;
                },
                { small: true, active: p === tab }
            );
            ui.buttons.at(-1).label = 'Mostra ' + caseLabel(p.label).toLowerCase();
        });
        yy += 34;
    }
    if (page !== 'concetto') {
        // Live numbers: label on the left, value on the right on up to two lines, as many as the panel holds.
        const vx = x + (mobile ? Math.round(Math.min(150, pw * 0.44)) : 140),
            vw = x + pw - 18 - vx;
        for (const [label, value] of tab.rows) {
            const n = Math.max(
                renderer.multilineCount(value, vw, 'micro', 2),
                renderer.multilineCount(label, vx - x - 24, 'micro', 2)
            );
            if (yy + n * 15 > y + ph - 60) break;
            ui.wrap(label, x + 18, yy, vx - x - 24, C.muted, 15, 2, 'micro');
            ui.wrap(value, vx, yy, vw, C.pale, 15, 2, 'micro');
            yy += n * 15 + 5;
        }
    }
    if (page !== 'numeri') {
        // The concept, with the formula worked out on the numbers above.
        if (page === 'tutto') {
            yy += 4;
            renderer.rect(x + 18, yy, pw - 36, 1, color(hex || '#9fd8c6', 0.35));
            yy += 10;
        }
        // Short phones keep the unit title for the button and give its line to the text.
        ui.tag('IL CONCETTO', x + 18, yy, tint);
        yy += 18;
        if (!short) {
            const n = mobile ? 1 : renderer.multilineCount(tab.concept.title, pw - 36, 'micro', 2);
            ui.wrap(tab.concept.title, x + 18, yy, pw - 36, C.pale, 15, n, 'micro');
            yy += n * 15 + 4;
        }
        const lh = short ? 14 : 15,
            room = Math.floor((y + ph - 60 - yy) / lh);
        if (room > 0) ui.wrap(tab.concept.text, x + 18, yy, pw - 36, C.muted, lh, room, 'micro');
    }
    // The unit of the concept, then the exercises of a station, the catalogue or the planet of a unit.
    const bw = (pw - 38) / 2,
        unit = moduleById(tab.concept.unit),
        chapter = !!unit && !!book?.has(unit.id);
    ui.button('follow-unit', 'APRI L’UNITÀ', x + 16, y + ph - 52, bw, 38, () => openCourse(unit.id), {
        active: true,
        small: mobile,
        disabled: !unit
    });
    ui.buttons.at(-1).label = 'Apri l’unità «' + tab.concept.title + '»';
    const e = v.catalog ? CRAFT_BY_ID.get(v.catalog) : null;
    if (v.drill && e) {
        ui.button(
            'follow-drill',
            'ESERCIZI',
            x + 22 + bw,
            y + ph - 52,
            bw,
            38,
            () => {
                openCraft(e.id);
                state.craftModel = e.id;
                openStationDrill(e);
            },
            { small: mobile }
        );
        ui.buttons.at(-1).label = 'Esercizi sulla ricetta di ' + e.name;
    } else if (e) {
        ui.button('follow-catalog', 'CATALOGO', x + 22 + bw, y + ph - 52, bw, 38, () => openCraft(e.id), {
            small: mobile
        });
        ui.buttons.at(-1).label = 'Apri ' + e.name + ' nel catalogo 3D';
    } else if (sub.kind === 'planet' && sub.unit) {
        ui.button('follow-planet', 'PIANETA 3D', x + 22 + bw, y + ph - 52, bw, 38, () => enterPlanet(sub.unit.index), {
            small: mobile
        });
        ui.buttons.at(-1).label = 'Apri il pianeta dell’unità «' + sub.unit.title + '»';
    }
}
