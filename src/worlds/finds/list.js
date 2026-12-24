/** Which finds a region has, their measures and their stories. */
import { parola } from '../../lingua.js';
import { seededRandom } from '../../scene/systems.js';
import { BIOME } from '../biomes/catalogue.js';
import { EDGE, METRE } from '../explorer.js';
import { planetPhysics } from '../planet-physics.js';
import { clearingOf } from '../sites/model.js';
import { word } from '../wonders.js';

/** Largest distance from a place to see that findList leaves on dry land (metres), spacing of the points it
 * measures (metres), most minor places of a planet, least distance between two of them and farthest spot tried
 * around the point farthest from everything (units). */
export const FIND_TARGET = 400,
    FIND_STEP = 50,
    MOST_FINDS = 40,
    FIND_GAP = 90,
    FIND_SEARCH = 120;

/** Reach of the impulse of the scanner for the minor places (units, 500 m): src/app.js. */
export const FIND_SCAN = 500 * METRE;

const G0 = 9.80665,
    SOLAR = 1361;

const it = (x, d = 1) =>
    x
        .toFixed(d)
        .replace('.', ',')
        .replace(/^-(?=[\d,]*[1-9])/, '−')
        .replace(/^-/, '');

const big = x => Math.round(x).toLocaleString('it-IT'),
    m = (units, d = 1) => it(units / METRE, d);

/** Kinds of minor place: label, first word of the name, radius of its ground (units), what the planet needs. */
export const FIND_KINDS = Object.freeze({
    affioramento: { label: 'vena di minerale', name: 'Vena', r: 6, when: () => true },
    grotta: { label: 'ingresso di grotta', name: 'Spelunca', r: 18, when: () => true },
    meteorite: { label: 'meteorite ferroso', name: 'Lapis', r: 6, when: () => true },
    faro: { label: 'faro di navigazione', name: 'Pharus', r: 6, when: () => true },
    attrezzatura: { label: 'trivella abbandonata', name: 'Terebra', r: 7, when: () => true },
    cippo: { label: 'cippo della prima spedizione', name: 'Cippus', r: 3, when: () => true },
    ossa: { label: 'scheletro di un grande animale', name: 'Sceletus', r: 8, when: s => s.species.some(boned) }
});

/** Animals with bones: every form but the floating medusae. */
const boned = sp => sp.kind === 'animal' && sp.form !== 'medusa';

/** Minerals of the veins: density (kg/m³), colour, habit of the crystals (prism, cube or crust). */
export const MINERALS = Object.freeze({
    quarzo: { rho: 2650, col: [0.86, 0.85, 0.82, 1], habit: 'prisma' },
    gesso: { rho: 2320, col: [0.93, 0.9, 0.84, 1], habit: 'prisma' },
    pirite: { rho: 5010, col: [0.74, 0.63, 0.33, 1], habit: 'cubo' },
    magnetite: { rho: 5170, col: [0.16, 0.16, 0.18, 1], habit: 'cubo' },
    ematite: { rho: 5260, col: [0.42, 0.15, 0.12, 1], habit: 'crosta' },
    malachite: { rho: 3900, col: [0.13, 0.5, 0.34, 1], habit: 'crosta' },
    zolfo: { rho: 2070, col: [0.88, 0.78, 0.2, 1], habit: 'crosta' },
    olivina: { rho: 3300, col: [0.42, 0.55, 0.2, 1], habit: 'crosta' }
});

const VEINS = {
    volcanic: ['zolfo', 'olivina', 'magnetite'],
    barren: ['ematite', 'magnetite', 'quarzo'],
    arctic: ['quarzo', 'gesso', 'pirite'],
    desert: ['ematite', 'gesso', 'quarzo'],
    oceanic: ['malachite', 'pirite', 'quarzo'],
    terrestrial: ['quarzo', 'malachite', 'pirite']
};

/** The places to see of a surface (base, settlements, places of the card, sites, rare places) as points (x, z). */
export function marksOf(s) {
    const st = s.stations,
        base = [
            st.reduce((a, q) => a + q.position[0], 0) / st.length,
            st.reduce((a, q) => a + q.position[2], 0) / st.length
        ];
    return [
        base,
        ...(s.settlements || []).map(t => [t.position[0], t.position[2]]),
        ...s.places.map(q => [q.position[0], q.position[2]]),
        ...(s.sites || []).map(x => [x.x, x.z]),
        ...(s.rares || []).map(x => [x.x, x.z])
    ];
}

