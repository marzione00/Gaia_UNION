/** The 3D catalogue of stations, ships and living things. */
import { chainable } from '../../../craft/esercizi-catene.js';
import { craftStep } from '../../../craft/registry.js';
import { clamp, color } from '../../../renderer.js';
import { AREAS } from '../../../scene/systems.js';
import { C, DISCIPLINE } from '../../../ui/toolkit.js';
import { catalogue, renderer, ui, world } from '../../core/context.js';
import {
    catalogueText,
    craftEntry,
    craftItems,
    FAMILY_GROUPS,
    familyOf,
    groupIn,
    modelCard,
    modelKind,
    worldById,
    worldCache
} from '../../core/models.js';
import { fmtInt } from '../../core/numbers.js';
import { state } from '../../core/state.js';
import { titleFade, titleShade } from '../../frame/shades.js';
import { title } from '../../frame/title.js';
import { changeZoom } from '../../navigation/levels.js';
import { enterSystem, pickCraft, route } from '../../navigation/routes.js';
import { drillPanel, openStationDrill } from './drill.js';

/** Colour and label of the construction styles of stations and ships (src/craft/styles.js). */
export const CRAFT_STYLE = {
    matematica: [DISCIPLINE[0], 'Matematica', '#f2b766'],
    fisica: [DISCIPLINE[1], 'Fisica', '#7fb2ff'],
    chimica: [DISCIPLINE[2], 'Chimica', '#b49cff'],
    biologia: [DISCIPLINE[3], 'Biologia', '#6fd3a0'],
    civile: [color('#ff9466'), 'Traffico civile', '#ff9466'],
    difesa: [color('#e8665a'), 'Flotta di difesa', '#e8665a'],
    minaccia: [color('#ffae5c'), 'Minaccia naturale', '#ffae5c'],
    // Models of the living worlds in the catalogue (1.69.0).
    plant: [color('#8fd88a'), 'Piante', '#8fd88a'],
    animal: [color('#e6b878'), 'Animali', '#e6b878'],
    fungus: [color('#c9a2e6'), 'Funghi', '#c9a2e6'],
    sigillato: [color('#cfd8e0'), 'Avamposti sigillati', '#cfd8e0'],
    simbiotico: [color('#7fd6b0'), 'Insediamenti simbiotici', '#7fd6b0'],
    adattato: [color('#e0a070'), 'Città adattate', '#e0a070'],
    villaggio: [color('#d9b46a'), 'Villaggi nativi', '#d9b46a']
};

/** Accessible description of the catalogue page: the model, its card and the size of its mesh. */
export function craftPageText() {
    const e = craftEntry(),
        info = world.viewerInfo?.id === e.id && world.viewerInfo.full ? world.viewerInfo : null,
        D = state.craftDrill?.id === e.id && state.craftDrill.list.length ? state.craftDrill : null;
    let text = 'Catalogo dei modelli: ' + craftItems().length + ' modelli nell’elenco. ' + catalogueText(e, info);
    if (D) {
        const x = D.list[clamp(D.i, 0, D.list.length - 1)],
            pick = D.chosen[D.i];
        text +=
            ` Esercizio ${D.i + 1} di ${D.list.length} sulla stazione, ${x.title}. ${x.prompt} Risposte: ${x.options.map((o, k) => 'ABCD'[k] + ', ' + o).join('; ')}.` +
            (pick === undefined
                ? ''
                : ` ${pick === x.correct ? 'Esatto.' : 'La risposta corretta è ' + x.options[x.correct] + '.'} ${x.steps.join(' ')}`);
    }
    return text;
}

