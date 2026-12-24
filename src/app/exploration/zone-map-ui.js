/** The panel of the map of the zone. */
import { color } from '../../renderer/math.js';
import { FIND_TINT, RARE_TINT, SITE_TINTS } from '../../scene/world/constants.js';
import { palette, theme } from '../../ui/toolkit.js';
import { axesOf, distanceText } from '../../worlds/compass.js';
import { METRE } from '../../worlds/explorer.js';
import { PLACE_WORDS } from '../../worlds/travel.js';
import { renderer, ui, world } from '../core/context.js';
import { state } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { MODULE_DONE, MODULE_TINT } from './signals.js';
import { quickTravel } from './travel.js';
import {
    chooseDest,
    landHere,
    MAP_CELLS,
    MAP_PIXELS,
    padPick,
    placesKnown,
    travelFrom,
    zoneEdge,
    zoneMapTick
} from './zone-map.js';

/** The places already found, each with the sign of its kind. */
function drawKnownPlaces(known, toS) {
    for (const p of known) {
        const [x, y] = toS(p.x, p.z);
        if (p.kind === 'base') {
            renderer.roundRect(x - 5, y - 5, 10, 10, 2, palette.cyan);
            ui.text('BASE', x + 8, y - 7, 'micro', palette.cyan);
        } else if (p.kind === 'sito') renderer.roundRect(x - 4, y - 4, 8, 8, 4, SITE_TINTS[p.state]);
        else if (p.kind === 'raro')
            renderer.poly(
                [
                    [x, y - 5],
                    [x + 5, y],
                    [x, y + 5],
                    [x - 5, y]
                ],
                RARE_TINT
            );
        else if (p.kind === 'minore')
            renderer.poly(
                [
                    [x - 4, y - 3],
                    [x + 4, y - 3],
                    [x, y + 4]
                ],
                FIND_TINT
            );
        else if (p.kind !== 'nave') renderer.roundRect(x - 4, y - 4, 8, 8, 1, palette.pale);
        // A ring round the places of the teaching modules (1.91.0).
        if (p.modulo)
            renderer.roundRect(
                x - 8,
                y - 8,
                16,
                16,
                8,
                color('#000000', 0),
                p.modulo.done ? MODULE_DONE : MODULE_TINT,
                0
            );
    }
}

/** The line from the ship to the point chosen for the landing. */
function drawLandingLine(L, toS, q) {
    if (L) {
        const o = toS(L.x, L.z);
        renderer.line(o, q, color(theme.line, 1), 1);
    }
}

/** The place chosen for the quick travel and the point chosen for the landing. */
function drawChosenPoint({ Z, toS, mx, size, L }) {
    if (Z.dest) {
        const q = toS(Z.dest.x, Z.dest.z),
            tw = Math.min(220, renderer.textWidth(Z.dest.name, 'micro') + 16),
            lx = Math.min(mx + size - tw - 4, Math.max(mx + 4, q[0] - tw / 2));
        renderer.roundRect(q[0] - 10, q[1] - 10, 20, 20, 10, color('#000000', 0), palette.pale, 0);
        renderer.roundRect(lx, q[1] - 34, tw, 20, 10, color(theme.bg, 0.9), color(theme.line, 1));
        wrapClipText(Z.dest.name, lx + 8, q[1] - 31, tw - 16, 'micro', palette.pale, 1);
    } else if (Z.pick) {
        const q = toS(...Z.pick);
        renderer.line([q[0] - 7, q[1] - 7], [q[0] + 7, q[1] + 7], palette.pale, 2);
        renderer.line([q[0] - 7, q[1] + 7], [q[0] + 7, q[1] - 7], palette.pale, 2);
    }
    if (Z.spot) {
        const q = toS(Z.spot.x, Z.spot.z);
        renderer.roundRect(q[0] - 9, q[1] - 9, 18, 18, 9, color('#000000', 0), palette.lime, 0);
        drawLandingLine(L, toS, q);
    }
}

