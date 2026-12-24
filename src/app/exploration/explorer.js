/** The explorer on the ground: start and end of the walk, entries, discoveries, rover. */
import { freeSpot, G0, JUMP, newExplorer, packOf, toggleRover, travelTo } from '../../worlds/explorer.js';
import { renderer, world } from '../core/context.js';
import { input } from '../core/input.js';
import { say } from '../core/messages.js';
import { state, store } from '../core/state.js';
import { wildRegion } from '../core/where.js';
import { updateHash } from '../navigation/routes.js';
import { sounds } from '../sound/sounds.js';
import { baseOf, exploreEntries, exploreRecord, saveExplorer, zoneStore } from './record.js';

/** Selects entry `i`. With `fly` the explorer reaches it by a quick travel (1.68.0): it stops a few units
 * before it, on free ground, and the camera flies there. */
export function selectEntry(i, fly = true) {
    const list = exploreEntries();
    if (!list.length) return;
    state.exploreEntry = ((i % list.length) + list.length) % list.length;
    state.exploreTrait = 0;
    const e = list[state.exploreEntry];
    if (!fly || !e.at) return;
    const env = world.explorerEnv?.();
    if (state.avatar && env) {
        travelTo(state.avatar, e.at[0], e.at[2], env);
        state.exploreGoal = null;
        state.chaseYaw = state.yaw;
    } else state.exploreGoal = [e.at[0], e.at[2]];
}

/** A marker or a species picked on the screen: the explorer walks (or drives) there. */
export function selectTarget(t) {
    const list = exploreEntries(),
        k = list.findIndex(e => e.type === t.type && e.index === t.index);
    if (k < 0) return;
    if (!state.avatar) {
        selectEntry(k);
        return;
    }
    selectEntry(k, false);
    const at = list[k].at;
    if (at) {
        state.exploreGoal = [at[0], at[2]];
        state.exploreStop =
            t.type === 'settlement'
                ? 6
                : t.type === 'site'
                  ? 22
                  : t.type === 'rare'
                    ? Math.min(40, list[k].data.r * 0.6)
                    : t.type === 'find'
                      ? list[k].data.r + 2
                      : t.type === 'ship'
                        ? 18
                        : 4;
    }
}

export function startExplore() {
    state.explore = true;
    state.exploreGoal = null;
    state.exploreCard = renderer.w >= 850;
    updateHash();
}

export function stopExplore() {
    saveExplorer();
    state.explore = false;
    state.groundFollow = null;
    input.held.clear();
    input.stick = null;
    // From a wild region of the planet (1.96.0) the ship takes the explorer back to the base and lands on its pad.
    if (wildRegion()) {
        Object.assign(state, {
            region: 'base',
            lander: null,
            landerPose: null,
            landerView: null,
            avatar: null,
            flight: null,
            exploreFocus: null
        });
        say('La nave riporta l’esploratore alla base.');
    }
    updateHash();
}

export function register(e) {
    const key = String(state.selected),
        rec = (store.data.explore[key] ||= { s: [], l: [] }),
        zs = zoneStore(),
        list =
            e.type === 'species'
                ? rec.s
                : e.type === 'site'
                  ? (zs.r ||= [])
                  : e.type === 'rare'
                    ? (zs.n ||= [])
                    : e.type === 'find'
                      ? (zs.f ||= [])
                      : rec.l;
    if (list.includes(e.id)) return;
    list.push(e.id);
    rec.at = new Date().toISOString();
    store.save();
    sounds.play('register');
    say(
        (e.type === 'species'
            ? 'Specie registrata: '
            : e.type === 'site'
              ? 'Sito registrato: '
              : e.type === 'rare'
                ? 'Luogo raro registrato: '
                : e.type === 'find'
                  ? 'Luogo minore registrato: '
                  : 'Luogo registrato: ') + e.data.name
    );
}

/** A site, rare place or minor place (1.78.0) reached on foot (1.76.0) counts as discovered, as one detected by the impulse: the
 * compass shows it and the map of the zone offers a quick travel to it. */
export function discover(id) {
    const rec = (store.data.explore[String(state.selected)] ||= { s: [], l: [] }),
        zs = zoneStore(),
        k = (zs.k ||= []);
    if (!k.includes(id)) {
        k.push(id);
        rec.at = new Date().toISOString();
        store.save();
    }
}

/** A new explorer on free ground next to the station view, facing the current entry, with the totals of the
 * diary of the planet. */
