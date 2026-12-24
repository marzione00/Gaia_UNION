/** The quick travel to a region of the chart. */
import { METRE } from '../../worlds/explorer.js';
import { SHIP_NAME } from '../../worlds/lander.js';
import { arrival as travelArrival, ARRIVE_OVER, regionName } from '../../worlds/regioni.js';
import { world } from '../core/context.js';
import { say } from '../core/messages.js';
import { state } from '../core/state.js';

/** VIAGGIO RAPIDO from the chart: the region is prepared round the point of arrival while the ship flies on, then the
 * view fades and the ship comes out over it (travelTick, arriveRegion). */
export function regionTravel(id) {
    const FL = state.flight;
    if (!FL || FL.travel || id === (state.region || 'base')) return;
    // The base is the middle of its stations, on the plane of the region of the base.
    const st = id === 'base' ? world.regionSurfaceOf?.(state.selected, 'base')?.stations || [] : [],
        b = st.length
            ? [
                  st.reduce((a, q) => a + q.position[0], 0) / st.length,
                  st.reduce((a, q) => a + q.position[2], 0) / st.length
              ]
            : [0, 0],
        to = travelArrival(id, b, FL.F.h);
    FL.travel = { id, to };
    FL.next = null;
    FL.wantLand = false;
    state.chart = null;
    say(`Viaggio rapido verso ${regionName(id).replace('Regione', 'la regione')}: preparo il terreno.`);
}

export function travelTick(FL) {
    const T = FL.travel;
    if (state.fade) return;
    if (!world.prepareRegion(state.selected, T.id, [T.to.x, T.to.z], 0)) return;
    state.fade = {
        t0: performance.now(),
        done: false,
        run() {
            arriveRegion(T);
        }
    };
}

/** The ship over the region of a quick travel: ARRIVE_OVER units over its ground, at 120 m/s. */
function arriveRegion(T) {
    const FL = state.flight;
    if (!FL || FL.travel !== T) return;
    const F = FL.F,
        s = world.regionSurfaceOf(state.selected, T.id),
        ground = Math.max(s.heightAt(T.to.x, T.to.z), s.seaY ?? -99);
    Object.assign(F, {
        x: T.to.x,
        z: T.to.z,
        h: T.to.h,
        y: ground + ARRIVE_OVER,
        speed: 120,
        vy: 0,
        pitch: 0,
        roll: 0
    });
    const L = state.lander;
    if (L) Object.assign(L, { x: F.x, z: F.z, h: F.h, region: T.id });
    if (state.avatar) Object.assign(state.avatar, { x: F.x, z: F.z, rover: null });
    Object.assign(state, {
        region: T.id,
        exploreFocus: [F.x, F.z],
        exploreGoal: null,
        scanTarget: null,
        scanInfo: null,
        zoneMap: null,
        exploreEntry: 0,
        groundFollow: null
    });
    FL.travel = null;
    FL.next = null;
    FL.focus = [F.x, F.z];
    say(
        `${SHIP_NAME} sopra ${regionName(T.id).replace('Regione', 'la regione')}, a ${Math.round(ARRIVE_OVER / METRE)} m di quota.`
    );
}
