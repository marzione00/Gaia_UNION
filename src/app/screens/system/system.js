/** A system: the list of its units, the news and what a click on the scene does. */
import { planetProfile } from '../../../scene/assets.js';
import { unitPlace } from '../../../scene/systems.js';
import { followFrame } from '../../../scene/world/follow.js';
import { palette } from '../../../ui/toolkit.js';
import { atlas, catalogue, renderer, ui, world } from '../../core/context.js';
import { input } from '../../core/input.js';
import { say } from '../../core/messages.js';
import { CRUISER_NAME } from '../../core/names.js';
import { state } from '../../core/state.js';
import { wrapClipText } from '../../core/text.js';
import { coverage, sectorColors, selected, selectIndex } from '../../core/units.js';
import { startCruise } from '../../cruise/cruise.js';
import { cruiseUI } from '../../cruise/hud.js';
import { titleFade } from '../../frame/shades.js';
import { levelTrail, title } from '../../frame/title.js';
import { changeZoom } from '../../navigation/levels.js';
import { enterPlanet, openCourse, openCraft, route, startFollow, stopFollow } from '../../navigation/routes.js';
import { outpostOf } from '../outpost.js';
import { followPanel } from './follow.js';
import { craftMarkers, planetBadges } from './markers.js';

function systemPanel(system) {
    const mobile = renderer.w < 850;
    return mobile ? null : { x: 32, y: 300, w: 268, h: 64 + system.planets.length * 44 };
}

/** The card of the chosen unit, or of a planet without units. */
function drawUnitCard({ mobile, w, short, h, tint, observed, place, m, system }) {
    const px = mobile ? 18 : w - 337,
        pw = mobile ? w - 36 : 304,
        ph = mobile ? (short ? 176 : 222) : 365,
        py = mobile ? h - ph - 100 : 245;
    ui.panel(px, py, pw, ph, tint, 0.8);
    ui.tag(observed ? 'PIANETA DI CONTORNO' : 'UNITÀ ' + place.position + ' DI ' + place.count, px + 18, py + 19, tint);
    wrapClipText(observed ? observed.profile.name : m.title, px + 18, py + 50, pw - 36, 'sub', palette.pale, 2);
    wrapClipText(
        observed ? 'NESSUNA UNITÀ' : planetProfile(state.selected).name + ' · ' + coverage(m),
        px + 18,
        py + 100,
        pw - 36,
        'micro',
        palette.lime,
        1
    );
    if (!mobile)
        wrapClipText(
            observed ? 'Un pianeta del sistema senza unità di studio.' : m.description,
            px + 18,
            py + 130,
            pw - 36,
            'body',
            palette.muted,
            5
        );
    else if (!short)
        wrapClipText(
            observed ? 'Pianeta senza unità di studio.' : m.description,
            px + 18,
            py + 124,
            pw - 36,
            'mini',
            palette.muted,
            2
        );
    const bw = (pw - 38) / 2;
    ui.button('orbit-unit', 'PIANETA 3D', px + 16, py + ph - 56, bw, 40, () => enterPlanet(), {
        disabled: !!observed || world.cameraProgress < 1
    });
    ui.button('system-open-unit', 'APRI L’UNITÀ', px + 22 + bw, py + ph - 56, bw, 40, () => openCourse(m.id), {
        active: !observed,
        disabled: !!observed
    });
    // The planet of the unit can be followed too (1.58.0).
    const body = system.bodies.find(b => b.index === state.selected);
    if (body && !observed) {
        ui.button(
            'system-follow-planet',
            'SEGUI',
            px + pw - 16 - 70,
            py + 12,
            70,
            28,
            () => startFollow({ kind: 'planet', slot: body.slot }),
            {
                disabled: world.cameraProgress < 1,
                aria: 'Segui il pianeta da vicino, con i numeri della sua orbita'
            }
        );
    }
}