export function startAvatar(env) {
    const f = state.exploreFocus || (renderer.w < 850 ? [-4, 8] : [2, 2]),
        spot = freeSpot(f[0], f[1], env) || f,
        e = exploreEntries()[state.exploreEntry];
    const h = e?.at ? Math.atan2(-(e.at[2] - spot[1]), e.at[0] - spot[0]) : 0,
        A = (state.avatar = newExplorer(spot[0], spot[1], h, env));
    A.planet = state.selected;
    A.base = { w: 0, d: 0, j: 0, n: 0, ...exploreRecord(state.selected).p };
    A.savedAt = Date.now();
    state.exploreFocus = [...f];
    state.chaseYaw = state.yaw;
    state.exploreGoal = null;
    state.scanTarget = null;
    state.scanInfo = null;
    state.biomeHere = null;
}

/** Writes the totals of the explorer into the diary, when they changed. */
/** A kind of weather met on planet `planet` (1.79.0): kept in the diary and announced with a number of its physics. */
export function weatherSeen(planet, M) {
    const rec = (store.data.explore[String(planet)] ||= { s: [], l: [] }),
        list = (rec.e ||= []);
    if (!list.includes(M.kind)) {
        list.push(M.kind);
        rec.at = new Date().toISOString();
        store.save();
    }
    const C = M.climate,
        ms = v => v.toFixed(v < 1 ? 2 : 1).replace('.', ',') + ' m/s',
        sight = Math.round(M.sight / 10) * 10;
    const text = {
        nuvoloso: 'il cielo si copre e la luce cala',
        pioggia: `comincia a piovere, le gocce cadono a ${ms(C.rain.v)}`,
        neve: `comincia a nevicare, i fiocchi cadono a ${ms(C.snow.v)}`,
        nebbia: `sale la nebbia, si vede fino a circa ${sight} m`,
        polvere: `tempesta di polvere, il vento soffia a ${ms(M.wind)}`,
        cenere: `cade cenere vulcanica, che scende a ${ms(C.ash.v)}`
    }[M.kind];
    say(`Meteo: ${text}. METEO ne spiega la fisica.`);
}

/** A biome reached for the first time on planet `planet` (1.71.0): kept in the diary and described. */
export function visitBiome(planet, b) {
    const rec = (store.data.explore[String(planet)] ||= { s: [], l: [] }),
        list = (rec.b ||= []);
    if (list.includes(b.id)) return;
    list.push(b.id);
    rec.at = new Date().toISOString();
    store.save();
    // Its endemic species, if any (1.72.0), is named: the scanner finds it among the plants and animals there.
    const own = world.surface?.endemics?.find(sp => sp.biome === b.id);
    say(`Nuovo bioma: ${b.name}. ${b.about}${own ? ` Specie endemica: ${own.name}.` : ''}`);
}

/** Boards or leaves the rover. */
export function roverToggle() {
    const A = state.avatar,
        env = world.explorerEnv?.();
    if (!A || !env) return;
    const was = A.mode;
    if (toggleRover(A, env)) {
        state.exploreGoal = null;
        say(was === 'rover' ? 'A piedi.' : 'Alla guida del rover.');
    } else
        say(
            was === 'rover' ? 'Non c’è spazio per scendere qui.' : 'Il rover è lontano: avvicinati a meno di 9,5 metri.'
        );
}

/** «Che cosa succede» on the ground (1.65.0): a group of animals of species `k`, or the sun when `k` is null. */
export function followGround(k) {
    state.groundFollow = { k };
    state.followPage = 'numeri';
    state.followTab = null;
}

export function stopGround() {
    state.groundFollow = null;
}

/** The subject «Che cosa succede» of the jump of the explorer (src/craft/succede.js). */
export function jumpSubject() {
    const A = state.avatar,
        g = world.surface?.genome?.gravity;
    if (!A || !g) return null;
    return {
        ground: true,
        kind: 'salto',
        name: 'Il salto dell’esploratore',
        label: 'Stessa spinta, gravità diversa',
        gravity: g,
        g0: G0,
        speed: JUMP,
        earth: (JUMP * JUMP) / (2 * G0),
        last: A.last,
        jumps: A.jumps,
        pack: { ...packOf(g), last: A.packLast || 0 }
    };
}

/** Quick travel back to the base (1.70.0), from anywhere in the zone of the landing site. */
export function goBase() {
    if (wildRegion()) {
        stopExplore();
        return;
    }
    const A = state.avatar,
        env = world.explorerEnv?.();
    if (!A || !env) return;
    const b = baseOf();
    if (travelTo(A, b[0], b[1], env, A.mode === 'rover' ? 12 : 8)) {
        state.exploreGoal = null;
        state.chaseYaw = state.yaw;
        say('Di ritorno alla base.');
    }
}
