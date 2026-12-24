/** What lies under a point of the screen. */
import { project } from '../../renderer/math.js';
import { EDGE } from '../../worlds/explorer.js';
import { bendPoint } from '../bend.js';
import { raySphere } from '../data.js';
import { pickProjected } from '../systems.js';
import { cross, normal, xyToObj } from './meshes.js';

export const pickMethods = {
    /** A point of the surface on the screen, with the roundness of the planet in flight (1.96.0). */
    proj(p) {
        return project(bendPoint(this.bend, p), this.vp, this.R.w, this.R.h);
    },

    pick(x, y, s) {
        if (this.cameraProgress < 1) return null;
        if (s.scene === 'galaxy') return pickProjected(this.projections, x, y);
        if (s.scene === 'system') {
            // The nearest mark to the pointer in proportion to its size, the nearer one on a tie: a hundred service
            // craft (1.57.0) must leave the planets and the stations reachable. A mark behind the stellar disc
            // gives way to the star, which can be followed (1.58.0).
            const star = project([0, 0, 0], this.vp, this.R.w, this.R.h),
                r =
                    star[2] > 0
                        ? (this.systems[s.system].starRadius * this.R.h) / (2 * Math.tan(this.fov / 2) * star[2])
                        : 0,
                onStar = star[2] > 0 && Math.hypot(star[0] - x, star[1] - y) < Math.max(10, r);
            // Belts (1.60.0): the point of the middle of a belt nearest to the pointer, within 12 pixels.
            const system = this.systems[s.system],
                marks = [...this.projections];
            (system.belts || []).forEach((b, k) => {
                const mid = (b.inner + b.outer) / 2;
                let best = null;
                for (let j = 0; j < 96; j++) {
                    const a = (j / 96) * Math.PI * 2,
                        q = project([Math.cos(a) * mid, 0, Math.sin(a) * mid], this.vp, this.R.w, this.R.h);
                    if (q[2] > 0) {
                        const d = Math.hypot(q[0] - x, q[1] - y);
                        if (!best || d < best.d) best = { d, a, q };
                    }
                }
                if (best && best.d <= 12)
                    marks.push({
                        type: 'belt',
                        index: k,
                        belt: b,
                        follow: {
                            kind: 'belt',
                            k,
                            angle: best.a - b.rings[Math.floor(b.rings.length / 2)].omega * s.time
                        },
                        ...xyToObj(best.q),
                        r: 12
                    });
            });
            const hit = marks
                .filter(p => p.depth > 0 && Math.hypot(p.x - x, p.y - y) <= p.r && !(onStar && star[2] < p.depth))
                .sort(
                    (a, b) =>
                        Math.hypot(a.x - x, a.y - y) / a.r - Math.hypot(b.x - x, b.y - y) / b.r || a.depth - b.depth
                )[0];
            return (
                hit ||
                (onStar
                    ? { type: 'star', index: s.system, x: star[0], y: star[1], depth: star[2], r: Math.max(10, r) }
                    : null)
            );
        }
        if (s.scene === 'surface') {
            const f = normal(this.target.map((v, i) => v - this.eye[i])),
                right = normal(cross(f, [0, 1, 0])),
                up = cross(right, f),
                t = Math.tan(this.fov / 2);
            const direction = normal(
                f.map(
                    (v, i) =>
                        v +
                        (right[i] * ((2 * x) / this.R.w - 1) * t * this.R.w) / this.R.h +
                        up[i] * (1 - (2 * y) / this.R.h) * t
                )
            );
            const label = this.projections.find(p => p.depth > 0 && Math.hypot(p.x - x, p.y - y) < p.r);
            if (label) return label;
            // Exploration: the first point where the ray meets the ground or the sea.
            if (s.explore && this.surface.heightAt) {
                const S0 = this.surface;
                for (let t = 1; t < 900; t += t < 200 ? 0.5 : 2) {
                    const q = this.eye.map((v, i) => v + direction[i] * t);
                    if (Math.abs(q[0]) > (S0.edge ?? EDGE) || Math.abs(q[2]) > (S0.edge ?? EDGE)) break;
                    const ground = Math.max(
                        S0.heightAt(q[0], q[2]),
                        S0.seaY ?? -99,
                        S0.clear ? S0.clear.roofAt(q[0], q[2]) : -99
                    );
                    if (q[1] <= ground) return { type: 'ground', point: [q[0], ground, q[2]] };
                }
                return null;
            }
            let hit = null,
                near = Infinity;
            for (const station of this.surface.stations) {
                const center = [
                        station.position[0],
                        (station.position[1] + station.labelPosition[1]) * 0.5,
                        station.position[2]
                    ],
                    d = raySphere(this.eye, direction, center, station.radius);
                if (d !== null && d < near) {
                    near = d;
                    hit = { type: 'station', index: station.index };
                }
            }
            return hit;
        }
        return (
            this.projections
                .filter(p => p.depth > 0 && Math.hypot(p.x - x, p.y - y) < p.r)
                .sort((a, b) => a.depth - b.depth)[0] || null
        );
    }
};
