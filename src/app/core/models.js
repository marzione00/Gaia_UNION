/** The models of the 3D catalogue: stations and ships, and the entries of the living worlds. */
import { CRAFT, CRAFT_BY_ID, craftCard, craftList, craftText, GROUPS } from '../../craft/registry.js';
import { WORLD_GROUPS, WORLD_KINDS, worldCard, worldModels } from '../../worlds/catalogo.js';
import { catalogue, world, worldIndex } from './context.js';
import { state } from './state.js';

export let worldCache = null,
    worldById = new Map(),
    itemsCache = ['', []];

/** The models of the living worlds (1.69.0): species, buildings, inhabitants and rovers of the 125 planets. */
function worldList() {
    if (!worldCache && worldIndex) {
        worldCache = worldModels(worldIndex);
        worldById = new Map(worldCache.map(e => [e.id, e]));
        if (world) world.worldModels = worldById;
    }
    return worldCache || [];
}

const isWorldId = id => /^(m\d|colono-|rover-)/.test(String(id || ''));

export const modelById = id => CRAFT_BY_ID.get(id) || (isWorldId(id) ? (worldList(), worldById.get(id)) : null);

/** The catalogue has two families, each with its groups: stations and ships, models of the living worlds. */
export const FAMILY_GROUPS = { spazio: GROUPS, mondi: [['tutti', 'Tutti'], ...WORLD_GROUPS] };

export const familyOf = () => state.craftFamily || (craftEntry().family === 'mondi' ? 'mondi' : 'spazio');

export const groupIn = fam => (FAMILY_GROUPS[fam].some(([g]) => g === state.craftGroup) ? state.craftGroup : 'tutti');

/** Card of a model of the catalogue: a station or ship, or a model of the living worlds. */
export const modelCard = e =>
    e.family === 'mondi' ? worldCard(e, i => catalogue?.modules[i]?.title || 'pianeta ' + (i + 1)) : craftCard(e);

export const modelKind = e => (e.family === 'mondi' ? WORLD_KINDS[e.kind] : craftCard(e).kind);

export function catalogueText(e, levels = null) {
    if (e.family !== 'mondi') return craftText(e, levels);
    const c = modelCard(e),
        tri = levels ? ` Modello di ${levels.full} triangoli, ${levels.low} nella versione semplificata.` : '';
    return `${c.kind} ${c.title}, ${c.style}. ${c.lines.join('. ')}. ${c.about}${tri}`;
}

export function craftEntry() {
    return modelById(state.craftModel) || craftList({ system: state.system })[0] || CRAFT[0];
}

/** The list of the catalogue: stations, ships and models of the living worlds of the group, in the system of
 * the model shown or in the whole galaxy. */
export function craftItems() {
    const fam = familyOf(),
        g = groupIn(fam),
        sys = state.craftScope === 'galassia' ? -1 : craftEntry().system,
        key = [fam, g, sys, worldCache ? 1 : 0].join('|');
    if (itemsCache[0] !== key)
        itemsCache = [
            key,
            fam === 'spazio'
                ? craftList({ group: g, system: sys })
                : worldList().filter(e => (g === 'tutti' || e.group === g) && (sys < 0 || e.system === sys))
        ];
    return itemsCache[1];
}
