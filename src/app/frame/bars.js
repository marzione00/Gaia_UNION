/** The top and the bottom bar, on every page. */
import { AUTHOR, CREDIT, LICENCE } from '../../licenza.js';
import { cambiaLingua, inglese } from '../../lingua.js';
import { buttonKey, keyPlace } from '../../navigation/tasti.js';
import { color } from '../../renderer.js';
import { palette, caseLabel, theme } from '../../ui/toolkit.js';
import { atlas, renderer, siteSearch, ui } from '../core/context.js';
import { nav, navActive, navNote, sceneNames } from '../core/names.js';
import { state } from '../core/state.js';
import { fitText } from '../core/text.js';
import { backBar } from '../core/where.js';
import { backHint, backLabel, backName, goBack } from '../navigation/history.js';
import { toggleKeyGuide } from '../navigation/keys.js';
import { resumeButton } from '../navigation/resume.js';
import { entraFrontiera, goHome, route } from '../navigation/routes.js';
import { openSearch } from '../navigation/search.js';

/** The other language of the site (3.0.0), from every page, with the open view kept in the address. */
export const OTHER_LANGUAGE = inglese
    ? ['IT', 'Leggi il sito in italiano', 'VERSIONE ITALIANA']
    : ['EN', 'Read the site in English', 'ENGLISH VERSION'];

function languageButton(x, y, h) {
    ui.button('lingua', OTHER_LANGUAGE[0], x, y, 38, h, () => cambiaLingua(), { aria: OTHER_LANGUAGE[1] });
}

