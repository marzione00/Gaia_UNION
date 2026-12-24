/** From the address of the page to the state: views, units and simulations named by the hash. */
import { clamp } from '../../renderer/math.js';
import { resolveRoute } from '../../routing.js';
import { catalogue, education, lessons, world } from '../core/context.js';
import { hover, navigation, state, store, WORLD_SCENES } from '../core/state.js';
import { selected } from '../core/units.js';
import { saveExplorer } from '../exploration/record.js';
import { leaveView, openModuleOfHash } from './routes.js';

/** L'indirizzo nomina la prova già aperta, nella console o nel diario (2.7.0): allora si riprende, con le sue risposte. */
function stessaProva(p) {
    const r = state.terminal
        ? state.terminal.run && !state.terminal.run.ended
            ? state.terminal.run
            : null
        : store?.data.simulazione;
    return (
        !!r &&
        !r.modelli &&
        p.seme != null &&
        String(r.scope).toLowerCase() === String(p.ambito).toLowerCase() &&
        Number(r.seed) === Number(p.seme) &&
        (p.quesiti == null || Number(p.quesiti) === (r.questions?.length ?? r.length)) &&
        !!r.avanzati === !!p.avanzati
    );
}

export function parseHash() {
    const p = resolveRoute(location.hash, catalogue.modules, Object.keys(lessons)),
        was = state.explore;
    if (WORLD_SCENES.includes(p.scene)) state.back = [];
    if (was && !p.explore && state.scene === 'surface' && p.scene === 'surface') saveExplorer();
    const moved = navigation.move(state, p.scene, p);
    if (world) leaveView(moved, p);
    hover.clear();
    state.hoveredTarget = null;
    state.section = clamp(state.section, 0, (lessons[state.reader]?.sections.length || 1) - 1);
    if (education && p.courseStage !== null) {
        education.select(selected().id);
        education.setStage(p.courseStage);
    }
    openModuleOfHash(p.modulo);
    if (p.scene === 'terminale' && p.ambito && !stessaProva(p)) {
        state.termAvanzati = !!p.avanzati;
        state.termQueue =
            `SEED ${p.seme ?? Math.floor(Date.now() / 1000) % 100000} ${p.ambito}` + (p.quesiti ? ' ' + p.quesiti : '');
    }
}
