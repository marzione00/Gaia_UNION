/** The card of a species or of a place. */
import { fittedRows } from '../../ui/text-rows.js';
import { moduleKey } from '../../moduli/vista.js';
import { color } from '../../renderer/math.js';
import { FIND_TINT, RARE_TINT } from '../../scene/world/constants.js';
import { palette, theme } from '../../ui/toolkit.js';
import { BIOME } from '../../worlds/biomes/catalogue.js';
import { METRE } from '../../worlds/explorer.js';
import { FIND_KINDS } from '../../worlds/finds/list.js';
import { RADIUS as GLOBE_RADIUS } from '../../worlds/globe.js';
import { LANDER_METRES } from '../../worlds/lander.js';
import { SITE_KINDS, STATES } from '../../worlds/sites/names.js';
import { lifelessReason } from '../../worlds/species.js';
import { RARE_KINDS } from '../../worlds/wonders/kinds.js';
import { moduleShelf, renderer, ui, world } from '../core/context.js';
import { state } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { sectorColors } from '../core/units.js';
import { wildRegion } from '../core/where.js';
import { chartUI } from '../flight/chart.js';
import { pilotHUD } from '../flight/hud.js';
import { flightLabels } from '../flight/labels.js';
import { levelTrail, title } from '../frame/title.js';
import { flightHUD } from '../lander/hud.js';
import { shipAction, shipLabel } from '../lander/lander.js';
import { openCraft, route } from '../navigation/routes.js';
import { followPanel } from '../screens/system/follow.js';
import { compassHUD } from './compass.js';
import { followGround, jumpSubject, register, selectEntry, stopExplore, stopGround } from './explorer.js';
import { explorerHUD } from './hud.js';
import { distanceTo, entryModel, exploreEntries, exploreRecord, isRegistered } from './record.js';
import { PLACE_KINDS, signalBeacons } from './signals.js';
import { PLANCIA_H } from './stick.js';
import { fadeUI } from './travel.js';
import { zoneMapUI } from './zone-map-ui.js';

/** How the card presents each kind of entry: the word before its number, the line under its name, the colour of both and
 * the paragraphs. */
const LIFE = { plant: 'Pianta', fungus: 'Fungo' };
const biomeOf = e => BIOME[e.data.biome].name;
const KINDS = {
    species: {
        word: 'Specie ',
        line: e => (LIFE[e.data.kind] || 'Animale') + ' · ' + e.data.label + ' · ' + e.data.habitatName,
        tint: () => palette.lime,
        parts: e => e.data.traits
    },
    settlement: { word: 'Luogo ', line: e => PLACE_KINDS[e.data.kind], parts: e => e.data.traits },
    site: {
        word: 'Sito ',
        line: e => STATES[e.data.state] + ' · ' + SITE_KINDS[e.data.kind].label + distanceTo(e.at),
        parts: e => e.data.story
    },
    rare: {
        word: 'Luogo raro ',
        line: e => 'Luogo raro · ' + RARE_KINDS[e.data.kind].label + ' · ' + biomeOf(e) + distanceTo(e.at),
        lineTint: RARE_TINT,
        parts: e => e.data.story
    },
    find: {
        word: 'Luogo minore ',
        line: e => 'Luogo minore · ' + FIND_KINDS[e.data.kind].label + ' · ' + biomeOf(e) + distanceTo(e.at),
        lineTint: FIND_TINT,
        parts: e => e.data.story
    },
    ship: {
        word: 'Nave ',
        line: e => `Nave dell’esploratore · ${LANDER_METRES} m` + distanceTo(e.at),
        tint: () => palette.amber,
        parts: e => e.data.story
    }
};
/** A place, as the rest of the list. On a planet without life its card also says why nothing lives there. */
const PLACE = {
    word: 'Luogo ',
    line: e => PLACE_KINDS[e.data.kind],
    parts: (e, lifeless) => (lifeless ? [e.data.text, lifelessReason(world.surface.genome)] : [e.data.text])
};

/** The kind of the entry, its place in the list, its name and what it is. */
function drawEntryHeading(e, { x, y, w }, tint, count, done) {
    const kind = KINDS[e.type] || PLACE,
        colour = kind.tint?.() || tint;
    ui.tag(
        kind.word + (state.exploreEntry + 1) + ' di ' + count + (done && !world.sunNow ? ' · nel diario' : ''),
        x + 18,
        y + 18,
        colour
    );
    wrapClipText(e.data.name, x + 18, y + 44, w - 36, 'sub', palette.pale, 1);
    ui.text(kind.line(e), x + 18, y + 76, 'micro', kind.lineTint || colour);
}

