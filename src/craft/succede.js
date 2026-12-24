/** «Che cosa succede» (1.58.0): the side panel of the object followed by the camera in a system. Each kind
 * of object gets live numbers and a concept of a unit, with its formula worked out on those numbers. The
 * subjects come from the scene (src/scene/world.js, followSubject); this module only writes the panel, so
 * it can be tested on numbers chosen by hand. Distances on the map are in units of the map (u) and times in
 * seconds of the model (s); planets and stars use their physical values. */
import { belt, comet, planet, star } from './succede/bodies.js';
import { service, ship, station } from './succede/crafts.js';
import { ground } from './succede/ground.js';

/** The panel of a subject: tag, title, rows of [label, value], the concept with its unit, and the buttons
 * the object allows (catalogue, exercises). */
export function whatHappens(x) {
    if (x.ground) return ground(x);
    if (x.kind === 'ship') return ship(x);
    if (x.kind === 'station') return station(x);
    if (x.kind === 'service') return service(x);
    if (x.kind === 'planet') return planet(x);
    if (x.kind === 'star') return star(x);
    if (x.kind === 'comet') return comet(x);
    if (x.kind === 'belt') return belt(x);
    throw new Error('oggetto sconosciuto: ' + x.kind);
}
