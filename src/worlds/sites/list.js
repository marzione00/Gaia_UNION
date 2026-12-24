/** Which sites a planet has, and where. */
import { seededRandom } from '../../scene/systems.js';
import { EDGE } from '../explorer.js';
import { planetPhysics } from '../planet-physics.js';
import { colonyParams } from '../settlements/rules.js';
import { FEWEST_SITES, HOSPITALITY, MOST_SITES, ROMAN, SITE_GAP, SITE_INNER, SITE_KINDS, SYL, word } from './names.js';
import { STORIES } from './stories.js';

/** Places: dry, fairly level, far from each other and from the base. */
function findSpots(w, spots, want, sea) {
    const { r, s } = w;
    // Places: dry, fairly level, far enough from the base and from one another.
    for (let t = 0; t < 2400 && spots.length < want; t++) {
        const x = (r() * 2 - 1) * (EDGE - 80),
            z = (r() * 2 - 1) * (EDGE - 80);
        if (Math.hypot(x, z) < SITE_INNER || spots.some(o => Math.hypot(o.x - x, o.z - z) < SITE_GAP)) continue;
        const y = s.heightAt(x, z);
        if (sea !== null && y < sea + 1.5) continue;
        const rise = Math.max(
            ...[
                [12, 0],
                [-12, 0],
                [0, 12],
                [0, -12],
                [9, 9],
                [-9, -9],
                [9, -9],
                [-9, 9]
            ].map(([a, b]) => Math.abs(s.heightAt(x + a, z + b) - y))
        );
        if (rise > 2.6) continue;
        spots.push({ x, z, y });
    }
}

/** How many sites are inhabited, abandoned, wrecked: the shares follow how kind the planet is. */
function shareStates(w, spots) {
    const { g, r } = w;
    // States in proportion to shares that follow the hospitality of the planet, at least one of each, in a
    // shuffled order; the kinds of each state come in turn, so a planet shows as many of them as it can, and
    // the camp of the first expedition is always the first ruin, and the only one of its kind.
    const H = HOSPITALITY[g.family],
        share = { abitato: 0.25 + 0.3 * H, abbandonato: 0.27, relitto: 0.18, rovina: 0.3 - 0.05 * H },
        total = Object.values(share).reduce((a, b) => a + b, 0);
    const counts = Object.fromEntries(
        Object.entries(share).map(([k, v]) => [k, Math.max(1, Math.floor((spots.length * v) / total))])
    );
    const order = Object.keys(share).sort(
        (a, b) => (((spots.length * share[b]) / total) % 1) - (((spots.length * share[a]) / total) % 1)
    );
    for (let q = 0; Object.values(counts).reduce((a, b) => a + b, 0) < spots.length; q++)
        counts[order[q % order.length]]++;
    while (Object.values(counts).reduce((a, b) => a + b, 0) > spots.length) {
        const k = Object.keys(counts).reduce((a, b) => (counts[b] > counts[a] ? b : a));
        counts[k]--;
    }
    const states = Object.entries(counts).flatMap(([k, n]) => Array(n).fill(k));
    for (let i = states.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [states[i], states[j]] = [states[j], states[i]];
    }

    return states;
}

/** Sites of surface s (src/worlds/surface.js): place, kind, name, state and story of each, with the choices its
 * model needs. Deterministic: the same planet always has the same sites. */
export function siteList(s) {
    const g = s.genome,
        r = seededRandom((s.seed ?? g.terrain.seed) ^ 0x517e5),
        p = planetPhysics()[s.index],
        sea = s.seaY;
    // The world the sites are laid in: its random numbers, its genome, its species, its settlements.
    const w = { r, s, g };
    const colony = s.settlements?.find(t => t.kind === 'colonia'),
        village = s.settlements?.find(t => t.kind === 'villaggio');
    const P = colonyParams(g, s.species?.length || 0),
        want = FEWEST_SITES + Math.floor(r() * (MOST_SITES - FEWEST_SITES + 1)),
        spots = [];
    findSpots(w, spots, want, sea);
    const states = shareStates(w, spots);
    const turns = {},
        kindOf = state => {
            if (!turns[state]) {
                turns[state] = Object.entries(SITE_KINDS)
                    .filter(([k, v]) => v.state === state && (k !== 'campo' || village) && (k !== 'rovine' || village))
                    .map(([k]) => k);
                for (let i = turns[state].length - 1; i > 0; i--) {
                    const j = Math.floor(r() * (i + 1));
                    [turns[state][i], turns[state][j]] = [turns[state][j], turns[state][i]];
                }
                if (state === 'rovina') turns[state].sort((a, b) => (b === 'spedizione') - (a === 'spedizione'));
                turns[state].n = 0;
            }
            const list = turns[state],
                kind = list[list.n++ % list.length];
            if (kind === 'spedizione') {
                list.splice(list.indexOf('spedizione'), 1);
                list.n--;
            }
            return kind;
        };
    const used = new Set(),
        lists = s.species || [],
        plants = lists.filter(sp => sp.kind === 'plant'),
        endemics = s.endemics || [],
        system = p.system,
        base = colony?.name || 'la colonia';
    return spots.map((o, j) => {
        const state = states[j],
            kind = kindOf(state),
            biome = s.field?.biomeAt ? s.field.biomeAt(o.x, o.z) : null,
            b = biome?.id;
        const near = s.fromBase ? s.fromBase(o.x, o.z) : Math.hypot(o.x, o.z),
            years = 4 + Math.floor(r() * 30),
            crew = 3 + Math.floor(r() * 10),
            Name = word(r, SYL, 2),
            endemic = endemics.find(sp => sp.biome === b);
        const X = +o.x.toFixed(2),
            Z = +o.z.toFixed(2),
            site = {
                id: 'r' + j,
                kind,
                state,
                x: X,
                y: +s.heightAt(X, Z).toFixed(3),
                z: Z,
                h: +(r() * 6.283).toFixed(3),
                biome: b || null,
                seed: Math.floor(r() * 1e9)
            };
        const { ship, name, story } = STORIES[kind]({
            Name,
            base,
            near,
            crew,
            years,
            endemic,
            b,
            p,
            g,
            r,
            biome,
            system,
            village,
            plants,
            o
        });
        if (ship) site.ship = ship;
        site.name = name;
        // Two sites of a planet never share a name: a second one takes a number, as stations do.
        if (used.has(site.name)) {
            let k = 2;
            while (used.has(`${site.name} ${ROMAN[k]}`)) k++;
            site.name += ' ' + ROMAN[k];
        }
        used.add(site.name);
        site.story = story;
        site.typology = P.typology;
        return site;
    });
}
