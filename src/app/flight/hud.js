/** The panel and the buttons of the flight. */
import { color } from '../../renderer.js';
import { palette, theme } from '../../ui/toolkit.js';
import { axesOf, bearingOf, pointOf } from '../../worlds/compass.js';
import { METRE } from '../../worlds/explorer.js';
import { FLY, heightOver } from '../../worlds/flight.js';
import { SHIP_NAME } from '../../worlds/lander.js';
import { regionName } from '../../worlds/regioni.js';
import { renderer, ui, world } from '../core/context.js';
import { input } from '../core/input.js';
import { num } from '../core/numbers.js';
import { state } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { baseOf } from '../exploration/record.js';
import { PLANCIA_H, stickZone } from '../exploration/stick.js';
import { toggleChart } from './chart.js';
import { flightEnv, leaveFlight, requestLanding } from './flight.js';
import { flightScan } from './regions.js';

/** Lines of the panel of the flight: speed, height, heading and the region below, the throttle, the base. */
function pilotLines(mobile) {
    const F = state.flight.F,
        s = world.surface,
        env = flightEnv(s),
        one = v => Math.round(v).toLocaleString('it-IT'),
        v = F.speed,
        over = heightOver(F, env);
    const axes =
            state.compassAxes?.key === s.key
                ? state.compassAxes.axes
                : (state.compassAxes = { key: s.key, axes: axesOf(s) }).axes,
        deg = bearingOf(axes, Math.sin(F.h), Math.cos(F.h));
    const b = baseOf(),
        home = s.region ? s.fromBase(F.x, F.z) : Math.hypot(F.x - b[0], F.z - b[1]),
        km = (home / METRE / 1000).toFixed(1).replace('.', ',');
    const biome = s.field?.biomeAt?.(F.x, F.z)?.name || '',
        g = s.genome.gravity.toFixed(2).replace('.', ',');
    const flightState = state.flight.entry
        ? 'autopilot di rientro'
        : F.boost
          ? 'afterburner'
          : F.speed < FLY.slow
            ? 'in volo stazionario'
            : `motore ${Math.round(F.throttle * 100)} %`;
    // The air of the planet (1.98.0) and how much of the turn it gives at this speed.
    const M = env.model,
        air = !M.rho
            ? mobile
                ? 'senz’aria'
                : 'senz’aria, solo propulsori'
            : `aria ${num(M.rho, M.rho < 0.1 ? 3 : 2)} kg/m³${mobile ? '' : `, comandi aerodinamici ${Math.round((F.aero ?? 0) * 100)} %`}`;
    return {
        tag: `${SHIP_NAME} · ${state.flight.leaving ? 'verso l’orbita' : state.flight.entry ? 'rientro' : state.flight.travel ? 'viaggio rapido' : 'in volo'} · ${mobile ? regionName(state.region).replace('Regione della base', 'Base').replace('Regione', 'Reg.') : regionName(state.region)}${biome && !mobile ? ' · ' + biome : ''}`,
        speed: `${one(v)} m/s (${one(v * 3.6)} km/h) · quota ${one(over)} m · rotta ${Math.round(deg)}° ${pointOf(deg)}`,
        state: `${flightState[0].toUpperCase() + flightState.slice(1)} · gravità ${g} g · ${air} · base a ${km} km`,
        warn: state.flight.entry
            ? mobile
                ? 'Autopilot: un comando ti passa la nave.'
                : 'Rientro con l’autopilot: un comando di volo qualsiasi ti passa la nave.'
            : F.warn
              ? 'Terreno davanti: tira su il muso o rallenta.'
              : F.high
                ? 'Quota massima vicina: per salire oltre usa ORBIT.'
                : state.flight.wantLand
                  ? 'Preparo la zona di atterraggio.'
                  : state.flight.travel
                    ? `Preparo ${regionName(state.flight.travel.id).replace('Regione', 'la regione')}.`
                    : ''
    };
}

/** The attitude of the ship at the middle of the view: the horizon line turned with the bank and moved with the
 * pitch, the marks of the pitch every 10°, the nose. */
