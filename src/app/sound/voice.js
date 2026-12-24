/** The voice of the ship and the background sounds, which follow the place. */
import { ambientFor } from '../../audio/suoni.js';
import { splitKey } from '../../moduli/vista.js';
import { voiceHint, voiceModule, voiceOrbit, voiceSystem } from '../../navigation/voce.js';
import { AREAS } from '../../scene/systems.js';
import { METRE } from '../../worlds/explorer.js';
import { planetPhysics } from '../../worlds/planet-physics.js';
import { planetGenomes } from '../../worlds/surface.js';
import { library, moduleShelf, world } from '../core/context.js';
import { say, sayAfter } from '../core/messages.js';
import { state, store } from '../core/state.js';
import { selected } from '../core/units.js';
import { exploreEntries } from '../exploration/record.js';
import { bearing } from '../exploration/scanner.js';
import { planetsState } from '../screens/journal/progress.js';
import { sounds } from './sounds.js';

/** The voice of the ship, when it is not silenced. */
export function speak(text) {
    if (store.data.preferences.voice === false || !text) return;
    sayAfter(text, true);
    if (!(state.toast && state.toastVoice && state.toast === text)) return;
    sounds.play('voice');
}

const voiceState = { system: null, orbit: null, hintAt: 0, quietSince: 0, records: -1, modules: null, last: 0 };

/** When the voice speaks: arrivals in an area and in an orbit, a module read to the end, a hint while exploring. */
export function voiceTick(now) {
    if (store.data.preferences.voice === false || state.tour || state.menu || now - voiceState.last < 1500) return;
    const P = planetsState(),
        say1 = t => {
            voiceState.last = now;
            speak(t);
        };
    if (state.scene === 'system' && world.cameraProgress === 1 && voiceState.system !== state.system) {
        voiceState.system = state.system;
        const units = AREAS[state.system]?.units || [],
            withM = units.filter(i => P[i]?.total),
            left = withM.filter(i => P[i].read < P[i].total).length;
        say1(voiceSystem({ area: AREAS[state.system].name, planets: units.length, withModules: withM.length, left }));
        return;
    }
    if (state.scene === 'orbit' && world.cameraProgress === 1 && !state.dive && voiceState.orbit !== state.selected) {
        voiceState.orbit = state.selected;
        const p = P[state.selected];
        say1(
            voiceOrbit({
                index: state.selected,
                title: selected().title,
                total: p?.total || 0,
                left: p?.total ? p.total - p.read : 0,
                explored: !!p?.explored
            })
        );
        return;
    }
    // A module read to the end: its key is read when every section is.
    const M = moduleShelf,
        key = M?.open && M.reader?.visible ? M.reader.unit : null,
        m = key ? M.entry(key) : null;
    if (m) {
        const unit = splitKey(key).unit,
            done = m.sezioni?.length && M.readCount(unit, m) >= m.sezioni.length;
        if (voiceState.modules?.key !== key) voiceState.modules = { key, done };
        else if (done && !voiceState.modules.done) {
            voiceState.modules.done = true;
            say1(moduleVoice(key, m));
            return;
        }
    }
    // Exploring: after two minutes without new entries in the diary, the nearest place or species to register.
    if (state.scene === 'surface' && state.explore && state.avatar && !state.avatar.aboard) {
        const rec = store.data.explore[String(state.selected)] || {},
            count =
                (rec.s?.length || 0) +
                (rec.l?.length || 0) +
                (rec.r?.length || 0) +
                (rec.n?.length || 0) +
                (rec.f?.length || 0);
        if (count !== voiceState.records || !voiceState.quietSince) {
            voiceState.records = count;
            voiceState.quietSince = now;
        }
        if (now - voiceState.quietSince > 120000 && now - voiceState.hintAt > 120000) {
            voiceState.hintAt = now;
            const A = state.avatar,
                done = new Set([
                    ...(rec.s || []),
                    ...(rec.l || []),
                    ...(rec.r || []),
                    ...(rec.n || []),
                    ...(rec.f || [])
                ]);
            let best = null,
                bd = 600 * METRE;
            for (const e of exploreEntries()) {
                if (!e.at || e.type === 'ship' || done.has(e.id)) continue;
                const d = Math.hypot(e.at[0] - A.x, e.at[2] - A.z);
                if (d < bd && d > 12 * METRE) {
                    bd = d;
                    best = e;
                }
            }
            if (best) {
                const b = bearing(A, best.at);
                say1(
                    voiceHint({
                        name: best.data.name,
                        metres: b.metres,
                        where: b.where,
                        species: best.type === 'species'
                    })
                );
            }
        }
    }
}

/** What follows a module read to the end: the next stage of a thematic path that holds it, or the next module of
 * the planet still to read. */
function moduleVoice(key, m) {
    const done = m.titolo,
        unit = splitKey(key).unit;
    for (const p of library?.paths || []) {
        const k = p.stages.findIndex(s => s.entry.key === key);
        if (k >= 0 && p.stages[k + 1]) return voiceModule({ done, path: p.title, next: p.stages[k + 1].entry.title });
    }
    const P = moduleShelf.index?.pianeti?.[unit],
        rest = (P?.moduli || []).filter(
            x => x.id !== m.id && !(x.sezioni?.length && moduleShelf.readCount(unit, x) >= x.sezioni.length)
        );
    return voiceModule({ done, left: rest.length, next: rest[0]?.titolo || null });
}

/** The background of the sounds follows the place, checked twice a second. */
let soundKey = '',
    soundAt = 0;

export function soundTick(now) {
    if (!sounds.on || now - soundAt < 500) return;
    soundAt = now;
    const surface = state.scene === 'surface' && world.surface?.index === state.selected,
        p = surface ? planetPhysics()[state.selected] : null;
    const L = ambientFor({
        scene: state.scene,
        exosphere: !!p?.exosphere,
        density: planetGenomes()[state.selected]?.atmosphere?.density || 0,
        family: p?.family || '',
        species: surface ? world.surface.species?.length || 0 : 0,
        thrust: state.landerPose?.thrust || 0
    });
    const key = JSON.stringify(L);
    if (key !== soundKey) {
        soundKey = key;
        sounds.ambient(L);
    }
}

export function toggleSound() {
    const on = !(store.data.preferences.sound === true);
    store.data.preferences.sound = on;
    store.save();
    if (on) {
        if (!sounds.enable()) {
            store.data.preferences.sound = false;
            say('Questo browser non offre la sintesi dei suoni.');
            return;
        }
        soundKey = '';
        sounds.play('arrive');
    } else sounds.disable();
}
