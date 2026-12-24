/** Library of station modules for the type grammar (src/craft/grammar.js). Every module is drawn along +y
 * from its socket (y = 0) up to y = L, within about R of the axis, so any family can offer a socket and any
 * role can fill it. The modules are grouped by the role that uses them: habitation, shipyard, foundry,
 * chemistry, energy, research, observation, agriculture, storage and communications. Each draws a neck
 * from the socket to its base, so it stands clear of curved hulls. */
import { alveare, anelloVerde, biocupola, petali, serraModulo, vasche } from './modules/agriculture.js';
import { colonna, fascio, reattoreChimico, scambiatore, sfere, torcia } from './modules/chemistry.js';
import {
    antenna,
    guglia,
    pannelloFase,
    ripetitore,
    terminaleLaser,
    ventaglioAntenne
} from './modules/communications.js';
import { accumulatori, pannelli, radiatori, specchio, toroFusione, trallicioElettrico } from './modules/energy.js';
import { camino, colata, forno, frantoio, radiatoriCaldi, tramoggia } from './modules/foundry.js';
import { abitativo, anelloAbitato, baccelli, blocco, cupola, parco } from './modules/habitation.js';
import {
    cupolaOttica,
    interferometro,
    parabola,
    schermoSolare,
    schiera,
    telescopioModulo
} from './modules/observation.js';
import { acceleratore, bobine, braccio, cameraVuoto, campionatore, laboratorio } from './modules/research.js';
import { bacino, gru, hangarModulo, officina, rampa, scalo } from './modules/shipyard.js';
import { capsule, container, criogenico, rastrelliera, serbatoi, silo } from './modules/storage.js';
import { polyhedron } from './parts.js';

/** All modules by key, with the role they belong to; the keys are Italian and appear in the recipes. */
export const MODULES = {
    'modulo abitato': { role: 'abitazione', build: abitativo },
    'cupola abitata': { role: 'abitazione', build: cupola },
    baccelli: { role: 'abitazione', build: baccelli },
    'anello abitato': { role: 'abitazione', build: anelloAbitato },
    terrazze: { role: 'abitazione', build: blocco },
    parco: { role: 'abitazione', build: parco },
    scalo: { role: 'cantiere', build: scalo },
    gru: { role: 'cantiere', build: gru },
    bacino: { role: 'cantiere', build: bacino },
    hangar: { role: 'cantiere', build: hangarModulo },
    'rampa di varo': { role: 'cantiere', build: rampa },
    officina: { role: 'cantiere', build: officina },
    forno: { role: 'fonderia', build: forno },
    tramoggia: { role: 'fonderia', build: tramoggia },
    frantoio: { role: 'fonderia', build: frantoio },
    camino: { role: 'fonderia', build: camino },
    'radiatori caldi': { role: 'fonderia', build: radiatoriCaldi },
    colata: { role: 'fonderia', build: colata },
    colonna: { role: 'chimica', build: colonna },
    sfere: { role: 'chimica', build: sfere },
    torcia: { role: 'chimica', build: torcia },
    reattore: { role: 'chimica', build: reattoreChimico },
    'fascio di tubi': { role: 'chimica', build: fascio },
    scambiatore: { role: 'chimica', build: scambiatore },
    pannelli: { role: 'energia', build: pannelli },
    'toro di fusione': { role: 'energia', build: toroFusione },
    radiatori: { role: 'energia', build: radiatori },
    'traliccio elettrico': { role: 'energia', build: trallicioElettrico },
    accumulatori: { role: 'energia', build: accumulatori },
    specchio: { role: 'energia', build: specchio },
    laboratorio: { role: 'ricerca', build: laboratorio },
    bobine: { role: 'ricerca', build: bobine },
    acceleratore: { role: 'ricerca', build: acceleratore },
    'braccio sensore': { role: 'ricerca', build: braccio },
    'camera a vuoto': { role: 'ricerca', build: cameraVuoto },
    campionatore: { role: 'ricerca', build: campionatore },
    parabola: { role: 'osservazione', build: parabola },
    telescopio: { role: 'osservazione', build: telescopioModulo },
    schiera: { role: 'osservazione', build: schiera },
    'schermo solare': { role: 'osservazione', build: schermoSolare },
    interferometro: { role: 'osservazione', build: interferometro },
    'cupola ottica': { role: 'osservazione', build: cupolaOttica },
    serra: { role: 'agricoltura', build: serraModulo },
    biocupola: { role: 'agricoltura', build: biocupola },
    'vasche di alghe': { role: 'agricoltura', build: vasche },
    petali: { role: 'agricoltura', build: petali },
    'anello verde': { role: 'agricoltura', build: anelloVerde },
    alveare: { role: 'agricoltura', build: alveare },
    serbatoi: { role: 'deposito', build: serbatoi },
    container: { role: 'deposito', build: container },
    silo: { role: 'deposito', build: silo },
    rastrelliera: { role: 'deposito', build: rastrelliera },
    capsule: { role: 'deposito', build: capsule },
    criogenico: { role: 'deposito', build: criogenico },
    antenna: { role: 'comunicazioni', build: antenna },
    'pannello a fase': { role: 'comunicazioni', build: pannelloFase },
    ripetitore: { role: 'comunicazioni', build: ripetitore },
    guglia: { role: 'comunicazioni', build: guglia },
    'terminale laser': { role: 'comunicazioni', build: terminaleLaser },
    'ventaglio di antenne': { role: 'comunicazioni', build: ventaglioAntenne }
};

/** Draw module `key` on socket { p, n, L, R, twist } of kit k: the frame turns +y onto the socket normal. */
export function mount(k, d, key, s) {
    const [x, y, z] = s.n;
    k.push(s.p, [0, Math.atan2(-z, x), -Math.acos(Math.max(-1, Math.min(1, y)))]);
    k.push([0, 0, 0], [0, s.twist || 0, 0]);
    MODULES[key].build(k, d, s.L, s.R);
    k.pop();
    k.pop();
}

export { polyhedron };
