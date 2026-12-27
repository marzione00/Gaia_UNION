/** The way back from a page to the view it was opened from. */
import { AREAS } from '../../scene/systems.js';
import { atlas, catalogue, education, siteSearch } from '../core/context.js';
import { say } from '../core/messages.js';
import { CRUISER_NAME } from '../core/names.js';
import { state, WORLD_SCENES } from '../core/state.js';
import { crossfade } from './crossfade.js';
import { route } from './routes.js';

export function backName(e) {
    if (!e) return '';
    if (e.cruise) return CRUISER_NAME;
    if (e.entrance) return 'Ingresso';
    const m = catalogue.modules[e.selected];
    if (e.scene === 'surface') return e.flight ? 'Volo' : e.explore ? 'Esplorazione' : 'Stazioni';
    return (
        {
            galaxy: 'Galassia',
            region: 'Mappa',
            system: AREAS[e.system]?.name,
            orbit: m?.title,
            catalogue: 'Argomenti',
            briefing: 'Scheda dell’unità',
            mission: m?.title,
            pilot: 'Unità pilota',
            theory: 'Teoria',
            pdf: 'Fonte',
            sources: 'Fonti',
            research: 'Ricerca',
            frontiera: 'Frontiera',
            lab: 'Laboratori',
            paths: 'Percorsi',
            journal: 'Diario',
            moduli: 'Moduli',
            libro: 'Capitolo',
            craft: 'Catalogo dei modelli',
            ship: 'Nave',
            gaia: 'Nucleo di Gaia',
            outpost: 'Avamposto'
        }[e.scene] || 'Indietro'
    );
}

export const backLabel = () => {
    const e = state.back.at(-1);
    return e.cruise ? '← RETURN TO ' + CRUISER_NAME : '← ' + backName(e);
};

export const backHint = () => {
    const e = state.back.at(-1);
    return e.cruise ? `Torna al ${CRUISER_NAME}, dove l’hai lasciato` : `Torna a ${backName(e)} (Esc)`;
};

/** Back to the view the page was opened from. */
export function goBack() {
    const e = state.back?.pop();
    if (!e) return false;
    if (e.cruise && state.cruiseAway) {
        state.back = [];
        returnToCruise();
        return true;
    }
    siteSearch?.hide();
    state.menu = false;
    state.backing = true;
    try {
        if (WORLD_SCENES.includes(e.scene)) {
            const walk = e.scene === 'surface' && e.explore;
            state.back = [];
            crossfade();
            route(e.scene, { system: e.system, selected: e.selected, ...(walk ? { explore: true } : {}) });
            if (e.entrance) atlas?.open('welcome');
            if (walk)
                Object.assign(state, {
                    explore: true,
                    avatar: e.avatar,
                    lander: e.lander,
                    flight: e.flight,
                    region: e.region,
                    exploreGoal: null,
                    exploreFocus: e.focus ? [...e.focus] : [e.avatar.x, e.avatar.z],
                    yaw: e.yaw ?? state.yaw,
                    chaseYaw: e.chaseYaw ?? state.yaw
                });
        } else {
            if (e.extra?.unit && education && e.scene === 'mission') education.select(e.extra.unit);
            const { unit: _unit, ...extra } = e.extra || {};
            route(e.scene, extra);
        }
    } finally {
        state.backing = false;
    }
    return true;
}

/** Back to the cruiser from a page or from the orbit: the view of its system opens, then the cruiser is where it was. */
export function returnToCruise() {
    const A = state.cruiseAway;
    if (!A) return;
    crossfade();
    state.resumeAway = true;
    siteSearch?.hide();
    state.menu = false;
    route('system', { system: A.system });
}

export function resumeAway() {
    const A = state.cruiseAway;
    state.cruiseAway = null;
    state.resumeAway = false;
    if (!A) return;
    state.cruise = A.cruise;
    state.steer = null;
    const D = A.cruise.dock;
    say(
        D ? `Di nuovo a bordo del ${CRUISER_NAME}, attraccato a ${D.name}.` : `Di nuovo ai comandi del ${CRUISER_NAME}.`
    );
}
