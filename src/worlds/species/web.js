/** The species added to the first ones, the food web and the endemic species. */
import { seededRandom } from '../../scene/systems.js';
import { biomesOf } from '../biomes.js';
import { BIOME, LIFE } from '../biomes/catalogue.js';
import { bodyPlan } from '../bodyplan/plan.js';
import { speciesOf } from '../species.js';
import {
    EXTRA_POOLS,
    FLIGHT_DENSITY,
    FLOAT_SEA,
    FORMS,
    HABITAT_CHOICES,
    HABITATS,
    LARGE,
    RICHNESS,
    ROLE_CHOICES,
    ROLES
} from './forms.js';
import { colourEpithet, ENDINGS, mix, names, PLACE_EPITHETS, ROOTS, shiftHue, shuffled, SYLLABLES } from './names.js';
import { climateTrait, CROWN, formTrait, gravityTrait, PIGMENT_TRAIT } from './traits.js';

const allowedExtra = (f, g) =>
    (FORMS[f].kind !== 'animal' || g.atmosphere.density >= 0.2) &&
    (!LARGE.has(f) || g.atmosphere.density >= 0.35) &&
    (f !== 'volatore' || g.atmosphere.density >= FLIGHT_DENSITY) &&
    (f !== 'medusa' || g.terrain.seaLevel >= FLOAT_SEA) &&
    (f !== 'canneto' || g.terrain.seaLevel >= 0.15);

const roleOf = (form, kind) =>
    kind === 'fungus'
        ? 'decompositore'
        : kind === 'plant'
          ? 'produttore'
          : form === 'medusa'
            ? 'filtratore'
            : 'erbivoro';

const consumer = sp => sp.role === 'erbivoro' || sp.role === 'filtratore';

/** Species added to a planet in 1.63.0, after the `legacy` ones of speciesOf, with their own random source,
 * so the species of the earlier versions keep names, colours and numbers. */
