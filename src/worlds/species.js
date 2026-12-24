/** Species of the explorable planets, derived from the identity card (src/worlds/genome.js).
 * The card decides which forms can live on a planet (family, atmosphere, sea), their colour (star type),
 * their proportions (gravity) and the adaptations described in the exploration diary. These are
 * illustrative hypotheses, inspired by published speculation on life on other worlds, not predictions. */
import { seededRandom } from '../scene/systems.js';
import { FLIGHT_DENSITY, FLOAT_SEA, FORMS, HABITATS, POOLS } from './species/forms.js';
import { colourEpithet, ENDINGS, mix, PLACE_EPITHETS, ROOTS, shiftHue, shuffled, SYLLABLES } from './species/names.js';
import { climateTrait, FORM_TRAIT, gravityTrait, PIGMENT_TRAIT } from './species/traits.js';

/** Species list of one genome. `names` is the set of genera already used, so names stay unique. */
export function speciesOf(g, names = new Set()) {
    const r = seededRandom(g.terrain.seed ^ 0x5bec1e5),
        pool = POOLS[g.family],
        d = g.atmosphere.density,
        sea = g.terrain.seaLevel;
    let nPlants = 0,
        nAnimals = 0;
    if (g.family === 'terrestrial') {
        nPlants = 3;
        nAnimals = 2 + (r() < 0.6);
    } else if (g.family === 'oceanic') {
        nPlants = 2 + (r() < 0.6);
        nAnimals = 2 + (r() < 0.5);
    } else if (g.family === 'volcanic') {
        nPlants = 2;
        nAnimals = 1 + (d > 0.75);
    } else if (g.family === 'arctic') {
        nPlants = 1 + (d > 0.3);
        nAnimals = (d >= 0.3) + (sea >= 0.35);
    } else if (g.family === 'desert') {
        nPlants = d < 0.1 ? 1 : 1 + (d > 0.2);
        nAnimals = d >= 0.2 ? 1 : 0;
    }
    const allowed = f =>
        (f !== 'volatore' || d >= FLIGHT_DENSITY) &&
        (f !== 'medusa' || sea >= FLOAT_SEA) &&
        (f !== 'esapode' || g.family !== 'arctic' || d >= 0.3);
    const plants = (g.family === 'desert' && d < 0.1 ? ['crosta'] : shuffled(pool.plants, r))
        .filter(allowed)
        .slice(0, nPlants);
    const animals = shuffled(pool.animals, r).filter(allowed).slice(0, nAnimals);
    return [...plants, ...animals].map((form, k) => {
        const F = FORMS[form],
            kind = F.kind,
            habitat = F.habitat === 'riva' && sea < 0.15 ? 'pianura' : F.habitat;
        // Plants take the card pigment, shifted per species; animals blend ground and pigment colours.
        const color =
            kind === 'plant'
                ? shiftHue(g.palette.pigment, (r() - 0.5) * 46).map(v =>
                      Math.min(1, v * (form === 'crosta' ? 0.8 : 1.15))
                  )
                : form === 'medusa'
                  ? mix(g.palette.water, [0.92, 0.95, 1], 0.6)
                  : form === 'volatore'
                    ? shiftHue(mix(g.palette.pigment, [0.95, 0.9, 0.8], 0.45), 150 + r() * 60)
                    : shiftHue(mix(g.palette.rock, [0.85, 0.8, 0.72], 0.35 + r() * 0.25), (r() - 0.5) * 40);
        const epithet =
            kind === 'plant' && r() < 0.65
                ? colourEpithet(color)
                : g.family === 'arctic'
                  ? 'glacialis'
                  : g.gravity < 0.85 && r() < 0.5
                    ? 'levis'
                    : g.gravity > 1.15 && r() < 0.5
                      ? 'gravis'
                      : PLACE_EPITHETS[habitat];
        // Genera are unique over the galaxy: two planets never share a lineage.
        let genus = '';
        for (let t = 0; t < 80 && (!genus || names.has(genus)); t++) {
            const middle =
                SYLLABLES[Math.floor(r() * SYLLABLES.length)] +
                (t > 20 ? SYLLABLES[Math.floor(r() * SYLLABLES.length)] : '');
            genus = ROOTS[form] + middle + ENDINGS[Math.floor(r() * ENDINGS.length)];
        }
        names.add(genus);
        const name = genus + ' ' + epithet;
        // Taller and slimmer under low gravity, lower and sturdier under high gravity.
        const size = +(F.size * Math.pow(1 / g.gravity, kind === 'plant' ? 0.6 : 0.35)).toFixed(3);
        const traits = [
            FORM_TRAIT[form],
            kind === 'plant' && form !== 'calice' && form !== 'crosta' ? PIGMENT_TRAIT[g.star.type] : null,
            gravityTrait(form, kind, g.gravity),
            climateTrait(kind, g)
        ]
            .filter(Boolean)
            .slice(0, 4);
        const count = Math.round(
            F.count[0] + (F.count[1] - F.count[0]) * r() * (kind === 'plant' ? Math.min(1, 0.45 + d) : 1)
        );
        return {
            id: 's' + k,
            form,
            kind,
            mesh: F.mesh,
            label: F.label,
            habitat,
            habitatName: HABITATS[habitat],
            name,
            color: color.map(v => +v.toFixed(3)),
            size,
            count,
            traits
        };
    });
}

/** Why a planet has no species, for the diary. */
export function lifelessReason(g) {
    return g.atmosphere.density < 0.1
        ? 'Nessuna specie in superficie: senza un’atmosfera apprezzabile l’acqua liquida non resta stabile e la radiazione della stella arriva al suolo senza filtro.'
        : 'Nessuna specie in superficie.';
}