/** The units of the area on wide screens; on phones the outpost and the catalogue only. */
function drawUnitList({ list, tint, system, outpost, built, w }) {
    if (list) {
        ui.panel(list.x, list.y, list.w, list.h, tint, 0.48);
        ui.tag('UNITÀ DELL’AREA', list.x + 18, list.y + 19, tint);
        system.planets.forEach((index, i) => {
            const unit = catalogue.modules[index];
            ui.button(
                'system-planet-' + index,
                i + 1 + '. ' + unit.title,
                list.x + 17,
                list.y + 46 + i * 44,
                list.w - 34,
                36,
                () => {
                    selectIndex(index);
                    state.observedBody = null;
                },
                { active: state.selected === index, disabled: world.cameraProgress < 1 }
            );
        });
        outpost(list.x, list.y + list.h + 12, list.w, built ? 'AVAMPOSTO DI RICERCA' : 'CANTIERE DELL’AVAMPOSTO');
        // The 3D catalogue of the stations and ships of the area (1.51.0).
        ui.button('system-craft', 'CATALOGO DEI MODELLI', list.x, list.y + list.h + 58, list.w, 38, () => openCraft(), {
            aria: 'Apri il catalogo 3D delle stazioni e delle navi del sistema'
        });
    } else if (!state.follow) {
        outpost(w - 18 - 104, 239, 104, built ? 'AVAMPOSTO' : 'CANTIERE');
        const n = system.planets.length,
            bw2 = (w - 36 - 112 - (n - 1) * 4) / n;
        system.planets.forEach((index, i) =>
            ui.button(
                'system-planet-' + index,
                String(i + 1),
                18 + i * (bw2 + 4),
                239,
                bw2,
                32,
                () => {
                    selectIndex(index);
                    input.touched = { type: 'planet', index };
                },
                { active: state.selected === index, disabled: world.cameraProgress < 1 }
            )
        );
    }
}

export function systemUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        system = world.systems[state.system],
        m = selected(),
        observed = state.observedBody === null ? null : system.bodies[state.observedBody],
        place = unitPlace(state.selected),
        tint = sectorColors[system.sector];
    // The cruiser (1.100.0) takes the whole view: its marks and its panel, nothing else.
    if (state.cruise) {
        cruiseUI(mobile, system, tint);
        return;
    }
    if (world.cameraProgress === 1) {
        planetBadges(system);
        craftMarkers();
    }
    if (!(mobile && h < 700 && state.follow)) titleFade();
    // Short phones drop the subtitle and the description, and the unit panel stays above the bottom buttons.
    const short = mobile && h < 700;
    if (!(short && state.follow))
        title(
            levelTrail(m, [], false),
            system.name,
            short || (mobile && state.follow)
                ? ''
                : mobile
                  ? system.planets.length + (w < 360 ? ' unità.' : ' unità · orbite alle distanze fisiche.')
                  : system.planets.length +
                    ' unità di ' +
                    system.discipline.toLowerCase() +
                    ', numerate in ordine di studio. Le orbite seguono la distanza fisica dalla stella; gli altri pianeti sono di contorno.'
        );
    // «Che cosa succede» (1.58.0) takes the place of the unit card while the camera follows an object.
    const F = state.follow ? world.followed : null;
    if (state.follow && !F) {
        stopFollow();
        say('L’oggetto seguito ha lasciato la scena.');
    }
    if (F) followPanel(F, tint);
    else {
        drawUnitCard({ mobile, w, short, h, tint, observed, place, m, system });
    }
    const list = systemPanel(system);
    // The research outpost of the area: built with its first completed expedition (src/navigation/outposts.js).
    const built = outpostOf(state.system).built,
        outpost = (x, y, bw3, label) => {
            ui.button('system-outpost', label, x, y, bw3, mobile ? 32 : 38, () => route('outpost'), {
                active: built,
                aria: built
                    ? 'Entra nell’avamposto di ricerca dell’area'
                    : 'Apri il cantiere dell’avamposto: si costruisce con la prima spedizione completata nell’area'
            });
        };
    drawUnitList({ list, tint, system, outpost, built, w });
    ui.button(
        'back-galaxy',
        mobile && w < 360 ? 'MAPPA' : 'TORNA ALLA MAPPA',
        mobile ? 18 : 35,
        h - 88,
        mobile ? Math.min(180, w - 154 - 26) : 220,
        39,
        () => route('galaxy')
    );
    // The cruiser of the explorer (1.100.0): on wide screens beside the way back to the map, on phones on the unit panel.
    if (!mobile)
        ui.button('cruise', `FLY ${CRUISER_NAME}`, 263, h - 88, 220, 39, startCruise, {
            disabled: world.cameraProgress < 1 || !!state.follow
        });
    else if (!state.follow)
        ui.button(
            'cruise',
            'CRUISER',
            w - 18 - 16 - 70 - 8 - 112,
            h - (short ? 176 : 222) - 100 + 12,
            112,
            28,
            startCruise,
            { disabled: world.cameraProgress < 1 }
        );
    ui.buttons.at(-1).label = `Pilota l’incrociatore ${CRUISER_NAME} nel sistema`;
    // The zoom keeps clear of FLY VIATOR on screens about 1000 pixels wide (1.104.3).
    const zx = Math.max(w / 2 - 66, 263 + 220 + 12);
    ui.button('system-zoom-in', '+', mobile ? w - 154 : zx, h - 77, 34, 30, () => changeZoom(0.86));
    ui.button('system-zoom-out', '−', mobile ? w - 112 : zx + 40, h - 77, 34, 30, () => changeZoom(1 / 0.86));
    if (!mobile)
        ui.button('system-reset', 'CENTRA', zx + 80, h - 77, 80, 30, () => {
            stopFollow();
            state.yaw = 0;
            state.pitch = 0.48;
            state.distance = 34;
        });
    else {
        ui.button('system-craft', 'NAVI', w - 70, h - 77, 52, 30, () => openCraft(), {
            aria: 'Apri il catalogo 3D delle stazioni e delle navi del sistema'
        });
    }
    if (!F) newsTicker();
}

