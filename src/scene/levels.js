/** Levels of the views (1.80.0): galaxy, region of an arm, system, outpost and catalogue, orbit of a planet,
 * ship, Nucleo di Gaia, book, surface and exploration. Each view has a parent, the view one level up, reached by
 * the button ← at the top left, by Esc or Backspace, by the back of the browser or of the phone, and by zooming out
 * beyond the farthest distance of the camera, with the wheel or with two fingers. Pure functions: src/app.js draws
 * the buttons and moves between the views. */

/** Scenes with a parent: { scene, kind } of the view one level up, or null for the galaxy and the other pages. The
 * exploration of a surface has the stations of the same surface as its parent (kind 'stations'). */
export function parentOf(s) {
    if (s.scene === 'surface' && s.explore) return { scene: 'surface', kind: 'stations' };
    const up = {
        region: 'galaxy',
        system: 'galaxy',
        outpost: 'system',
        craft: 'system',
        orbit: 'system',
        ship: 'orbit',
        libro: 'orbit',
        surface: 'orbit',
        gaia: 'ship',
        mission: 'briefing',
        pilot: 'briefing'
    }[s.scene];
    return up ? { scene: up, kind: up } : null;
}
/** Nearest and farthest distance of the camera in the views with a zoom (units), and the views where zooming out
 * beyond the farthest distance climbs one level: the surface has no zoom, so any zoom out pulls there, and the
 * galaxy is the top of the buttons and of the keys. Since 3.4.0 zooming out beyond the galaxy opens the cluster of
 * the frontier (src/frontiera/scena.js); `chiuso` holds the pull back while a page covers the map. */
export const ZOOM_LIMITS = Object.freeze({ galaxy: [23, 100], system: [17, 70], orbit: [14, 38], craft: [7, 20] });
export const PULL_SCENES = Object.freeze(['galaxy', 'system', 'orbit', 'surface']);
/** How much zooming out beyond the limit climbs one level (natural logarithm of the zoom factor, about four
 * notches of a wheel or a short spread of two fingers), and how long the pull lasts without new zoom (ms). */
export const PULL_FULL = 0.45,
    PULL_REST = 700;

/** One step of zoom by `factor` (above 1 zooms out) at time `now`: the new distance of the camera and the pull
 * towards the parent, which grows only while the camera already stands at its farthest distance and fades after
 * PULL_REST ms without zoom. `go` is true when the pull is full. After a climb (`hold`) the same gesture keeps
 * zooming without pulling, until a pause of PULL_REST ms, so one gesture climbs one level. */
export function zoomStep(s, factor, now) {
    const limits = ZOOM_LIMITS[s.scene],
        pulling = PULL_SCENES.includes(s.scene) && !(s.scene === 'surface' && s.explore) && !s.chiuso;
    const last = s.pullAt ?? -Infinity,
        rested = now - last > PULL_REST,
        old = rested ? 0 : s.pull || 0,
        hold = !!s.pullHold && !rested;
    let distance = s.distance,
        pull = 0;
    if (limits) distance = Math.max(limits[0], Math.min(limits[1], s.distance * factor));
    if (hold) return { distance, pull: 0, pullAt: now, hold: true, go: false };
    // Zooming out with the camera at its farthest distance (or on the surface, which has no zoom) pulls.
    if (pulling && factor > 1 && (!limits || s.distance >= limits[1] - 1e-9)) pull = old + Math.log(factor);
    return {
        distance,
        pull: Math.min(PULL_FULL, pull),
        pullAt: pull > 0 ? now : null,
        hold: false,
        go: pull >= PULL_FULL
    };
}
/** The pull at time `now`, between 0 and 1, for the button that fills while the user zooms out. */
export const pullShown = (s, now) =>
    s.pull > 0 && now - (s.pullAt ?? -Infinity) <= PULL_REST ? Math.min(1, s.pull / PULL_FULL) : 0;

/** The zoom of two fingers: the factor that moves the camera as the distance between the fingers changes from
 * `before` to `after` pixels (spreading the fingers brings the camera closer). */
export const pinchFactor = (before, after) =>
    before > 0 && after > 0 ? Math.max(0.5, Math.min(2, before / after)) : 1;
