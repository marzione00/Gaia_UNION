/** The chart of the planet. */
import { color } from '../../renderer/math.js';
import { palette, theme } from '../../ui/toolkit.js';
import { offPlane, regionOf as globeRegion, regionsOf as globeRegions } from '../../worlds/globe.js';
import {
    CHART_H,
    CHART_W,
    chartPixels,
    fromChart,
    groundMetres,
    ownerIndex,
    planetChart,
    regionCount,
    regionName,
    regionPlaces,
    regionsSeen,
    toChart
} from '../../worlds/regioni.js';
import { renderer, ui } from '../core/context.js';
import { state, store } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { regionTravel } from './travel.js';

/** CARTA, or M in flight: the chart of the planet. */
export function toggleChart() {
    state.chart = state.chart ? null : { pick: null, note: '' };
}

/** The chart of the open planet: made a few rows at a frame, and painted again when a region is flown over. */
const charts = new Map();

function chartTick() {
    let M = charts.get(state.selected);
    if (!M) {
        if (charts.size > 2) charts.delete(charts.keys().next().value);
        M = { C: planetChart(state.selected), key: null, texture: null };
        charts.set(state.selected, M);
    }
    if (!M.C.done && !M.C.step(7)) return M;
    const seen = regionsSeen(store.data.explore[String(state.selected)]),
        key = [...seen.over].join(',');
    if (M.key !== key && renderer.uploadPixels) {
        M.texture = renderer.uploadPixels(CHART_W, CHART_H, chartPixels(M.C, seen.over), M.texture || null);
        M.key = key;
    }
    return M;
}

/** Where the ship is on the sphere, and where it points: two unit directions. */
function shipOnGlobe() {
    const F = state.flight?.F;
    if (!F) return null;
    const r = globeRegion(state.selected, state.region || 'base');
    return { at: offPlane(r, F.x, F.z), ahead: offPlane(r, F.x + Math.sin(F.h) * 300, F.z + Math.cos(F.h) * 300) };
}

/** A tap on the chart chooses the region under it. */
export function chartTap(x, y) {
    const Z = state.chart;
    if (!Z?.rect) return;
    const [cx, cy, cw, ch] = Z.rect;
    if (x < cx || y < cy || x > cx + cw || y > cy + ch) return;
    const regions = globeRegions(state.selected),
        r = regions[ownerIndex(regions, fromChart((x - cx) / cw, (y - cy) / ch))];
    Z.pick = r.id;
    Z.note = '';
}

/** The panel of the chart (1.97.0): the regions flown over in the colours of their ground, the others grey; the base,
 * the regions of the landings, the ship and its heading; the region chosen with what the diary holds of it, its
 * distance and the quick travel. */