export function extraSpecies(g, legacy, used = new Set()) {
    const r = seededRandom(g.terrain.seed ^ 0xb10de),
        d = g.atmosphere.density,
        sea = g.terrain.seaLevel,
        pool = EXTRA_POOLS[g.family];
    if (!pool || !legacy.length || d < 0.1) return [];
    const thin = g.family === 'arctic' || g.family === 'desert' ? Math.min(1.2, Math.max(0.45, d / 0.35)) : 1;
    const target = Math.min(
        24,
        Math.max(legacy.length, Math.round(RICHNESS[g.family] * thin) + Math.floor(r() * 3) - 1)
    );
    const animals =
        d < 0.2 ? 0 : Math.round(target * (thin < 1 || g.family === 'arctic' || g.family === 'desert' ? 0.35 : 0.42));
    const had = legacy.filter(sp => sp.kind === 'animal').length,
        plants = Math.max(0, target - animals - (legacy.length - had)),
        more = Math.max(0, animals - had);
    const draw = list => {
        const ok = list.filter(f => allowedExtra(f, g));
        return ok.length ? ok[Math.floor(r() * ok.length)] : null;
    };
    const picks = [];
    for (let k = 0; k < plants; k++) {
        const f = draw(pool.plants);
        if (f) picks.push({ form: f, role: roleOf(f, FORMS[f].kind) });
    }
    for (let k = 0; k < more; k++) {
        const f = draw(pool.animals);
        if (f) {
            const c = ROLE_CHOICES[f];
            picks.push({ form: f, role: c[Math.floor(r() * c.length)] });
        }
    }
    // Predators are a fraction of the consumers: about one predator species every two and a half.
    const eaters =
            legacy.filter(sp => sp.kind === 'animal').length +
            picks.filter(p => p.role === 'erbivoro' || p.role === 'filtratore').length,
        quota = Math.floor(eaters / 2.5);
    let hunters = 0;
    const kept = picks.filter(p => {
        if (p.role !== 'predatore') return true;
        if (hunters < quota) {
            hunters++;
            return true;
        }
        if (ROLE_CHOICES[p.form].includes('erbivoro')) {
            p.role = 'erbivoro';
            return true;
        }
        return false;
    });
    return kept.map(({ form, role }, j) => {
        const F = FORMS[form],
            kind = F.kind,
            choices = HABITAT_CHOICES[form];
        let habitat = choices[Math.floor(r() * choices.length)];
        if (habitat === 'riva' && sea < 0.15) habitat = form === 'ottopode' ? 'altura' : 'pianura';
        const color =
            kind === 'plant'
                ? shiftHue(g.palette.pigment, (r() - 0.5) * 60).map(v =>
                      Math.min(1, v * (form === 'crosta' ? 0.8 : form === 'canneto' ? 0.95 : 1.15))
                  )
                : kind === 'fungus'
                  ? shiftHue(mix(g.palette.rock, [0.92, 0.86, 0.74], 0.5 + r() * 0.3), (r() - 0.5) * 80)
                  : form === 'medusa'
                    ? mix(g.palette.water, [0.92, 0.95, 1], 0.5 + r() * 0.2)
                    : form === 'volatore'
                      ? shiftHue(mix(g.palette.pigment, [0.95, 0.9, 0.8], 0.45), 150 + r() * 60)
                      : role === 'predatore'
                        ? shiftHue(mix(g.palette.rock, [0.7, 0.6, 0.5], 0.25 + r() * 0.2), (r() - 0.5) * 60).map(
                              v => v * 0.85
                          )
                        : shiftHue(mix(g.palette.rock, [0.85, 0.8, 0.72], 0.35 + r() * 0.25), (r() - 0.5) * 50);
        const epithet =
            kind !== 'animal' && r() < 0.5
                ? colourEpithet(color)
                : role === 'predatore' && r() < 0.4
                  ? 'ferox'
                  : g.family === 'arctic'
                    ? 'glacialis'
                    : g.gravity < 0.85 && r() < 0.5
                      ? 'levis'
                      : g.gravity > 1.15 && r() < 0.5
                        ? 'gravis'
                        : PLACE_EPITHETS[habitat];
        let genus = '';
        for (let t = 0; t < 80 && (!genus || used.has(genus)); t++) {
            const middle =
                SYLLABLES[Math.floor(r() * SYLLABLES.length)] +
                (t > 20 ? SYLLABLES[Math.floor(r() * SYLLABLES.length)] : '');
            genus = ROOTS[form] + middle + ENDINGS[Math.floor(r() * ENDINGS.length)];
        }
        used.add(genus);
        const size = +(F.size * Math.pow(1 / g.gravity, kind === 'animal' ? 0.35 : 0.6)).toFixed(3);
        // Predators of forms that also graze (hexapods, crawlers, flyers) are half as many as the grazers of the form.
        const drawn = F.count[0] + (F.count[1] - F.count[0]) * r(),
            count =
                kind !== 'animal'
                    ? Math.round(drawn * 2.4 * Math.min(1, 0.45 + d))
                    : role === 'predatore' && ROLE_CHOICES[form].length > 1
                      ? Math.max(2, Math.round(drawn * 0.5))
                      : Math.round(drawn);
        // The first trait, that of the form, is written with the body plan (foodWeb).
        const traits = [
            null,
            kind === 'plant' && form !== 'calice' && form !== 'crosta' ? PIGMENT_TRAIT[g.star.type] : null,
            gravityTrait(form, kind, g.gravity),
            climateTrait(kind, g)
        ];
        return {
            id: 's' + (legacy.length + j),
            form,
            kind,
            mesh: F.mesh,
            label: F.label,
            habitat,
            habitatName: HABITATS[habitat],
            name: genus + ' ' + epithet,
            color: color.map(v => +v.toFixed(3)),
            size,
            count,
            traits,
            role,
            reach: 100
        };
    });
}

/** Body plan, role, trophic level and diet of every species of a planet (1.63.0). Diets join species of the
 * same planet: consumers eat producers, preferably of their own habitat; predators eat consumers. */
