/** The living things, the buildings and the stones of a zone, in pieces that come and go with the distance. */
import { CHUNK, chunkRocks } from '../../worlds/biomes/rocks.js';
import { gaitHeading } from '../../worlds/ecosystem.js';
import { EDGE } from '../../worlds/explorer.js';
import { findModel } from '../../worlds/finds/models.js';
import { siteModel } from '../../worlds/sites/model.js';
import { rareModel } from '../../worlds/wonders.js';
import { chunkLife } from '../../worlds/zone-life.js';
import {
    farTile,
    kept,
    LIFE_NEAR_SHARE,
    LIFE_SHARE,
    LIFE_STEP,
    SITE_DETAIL,
    SITE_REACH,
    ZONE_ASK,
    ZONE_NEAR
} from './constants.js';
import { mergeAt, packItems } from './meshes.js';

export const zoneMethods = {
    /** Where to find species `k` from the ground point `near` (1.72.0): the nearest of its group at the base, its
     * cluster there and its individuals in the zone; an endemic species not yet met is sought in the nearest
     * cell of its biome. */
    spotOf(k, near = this.target ? [this.target[0], this.target[2]] : [0, 0]) {
        const p = this.population?.[k];
        if (!p) return null;
        let best = null,
            d0 = Infinity;
        const take = c => {
            if (!c) return;
            const d = Math.hypot(c[0] - near[0], c[2] - near[1]);
            if (d < d0) {
                d0 = d;
                best = c;
            }
        };
        if (p.instances.length) take(p.species.kind === 'animal' ? this.liveCentre(k, near) : p.centre);
        for (const o of p.zone || []) take([o.x, o.y, o.z]);
        if (!best && p.species.biome && this.surface?.field?.biomes) {
            // The search is kept until the point moves by 60 units: the cards ask for it at every frame.
            const S0 = this.surface,
                B = S0.field.biomes(),
                t = B.ids.indexOf(p.species.biome),
                memo = (this.biomeSpots ||= new Map()).get(S0.key + ':' + k);
            if (memo && Math.hypot(memo.near[0] - near[0], memo.near[1] - near[1]) < 60) return memo.spot;
            // The point of the cell, or the first dry point around it within 120 units, still in the biome.
            const dry = (x, z) => (S0.seaY === null || S0.heightAt(x, z) > S0.seaY + 0.5) && B.weights(x, z)[t] > 0.5;
            for (const c of B.zone)
                if (c.t === t && Math.abs(c.x) <= EDGE && Math.abs(c.z) <= EDGE) {
                    let spot = dry(c.x, c.z) ? [c.x, c.z] : null;
                    for (let d = 30; !spot && d <= 120; d += 30)
                        for (let a = 0; a < 8 && !spot; a++) {
                            const x = c.x + Math.cos((a * Math.PI) / 4) * d,
                                z = c.z + Math.sin((a * Math.PI) / 4) * d;
                            if (dry(x, z)) spot = [x, z];
                        }
                    if (spot) take([spot[0], S0.heightAt(spot[0], spot[1]), spot[1]]);
                }
            this.biomeSpots.set(S0.key + ':' + k, { near: [...near], spot: best });
        }
        return best;
    },

    /** Splits the individuals of each species between the detailed and the light mesh by their distance from
     * the camera (1.63.0); runs again only when the camera has moved by LIFE_STEP or the graphics changed. */
    lifeSplit(force = false) {
        const R = this.R,
            groups = this.groups,
            e = this.eye;
        if (!groups || !R.updateInstances || !e) return;
        const q = R.sceneQuality || 'high',
            last = this.lifeAt,
            night = this.sunNow ? this.sunNow.daylight < 0.2 : false;
        const moved =
                force ||
                !last ||
                last[2] !== q ||
                last[3] !== night ||
                Math.hypot(e[0] - last[0], e[2] - last[1]) >= LIFE_STEP,
            live = this.ecoDirty;
        if (!moved && !live) return;
        if (moved) this.lifeAt = [e[0], e[2], q, night];
        this.ecoDirty = false;
        const scratch = (this.lifeScratch ||= [new Float32Array(0), new Float32Array(0)]);
        for (const L of groups) {
            const n = L.n;
            if (!n || (!moved && !L.live)) continue;
            // Animals moved by the ecosystem write their place, heading and gait into the instance data.
            if (L.live)
                L.items.forEach((o, i) => {
                    L.all[i * 8] = o.x;
                    L.all[i * 8 + 1] = o.y;
                    L.all[i * 8 + 2] = o.z;
                    L.all[i * 8 + 7] = gaitHeading(o.h, o.gait || 0);
                });
            // At night most inhabitants are at home (1.65.0).
            const share = (L.thin ? (LIFE_SHARE[q] ?? 1) : 1) * (night && L.mode === 7 ? 0.3 : 1),
                near = L.near * (LIFE_NEAR_SHARE[q] ?? 1);
            if (scratch[0].length < n * 8) {
                scratch[0] = new Float32Array(n * 8);
                scratch[1] = new Float32Array(n * 8);
            }
            const c = [0, 0];
            for (let i = 0; i < n; i++) {
                if (!kept(i, share)) continue;
                const o = L.items[i],
                    d = Math.hypot(o.x - e[0], o.z - e[2]);
                if (d > L.far) continue;
                const l = d < near ? 0 : 1;
                scratch[l].set(L.all.subarray(i * 8, i * 8 + 8), c[l]++ * 8);
            }
            for (const l of [0, 1]) {
                R.updateInstances(L.sets[l], scratch[l].subarray(0, c[l] * 8));
                L.drawn[l] = c[l];
            }
        }
    },

    /** Models of the sites (1.73.0) and of the rare places (1.74.0) near the point f, one step a frame, the nearest
     * first: the light model within SITE_REACH, then the detailed one within SITE_DETAIL. The light models are kept
     * and merged by quarter of the zone (farTile); the circles of their buildings, stones and rocks stop the
     * explorer. */
    zoneModels(f) {
        const S0 = this.surface,
            Z = this.zones,
            asked = (this.featureAsked ??= new Set()),
            model = (F, lv) =>
                F.type === 'site'
                    ? siteModel(S0, F.o, lv)
                    : F.type === 'rare'
                      ? rareModel(S0, F.o, lv)
                      : findModel(S0, F.o, lv);
        // Since 1.81.0 the models are made by the worker of the zone when there is one (src/worlds/zone-factory.js):
        // those arrived are placed here, a model the worker could not make is made on the main thread, and if the
        // worker stops the models asked are made again here.
        if (Z?.worker)
            for (const r of Z.takeModels(S0.index, S0.region || null)) {
                const j = r.job.slot;
                if (!asked.delete(j)) continue;
                this.placeFeature(j, r.job.level ? 1 : 2, r.error ? model(this.features[j], r.job.level) : r.result);
            }
        else asked.clear();
        let best = -1,
            d0 = Infinity;
        // The minor places (1.78.0) wait for the sites and rare places in reach: small and many, they come last.
        this.features.forEach((F, j) => {
            const d = Math.hypot(F.o.x - f[0], F.o.z - f[2]),
                want = d < SITE_DETAIL ? 2 : d < SITE_REACH ? 1 : 0,
                rank = F.type === 'find' ? d + SITE_REACH : d;
            if (want > this.featureBuilt[j] && !asked.has(j) && rank < d0) {
                d0 = rank;
                best = j;
            }
        });
        if (best < 0) return;
        const F = this.features[best],
            step = this.featureBuilt[best] + 1;
        if (Z?.worker) {
            if (Z.pending() >= ZONE_ASK) return;
            if (Z.wantModel(S0.index, F.type, F.index, step === 1 ? 1 : 0, best, S0.region || null)) {
                asked.add(best);
                return;
            }
        }
        this.placeFeature(best, step, model(F, step === 1 ? 1 : 0));
    },

    /** Places the model of feature j: the light one (step 1) joins the merged mesh of its quarter and stops the
     * explorer with its circles, the detailed one (step 2) gets its own mesh. */
    placeFeature(j, step, m) {
        const F = this.features[j];
        if (step === 1) {
            this.featureFar[j] = m.mesh;
            this.siteBlocks.push(...m.blocks);
            if (m.mesh) this.farDirty.add(farTile(F.o));
        } else if (m.mesh) {
            this.R.makeMesh('zone-near-' + j, m.mesh);
            this.featureNear[j] = true;
        }
        this.featureBuilt[j] = step;
    },

    /** The detailed models within ZONE_NEAR of the camera, and the merged light models of the other ones, made
     * again for a quarter when one of its models is built or changes level. */
    zoneSplit() {
        const R = this.R,
            e = this.eye;
        if (!this.features || !e) return;
        this.features.forEach((F, j) => {
            if (!this.featureNear[j]) return;
            const d = Math.hypot(F.o.x - e[0], F.o.z - e[2]),
                on = this.nearOn.has(j);
            if (!on && d < ZONE_NEAR) {
                this.nearOn.add(j);
                this.farDirty.add(farTile(F.o));
            } else if (on && d > ZONE_NEAR + 12) {
                this.nearOn.delete(j);
                this.farDirty.add(farTile(F.o));
            }
        });
        for (const t of this.farDirty) {
            const parts = [];
            this.features.forEach((F, j) => {
                if (this.featureFar[j] && !this.nearOn.has(j) && farTile(F.o) === t)
                    parts.push([this.featureFar[j], F.o]);
            });
            if (parts.length) {
                R.makeMesh('zone-far-' + t, mergeAt(parts));
                this.farTiles[t] = 1;
            } else {
                R.deleteMesh?.('zone-far-' + t);
                this.farTiles[t] = 0;
            }
        }
        this.farDirty.clear();
    },

    /** Rocks, plants and animals of the biomes in the chunks within about 200 units of the point f (1.71.0,
     * 1.72.0): chunks already made are kept, the others made with chunkRocks and chunkLife; one instance set per
     * shape of rock, and the individuals of the zone join those of the base in the groups of their species. */
    zoneChunks(f) {
        // At most two new chunks a frame, the nearest first; the others follow in the next frames, so a change of
        // chunk costs a few milliseconds spread over three or four frames.
        const R = this.R,
            S0 = this.surface,
            ci = Math.floor(f[0] / CHUNK),
            cj = Math.floor(f[2] / CHUNK),
            keep = new Map(),
            lists = [[], [], []],
            life = [],
            around = [];
        let made = 0;
        for (let dj = -3; dj <= 3; dj++)
            for (let di = -3; di <= 3; di++) if (Math.hypot(di, dj) <= 3.2) around.push([di, dj]);
        around.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
        for (const [di, dj] of around) {
            const key = ci + di + ',' + (cj + dj);
            let c = this.rockChunks.get(key);
            if (!c) {
                if (made >= 2) {
                    this.rockKey = null;
                    continue;
                }
                made++;
                c = {
                    rocks: chunkRocks(S0, ci + di, cj + dj),
                    life: this.lifeSets ? chunkLife(S0, this.population, this.lifeSets, ci + di, cj + dj) : []
                };
            }
            keep.set(key, c);
            for (let k = 0; k < 3; k++) for (const v of c.rocks[k]) lists[k].push(v);
            for (const o of c.life) life.push(o);
        }
        this.rockChunks = keep;
        lists.forEach((l, k) => {
            const key = 'biome-rocks-' + k,
                data = new Float32Array(l);
            if (R.instanceSets?.has(key)) R.updateInstances(key, data);
            else if (l.length) R.makeInstances(key, ['world-rock', 'world-slab', 'world-spire'][k], data);
        });
        const byK = new Map();
        for (const o of life) {
            if (!byK.has(o.k)) byK.set(o.k, []);
            byK.get(o.k).push(o);
        }
        this.zoneAnimals = life.filter(o => o.home);
        (this.population || []).forEach((p, k) => {
            p.zone = byK.get(k) || [];
            const G = p.life;
            if (!G) return;
            G.items = p.instances.concat(p.zone);
            G.all = packItems(G.items);
            G.n = G.items.length;
            for (const l of [0, 1])
                if (G.n && !R.instanceSets?.has(G.sets[l])) R.makeInstances(G.sets[l], G.meshes[l], G.all);
        });
        this.lifeAt = null;
    }
};
