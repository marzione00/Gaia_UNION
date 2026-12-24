import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
    planetChart,
    chartPixels,
    regionsSeen,
    markRegion,
    regionPlaces,
    regionName,
    regionCount,
    toChart,
    fromChart,
    ownerIndex,
    groundMetres,
    arrival,
    horizonDistance,
    scanReach,
    CHART_W,
    CHART_H,
    SCAN_MIN,
    SCAN_MAX,
    ARRIVE_OVER,
    BASE_AWAY
} from '../../src/worlds/regioni.js';
import { regionsOf, globe, RADIUS } from '../../src/worlds/globe.js';
import { texelDirection } from '../../src/worlds/orbit-texture.js';
import { METRE } from '../../src/worlds/explorer.js';
import { cleanExplore } from '../../src/store.js';
import { toggleChart } from '../../src/app/flight/chart.js';
import { flightScan } from '../../src/app/flight/regions.js';
import { FLIGHT_KEYS } from '../../src/app/input/vehicle-keys.js';
import { sorgente } from '../aiuti/sorgenti.mjs';
// The regions of the planet seen from the ship (1.97.0): chart, scanner of the ship, record and quick travel.
const STYLE = [
    /—/,
    /\bnon (solo|soltanto)\b/i,
    /\bnon\b[^.;:\n]{0,80}\bma\b/i,
    /\bnon\b[^.;\n]{0,70}:/i,
    /, e non /i,
    /, non /i
];
const read = p => fs.readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

test('regioni: orizzonte e portata dello scanner di bordo', () => {
    // r·arccos(r/(r+h)) is close to √(2rh) for small h, and grows with the height.
    for (const h of [1, 10, 100])
        assert.ok(Math.abs(horizonDistance(h, 13333) - Math.sqrt(2 * 13333 * h)) / Math.sqrt(2 * 13333 * h) < 0.01, h);
    assert.equal(horizonDistance(0, 100), 0);
    assert.ok(Math.abs(horizonDistance(1e9, 1) - Math.PI / 2) < 1e-6, 'mai oltre un quarto di giro');
    // On the planet of the scene (radius RADIUS units, about 13,3 km) the scanner reaches the horizon, from 500 m to 3 km.
    const R = RADIUS / METRE;
    assert.ok(R > 13200 && R < 13400, R);
    assert.equal(scanReach(0), SCAN_MIN);
    assert.equal(scanReach(5000), SCAN_MAX);
    assert.ok(
        Math.abs(scanReach(40) - horizonDistance(40, R)) < 1e-9 && scanReach(40) > 1000 && scanReach(40) < 1060,
        scanReach(40)
    );
    let last = 0;
    for (let m = 0; m <= 1000; m += 25) {
        const r = scanReach(m);
        assert.ok(r >= last - 1e-9 && r >= SCAN_MIN && r <= SCAN_MAX);
        last = r;
    }
});

test('regioni: la carta equirettangolare divide i pixel fra le regioni come il globo', () => {
    // toChart inverts texelDirection, the map of the orbit.
    for (const [i, j] of [
        [0, 0],
        [17, 40],
        [95, 48],
        [191, 95],
        [100, 3]
    ]) {
        const p = texelDirection(i, j, CHART_W, CHART_H),
            [u, v] = toChart(p);
        assert.ok(Math.abs(u * CHART_W - 0.5 - i) < 1e-6 && Math.abs(v * CHART_H - 0.5 - j) < 1e-6, [i, j, u, v]);
        const q = fromChart(u, v);
        assert.ok(dot(p, q) > 1 - 1e-12);
    }
    for (const index of [7, 30]) {
        const C = planetChart(index),
            R = regionsOf(index);
        assert.equal(C.done, false);
        assert.equal(C.step(), true);
        assert.equal(C.done, true);
        assert.equal(C.width, CHART_W);
        assert.equal(C.height, CHART_H);
        assert.equal(regionCount(index), R.length);
        // Every region has its pixels, and the region of each pixel is the one the globe gives to its direction.
        const n = new Map();
        for (const o of C.owner) n.set(o, (n.get(o) || 0) + 1);
        assert.equal(n.size, R.length);
        assert.ok(Math.min(...n.values()) >= 40, Math.min(...n.values()));
        const G = globe(index);
        for (let k = 0; k < C.owner.length; k += 97) {
            const i = k % CHART_W,
                j = Math.floor(k / CHART_W),
                p = texelDirection(i, j, CHART_W, CHART_H);
            assert.equal(R[C.owner[k]].id, G.owner(p).id, k);
            assert.equal(C.owner[k], ownerIndex(R, p));
        }
        // The middle of each region falls on one of its own pixels.
        for (const r of R) {
            const [u, v] = toChart(r.dir),
                i = Math.min(CHART_W - 1, Math.floor(u * CHART_W)),
                j = Math.min(CHART_H - 1, Math.floor(v * CHART_H));
            assert.equal(R[C.owner[j * CHART_W + i]].id, r.id, r.id);
        }
        // Regions flown over keep the colours of the map; the others turn grey and darker; the edge of the base is pale.
        const seen = new Set(['base', R[5].id]),
            px = chartPixels(C, seen);
        assert.equal(px.length, CHART_W * CHART_H * 4);
        let lit = 0,
            dim = 0,
            pale = 0;
        for (let k = 0; k < C.owner.length; k++) {
            const i = k % CHART_W,
                j = Math.floor(k / CHART_W),
                right = C.owner[j * CHART_W + ((i + 1) % CHART_W)],
                below = j + 1 < CHART_H ? C.owner[k + CHART_W] : C.owner[k],
                edge = right !== C.owner[k] || below !== C.owner[k];
            assert.equal(px[k * 4 + 3], 255);
            if (edge) {
                if (R[C.owner[k]].id === 'base') {
                    assert.deepEqual([...px.slice(k * 4, k * 4 + 3)], [150, 225, 240]);
                    pale++;
                }
                continue;
            }
            if (C.colours[k * 4 + 3] === 0) continue;
            const c = [...C.colours.slice(k * 4, k * 4 + 3)],
                o = [...px.slice(k * 4, k * 4 + 3)];
            if (seen.has(R[C.owner[k]].id)) {
                assert.deepEqual(o, c);
                lit++;
            } else {
                const spread = a => Math.max(...a) - Math.min(...a);
                assert.ok(
                    o.reduce((a, b) => a + b) <= c.reduce((a, b) => a + b) * 0.6 + 31 &&
                        spread(o) <= spread(c) * 0.25 + 1,
                    [c, o]
                );
                dim++;
            }
        }
        assert.ok(lit > 20 && dim > 1000 && pale > 10, [lit, dim, pale]);
    }
});