function foodWeb(g, list) {
    const r = seededRandom(g.terrain.seed ^ 0xf00d5),
        producers = list.filter(sp => sp.kind === 'plant');
    list.forEach((sp, k) => {
        sp.role ||= roleOf(sp.form, sp.kind);
        sp.reach ||= 78;
        sp.level = ROLES[sp.role];
        sp.plan = bodyPlan(sp.form, seededRandom((g.terrain.seed ^ 0xb0d7) + Math.imul(k + 1, 0x9e3779b1)), g);
        if (sp.form === 'albero') sp.label = CROWN[sp.plan.crown][0];
    });
    for (const sp of list) {
        let menu = [];
        if (sp.role === 'erbivoro') {
            const near = producers.filter(
                p => p.habitat === sp.habitat || p.habitat === 'ovunque' || sp.habitat === 'ovunque'
            );
            menu = near.length ? near : producers;
        } else if (sp.role === 'predatore') {
            const prey = list.filter(consumer),
                near =
                    sp.form === 'ottopode'
                        ? prey.filter(p => ['riva', 'mare', 'ovunque', 'bassofondo'].includes(p.habitat))
                        : prey;
            menu = near.length ? near : prey;
        }
        sp.diet = shuffled(menu, r)
            .slice(0, Math.min(menu.length, 1 + Math.floor(r() * 3)))
            .map(p => p.id);
        const meal = names(sp.diet.map(id => list.find(p => p.id === id).name));
        const role =
            sp.role === 'erbivoro'
                ? `Erbivoro: si nutre di ${meal}.`
                : sp.role === 'predatore'
                  ? `Predatore: caccia ${meal}.`
                  : sp.role === 'filtratore'
                    ? 'Filtratore: trattiene con i tentacoli il plancton, cioè alghe e animali microscopici sospesi nell’acqua.'
                    : sp.role === 'decompositore'
                      ? 'Decompositore: si nutre dei resti di piante e animali e ne restituisce i nutrienti al suolo.'
                      : null;
        sp.traits = [formTrait(sp.form, sp.plan), role, ...sp.traits.slice(1)].filter(Boolean).slice(0, 5);
    }
    return list;
}

/** Species of all the planets, in planet order; genera are unique over the whole galaxy. The species of the
 * versions before 1.63.0 are made first for every planet, so their genera do not change. */
export function allSpecies(genomes) {
    const used = new Set(),
        base = genomes.map(g => speciesOf(g, used));
    return base.map((list, i) => foodWeb(genomes[i], [...list, ...extraSpecies(genomes[i], list, used)]));
}

/** Endemic species of the biomes (1.72.0): on a planet with life, one species for every biome other than the
 * one of the planet's own style that has a life of its own (LIFE in src/worlds/biomes.js), with one of the forms
 * of that biome that the physics of the planet allows. Its habitat is the biome; the camouflage of the animals
 * and the colour of the plants take a share of the colour of the ground there. `list` are the species of the
 * planet, so the identifiers follow theirs, and `used` the genera of the galaxy, so the names stay unique. */