/** Phones show one paragraph at a time. */
function drawEntryTrait(parts, { x, y, w, h }) {
    const k = Math.min(state.exploreTrait, parts.length - 1);
    ui.wrap(parts[k], x + 18, y + 102, w - 36, palette.pale, 19, 5, 'micro');
    if (parts.length > 1)
        ui.button(
            'explore-trait',
            'Caratteristica ' + (k + 1) + ' di ' + parts.length + ' ▸',
            x + 16,
            y + h - 112,
            w - 32,
            28,
            () => (state.exploreTrait = (k + 1) % parts.length)
        );
}

/** Divides the paragraphs, already broken into rows, into pages of whole paragraphs, each at most `room` tall. */
function pagesOf(rowsOf, tall, room) {
    const pages = [];
    let page = [],
        used = 0;
    rowsOf.forEach((rows, i) => {
        if (page.length && used + tall(rows) - 9 > room) {
            pages.push(page);
            page = [];
            used = 0;
        }
        page.push(i);
        used += tall(rows);
    });
    return [...pages, page];
}

/** Wide screens show all the paragraphs; when they do not fit, as the longer stories of the sites (1.73.0), they go in
 * pages, with a button for the next one. */
function drawEntryPages(parts, box) {
    const rowsOf = parts.map(t => fittedRows(renderer, [t], box.w - 36, 'mini').filter(Boolean)),
        tall = rows => rows.length * 21 + 9,
        bottom = box.y + box.h - 104;
    let y = box.y + 102;
    const fits = rowsOf.reduce((sum, rows) => sum + tall(rows), 0) - 9 <= bottom - y,
        pages = fits ? [rowsOf.map((_, i) => i)] : pagesOf(rowsOf, tall, bottom - 34 - y),
        k = state.exploreTrait % pages.length,
        end = fits ? bottom : bottom - 34;
    for (const i of pages[k]) {
        const rows = rowsOf[i],
            n = Math.min(rows.length, Math.floor((end - y) / 21)),
            top = y;
        rows.slice(0, n).forEach((row, j) => ui.text(row, box.x + 18, top + j * 21, 'mini', palette.pale));
        y += n * 21 + 9;
        if (y > end - 21) break;
    }
    if (pages.length > 1)
        ui.button(
            'explore-trait',
            'Pagina ' + (k + 1) + ' di ' + pages.length + ' ▸',
            box.x + 16,
            bottom - 8,
            box.w - 32,
            28,
            () => (state.exploreTrait = (k + 1) % pages.length)
        );
}

/** The arrows between the entries, the diary (or the ship) and the 3D model (1.69.0). */
function drawEntryButtons(e, { x, y, w, h }, done) {
    const by = y + h - 72,
        model = entryModel(e);
    ui.button('explore-prev', '◂', x + 16, by, 44, 36, () => selectEntry(state.exploreEntry - 1), {
        aria: 'Voce precedente'
    });
    ui.button('explore-next', '▸', x + 66, by, 44, 36, () => selectEntry(state.exploreEntry + 1), {
        aria: 'Voce successiva'
    });
    if (e.type === 'ship') {
        const leaving = shipLabel() === 'TAKE OFF';
        ui.button(
            'explore-register',
            leaving ? 'DECOLLA PER L’ORBITA' : 'TORNA ALLA NAVE',
            x + 118,
            by,
            w - 134,
            36,
            shipAction,
            {
                active: true,
                aria: leaving ? 'Sali a bordo e decolla verso l’orbita' : 'Torna alla nave con un viaggio rapido'
            }
        );
    } else
        ui.button(
            'explore-register',
            done ? 'NEL DIARIO ✓' : 'REGISTRA NEL DIARIO',
            x + 118,
            by,
            w - 134 - (model ? 50 : 0),
            36,
            () => register(e),
            { active: !done, disabled: done }
        );
    if (model)
        ui.button('explore-model', '3D', x + w - 60, by, 44, 36, () => openCraft(model), {
            aria: 'Apri il modello 3D di ' + e.data.name + ' nel catalogo'
        });
}