function attitude(cx, cy, F, scale = 1) {
    const r = 70 * scale,
        ppd = 2.2 * scale,
        c = Math.cos(-F.roll),
        sn = Math.sin(-F.roll),
        P = (u, v) => [cx + u * c - v * sn, cy + u * sn + v * c];
    for (let d = -30; d <= 30; d += 10) {
        const y = ((F.pitch * 180) / Math.PI - d) * ppd;
        if (Math.abs(y) > r) continue;
        const w = d ? r * 0.35 : r;
        renderer.line(P(-w, y), P(w, y), d ? color(theme.ink, 0.35) : palette.lime, d ? 1 : 1.6);
    }
    renderer.line([cx - 14, cy], [cx - 5, cy], palette.pale, 2);
    renderer.line([cx + 5, cy], [cx + 14, cy], palette.pale, 2);
    renderer.line([cx, cy - 3], [cx, cy + 3], palette.pale, 2);
}

/** The panel and the buttons of the flight (1.96.0). */
export function pilotHUD(mobile, tint) {
    const FL = state.flight;
    if (!FL) return;
    const F = FL.F,
        w = renderer.w,
        h = renderer.h,
        L = pilotLines(mobile),
        warn = !!L.warn && (F.warn || F.high);
    attitude(w / 2, h * (mobile ? 0.38 : 0.45), F, mobile ? 0.8 : 1);
    if (L.warn) {
        const tw = renderer.textWidth(L.warn, 'mini') + 28,
            x = w / 2 - tw / 2,
            y = mobile ? 150 : 118;
        ui.panel(x, y, tw, 34, warn ? palette.amber : tint, 0.9);
        ui.text(L.warn, x + 14, y + 9, 'mini', warn ? palette.amber : palette.pale);
    }
    const tune = d => () => {
        F.throttle = Math.max(0, Math.min(1, Math.round((F.throttle + d) * 4) / 4));
    };
    const B = (id, label, x, y, bw, bh, act, hint, o = {}) => {
        ui.button(id, label, x, y, bw, bh, act, { ...o, aria: hint });
    };
    if (!mobile) {
        const x = 35,
            hw = Math.min(560, w - 35 - 24),
            y = h - 126 - PLANCIA_H;
        ui.panel(x, y, hw, PLANCIA_H, tint, 0.86);
        ui.tag(L.tag, x + 18, y + 14, palette.lime);
        [
            L.speed,
            L.state,
            'A D e frecce, o trascina sulla vista, per virare e salire · W S motore · H guida dei tasti'
        ].forEach((t, i) =>
            wrapClipText(
                t,
                x + 18,
                y + 40 + i * 20,
                hw - 36,
                i === 2 ? 'micro' : 'mini',
                i === 2 ? palette.muted : palette.pale,
                1
            )
        );
        // The throttle as a bar, with the afterburner in amber.
        const bx = x + 18,
            by = y + 106,
            bw = hw - 36;
        renderer.rect(bx, by, bw, 5, color(theme.ink, 0.25));
        renderer.rect(bx, by, bw * F.throttle, 5, F.boost ? palette.amber : palette.lime);
        const c4 = (hw - 32 - 18) / 4,
            at = i => x + 16 + i * (c4 + 6),
            r1 = y + 122,
            r2 = y + 162;
        B(
            'fly-land',
            'LAND',
            at(0),
            r1,
            c4,
            34,
            requestLanding,
            'Atterra nel punto adatto più vicino davanti alla nave',
            { active: true }
        );
        B(
            'fly-orbit',
            'ORBIT',
            at(1),
            r1,
            c4,
            34,
            leaveFlight,
            'Sali con l’afterburner e lascia il pianeta per l’orbita',
            { active: FL.leaving }
        );
        B(
            'fly-scan',
            'SCANNER',
            at(2),
            r1,
            c4,
            34,
            flightScan,
            'Scanner di bordo: siti e luoghi rari fino all’orizzonte'
        );
        B('fly-chart', 'MAP', at(3), r1, c4, 34, toggleChart, 'Carta del pianeta: regioni sorvolate e viaggio rapido', {
            active: !!state.chart
        });
        B(
            'fly-camera',
            state.chaseFar ? 'NEAR CAMERA' : 'FAR CAMERA',
            x + hw - 16 - 132,
            y + 10,
            132,
            26,
            () => {
                state.chaseFar = !state.chaseFar;
            },
            'Camera più vicina o più lontana dalla nave'
        );
        B('fly-slow', 'MOTORE −', at(0), r2, c4, 34, tune(-0.25), 'Riduci il motore di un quarto');
        B('fly-fast', 'MOTORE +', at(1), r2, c4, 34, tune(0.25), 'Aumenta il motore di un quarto');
        B('fly-boost', 'AFTERBURNER', at(2), r2, c4, 34, () => {}, 'Tieni premuto per l’afterburner', {
            active: state.boostHeld != null || F.boost
        });
        B('fly-brake', 'BRAKE', at(3), r2, c4, 34, () => {}, 'Tieni premuto per frenare fino al volo stazionario', {
            active: state.brakeHeld != null
        });
    } else {
        const y = 196;
        ui.panel(18, y, w - 36, 74, tint, 0.84);
        ui.tag(L.tag, 36, y + 14, palette.lime);
        wrapClipText(L.speed, 36, y + 32, w - 72, 'micro', palette.pale, 1);
        wrapClipText(L.state, 36, y + 51, w - 72, 'micro', palette.muted, 1);
        const sw = (w - 36 - 12) / 4;
        B(
            'fly-land',
            'LAND',
            18,
            y + 80,
            sw,
            34,
            requestLanding,
            'Atterra nel punto adatto più vicino davanti alla nave',
            { active: true }
        );
        B(
            'fly-orbit',
            'ORBIT',
            22 + sw,
            y + 80,
            sw,
            34,
            leaveFlight,
            'Sali con l’afterburner e lascia il pianeta per l’orbita',
            { active: FL.leaving }
        );
        B(
            'fly-scan',
            'SCANNER',
            26 + 2 * sw,
            y + 80,
            sw,
            34,
            flightScan,
            'Scanner di bordo: siti e luoghi rari fino all’orizzonte'
        );
        B(
            'fly-chart',
            'MAP',
            30 + 3 * sw,
            y + 80,
            sw,
            34,
            toggleChart,
            'Carta del pianeta: regioni sorvolate e viaggio rapido',
            { active: !!state.chart }
        );
        B(
            'fly-camera',
            state.chaseFar ? 'NEAR' : 'FAR',
            w - 18 - 16 - 84,
            y + 8,
            84,
            26,
            () => {
                state.chaseFar = !state.chaseFar;
            },
            'Camera più vicina o più lontana dalla nave'
        );
        const bx = w - 134,
            sy = h - 130,
            ry = sy - 50,
            ty = ry - 44;
        B('fly-slow', '−', bx, ty, 56, 36, tune(-0.25), 'Riduci il motore di un quarto');
        B('fly-fast', '+', bx + 60, ty, 56, 36, tune(0.25), 'Aumenta il motore di un quarto');
        B('fly-boost', 'AFTERBURNER', bx, ry, 116, 44, () => {}, 'Tieni premuto per l’afterburner', {
            active: state.boostHeld != null || F.boost
        });
        B('fly-brake', 'BRAKE', bx, sy, 116, 36, () => {}, 'Tieni premuto per frenare fino al volo stazionario', {
            active: state.brakeHeld != null
        });
        renderer.rect(bx, ty - 12, 116, 5, color(theme.ink, 0.25));
        renderer.rect(bx, ty - 12, 116 * F.throttle, 5, F.boost ? palette.amber : palette.lime);
    }
    const z = stickZone();
    if (z) {
        renderer.roundRect(z.x - z.r, z.y - z.r, 2 * z.r, 2 * z.r, z.r, color(theme.bg, 0.55), color(theme.line, 1));
        const v = input.stick?.v || [0, 0];
        renderer.roundRect(
            z.x + v[0] * z.r * 0.6 - 24,
            z.y + v[1] * z.r * 0.6 - 24,
            48,
            48,
            24,
            input.stick ? palette.cyan : color(theme.raised, 0.95),
            color(theme.line, 1)
        );
    }
}