export function endemicSpecies(g, list, used = new Set()) {
    const r = seededRandom(g.terrain.seed ^ 0xe4d3a1c),
        out = [];
    if (!list.length) return out;
    for (const id of biomesOf(g).slice(1)) {
        const L = LIFE[id],
            b = BIOME[id];
        if (!L) continue;
        const forms = L.forms.filter(f => allowedExtra(f, g));
        if (!forms.length) continue;
        const form = forms[Math.floor(r() * forms.length)],
            F = FORMS[form],
            kind = F.kind,
            choices = ROLE_CHOICES[form],
            role = kind === 'animal' ? choices[Math.floor(r() * choices.length)] : roleOf(form, kind);
        const own =
            kind === 'plant'
                ? shiftHue(g.palette.pigment, (r() - 0.5) * 60).map(v =>
                      Math.min(1, v * (form === 'crosta' ? 0.8 : 1.1))
                  )
                : kind === 'fungus'
                  ? shiftHue(mix(g.palette.rock, [0.92, 0.86, 0.74], 0.5 + r() * 0.3), (r() - 0.5) * 80)
                  : form === 'volatore'
                    ? shiftHue(mix(g.palette.pigment, [0.95, 0.9, 0.8], 0.45), 150 + r() * 60)
                    : shiftHue(mix(g.palette.rock, [0.85, 0.8, 0.72], 0.35 + r() * 0.25), (r() - 0.5) * 50);
        const color = b.tone ? mix(own, b.tone, kind === 'animal' ? 0.35 : 0.15) : own;
        let genus = '';
        for (let t = 0; t < 80 && (!genus || used.has(genus)); t++) {
            const middle =
                SYLLABLES[Math.floor(r() * SYLLABLES.length)] +
                (t > 20 ? SYLLABLES[Math.floor(r() * SYLLABLES.length)] : '');
            genus = ROOTS[form] + middle + ENDINGS[Math.floor(r() * ENDINGS.length)];
        }
        used.add(genus);
        const size = +(F.size * Math.pow(1 / g.gravity, kind === 'animal' ? 0.35 : 0.6)).toFixed(3),
            count = Math.round(F.count[0] + (F.count[1] - F.count[0]) * r());
        // The first trait, that of the form, and the second, that of the role, are written with the diet below.
        const traits = [
            null,
            L.trait,
            kind === 'plant' && form !== 'calice' && form !== 'crosta' ? PIGMENT_TRAIT[g.star.type] : null,
            gravityTrait(form, kind, g.gravity),
            climateTrait(kind, g)
        ];
        out.push({
            id: 's' + (list.length + out.length),
            form,
            kind,
            mesh: F.mesh,
            label: F.label,
            habitat: L.habitats[0],
            habitatName: b.name.toLowerCase() + ', endemica',
            name: genus + ' ' + L.epithet,
            color: color.map(v => +v.toFixed(3)),
            size,
            count,
            traits,
            role,
            biome: id
        });
    }
    // Body plan and diet: herbivores eat the plants of their biome, or else those of their habitat; predators the
    // consumers of their biome, or else those of the planet.
    const all = [...list, ...out],
        w = seededRandom(g.terrain.seed ^ 0xe4d3f00);
    out.forEach((sp, j) => {
        const k = list.length + j;
        sp.level = ROLES[sp.role];
        sp.plan = bodyPlan(sp.form, seededRandom((g.terrain.seed ^ 0xb0d7) + Math.imul(k + 1, 0x9e3779b1)), g);
        if (sp.form === 'albero') sp.label = CROWN[sp.plan.crown][0];
        let menu = [];
        if (sp.role === 'erbivoro') {
            const plants = all.filter(p => p.kind === 'plant'),
                here = plants.filter(p => p.biome === sp.biome),
                near = plants.filter(p => !p.biome && (p.habitat === sp.habitat || p.habitat === 'ovunque'));
            menu = here.length ? here : near.length ? near : plants;
        } else if (sp.role === 'predatore') {
            const prey = all.filter(p => p !== sp && consumer(p)),
                here = prey.filter(p => p.biome === sp.biome);
            menu = here.length ? here : prey;
        }
        sp.diet = shuffled(menu, w)
            .slice(0, Math.min(menu.length, 1 + Math.floor(w() * 3)))
            .map(p => p.id);
        const meal = names(sp.diet.map(id => all.find(p => p.id === id).name));
        const role =
            sp.role === 'erbivoro'
                ? `Erbivoro: si nutre di ${meal}.`
                : sp.role === 'predatore'
                  ? `Predatore: caccia ${meal}.`
                  : sp.role === 'decompositore'
                    ? 'Decompositore: si nutre dei resti di piante e animali e ne restituisce i nutrienti al suolo.'
                    : null;
        sp.traits = [formTrait(sp.form, sp.plan), role, ...sp.traits.slice(1)].filter(Boolean).slice(0, 5);
    });
    return out;
}

/** Endemic species of all the planets (1.72.0), after every species of `species`, so the genera stay unique. */
export function allEndemics(genomes, species) {
    const used = new Set(species.flat().map(sp => sp.name.split(' ')[0]));
    return genomes.map((g, i) => endemicSpecies(g, species[i], used));
}