/** North, from the course of the sun (src/worlds/compass.js), and a bar of one kilometre. */
function drawNorthAndScale({ s, mx, size, my }) {
    // North, from the course of the sun (src/worlds/compass.js), and a bar of 1 km.
    const ax =
            state.compassAxes?.key === s.key
                ? state.compassAxes.axes
                : (state.compassAxes = { key: s.key, axes: axesOf(s) }).axes,
        nx = ax.north[0],
        nz = ax.north[1],
        cx = mx + size - 26,
        cy = my + 30;
    renderer.roundRect(cx - 18, cy - 18, 36, 36, 18, color(theme.bg, 0.8), color(theme.line, 1));
    renderer.poly(
        [
            [cx + nx * 13, cy + nz * 13],
            [cx - nz * 5, cy + nx * 5],
            [cx + nz * 5, cy - nx * 5]
        ],
        palette.lime
    );
    ui.text('N', cx - nx * 9, cy - nz * 9 - 6, 'micro', palette.pale, { align: 'center' });
    const km = ((1000 * METRE) / (2 * zoneEdge())) * size;
    renderer.rect(mx + 14, my + size - 18, km, 3, palette.pale);
    ui.text('1 km', mx + 14, my + size - 36, 'micro', palette.pale);
}

/** The legend of the symbols (1.107.0), in the top left corner. */
function drawLegend(mx, my) {
    const lx = mx + 10,
        ly = my + 10,
        rows = [
            ['sito', 'sito, colore per stato'],
            ['raro', 'luogo raro'],
            ['minore', 'luogo minore'],
            ['modulo', 'luogo di un modulo'],
            ['esploratore', 'esploratore'],
            ['nave', 'nave']
        ];
    renderer.roundRect(lx - 4, ly - 4, 170, rows.length * 16 + 8, 6, color(theme.bg, 0.82), color(theme.line, 1));
    rows.forEach(([k, label], i) => {
        const x = lx + 8,
            y = ly + 8 + i * 16;
        if (k === 'sito') renderer.roundRect(x - 4, y - 4, 8, 8, 4, SITE_TINTS[Object.keys(SITE_TINTS)[0]]);
        else if (k === 'raro')
            renderer.poly(
                [
                    [x, y - 5],
                    [x + 5, y],
                    [x, y + 5],
                    [x - 5, y]
                ],
                RARE_TINT
            );
        else if (k === 'minore')
            renderer.poly(
                [
                    [x - 4, y - 3],
                    [x + 4, y - 3],
                    [x, y + 4]
                ],
                FIND_TINT
            );
        else if (k === 'modulo') renderer.roundRect(x - 6, y - 6, 12, 12, 6, color('#000000', 0), MODULE_TINT, 0);
        else if (k === 'esploratore') renderer.roundRect(x - 4, y - 4, 8, 8, 4, palette.lime);
        else
            renderer.poly(
                [
                    [x + 6, y],
                    [x - 4, y + 4],
                    [x - 4, y - 4]
                ],
                palette.amber
            );
        ui.text(label, x + 12, y - 7, 'micro', palette.pale);
    });
}

/** The known places beside the map, nearest first, in pages. */
function drawPlaceList({ mx, size, side, order, Z, my }) {
    const lx = mx + size + 24,
        lw = side - 24,
        rows = Math.max(1, Math.floor((size - 64) / 40)),
        pages = Math.max(1, Math.ceil(order.length / rows)),
        page = Math.min(Z.page || 0, pages - 1);
    ui.tag(`Luoghi scoperti e dei moduli · ${order.length}`, lx, my + 2, palette.cyan);
    order.slice(page * rows, page * rows + rows).forEach(({ p, d }, j) => {
        ui.button(
            'zone-dest-' + j,
            `${p.name}${p.modulo ? (p.modulo.modules.length > 1 ? ` · ${p.modulo.modules.length} moduli` : ' · modulo') : ''} · ${distanceText(d)}`,
            lx,
            my + 24 + j * 40,
            lw,
            34,
            () => chooseDest(p),
            {
                active: Z.dest?.id === p.id,
                aria: `${p.name}, ${PLACE_WORDS[p.kind]}${p.modulo ? `, ${p.modulo.modules.length === 1 ? 'luogo di un modulo' : 'luogo di ' + p.modulo.modules.length + ' moduli'}` : ''}, a ${distanceText(d)}`
            }
        );
    });
    if (pages > 1) {
        ui.button('zone-list-prev', '◂', lx, my + size - 34, 44, 34, () => {
            Z.page = (page + pages - 1) % pages;
        });
        ui.text(`${page + 1} di ${pages}`, lx + lw / 2, my + size - 26, 'micro', palette.muted, {
            align: 'center'
        });
        ui.button('zone-list-next', '▸', lx + lw - 44, my + size - 34, 44, 34, () => {
            Z.page = (page + 1) % pages;
        });
    }
}

