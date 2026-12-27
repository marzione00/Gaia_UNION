/** The frontier: the cluster of galaxies, its 3D scene and the page of lessons and laboratories, loaded on the first visit. */
import { creaAmmasso } from '../../frontiera/ammasso.js';
import { palette } from '../../ui/toolkit.js';
import { atlas, catalogue, connect, frontiera, renderer, scenaFrontiera, ui } from '../core/context.js';
import { input } from '../core/input.js';
import { barHeight } from '../core/layout.js';
import { say } from '../core/messages.js';
import { hasRead, hasSolved, markRead, markSolved } from '../core/progress.js';
import { json, text } from '../core/resources.js';
import { state, store } from '../core/state.js';
import { motionReduced } from '../core/units.js';
import { mappaFrontiera } from '../core/where.js';
import { crossfade } from './crossfade.js';
import { goBack } from './history.js';
import { apriFrontiera, openChapter, route } from './routes.js';

/** The frontier (3.2.0, src/frontiera/): the laboratories and the lessons of the new galaxies, HTML over the canvas in
 * the 'frontiera' scene. Its code and its register come the first time it is opened, so the start weighs as before.
 * The cluster and the maps of the galaxies (3.4.0, src/frontiera/scena.js) are drawn on the canvas, with a bar and a
 * panel of the page at their sides. */
let frontieraAttesa = null,
    ammassoPronto = null;

export const registroFrontiera = () =>
    (ammassoPronto ||= json('content/frontiera/index.json')
        .then(r => creaAmmasso(r, catalogue.modules))
        .catch(e => {
            ammassoPronto = null;
            throw e;
        }));

/** The five galaxies around the first one in the entrance (3.13.1): shapes and names come after the start, once. */
let satelliti = null,
    satellitiAttesi = null;
export function satellitiFrontiera() {
    satellitiAttesi ||= Promise.all([import('../../frontiera/satelliti.js'), registroFrontiera()])
        .then(([{ Satelliti }, ammasso]) => (satelliti = new Satelliti(renderer, ammasso.galassie)))
        // senza rete l'ingresso resta com'è, con il suo pulsante: nessun altro tentativo a ogni quadro
        .catch(e => console.warn('GAIA frontiera:', e.message));
    return satelliti;
}

/** From a choice of the cluster: a galaxy of the frontier, or the first galaxy, where the camera flies before its map opens. */
function vaiGalassia(id) {
    if (id !== 'gaia') {
        apriFrontiera({ galassia: id });
        return;
    }
    const apri = () => {
        if (state.scene === 'frontiera') {
            if (!motionReduced()) crossfade();
            state.back = [];
            route('galaxy');
        }
    };
    if (motionReduced() || !scenaFrontiera) apri();
    else {
        state.versoGaia = true;
        scenaFrontiera.alArrivo = () => {
            state.versoGaia = false;
            apri();
        };
    }
}

export function leaveFrontiera() {
    if (!goBack()) route('galaxy');
}

async function caricaFrontiera() {
    const [{ Frontiera, contoStazioni }, { Scena }, ammasso] = await Promise.all([
        import('../../frontiera/pagina.js'),
        import('../../frontiera/scena.js'),
        registroFrontiera()
    ]);
    const scena = new Scena(renderer, ammasso);
    scena.conto = contoStazioni;
    const pagina = new Frontiera({
        ammasso,
        scena: true,
        fetchText: path => text(path, 'Lezione mancante: '),
        vai: apriFrontiera,
        esci: leaveFrontiera,
        unita: (unit, anchor) => openChapter(unit, anchor),
        top: barHeight,
        livello: () => store.data.preferences.lettura,
        onLivello: l => {
            store.data.preferences.lettura = l;
            store.save();
        },
        onRead: (l, id) => markRead('frontiera:' + l + '#' + id),
        isRead: (l, id) => hasRead('frontiera:' + l + '#' + id),
        onSolved: markSolved,
        isSolved: hasSolved
    });
    connect({ frontiera: pagina, scenaFrontiera: scena });
}

export function syncFrontiera() {
    if (state.scene !== 'frontiera') {
        state.versoGaia = false;
        frontiera?.nascondi();
        return;
    }
    if (!frontiera) {
        frontieraAttesa ||= caricaFrontiera()
            .catch(e => {
                console.warn('GAIA frontiera:', e.message);
                say('La frontiera non si è caricata. Riprova.');
                leaveFrontiera();
            })
            .finally(() => {
                frontieraAttesa = null;
            });
        return;
    }
    frontiera.mostra(state.frontiera || {});
    frontiera.velo(!!(state.menu || state.settings));
    const g = frontiera.qui?.galassia;
    if (g && store.data.preferences.galassia !== g) {
        store.data.preferences.galassia = g;
        store.save();
    }
}

/** One frame of the cluster (3.4.0): the page first, which decides what is free, then the camera, the stars. */
export function drawFrontiera() {
    syncFrontiera();
    if (!frontiera?.mappa3D) return false;
    scenaFrontiera.aggiorna(
        state.versoGaia ? { galassia: 'gaia' } : frontiera.qui,
        frontiera.libero(renderer.w, renderer.h),
        {
            tutto: frontiera.intero(renderer.w, renderer.h),
            ms: state.lastFrameMs || 16,
            quieto: motionReduced(),
            qualita: state.graphics,
            scala: Math.min(1.25, atlas?.prefs.textScale || 1),
            da: state.daGalassia ? 'gaia' : null
        }
    );
    state.daGalassia = false;
    if (state.versoGaia && !scenaFrontiera.volo) {
        state.versoGaia = false;
        scenaFrontiera.alArrivo?.();
        if (state.scene !== 'frontiera') return false;
    }
    if (input.hover && !input.pointer) scenaFrontiera.puntata = scenaFrontiera.sotto(input.hover.x, input.hover.y);
    else if (!input.hover) scenaFrontiera.puntata = null;
    scenaFrontiera.disegna();
    return true;
}

export function frontieraUI() {
    if (!frontiera)
        ui.text('Rotta verso la frontiera…', renderer.w / 2, renderer.h - 84, 'body', palette.pale, {
            align: 'center'
        });
    if (!mappaFrontiera()) return;
    scenaFrontiera.scritte(ui, {
        vai: vaiGalassia,
        letta: l => frontiera.letta(l),
        scala: atlas?.prefs.textScale || 1,
        stato: scenaFrontiera.conto
    });
}