export function craftUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        e = craftEntry(),
        card = modelCard(e),
        living = e.family === 'mondi',
        canDrill = chainable(e),
        drill = state.craftDrill?.id === e.id && state.craftDrill.list.length ? state.craftDrill : null,
        items = craftItems(),
        [tint] = CRAFT_STYLE[e.style],
        info = world.viewerInfo?.id === e.id ? world.viewerInfo : null;
    if (state.craftModel !== e.id) state.craftModel = e.id;
    if (worldCache && world.worldModels !== worldById) world.worldModels = worldById;
    titleShade();
    titleFade();
    const kicker = mobile
        ? AREAS[e.system].name.toUpperCase()
        : 'GALASSIA ▸ ' + AREAS[e.system].name.toUpperCase() + ' ▸ CATALOGO DEI MODELLI';
    // On phones the exercises take the room of the title of the model.
    title(
        kicker,
        mobile && drill ? '' : card.title,
        mobile ? '' : card.kind + ', ' + card.style + '. Trascina per girare il modello.'
    );
    const tris = info?.full
        ? `${fmtInt(info.full)} triangoli, ${fmtInt(info.low)} nella versione semplificata`
        : 'Costruzione del modello in corso';
    // The list: groups, this system or the whole galaxy, then one page of models.
    const listUI = (x, y, lw, lh) => {
        ui.panel(x, y, lw, lh, C.lime, 0.78);
        ui.tag(`${items.length} MODELLI`, x + 18, y + 18, C.lime);
        // Two families (1.69.0): stations and ships of the systems, models of the living worlds of the planets.
        const fam = familyOf(),
            gw = (lw - 36 - 6) / 2,
            groups = FAMILY_GROUPS[fam],
            gh = Math.ceil(groups.length / 2) * 40,
            group = groupIn(fam);
        [
            ['spazio', 'SPAZIO'],
            ['mondi', 'MONDI']
        ].forEach(([id, label], i) => {
            ui.button(
                'craft-family-' + id,
                label,
                x + lw - 18 - 134 + i * 70,
                y + 10,
                64,
                28,
                () => {
                    state.craftFamily = id;
                    state.craftGroup = 'tutti';
                    state.craftPage = null;
                },
                { active: fam === id, small: true }
            );
            ui.buttons.at(-1).label =
                id === 'spazio' ? 'Stazioni e navi dei sistemi' : 'Specie, edifici, abitanti e rover dei pianeti';
        });
        groups.forEach(([id, label], i) => {
            ui.button(
                'craft-group-' + id,
                label.toUpperCase(),
                x + 18 + (i % 2) * (gw + 6),
                y + 42 + Math.floor(i / 2) * 40,
                gw,
                34,
                () => {
                    state.craftGroup = id;
                    state.craftPage = null;
                },
                { active: group === id, small: true }
            );
        });
        [
            ['sistema', mobile ? 'SISTEMA' : 'QUESTO SISTEMA'],
            ['galassia', mobile ? 'GALASSIA' : 'TUTTA LA GALASSIA']
        ].forEach(([id, label], i) => {
            ui.button(
                'craft-scope-' + id,
                label,
                x + 18 + i * (gw + 6),
                y + 48 + gh,
                gw,
                34,
                () => {
                    state.craftScope = id;
                    state.craftPage = null;
                },
                { active: (state.craftScope || 'sistema') === id, small: true }
            );
            ui.buttons.at(-1).label =
                id === 'sistema' ? 'Modelli del sistema ' + AREAS[e.system].name : 'Modelli di tutta la galassia';
        });
        const top = y + 96 + gh,
            rows = Math.max(1, Math.floor((lh - 96 - gh - 52) / 40)),
            pages = Math.max(1, Math.ceil(items.length / rows)),
            at = items.indexOf(e);
        if (state.craftPage === null || state.craftPage === undefined)
            state.craftPage = at >= 0 ? Math.floor(at / rows) : 0;
        state.craftPage = clamp(state.craftPage, 0, pages - 1);
        items.slice(state.craftPage * rows, state.craftPage * rows + rows).forEach((m, i) => {
            ui.button(
                'craft-item-' + m.id,
                m.name,
                x + 18,
                top + i * 40,
                lw - 36,
                34,
                () => {
                    pickCraft(m);
                    if (mobile) state.craftListOpen = false;
                },
                { active: m.id === e.id, small: true }
            );
            ui.buttons.at(-1).label = m.name + ', ' + modelKind(m).toLowerCase();
        });
        const py = y + lh - 46;
        ui.button('craft-page-prev', '◂', x + 18, py, 44, 34, () => state.craftPage--, {
            disabled: state.craftPage <= 0,
            small: true
        });
        ui.buttons.at(-1).label = 'Pagina precedente dell’elenco';
        ui.button('craft-page-next', '▸', x + lw - 62, py, 44, 34, () => state.craftPage++, {
            disabled: state.craftPage >= pages - 1,
            small: true
        });
        ui.buttons.at(-1).label = 'Pagina successiva dell’elenco';
        ui.text(
            `PAGINA ${state.craftPage + 1} DI ${pages}`,
            x + lw / 2 - renderer.textWidth(`PAGINA ${state.craftPage + 1} DI ${pages}`, 'micro', 0.7) / 2,
            py + 11,
            'micro',
            C.muted,
            { track: 0.7 }
        );
    };
    const step = k => pickCraft(craftStep(items.length ? items : [e], e.id, k));
    if (!mobile) {
        listUI(35, 245, 300, Math.max(330, h - 355));
        // The card of the model, or the exercises on the station in its place (1.53.0).
        if (drill) drillPanel(drill, w - 357, 245, 324, h - 355, tint, false);
        // The card is as tall as its text, within the room between the title and the bottom buttons.
        else {
            const cx = w - 337,
                cw = 304,
                rows = t => Math.max(1, renderer.multilineCount(t, cw - 36, 'mini', 5));
            const need =
                    47 +
                    card.lines.reduce((a, l) => a + 19 * Math.min(2, rows(l)) + 4, 0) +
                    6 +
                    19 * rows(card.about) +
                    8 +
                    40 +
                    72 +
                    (canDrill ? 48 : 0),
                ch = Math.min(h - 355, Math.max(300, need));
            ui.panel(cx, 245, cw, ch, tint, 0.82);
            ui.tag(card.kind.toUpperCase(), cx + 18, 263, tint);
            let y = 292;
            for (const line of card.lines) {
                const n = ui.wrap(line, cx + 18, y, cw - 36, C.pale, 19, 2, 'mini');
                y += 19 * Math.max(1, n || 1) + 4;
            }
            y += 6;
            const n = ui.wrap(card.about, cx + 18, y, cw - 36, C.muted, 19, 5, 'mini');
            y += 19 * Math.max(1, n || 1) + 8;
            if (y < 245 + ch - 100) ui.wrap(tris, cx + 18, y, cw - 36, C.dim, 17, 2, 'micro');
            const bw = (cw - 42) / 2;
            if (living) {
                ui.button(
                    'craft-planet',
                    'SUL PIANETA',
                    cx + 16,
                    245 + ch - 56,
                    bw,
                    40,
                    () => route('surface', { selected: e.planet }),
                    { active: true }
                );
                ui.buttons.at(-1).label =
                    'Scendi sulla superficie del pianeta ' +
                    (catalogue.modules[e.planet]?.title || '') +
                    ', dove si trova il modello';
            } else {
                ui.button(
                    'craft-system',
                    'VAI AL SISTEMA',
                    cx + 16,
                    245 + ch - 56,
                    bw,
                    40,
                    () => enterSystem(e.system),
                    { active: true }
                );
                ui.buttons.at(-1).label = 'Vai al sistema ' + AREAS[e.system].name + ', dove si trova il modello';
            }
            ui.button(
                'craft-turn',
                state.craftTurn === false ? 'RUOTA' : 'FERMA',
                cx + 26 + bw,
                245 + ch - 56,
                bw,
                40,
                () => (state.craftTurn = state.craftTurn === false)
            );
            ui.buttons.at(-1).label =
                state.craftTurn === false ? 'Fai ruotare il modello' : 'Ferma la rotazione del modello';
            if (canDrill) {
                ui.button('craft-drill', 'ESERCIZI SULLA STAZIONE', cx + 16, 245 + ch - 104, cw - 32, 40, () =>
                    openStationDrill(e)
                );
                ui.buttons.at(-1).label = 'Esercizi di stechiometria e velocità con la ricetta di questa stazione';
            }
        }
        if (living)
            ui.button('back-planet', 'TORNA AL PIANETA', 35, h - 88, 220, 39, () =>
                route('orbit', { selected: e.planet })
            );
        else ui.button('back-system', 'TORNA AL SISTEMA', 35, h - 88, 220, 39, () => enterSystem(state.system));
        const bx = w / 2 - 166;
        ui.button('craft-prev', '◂ PRECEDENTE', bx, h - 77, 120, 30, () => step(-1), { small: true });
        ui.buttons.at(-1).label = 'Modello precedente dell’elenco';
        ui.button('craft-zoom-in', '+', bx + 128, h - 77, 34, 30, () => changeZoom(0.86));
        ui.button('craft-zoom-out', '−', bx + 170, h - 77, 34, 30, () => changeZoom(1 / 0.86));
        ui.button('craft-next', 'SUCCESSIVO ▸', bx + 212, h - 77, 120, 30, () => step(1), { small: true });
        ui.buttons.at(-1).label = 'Modello successivo dell’elenco';
        return;
    }
    // Phones: the card or the list under the model, the way back and the zoom at the bottom.
    const short = h < 700,
        pw = w - 36;
    if (state.craftListOpen) listUI(18, short ? 150 : 200, pw, h - (short ? 150 : 200) - 100);
    else if (drill) {
        drillPanel(drill, 18, 136, pw, h - 136 - 48, tint, true);
        return;
    } else {
        const ph = short ? 168 : 214,
            py = h - ph - 100;
        ui.panel(18, py, pw, ph, tint, 0.84);
        ui.tag(
            living ? card.kind.toUpperCase() : card.kind.toUpperCase() + ' · ' + card.style.toUpperCase(),
            36,
            py + 18,
            tint
        );
        // The system line drops the arm on phones; the other lines wrap while there is room above the buttons.
        let y = py + 42;
        const end = py + ph - 60,
            lines = living ? card.lines : [card.lines[0], 'Sistema ' + AREAS[e.system].name, ...card.lines.slice(2)];
        for (const line of lines) {
            if (y + 17 > end) break;
            const n = ui.wrap(line, 36, y, pw - 36, C.pale, 17, y + 34 <= end ? 2 : 1, 'micro');
            y += 17 * Math.max(1, n || 1) + 4;
        }
        if (y + 21 <= end)
            ui.wrap(card.about, 36, y + 4, pw - 36, C.muted, 17, Math.floor((end - y - 4) / 17), 'micro');
        const n = canDrill ? 4 : 3,
            bw = (pw - 36 - 6 * (n - 1)) / n;
        ui.button('craft-prev', '◂', 34, py + ph - 52, bw, 38, () => step(-1));
        ui.buttons.at(-1).label = 'Modello precedente dell’elenco';
        ui.button(
            'craft-list',
            'Elenco',
            40 + bw,
            py + ph - 52,
            bw,
            38,
            () => {
                state.craftListOpen = true;
                state.craftPage = null;
            },
            { active: true, small: true }
        );
        ui.buttons.at(-1).label = 'Apri l’elenco dei modelli';
        if (canDrill) {
            ui.button('craft-drill', 'Esercizi', 46 + 2 * bw, py + ph - 52, bw, 38, () => openStationDrill(e), {
                small: true
            });
            ui.buttons.at(-1).label = 'Esercizi di stechiometria e velocità con la ricetta di questa stazione';
        }
        ui.button('craft-next', '▸', 34 + (n - 1) * (bw + 6), py + ph - 52, bw, 38, () => step(1));
        ui.buttons.at(-1).label = 'Modello successivo dell’elenco';
    }
    ui.button(
        living ? 'back-planet' : 'back-system',
        w < 360 ? (living ? 'PIANETA' : 'SISTEMA') : living ? 'TORNA AL PIANETA' : 'TORNA AL SISTEMA',
        18,
        h - 88,
        Math.min(190, w - 154 - 26),
        39,
        () =>
            state.craftListOpen
                ? (state.craftListOpen = false)
                : living
                  ? route('orbit', { selected: e.planet })
                  : enterSystem(state.system)
    );
    if (state.craftListOpen) ui.buttons.at(-1).label = 'Chiudi l’elenco dei modelli';
    ui.button('craft-zoom-in', '+', w - 154, h - 77, 34, 30, () => changeZoom(0.86));
    ui.button('craft-zoom-out', '−', w - 112, h - 77, 34, 30, () => changeZoom(1 / 0.86));
    ui.button(
        'craft-turn',
        state.craftTurn === false ? 'RUOTA' : 'FERMA',
        w - 70,
        h - 77,
        52,
        30,
        () => (state.craftTurn = state.craftTurn === false),
        { small: true }
    );
    ui.buttons.at(-1).label = state.craftTurn === false ? 'Fai ruotare il modello' : 'Ferma la rotazione del modello';
}
