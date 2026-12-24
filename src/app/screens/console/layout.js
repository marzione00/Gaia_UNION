/** Le misure della console: registro, mappa della prova, figura del quesito e pulsanti, per ogni forma di schermo. */
import { renderer } from '../../core/context.js';

/** @param {{ keys: Array, run: boolean, figure: boolean }} what quanti pulsanti, se una prova è in corso e se il
 *  quesito ha una figura. */
export function consoleLayout({ keys, run, figure }) {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        // Su un telefono tenuto in orizzontale il titolo e la seconda fila di pulsanti coprirebbero la console: ne
        // resta una. Sul telefono la figura prende il posto del titolo, così la domanda resta sullo schermo (2.7.0).
        low = h < 560,
        tight = low || (mobile && figure && run),
        // La console tiene una colonna di lettura comoda invece di allargarsi a tutto lo schermo (2.1.0). Sugli
        // schermi larghi le sta accanto la mappa della prova, sugli altri la mappa si apre sopra il registro (2.5.0).
        side = !mobile && !low && w >= 1180 ? (w >= 1500 ? 320 : 290) : 0,
        wide = Math.min(w - 80, 1180 + (side ? side + 14 : 0)),
        x = mobile ? 12 : Math.max(40, Math.round((w - wide) / 2)),
        y = tight ? 108 : mobile ? 196 : 236,
        cw = mobile ? w - 24 : wide,
        rows = mobile && !low ? Math.ceil(keys(!side).length / (run ? 5 : 4)) : 1,
        keyHeight = mobile ? 42 : 44,
        keysTop = h - (low ? 84 : mobile ? 118 : 110) - (rows - 1) * (keyHeight + 8),
        rect = { x, y, w: cw, h: Math.max(low ? 110 : 160, keysTop - y - (low ? 8 : 16)) },
        register = side ? { ...rect, w: cw - side - 14 } : { ...rect };

    // La figura del quesito (2.7.0): sotto la mappa sullo schermo largo, sopra il registro sugli altri, di fianco quando
    // lo schermo è basso.
    let picture = null,
        map = side ? { x: x + cw - side, y, w: side, h: rect.h } : null;
    if (figure) {
        const tall = side
                ? Math.min(Math.round(rect.h * 0.42), 250)
                : Math.min(Math.round(rect.h * (tight ? 0.3 : 0.38)), 220),
            beside = low ? Math.min(260, Math.round(cw * 0.34)) : 0;
        if (beside) register.w -= beside + 8;
        else if (!side) {
            register.y += tall + 8;
            register.h -= tall + 8;
        }
        if (side) {
            picture = { x: x + cw - side, y: y + rect.h - tall, w: side, h: tall };
            map = { ...map, h: rect.h - tall - 8 };
        } else if (beside) picture = { x: x + cw - beside, y, w: beside, h: rect.h };
        else picture = { x, y, w: cw, h: tall };
    }
    return {
        mobile,
        low,
        tight,
        beside: side > 0,
        rect,
        register,
        picture,
        // Senza posto di fianco la mappa si apre sopra il registro.
        map: map || { x: x + 6, y: y + 6, w: cw - 12, h: rect.h - 12 },
        keys: { x, y: keysTop, w: cw, h: keyHeight, rows, list: keys(!side) }
    };
}