/** Room for the news of the system under the unit panel on desktop, up to 200 px high; none when the
 * window leaves less than 90 px. */
function tickerBox() {
    const w = renderer.w,
        h = Math.min(200, renderer.h - 115 - 622);
    return w >= 850 && h >= 90 ? { x: w - 337, y: 622, w: 304, h } : null;
}

/** «Cronaca del sistema»: the last events of the economy of the open system (src/craft/economy.js), newest
 * first, with how long ago they happened. */
function newsTicker() {
    const box = tickerBox(),
        life = world.craft?.system === state.system ? world.craft.life : null;
    if (!box || !life || world.cameraProgress < 1) return;
    ui.panel(box.x, box.y, box.w, box.h, palette.amber, 0.62);
    const head = life.helpers ? `CRONACA DEL SISTEMA · ${life.helpers} DRONI LIBERATI` : 'CRONACA DEL SISTEMA';
    ui.tag(
        renderer.textWidth(head, 'micro', 0.7) > box.w - 36 ? `CRONACA · ${life.helpers} DRONI LIBERATI` : head,
        box.x + 18,
        box.y + 16,
        palette.amber
    );
    if (!life.news.length) {
        ui.wrap(
            'Ancora nessun evento: le stazioni avviano la produzione.',
            box.x + 18,
            box.y + 42,
            box.w - 36,
            palette.muted,
            15,
            2,
            'micro'
        );
        return;
    }
    // Newest first, each item whole on up to three lines, as many as the box holds.
    let y = box.y + 42;
    for (const [k, item] of life.news.slice().reverse().entries()) {
        const lines = renderer.multilineCount(item.text, box.w - 80, 'micro', 3);
        if (y + lines * 15 > box.y + box.h - 8) break;
        const age = Math.max(0, life.time - item.time),
            when = age < 10 ? 'ora' : age < 60 ? Math.round(age) + ' s' : Math.round(age / 60) + ' min';
        ui.text(when, box.x + 18, y, 'micro', k ? palette.dim : palette.amber);
        ui.wrap(item.text, box.x + 62, y, box.w - 80, k ? palette.muted : palette.pale, 15, 3, 'micro');
        y += lines * 15 + 7;
    }
}

export function sceneBlocked(x, y) {
    if (state.scene === 'galaxy' && atlas) return atlas.blocked(x, y);
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850;
    // In the follow mode (1.58.0) the panel takes the right column, or the bottom of a phone.
    if (state.scene === 'system' && state.follow && mobile) {
        const f = followFrame(w, h);
        return state.menu || state.settings || state.editing || y < f.top || y > f.panel.y;
    }
    if (state.menu || state.settings || state.editing || y < 235 || y > h - 115) return true;
    if (state.scene === 'system' && state.follow) {
        const f = followFrame(w, h);
        if (x >= f.panel.x && x <= f.panel.x + f.panel.w) return true;
    }
    if (mobile) return y < 278 || y > h - 306;
    if (['galaxy', 'system'].includes(state.scene)) {
        const list = state.scene === 'system' ? systemPanel(world.systems[state.system]) : null;
        const news = state.scene === 'system' ? tickerBox() : null;
        return (
            (x >= w - 337 && x <= w - 33 && y >= 245 && y <= 610) ||
            (!!news && x >= news.x && x <= news.x + news.w && y >= news.y && y <= news.y + news.h) ||
            (!!list && x >= list.x && x <= list.x + list.w && y >= list.y && y <= list.y + list.h)
        );
    }
    return false;
}

export function sceneActions() {
    if (state.menu || state.settings || world.cameraProgress < 1) return [];
    if (state.scene === 'galaxy' && atlas) return atlas.actions();
    if (state.scene === 'system')
        return world.systems[state.system].planets.map((index, i) => ({
            id: 'scene-planet-' + index,
            label: 'Pianeta dell’unità ' + (i + 1) + ': ' + catalogue.modules[index].title,
            action: () => enterPlanet(index)
        }));
    return [];
}