export function common() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850;
    ui.begin();
    // The keys (1.104.0): on wide screens used with a keyboard every button shows the key that runs it.
    ui.keys = !mobile && !state.touch;
    const place = keyPlace(state);
    ui.keyOf = id => buttonKey(place, id);
    renderer.rect(0, 0, w, mobile ? 98 : 82, color(theme.bg, 0.97));
    renderer.line([0, mobile ? 97.5 : 81.5], [w, mobile ? 97.5 : 81.5], color(theme.line, 0.9), 1);
    // The name of the site leads back to the entrance from every page (2.8.0).
    ui.text(
        'GAIA',
        26,
        12,
        mobile ? 'head' : 'number',
        ui.hover === 'home' || ui.focus === 'home' ? palette.cyan : palette.pale,
        {
            track: 4
        }
    );
    ui.buttons.push({
        id: 'home',
        label: 'GAIA: torna all’ingresso',
        x: 18,
        y: mobile ? 8 : 10,
        w: mobile ? Math.min(120, w - (w >= 350 ? 252 : 206)) : 176,
        h: mobile ? 50 : 68,
        action: goHome,
        disabled: false,
        key: ''
    });
    if (!mobile) ui.tag('BEYOND KNOWLEDGE', 28, 63, palette.lime);
    if (mobile) {
        ui.button('menu', 'MENU', w - 90, 16, 66, 35, () => (state.menu = !state.menu));
        ui.text(
            atlas?.sheet === 'welcome'
                ? 'INGRESSO'
                : nav.find(x => x[0] === state.scene)?.[1] || sceneNames[state.scene] || state.scene.toUpperCase(),
            28,
            69,
            'mini',
            palette.lime,
            { track: 1.1 }
        );
        ui.button('settings', '⚙', w - 136, 16, 38, 35, () => (state.settings = !state.settings));
        // The search of the whole site (1.92.0).
        ui.button('site-search', '', w - 182, 16, 38, 35, () => openSearch(), {
            active: !!siteSearch?.visible,
            aria: 'Cerca in tutto il sito'
        });
        lens(w - 163, 33.5, siteSearch?.visible ? color(theme.ink) : palette.pale);
        if (w >= 350) languageButton(w - 228, 16, 35);
    } else {
        // At the right, before the settings, the search of the whole site and «Riprendi» (1.92.0); under each entry of
        // the menu, on wide screens, a line with what the page holds.
        const sw = w >= 1100 ? 96 : 38,
            sx = w - 60 - 8 - 46 - sw;
        // Where the bar is short, the frontier leaves its place to the entries for the school (3.4.0): the entrance, the
        // map and the laboratories lead there too.
        const larga = 220 + nav.reduce((n, [, l]) => n + renderer.textWidth(caseLabel(l), 'mini') + 36, 0) <= sx;
        let x = 220;
        for (const [id, label] of nav) {
            if (id === 'frontiera' && !larga) continue;
            const ww = renderer.textWidth(caseLabel(label), 'mini') + 28,
                on = navActive(id);
            if (x + ww > sx - 8) break;
            ui.button('nav-' + id, label, x, 23, ww, 36, () => (id === 'frontiera' ? entraFrontiera() : route(id)), {
                active: on
            });
            const note = navNote(id);
            if (w >= 1000 && note && renderer.textWidth(note, 'micro') <= ww + 6)
                ui.text(note, x + ww / 2, 63, 'micro', on ? palette.lime : palette.dim, { align: 'center' });
            x += ww + 8;
        }
        // On a page the way back to the view it was opened from (1.104.2), the cruiser included (1.104.1), takes the
        // place of «Riprendi».
        if (backBar() && sx - 8 - (x + 8) >= 200) {
            const bw = Math.min(sx - 16 - x, 280);
            ui.button('back-page', backLabel(), sx - 8 - bw, 23, bw, 36, goBack, { active: true, aria: backHint() });
        } else if (atlas?.sheet !== 'welcome') resumeButton(x + 8, sx - 8);
        ui.button('site-search', w >= 1100 ? 'CERCA' : '', sx, 23, sw, 36, () => openSearch(), {
            active: !!siteSearch?.visible,
            aria: 'Cerca in tutto il sito (tasto / oppure Ctrl+K)'
        });
        lens(w >= 1100 ? sx + 17 : sx + sw / 2, 41, siteSearch?.visible ? color(theme.ink) : palette.pale);
        languageButton(w - 106, 23, 36);
        ui.button('settings', '⚙', w - 60, 23, 38, 36, () => (state.settings = !state.settings));
    }
    renderer.rect(0, h - 36, w, 36, color(theme.bg, 0.97));
    renderer.line([0, h - 35.5], [w, h - 35.5], color(theme.line, 0.9), 1);
    // Author and licence (1.61.1, src/licenza.js) at the right of the bar, in place of the name where the two
    // do not fit; a click opens the page «FONTI», whose first entry explains the licence.
    const lead = 'GAIA · Atlante scientifico',
        both = renderer.textWidth(lead, 'micro') + renderer.textWidth(CREDIT.long, 'micro') + 100 <= w,
        credit = both ? CREDIT.long : CREDIT.short,
        cw = renderer.textWidth(credit, 'micro'),
        cx = both ? w - 26 - cw : 26;
    if (both) ui.text(lead, 26, h - 26, 'micro', palette.dim);
    ui.text(credit, cx, h - 26, 'micro', ui.hover === 'credits' ? palette.pale : palette.dim);
    // The guide of the keys (1.104.0), in the middle of the bar, where a keyboard is used.
    const gw = 132,
        gx = w / 2 - gw / 2,
        keysButton = ui.keys && gx > (both ? 26 + renderer.textWidth(lead, 'micro') + 16 : 26) && gx + gw < cx - 16;
    if (keysButton) {
        ui.button('key-guide', 'TASTI', gx, h - 33, gw, 30, toggleKeyGuide, {
            active: !!state.keyGuide,
            aria: 'Guida dei tasti di questa vista (tasto H)'
        });
    }
    // Where the top bar has no room, the way back of the pages sits in the bottom bar, in the widest free stretch
    // between the texts of the bar and the button of the keys (1.104.3: on tablets it covered the credits).
    if (backBar() && !ui.buttons.some(b => b.id === 'back-page')) {
        const from = 26 + (both ? renderer.textWidth(lead, 'micro') : cw) + 16,
            to = both ? cx - 16 : w - 12;
        const gaps = (
                keysButton
                    ? [
                          [from, gx - 8],
                          [gx + gw + 8, to]
                      ]
                    : [[from, to]]
            ).sort((p, q) => q[1] - q[0] - (p[1] - p[0])),
            [g0, g1] = gaps[0],
            bw = Math.min(170, g1 - g0);
        if (bw >= 96) {
            ui.button(
                'back-page',
                fitText('← ' + backName(state.back.at(-1)), bw - 20, 'mini'),
                g1 - bw,
                h - 33,
                bw,
                30,
                goBack,
                { active: true, aria: backHint() }
            );
        }
    }
    if (ui.focus === 'credits')
        renderer.roundRect(cx - 8, h - 33, cw + 16, 30, 8, color('#000000', 0), color('#ffffff', 0.85), 0);
    ui.buttons.push({
        id: 'credits',
        label: `Autore e licenza: ${AUTHOR}, ${LICENCE.short}`,
        x: cx - 8,
        y: h - 36,
        w: cw + 16,
        h: 36,
        action: () => route('sources')
    });
}

/** A magnifying glass centred at (cx, cy), for the button of the search (1.92.0). */
function lens(cx, cy, c = palette.pale) {
    renderer.roundRect(cx - 7, cy - 7, 11, 11, 5.5, color('#000000', 0), c);
    renderer.line([cx + 2.5, cy + 2.5], [cx + 7, cy + 7], c, 2);
}
