/** The surface of a planet seen from its stations. */
import { color } from '../../renderer/math.js';
import { palette, theme } from '../../ui/toolkit.js';
import { pilotWorld } from '../../worlds/pilots.js';
import { moduleShelf, renderer, ui, world } from '../core/context.js';
import { state, store } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { exploreReady, sectorColors, selected } from '../core/units.js';
import { startExplore } from '../exploration/explorer.js';
import { followSignals } from '../exploration/go-to-module.js';
import { exploreUI } from '../exploration/panel.js';
import { MODULE_TINT } from '../exploration/signals.js';
import { zoneMapUI } from '../exploration/zone-map-ui.js';
import { openZoneMap } from '../exploration/zone-map.js';
import { titleFade, titleShade } from '../frame/shades.js';
import { levelTrail, title } from '../frame/title.js';
import { openCourse, openTheory, route } from '../navigation/routes.js';
import { markLanded } from './orbit/physics.js';
import { worldPanel } from './world-panel.js';

/** The four stations of the landing site, one for each activity of the unit: the stage of the course each one opens. */
const STATIONS = [
    {
        name: 'Stazione della lezione',
        short: 'Lezione',
        about: 'La spiegazione su tre livelli: Base, Applica, Approfondisci.',
        stage: 0
    },
    {
        name: 'Laboratorio',
        short: 'Laboratorio',
        about: 'Prevedi, cambia i parametri e confronta due esperimenti.',
        stage: 2
    },
    {
        name: 'Stazione di verifica',
        short: 'Verifica',
        about: 'Quattro domande con la spiegazione di ogni risposta.',
        stage: 4
    },
    {
        name: 'Stazione dei collegamenti',
        short: 'Collegamenti',
        about: 'Le unità collegate e le fonti per approfondire.',
        stage: 5
    }
];

/** A station counts as done once the unit has moved past its stage, or the unit is complete. */
function stationDone(m, i) {
    const record = store.data.courses?.[m.id];
    return !!(record?.completedAt || (record?.stage ?? 0) > STATIONS[i].stage);
}

/** The card of the chosen station, at the right or at the bottom of phones. */
function drawStationCard(m, tint, { x, y, w, h }) {
    const station = STATIONS[state.station],
        done = stationDone(m, state.station) ? ' · fatta' : '';
    ui.panel(x, y, w, h, tint, 0.78);
    ui.tag('Stazione ' + (state.station + 1) + ' di 4' + done, x + 18, y + 20, tint);
    wrapClipText(station.name, x + 18, y + 52, w - 36, 'sub', palette.pale, 2);
    wrapClipText(station.about, x + 18, y + 112, w - 36, 'body', palette.muted, 3);
    ui.button(
        'enter-station',
        'APRI QUESTA ATTIVITÀ',
        x + 16,
        y + h - 55,
        w - 32,
        40,
        () => {
            if (m.curriculum) openCourse(m.id, station.stage);
            else openTheory(m.id);
        },
        { active: true }
    );
}

/** The numbers of the stations over the scene, on wide screens; the chosen one with its name. */
function drawStationNames(m, tint) {
    for (const p of world.projections) {
        if (p.type !== 'station' || !Number.isFinite(p.x)) continue;
        const label = (stationDone(m, p.index) ? '✓ ' : '') + STATIONS[p.index].short,
            on = p.index === state.station || ui.hover === 'station-' + p.index,
            tw = on ? renderer.textWidth(label, 'mini') + 44 : 30,
            x = p.x + 16,
            y = p.y - 16;
        renderer.roundRect(x, y, tw, 30, 15, color(theme.bg, 0.9), on ? tint : color(theme.line, 1));
        renderer.roundRect(x + 4, y + 4, 22, 22, 11, on ? tint : color(theme.raised, 1));
        ui.text(String(p.index + 1), x + 15, y + 8, 'micro', on ? color(theme.ink) : palette.pale, { align: 'center' });
        if (on) ui.text(label, x + 32, y + 7, 'mini', palette.pale);
    }
}

/** The width of the four stations in the row at the bottom. On narrow phones (1.93.0) they get narrower, so that ORBITA
 * stays inside the screen. */
const stationWidth = mobile => (mobile ? Math.min(55, (renderer.w - 35 - 18 - 65 - 4 * 8) / 4) : 124);

function drawStationRow(mobile) {
    const w = stationWidth(mobile);
    STATIONS.forEach(({ short }, i) =>
        ui.button(
            'station-' + i,
            mobile ? String(i + 1) : i + 1 + ' · ' + short,
            35 + i * (w + 8),
            renderer.h - 86,
            w,
            36,
            () => (state.station = i),
            { active: state.station === i }
        )
    );
}

/** The way back to the orbit, after the stations. */
function drawBackButton(mobile) {
    const x = 35 + 4 * (stationWidth(mobile) + 8),
        [label, ...place] = mobile
            ? ['ORBITA', x, renderer.h - 86, Math.max(65, renderer.w - 18 - x), 36]
            : ['TORNA AL PIANETA', x + 12, renderer.h - 86, 190, 36];
    ui.button('back-planet', label, ...place, () => route('orbit'));
}

/** Where the exploration and the map of the zone go: beside the card on phones; between 850 and 1000 pixels (1.93.0) side
 * by side under it, where they cover neither the card nor the row of the stations; in that row on wider screens. */
