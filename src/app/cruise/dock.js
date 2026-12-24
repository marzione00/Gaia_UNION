/** The docking at stations and ports. */
import { canDock, nearest, startDock, stepDock, undock } from '../../scene/cruise.js';
import { currentShip } from '../../worlds/lander.js';
import { world } from '../core/context.js';
import { say } from '../core/messages.js';
import { CRUISER_NAME } from '../core/names.js';
import { state, store } from '../core/state.js';
import { cruiseTarget, targetKey } from './cruise.js';

/** Docking at the stations (1.101.0, src/scene/cruise.js): ATTRACCA, P, brings the cruiser alongside the station
 * chosen as target, or the nearest one within reach; from afar the autopilot flies there first. Docked, the panel
 * of the station shows what it does, and SGANCIA lets the cruiser go. */
const dockSite = k => world.dockSite(state, world.systems[state.system], k);

/** The site of a dock at a target, a station or the pier of a port (1.102.0), and that of a dock under way. */
const targetSite = t =>
    t.kind === 'porto' ? world.portSite(state, world.systems[state.system], t.port) : dockSite(t.station);

const siteOf = D => world.siteOfDock(state, world.systems[state.system], D);

export const dockKind = t => t?.kind === 'stazione' || t?.kind === 'porto';

/** The station to dock at now: the target when it is a station within reach; with no station as target, the
 * nearest station within reach. A station chosen as target farther away is flown to first (attracca). */
export function dockable() {
    const CR = state.cruise;
    if (!CR || CR.dock) return null;
    const T = cruiseTarget(),
        ok = t => {
            const site = targetSite(t);
            return site && canDock(CR.C, site);
        };
    if (dockKind(T)) return ok(T) ? T : null;
    const n = nearest((world.cruiseTargets || []).filter(dockKind), CR.C.p);
    return n && ok(n.body) ? n.body : null;
}

export function beginDock(t) {
    const CR = state.cruise,
        site = t && targetSite(t);
    if (!CR || !site) return;
    CR.dock = { ...startDock(CR.C, site), station: t.station, port: t.port, index: t.index, name: t.name };
    CR.target = targetKey(t);
    CR.auto = false;
    CR.dockAfter = false;
    state.dockInfo = t.kind !== 'porto';
    say(
        t.kind === 'porto'
            ? `Attracco al ${t.name}: il ${CRUISER_NAME} si mette di traverso in testa al molo e il tubo d’attracco lo aggancia.`
            : `Attracco a ${t.name}: il ${CRUISER_NAME} si porta di fianco alla stazione e il tubo d’attracco lo aggancia.`
    );
}

export function attracca() {
    const CR = state.cruise;
    if (!CR) return;
    if (CR.dock) {
        if (CR.dock.phase === 'attraccato' || CR.dock.phase === 'aggancio') leaveDock();
        return;
    }
    const t = dockable();
    if (t) {
        beginDock(t);
        return;
    }
    const T = cruiseTarget();
    if (dockKind(T)) {
        CR.auto = true;
        CR.dockAfter = true;
        say(
            T.kind === 'porto'
                ? `Autopilot verso il molo del ${T.name}, poi l’attracco.`
                : `Autopilot verso ${T.name}, poi l’attracco.`
        );
    } else
        say(
            'Scegli una stazione o un porto come target, con TARGET o toccandone il segno: il Viator ci arriva e attracca.'
        );
}

export function leaveDock() {
    const CR = state.cruise;
    if (!CR?.dock) return;
    undock(CR.dock);
    say(`Sgancio da ${CR.dock.name}: il tubo rientra e il ${CRUISER_NAME} si allontana di fianco.`);
}

/** One step of a dock; a command of flight before the contact gives the ship back to the pilot. */
export function dockTick(CR, dt, key, steer) {
    const D = CR.dock,
        site = siteOf(D);
    if (!site) {
        CR.dock = null;
        return;
    }
    const manual =
        Math.abs(steer[0]) > 0.05 ||
        Math.abs(steer[1]) > 0.05 ||
        ['w', 's', 'a', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'shift'].some(key) ||
        state.brakeHeld != null ||
        state.boostHeld != null;
    if (manual && (D.phase === 'avvicinamento' || D.phase === 'accosto')) {
        CR.dock = null;
        say('Attracco interrotto: la nave è tua.');
        return;
    }
    const ev = stepDock(D, CR.C, dt, site);
    if (ev.includes('attraccato')) recordDock(D);
    if (ev.includes('libero')) {
        CR.dock = null;
        state.dockInfo = false;
        say(`Il ${CRUISER_NAME} è libero: la nave è di nuovo tua.`);
    }
}

/** The stations where the cruiser has docked, in the diary: the first dock at each is announced. */
function recordDock(D) {
    if (D.port != null) {
        const ports = store.data.porti,
            first = !ports.includes(D.index);
        if (first) {
            ports.push(D.index);
            store.save();
        }
        say(
            first
                ? `Attraccato al ${D.name}: il porto entra nel registro degli attracchi del taccuino. SHUTTLE porta sul pianeta la nave ${currentShip().name}.`
                : `Attraccato al ${D.name}. SHUTTLE porta sul pianeta la nave ${currentShip().name}.`
        );
        return;
    }
    const id = world.craft?.list?.[D.station]?.entry?.id,
        list = store.data.attracchi;
    if (!id) return;
    const first = !list.includes(id);
    if (first) {
        list.push(id);
        store.save();
    }
    say(
        first
            ? `Attraccato a ${D.name}: la stazione entra nel registro degli attracchi del taccuino, ${list.length} in tutto.`
            : `Attraccato a ${D.name}.`
    );
}