function drawPhoneButtons({ size, mx, by, Z, L0, go, step }) {
    const bw = (size - 8) / 2;
    ui.button('zone-land', 'LAND HERE', mx, by, bw, 36, landHere, {
        active: !!Z.spot,
        disabled: !Z.spot || L0?.phase !== 'parked',
        aria: 'Vola fino al punto scelto e atterra'
    });
    ui.button('zone-travel', 'VIAGGIO RAPIDO', mx + bw + 8, by, bw, 36, quickTravel, {
        ...go,
        aria: 'Viaggio rapido fino al luogo scelto'
    });
    const cw = (size - 24 - 88) / 2;
    ui.button('zone-dest-prev', '◂', mx, by + 44, 44, 36, () => step(-1), { aria: 'Luogo scoperto precedente' });
    ui.button('zone-pad', 'PIAZZOLA', mx + 52, by + 44, cw, 36, padPick, { aria: 'Scegli la piazzola della base' });
    ui.button(
        'zone-close',
        'CHIUDI',
        mx + 60 + cw,
        by + 44,
        cw,
        36,
        () => {
            state.zoneMap = null;
        },
        { aria: 'Chiudi la mappa della zona' }
    );
    ui.button('zone-dest-next', '▸', mx + size - 44, by + 44, 44, 36, () => step(1), {
        aria: 'Luogo scoperto successivo'
    });
}

/** The ship, turned as it stands on the ground. */
function drawShipMark(L, toS) {
    if (L) {
        const q = toS(L.x, L.z),
            fx = Math.sin(L.h),
            fz = Math.cos(L.h);
        renderer.poly(
            [
                [q[0] + fx * 9, q[1] + fz * 9],
                [q[0] - fx * 6 + fz * 5, q[1] - fz * 6 - fx * 5],
                [q[0] - fx * 6 - fz * 5, q[1] - fz * 6 + fx * 5]
            ],
            palette.amber
        );
    }
}

function drawWideButtons({ list, size, mx, by, step, Z, L0, go }) {
    // Without the list the arrows at the ends of the row go through the known places.
    const arrows = list ? 0 : 52,
        bw = (size - 24 - 2 * arrows) / 4,
        x0 = mx + arrows;
    if (!list) {
        ui.button('zone-dest-prev', '◂', mx, by, 44, 36, () => step(-1), { aria: 'Luogo scoperto precedente' });
        ui.button('zone-dest-next', '▸', mx + size - 44, by, 44, 36, () => step(1), {
            aria: 'Luogo scoperto successivo'
        });
    }
    ui.button('zone-land', 'LAND HERE', x0, by, bw, 36, landHere, {
        active: !!Z.spot,
        disabled: !Z.spot || L0?.phase !== 'parked',
        aria: 'Vola fino al punto scelto e atterra'
    });
    ui.button('zone-travel', 'VIAGGIO RAPIDO', x0 + bw + 8, by, bw, 36, quickTravel, {
        ...go,
        aria: 'Viaggio rapido fino al luogo scelto'
    });
    ui.button('zone-pad', 'PIAZZOLA', x0 + 2 * (bw + 8), by, bw, 36, padPick, {
        aria: 'Scegli la piazzola della base'
    });
    ui.button(
        'zone-close',
        'CHIUDI',
        x0 + 3 * (bw + 8),
        by,
        bw,
        36,
        () => {
            state.zoneMap = null;
        },
        { aria: 'Chiudi la mappa della zona' }
    );
}