function exploreButtons(card, mobile) {
    const w = renderer.w,
        h = renderer.h,
        right = card.x + card.w;
    if (mobile)
        return {
            explore: ['ESPLORA', right - 104, card.y + 10, 90, 28],
            map: ['MAPPA', right - 90, card.y - 40, 90, 30]
        };
    const below = card.y + card.h + 8,
        half = (card.w - 8) / 2,
        x = Math.min(773, w - 220);
    if (w < 1000 && h >= below + 44 + 86)
        return {
            explore: ['ESPLORA', card.x, below, half, 36],
            map: ['MAPPA', card.x + half + 8, below, half, 36]
        };
    return {
        explore: ['ESPLORA IL PIANETA', x, w < 1000 ? h - 132 : h - 86, 200, 36],
        map:
            w >= 1201
                ? ['MAPPA DELLA ZONA', 981, h - 86, 200, 36]
                : ['MAPPA DELLA ZONA', x, w < 1000 ? h - 178 : h - 132, 200, 36]
    };
}

/** The teaching modules of the planet (1.82.0): inside the card of the station, above it on phones. */
function drawModulesButton(m, card, mobile) {
    const shelf = moduleShelf?.planet(m.id);
    if (!shelf) return;
    const count = shelf.moduli.length,
        [label, ...place] = mobile
            ? ['MODULI', card.x + card.w - 186, card.y - 40, 90, 30]
            : [`MODULI DEL PIANETA · ${count}`, card.x + 16, card.y + card.h - 101, card.w - 32, 38];
    ui.button('modules', label, ...place, () => moduleShelf.showList(m.id), {
        aria: `Apri l’elenco dei ${count} moduli didattici del pianeta`
    });
}

/** The signals of the teaching modules (1.91.0): how many places of the zone hold modules, and the way to follow them. */
function drawSignals(card, mobile) {
    const places = (state.moduleSignals || []).filter(g => g.type !== 'base'),
        left = places.filter(g => !g.done).length;
    if (!places.length) return;
    if (mobile) {
        // On phones a single button, marked in gold, beside MODULI.
        if (!left) return;
        const y = card.y - 40;
        ui.button('follow-signals', `SEGNALI · ${left}`, card.x, y, Math.min(168, card.w - 196), 30, followSignals, {
            aria: `${left} ${left === 1 ? 'luogo della zona ha moduli' : 'luoghi della zona hanno moduli'} da leggere: esplora la zona rivolto verso il più vicino`
        });
        renderer.roundRect(card.x + 7, y + 8, 4, 14, 2, MODULE_TINT);
        return;
    }
    // Between the title and the card of the station; on narrow screens the words take a third line.
    const x = 35,
        y = 228,
        w = Math.min(520, renderer.w - 35 - 353 - 24),
        words = left
            ? `${left} ${left === 1 ? 'luogo della zona ha moduli' : 'luoghi della zona hanno moduli'} da leggere: esplorando, li segnano colonne di luce dorata.`
            : `I moduli dei ${places.length} luoghi della zona sono letti: colonne chiare ne segnano i luoghi.`,
        lines = Math.min(3, Math.max(2, renderer.multilineCount(words, w - 190, 'micro')));
    ui.panel(x, y, w, 60 + 18 * (lines - 1), MODULE_TINT, 0.88);
    ui.tag('Segnali dei moduli', x + 16, y + 14, MODULE_TINT);
    wrapClipText(words, x + 16, y + 36, w - 190, 'micro', palette.pale, lines);
    ui.button('follow-signals', left ? 'SEGUI I SEGNALI' : 'ESPLORA', x + w - 164, y + 22, 148, 36, followSignals, {
        active: !!left,
        aria: left ? 'Esplora la zona rivolto verso il luogo più vicino con un modulo da leggere' : 'Esplora la zona'
    });
}

export function surfaceUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        m = selected(),
        tint = sectorColors[m.sector],
        ready = exploreReady();
    markLanded(state.selected);
    titleFade();
    titleShade();
    if (state.explore && ready) {
        exploreUI(m, mobile);
        return;
    }
    worldPanel(m, mobile);
    title(
        levelTrail(m, [['SUPERFICIE', null]]),
        m.title,
        mobile && pilotWorld(m.id) ? '' : 'Quattro stazioni, una per ogni attività dell’unità.'
    );
    const card = mobile ? { x: 18, y: h - 304, w: w - 36, h: 220 } : { x: w - 353, y: 258, w: 320, h: 300 };
    drawStationCard(m, tint, card);
    if (!mobile) drawStationNames(m, tint);
    // The order of the buttons is the one of the Tab key.
    drawBackButton(mobile);
    const { explore, map } = exploreButtons(card, mobile);
    if (ready) ui.button('explore-start', ...explore, startExplore);
    drawModulesButton(m, card, mobile);
    if (ready) {
        drawSignals(card, mobile);
        // The map of the zone (1.75.0): the explorer boards the ship and lands where it is chosen.
        if (state.lander)
            ui.button('zone-map', ...map, openZoneMap, {
                aria: 'Apri la mappa della zona e scegli dove atterrare con la nave'
            });
    }
    drawStationRow(mobile);
    zoneMapUI(mobile);
}
