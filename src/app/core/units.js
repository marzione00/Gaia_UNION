/** The units of the first galaxy: the selected one, search by identifier, coverage, and the tests on what is open. */
import { clamp } from '../../renderer/math.js';
import { systemForPlanet, UNIT_COUNT } from '../../scene/systems.js';
import { DISCIPLINE } from '../../ui/toolkit.js';
import { catalogue, education, pilotEducation, world, worlds } from './context.js';
import { state } from './state.js';

export function activeEducation() {
    return state.scene === 'pilot' ? pilotEducation : education;
}

export function openExternal(url) {
    if (!education.bundle.sources.some(s => s.url === url)) throw Error('Fonte non registrata');
    window.open(url, '_blank', 'noopener,noreferrer');
}

export const sectors = ['Matematica', 'Fisica', 'Chimica', 'Biologia'];

export const sectorColors = DISCIPLINE;

export function selected() {
    return catalogue.modules[state.selected] || catalogue.modules[7];
}

export function moduleById(id) {
    return catalogue.modules.find(m => m.id === id);
}

export function selectIndex(i) {
    state.observedBody = null;
    state.selected = clamp(i, 0, UNIT_COUNT - 1);
    state.system = systemForPlanet(state.selected);
    state.scroll = 0;
    state.reader = selected().id;
}

export function coverage(m) {
    if (m.curriculum) return m.source ? 'PERCORSO GUIDATO + FONTE PDF' : 'PERCORSO GUIDATO 3D';
    return m.status === 'planned'
        ? 'IN PREPARAZIONE'
        : m.lesson
          ? ['theory-complete', 'full-theory'].includes(m.coverage)
              ? 'TEORIA WEB'
              : 'LEZIONE WEB + FONTE'
          : 'DISPENSA COMPLETA';
}

export const worldEntry = id => worlds.worlds.find(w => w.unit === id) || null;

export const exploreReady = () => world?.surface?.index === state.selected && Array.isArray(world.surface.species);

export const motionReduced = () =>
    state.paused || !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Research outposts (src/navigation/outposts.js): the summary of an area, reached from its system. */
export const modulesByPlanet = () => catalogue.modules.reduce((a, m) => ((a[m.planetIndex] = m), a), []);
