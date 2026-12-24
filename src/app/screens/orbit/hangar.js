/** The hangar and the panel of the ship chosen for the descent. */
import { shipOf, SHIPS } from '../../../craft/hangar.js';
import { areaOf } from '../../../scene/systems.js';
import { C } from '../../../ui/toolkit.js';
import { currentShip, setShip } from '../../../worlds/lander.js';
import { scanReach } from '../../../worlds/regioni.js';
import { renderer, ui } from '../../core/context.js';
import { say } from '../../core/messages.js';
import { num } from '../../core/numbers.js';
import { state, store } from '../../core/state.js';
import { wrapClipText } from '../../core/text.js';
import { coverage, sectorColors, sectors, worldEntry } from '../../core/units.js';
import { modelOf } from '../../flight/flight.js';
import { buttonsModule } from '../../frame/unit-buttons.js';
import { expeditionsOf } from './expeditions.js';

/** The hangar (1.99.0, src/craft/hangar.js): the three ships of the explorer, the one chosen turning in front of the
 * planet (src/scene/world.js, drawHangar), with what it is and how it would fly on this planet. */
export function toggleHangar() {
    state.hangar = state.hangar ? null : { pick: currentShip().key };
    if (state.hangar) Object.assign(state, { physicsFor: null, expeditionsFor: null });
}

export function useShip(key) {
    const ship = setShip(key);
    store.data.preferences.ship = ship.key;
    store.save();
    // A ship left on this planet stays in the hangar: the new one comes down to the pad at the next landing.
    if (state.lander && !state.flight) {
        state.lander = null;
        state.landerPose = null;
    }
    say(`Nave ${ship.name} pronta, ${ship.role}. ${ship.text}`);
}

export function hangarPanel(m, mobile) {
    const w = renderer.w,
        h = renderer.h,
        px = mobile ? 18 : w - 370,
        pw = mobile ? w - 36 : 334,
        py = mobile ? h - 372 : 247,
        ph = mobile ? 276 : h - 337,
        H = state.hangar,
        ship = shipOf(H.pick),
        inUse = currentShip().key === ship.key;
    ui.panel(px, py, pw, ph, C.cyan, 0.92);
    ui.tag(`Hangar · ${SHIPS.length} navi dell’esploratore`, px + 20, py + 19, C.cyan);
    const bw = (pw - 40 - 16) / 3;
    SHIPS.forEach((s, k) => {
        ui.button(
            'hangar-' + s.key,
            s.name.toUpperCase(),
            px + 20 + k * (bw + 8),
            py + 40,
            bw,
            32,
            () => {
                H.pick = s.key;
            },
            { small: true, active: H.pick === s.key }
        );
        ui.buttons.at(-1).label = `${s.name}, ${s.role}`;
    });
    ui.text(`${ship.name} · ${ship.role}${inUse ? ' · in uso' : ''}`, px + 20, py + 84, 'mini', C.lime);
    let y = py + 106;
    const lines = mobile ? 2 : 4;
    wrapClipText(ship.text, px + 20, y, pw - 40, 'micro', C.pale, lines);
    y += lines * 18 + 10;
    // How it would fly on this planet: the model of the planet times the handling of the ship.
    const M = modelOf(state.selected, ship),
        km = (scanReach(1000, ship.handling.scan) / 1000).toFixed(1).replace('.', ',');
    const rows = [
        ['Velocità massima', `${Math.round(M.top)} m/s`],
        ['Afterburner', `${Math.round(M.boost)} m/s`],
        ['Virate', `${num(M.yaw, 2)} rad/s`],
        ['Motori di sostegno', `${Math.round(M.hover)} m/s`],
        ['Scanner da 1 km di quota', `${km} km`]
    ];
    if (!mobile) {
        ui.text('Su questo pianeta', px + 20, y, 'micro', C.amber);
        y += 22;
    }
    const shown = mobile ? rows.filter((_, k) => k !== 1 && k !== 3) : rows,
        room = py + ph - (mobile ? 50 : 56) - y,
        n = Math.max(0, Math.min(shown.length, Math.floor(room / 20)));
    shown.slice(0, n).forEach(([a, b], k) => {
        ui.text(a, px + 20, y + k * 20, 'micro', C.muted);
        ui.text(b, px + pw - 20, y + k * 20, 'micro', C.pale, { align: 'right' });
    });
    const cw = (pw - 40 - 8) / 2,
        by = py + ph - (mobile ? 44 : 50);
    ui.button('hangar-use', inUse ? 'IN USE ✓' : 'USE THIS SHIP', px + 20, by, cw, 36, () => useShip(ship.key), {
        small: mobile,
        active: !inUse,
        disabled: inUse || !!state.flight
    });
    ui.buttons.at(-1).label = `Usa ${ship.name} per volare sui pianeti`;
    ui.button(
        'hangar-close',
        'CHIUDI',
        px + 28 + cw,
        by,
        cw,
        36,
        () => {
            state.hangar = null;
        },
        { small: mobile }
    );
    ui.buttons.at(-1).label = 'Chiudi l’hangar';
}

