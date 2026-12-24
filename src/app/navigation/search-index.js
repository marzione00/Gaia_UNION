/** The entries of the search of the whole site. */
import { LABORATORI as LAB_FRONTIERA } from '../../frontiera/laboratori/indice.js';
import {
    areaEntries,
    chapterEntries,
    frontierEntries,
    labEntries,
    moduleEntries,
    pageEntries,
    pathEntries,
    unitEntries,
    worldEntries
} from '../../navigation/ricerca.js';
import { areaOf, AREAS } from '../../scene/systems.js';
import { book, catalogue, education, lessons, library } from '../core/context.js';
import { labNames } from '../core/names.js';
import { json } from '../core/resources.js';
import { modulesByPlanet } from '../core/units.js';
import { registroFrontiera } from './frontier.js';

/** The search of the whole site (1.92.0, src/navigation/ricerca.js and ricerca-vista.js). The entries are built
 * once from what the app holds, and again when the index of the sections, places and species, the subtitles of
 * the modules and the thematic paths have arrived with the first opening. */
export let searchData = { index: null, subtitles: null },
    searchCache = null;

export function searchEntries() {
    if (searchCache) return searchCache;
    const byPlanet = modulesByPlanet();
    // 1.106.0: units are found by the text of their course and lesson, and by the terms of their glossary.
    const strip = t =>
        String(t || '')
            .replace(/<[^>]+>/g, ' ')
            .replace(/\\[()[\]]/g, ' ');
    const unitContent = m => {
        const d = education?.bundle?.courses?.find(c => c.id === m.id),
            l = lessons?.[m.id];
        return {
            words: [
                ...(d
                    ? [
                          d.scope,
                          ...d.objectives,
                          ...d.glossary.map(g => g.definition),
                          ...d.steps.flatMap(st => [st.title, ...(st.text?.base || [])])
                      ]
                    : []),
                ...(l ? l.sections.flatMap(x => [x.title, x.lead, strip(x.html)]) : [])
            ].filter(Boolean),
            keys: [...(d ? d.glossary.map(g => g.term) : []), ...(l ? l.sections.map(x => x.title) : [])]
        };
    };
    searchCache = [
        ...pageEntries(),
        ...unitEntries(catalogue.modules, m => areaOf(m.planetIndex).name, unitContent),
        ...chapterEntries(book?.index || [], searchData.index?.capitoli || {}),
        ...pathEntries(education?.bundle?.paths || [], library?.paths || []),
        ...labEntries(labNames),
        ...frontierEntries(LAB_FRONTIERA, searchData.ammasso),
        ...(library ? moduleEntries(library.list, searchData.subtitles || {}) : []),
        ...areaEntries(AREAS),
        ...worldEntries(searchData.index?.pianeti || [], i => byPlanet[i]?.title || '')
    ];
    return searchCache;
}

export async function loadSearch() {
    const [index, subtitles, ammasso] = await Promise.all([
        json('content/ricerca/indice.json').catch(() => null),
        json('content/moduli/ricerca.json').catch(() => null),
        registroFrontiera().catch(() => null),
        library?.loadPaths()
    ]);
    searchData = { index, subtitles: subtitles?.sottotitoli || {}, ammasso };
    searchCache = null;
}
