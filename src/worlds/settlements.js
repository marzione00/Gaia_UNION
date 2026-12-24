/** Settlements of the landing surfaces (1.64.0). Every planet has a human colony, laid out along streets that
 * grow from a square over the flat dry ground beyond the stations, and adapted to the identity card: sealed
 * domes where the air is too thin to breathe, houses on piles over the shallow sea of the oceanic planets,
 * low buildings under high gravity, towers under low gravity. The planets with a sea, an atmosphere of density
 * at least 0.45 and at least 15 species also have a village of a native people, round a fire, with paths to
 * the huts and to the water. Plans are deterministic: the same planet gives the same colony. */
import { colonyPlan } from './settlements/colony.js';
import { grade } from './settlements/ground.js';
import { VILLAGE_RULE, WALK } from './settlements/rules.js';
import { VILLAGE_RADIUS, villagePlan, villageSite } from './settlements/village.js';

/** Settlements of surface `s` (src/worlds/surface.js): the colony, then the village where there is one. The
 * plans read the ground as it is; then streets and building pads are graded into the height grid `T`
 * ({ Y, n, cell }) of the surface, as colonists level the ground before building, and the paths of the
 * village follow the graded ground. */
export function settle(s, speciesCount, T = null) {
    const g = s.genome,
        wants =
            g.terrain.seaLevel >= VILLAGE_RULE.sea &&
            g.atmosphere.density >= VILLAGE_RULE.density &&
            speciesCount >= VILLAGE_RULE.species;
    // The ground of the village is chosen first and kept free of the colony.
    const site = wants ? villageSite(s) : null,
        ops = [],
        colony = colonyPlan(s, ops, site ? [site[0], site[1], VILLAGE_RADIUS + 6] : null),
        out = [colony];
    if (site) {
        const v = villagePlan(s, colony, ops, site);
        if (v) out.push(v);
    }
    if (T) grade(T, ops);
    for (const v of out.filter(t => t.kind === 'villaggio')) {
        for (const p of v.streets)
            for (const q of p.points) q[1] = Math.round((s.heightAt(q[0], q[2]) + 0.08) * 1000) / 1000;
        for (const w of v.walkers) {
            const a = [w.x + (Math.cos(w.h) * WALK.villaggio) / 2, w.z - (Math.sin(w.h) * WALK.villaggio) / 2],
                b = [w.x - (Math.cos(w.h) * WALK.villaggio) / 2, w.z + (Math.sin(w.h) * WALK.villaggio) / 2],
                ya = s.heightAt(...a),
                yb = s.heightAt(...b);
            w.y = (ya + yb) / 2 + 0.08;
            w.slope = (ya - yb) / WALK.villaggio;
        }
        for (const b of v.buildings) b.y = s.heightAt(b.x, b.z);
        v.position[1] = s.heightAt(v.position[0], v.position[2]);
    }
    return out;
}