export function chartUI(mobile) {
    const Z = state.chart;
    if (!Z) return;
    const w = renderer.w,
        h = renderer.h,
        M = chartTick(),
        cw = Math.round(Math.max(240, Math.min(mobile ? w - 36 : 860, (h - (mobile ? 330 : 300)) * 2))),
        ch = Math.round(cw / 2),
        cx = Math.round((w - cw) / 2),
        cy = mobile ? 128 : 146;
    Z.rect = [cx, cy, cw, ch];
    const rec = store.data.explore[String(state.selected)] || { s: [], l: [] },
        seen = regionsSeen(rec),
        total = regionCount(state.selected),
        regions = globeRegions(state.selected);
    renderer.rect(0, 0, w, h, color(theme.bg, 0.74));
    ui.panel(cx - 16, cy - 78, cw + 32, ch + (mobile ? 236 : 186), palette.cyan, 0.95);
    ui.tag(
        mobile
            ? `Carta del pianeta · ${seen.over.size} di ${total}`
            : `Carta del pianeta · ${seen.over.size} regioni sorvolate su ${total} · ${Math.round((seen.over.size / total) * 100)} %`,
        cx,
        cy - 60,
        palette.cyan
    );
    wrapClipText(
        Z.note ||
            (mobile
                ? 'Tocca una regione. Il viaggio rapido porta la nave sopra le regioni già sorvolate.'
                : 'Le regioni sorvolate prendono i colori del suolo, le altre restano grigie. Tocca una regione per vederla; il viaggio rapido porta la nave sopra quelle già sorvolate.'),
        cx,
        cy - 38,
        cw,
        'micro',
        palette.pale,
        2
    );
    renderer.rect(cx, cy, cw, ch, color(theme.raised, 1));
    if (M.texture) renderer.drawImage(M.texture, cx, cy, cw, ch);
    else ui.text('Disegno la carta…', cx + cw / 2, cy + ch / 2 - 8, 'mini', palette.pale, { align: 'center' });
    const toS = p => {
        const [u, v] = toChart(p);
        return [cx + u * cw, cy + v * ch];
    };
    // The equator of the map and the regions of the landings.
    renderer.line([cx, cy + ch / 2], [cx + cw, cy + ch / 2], color(theme.ink, 0.18), 1);
    for (const id of seen.landed) {
        const r = regions.find(q => q.id === id);
        if (r) {
            const [x, y] = toS(r.dir);
            renderer.roundRect(x - 3, y - 3, 6, 6, 3, palette.amber);
        }
    }
    {
        const [x, y] = toS(regions[0].dir);
        renderer.roundRect(x - 5, y - 5, 10, 10, 2, palette.cyan);
        ui.text('BASE', x + 8, y - 7, 'micro', palette.cyan);
    }
    const sel = Z.pick ? regions.find(r => r.id === Z.pick) : null;
    if (sel) {
        const [x, y] = toS(sel.dir);
        renderer.roundRect(x - 10, y - 10, 20, 20, 10, color('#000000', 0), palette.pale, 0);
    }
    const G = shipOnGlobe();
    if (G) {
        const [x, y] = toS(G.at),
            [ax, ay] = toS(G.ahead);
        let dx = ax - x;
        const dy = ay - y;
        if (Math.abs(dx) > cw / 2) dx -= Math.sign(dx) * cw;
        const l = Math.hypot(dx, dy) || 1,
            fx = dx / l,
            fy = dy / l;
        renderer.poly(
            [
                [x + fx * 10, y + fy * 10],
                [x - fx * 6 + fy * 6, y - fy * 6 - fx * 6],
                [x - fx * 6 - fy * 6, y - fy * 6 + fx * 6]
            ],
            palette.amber
        );
    }
    // The region chosen.
    const by = cy + ch + 14;
    if (sel) {
        const over = seen.over.has(sel.id),
            landed = seen.landed.has(sel.id),
            places = regionPlaces(rec, sel.id),
            here = sel.id === (state.region || 'base');
        const km = G ? (groundMetres(G.at, sel.dir) / 1000).toFixed(1).replace('.', ',') : null;
        const regionState = here
            ? 'la nave è qui'
            : sel.id === 'base'
              ? 'la regione della base'
              : landed
                ? 'sorvolata, con un atterraggio'
                : over
                  ? 'sorvolata'
                  : 'ancora da sorvolare';
        wrapClipText(
            `${regionName(sel.id)}: ${regionState}${places ? `, ${places === 1 ? '1 luogo' : places + ' luoghi'} nel diario` : ''}${km && !here ? `, a ${km} km dalla nave` : ''}.`,
            cx,
            by,
            cw,
            mobile ? 'micro' : 'mini',
            over ? palette.lime : palette.pale,
            2
        );
    } else
        wrapClipText(
            mobile
                ? 'Carta equirettangolare, come la mappa dell’orbita: verso i poli le regioni appaiono più larghe.'
                : 'Carta equirettangolare, come la mappa vista dall’orbita: longitudine e colatitudine in proporzione, così verso i poli le regioni appaiono più larghe di quanto sono.',
            cx,
            by,
            cw,
            'micro',
            palette.muted,
            2
        );
    const go =
        !!sel && seen.over.has(sel.id) && sel.id !== (state.region || 'base') && !!state.flight && !state.flight.travel;
    const bw = mobile ? (cw - 8) / 2 : 200,
        bx = mobile ? cx : cx + cw - 2 * bw - 8,
        row = by + (mobile ? 46 : 44);
    ui.button('chart-go', 'VIAGGIO RAPIDO', bx, row, bw, 36, () => regionTravel(sel.id), {
        active: go,
        disabled: !go,
        aria: sel ? `Viaggio rapido sopra ${regionName(sel.id)}` : 'Scegli una regione già sorvolata'
    });
    ui.button(
        'chart-close',
        'CHIUDI',
        bx + bw + 8,
        row,
        bw,
        36,
        () => {
            state.chart = null;
        },
        { aria: 'Chiudi la carta del pianeta' }
    );
}
