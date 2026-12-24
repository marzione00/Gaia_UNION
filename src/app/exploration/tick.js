/** One frame of the exploration: movement, discoveries, weather. */
import { signalHere } from '../../moduli/segnali.js';
import { distanceText } from '../../worlds/compass.js';
import { EDGE, stepExplorer } from '../../worlds/explorer.js';
import { FIND_KINDS } from '../../worlds/finds/list.js';
import { SITE_KINDS } from '../../worlds/sites/names.js';
import { RARE_KINDS } from '../../worlds/wonders/kinds.js';
import { renderer, world } from '../core/context.js';
import { input } from '../core/input.js';
import { say, sayMore } from '../core/messages.js';
import { state } from '../core/state.js';
import { exploreReady } from '../core/units.js';
import { wildRegion } from '../core/where.js';
import { discover, selectEntry, startAvatar, visitBiome, weatherSeen } from './explorer.js';
import { exploreEntries, saveExplorer } from './record.js';
import { bearing } from './scanner.js';

/** A site of the zone within 60 m (1.73.0), a rare place (1.74.0) and a minor place (1.78.0) are announced once a visit. */
function meetPlaces(A) {
    // A site of the zone within 60 m (1.73.0) is announced once a visit.
    const site = (world.surface?.sites || []).find(x => Math.hypot(x.x - A.x, x.z - A.z) < 38);
    if (site && !(state.sitesMet ||= new Set()).has(A.planet + ':' + (state.region || 'base') + ':' + site.id)) {
        state.sitesMet.add(A.planet + ':' + (state.region || 'base') + ':' + site.id);
        discover(site.id);
        say(`${site.name}, ${SITE_KINDS[site.kind].label}. Lo scanner ne registra la storia nel diario.`);
    }
    // So is a rare place (1.74.0), at the edge of its ground.
    const rare = (world.surface?.rares || []).find(x => Math.hypot(x.x - A.x, x.z - A.z) < Math.min(60, x.r * 0.9));
    if (rare && !(state.sitesMet ||= new Set()).has(A.planet + ':' + (state.region || 'base') + ':' + rare.id)) {
        state.sitesMet.add(A.planet + ':' + (state.region || 'base') + ':' + rare.id);
        discover(rare.id);
        say(
            `Luogo raro: ${rare.name}, ${RARE_KINDS[rare.kind].label}. Lo scanner ne registra la descrizione nel diario.`
        );
    }
    // And a minor place (1.78.0), a few metres from its ground.
    const find = (world.surface?.finds || []).find(x => Math.hypot(x.x - A.x, x.z - A.z) < x.r + 12);
    if (find && !(state.sitesMet ||= new Set()).has(A.planet + ':' + (state.region || 'base') + ':' + find.id)) {
        state.sitesMet.add(A.planet + ':' + (state.region || 'base') + ':' + find.id);
        discover(find.id);
        say(
            `Luogo minore: ${find.name}, ${FIND_KINDS[find.kind].label}. Lo scanner ne registra la descrizione nel diario.`
        );
    }
}

/** At a place of a teaching module (1.91.0) the explorer is told, once, and the place becomes the open entry. */
function meetSignal(A) {
    // A place of the teaching modules (1.91.0): announced once a visit, with the titles, and chosen in the card so
    // that its button MODULO is at hand, unless the explorer is walking somewhere else.
    const sig = signalHere(state.moduleSignals || [], A.x, A.z);
    if (sig && !(state.signalsMet ||= new Set()).has(A.planet + ':' + sig.id)) {
        state.signalsMet.add(A.planet + ':' + sig.id);
        const titles = sig.modules.map(m => '«' + m.titolo + '»').join(' e '),
            one = sig.modules.length === 1;
        sayMore(
            sig.type === 'base'
                ? `Alla base ${one ? 'si legge il modulo' : 'si leggono i moduli'} ${titles}: ${one ? 'aprilo' : 'aprili'} da MODULI.`
                : `Qui ${one ? 'si legge il modulo' : 'si leggono i moduli'} ${titles}: apri MODULO nella scheda.`
        );
        if (sig.type !== 'base' && !state.exploreGoal) {
            const k = exploreEntries().findIndex(e => e.type === sig.type && e.index === sig.index);
            if (k >= 0) {
                state.exploreEntry = k;
                state.exploreTrait = 0;
            }
        }
    }
}

function meetWeather(A) {
    // The weather (1.79.0): each episode is announced once, when it gathers strength, with a number of its physics,
    // and its kind goes into the diary of the planet (e).
    const M = world.weatherNow;
    if (M && M.kind !== 'sereno' && M.strength > 0.3 && state.weatherSaid !== A.planet + ':' + M.episode) {
        state.weatherSaid = A.planet + ':' + M.episode;
        weatherSeen(A.planet, M);
    }
}

/** The camera goes after the explorer and turns behind it while it moves, unless the view is being dragged. */
function followExplorer(A, k, dt) {
    // The camera follows the explorer closely and glides after a quick travel; it turns back behind it while
    // it moves, unless the view is being dragged.
    const far = Math.hypot(state.exploreFocus[0] - A.x, state.exploreFocus[1] - A.z) > 6,
        kf = far ? k : Math.min(1, dt / 0.08);
    state.exploreFocus = [
        state.exploreFocus[0] + (A.x - state.exploreFocus[0]) * kf,
        state.exploreFocus[1] + (A.z - state.exploreFocus[1]) * kf
    ];
    if (Math.abs(A.speed) > 0.05 && !input.pointer?.moved)
        state.yaw += (state.chaseYaw - state.yaw) * Math.min(1, dt * 1.2);
    state.chaseOrbit = state.yaw - state.chaseYaw;
}

