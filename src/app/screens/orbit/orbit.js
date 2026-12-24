/** A planet seen from its orbit. */
import { areaOf, unitPlace } from '../../../scene/systems.js';
import { SHIP_NAME } from '../../../worlds/lander.js';
import { renderer, ui } from '../../core/context.js';
import { CRUISER_NAME } from '../../core/names.js';
import { state } from '../../core/state.js';
import { selected } from '../../core/units.js';
import { awayOrbit, expeditionsOpen, mothershipHere, physicsOpen } from '../../core/where.js';
import { returnToCruiser } from '../../cruise/shuttle.js';
import { flyFromOrbit } from '../../flight/fly-from-orbit.js';
import { titleFade } from '../../frame/shades.js';
import { levelTrail, title } from '../../frame/title.js';
import { returnToCruise } from '../../navigation/history.js';
import { route } from '../../navigation/routes.js';
import { descend } from '../../navigation/transitions.js';
import { expeditionsPanel } from './expeditions.js';
import { hangarPanel, orbitPanel, toggleHangar } from './hangar.js';
import { physicsPanel } from './physics.js';

export function orbitUI() {
    const w = renderer.w,
        h = renderer.h,
        m = selected(),
        mobile = w < 850;
    // On phones the open card takes the place of the title.
    // On short phones the subtitle gives its room to the unit panel.
    if (!(mobile && (physicsOpen() || expeditionsOpen()))) {
        titleFade();
        title(
            levelTrail(m),
            m.title,
            mobile && h < 700
                ? ''
                : 'Unità ' +
                      unitPlace(state.selected).position +
                      ' di ' +
                      unitPlace(state.selected).count +
                      ' dell’area ' +
                      areaOf(state.selected).name +
                      '.'
        );
    }
    const toggle = () =>
        Object.assign(
            state,
            physicsOpen() ? { physicsFor: null } : { physicsFor: state.selected, physicsPage: 0, expeditionsFor: null }
        );
    if (state.hangar) hangarPanel(m, mobile);
    else if (physicsOpen()) physicsPanel(m, mobile);
    else if (expeditionsOpen()) expeditionsPanel(m, mobile);
    else orbitPanel(m, mobile);
    const bw = mobile ? (w - 60) / 3 : 0;
    ui.button(
        'surface',
        mobile ? 'SUPERFICIE' : 'SCENDI IN SUPERFICIE',
        mobile ? 18 : 35,
        h - 88,
        mobile ? bw : 230,
        39,
        () => descend(),
        { small: mobile, disabled: !!state.dive }
    );
    // The flight over the whole planet (1.96.0): the ship comes in high over the base, with the pilot at the controls.
    ui.button(
        'fly',
        mobile ? 'FLY' : 'FLY OVER PLANET',
        mobile ? w - 18 - 104 : 35,
        mobile ? h - 372 - 46 : h - 134,
        mobile ? 104 : 230,
        mobile ? 36 : 39,
        flyFromOrbit,
        { small: mobile, disabled: !!state.dive }
    );
    ui.buttons.at(-1).label = 'Vola sul pianeta con la nave, dalla quota della base';
    // The hangar (1.99.0): the ships of the explorer, one to choose.
    ui.button(
        'hangar',
        mobile ? 'HANGAR' : 'HANGAR · ' + SHIP_NAME,
        mobile ? w - 18 - 104 - 8 - 104 : 273,
        mobile ? h - 372 - 46 : h - 134,
        mobile ? 104 : 220,
        mobile ? 36 : 39,
        toggleHangar,
        { small: mobile, active: !!state.hangar, disabled: !!state.dive }
    );
    ui.buttons.at(-1).label = 'Hangar: scegli la nave dell’esploratore';
    // The cruiser waiting at the port of this planet (1.102.0): the shuttle goes back up to it.
    const back = mothershipHere() ? returnToCruiser : awayOrbit() ? returnToCruise : null;
    if (back) {
        ui.button(
            'mothership',
            mobile ? CRUISER_NAME : 'RETURN TO ' + CRUISER_NAME,
            mobile ? w - 18 - 3 * 104 - 16 : 511,
            mobile ? h - 372 - 46 : h - 134,
            mobile ? 104 : 220,
            mobile ? 36 : 39,
            back,
            { small: mobile, active: true, disabled: !!state.dive }
        );
        ui.buttons.at(-1).label =
            back === returnToCruiser
                ? `La nave risale al ${CRUISER_NAME}, al ${state.mothership.name}`
                : `Torna al ${CRUISER_NAME}, dove l’hai lasciato`;
    }
    ui.button(
        'back-system',
        mobile ? 'ALL’AREA' : 'TORNA ALL’AREA',
        mobile ? 30 + bw : 277,
        h - 88,
        mobile ? bw : 220,
        39,
        () => route('system', { system: state.system }),
        { small: mobile }
    );
    ui.button(
        'physics',
        physicsOpen() ? (mobile ? 'CHIUDI' : 'CHIUDI LA SCHEDA') : 'DATI FISICI',
        mobile ? 42 + 2 * bw : 509,
        h - 88,
        mobile ? bw : 200,
        39,
        toggle,
        { small: mobile, active: physicsOpen() }
    );
}
