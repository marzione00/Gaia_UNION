/** The panel of an automatic flight of the ship. */
import { palette } from '../../ui/toolkit.js';
import { distanceText } from '../../worlds/compass.js';
import { METRE } from '../../worlds/explorer.js';
import { SHIP_NAME } from '../../worlds/lander.js';
import { renderer, ui, world } from '../core/context.js';
import { state } from '../core/state.js';
import { wrapClipText } from '../core/text.js';

/** During a flight of the ship: the phase, the height, the vertical speed and the thrust in weights. */
export function flightHUD(mobile, tint) {
    const P = state.landerPose,
        L = state.lander;
    if (!P || !L) return;
    const w = renderer.w,
        x = mobile ? 18 : 35,
        y = mobile ? 196 : renderer.h - 262,
        pw = mobile ? w - 36 : Math.min(500, w - 35 - 353 - 24),
        one = v => (Math.abs(v) < 9.95 ? v.toFixed(1) : v.toFixed(0)).replace('.', ','),
        m = v => Math.round(v / METRE);
    const phase =
            L.phase === 'ascent'
                ? L.then === 'orbit' && !mobile
                    ? 'Decollo verso l’orbita'
                    : 'Decollo'
                : L.phase === 'cruise'
                  ? mobile
                      ? 'Volo'
                      : 'Volo verso il punto scelto'
                  : 'Discesa',
        g = world.surface.genome.gravity;
    ui.panel(x, y, pw, mobile ? 80 : 112, tint, 0.86);
    ui.tag(SHIP_NAME + ' · ' + phase, x + 18, y + 16, palette.lime);
    wrapClipText(
        mobile
            ? `Quota ${m(P.height)} m · ${one(P.speed / METRE)} m/s in verticale${P.run ? `, ${one(P.run / METRE)} in avanti` : ''}`
            : `Quota ${m(P.height)} m · velocità verticale ${one(P.speed / METRE)} m/s${P.run ? ` · in avanti ${one(P.run / METRE)} m/s` : ''}`,
        x + 18,
        y + 38,
        pw - 36,
        'micro',
        palette.pale,
        1
    );
    wrapClipText(
        P.thrust > 0
            ? mobile
                ? `Spinta ${one(P.thrust)} pesi${P.left ? ` · mancano ${distanceText(P.left)}` : ''}`
                : `Spinta ${one(P.thrust)} volte il peso, gravità ${g.toFixed(2).replace('.', ',')} g${P.left ? ` · mancano ${distanceText(P.left)}` : ''}`
            : 'Motori spenti',
        x + 18,
        y + 58,
        pw - 36,
        'micro',
        palette.muted,
        1
    );
    if (!mobile)
        wrapClipText(
            L.phase === 'descent'
                ? 'Frenata uniforme: la spinta supera il peso finché la nave si ferma a terra.'
                : L.phase === 'cruise'
                  ? 'In volo i motori reggono il peso e spingono la nave in avanti.'
                  : 'Con una spinta doppia del peso la nave sale con accelerazione g.',
            x + 18,
            y + 80,
            pw - 36,
            'micro',
            palette.muted,
            1
        );
}
