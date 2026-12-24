/** Camera-facing 3D hexagons in the colour of each discipline, progress arcs and conceptual routes. */
import { transform } from '../renderer.js';
import { tubePath, mergeMeshes } from '../education/geometry.js';
import { contains, edgeIndicator, routeSystems } from './atlas-model.js';
import { AREAS } from '../scene/systems.js';
import { DISCIPLINE } from '../ui/toolkit.js';
const DIM = [0.36, 0.45, 0.48, 1];
const norm = v => {
    const l = Math.hypot(...v) || 1;
    return v.map(n => n / l);
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export function billboard(position, eye, target, scale) {
    const z = norm(eye.map((v, i) => v - target[i])),
        x = norm(cross([0, 1, 0], z)),
        y = cross(z, x);
    return new Float32Array([
        ...x.map(v => v * scale),
        0,
        ...y.map(v => v * scale),
        0,
        ...z.map(v => v * scale),
        0,
        ...position,
        1
    ]);
}
export function hexGeometry(radius = 0.035) {
    const p = Array.from({ length: 7 }, (_, i) => [
        Math.cos(Math.PI / 6 + (i * Math.PI) / 3),
        Math.sin(Math.PI / 6 + (i * Math.PI) / 3),
        0
    ]);
    return tubePath(p, radius, 6);
}
/** Flat hexagon slightly behind the outline, used as a translucent fill. */
export function hexFillGeometry() {
    const v = [0, 0, -0.03, 0, 0, 1, 0.5, 0.5, 1, 1, 1, 1],
        i = [];
    for (let k = 0; k < 6; k++) {
        const a = Math.PI / 6 + (k * Math.PI) / 3;
        v.push(Math.cos(a) * 0.96, Math.sin(a) * 0.96, -0.03, 0, 0, 1, 0.5, 0.5, 1, 1, 1, 1);
        i.push(0, 1 + k, 1 + ((k + 1) % 6));
    }
    return { v: new Float32Array(v), i: new Uint32Array(i), stride: 12 };
}
/** Arc around the marker, clockwise from the top, covering `fraction` of the circle. */
export function arcGeometry(fraction, radius = 1.34) {
    const n = Math.max(2, Math.ceil(48 * fraction) + 1);
    return tubePath(
        Array.from({ length: n }, (_, k) => {
            const a = Math.PI / 2 - (2 * Math.PI * fraction * k) / (n - 1);
            return [Math.cos(a) * radius, Math.sin(a) * radius, 0];
        }),
        0.075,
        6
    );
}
export const ARC_STEPS = 12;
/** The points of a route through the systems `ids`: arcs raised above the plane of the galaxy. */
export function routePoints(ids, systems) {
    const out = [];
    for (let i = 1; i < ids.length; i++) {
        const a = systems[ids[i - 1]]?.position,
            b = systems[ids[i]]?.position;
        if (!a || !b || ids[i] === ids[i - 1]) continue;
        out.push(
            Array.from({ length: 17 }, (_, j) => {
                const t = j / 16;
                return a.map((v, k) => v + (b[k] - v) * t + (k === 1 ? Math.sin(Math.PI * t) * 1.5 : 0));
            })
        );
    }
    return out;
}
export function routeGeometry(ids, systems) {
    return mergeMeshes(routePoints(ids, systems).map(points => tubePath(points, 0.045, 5)));
}
/** The point at fraction `u` (0 to 1) of the length of a route, for the light that runs along it (1.94.0). */
export function alongRoute(parts, u) {
    const pts = parts.flat(),
        len = [0];
    for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(...pts[i].map((v, k) => v - pts[i - 1][k])));
    const total = len.at(-1);
    if (!pts.length) return null;
    if (!total) return pts[0];
    const d = (((u % 1) + 1) % 1) * total;
    let i = 1;
    while (i < len.length - 1 && len[i] < d) i++;
    const f = (d - len[i - 1]) / Math.max(1e-9, len[i] - len[i - 1]);
    return pts[i - 1].map((v, k) => v + (pts[i][k] - v) * f);
}
/** Arcs between the systems of each pair, raised above the galactic plane by `lift`. */
export function passageGeometry(pairs, systems, lift = 1, radius = 0.03) {
    const parts = [];
    for (const [x, y] of pairs) {
        const a = systems[x]?.position,
            b = systems[y]?.position;
        if (!a || !b) continue;
        parts.push(
            tubePath(
                Array.from({ length: 17 }, (_, j) => {
                    const t = j / 16;
                    return a.map((v, k) => v + (b[k] - v) * t + (k === 1 ? Math.sin(Math.PI * t) * lift : 0));
                }),
                radius,
                5
            )
        );
    }
    return parts.length ? mergeMeshes(parts) : null;
}
const LANE = [0.55, 0.78, 0.84, 1],
    JUMP = [1, 0.84, 0.45, 1];