/** Minor places of a surface `s` whose sites, rare places and pad are known (prepareZone in
 * src/worlds/lander.js): { id 'f0'…, kind, x, y, z, h, r, biome, seed, name, story, and the sizes of its model }. */
export function findList(s) {
    const F = s.field;
    if (!F?.biomes) return [];
    const g = s.genome,
        p = planetPhysics()[s.index],
        r = seededRandom((s.seed ?? g.terrain.seed) ^ 0xf1d5),
        sea = s.seaY,
        step = FIND_STEP * METRE,
        n = Math.floor((2 * EDGE) / step),
        at = k => -EDGE + (k + 0.5) * step;
    const marks = marksOf(s),
        clear = clearingOf([
            ...(s.sites || []),
            ...(s.rares || []),
            ...(s.pad ? [{ x: s.pad.x, z: s.pad.z, r: 42 }] : [])
        ]);
    // The points of dry land, as in scripts/documenti/varieta.mjs, with the square of their distance from the nearest place to see.
    const LX = [],
        LZ = [];
    for (let j = 0; j < n; j++)
        for (let k = 0; k < n; k++) {
            const x = at(k),
                z = at(j);
            if (sea === null || s.heightAt(x, z) >= sea - 0.5) {
                LX.push(x);
                LZ.push(z);
            }
        }
    const N = LX.length,
        D = new Float64Array(N).fill(Infinity);
    const near = (x, z) => {
        for (let i = 0; i < N; i++) {
            const dx = LX[i] - x,
                dz = LZ[i] - z,
                d = dx * dx + dz * dz;
            if (d < D[i]) D[i] = d;
        }
    };
    for (const [px, pz] of marks) near(px, pz);
    const kinds = Object.keys(FIND_KINDS).filter(k => FIND_KINDS[k].when(s));
    for (let i = kinds.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [kinds[i], kinds[j]] = [kinds[j], kinds[i]];
    }
    const out = [],
        limit = (FIND_TARGET * METRE) ** 2;
    // A spot at (x, z) for a minor place of radius rr: dry and gentle, outside the square of the stations and inside
    // the zone, clear of the sites, the rare places, the pad, the settlements and the other minor places.
    const fits = (x, z, rr) => {
        if (
            Math.max(Math.abs(x), Math.abs(z)) < 122 + rr ||
            Math.abs(x) > EDGE - rr - 30 ||
            Math.abs(z) > EDGE - rr - 30
        )
            return null;
        if (
            clear(x, z, rr + 8) ||
            out.some(o => Math.hypot(o.x - x, o.z - z) < FIND_GAP) ||
            s.places.some(q => Math.hypot(q.position[0] - x, q.position[2] - z) < rr + 12)
        )
            return null;
        const y = s.heightAt(x, z);
        if ((sea !== null && y < sea + 0.35) || s.clear?.blocked(x, z)) return null;
        for (let k = 0; k < 6; k++) {
            const a = (k * Math.PI) / 3,
                qx = x + Math.cos(a) * rr,
                qz = z + Math.sin(a) * rr,
                qy = s.heightAt(qx, qz);
            if (
                Math.abs(qy - y) > Math.max(1.6, rr * 0.3) ||
                (sea !== null && qy < sea + 0.15) ||
                s.clear?.blocked(qx, qz)
            )
                return null;
        }
        return y;
    };
    for (let tries = 0; out.length < MOST_FINDS && tries < 400; tries++) {
        let w = -1;
        for (let i = 0; i < N; i++) if (w < 0 || D[i] > D[w]) w = i;
        if (w < 0 || D[w] <= limit) break;
        const q = { x: LX[w], z: LZ[w] };
        const kind = kinds[out.length % kinds.length],
            rr = FIND_KINDS[kind].r;
        // The farthest point, or the nearest spot around it that fits, on rings 15 units apart up to FIND_SEARCH (the
        // farthest points are often in the shallows); when none fits, the points within 40 units of it are left out
        // of the search.
        let spot = null;
        for (let d = 0; d <= FIND_SEARCH && !spot; d += 15)
            for (let a = 0; a < (d ? 8 : 1) && !spot; a++) {
                const x = q.x + Math.cos((a * Math.PI) / 4 + d) * d,
                    z = q.z + Math.sin((a * Math.PI) / 4 + d) * d,
                    y = fits(x, z, rr);
                if (y !== null) spot = [x, z];
            }
        if (!spot) {
            for (let i = 0; i < N; i++) if ((LX[i] - q.x) ** 2 + (LZ[i] - q.z) ** 2 < 1600) D[i] = 0;
            continue;
        }
        const [x, z] = spot;
        out.push({ kind, x: +x.toFixed(2), z: +z.toFixed(2), b: F.biomeAt(x, z).id });
        near(x, z);
    }
    const used = new Set(),
        animals = s.species.filter(boned);
    return out.map((o, j) => {
        const rr = seededRandom(((s.seed ?? g.terrain.seed) ^ 0xf17d) + j * 7907),
            K = FIND_KINDS[o.kind];
        let name;
        do name = K.name + ' ' + word(rr);
        while (used.has(name));
        used.add(name);
        const place = {
            id: 'f' + j,
            kind: o.kind,
            x: o.x,
            y: +s.heightAt(o.x, o.z).toFixed(3),
            z: o.z,
            h: +(rr() * Math.PI * 2).toFixed(4),
            r: K.r,
            biome: o.b,
            seed: Math.floor(rr() * 1e9),
            name
        };
        findSizes(place, rr, g);
        place.story = findStory(place, p, animals);
        return place;
    });
}

