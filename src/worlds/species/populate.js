/** Where the living things of a zone stand. */
import { seededRandom } from '../../scene/systems.js';

/** Individuals of each species on a generated surface (src/worlds/surface.js), in clusters that fit the
 * habitat and stay clear of the stations. Returns, per species, instances (x, y, z, scale, colour, heading)
 * and the centre of the first cluster, used to bring the camera there. */
export function populate(s, species) {
    const g = s.genome,
        r = seededRandom((s.seed ?? g.terrain.seed) ^ 0x9091a7e),
        sea = s.seaY,
        land = [];
    for (let z = -70; z <= 70; z += 3)
        for (let x = -70; x <= 70; x += 3) {
            const y = s.heightAt(x, z);
            if (sea === null || y > sea + 0.3) land.push(y);
        }
    land.sort((a, b) => a - b);
    const q = p => (land.length ? land[Math.min(land.length - 1, Math.floor(p * land.length))] : 0);
    const q35 = q(0.35),
        q65 = q(0.65),
        q70 = q(0.7);
    const near = (x, z, d) => s.stations.some(st => Math.hypot(st.position[0] - x, st.position[2] - z) < d);
    const slope = (x, z) =>
        Math.hypot(s.heightAt(x + 1, z) - s.heightAt(x - 1, z), s.heightAt(x, z + 1) - s.heightAt(x, z - 1)) / 2;
    const hot = (x, z) => (s.lavaAt ? s.lavaAt(x, z) > 0.2 : s.heightAt(x, z) > q70);
    const fits = (habitat, x, z, reach = 78) => {
        if (Math.abs(x) > reach || Math.abs(z) > reach || near(x, z, 7)) return false;
        // Streets and buildings of the settlements (1.64.0) stay free.
        if (habitat !== 'mare' && habitat !== 'bassofondo' && s.clear?.blocked(x, z)) return false;
        const y = s.heightAt(x, z),
            wet = sea !== null && y <= sea + 0.3;
        if (habitat === 'mare') return sea !== null && y < sea - 0.8;
        if (habitat === 'bassofondo') return sea !== null && y < sea - 0.1;
        if (wet || slope(x, z) > 0.85) return false;
        if (habitat === 'riva') return sea !== null && y < sea + 2.4;
        if (habitat === 'pianura') return y < q65;
        if (habitat === 'altura') return y > q35;
        if (habitat === 'sfiati') return hot(x, z);
        return true;
    };
    const centres = [],
        relaxed = h => (h === 'mare' ? 'bassofondo' : 'ovunque');
    return species.map((sp, k) => {
        // The species added in 1.63.0 (reach 100) spread over more and wider clusters; the earlier ones keep
        // the same draws, so their individuals stay where they were.
        const animal = sp.kind === 'animal',
            wider = (sp.reach || 78) > 78,
            u = r(),
            clusters = animal ? 1 + Math.floor(u * 2) : wider ? 4 + Math.floor(u * 4) : 3 + Math.floor(u * 3);
        const spread = animal ? (wider ? 8 : 6) : wider ? 16 : 13,
            side = wider ? 190 : 150,
            items = [],
            found = [];
        let reach = sp.reach || 78;
        // Cluster centres: the first one is preferably inside the default view.
        for (let t = 0; t < 400 && found.length < clusters; t++) {
            const wide = t > 120 || found.length > 0,
                x = (r() - 0.5) * (wide ? side : 80),
                z = (r() - 0.5) * (wide ? side : 80);
            if (!fits(sp.habitat, x, z, reach) || centres.some(c => Math.hypot(c[0] - x, c[2] - z) < 9)) continue;
            found.push([x, 0, z]);
        }
        if (!found.length)
            for (let t = 0; t < 600 && !found.length; t++) {
                const x = (r() - 0.5) * side,
                    z = (r() - 0.5) * side;
                if (fits(relaxed(sp.habitat), x, z, reach)) found.push([x, 0, z]);
            }
        // Since 1.62.0 the landing site may leave the sea beyond the area: sea species then live in the nearest
        // sea, up to 150 and then 400 units away.
        for (const far of [150, 400])
            if (!found.length && sp.habitat === 'mare')
                for (let t = 0; t < 600 && !found.length; t++) {
                    const x = (r() - 0.5) * 2 * far,
                        z = (r() - 0.5) * 2 * far;
                    if (fits('mare', x, z, far)) {
                        found.push([x, 0, z]);
                        reach = far;
                    }
                }
        for (const c of found) {
            c[1] = sp.habitat === 'mare' ? sea : s.heightAt(c[0], c[2]);
            centres.push(c);
        }
        for (let t = 0; t < sp.count * 12 && items.length < sp.count && found.length; t++) {
            const c = found[t % found.length],
                a = r() * Math.PI * 2,
                d = Math.sqrt(r()) * spread,
                x = c[0] + Math.cos(a) * d,
                z = c[2] + Math.sin(a) * d;
            if (!fits(sp.habitat, x, z, reach) && !(t > sp.count * 8 && fits(relaxed(sp.habitat), x, z, reach)))
                continue;
            const ground = s.heightAt(x, z),
                y = sp.form === 'medusa' ? sea + 0.05 : sp.form === 'volatore' ? ground + 9 + r() * 6 : ground - 0.05,
                k2 = 0.78 + r() * 0.44;
            const tone = 0.86 + r() * 0.28;
            items.push({
                x,
                y,
                z,
                s: sp.size * k2,
                r: Math.min(1, sp.color[0] * tone),
                g: Math.min(1, sp.color[1] * tone),
                b: Math.min(1, sp.color[2] * tone),
                h: r() * 6.283
            });
        }
        // A species of 1.63.0 whose clusters fell on a strip too narrow (a coast of a small island) moves to the
        // relaxed habitat anywhere in its area.
        if (wider && !items.length && sp.form !== 'medusa') {
            found.length = 0;
            for (let t = 0; t < 600 && found.length < 3; t++) {
                const x = (r() - 0.5) * side,
                    z = (r() - 0.5) * side;
                if (fits(relaxed(sp.habitat), x, z, reach)) found.push([x, s.heightAt(x, z), z]);
            }
            for (let t = 0; t < sp.count * 12 && items.length < sp.count && found.length; t++) {
                const c = found[t % found.length],
                    a = r() * Math.PI * 2,
                    d = Math.sqrt(r()) * spread,
                    x = c[0] + Math.cos(a) * d,
                    z = c[2] + Math.sin(a) * d;
                if (!fits(relaxed(sp.habitat), x, z, reach)) continue;
                const ground = s.heightAt(x, z),
                    tone = 0.86 + r() * 0.28;
                items.push({
                    x,
                    y: sp.form === 'volatore' ? ground + 9 + r() * 6 : ground - 0.05,
                    z,
                    s: sp.size * (0.78 + r() * 0.44),
                    r: Math.min(1, sp.color[0] * tone),
                    g: Math.min(1, sp.color[1] * tone),
                    b: Math.min(1, sp.color[2] * tone),
                    h: r() * 6.283
                });
            }
        }
        return { species: sp, instances: items, centre: items.length ? found[0] || null : null, index: k };
    });
}