export class AtlasScene {
    constructor(R) {
        this.R = R;
        this.ready = false;
        this.routeKey = '';
        this.passageKey = '';
        this.edge = null;
        this.drawn = 0;
    }
    /** Open passages: lanes inside an arm and jumps between arms, those of the selected system brighter. */
    passages(world, open, selected) {
        const R = this.R,
            key = open.map(p => p.id).join(',') + '|' + selected;
        if (key !== this.passageKey) {
            for (const id of ['atlas-lanes', 'atlas-jumps', 'atlas-near']) R.deleteMesh(id);
            const pairs = kind =>
                    open.filter(p => p.kind === kind && !p.systems.includes(selected)).map(p => p.systems),
                near = open.filter(p => p.systems.includes(selected));
            const lanes = passageGeometry(pairs('corsia'), world.systems, 1),
                jumps = passageGeometry(pairs('salto'), world.systems, 2.6),
                mine = near.length
                    ? mergeMeshes(
                          near.map(p =>
                              passageGeometry([p.systems], world.systems, p.kind === 'salto' ? 2.6 : 1, 0.045)
                          )
                      )
                    : null;
            if (lanes) R.makeMesh('atlas-lanes', lanes);
            if (jumps) R.makeMesh('atlas-jumps', jumps);
            if (mine) R.makeMesh('atlas-near', mine);
            this.passageMeshes = { lanes: !!lanes, jumps: !!jumps, near: !!mine };
            this.passageKey = key;
        }
        const m = this.passageMeshes || {},
            draw = (id, tint, opacity) =>
                R.drawMesh(id, world.vp, transform(), { eye: world.eye, tint, emission: 0.5, opacity });
        if (m.lanes) draw('atlas-lanes', LANE, 0.32);
        if (m.jumps) draw('atlas-jumps', JUMP, 0.36);
        if (m.near) draw('atlas-near', [1, 0.93, 0.78, 1], 0.8);
        R.frameStats.atlasPassages = open.length;
    }
    init() {
        if (this.ready) return;
        const R = this.R;
        R.makeMesh('atlas-hex', hexGeometry(0.075));
        R.makeMesh('atlas-hex-fill', hexFillGeometry());
        R.makeMesh(
            'atlas-arrow',
            tubePath(
                [
                    [-0.5, -0.6, 0],
                    [0.6, 0, 0],
                    [-0.5, 0.6, 0]
                ],
                0.1,
                6
            )
        );
        for (let k = 1; k <= ARC_STEPS; k++) R.makeMesh('atlas-arc-' + k, arcGeometry(k / ARC_STEPS));
        R.makeMesh('atlas-arc-track', arcGeometry(1));
        this.ready = true;
    }
    draw(
        world,
        state,
        layout,
        {
            selected,
            hover,
            contrast,
            path,
            modules,
            progress = [],
            labels = true,
            passages = [],
            visited = null,
            light = [],
            time = 0
        }
    ) {
        const R = this.R;
        this.drawn = 0;
        this.signals = 0;
        this.lit = 0;
        this.edge = null;
        if (state.scene !== 'galaxy' || world.cameraProgress < 1) return;
        this.init();
        const ids = routeSystems(path, modules),
            key = ids.join(',');
        if (key !== this.routeKey) {
            R.deleteMesh('atlas-route');
            this.routeParts = ids.length > 1 ? routePoints(ids, world.systems) : [];
            if (ids.length > 1) R.makeMesh('atlas-route', routeGeometry(ids, world.systems));
            this.routeKey = key;
        }
        // The thematic routes of the modules (1.94.0) in gold, those of the units in amber; a light runs along both.
        const gold = path?.thematic ? [1, 0.84, 0.46, 1] : [0.85, 0.68, 0.4, 1];
        if (ids.length > 1) {
            R.drawMesh('atlas-route', world.vp, transform(), {
                eye: world.eye,
                tint: gold,
                emission: 0.65,
                opacity: path?.thematic ? 0.85 : 0.7
            });
            const at = alongRoute(this.routeParts, (time * 0.05) / Math.max(1, ids.length - 1));
            if (at) {
                const d = Math.hypot(...at.map((v, k) => v - world.eye[k])),
                    s = (2 * d * Math.tan(world.fov / 2) * 9) / R.h,
                    frame = billboard(at, world.eye, world.target, s);
                R.drawMesh('atlas-hex-fill', world.vp, frame, {
                    eye: world.eye,
                    tint: [1, 0.95, 0.78, 1],
                    material: 16,
                    opacity: 0.95
                });
                R.drawMesh('atlas-hex', world.vp, frame, {
                    eye: world.eye,
                    tint: [1, 1, 1, 1],
                    material: 16,
                    opacity: 0.9
                });
            }
        }
        if (!path) this.passages(world, passages, selected);
        const selectedIds = new Set(ids),
            radius = layout.raggio || (layout.compact ? 14 : 18);
        for (const point of world.projections) {
            if (point.type !== 'system' || point.depth <= 0) continue;
            point.r = 24; // 48 CSS px hit diameter, kept consistent with the visible marker.
            if (!contains(layout.map, point.x, point.y)) continue;
            const active = point.index === selected,
                highlighted = point.index === hover,
                visibleRadius = active ? radius + 5 : highlighted ? radius + 3 : radius;
            const scale = (2 * point.depth * Math.tan(world.fov / 2) * visibleRadius) / R.h,
                position = world.systems[point.index].position;
            const sector = AREAS[point.index]?.sector ?? 0,
                filtered = state.sector >= 0 && state.sector !== sector,
                onPath = (!path || selectedIds.has(point.index)) && !filtered;
            const tint = onPath || active ? DISCIPLINE[sector] : DIM,
                emission = 0,
                material = 16,
                p = progress[point.index] || { done: 0, n: 1, active: false };
            // A system never visited is still a signal: outline only, fainter, until the student goes there.
            const signal = visited && !visited.has(point.index) && !p.active && !active && !highlighted;
            const opacity = (onPath || active ? 1 : filtered ? 0.3 : 0.55) * (signal ? 0.62 : 1),
                frame = billboard(position, world.eye, world.target, scale);
            // The light of the area (1.94.0): a halo that grows and brightens with what has been read and explored there.
            // The square root lights an area at its first steps already, where a share of a few hundredths would not show.
            const glow = Math.sqrt(Math.max(0, Math.min(1, light[point.index] || 0)));
            if (glow > 0.005 && (onPath || active)) {
                const pulse = 1 + 0.03 * Math.sin(time * 1.6 + point.index),
                    halo = billboard(position, world.eye, world.target, scale * (1.4 + 0.45 * glow) * pulse);
                R.drawMesh('atlas-hex-fill', world.vp, halo, {
                    eye: world.eye,
                    tint,
                    material,
                    opacity: 0.05 + 0.2 * glow
                });
                R.drawMesh('atlas-hex', world.vp, halo, { eye: world.eye, tint, material, opacity: 0.18 + 0.5 * glow });
                this.lit++;
            }
            if (!signal)
                R.drawMesh('atlas-hex-fill', world.vp, frame, {
                    eye: world.eye,
                    tint,
                    material,
                    opacity: opacity * (active ? 0.42 : highlighted || p.active ? 0.3 : 0.16) + 0.25 * glow
                });
            R.drawMesh('atlas-hex', world.vp, frame, {
                eye: world.eye,
                tint: active ? [1, 1, 1, 1] : tint,
                material,
                opacity
            });
            if (signal) this.signals++;
            // What has been done in the area, as a clockwise arc over a faint track: the completed units or, when they are
            // fewer, the light of modules and expeditions (3.1.0), so the arc starts with the first module read.
            const share = Math.max(p.done / p.n, Math.min(1, light[point.index] || 0));
            if (share > 0.004 && (onPath || active)) {
                const k = Math.max(1, Math.round(ARC_STEPS * share));
                R.drawMesh('atlas-arc-track', world.vp, frame, { eye: world.eye, tint, material, opacity: 0.22 });
                R.drawMesh('atlas-arc-' + k, world.vp, frame, { eye: world.eye, tint, material, opacity: 1 });
            }
            if (active)
                R.drawMesh('atlas-hex', world.vp, billboard(position, world.eye, world.target, scale * 1.3), {
                    eye: world.eye,
                    tint,
                    material,
                    opacity: 0.55
                });
            this.drawn++;
        }
        const selectedPoint = world.projections.find(p => p.type === 'system' && p.index === selected);
        this.edge = edgeIndicator(selectedPoint, layout.map);
        // Only the off-screen arrow is drawn in screen space; the former axis compass was removed
        // because three short strokes could not be read as directions.
        if (this.edge) {
            const ortho = new Float32Array([2 / R.w, 0, 0, 0, 0, -2 / R.h, 0, 0, 0, 0, -0.01, 0, -1, 1, 0, 1]),
                oldFog = R.fogDensity;
            R.fogDensity = 0;
            R.gl.disable(R.gl.DEPTH_TEST);
            const e = this.edge,
                co = Math.cos(e.angle),
                si = Math.sin(e.angle),
                s = 12,
                mat = new Float32Array([s * co, s * si, 0, 0, -s * si, s * co, 0, 0, 0, 0, s, 0, e.x, e.y, 0, 1]);
            R.drawMesh('atlas-arrow', ortho, mat, { eye: [e.x, e.y, 100], tint: [1, 0.84, 0.45, 1], emission: 1 });
            R.gl.enable(R.gl.DEPTH_TEST);
            R.fogDensity = oldFog;
        }
        R.frameStats.atlasMarkers = this.drawn;
        R.frameStats.atlasSignals = this.signals;
        R.frameStats.atlasLit = this.lit;
    }
}
