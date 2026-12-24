/** Forms, habitats and the pools each family of planets draws from. */

/** Body plans. `size` is the scale of the mesh at 1 g; `count` the number of individuals on the surface. */
export const FORMS = Object.freeze({
    ciuffo: { kind: 'plant', mesh: 'tuft', label: 'erba a ciuffi', size: 1.15, count: [150, 240], habitat: 'pianura' },
    felce: { kind: 'plant', mesh: 'frond', label: 'felce a rosetta', size: 1.25, count: [50, 100], habitat: 'riva' },
    albero: { kind: 'plant', mesh: 'tree', label: 'albero a ombrello', size: 1.35, count: [24, 46], habitat: 'altura' },
    colonna: {
        kind: 'plant',
        mesh: 'column',
        label: 'pianta a colonna',
        size: 1.3,
        count: [26, 52],
        habitat: 'pianura'
    },
    cuscino: {
        kind: 'plant',
        mesh: 'cushion',
        label: 'pianta a cuscino',
        size: 1.1,
        count: [70, 140],
        habitat: 'ovunque'
    },
    calice: { kind: 'plant', mesh: 'cup', label: 'organismo a calice', size: 1.3, count: [36, 70], habitat: 'sfiati' },
    crosta: {
        kind: 'plant',
        mesh: 'patch',
        label: 'crosta biologica',
        size: 1.5,
        count: [90, 160],
        habitat: 'pianura'
    },
    pascolatore: {
        kind: 'animal',
        mesh: 'grazer',
        label: 'pascolatore',
        size: 1.5,
        count: [7, 13],
        habitat: 'pianura'
    },
    esapode: { kind: 'animal', mesh: 'hexapod', label: 'esapode', size: 1.3, count: [8, 16], habitat: 'ovunque' },
    volatore: { kind: 'animal', mesh: 'flyer', label: 'volatore', size: 1.6, count: [5, 9], habitat: 'altura' },
    medusa: {
        kind: 'animal',
        mesh: 'floater',
        label: 'medusa galleggiante',
        size: 1.5,
        count: [8, 14],
        habitat: 'mare'
    },
    // Forms added in 1.63.0.
    arbusto: { kind: 'plant', mesh: 'shrub', label: 'arbusto', size: 1.2, count: [60, 130], habitat: 'altura' },
    canneto: { kind: 'plant', mesh: 'reed', label: 'canna di riva', size: 1.25, count: [60, 120], habitat: 'riva' },
    fungo: { kind: 'fungus', mesh: 'fungus', label: 'fungo', size: 1.1, count: [30, 70], habitat: 'ovunque' },
    saltatore: { kind: 'animal', mesh: 'hopper', label: 'saltatore', size: 1.1, count: [10, 22], habitat: 'pianura' },
    serpentino: {
        kind: 'animal',
        mesh: 'crawler',
        label: 'animale strisciante',
        size: 1.2,
        count: [6, 12],
        habitat: 'ovunque'
    },
    cacciatore: {
        kind: 'animal',
        mesh: 'hunter',
        label: 'cacciatore a quattro zampe',
        size: 1.6,
        count: [3, 6],
        habitat: 'pianura'
    },
    bipede: { kind: 'animal', mesh: 'biped', label: 'corridore bipede', size: 1.8, count: [2, 5], habitat: 'ovunque' },
    ottopode: { kind: 'animal', mesh: 'octopod', label: 'ottopode', size: 1, count: [4, 8], habitat: 'riva' }
});

export const HABITATS = Object.freeze({
    riva: 'riva del mare',
    pianura: 'pianure',
    altura: 'alture',
    mare: 'mare aperto',
    sfiati: 'zone calde',
    ovunque: 'tutto il paesaggio'
});

/** Forms available to each family; the card's atmosphere and sea then filter them. */
export const POOLS = {
    terrestrial: { plants: ['albero', 'felce', 'ciuffo'], animals: ['pascolatore', 'esapode', 'volatore'] },
    oceanic: { plants: ['albero', 'ciuffo', 'felce'], animals: ['medusa', 'volatore', 'esapode'] },
    volcanic: { plants: ['calice', 'ciuffo', 'felce'], animals: ['esapode', 'volatore'] },
    arctic: { plants: ['cuscino', 'crosta'], animals: ['esapode', 'medusa'] },
    desert: { plants: ['colonna', 'crosta', 'cuscino'], animals: ['esapode'] },
    barren: { plants: [], animals: [] }
};

