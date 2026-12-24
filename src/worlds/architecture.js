/** Architecture of the colonies (1.66.0). Three kinds of settlement are chosen from the identity card and drawn
 * as hard-surface models with the kit of the stations and ships (src/craft/kit.js), so that the colonies on the
 * ground and the stations in orbit share one visual language.
 *  - Sealed outposts, where the air is too thin to breathe: pressurised modules on saddles, some under regolith
 *    shielding, geodesic domes, radiators, solar fields, a reactor under a berm, a regolith plant.
 *  - Symbiotic settlements (Gaia, Lovelock), where the biosphere is rich: shells grown from local biomass,
 *    pods raised on roots, living towers, membrane greenhouses, bioreactors and albedo regulators that take
 *    part in the regulation of the climate, as the daisies of Daisyworld.
 *  - Adapted towns elsewhere: blocks on pillars, terraces, atmospheric processors, spherical tanks, sawtooth
 *    greenhouses, hangars, wind or geothermal power, container yards.
 * A building is a spec (sizes and choices drawn for one colony) and a mesh built from the spec at two levels of
 * detail. Buildings face +x, stand on a plinth 2.5 units deep and are dusted with the colour of the soil near
 * the ground. A colonist is about 1.1 units tall, so one unit is about 1.6 m. */
import { Kit } from '../craft/kit.js';
import {
    antenna,
    dome,
    extractor,
    greenhouse,
    hub,
    platform,
    radiators,
    reactor,
    sealedModule,
    solarField,
    stack
} from './architecture/outposts.js';
import { PLINTH, rrectBase, soil, weather } from './architecture/parts.js';
import {
    bioreactor,
    branch,
    leafRoof,
    livingHeart,
    livingTower,
    membrane,
    pods,
    regulator
} from './architecture/symbiotic.js';
import {
    containers,
    energyTower,
    hangar,
    plant,
    processor,
    pylons,
    shed,
    spheres,
    terrace
} from './architecture/towns.js';

/** The function that builds each kind. */
const BUILDERS = {
    modulo: sealedModule,
    schermato: sealedModule,
    hub: hub,
    cupola: dome,
    pila: stack,
    serra: greenhouse,
    radiatori: radiators,
    solare: solarField,
    reattore: reactor,
    estrattore: extractor,
    piattaforma: platform,
    antenna: antenna,
    cuore: livingHeart,
    baccello: pods,
    gemelli: pods,
    torreviva: livingTower,
    membrana: membrane,
    bioreattore: bioreactor,
    regolatore: regulator,
    foglia: leafRoof,
    ramo: branch,
    centrale: plant,
    piloni: pylons,
    terrazza: terrace,
    processore: processor,
    energia: energyTower,
    sfere: spheres,
    capannone: shed,
    hangar: hangar,
    container: containers
};

/** Mesh of a building spec at level 0 (detailed) or 1 (light). */
export function archMesh(s, level = 0) {
    const c = s.palette,
        k = new Kit({ ...c, panel: c.dark, detail: level ? 0.35 : 1 }),
        seg = n => (level ? Math.max(6, Math.round(n * 0.45)) : n),
        low = !!level;
    // Plinths of compacted soil, flush with the ground and as grainy as the ground round them.
    const rrect = (w, d, r, n) => rrectBase(w, d, r, n ?? (low ? 2 : 5));
    const disc = r => {
        soil(k, c);
        k.cyl(r, r, -PLINTH, 0.06, seg(24), { caps: true });
    };
    const pad = (w, d) => {
        soil(k, c);
        k.extrude(rrect(w, d, 0.8, 3), -PLINTH, 0.06);
    };
    const build = BUILDERS[s.type];
    if (!build) throw new Error('Tipo di edificio sconosciuto: ' + s.type);
    build({ s, pad, k, c, seg, low, disc, rrect });
    return weather(k.mesh(), c.soil);
}
