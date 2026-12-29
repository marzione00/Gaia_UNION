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

/** The 3D scene of the frontier, shared by the entrance, which shows its galaxies around the first one, and by the page. */
let scenaAttesa = null;
const preparaScena = () =>
    (scenaAttesa ||= Promise.all([import('../../frontiera/scena.js'), registroFrontiera()])
        .then(([{ Scena }, ammasso]) => new Scena(renderer, ammasso))
        .catch(e => {
            scenaAttesa = null;
            throw e;
        }));

/** The five galaxies around the first one in the entrance (3.13.1). Their scene comes after the start, once; the page of the
 * frontier follows when their stars are on the screen, so a tap finds it ready. */
let corona = null,
    coronaAttesa = null;
export function coronaFrontiera() {
    coronaAttesa ||= Promise.all([import('../../frontiera/corona.js'), preparaScena()])
        .then(([{ Corona }, scena]) => (corona = new Corona(scena)))
        // senza rete l'ingresso resta com'è, con il suo pulsante: nessun altro tentativo a ogni quadro
        .catch(e => console.warn('GAIA frontiera:', e.message));
    if (corona?.pronta) aspettaFrontiera();
    return corona;
}

/** A galaxy chosen in the entrance: the camera leaves from where it is and flies into it. */
export function galassiaDallIngresso(id) {
    const posa = motionReduced() || !corona ? null : atlas.posaIngresso();
    if (posa) crossfade(420);
    apriFrontiera({ galassia: id });
    state.daGalassia = false;
    state.daIngresso = posa;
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
    const [{ Frontiera, contoStazioni }, scena, ammasso] = await Promise.all([
        import('../../frontiera/pagina.js'),
        preparaScena(),
        registroFrontiera()
    ]);
    scena.conto = contoStazioni;
    const pagina = new Frontiera({
        ammasso,
        scena: true,
        fetchText: path => text(path, 'Lezione mancante: '),
        vai: apriFrontiera,
        chiesto: () => state.frontiera || {},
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

/** Loads the page of the frontier, once. */
const aspettaFrontiera = () =>
    frontiera
        ? null
        : (frontieraAttesa ||= caricaFrontiera()
              .catch(e => {
                  console.warn('GAIA frontiera:', e.message);
                  if (state.scene !== 'frontiera') return;
                  say('La frontiera non si è caricata. Riprova.');
                  leaveFrontiera();
              })
              .finally(() => {
                  frontieraAttesa = null;
              }));

export function syncFrontiera() {
    if (state.scene !== 'frontiera') {
        state.versoGaia = false;
        state.daIngresso = null;
        frontiera?.nascondi();
        return;
    }
    if (!frontiera) {
        aspettaFrontiera();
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

/** The map drawn in the last frame, and the rectangle it had: from there the camera goes back to the entrance. */
let mappaAperta = null,
    riquadro = null;
const misure = () => ({
    tutto: { x: 8, y: barHeight() + 62, w: renderer.w - 16, h: Math.max(90, renderer.h - barHeight() - 104) },
    ms: state.lastFrameMs || 16,
    quieto: motionReduced(),
    qualita: state.graphics,
    scala: Math.min(1.25, atlas?.prefs.textScale || 1)
});

/** Whether the reader has just gone back to the entrance from the map of a galaxy. */
const verso = () => !!mappaAperta && state.scene === 'galaxy' && atlas?.sheet === 'welcome' && !motionReduced();

/** Before a frame is begun, while the last image is still whole: the dissolves at the ends of the flights between the
 * entrance and a galaxy, where the sky of the map gives way to the one of the frontier or takes its place again. */
export function frontierFrame() {
    if (state.rientro && scenaFrontiera.arrivata) {
        crossfade(500);
        scenaFrontiera.trasloca();
        mappaAperta = null;
        state.rientro = false;
    } else if (state.scene === 'frontiera' && scenaFrontiera?.arrivata) crossfade(900);
    else if (verso() && !state.rientro) {
        if (atlas.posaIngresso()) crossfade(700);
        state.rientro = true;
    }
}

/** The way back from the map of a galaxy to the entrance: the same flight, the other way round. True while it lasts. */
export function drawReturn() {
    const posa = state.rientro && verso() ? atlas.posaIngresso() : null;
    if (!posa) {
        mappaAperta = null;
        state.rientro = false;
        return false;
    }
    syncFrontiera();
    scenaFrontiera.aggiorna({ ingresso: posa }, riquadro, misure());
    scenaFrontiera.disegna();
    return true;
}

/** One frame of the cluster (3.4.0): the page first, which decides what is free, then the camera, the stars. */
export function drawFrontiera() {
    syncFrontiera();
    if (!frontiera?.mappa3D) {
        mappaAperta = null;
        return false;
    }
    riquadro = frontiera.libero(renderer.w, renderer.h);
    scenaFrontiera.aggiorna(state.versoGaia ? { galassia: 'gaia' } : frontiera.qui, riquadro, {
        ...misure(),
        da: state.daIngresso || (state.daGalassia ? 'gaia' : null)
    });
    state.daGalassia = false;
    state.daIngresso = null;
    mappaAperta = state.versoGaia ? null : frontiera.qui.galassia || null;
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