export function orbitPanel(m, mobile) {
    const w = renderer.w,
        h = renderer.h;
    // On phones the panel ends above the bottom buttons.
    const px = mobile ? 18 : w - 370,
        pw = mobile ? w - 36 : 334,
        py = mobile ? h - 372 : 247,
        ph = mobile ? 276 : h - 337;
    ui.panel(px, py, pw, ph, sectorColors[m.sector], 0.76);
    ui.tag(sectors[m.sector] + ' · ' + areaOf(state.selected).name, px + 20, py + 19, sectorColors[m.sector]);
    wrapClipText(m.title, px + 20, py + 50, pw - 40, 'sub', C.pale, 2);
    ui.text(coverage(m), px + 20, py + 100, 'mini', C.lime);
    if (!mobile) {
        const room = ph - 110 - 48 - 139,
            lines = Math.max(1, Math.min(5, Math.floor((room - 64) / 25)));
        wrapClipText(m.description, px + 20, py + 139, pw - 40, 'body', C.muted, lines);
        const y = py + 139 + lines * 25 + 10;
        const entry = worldEntry(m.id);
        if (entry && y + 70 < py + ph - 158) {
            ui.text('Fenomeno del pianeta', px + 20, y, 'mini', C.amber);
            wrapClipText(
                entry.phenomenon +
                    (entry.status === 'prototipo' ? ': scendi in superficie per vederlo.' : ': in preparazione.'),
                px + 20,
                y + 22,
                pw - 40,
                'micro',
                C.muted,
                2
            );
        } else if (y + 54 < py + ph - 158) {
            ui.text('NELL’UNITÀ', px + 20, y, 'mini', C.amber);
            wrapClipText(
                'Lezione su tre livelli · laboratorio · quattro domande · fonti',
                px + 20,
                y + 22,
                pw - 40,
                'micro',
                C.muted,
                2
            );
        }
    }
    // The expeditions of the planet: exercises of the chapter, or questions of the mathematics path.
    const done = expeditionsOf(state.selected).filter(x => x.done).length,
        open = expeditionsOf(state.selected).filter(x => x.kind !== 'attesa').length;
    ui.button(
        'expeditions',
        `SPEDIZIONI · ${done} DI ${open}`,
        px + 18,
        mobile ? py + 124 : py + ph - 158,
        pw - 36,
        mobile ? 34 : 38,
        () => Object.assign(state, { expeditionsFor: state.selected, physicsFor: null }),
        { small: mobile }
    );
    ui.buttons.at(-1).label = `Apri le spedizioni del pianeta: ${done} completate su ${open}`;
    buttonsModule(m, px + 18, py + ph - 110, pw - 36);
}