/** Minimum atmosphere density for flying, minimum sea level for floating colonies. */
export const FLIGHT_DENSITY = 0.45,
    FLOAT_SEA = 0.3;

/** Roles in the food web (1.63.0) and their trophic level: producers 1, consumers of producers 2, predators 3.
 * Decomposers feed on the remains of every level and are given level 0. */
export const ROLES = Object.freeze({ produttore: 1, erbivoro: 2, filtratore: 2, predatore: 3, decompositore: 0 });

/** Species of a planet from 1.63.0 on: about RICHNESS species on the planets with air and water, fewer on
 * cold and dry planets with thin air; the forms are drawn from EXTRA_POOLS, where a form listed twice is
 * drawn twice as often. */
export const RICHNESS = Object.freeze({ terrestrial: 22, oceanic: 20, volcanic: 14, arctic: 10, desert: 8, barren: 0 });

export const EXTRA_POOLS = {
    terrestrial: {
        plants: [
            'albero',
            'albero',
            'arbusto',
            'arbusto',
            'felce',
            'ciuffo',
            'ciuffo',
            'cuscino',
            'canneto',
            'fungo',
            'fungo'
        ],
        animals: [
            'pascolatore',
            'pascolatore',
            'saltatore',
            'esapode',
            'esapode',
            'serpentino',
            'volatore',
            'volatore',
            'cacciatore',
            'bipede',
            'ottopode'
        ]
    },
    oceanic: {
        plants: ['albero', 'albero', 'felce', 'ciuffo', 'arbusto', 'canneto', 'canneto', 'fungo', 'crosta'],
        animals: [
            'medusa',
            'medusa',
            'volatore',
            'volatore',
            'esapode',
            'ottopode',
            'ottopode',
            'serpentino',
            'saltatore',
            'cacciatore'
        ]
    },
    volcanic: {
        plants: ['calice', 'calice', 'ciuffo', 'felce', 'fungo', 'crosta', 'arbusto'],
        animals: ['esapode', 'esapode', 'serpentino', 'volatore', 'ottopode', 'bipede']
    },
    arctic: {
        plants: ['cuscino', 'cuscino', 'crosta', 'ciuffo', 'fungo', 'arbusto'],
        animals: ['esapode', 'medusa', 'saltatore', 'serpentino', 'cacciatore']
    },
    desert: {
        plants: ['colonna', 'colonna', 'crosta', 'cuscino', 'arbusto', 'fungo'],
        animals: ['esapode', 'serpentino', 'saltatore', 'ottopode']
    }
};

export const HABITAT_CHOICES = {
    ciuffo: ['pianura', 'altura', 'riva'],
    felce: ['riva', 'altura', 'ovunque'],
    albero: ['altura', 'pianura', 'riva'],
    arbusto: ['altura', 'pianura', 'ovunque'],
    colonna: ['pianura', 'altura'],
    cuscino: ['ovunque', 'altura'],
    calice: ['sfiati'],
    crosta: ['pianura', 'altura', 'ovunque'],
    fungo: ['ovunque', 'riva', 'altura'],
    canneto: ['riva'],
    pascolatore: ['pianura', 'altura'],
    saltatore: ['pianura', 'ovunque'],
    esapode: ['ovunque', 'pianura', 'altura'],
    serpentino: ['ovunque', 'riva'],
    volatore: ['altura', 'riva'],
    medusa: ['mare'],
    cacciatore: ['pianura', 'altura'],
    bipede: ['ovunque', 'pianura'],
    ottopode: ['riva', 'altura']
};

export const ROLE_CHOICES = {
    pascolatore: ['erbivoro'],
    saltatore: ['erbivoro'],
    esapode: ['erbivoro', 'erbivoro', 'predatore'],
    serpentino: ['predatore', 'erbivoro'],
    volatore: ['erbivoro', 'predatore'],
    medusa: ['filtratore'],
    cacciatore: ['predatore'],
    bipede: ['predatore'],
    ottopode: ['predatore']
};

/** Large animals need air dense enough to breathe and to carry heat away; shore reeds need a sea. */
export const LARGE = new Set(['pascolatore', 'cacciatore', 'bipede']);