/** Sizes of the model, chosen once so that the story and the model agree (units). */
function findSizes(o, r, g) {
    switch (o.kind) {
        case 'affioramento': {
            const v = VEINS[g.family] || VEINS.barren;
            o.mineral = v[Math.floor(r() * v.length)];
            o.size = +(1.2 + r() * 0.7).toFixed(2);
            o.count = 8 + Math.floor(r() * 8);
            // The largest crystal: a prism 25 to 60 cm long or a cube 6 to 15 cm wide.
            o.crystal = +(
                (MINERALS[o.mineral].habit === 'cubo' ? 0.06 + r() * 0.09 : 0.25 + r() * 0.35) * METRE
            ).toFixed(3);
            break;
        }
        case 'grotta':
            o.width = +(4 + r() * 2).toFixed(2);
            o.height = +(3 + r() * 1.4).toFixed(2);
            o.mound = +(9 + r() * 3).toFixed(2);
            break;
        case 'meteorite':
            o.size = +(0.45 + r() * 0.35).toFixed(3);
            break;
        case 'faro':
            o.height = +(8 + r() * 3).toFixed(2);
            break;
        case 'attrezzatura':
            o.height = +(4 + r() * 2).toFixed(2);
            o.crates = 2 + Math.floor(r() * 3);
            break;
        case 'cippo':
            o.height = +(1.2 + r() * 0.6).toFixed(2);
            o.courses = 5 + Math.floor(r() * 3);
            break;
        case 'ossa':
            o.length = +(5.5 + r() * 3.5).toFixed(2);
            o.ribs = 9 + Math.floor(r() * 5);
            break;
    }
}