/** The panel, its title and the note on what a tap does. */
function drawHeading({ w, h, mx, my, size, side, mobile, Z }) {
    renderer.rect(0, 0, w, h, color(theme.bg, 0.74));
    ui.panel(mx - 16, my - 74, size + 32 + side, size + (mobile ? 196 : 150), palette.cyan, 0.95);
    ui.tag('Mappa della zona di atterraggio · 4 × 4 km', mx, my - 56, palette.cyan);
    wrapClipText(
        Z.note ||
            (mobile
                ? 'Tocca un luogo scoperto per un viaggio rapido o un punto dove atterrare con la nave.'
                : 'Tocca un luogo scoperto per andarci con un viaggio rapido, o un punto qualsiasi per atterrarci con la nave. Le zone scure sono acqua o terreno troppo ripido per le gambe.'),
        mx,
        my - 36,
        size + side,
        'micro',
        Z.spot || Z.dest ? palette.lime : palette.pale,
        2
    );
}

/** The relief, or how much of it is ready. */
function drawRelief({ mx, my, size, M }) {
    renderer.rect(mx, my, size, size, color(theme.raised, 1));
    if (M?.texture) renderer.drawImage(M.texture, mx, my, size, size);
    else
        ui.text(
            `Rilievo della mappa… ${Math.round((((M?.row || 0) / (MAP_PIXELS + 1)) * 0.6 + ((M?.cell || 0) / MAP_CELLS ** 2) * 0.4) * 100)}%`,
            mx + size / 2,
            my + size / 2 - 8,
            'mini',
            palette.pale,
            { align: 'center' }
        );
}

export function zoneMapUI(mobile) {
    const Z = state.zoneMap,
        s = world.surface;
    if (!Z || !s?.heightAt) return;
    // Wide screens show the known places in a list beside the map (1.76.0).
    const w = renderer.w,
        h = renderer.h,
        M = zoneMapTick(),
        list = !mobile && w >= 1100,
        size = Math.max(180, Math.min(mobile ? w - 36 : 540, h - (mobile ? 270 : 220))),
        side = list ? 296 : 0,
        mx = Math.round((w - size - side) / 2),
        my = mobile ? 112 : 128;
    Z.rect = [mx, my, size];
    drawHeading({ w, h, mx, my, size, side, mobile, Z });
    drawRelief({ mx, my, size, M });
    const toS = (x, z) => [
        mx + ((x + zoneEdge()) / (2 * zoneEdge())) * size,
        my + ((z + zoneEdge()) / (2 * zoneEdge())) * size
    ];
    // The known places (src/worlds/travel.js), the pad, the explorer and the ship.
    const known = placesKnown();
    drawKnownPlaces(known, toS);
    if (s.pad) {
        const p = toS(s.pad.x, s.pad.z);
        renderer.roundRect(p[0] - 6, p[1] - 6, 12, 12, 6, color('#000000', 0), palette.cyan, 0);
    }
    const A = state.avatar;
    if (A && state.explore && !A.aboard) {
        const a = toS(A.x, A.z);
        renderer.roundRect(a[0] - 4, a[1] - 4, 8, 8, 4, palette.lime);
    }
    const L = state.lander;
    drawShipMark(L, toS);
    drawChosenPoint({ Z, toS, mx, size, L });
    drawNorthAndScale({ s, mx, size, my });
    // The legend of the symbols (1.107.0), in the top left corner, where the compass leaves room.
    if (size >= 300) {
        drawLegend(mx, my);
    }
    // The list of the known places, nearest first, in pages.
    const from = travelFrom(),
        order = known.map(p => ({ p, d: Math.hypot(p.x - from[0], p.z - from[1]) })).sort((a, b) => a.d - b.d);
    if (list) {
        drawPlaceList({ mx, size, side, order, Z, my });
    }
    const by = my + size + 14,
        L0 = state.lander,
        step = k => {
            if (!order.length) return;
            const i = order.findIndex(o => o.p.id === Z.dest?.id);
            chooseDest(order[((i < 0 ? (k > 0 ? -1 : 0) : i) + k + order.length) % order.length].p);
        };
    const go = {
        active: !!Z.dest && !state.avatar?.aboard,
        disabled: !Z.dest || !!state.avatar?.aboard || (Z.dest.kind === 'nave' && !L0)
    };
    if (mobile) {
        drawPhoneButtons({ size, mx, by, Z, L0, go, step });
    } else {
        drawWideButtons({ list, size, mx, by, step, Z, L0, go });
    }
}
