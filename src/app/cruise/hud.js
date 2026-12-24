/** The view of the cruiser. */
import { color } from '../../renderer.js';
import { CRUISE } from '../../scene/cruise.js';
import { palette, theme } from '../../ui/toolkit.js';
import { renderer, ui, world } from '../core/context.js';
import { input } from '../core/input.js';
import { CRUISE_PH, CRUISER_NAME } from '../core/names.js';
import { num } from '../core/numbers.js';
import { state } from '../core/state.js';
import { wrapClipText } from '../core/text.js';
import { selected } from '../core/units.js';
import { moored } from '../core/where.js';
import { stickZone } from '../exploration/stick.js';
import { titleFade, titleShade } from '../frame/shades.js';
import { levelTrail, title } from '../frame/title.js';
import {
    cruiseTarget,
    cruiseToOrbit,
    nextTarget,
    orbitNear,
    stopCruise,
    targetKey,
    toggleAutopilot,
    toggleCruiseDrive
} from './cruise.js';
import { dockUI } from './dock-ui.js';
import { attracca, dockable, dockKind } from './dock.js';

/** The view of the cruiser: marks on the star, the planets and the stations in view (the target ringed, with an
 * arrow at the edge when it is out of view), and the panel with the drive, the target and the controls. */
export function cruiseUI(mobile, system, tint) {
    const CR = state.cruise,
        K = CR.C,
        w = renderer.w,
        h = renderer.h,
        list = world.cruiseTargets || [],
        G = cruiseTarget(),
        D = CR.dock;
    CR.marks = [];
    // The title stays legible over a bright star or planet.
    titleShade();
    titleFade();
    if (moored()) {
        dockUI(mobile, tint, D);
        return;
    }
    title(
        levelTrail(selected(), [['CRUISER', null]]),
        `${CRUISER_NAME} nel sistema ${system.name}`,
        mobile ? '' : 'Trascina sulla vista per virare e salire; Esc torna alla vista del sistema.'
    );
    const dist = t => Math.hypot(...t.position.map((v, i) => v - K.p[i]));
    const shown = [...list].sort((a, b) => dist(a) - dist(b)).slice(0, mobile ? 5 : 9),
        labels = [];
    if (G) {
        if (shown.includes(G)) shown.splice(shown.indexOf(G), 1);
        shown.unshift(G);
    }
    for (const t of shown) {
        const xy = world.proj?.(t.position),
            on = targetKey(t) === CR.target,
            colorOf = t.kind === 'stazione' ? palette.cyan : t.kind === 'stella' ? palette.amber : palette.lime;
        if (!xy || xy[2] <= 0 || xy[0] < 8 || xy[0] > w - 8 || xy[1] < 80 || xy[1] > h - 60) {
            // The target out of view: an arrow at the edge of the view pointing to it, clear of the panels.
            if (on && xy) {
                const top = mobile ? 330 : 110,
                    bottom = mobile ? h - 250 : h - 84 - CRUISE_PH,
                    cx = w / 2,
                    cy = (top + bottom) / 2,
                    back = xy[2] <= 0 ? -1 : 1,
                    dx = (xy[0] - cx) * back,
                    dy = (xy[1] - cy) * back,
                    k = Math.min(
                        (w / 2 - 40) / Math.max(1e-6, Math.abs(dx)),
                        (bottom - top) / 2 / Math.max(1e-6, Math.abs(dy))
                    ),
                    ax = cx + dx * k,
                    ay = cy + dy * k,
                    l = Math.hypot(dx, dy) || 1,
                    fx = dx / l,
                    fy = dy / l;
                renderer.poly(
                    [
                        [ax + fx * 14, ay + fy * 14],
                        [ax - fx * 8 + fy * 9, ay - fy * 8 - fx * 9],
                        [ax - fx * 8 - fy * 9, ay - fy * 8 + fx * 9]
                    ],
                    colorOf
                );
            }
            continue;
        }
        const r = on ? 18 : 12;
        renderer.roundRect(xy[0] - r, xy[1] - r, 2 * r, 2 * r, on ? 4 : r, color('#000000', 0), colorOf, on ? 2 : 1);
        // A label over the label of a nearer mark is left out (1.102.0): a far port can lie behind a near one.
        const label = `${t.name} · ${num(dist(t), 1)}`,
            tw = renderer.textWidth(label, 'micro') + 14,
            box = [xy[0] - tw / 2, xy[1] + r + 4, tw, 20],
            free = !labels.some(
                b => box[0] < b[0] + b[2] && b[0] < box[0] + box[2] && box[1] < b[1] + b[3] && b[1] < box[1] + box[3]
            );
        if ((on || !mobile) && (on || free)) {
            labels.push(box);
            renderer.roundRect(box[0], box[1], tw, 20, 10, color(theme.bg, 0.78));
            ui.text(label, xy[0] - tw / 2 + 7, xy[1] + r + 7, 'micro', on ? palette.pale : palette.muted);
        }
        CR.marks.push({ x: xy[0], y: xy[1], r: Math.max(22, r + 8), key: targetKey(t) });
    }
    const drive = D
            ? D.phase === 'partenza'
                ? 'undocking'
                : D.phase === 'accosto'
                  ? 'docking, alongside'
                  : 'docking, approach'
            : K.drive === 'crociera'
              ? 'cruise'
              : K.drive === 'carica'
                ? `cruise charging, ${num(Math.max(0, CRUISE.charge - K.charge), 1)} s`
                : K.boost
                  ? 'impulse + afterburner'
                  : 'impulse',
        near = orbitNear();
    const speed = `Velocità ${num(K.speed, 2)} unità/s · motore ${Math.round(K.throttle * 100)} %${CR.auto ? ' · autopilot' : ''}`;
    const aim = G
        ? `Target: ${G.name}, ${G.kind}, a ${num(dist(G), 1)} unità · ${K.speed > 0.02 ? 'arrivo in circa ' + Math.round(dist(G) / Math.max(K.speed, 0.02)) + ' s' : 'fermo'}`
        : 'Nessun target: TARGET sceglie il più vicino, o tocca un segno nella vista.';
    const tune = d => () => {
        K.throttle = Math.max(0, Math.min(1, Math.round((K.throttle + d) * 4) / 4));
    };
    const B = (id, label, x, y, bw, bh, act, hint, o = {}) => {
        ui.button(id, label, x, y, bw, bh, act, { ...o, aria: hint });
    };
    // The fourth command (1.101.0): ATTRACCA when the target is a station, or a station is within reach and the
    // target is not a planet; else IN ORBITA near a planet with units; else ATTRACCA, waiting for a station.
    const dk = dockable(),
        orbit = near && !dockKind(G) && !(dk && G?.kind !== 'pianeta'),
        fourth = (label, x, y, bw) =>
            orbit
                ? B('cruise-orbit', label[0], x, y, bw, 34, cruiseToOrbit, `Entra nell’orbita di ${near.name}`, {
                      active: true
                  })
                : B(
                      'cruise-dock',
                      label[1],
                      x,
                      y,
                      bw,
                      34,
                      attracca,
                      dk
                          ? `Attracca a ${dk.name}`
                          : dockKind(G)
                            ? `Vola a ${G.name} e attracca`
                            : 'Scegli prima una stazione o un porto come target',
                      { active: !!dk, disabled: !!D || (!dk && !dockKind(G)) }
                  );
    if (!mobile) {
        const x = 35,
            hw = Math.min(560, w - 35 - 24),
            y = h - 60 - CRUISE_PH;
        ui.panel(x, y, hw, CRUISE_PH, tint, 0.86);
        ui.tag(`${CRUISER_NAME} · ${drive}`, x + 18, y + 14, palette.lime);
        B('cruise-exit', 'EXIT', x + hw - 16 - 84, y + 8, 84, 26, stopCruise, 'Torna alla vista del sistema');
        [
            speed,
            aim,
            'A D e frecce, o trascina sulla vista, per virare e salire · W S motore · H guida dei tasti'
        ].forEach((t, i) =>
            wrapClipText(
                t,
                x + 18,
                y + 40 + i * 20,
                hw - 36,
                i === 2 ? 'micro' : 'mini',
                i === 2 ? palette.muted : palette.pale,
                i === 2 ? 2 : 1
            )
        );
        const bx = x + 18,
            by = y + 122,
            bw = hw - 36;
        renderer.rect(bx, by, bw, 5, color(theme.ink, 0.25));
        renderer.rect(
            bx,
            by,
            bw * Math.min(1, K.speed / CRUISE.cruise),
            5,
            K.drive === 'impulso' ? palette.lime : palette.cyan
        );
        const c4 = (hw - 32 - 18) / 4,
            at = i => x + 16 + i * (c4 + 6),
            r1 = y + 134,
            r2 = y + 176;
        B('cruise-drive', 'CRUISE', at(0), r1, c4, 34, toggleCruiseDrive, 'Cruise per i tratti lunghi', {
            active: K.drive !== 'impulso',
            disabled: !!D
        });
        B('cruise-auto', 'AUTOPILOT', at(1), r1, c4, 34, toggleAutopilot, 'Autopilot verso il target', {
            active: CR.auto,
            disabled: !G || !!D
        });
        B('cruise-target', 'TARGET', at(2), r1, c4, 34, nextTarget, 'Il target seguente, dal più vicino', {
            disabled: !!D
        });
        fourth(['ORBIT', 'DOCK'], at(3), r1, c4);
        B('cruise-slow', 'MOTORE −', at(0), r2, c4, 34, tune(-0.25), 'Riduci il motore di un quarto');
        B('cruise-fast', 'MOTORE +', at(1), r2, c4, 34, tune(0.25), 'Aumenta il motore di un quarto');
        B('fly-boost', 'AFTERBURNER', at(2), r2, c4, 34, () => {}, 'Tieni premuto per l’afterburner', {
            active: state.boostHeld != null || K.boost
        });
        B('fly-brake', 'BRAKE', at(3), r2, c4, 34, () => {}, 'Tieni premuto per frenare', {
            active: state.brakeHeld != null
        });
    } else {
        const y = 196;
        ui.panel(18, y, w - 36, 74, tint, 0.84);
        ui.tag(
            `${CRUISER_NAME} · ${drive.replace('impulse + afterburner', 'afterburner').replace('docking, ', '')}`,
            36,
            y + 14,
            palette.lime
        );
        B('cruise-exit', 'EXIT', w - 18 - 12 - 58, y + 8, 58, 24, stopCruise, 'Torna alla vista del sistema');
        wrapClipText(speed, 36, y + 32, w - 72, 'micro', palette.pale, 1);
        wrapClipText(
            G ? `${G.name} · ${num(dist(G), 1)} unità` : 'Nessun target',
            36,
            y + 51,
            w - 72,
            'micro',
            palette.muted,
            1
        );
        const sw = (w - 36 - 12) / 4;
        B('cruise-drive', 'CRUISE', 18, y + 80, sw, 34, toggleCruiseDrive, 'Cruise per i tratti lunghi', {
            active: K.drive !== 'impulso',
            disabled: !!D
        });
        B('cruise-auto', 'AUTO', 22 + sw, y + 80, sw, 34, toggleAutopilot, 'Autopilot verso il target', {
            active: CR.auto,
            disabled: !G || !!D
        });
        B('cruise-target', 'TARGET', 26 + 2 * sw, y + 80, sw, 34, nextTarget, 'Il target seguente, dal più vicino', {
            disabled: !!D
        });
        fourth(['ORBIT', 'DOCK'], 30 + 3 * sw, y + 80, sw);
        const bx = w - 134,
            sy = h - 130,
            ry = sy - 50,
            ty = ry - 44;
        B('cruise-slow', '−', bx, ty, 56, 36, tune(-0.25), 'Riduci il motore di un quarto');
        B('cruise-fast', '+', bx + 60, ty, 56, 36, tune(0.25), 'Aumenta il motore di un quarto');
        B('fly-boost', 'AFTERBURNER', bx, ry, 116, 44, () => {}, 'Tieni premuto per l’afterburner', {
            active: state.boostHeld != null || K.boost
        });
        B('fly-brake', 'BRAKE', bx, sy, 116, 36, () => {}, 'Tieni premuto per frenare', {
            active: state.brakeHeld != null
        });
        renderer.rect(bx, ty - 12, 116, 5, color(theme.ink, 0.25));
        renderer.rect(bx, ty - 12, 116 * K.throttle, 5, K.boost ? palette.amber : palette.lime);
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