test('regioni: registro delle regioni sorvolate e degli atterraggi, viaggio rapido', () => {
    assert.equal(regionName('base'), 'Regione della base');
    assert.equal(regionName('z20'), 'Regione 20');
    assert.equal(regionName(null), 'Regione della base');
    const rec = { s: [], l: [] };
    let S = regionsSeen(rec);
    assert.deepEqual([...S.over], ['base']);
    assert.equal(S.landed.size, 0);
    assert.equal(markRegion(rec, 'o', 'z20'), true);
    assert.equal(markRegion(rec, 'o', 'z20'), false);
    assert.equal(markRegion(rec, 'u', 'base'), true);
    S = regionsSeen(rec);
    assert.deepEqual([...S.over], ['base', 'z20']);
    assert.deepEqual([...S.landed], ['base']);
    // The places in the diary of a region: registered and detected, each once.
    rec.r = ['r1', 'r2'];
    rec.k = ['r2', 'n3'];
    rec.z = { z20: { n: ['n0'], k: ['n0', 'f4'] } };
    assert.equal(regionPlaces(rec, 'base'), 3);
    assert.equal(regionPlaces(rec, 'z20'), 2);
    assert.equal(regionPlaces(rec, 'z21'), 0);
    // The store keeps the lists of regions with valid names only.
    const kept = cleanExplore({
        7: { s: [], l: [], o: ['z20', 'base', 'z150', 'z3', 'x', 'z3'], u: ['base', 'z20', 'z999'] }
    })['7'];
    assert.deepEqual(kept.o, ['z20', 'z3']);
    assert.deepEqual(kept.u, ['base', 'z20']);
    assert.equal(cleanExplore({ 7: { s: [], l: [], o: ['zz'] } })['7'], undefined);
    // Distances along the ground: half way round the planet is half its circumference, about 41,9 km.
    const R = regionsOf(7);
    assert.ok(Math.abs(groundMetres([1, 0, 0], [-1, 0, 0]) - (Math.PI * RADIUS) / METRE) < 1e-6);
    assert.ok(Math.abs(groundMetres(R[0].dir, R[0].dir)) < 0.01);
    // A quick travel arrives over the middle of a wild region, or BASE_AWAY units from the base, facing it.
    assert.deepEqual(arrival('z20', [5, 6], 0.7), { x: 0, z: 0, h: 0.7 });
    const b = [100, -40],
        a = arrival('base', b, 0);
    assert.ok(Math.abs(Math.hypot(a.x - b[0], a.z - b[1]) - BASE_AWAY) < 1e-9);
    assert.ok(
        Math.abs(Math.sin(a.h) * (b[1] - a.z) - Math.cos(a.h) * (b[0] - a.x)) < 1e-9 &&
            Math.sin(a.h) * (b[0] - a.x) + Math.cos(a.h) * (b[1] - a.z) > 0,
        'muso verso la base'
    );
    assert.ok(ARRIVE_OVER / METRE > 1000 && ARRIVE_OVER / METRE < 1030);
});

test('regioni: comandi in volo, colonne dei luoghi e testi', () => {
    const app = sorgente('src/app'),
        w = sorgente('src/scene/world.js');
    for (const s of [
        "B('fly-scan', 'SCANNER'",
        "B('fly-chart', 'MAP'",
        "ui.button('chart-go', 'VIAGGIO RAPIDO'",
        'if (state.flight) flightLabels(mobile);',
        'chartUI(mobile);',
        'flightScan, toggleChart, regionTravel'
    ])
        assert.ok(app.includes(s), s);
    assert.ok(w.includes('if(s.flight&&s.flightBeacons)this.drawBeacons(s.flightBeacons);'));
    assert.ok(w.includes('(p.r||SCAN_RANGE)'));
    assert.ok(FLIGHT_KEYS.f === flightScan && FLIGHT_KEYS.m === toggleChart);
    // The texts of the flight, of the scanner and of the chart, in the house style.
    const texts = sorgente('src/app/flight')
        .frasi()
        .filter(t => /regione|Scanner di bordo|Carta|orizzonte|Viaggio rapido/i.test(t));
    assert.ok(texts.length >= 4, texts.length);
    for (const t of texts) for (const r of STYLE) assert.ok(!r.test(t), t);
    for (const t of [read('CHANGELOG.md').split('\n# ')[0], read('src/worlds/regioni.js')])
        for (const r of STYLE) assert.ok(!r.test(t), r);
});
