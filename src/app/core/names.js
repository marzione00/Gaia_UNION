/** Names and labels shown by several areas: entries of the menu, scenes, laboratories. */
import { parola } from '../../lingua.js';
import { atlas, library } from './context.js';
import { state } from './state.js';
import { moduleById } from './units.js';

export const nav = [
    ['galaxy', 'MAPPA'],
    ['catalogue', 'ARGOMENTI'],
    ['terminale', 'SIMULAZIONI'],
    ['moduli', 'MODULI'],
    ['paths', 'PERCORSI'],
    ['lab', 'LABORATORI'],
    ['frontiera', 'FRONTIERA'],
    ['journal', 'DIARIO']
];

const navGroups = {
    galaxy: ['galaxy', 'system', 'orbit', 'surface', 'outpost', 'region', 'craft'],
    catalogue: ['catalogue', 'mission', 'briefing', 'theory', 'pdf', 'quiz', 'sources', 'research', 'pilot', 'libro'],
    terminale: ['terminale'],
    moduli: ['moduli'],
    paths: ['paths'],
    lab: ['lab'],
    frontiera: ['frontiera'],
    journal: ['journal', 'ship', 'gaia']
};

/** The line under each entry of the menu (1.92.0): since 2.8.0 what one does there, where it used to count units and
 * modules, which said nothing to a first visitor. */
const NAV_NOTES = {
    galaxy: 'esplora',
    catalogue: 'studia',
    terminale: 'mettiti alla prova',
    moduli: 'leggi',
    paths: 'passo passo',
    lab: 'sperimenta',
    frontiera: 'università',
    journal: 'progressi'
};

export const navNote = id => parola(NAV_NOTES[id] || '');

/** The entry of the menu of the page on screen; the thematic paths of the library belong to PERCORSI (1.92.0). */
export const navActive = id =>
    id === 'galaxy' && atlas?.sheet === 'welcome'
        ? false
        : id === 'paths'
          ? state.scene === 'paths' || (state.scene === 'moduli' && library?.tab === 'percorsi')
          : id === 'moduli'
            ? state.scene === 'moduli' && library?.tab !== 'percorsi'
            : (navGroups[id] || [id]).includes(state.scene);

export const sceneNames = {
    ship: 'NAVE',
    gaia: 'NUCLEO DI GAIA',
    craft: 'CATALOGO DEI MODELLI',
    outpost: 'MAPPA',
    region: 'MAPPA',
    system: 'MAPPA',
    orbit: 'MAPPA',
    surface: 'MAPPA',
    mission: 'UNITÀ',
    briefing: 'UNITÀ',
    theory: 'TEORIA',
    pdf: 'DISPENSA',
    quiz: 'VERIFICA',
    terminale: 'TERMINALE',
    sources: 'FONTI',
    research: 'RICERCA',
    pilot: 'MISSIONE',
    frontiera: 'FRONTIERA'
};

export const labNames = {
    daisyworld: 'Daisyworld',
    transform: 'Trasformazioni',
    rectangle: 'Area a perimetro fissato',
    radical: 'Dominio dei radicali',
    linear: 'Due vincoli lineari',
    reserve: 'Riserve e decadimento',
    rational: 'Zeri, segni e punti esclusi'
};

export const labIds = Object.keys(labNames);

/** What to find out in each laboratory (1.107.0), shown under its name: before, every mathematics laboratory had the
 * same generic sentence. */
export const labGoals = {
    daisyworld:
        'Modello ideale, senza valore di previsione per la Terra. Da scoprire: per quali luminosità la temperatura resta quasi costante, e come cambia quell’intervallo quando alzi la mortalità γ.',
    transform:
        'Da scoprire: con h e k porta il vertice della parabola in (2; −3), poi rendi a negativo e descrivi che cosa fa al grafico.',
    rectangle:
        'Da scoprire: con il perimetro fissato, quale lato dà l’area massima e quanto vale l’area di un rettangolo lungo e stretto.',
    radical:
        'Da scoprire: con indice pari, da quale x comincia il grafico al variare di h; con indice dispari, se il dominio ha ancora un inizio.',
    linear: 'Da scoprire: come rendere le due rette parallele, poi coincidenti, e quante soluzioni ha il sistema in ciascun caso.',
    reserve:
        'Da scoprire: quale perdita per intervallo dimezza la riserva in circa 10 intervalli, anche cambiando la quantità iniziale.',
    rational:
        'Da scoprire: dove la funzione cambia segno, e che cosa succede all’asintoto quando il punto escluso coincide con uno zero.'
};

/** The laboratory of the site for the labIds of the catalogue (1.107.0). */
const LAB_OF = {
    'radical-domain': 'radical',
    'linear-system': 'linear',
    'sign-chart': 'rational',
    'exponential-reserve': 'reserve',
    'function-transform': 'transform',
    'rectangle-area': 'rectangle'
};

export const labsOfUnit = id => (moduleById(id)?.labIds || []).map(k => LAB_OF[k]).filter(Boolean);

/** The cruiser of the explorer in the systems (1.100.0, src/scene/cruise.js, src/craft/airone.js): the Airone
 * leaves near the planet of the unit and flies through the open system on its impulse and cruise drives, with an
 * autopilot towards a target chosen among the star, the planets and the stations; near a planet with units it can
 * stop in orbit. */
export const CRUISER_NAME = 'Viator',
    CRUISE_PH = 222;