export function exploreTick() {
    if (state.scene !== 'surface') {
        state.exploreTarget = null;
        state.exploreBlend = 0;
        return;
    }
    // The camera blends between the station view and the exploration view in about a second (time constant 0.38 s).
    const k = state.paused ? 1 : Math.min(1, (state.lastFrameMs || 16) / 380),
        want = state.explore ? 1 : 0,
        b = state.exploreBlend || 0;
    state.exploreBlend = Math.abs(want - b) < 0.003 ? want : b + (want - b) * k;
    if (!state.explore) {
        state.exploreTarget = null;
        if (!state.exploreBlend) {
            state.exploreFocus = null;
            state.exploreGoal = null;
        }
        return;
    }
    const env = exploreReady() ? world.explorerEnv() : null;
    if (!env) return;
    // A new exploration (button or link) puts the explorer beside the stations, facing the current entry.
    if (!state.avatar || state.avatar.planet !== state.selected) startAvatar(env);
    // The place of a module chosen in the library (1.91.0): reached with a quick travel once the zone is ready.
    if (state.pendingPlace && state.pendingPlace.planet === state.selected && !state.avatar.aboard) {
        const P0 = state.pendingPlace,
            list = exploreEntries(),
            k = list.findIndex(e => e.type === P0.type && e.index === P0.index);
        state.pendingPlace = null;
        // A place or a species chosen in the search of the site (1.92.0) has no module title.
        if (k >= 0) {
            selectEntry(k);
            state.exploreCard = renderer.w >= 850;
            state.pendingSay = P0.title
                ? `Viaggio rapido verso ${list[k].data.name}, il luogo del modulo «${P0.title}».`
                : P0.type === 'species'
                  ? `Viaggio rapido verso ${list[k].data.name}: la scheda ne descrive la forma e il modo di vivere.`
                  : `Viaggio rapido verso ${list[k].data.name}.`;
        }
    }
    // On board the ship (1.75.0) the explorer travels with it; the camera of the flight follows the ship.
    if (state.avatar.aboard) {
        const P = state.landerPose;
        if (P) {
            state.exploreFocus = [P.x, P.z];
            Object.assign(state.avatar, { x: P.x, z: P.z });
        }
        state.exploreTarget = null;
        return;
    }
    const A = state.avatar,
        dt = Math.min(0.1, (state.lastFrameMs || 16) / 1000),
        key = c => input.held.has(c);
    const fwd = (key('w') || key('arrowup') ? 1 : 0) - (key('s') || key('arrowdown') ? 1 : 0),
        turn = (key('a') || key('arrowleft') ? 1 : 0) - (key('d') || key('arrowright') ? 1 : 0);
    const controls = {
        forward: fwd,
        turn,
        run: key('shift'),
        jump: !!state.jumpAsk,
        boost: key(' ') || state.jumpHeld != null
    };
    state.jumpAsk = false;
    // The joystick points where to go on the screen, from the view at the moment it was touched.
    if (input.stick && input.stick.push > 0.12) {
        controls.heading = input.stick.view + Math.atan2(-input.stick.v[0], -input.stick.v[1]);
        controls.push = input.stick.push;
    }
    if (fwd || turn || controls.heading !== undefined) state.exploreGoal = null;
    // While «Che cosa succede» follows a group of animals (1.65.0) the explorer walks up to 10 units from it.
    else if (state.groundFollow && Number.isInteger(state.groundFollow.k)) {
        const c = world.liveCentre(state.groundFollow.k);
        if (c) {
            state.exploreGoal = [c[0], c[2]];
            state.exploreStop = 10;
        }
    }
    if (state.exploreGoal) {
        controls.goal = state.exploreGoal;
        controls.stop = state.exploreStop;
    }
    const ev = stepExplorer(A, controls, dt, env);
    // The biome under the explorer (1.71.0): the first visit of each goes into the diary.
    const here = world.surface?.field?.biomeAt?.(A.x, A.z);
    if (here && here.id !== state.biomeHere) {
        state.biomeHere = here.id;
        visitBiome(A.planet, here);
    }
    // A message about the modules prepared before the explorer stood in the zone (1.91.0) comes after the biome.
    if (state.pendingSay) {
        sayMore(state.pendingSay);
        state.pendingSay = null;
    }
    meetPlaces(A);
    meetSignal(A);
    meetWeather(A);
    if (ev.includes('arrivato') && !state.groundFollow) state.exploreGoal = null;
    if (ev.includes('fermo') && state.exploreGoal && !state.groundFollow) {
        state.exploreGoal = null;
        say(
            ev.includes('confine')
                ? 'La meta è oltre il confine della zona di atterraggio.'
                : 'Il passaggio è chiuso: aggira l’ostacolo.'
        );
    }
    // The zone of the landing site is about 4 km × 4 km (1.70.0): at its edge the explorer stops.
    if (ev.includes('confine') && Date.now() - (state.edgeSaid || 0) > 6000) {
        state.edgeSaid = Date.now();
        say(
            wildRegion()
                ? 'Confine della regione: per andare oltre torna alla nave e vola.'
                : `Confine della regione della base, a ${distanceText(world.surface.edge ?? EDGE)} dalla base: torna indietro o usa BASE.`
        );
    }
    followExplorer(A, k, dt);
    if (state.scanInfo) state.scanInfo = { ...state.scanInfo, ...bearing(A, state.scanTarget) };
    if (Date.now() - (A.savedAt || 0) > 8000) saveExplorer();
    const e = exploreEntries()[state.exploreEntry];
    state.exploreTarget = e ? { type: e.type, index: e.index } : null;
}