/** The story of a minor place: what it is and a calculation with the numbers of the planet. */
function findStory(o, p, animals) {
    const g = p.gravity,
        G = g * G0,
        biome = (BIOME[o.biome]?.name || 'della zona').toLowerCase();
    switch (o.kind) {
        case 'affioramento': {
            const M = MINERALS[o.mineral],
                cm = it((o.crystal / METRE) * 100, 0),
                grow =
                    M.habit === 'prisma'
                        ? `con cristalli prismatici lunghi fino a ${cm} cm`
                        : M.habit === 'cubo'
                          ? `con cristalli cubici larghi fino a ${cm} cm`
                          : 'in croste e noduli lungo la frattura';
            return [
                `Una vena di ${parola(o.mineral)} attraversa un affioramento di roccia nel bioma ${biome}, ${grow}; più dura della roccia attorno, resta in rilievo quando questa si consuma.`,
                `Un metro cubo di ${parola(o.mineral)} ha una massa di ${big(M.rho)} kg; qui pesa ρ · g · V = ${it((M.rho * G) / 1000, 1)} kN, contro ${it((M.rho * G0) / 1000, 1)} kN sulla Terra.`,
                'La massa resta la stessa su ogni pianeta; il peso cambia con la gravità.'
            ];
        }
        case 'grotta':
            return [
                `L’ingresso di una grotta, largo ${m(o.width)} m e alto ${m(o.height)} m, si apre in un dosso di roccia.`,
                `Pochi metri dentro, la temperatura resta vicina alla media della superficie, ${it(p.ts - 273.15, 0)} °C, perché la roccia attorno smorza le escursioni fra il giorno e la notte.`,
                'Le grotte sono rifugi naturali per gli esploratori e, sui pianeti con vita, per molte specie.'
            ];
        case 'meteorite': {
            const R = o.size / METRE,
                mass = (4 / 3) * Math.PI * R ** 3 * 7800,
                v = p.escape * 1000,
                E = 0.5 * mass * v * v;
            return [
                `Un blocco di ferro e nichel di circa ${big(mass / 1000)} t, largo ${it(2 * R, 1)} m, giace mezzo sepolto in un basso anello di terra smossa.`,
                p.pressure >= 0.1
                    ? `L’atmosfera, con ${it(p.pressure, 2)} bar, lo ha frenato e ne ha fuso la superficie, rimasta segnata da piccole cavità; senza attrito sarebbe arrivato ad almeno ${it(p.escape, 1)} km/s, la velocità di fuga del pianeta.`
                    : `Con un’atmosfera così sottile il corpo da cui proviene è arrivato quasi senza frenare, ad almeno ${it(p.escape, 1)} km/s, la velocità di fuga del pianeta, e nell’urto si è frantumato: questo è uno dei frammenti rimasti.`,
                `A quella velocità un corpo della stessa massa porta un’energia cinetica, ½ m v², pari a ${big(E / 4.184e9)} tonnellate di tritolo.`
            ];
        }
        case 'faro': {
            const h = o.height / METRE,
                R = p.radius * 6371e3,
                d = Math.sqrt(2 * R * h) / 1000;
            return [
                `Un faro di navigazione della colonia, alto ${it(h, 0)} m, guida i rover con una luce e un segnale radio.`,
                `Chi sta a terra vede la sua luce fino a √(2Rh) = ${it(d, 1)} km, con il raggio del pianeta R di ${big(R / 1000)} km.`,
                'Su un pianeta più grande lo stesso faro si vedrebbe più lontano: la distanza cresce come la radice del raggio.'
            ];
        }
        case 'attrezzatura': {
            const F = p.flux * SOLAR,
                P = F * 2 * 0.2;
            return [
                'Una trivella abbandonata dalla prima spedizione, con le casse dei campioni e un pannello solare caduto.',
                `Alla distanza del pianeta la stella manda ${big(F)} W/m², ${it(p.flux, 2)} volte la luce che arriva alla Terra; un pannello di 2 m² con un rendimento del 20% ne raccoglierebbe al massimo ${big(P)} W, con la luce perpendicolare e senza perdite nell’aria.`,
                'La luce si spande su sfere sempre più grandi, quindi diminuisce con il quadrato della distanza dalla stella.'
            ];
        }
        case 'cippo': {
            const T = 2 * Math.PI * Math.sqrt(1 / G),
                T0 = 2 * Math.PI * Math.sqrt(1 / G0);
            return [
                `Un cippo di pietre a secco, alto ${m(o.height)} m, con la targa del primo equipaggio sceso sul pianeta.`,
                `Qui l’equipaggio misurò la gravità con un pendolo lungo 1 m: periodo T = 2π√(L/g) = ${it(T, 2)} s, contro ${it(T0, 2)} s sulla Terra.`,
                `Dal periodo si ricava g = 4π²L/T² = ${it(G, 2)} m/s².`
            ];
        }
        case 'ossa': {
            const who = animals.length ? animals[o.seed % animals.length].name : 'un grande animale';
            return [
                `Lo scheletro di un grande animale estinto, lungo ${m(o.length, 0)} m, parente lontano della specie ${who}.`,
                'Un animale lungo il doppio pesa otto volte tanto, mentre la sezione delle sue ossa cresce soltanto di quattro volte: per questo i grandi animali hanno ossa più tozze.',
                `Qui la gravità vale ${it(g, 2)} g: le ossa di un animale reggono un peso ${it(g, 2)} volte quello che la stessa massa avrebbe sulla Terra.`
            ];
        }
    }
    return [];
}