/** The line of the diary: species and places found on this planet, and the hour of the site. */
function drawDiaryLine(list, record, { x, y, h }) {
    const species = list.filter(e => e.type === 'species').length,
        places = list.filter(e => e.type !== 'species' && e.type !== 'ship').length,
        found = [record.l, record.r, record.n, record.f].reduce((n, ids) => n + (ids?.length || 0), 0),
        two = v => String(Math.floor(v)).padStart(2, '0'),
        sun = world.sunNow,
        hour = sun ? ` · ore ${two(sun.hour)}:${two((sun.hour % 1) * 60)}` : '';
    ui.text(
        `Diario: ${record.s.length} specie su ${species} · ${found} luoghi su ${places}${hour}`,
        x + 18,
        y + h - 26,
        'micro',
        palette.muted
    );
}

/** What else the card opens: the sun of the site, the teaching module of the place (1.82.0), the group of animals. */
function drawCardActions(m, e, { x, y, w }) {
    const sun = world.sunNow,
        right = x + w - 16,
        lesson = e && moduleShelf?.at(m.id, e.type, e.index);
    if (sun)
        ui.button('ground-sun', 'SOLE', right - 62, y + 10, 62, 26, () => followGround(null), {
            aria: 'Il sole e il giorno del sito: che cosa succede'
        });
    if (lesson)
        ui.button(
            'explore-module',
            'MODULO',
            right - 84 - (sun ? 68 : 0),
            y + 10,
            84,
            26,
            () => moduleShelf.openModule(moduleKey(m.id, lesson.id)),
            { active: true, aria: `Apri il modulo «${lesson.titolo}»` }
        );
    if (e?.type === 'species' && e.data.kind === 'animal' && world.eco)
        ui.button('ground-follow', 'SEGUI', right - 62 - 68, y + 10, 62, 26, () => followGround(e.index), {
            aria: 'Segui ' + e.data.name + ' e guarda che cosa succede'
        });
}

/** The card of the chosen entry: one species or place at a time, with its explanation and the diary button. */
function drawCard(m, mobile, tint, list, record) {
    const w = renderer.w,
        h = renderer.h,
        box = mobile
            ? { x: 18, y: h - 384, w: w - 36, h: 300 }
            : { x: w - 353, y: 258, w: 320, h: Math.min(520, h - 368) },
        e = list[state.exploreEntry] || list[0];
    ui.panel(box.x, box.y, box.w, box.h, tint, 0.84);
    if (e) {
        const done = e.type !== 'ship' && isRegistered(e, record),
            lifeless = !list.some(x => x.type === 'species'),
            parts = (KINDS[e.type] || PLACE).parts(e, lifeless);
        drawEntryHeading(e, box, tint, list.length, done);
        if (mobile) drawEntryTrait(parts, box);
        else drawEntryPages(parts, box);
        drawEntryButtons(e, box, done);
    } else
        wrapClipText(lifelessReason(world.surface.genome), box.x + 18, box.y + 52, box.w - 36, 'body', palette.pale, 6);
    drawDiaryLine(list, record, box);
    drawCardActions(m, e, box);
    if (mobile)
        ui.button(
            'explore-play',
            'CONTROLLI',
            box.x + box.w - 132,
            box.y - 40,
            132,
            30,
            () => (state.exploreCard = false),
            { aria: 'Chiudi la scheda e mostra i controlli dell’esploratore' }
        );
}

/** The record of what a mark of the scene stands for. */
function placeOf(mark) {
    const { places, sites, rares, finds, settlements } = world.surface;
    if (mark.type === 'ship') return { id: 'nave', name: mark.name };
    return { place: places, site: sites, rare: rares, find: finds, settlement: settlements }[mark.type][mark.index];
}

/** The names of the places in view, beside their marks, on wide screens. */
function drawPlaceNames(tint) {
    const w = renderer.w,
        h = renderer.h;
    for (const mark of world.projections) {
        const { type } = mark;
        if (!['place', 'settlement', 'site', 'rare', 'find', 'ship'].includes(type)) continue;
        if (!Number.isFinite(mark.x) || mark.depth <= 0 || (type === 'ship' && state.avatar?.aboard)) continue;
        // In flight (1.97.0) the sites and rare places have their names over their columns (flight/labels.js).
        if (state.flight && ['site', 'rare', 'find'].includes(type)) continue;
        const place = placeOf(mark),
            on = state.exploreTarget?.type === type && state.exploreTarget.index === mark.index,
            seen = type !== 'ship' && isRegistered({ type, id: place.id }, exploreRecord(state.selected)),
            label = (seen ? '✓ ' : '') + place.name,
            tw = renderer.textWidth(label, 'mini') + 24,
            x = mark.x - tw / 2,
            y = mark.y - 34;
        // The names keep clear of the title, of the panels and of the dashboard of the flight.
        if (x < 20 || x + tw > w - 370 || y < 96 || (y < 250 && x < 760) || y > h - 120) continue;
        if (state.flight && x < 620 && y + 26 > h - 126 - PLANCIA_H) continue;
        renderer.roundRect(x, y, tw, 26, 13, color(theme.bg, 0.88), on ? tint : color(theme.line, 1));
        ui.text(label, x + 12, y + 6, 'mini', on ? palette.pale : palette.muted);
    }
}

