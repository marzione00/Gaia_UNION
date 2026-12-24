// One deterministic, camera-independent 3D catalogue. No image/skybox assets.
import { seededRandom } from './systems.js';
export const COSMIC_FAMILIES = [
    'Formazione stellare',
    'Nube a riflessione',
    'Polveri interstellari',
    'Ammasso aperto',
    'Periferia galattica'
];
export const COSMIC_QUALITY = {
    low: { scale: 0.4, steps: 28 },
    balanced: { scale: 0.55, steps: 48 },
    high: { scale: 0.7, steps: 72 }
};
export const MAX_COSMIC_VOLUMES = 15;
// Each discipline arm has its own cloud (src/scene/systems.js puts one arm per discipline): star formation in
// biology, reflection in physics, dust in chemistry, an open cluster in mathematics; the periphery sits at the
// outer end of the physics arm, by its last area. ARM_REGION[sector] is the region of the arm.
export const ARM_REGION = Object.freeze([3, 1, 2, 0]),
    PERIPHERY_AREA = 29;
// Share of the extra stars of each region: the open cluster is the densest, the periphery the sparsest.
export const REGION_STAR_SHARE = Object.freeze([0.2, 0.2, 0.2, 0.32, 0.08]);
const armAnchor = (systems, sector) => {
    const arm = systems.filter(s => s.sector === sector);
    return arm[Math.floor(arm.length / 2)];
};
export function createCosmos(systems) {
    const rng = seededRandom(0x434f534d),
        volumes = [],
        regions = [];
    const anchors = [...[0, 1, 2, 3].map(r => armAnchor(systems, ARM_REGION.indexOf(r))), systems[PERIPHERY_AREA]],
        colors = [
            [0.72, 0.14, 0.23],
            [0.13, 0.38, 0.83],
            [0.46, 0.29, 0.13],
            [0.22, 0.38, 0.57],
            [0.33, 0.25, 0.48]
        ];
    for (let i = 0; i < 5; i++) {
        const s = anchors[i],
            a = i * 1.8,
            center = s.position.map((x, k) => x + [Math.cos(a) * 3, -3.2, -7 - Math.sin(a) * 2][k]);
        const region = { id: i, name: COSMIC_FAMILIES[i], center, color: colors[i], radius: i === 4 ? 5 : 7 };
        regions.push(region);
        const axes = [region.radius, 3.6 + i * 0.25, 5.4 + i * 0.3],
            strength = [0.68, 0.88, 0.65, 0.4, 0.24][i];
        volumes.push({
            id: 'region-' + i,
            center,
            axes,
            color: colors[i],
            kind: i === 2 ? 1 : 0,
            strength,
            seed: 13 + i * 9
        });
        volumes.push({
            id: 'filament-' + i,
            center: center.map((v, k) => v + [3, 1, -3][k]),
            axes: [5.5, 2.2, 3.2],
            color: colors[i],
            kind: 1,
            strength: 0.7,
            seed: 57 + i * 11
        });
    }
    // Rare expanding shells; positions are persistent astronomical scenery.
    for (const [i, kind] of [
        [9, 2],
        [18, 3]
    ]) {
        const s = systems[i];
        volumes.push({
            id: 'remnant-' + i,
            center: s.position.map((v, k) => v + [2.7, 1.6, -4.5][k]),
            axes: kind === 2 ? [2.9, 2.6, 2.9] : [1.8, 2.8, 1.8],
            color: kind === 2 ? [0.14, 0.54, 0.66] : [0.61, 0.25, 0.12],
            kind,
            strength: kind === 2 ? 0.22 : 1.2,
            seed: i * 2
        });
    }
    for (let i = 0; i < 3; i++)
        volumes.push({
            id: 'distant-galaxy-' + i,
            center: [
                [80, 33, -110],
                [-115, 25, -60],
                [30, -35, 125]
            ][i],
            axes: [
                [13, 2, 10],
                [11, 4, 13],
                [9, 2, 12]
            ][i],
            color: [0.42, 0.45, 0.66],
            kind: 4,
            strength: 0.9,
            seed: i * 31
        });
    return {
        seed: 0x434f534d,
        regions,
        volumes,
        systems: systems.map(s => ({ id: s.id, region: s.id === PERIPHERY_AREA ? 4 : ARM_REGION[s.sector] }))
    };
}
export function regionAt(position, regions) {
    return regions.reduce((a, b) =>
        Math.hypot(...position.map((x, k) => x - a.center[k])) < Math.hypot(...position.map((x, k) => x - b.center[k]))
            ? a
            : b
    );
}
export function orderedVolumes(cosmos, eye) {
    return [...cosmos.volumes].sort(
        (a, b) => Math.hypot(...b.center.map((v, k) => v - eye[k])) - Math.hypot(...a.center.map((v, k) => v - eye[k]))
    );
}
// Use existing slots in the million-point buffer, preserving all selectable stars.
export function enrichCosmicStars(points, cosmos, systems) {
    const reserved = new Set(systems.map(s => s.starIndex)),
        rng = seededRandom(0x53544152);
    for (let i = 0; i < points.length / 7; i++) {
        if (reserved.has(i)) continue;
        const j = i * 7;
        if (i % 83 === 0) {
            let u = rng(),
                k = 0;
            while (k < 4 && u >= REGION_STAR_SHARE[k]) {
                u -= REGION_STAR_SHARE[k];
                k++;
            }
            const region = cosmos.regions[k],
                r = Math.pow(rng(), 2) * 2.8,
                az = rng() * Math.PI * 2,
                y = rng() * 2 - 1,
                q = Math.sqrt(1 - y * y);
            points.set(
                [
                    region.center[0] + Math.cos(az) * q * r,
                    region.center[1] + y * r,
                    region.center[2] + Math.sin(az) * q * r,
                    0.64 + rng() * 0.3,
                    0.74 + rng() * 0.25,
                    1,
                    0.35 + rng() * 0.75
                ],
                j
            );
        }
        if (i % 397 === 0) {
            points[j + 6] = 1.6 + rng() * 1.8;
            const warm = rng() < 0.32;
            points[j + 3] = warm ? 1 : 0.7;
            points[j + 4] = warm ? 0.72 : 0.84;
            points[j + 5] = warm ? 0.48 : 1;
        }
    }
    return points;
}
// Ray/ellipsoid interval is also used by tests to check front/behind extinction.
export function volumeInterval(eye, direction, volume, maxDistance = Infinity) {
    const p = eye.map((v, k) => (v - volume.center[k]) / volume.axes[k]),
        d = direction.map((v, k) => v / volume.axes[k]);
    const a = d.reduce((s, v) => s + v * v, 0),
        b = p.reduce((s, v, k) => s + v * d[k], 0),
        c = p.reduce((s, v) => s + v * v, 0) - 1,
        disc = b * b - a * c;
    if (disc <= 0) return null;
    const near = Math.max(0, (-b - Math.sqrt(disc)) / a),
        far = Math.min(maxDistance, (-b + Math.sqrt(disc)) / a);
    return far > near ? [near, far] : null;
}
