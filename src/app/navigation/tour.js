/** The first visit: the choice of a profile, then the steps of the guided tour. */
import { PROFILES, TOURS, tourTarget } from '../../navigation/visita.js';
import { clamp, color } from '../../renderer.js';
import { C } from '../../ui/toolkit.js';
import { atlas, renderer, siteSearch, ui } from '../core/context.js';
import { signatures } from '../core/input.js';
import { state, store } from '../core/state.js';
import { wrapClipText } from '../core/text.js';

/** The first visit (1.93.0, src/navigation/visita.js): the choice of a profile, then three steps that frame the
 * controls of the bar at the top. It starts from the welcome of the map, from the settings, from the menu of the
 * phones or from the search; Esc closes it, the arrows move between the steps. */
export function openTour(profile = null) {
    state.menu = false;
    state.settings = false;
    siteSearch?.hide();
    atlas?.close?.();
    state.tour = { profile, step: 0 };
    if (profile) {
        store.data.preferences.profile = profile;
        store.save();
    }
    signatures.buttons = '';
}

export function endTour() {
    state.tour = null;
    store.data.preferences.tourDone = true;
    store.save();
    signatures.buttons = '';
}

export function tourStep(d) {
    const T0 = state.tour,
        list = T0?.profile ? TOURS[T0.profile] : null;
    if (!list) return;
    const k = T0.step + d;
    if (k >= list.length) endTour();
    else if (k >= 0) {
        T0.step = k;
        signatures.buttons = '';
    }
}

export function tourText() {
    const T0 = state.tour;
    if (!T0) return '';
    if (!T0.profile) return 'Prima visita guidata, in tre passi. Scegli: ' + Object.values(PROFILES).join(', ') + '.';
    const s = TOURS[T0.profile][T0.step];
    return `Prima visita, ${PROFILES[T0.profile]}, passo ${T0.step + 1} di 3. ${s.title}. ${s.text}`;
}

export function tourUI() {
    const T0 = state.tour;
    if (!T0) return;
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        shade = color('#020c14', 0.66),
        bw = Math.min(460, w - 32);
    if (!T0.profile) {
        ui.buttons = [];
        renderer.rect(0, 0, w, h, shade);
        const bh = 236,
            bx = (w - bw) / 2,
            by = Math.max(110, (h - bh) / 2);
        ui.panel(bx, by, bw, bh, C.lime, 1);
        ui.tag('Prima visita guidata', bx + 18, by + 18, C.lime);
        wrapClipText('Tre passi per conoscere GAIA. Chi sei?', bx + 18, by + 44, bw - 36, 'sub', C.pale, 2);
        const pw = (bw - 36 - 16) / 3;
        Object.entries(PROFILES).forEach(([k, name], i) =>
            ui.button('tour-' + k, name.toUpperCase(), bx + 18 + i * (pw + 8), by + 112, pw, 44, () => openTour(k), {
                active: i === 0
            })
        );
        wrapClipText(
            'La scelta resta nel diario di questo dispositivo; la visita si riapre dalle impostazioni o dal menu.',
            bx + 18,
            by + 168,
            bw - 36,
            'micro',
            C.muted,
            2
        );
        ui.button('tour-close', 'CHIUDI', bx + bw - 118, by + bh - 50, 100, 36, endTour, { small: true });
        return;
    }
    const list = TOURS[T0.profile],
        s = list[T0.step],
        last = T0.step === list.length - 1,
        b = ui.buttons.find(x => x.id === tourTarget(s, mobile));
    ui.buttons = [];
    if (b) {
        const p = 6,
            x0 = b.x - p,
            y0 = b.y - p,
            x1 = b.x + b.w + p,
            y1 = b.y + b.h + p;
        renderer.rect(0, 0, w, Math.max(0, y0), shade);
        renderer.rect(0, y1, w, Math.max(0, h - y1), shade);
        renderer.rect(0, y0, Math.max(0, x0), y1 - y0, shade);
        renderer.rect(x1, y0, Math.max(0, w - x1), y1 - y0, shade);
        const ring = renderer.roundPoints(x0, y0, x1 - x0, y1 - y0, 12);
        renderer.polyline([...ring, ring[0]], C.lime, 3, 6);
    } else renderer.rect(0, 0, w, h, shade);
    const style = mobile ? 'mini' : 'body',
        lh = mobile ? 22 : 25,
        rows = Math.min(8, renderer.multilineCount(s.text, bw - 36, style)),
        bh = 132 + rows * lh,
        bx = b ? clamp(b.x + b.w / 2 - bw / 2, 16, w - bw - 16) : (w - bw) / 2,
        by = b ? Math.min(b.y + b.h + 18, h - bh - 46) : (h - bh) / 2;
    ui.panel(bx, by, bw, bh, C.lime, 1);
    ui.tag(
        mobile
            ? `Passo ${T0.step + 1} di ${list.length} · ${PROFILES[T0.profile]}`
            : `Prima visita · ${PROFILES[T0.profile]} · passo ${T0.step + 1} di ${list.length}`,
        bx + 18,
        by + 16,
        C.lime
    );
    wrapClipText(s.title, bx + 18, by + 40, bw - 36, 'sub', C.amber, 1);
    ui.wrap(s.text, bx + 18, by + 74, bw - 36, C.pale, lh, rows, style);
    const qw = (bw - 36 - 16) / 3,
        qy = by + bh - 50;
    ui.button('tour-close', 'CHIUDI', bx + 18, qy, qw, 36, endTour, { small: true });
    ui.button('tour-prev', 'INDIETRO', bx + 26 + qw, qy, qw, 36, () => tourStep(-1), {
        small: true,
        disabled: T0.step === 0
    });
    ui.button('tour-next', last ? 'FINE' : 'AVANTI', bx + 34 + 2 * qw, qy, qw, 36, () => tourStep(1), {
        active: true,
        small: true
    });
}