function drawHypotheses() {
    const around = Math.round((2 * Math.PI * GLOBE_RADIUS) / METRE / 1000);
    ui.text(
        state.flight
            ? `Ipotesi illustrative: il pianeta è in scala ridotta, con ${around} km di circonferenza; il volo segue la gravità e l’aria della sua carta.`
            : 'Ipotesi illustrative ricavate dalla carta d’identità del pianeta.',
        35,
        renderer.h - 112,
        'micro',
        palette.muted
    );
}

/** The title: in flight (1.96.0) the trail ends with the flight, and ← leaves for the orbit. */
function drawTitle(m, mobile, card) {
    if (state.flight) {
        const hint =
            'Trascina sulla vista per virare e salire; Esc o il pulsante in alto a sinistra riportano in orbita.';
        title(levelTrail(m, [['VOLO', null]]), m.title, mobile ? '' : hint);
        return;
    }
    const trail = levelTrail(m, [
        ['SUPERFICIE', stopExplore],
        ['ESPLORAZIONE', null]
    ]);
    if (!mobile) title(trail, m.title, 'Clic sul terreno per andarci, trascina per ruotare; H elenca i tasti.');
    else title(trail, m.title, card ? 'Tocca il terreno per andarci, trascina per ruotare.' : '');
}

/** «Che cosa succede» on the ground (1.65.0): the jump, the weather, the sun or a group of animals. */
function groundSubject() {
    const followed = state.groundFollow;
    if (!followed) return null;
    if (followed.k === 'salto') return jumpSubject();
    return followed.k === 'meteo' ? world.weatherSubject() : world.groundSubject(followed);
}

/** The ways back to the stations and to the orbit. */
function drawExits(mobile) {
    const w = renderer.w,
        h = renderer.h;
    ui.button(
        'explore-stop',
        mobile ? 'STAZIONI' : wildRegion() ? 'TORNA ALLA BASE' : 'TORNA ALLE STAZIONI',
        35,
        h - 86,
        mobile ? 120 : 220,
        36,
        stopExplore
    );
    ui.button(
        'back-planet',
        mobile ? 'ORBITA' : 'TORNA AL PIANETA',
        mobile ? w - 140 : 267,
        h - 86,
        mobile ? 105 : 190,
        36,
        () => route('orbit')
    );
}

/** The exploration of a surface, on foot, by rover or in flight. */
export function exploreUI(m, mobile) {
    const tint = sectorColors[m.sector],
        list = exploreEntries(),
        record = exploreRecord(state.selected),
        // On phones the card of the entry and the controls of the explorer take turns (1.68.0).
        card = !mobile || state.exploreCard || !!state.groundFollow,
        aboard = !!state.avatar?.aboard;
    drawTitle(m, mobile, card);
    // On board the ship (1.75.0) its numbers take the place of those of the explorer.
    if (state.flight) pilotHUD(mobile, tint);
    else if (aboard) flightHUD(mobile, tint);
    else explorerHUD(mobile, card, tint);
    if (!state.groundFollow && !aboard) compassHUD(mobile, card);
    const subject = groundSubject();
    if (subject) followPanel({ subject }, tint, stopGround);
    else if (card && !aboard) drawCard(m, mobile, tint, list, record);
    if (!mobile) {
        drawHypotheses();
        drawPlaceNames(tint);
    }
    signalBeacons(mobile);
    if (state.flight) flightLabels(mobile);
    // In flight (1.96.0) the panel of the ship has its own ways out: ATTERRA and ORBITA.
    if (!state.flight) drawExits(mobile);
    chartUI(mobile);
    zoneMapUI(mobile);
    fadeUI();
}
