/** The surface of a planet seen from its stations. */
import { color } from '../../renderer.js';
import { C, T } from '../../ui/toolkit.js';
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

export function surfaceUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        m = selected(),
        tint = sectorColors[m.sector];
    markLanded(state.selected);
    titleFade();
    titleShade();
    if (state.explore && exploreReady()) {
        exploreUI(m, mobile);
        return;
    }
    worldPanel(m, mobile);
    title(
        levelTrail(m, [['SUPERFICIE', null]]),
        m.title,
        mobile && pilotWorld(m.id) ? '' : 'Quattro stazioni, una per ogni attività dell’unità.'
    );
    const names = ['Stazione della lezione', 'Laboratorio', 'Stazione di verifica', 'Stazione dei collegamenti'],
        short = ['Lezione', 'Laboratorio', 'Verifica', 'Collegamenti'];
    const desc = [
        'La spiegazione su tre livelli: Base, Applica, Approfondisci.',
        'Prevedi, cambia i parametri e confronta due esperimenti.',
        'Quattro domande con la spiegazione di ogni risposta.',
        'Le unità collegate e le fonti per approfondire.'
    ];
    const stages = [0, 2, 4, 5];
    const px = mobile ? 18 : w - 353,
        pw = mobile ? w - 36 : 320,
        py = mobile ? h - 304 : 258,
        ph = mobile ? 220 : 300;
    ui.panel(px, py, pw, ph, tint, 0.78);
    // A station counts as done once the unit has moved past its phase, or the unit is complete.
    const record = store.data.courses?.[m.id],
        done = i => !!(record?.completedAt || (record?.stage ?? 0) > stages[i]);
    ui.tag(
        'Stazione ' + (state.station + 1) + ' di 4' + (done(state.station) ? ' · fatta' : ''),
        px + 18,
        py + 20,
        tint
    );
    wrapClipText(names[state.station], px + 18, py + 52, pw - 36, 'sub', C.pale, 2);
    wrapClipText(desc[state.station], px + 18, py + 112, pw - 36, 'body', C.muted, 3);
    ui.button(
        'enter-station',
        'APRI QUESTA ATTIVITÀ',
        px + 16,
        py + ph - 55,
        pw - 32,
        40,
        () => {
            if (m.curriculum) openCourse(m.id, stages[state.station]);
            else openTheory(m.id);
        },
        { active: true }
    );
    if (!mobile)
        for (const p of world.projections) {
            if (p.type !== 'station' || !Number.isFinite(p.x)) continue;
            const label = (done(p.index) ? '✓ ' : '') + short[p.index],
                on = p.index === state.station || ui.hover === 'station-' + p.index,
                tw = on ? renderer.textWidth(label, 'mini') + 44 : 30,
                x = p.x + 16,
                y = p.y - 16;
            renderer.roundRect(x, y, tw, 30, 15, color(T.bg, 0.9), on ? tint : color(T.line, 1));
            renderer.roundRect(x + 4, y + 4, 22, 22, 11, on ? tint : color(T.raised, 1));
            ui.text(String(p.index + 1), x + 15, y + 8, 'micro', on ? color(T.ink) : C.pale, { align: 'center' });
            if (on) ui.text(label, x + 32, y + 7, 'mini', C.pale);
        }
    // On narrow phones (1.93.0) the four stations get narrower, so that ORBITA stays inside the screen.
    const sw = mobile ? Math.min(55, (w - 35 - 18 - 65 - 4 * 8) / 4) : 124,
        bxo = 35 + 4 * (sw + 8);
    ui.button(
        'back-planet',
        mobile ? 'ORBITA' : 'TORNA AL PIANETA',
        mobile ? bxo : 35 + 4 * (sw + 8) + 12,
        h - 86,
        mobile ? Math.max(65, w - 18 - bxo) : 190,
        36,
        () => route('orbit'),
        { small: mobile }
    );
    // Between 850 and 1000 pixels (1.93.0) the exploration and the map of the zone sit side by side under the panel
    // of the station, where they cover neither the panel nor the row of the stations.
    const under = !mobile && w < 1000 && h >= py + ph + 52 + 86,
        uw = (pw - 8) / 2;
    if (exploreReady())
        ui.button(
            'explore-start',
            mobile ? 'ESPLORA' : under ? 'ESPLORA' : 'ESPLORA IL PIANETA',
            mobile ? px + pw - 104 : under ? px : Math.min(773, w - 220),
            mobile ? py + 10 : under ? py + ph + 8 : w < 1000 ? h - 132 : h - 86,
            mobile ? 90 : under ? uw : 200,
            mobile ? 28 : 36,
            startExplore,
            { small: mobile }
        );
    // The map of the zone (1.75.0): the explorer boards the ship and lands where it is chosen.
    // The teaching modules of the planet (1.82.0): inside the panel of the stations, above the phone panel.
    const shelf = moduleShelf?.planet(m.id);
    if (shelf) {
        ui.button(
            'modules',
            mobile ? 'MODULI' : `MODULI DEL PIANETA · ${shelf.moduli.length}`,
            mobile ? px + pw - 186 : px + 16,
            mobile ? py - 40 : py + ph - 101,
            mobile ? 90 : pw - 32,
            mobile ? 30 : 38,
            () => moduleShelf.showList(m.id),
            { small: mobile }
        );
        ui.buttons.at(-1).label = `Apri l’elenco dei ${shelf.moduli.length} moduli didattici del pianeta`;
    }
    // The signals of the teaching modules (1.91.0): how many places of the zone hold modules, and the way to follow them.
    const sigs = (state.moduleSignals || []).filter(g => g.type !== 'base'),
        left = sigs.filter(g => !g.done).length;
    if (!mobile && sigs.length && exploreReady()) {
        // Between the title and the panel of the station; on narrow screens the words take a third line.
        const bx = 35,
            by = 228,
            bw = Math.min(520, w - 35 - 353 - 24),
            words = left
                ? `${left} ${left === 1 ? 'luogo della zona ha moduli' : 'luoghi della zona hanno moduli'} da leggere: esplorando, li segnano colonne di luce dorata.`
                : `I moduli dei ${sigs.length} luoghi della zona sono letti: colonne chiare ne segnano i luoghi.`,
            lines = Math.min(3, Math.max(2, renderer.multilineCount(words, bw - 190, 'micro')));
        ui.panel(bx, by, bw, 60 + 18 * (lines - 1), MODULE_TINT, 0.88);
        ui.tag('Segnali dei moduli', bx + 16, by + 14, MODULE_TINT);
        wrapClipText(words, bx + 16, by + 36, bw - 190, 'micro', C.pale, lines);
        ui.button(
            'follow-signals',
            left ? 'SEGUI I SEGNALI' : 'ESPLORA',
            bx + bw - 164,
            by + 22,
            148,
            36,
            followSignals,
            { active: !!left }
        );
        ui.buttons.at(-1).label = left
            ? 'Esplora la zona rivolto verso il luogo più vicino con un modulo da leggere'
            : 'Esplora la zona';
    } else if (sigs.length && exploreReady() && left) {
        // On phones a single button, marked in gold, beside MODULI.
        const bx = px,
            by = py - 40,
            bw = Math.min(168, pw - 196),
            bh = 30;
        ui.button('follow-signals', `SEGNALI · ${left}`, bx, by, bw, bh, followSignals, { small: true });
        ui.buttons.at(-1).label =
            `${left} ${left === 1 ? 'luogo della zona ha moduli' : 'luoghi della zona hanno moduli'} da leggere: esplora la zona rivolto verso il più vicino`;
        renderer.roundRect(bx + 7, by + bh / 2 - 7, 4, 14, 2, MODULE_TINT);
    }
    if (exploreReady() && state.lander) {
        ui.button(
            'zone-map',
            mobile ? 'MAPPA' : under ? 'MAPPA' : 'MAPPA DELLA ZONA',
            mobile ? px + pw - 90 : under ? px + uw + 8 : w >= 1201 ? 981 : Math.min(773, w - 220),
            mobile ? py - 40 : under ? py + ph + 8 : w < 1000 ? h - 178 : w >= 1201 ? h - 86 : h - 132,
            mobile ? 90 : under ? uw : 200,
            mobile ? 30 : 36,
            openZoneMap,
            { small: mobile }
        );
        ui.buttons.at(-1).label = 'Apri la mappa della zona e scegli dove atterrare con la nave';
    }
    for (let i = 0; i < 4; i++)
        ui.button(
            'station-' + i,
            mobile ? String(i + 1) : i + 1 + ' · ' + short[i],
            35 + i * (sw + 8),
            h - 86,
            sw,
            36,
            () => (state.station = i),
            { active: state.station === i }
        );
    zoneMapUI(mobile);
}
