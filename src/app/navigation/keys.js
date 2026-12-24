/** The guide of the keys and the keys that run a button. */
import { keyGuideLines, keyName, keyPlace, KEYS } from '../../navigation/tasti.js';
import { C } from '../../ui/toolkit.js';
import { renderer, ui } from '../core/context.js';
import { sayAfter } from '../core/messages.js';
import { state, store } from '../core/state.js';
import { wrapClipText } from '../core/text.js';

/** The guide of the keys (1.104.0), opened and closed by H, by ? and by the button TASTI of the bottom bar. */
export function toggleKeyGuide() {
    state.keyGuide = !state.keyGuide;
}

/** The first time the reader walks, flies the ship or commands the cruiser with a keyboard, the guide opens by itself. */
function keyGuideTick() {
    const place = keyPlace(state);
    if (place === state.keyPlace) return;
    state.keyPlace = place;
    const seen = store.data.preferences.keysSeen || [];
    if (ui.keys && ['piedi', 'volo', 'incrociatore'].includes(place) && !seen.includes(place)) {
        store.data.preferences.keysSeen = [...seen, place];
        store.save();
        // Where the guide would cover buttons of the view (screens about 1000 pixels wide, 1.104.3) a message
        // points to it instead of opening it.
        const L = guideLayout(),
            covers = ui.buttons.some(
                b =>
                    b.y > 84 &&
                    b.y < renderer.h - 40 &&
                    b.x < L.x + L.pw &&
                    b.x + b.w > L.x &&
                    b.y < L.y + L.ph &&
                    b.y + b.h > L.y
            );
        if (covers) sayAfter('H, o il pulsante TASTI in basso, apre l’elenco dei tasti di questa vista.');
        else state.keyGuide = true;
    }
}

/** Where the guide stands and what it lists: the keys of the place, then the global ones. */
function guideLayout() {
    const w = renderer.w,
        mobile = w < 850,
        G = keyGuideLines(keyPlace(state)),
        pw = Math.min(470, w - 32),
        x = mobile ? 16 : w - 24 - pw,
        y = mobile ? 106 : 96,
        col = x + 18 + (w < 600 ? 96 : 118);
    const capW = k => Math.max(20, renderer.textWidth(k, 'micro') + 10),
        lay = ([keys, what]) => {
            const tx = Math.max(col, x + 18 + keys.reduce((a, k) => a + capW(k) + 4, 0) + 6),
                n = Math.max(1, renderer.multilineCount(what, x + pw - 16 - tx, 'micro', 2));
            return { keys, what, tx, h: 7 + 19 * n };
        };
    const own = G.own.map(lay),
        all = G.all.map(lay),
        sum = list => list.reduce((a, r) => a + r.h, 0);
    return { G, x, y, pw, ph: 50 + sum(own) + 30 + sum(all) + 12, own, all };
}

/** The panel of the guide: the keys of the place where the reader is, then those valid everywhere. On narrow
 * screens a line can take two rows. */
export function keyGuideUI() {
    keyGuideTick();
    if (!state.keyGuide) return;
    const { G, x, y, pw, ph, own, all } = guideLayout();
    ui.panel(x, y, pw, ph, C.cyan, 0.97);
    ui.tag('Tasti · ' + G.title, x + 18, y + 14, C.lime);
    ui.button(
        'key-guide-close',
        'CHIUDI',
        x + pw - 16 - 104,
        y + 8,
        104,
        26,
        () => {
            state.keyGuide = false;
        },
        { small: true, key: ui.keys ? 'H' : '' }
    );
    ui.buttons.at(-1).label = 'Chiudi la guida dei tasti';
    let yy = y + 46;
    const line = r => {
        let kx = x + 18;
        for (const k of r.keys) kx += ui.keycap(k, kx, yy + 10) + 4;
        wrapClipText(r.what, r.tx, yy + 2, x + pw - 16 - r.tx, 'micro', C.pale, 2);
        yy += r.h;
    };
    own.forEach(line);
    ui.tag('Ovunque', x + 18, yy + 8, C.muted);
    yy += 30;
    all.forEach(line);
}

/** A key of the table of src/navigation/tasti.js runs its button, when the button is on screen and enabled. */
export function pressButtonKey(e) {
    const k = keyName(e);
    if (!k) return false;
    for (const [keys, , id] of KEYS[keyPlace(state)] || []) {
        if (!id || !keys.includes(k)) continue;
        const b = ui.buttons.find(x => x.id === id && !x.disabled);
        if (b) {
            ui.activate(b);
            return true;
        }
    }
    return false;
}
