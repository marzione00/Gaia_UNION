/** The biomes of the planets: relief, colours, stones and text of each. */

export const SAND = [0.84, 0.78, 0.62],
    SNOW = [0.88, 0.93, 0.98];

/** Vegetation of each family on the earlier surfaces (colorAt). */
export const FAMILY_GREEN = { terrestrial: 0.85, oceanic: 0.6, volcanic: 0.15 };

/** Whether the physics of planet g allows biome b: a least density of the air, a least share of the surface
 * under the sea, a greatest density of the air. */
export const allows = (g, b) =>
    !b.needs ||
    ((b.needs.air === undefined || g.atmosphere.density >= b.needs.air) &&
        (b.needs.sea === undefined || g.terrain.seaLevel >= b.needs.sea) &&
        (b.needs.thin === undefined || g.atmosphere.density < b.needs.thin));

/** Kinds of ground. shape: terrain style and scale (scene units per unit of the style); relief: height range in
 * scene units (1st to 99th percentile) on a planet of middle relief; flat: the cell is flattened towards the
 * sea ('mare') or the floor of the cell ('fondo'), keeping a share q of the height; detail: amplitude of the
 * fine relief; tone and toneMix: colour of the ground; veg: vegetation cover (family value when absent) and
 * vegTone: its colour mixed with the pigment of the planet; snow: snow cover on arctic planets; rough:
 * roughness of the ground; rocks: rocks per chunk of 64 × 64 units, size, and shares of boulders, slabs and
 * spires; prefer: preferred ground, by height ('basso', 'alto', 'medio'), slope ('ripido', 'piano') or
 * nearness to the sea ('umido'); needs: the physics the biome requires (allows); base: only as the
 * planet's own style; rare: share of the planets of its families that may draw it. */
export const BIOMES = Object.freeze([
    {
        id: 'prateria',
        name: 'Prateria',
        families: ['terrestrial'],
        shape: ['pianura', 520],
        relief: 6,
        detail: 0.5,
        veg: 0.85,
        rocks: [2, 1, [1, 0.3, 0]],
        prefer: 'basso',
        about: 'Pianura alluvionale coperta di vegetazione bassa e continua, con canali poco incisi dove scorre l’acqua delle piene.'
    },
    {
        id: 'colline',
        name: 'Colline',
        families: ['terrestrial'],
        shape: ['colline', 380],
        relief: 22,
        detail: 0.8,
        veg: 0.8,
        rocks: [3, 1, [1, 0.3, 0]],
        prefer: 'medio',
        about: 'Colline arrotondate dall’erosione, con valli fluviali sinuose fra un rilievo e l’altro.'
    },
    {
        id: 'gradoni',
        name: 'Gradoni',
        families: ['terrestrial'],
        shape: ['terrazze', 330],
        relief: 26,
        detail: 0.6,
        veg: 0.6,
        rocks: [6, 1.1, [0.4, 1, 0]],
        prefer: 'alto',
        about: 'Versanti a gradini formati da strati di roccia di diversa durezza: gli strati teneri si erodono e quelli duri restano come ripiani.'
    },
    {
        id: 'foresta',
        name: 'Foresta',
        families: ['terrestrial', 'oceanic'],
        shape: ['colline', 300],
        relief: 12,
        detail: 0.7,
        veg: 1,
        vegTone: [[0.06, 0.1, 0.05], 0.35],
        rocks: [3, 1, [1, 0.2, 0]],
        prefer: 'medio',
        needs: { air: 0.35 },
        about: 'Rilievi dolci sotto una copertura vegetale fitta, dove l’umidità del suolo sostiene la produzione primaria più alta della zona.'
    },
    {
        id: 'brughiera',
        name: 'Brughiera',
        families: ['terrestrial'],
        shape: ['colline', 460],
        relief: 14,
        detail: 1.1,
        veg: 0.55,
        vegTone: [[0.42, 0.27, 0.33], 0.45],
        tone: [0.5, 0.46, 0.42],
        toneMix: 0.3,
        rocks: [14, 1.1, [1, 0.5, 0]],
        prefer: 'alto',
        about: 'Rilievi ondulati su suoli poveri e acidi, con arbusti bassi e affioramenti di roccia.'
    },
    {
        id: 'palude',
        name: 'Palude',
        families: ['terrestrial'],
        shape: ['pianura', 260],
        relief: 2,
        flat: ['mare', 0.25],
        detail: 0.25,
        veg: 0.95,
        vegTone: [[0.1, 0.12, 0.07], 0.4],
        rough: 0.62,
        rocks: [0, 1, [1, 0, 0]],
        prefer: 'umido',
        needs: { sea: 0.25 },
        about: 'Terreno quasi piano poco sopra il livello del mare, saturo d’acqua, con vegetazione scura e densa.'
    },
    {
        id: 'calanchi',
        name: 'Calanchi',
        families: ['terrestrial'],
        shape: ['fiordi', 170],
        relief: 16,
        detail: 0.5,
        veg: 0.12,
        tone: [0.78, 0.72, 0.62],
        toneMix: 0.55,
        rocks: [2, 0.8, [1, 0.4, 0]],
        prefer: 'ripido',
        about: 'Rete fitta di creste e solchi scavati dall’acqua di ruscellamento in rocce argillose poco permeabili.'
    },
    {
        id: 'steppa',
        name: 'Steppa',
        families: ['terrestrial'],
        shape: ['pianura', 620],
        relief: 6,
        detail: 0.5,
        veg: 0.45,
        vegTone: [[0.76, 0.66, 0.4], 0.5],
        rocks: [4, 0.9, [1, 0.3, 0]],
        prefer: 'piano',
        needs: { air: 0.3 },
        about: 'Pianura ampia e asciutta con vegetazione rada; le piogge scarse limitano la copertura del suolo.'
    },
    {
        id: 'massi',
        name: 'Campo di massi',
        families: ['terrestrial', 'oceanic', 'desert', 'barren', 'arctic', 'volcanic'],
        shape: ['colate', 240],
        relief: 10,
        detail: 1.6,
        veg: 0.3,
        snow: 0.3,
        rocks: [60, 1.5, [1, 0.25, 0.05]],
        rare: 0.45,
        prefer: 'ripido',
        about: 'Campo di massi staccati dai versanti per frantumazione meccanica e accumulati su un terreno irregolare.'
    },
    {
        id: 'mesa',
        name: 'Mesa',
        families: ['terrestrial', 'desert'],
        shape: ['mesa', 360],
        relief: 30,
        detail: 0.7,
        veg: 0.2,
        tone: [0.66, 0.44, 0.3],
        toneMix: 0.3,
        rocks: [10, 1.2, [0.6, 0.6, 0.2]],
        prefer: 'alto',
        about: 'Rilievi tabulari con cima piatta e pareti ripide: uno strato resistente in cima protegge la roccia più tenera sottostante.'
    },
    {
        id: 'arcipelago',
        name: 'Arcipelago',
        families: ['oceanic'],
        shape: ['arcipelago', 440],
        relief: 24,
        detail: 0.8,
        veg: 0.6,
        rocks: [3, 1, [1, 0.4, 0]],
        prefer: 'umido',
        about: 'Isole e bracci di mare fra rilievi in parte sommersi.'
    },
    {
        id: 'atollo',
        name: 'Atolli',
        families: ['oceanic'],
        shape: ['atollo', 560],
        relief: 14,
        detail: 0.5,
        veg: 0.55,
        rocks: [2, 0.9, [1, 0.3, 0]],
        prefer: 'umido',
        about: 'Anelli di scogliera intorno a lagune poco profonde, resti di antichi coni sprofondati.'
    },
    {
        id: 'fiordi',
        name: 'Fiordi',
        families: ['oceanic'],
        shape: ['fiordi', 420],
        relief: 40,
        detail: 1,
        veg: 0.5,
        rocks: [6, 1.2, [0.7, 0.6, 0.1]],
        prefer: 'ripido',
        about: 'Valli strette e profonde scavate dai ghiacci e poi invase dal mare.'
    },
    {
        id: 'laguna',
        name: 'Laguna',
        families: ['oceanic'],
        shape: ['arcipelago', 300],
        relief: 3,
        flat: ['mare', 0.3],
        detail: 0.2,
        veg: 0.3,
        tone: SAND,
        toneMix: 0.45,
        rocks: [1, 0.8, [1, 0, 0]],
        prefer: 'umido',
        needs: { sea: 0.3 },
        about: 'Specchi d’acqua bassi separati dal mare da cordoni di sabbia e isolotti piatti.'
    },
    {
        id: 'scogliera',
        name: 'Scogliere',
        families: ['oceanic'],
        shape: ['altopiano', 340],
        relief: 24,
        detail: 1.1,
        veg: 0.45,
        rocks: [14, 1.2, [0.4, 1, 0]],
        prefer: 'medio',
        about: 'Coste alte e tavolati di roccia, tagliati da fratture dove il mare erode la base dei versanti.'
    },
    {
        id: 'salmastra',
        name: 'Palude salmastra',
        families: ['oceanic'],
        shape: ['pianura', 280],
        relief: 2,
        flat: ['mare', 0.2],
        detail: 0.2,
        veg: 0.75,
        vegTone: [[0.42, 0.42, 0.22], 0.35],
        rough: 0.62,
        rocks: [0, 1, [1, 0, 0]],
        prefer: 'umido',
        needs: { sea: 0.3 },
        about: 'Piana costiera inondata dalle maree, con acqua salmastra e vegetazione tollerante al sale.'
    },
    {
        id: 'dune-costiere',
        name: 'Dune costiere',
        families: ['oceanic'],
        shape: ['dune', 720],
        relief: 8,
        detail: 0.2,
        veg: 0.15,
        tone: [0.88, 0.8, 0.62],
        toneMix: 0.6,
        rocks: [0, 1, [1, 0, 0]],
        prefer: 'basso',
        about: 'Cordoni di dune formati dalla sabbia che il vento solleva dalle spiagge.'
    },
    {
        id: 'altopiano-vulcanico',
        name: 'Altopiano vulcanico',
        families: ['oceanic'],
        shape: ['vulcani', 900],
        relief: 26,
        detail: 0.9,
        veg: 0.4,
        tone: [0.2, 0.19, 0.19],
        toneMix: 0.35,
        rocks: [6, 1.1, [0.8, 0.3, 0.2]],
        prefer: 'alto',
        about: 'Tavolato di lave antiche con coni isolati, ancora ben conservati sopra il livello del mare.'
    },
    {
        id: 'erg',
        name: 'Erg',
        families: ['desert'],
        shape: ['dune', 820],
        relief: 14,
        detail: 0.15,
        tone: [0.88, 0.72, 0.5],
        toneMix: 0.45,
        rough: 0.8,
        rocks: [0, 1, [1, 0, 0]],
        prefer: 'piano',
        needs: { air: 0.05 },
        about: 'Mare di dune: la sabbia si accumula in creste parallele orientate dal vento dominante.'
    },
    {
        id: 'reg',
        name: 'Reg',
        families: ['desert'],
        shape: ['pianura', 560],
        relief: 4,
        detail: 0.4,
        tone: [0.42, 0.32, 0.26],
        toneMix: 0.35,
        rocks: [50, 0.45, [1, 0.2, 0]],
        prefer: 'piano',
        about: 'Pianura di ciottoli: il vento ha asportato la sabbia fine e lasciato in superficie i frammenti più pesanti.'
    },
    {
        id: 'canyon',
        name: 'Canyon',
        families: ['desert'],
        shape: ['canyon', 420],
        relief: 42,
        detail: 0.8,
        tone: [0.7, 0.42, 0.28],
        toneMix: 0.3,
        rocks: [10, 1.2, [0.6, 0.6, 0.3]],
        prefer: 'alto',
        about: 'Gole profonde incise da corsi d’acqua del passato in un tavolato di roccia stratificata.'
    },
    {
        id: 'salina',
        name: 'Salina',
        families: ['desert'],
        shape: ['banchisa', 300],
        relief: 1,
        flat: ['fondo', 0.08],
        detail: 0.05,
        tone: [0.95, 0.94, 0.9],
        toneMix: 0.9,
        rough: 0.7,
        rocks: [0, 1, [1, 0, 0]],
        prefer: 'basso',
        about: 'Bacino chiuso e piatto: l’acqua evaporata vi ha lasciato una crosta bianca di sali.'
    },
    {
        id: 'yardang',
        name: 'Yardang',
        families: ['desert'],
        shape: ['dorsali', 260],
        relief: 12,
        detail: 0.4,
        tone: [0.74, 0.56, 0.4],
        toneMix: 0.3,
        rocks: [6, 1, [0.3, 0.3, 0.6]],
        prefer: 'medio',
        needs: { air: 0.15 },
        about: 'Dorsali allungate scolpite dal vento, parallele alla sua direzione prevalente.'
    },
    {
        id: 'hamada',
        name: 'Hamada',
        families: ['desert'],
        shape: ['altopiano', 380],
        relief: 12,
        detail: 1,
        tone: [0.36, 0.28, 0.24],
        toneMix: 0.4,
        rocks: [22, 1.2, [0.3, 1, 0]],
        prefer: 'alto',
        about: 'Tavolato roccioso spoglio, con lastre fratturate e poca sabbia.'
    },
    {
        id: 'crateri',
        name: 'Crateri',
        families: ['desert', 'barren'],
        shape: ['crateri', 520],
        relief: 20,
        detail: 0.6,
        rocks: [6, 1, [1, 0.3, 0]],
        prefer: 'piano',
        needs: { thin: 0.2 },
        about: 'Pianura costellata di crateri da impatto; l’atmosfera sottile, o assente, frena poco i meteoriti e cancella lentamente i bordi.'
    },
    {
        id: 'altopiano',
        name: 'Altopiano fratturato',
        families: ['barren'],
        shape: ['altopiano', 360],
        relief: 16,
        detail: 0.8,
        rocks: [12, 1.1, [0.5, 1, 0]],
        prefer: 'alto',
        about: 'Altopiano attraversato da fratture lunghe e strette, aperte dalle tensioni della crosta.'
    },
    {
        id: 'dorsali',
        name: 'Dorsali',
        families: ['barren'],
        shape: ['dorsali', 380],
        relief: 18,
        detail: 0.7,
        rocks: [6, 1, [0.7, 0.5, 0]],
        prefer: 'medio',
        about: 'Dorsali e scarpate parallele, pieghe della crosta formate quando il pianeta si è raffreddato e contratto.'
    },
    {
        id: 'mare-basaltico',
        name: 'Mare basaltico',
        families: ['barren'],
        shape: ['pianura', 400],
        relief: 3,
        flat: ['fondo', 0.3],
        detail: 0.3,
        tone: [0.16, 0.16, 0.17],
        toneMix: 0.55,
        rocks: [2, 1, [1, 0.2, 0]],
        prefer: 'basso',
        about: 'Pianura scura di lave basaltiche molto fluide che hanno riempito un bacino antico.'
    },
    {
        id: 'scarpate',
        name: 'Scarpate',
        families: ['barren'],
        shape: ['dorsali', 640],
        relief: 26,
        detail: 0.8,
        rocks: [10, 1.1, [0.6, 0.7, 0]],
        prefer: 'ripido',
        about: 'Gradini lunghi chilometri nella crosta, sollevati da faglie inverse durante il raffreddamento del pianeta.'
    },
    {
        id: 'regolite',
        name: 'Regolite',
        families: ['barren'],
        shape: ['crateri', 240],
        relief: 6,
        detail: 0.3,
        tone: [0.6, 0.59, 0.57],
        toneMix: 0.35,
        rocks: [5, 0.6, [1, 0, 0]],
        prefer: 'basso',
        about: 'Pianura di polvere e frammenti fini prodotti da miliardi di anni di piccoli impatti, con crateri minuti.'
    },
    {
        id: 'bacino',
        name: 'Bacino da impatto',
        families: ['barren'],
        shape: ['caldera', 520],
        relief: 40,
        detail: 0.7,
        rocks: [6, 1.2, [0.8, 0.4, 0]],
        prefer: 'basso',
        about: 'Grande depressione circondata da un anello di rilievi, prodotta da un impatto di grande energia.'
    },
    {
        id: 'ghiacciaio',
        name: 'Ghiacciaio',
        families: ['arctic'],
        shape: ['ghiacciai', 460],
        relief: 36,
        detail: 0.6,
        snow: 0.8,
        rocks: [4, 1.2, [1, 0.3, 0]],
        prefer: 'alto',
        about: 'Valli occupate da lingue di ghiaccio che scorrono lentamente verso il basso e scavano la roccia.'
    },
    {
        id: 'banchisa',
        name: 'Banchisa',
        families: ['arctic'],
        base: true,
        shape: ['banchisa', 300],
        relief: 4,
        detail: 0.3,
        rocks: [1, 1, [1, 0, 0]],
        prefer: 'umido',
        about: 'Mare gelato: lastre di ghiaccio separate da fratture e creste di compressione.'
    },
    {
        id: 'criovulcani',
        name: 'Criovulcani',
        families: ['arctic'],
        shape: ['criovulcani', 560],
        relief: 30,
        detail: 0.5,
        snow: 0.6,
        rocks: [4, 1, [0.5, 0, 0.8]],
        prefer: 'medio',
        about: 'Coni da cui risalgono acqua, ammoniaca o metano allo stato liquido, che gelano appena escono.'
    },
    {
        id: 'crepacci',
        name: 'Crepacci',
        families: ['arctic'],
        shape: ['altopiano', 150],
        relief: 9,
        detail: 0.3,
        tone: [0.8, 0.9, 0.98],
        toneMix: 0.6,
        snow: 0.5,
        rough: 0.5,
        rocks: [2, 1, [1, 0.3, 0]],
        prefer: 'ripido',
        about: 'Ghiaccio fratturato da crepacci profondi, aperti dove il ghiacciaio si stira su un pendio irregolare.'
    },
    {
        id: 'nevaio',
        name: 'Campo di neve',
        families: ['arctic'],
        shape: ['pianura', 640],
        relief: 4,
        detail: 0.2,
        snow: 0.95,
        rough: 0.7,
        rocks: [1, 0.9, [1, 0, 0]],
        prefer: 'piano',
        about: 'Distesa piana di neve compatta, con poche asperità smussate dal vento.'
    },
    {
        id: 'tundra',
        name: 'Tundra',
        families: ['arctic'],
        shape: ['colline', 520],
        relief: 10,
        detail: 0.6,
        veg: 0.5,
        vegTone: [[0.48, 0.42, 0.3], 0.45],
        snow: 0.15,
        rocks: [6, 1, [1, 0.3, 0]],
        prefer: 'basso',
        needs: { air: 0.3 },
        about: 'Terreno gelato in profondità con vegetazione bassa nella breve stagione calda.'
    },
    {
        id: 'morene',
        name: 'Morene',
        families: ['arctic'],
        shape: ['dorsali', 280],
        relief: 14,
        detail: 1,
        snow: 0.35,
        rocks: [44, 1.2, [1, 0.1, 0]],
        prefer: 'medio',
        about: 'Creste di detriti e massi trasportati e abbandonati dai ghiacciai durante il ritiro.'
    },
    {
        id: 'ghiaccio-azzurro',
        name: 'Ghiaccio azzurro',
        families: ['arctic'],
        shape: ['pianura', 440],
        relief: 4,
        detail: 0.1,
        tone: [0.5, 0.72, 0.9],
        toneMix: 0.85,
        snow: 0,
        rough: 0.3,
        rocks: [1, 1, [1, 0, 0]],
        prefer: 'alto',
        about: 'Ghiaccio antico e compatto, privo di bolle d’aria, messo a nudo dal vento che asporta la neve.'
    },
    {
        id: 'vulcani',
        name: 'Coni vulcanici',
        families: ['volcanic'],
        shape: ['vulcani', 900],
        relief: 50,
        detail: 0.9,
        rocks: [6, 1.1, [0.8, 0.3, 0.2]],
        prefer: 'alto',
        about: 'Campo di coni vulcanici con crateri sommitali e colate recenti.'
    },
    {
        id: 'colate',
        name: 'Colate di lava',
        families: ['volcanic'],
        shape: ['colate', 380],
        relief: 16,
        detail: 1.1,
        tone: [0.1, 0.09, 0.09],
        toneMix: 0.4,
        lava: true,
        rocks: [4, 1, [1, 0.4, 0.1]],
        prefer: 'medio',
        about: 'Colate di lava che scorrono in canali e si raffreddano in superfici rugose.'
    },
    {
        id: 'caldera',
        name: 'Caldera',
        families: ['volcanic'],
        shape: ['caldera', 560],
        relief: 44,
        detail: 0.8,
        rocks: [6, 1.1, [0.8, 0.4, 0.1]],
        prefer: 'basso',
        about: 'Ampia depressione circolare formata dal collasso di un vulcano dopo lo svuotamento della camera magmatica.'
    },
    {
        id: 'cenere',
        name: 'Campo di cenere',
        families: ['volcanic'],
        shape: ['dune', 520],
        relief: 6,
        detail: 0.2,
        veg: 0,
        tone: [0.13, 0.12, 0.12],
        toneMix: 0.7,
        rough: 0.92,
        rocks: [2, 0.8, [1, 0, 0]],
        prefer: 'piano',
        about: 'Distesa di cenere e lapilli caduti dalle eruzioni, modellata dal vento in ondulazioni basse.'
    },
    {
        id: 'fumarole',
        name: 'Fumarole',
        families: ['volcanic'],
        shape: ['altopiano', 260],
        relief: 10,
        detail: 0.7,
        veg: 0,
        tone: [0.8, 0.72, 0.28],
        toneMix: 0.35,
        rocks: [12, 0.9, [1, 0, 0.3]],
        prefer: 'medio',
        about: 'Terreno caldo e fratturato, dove i gas vulcanici escono dal suolo e depositano zolfo giallo.'
    },
    {
        id: 'colonnato',
        name: 'Basalti colonnari',
        families: ['volcanic'],
        shape: ['terrazze', 170],
        relief: 20,
        detail: 0.4,
        veg: 0.05,
        tone: [0.11, 0.11, 0.12],
        toneMix: 0.5,
        rocks: [28, 1, [0, 0.2, 1]],
        prefer: 'ripido',
        about: 'Lava raffreddata lentamente e fratturata in colonne poligonali, che formano gradini e pareti verticali.'
    },
    {
        id: 'foresta-cenere',
        name: 'Foresta su cenere',
        families: ['volcanic'],
        shape: ['colline', 320],
        relief: 12,
        detail: 0.6,
        veg: 0.65,
        vegTone: [[0.08, 0.1, 0.05], 0.25],
        rocks: [3, 1, [1, 0.2, 0]],
        prefer: 'medio',
        needs: { air: 0.6 },
        about: 'Vegetazione pioniera cresciuta sui suoli fertili di cenere vulcanica alterata.'
    }
]);

export const BIOME = Object.freeze(Object.fromEntries(BIOMES.map(b => [b.id, b])));

/** Life of the biomes (1.72.0). forms: the forms an endemic species of the biome may take, if the physics of the
 * planet allows them (src/worlds/species.js); epithet: the second word of its name; trait: its adaptation to the
 * biome, for the diary; flora and fauna: share of the candidate points of a chunk that carry a plant, and chance
 * of a group of animals, on a planet with dense air; habitats: the habitats of the other species of the planet
 * that live in the biome. The biome of the planet's own style has the life of BASE_LIFE and every species of the
 * planet; the biomes of the barren planets have none. */
const LAND = ['pianura', 'altura', 'ovunque'];

export const LIFE = Object.freeze({
    prateria: {
        forms: ['ciuffo', 'saltatore', 'pascolatore', 'fungo'],
        epithet: 'pratensis',
        flora: 1,
        fauna: 0.5,
        habitats: ['pianura', 'riva', 'ovunque'],
        trait: 'Vive soltanto nelle praterie, dove l’erba alta offre cibo e riparo e le piene rinnovano ogni anno il suolo.'
    },
    colline: {
        forms: ['arbusto', 'esapode', 'albero'],
        epithet: 'collina',
        flora: 0.7,
        fauna: 0.35,
        habitats: LAND,
        trait: 'Vive soltanto sulle colline, dove i versanti esposti alla stella e quelli in ombra offrono condizioni diverse a pochi metri di distanza.'
    },
    gradoni: {
        forms: ['arbusto', 'felce', 'saltatore'],
        epithet: 'scalaris',
        flora: 0.6,
        fauna: 0.3,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto sui gradoni: sui ripiani si accumulano suolo e acqua, mentre le pareti fra un ripiano e l’altro restano spoglie.'
    },
    foresta: {
        forms: ['albero', 'fungo', 'felce', 'bipede', 'serpentino'],
        epithet: 'silvatica',
        flora: 1.25,
        fauna: 0.45,
        habitats: ['altura', 'pianura', 'riva', 'ovunque'],
        trait: 'Vive soltanto nella foresta, all’ombra della chioma, dove l’umidità resta alta e la luce arriva filtrata.'
    },
    brughiera: {
        forms: ['arbusto', 'cuscino', 'esapode'],
        epithet: 'ericina',
        flora: 0.55,
        fauna: 0.3,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto nella brughiera, su suoli poveri e acidi: cresce piano e trattiene i pochi nutrienti che trova.'
    },
    palude: {
        forms: ['canneto', 'felce', 'ottopode', 'serpentino'],
        epithet: 'palustris',
        flora: 1.1,
        fauna: 0.4,
        habitats: ['riva', 'pianura', 'ovunque'],
        trait: 'Vive soltanto nella palude, dove il suolo saturo d’acqua contiene poco ossigeno: tessuti spugnosi portano l’aria alle parti sommerse.'
    },
    calanchi: {
        forms: ['crosta', 'esapode', 'cuscino'],
        epithet: 'argillicola',
        flora: 0.2,
        fauna: 0.2,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto sui calanchi, sulle creste di argilla che le piogge erodono a ogni temporale, e colonizza in fretta il suolo appena scoperto.'
    },
    steppa: {
        forms: ['ciuffo', 'pascolatore', 'saltatore', 'colonna'],
        epithet: 'steppica',
        flora: 0.45,
        fauna: 0.55,
        habitats: ['pianura', 'ovunque'],
        trait: 'Vive soltanto nella steppa: sopporta lunghi periodi di siccità e si riprende in fretta dopo le piogge.'
    },
    massi: {
        forms: ['cuscino', 'crosta', 'ottopode', 'esapode'],
        epithet: 'saxatilis',
        flora: 0.3,
        fauna: 0.3,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto fra i massi, negli interstizi dove si raccolgono acqua e detriti e il vento arriva attenuato.'
    },
    mesa: {
        forms: ['colonna', 'arbusto', 'volatore', 'esapode'],
        epithet: 'tabularis',
        flora: 0.3,
        fauna: 0.25,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto in cima alle mesa: le pareti ripide isolano ogni tavolato, così le sue popolazioni restano separate e divergono.'
    },
    arcipelago: {
        forms: ['albero', 'felce', 'volatore', 'ottopode'],
        epithet: 'insularis',
        flora: 0.7,
        fauna: 0.4,
        habitats: ['riva', 'altura', 'pianura', 'ovunque'],
        trait: 'Vive soltanto sulle isole dell’arcipelago: separata dalle popolazioni delle altre isole, ha sviluppato caratteri propri, come i fringuelli delle Galapagos.'
    },
    atollo: {
        forms: ['canneto', 'felce', 'ottopode', 'volatore'],
        epithet: 'anularis',
        flora: 0.55,
        fauna: 0.35,
        habitats: ['riva', 'pianura', 'ovunque'],
        trait: 'Vive soltanto sugli atolli, su sabbie povere di nutrienti, che ricava dagli escrementi degli animali marini e dai resti portati dalle onde.'
    },
    fiordi: {
        forms: ['felce', 'arbusto', 'volatore', 'serpentino'],
        epithet: 'fiordica',
        flora: 0.5,
        fauna: 0.3,
        habitats: ['riva', 'altura', 'ovunque'],
        trait: 'Vive soltanto nei fiordi, sui versanti ripidi bagnati dalla nebbia che sale dal mare stretto fra le pareti.'
    },
    laguna: {
        forms: ['canneto', 'ottopode', 'ciuffo'],
        epithet: 'lagunaris',
        flora: 0.4,
        fauna: 0.4,
        habitats: ['riva', 'ovunque'],
        trait: 'Vive soltanto nella laguna, in acque basse e salmastre dove la salinità cambia con le maree e con le piogge.'
    },
    scogliera: {
        forms: ['cuscino', 'volatore', 'ottopode'],
        epithet: 'rupicola',
        flora: 0.4,
        fauna: 0.35,
        habitats: ['altura', 'riva', 'ovunque'],
        trait: 'Vive soltanto sulle scogliere, aggrappata alla roccia battuta dagli spruzzi salati e dal vento del mare.'
    },
    salmastra: {
        forms: ['canneto', 'ciuffo', 'ottopode', 'serpentino'],
        epithet: 'halophila',
        flora: 0.8,
        fauna: 0.4,
        habitats: ['riva', 'pianura', 'ovunque'],
        trait: 'Vive soltanto nella palude salmastra ed espelle il sale in eccesso attraverso ghiandole, come le piante alofite delle coste terrestri.'
    },
    'dune-costiere': {
        forms: ['ciuffo', 'arbusto', 'saltatore'],
        epithet: 'arenaria',
        flora: 0.3,
        fauna: 0.3,
        habitats: ['riva', 'pianura', 'ovunque'],
        trait: 'Vive soltanto sulle dune costiere, dove il vento sposta di continuo la sabbia e porta il sale del mare.'
    },
    'altopiano-vulcanico': {
        forms: ['arbusto', 'felce', 'volatore', 'esapode'],
        epithet: 'montana',
        flora: 0.5,
        fauna: 0.3,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto sull’altopiano vulcanico, su suoli di lava alterata ricchi di minerali.'
    },
    erg: {
        forms: ['colonna', 'saltatore', 'serpentino'],
        epithet: 'arenicola',
        flora: 0.12,
        fauna: 0.3,
        habitats: ['pianura', 'ovunque'],
        trait: 'Vive soltanto nell’erg, sulla sabbia sciolta delle dune, e si ripara dal calore nelle ore centrali del giorno.'
    },
    reg: {
        forms: ['crosta', 'cuscino', 'esapode'],
        epithet: 'lapidicola',
        flora: 0.2,
        fauna: 0.2,
        habitats: ['pianura', 'ovunque'],
        trait: 'Vive soltanto nel reg, sotto e fra i ciottoli, dove la rugiada del mattino si condensa e resta più a lungo.'
    },
    canyon: {
        forms: ['arbusto', 'felce', 'volatore', 'ottopode'],
        epithet: 'rupestris',
        flora: 0.45,
        fauna: 0.35,
        habitats: LAND,
        trait: 'Vive soltanto nei canyon: sul fondo delle gole l’ombra e l’acqua residua creano un microclima più umido di quello del tavolato.'
    },
    salina: {
        forms: ['crosta', 'esapode'],
        epithet: 'salinaria',
        flora: 0.06,
        fauna: 0.08,
        habitats: ['ovunque'],
        trait: 'Vive soltanto ai margini della salina e tollera concentrazioni di sale che disidraterebbero quasi ogni altro organismo, come gli alofili estremi terrestri.'
    },
    yardang: {
        forms: ['crosta', 'esapode', 'serpentino'],
        epithet: 'eolica',
        flora: 0.12,
        fauna: 0.2,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto fra gli yardang, al riparo delle dorsali scolpite dal vento, dove la sabbia sollevata arriva di rado.'
    },
    hamada: {
        forms: ['cuscino', 'crosta', 'esapode'],
        epithet: 'saxicola',
        flora: 0.15,
        fauna: 0.2,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto sull’hamada, nelle fratture delle lastre di roccia dove si raccolgono polvere e umidità.'
    },
    crateri: {
        forms: ['crosta', 'cuscino'],
        epithet: 'craterica',
        flora: 0.15,
        fauna: 0.05,
        habitats: ['pianura', 'ovunque'],
        trait: 'Vive soltanto nei crateri, sul fondo riparato dal vento, dove di notte l’aria fredda ristagna e l’umidità si deposita.'
    },
    ghiacciaio: {
        forms: ['crosta', 'esapode'],
        epithet: 'glacicola',
        flora: 0.15,
        fauna: 0.1,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto sul ghiacciaio, nel velo d’acqua che si scioglie nelle ore più calde, come le alghe delle nevi terrestri.'
    },
    criovulcani: {
        forms: ['calice', 'crosta', 'esapode'],
        epithet: 'fontinalis',
        flora: 0.3,
        fauna: 0.2,
        habitats: ['altura', 'sfiati', 'ovunque'],
        trait: 'Vive soltanto attorno ai criovulcani, dove i liquidi che risalgono dall’interno portano sostanze disciolte e un po’ di calore.'
    },
    crepacci: {
        forms: ['crosta', 'serpentino'],
        epithet: 'cryophila',
        flora: 0.1,
        fauna: 0.1,
        habitats: ['ovunque'],
        trait: 'Vive soltanto nei crepacci, al riparo dal vento, dove la temperatura resta stabile.'
    },
    nevaio: {
        forms: ['cuscino', 'saltatore', 'esapode'],
        epithet: 'nivalis',
        flora: 0.15,
        fauna: 0.2,
        habitats: ['pianura', 'ovunque'],
        trait: 'Vive soltanto nei campi di neve: sotto il manto compatto la temperatura resta vicina a zero anche quando l’aria è molto più fredda.'
    },
    tundra: {
        forms: ['cuscino', 'ciuffo', 'pascolatore', 'fungo'],
        epithet: 'tundrica',
        flora: 0.6,
        fauna: 0.45,
        habitats: ['pianura', 'ovunque'],
        trait: 'Vive soltanto nella tundra e completa crescita e riproduzione nelle poche settimane in cui lo strato superficiale del suolo disgela.'
    },
    morene: {
        forms: ['cuscino', 'arbusto', 'esapode'],
        epithet: 'morenica',
        flora: 0.3,
        fauna: 0.25,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto sulle morene, fra i detriti lasciati dal ghiacciaio, che formano un suolo giovane e povero.'
    },
    'ghiaccio-azzurro': {
        forms: ['crosta'],
        epithet: 'cryoconica',
        flora: 0.08,
        fauna: 0.05,
        habitats: ['ovunque'],
        trait: 'Vive soltanto nel ghiaccio azzurro, nei pozzetti di crioconite, dove la polvere scura scalda il ghiaccio e lo scioglie in piccole pozze.'
    },
    vulcani: {
        forms: ['calice', 'felce', 'volatore'],
        epithet: 'vulcanica',
        flora: 0.3,
        fauna: 0.25,
        habitats: ['altura', 'sfiati', 'ovunque'],
        trait: 'Vive soltanto sui coni vulcanici, sui pendii di lapilli recenti che trattengono poca acqua e molti minerali.'
    },
    colate: {
        forms: ['calice', 'crosta', 'esapode'],
        epithet: 'lavicola',
        flora: 0.2,
        fauna: 0.2,
        habitats: ['sfiati', 'ovunque'],
        trait: 'Vive soltanto sulle colate di lava raffreddata ed è fra le prime a colonizzare la roccia nuda, che a poco a poco diventa suolo.'
    },
    caldera: {
        forms: ['felce', 'calice', 'serpentino'],
        epithet: 'calderina',
        flora: 0.45,
        fauna: 0.3,
        habitats: ['pianura', 'sfiati', 'ovunque'],
        trait: 'Vive soltanto nella caldera, nel catino riparato dove si raccolgono l’acqua e il calore della camera magmatica sottostante.'
    },
    cenere: {
        forms: ['crosta', 'ciuffo', 'esapode'],
        epithet: 'cinerea',
        flora: 0.2,
        fauna: 0.2,
        habitats: ['pianura', 'ovunque'],
        trait: 'Vive soltanto nei campi di cenere: cresce in fretta dopo ogni eruzione e trattiene la cenere sciolta.'
    },
    fumarole: {
        forms: ['calice', 'crosta'],
        epithet: 'sulphurea',
        flora: 0.35,
        fauna: 0.15,
        habitats: ['sfiati', 'ovunque'],
        trait: 'Vive soltanto fra le fumarole e ricava energia dai composti dello zolfo dei gas vulcanici, con la chemiosintesi.'
    },
    colonnato: {
        forms: ['felce', 'cuscino', 'ottopode'],
        epithet: 'basaltica',
        flora: 0.3,
        fauna: 0.2,
        habitats: ['altura', 'ovunque'],
        trait: 'Vive soltanto fra i basalti colonnari, nelle fessure fra le colonne dove si accumulano umidità e detriti.'
    },
    'foresta-cenere': {
        forms: ['albero', 'felce', 'fungo', 'esapode', 'bipede'],
        epithet: 'pyrophila',
        flora: 1.1,
        fauna: 0.4,
        habitats: ['altura', 'pianura', 'sfiati', 'ovunque'],
        trait: 'Vive soltanto nella foresta su cenere, che si rinnova dopo ogni eruzione perché la cenere alterata è un suolo ricco di potassio e fosforo.'
    }
});

/** Life of the biome of the planet's own style, by family: share of plants and chance of animals. */
export const BASE_LIFE = Object.freeze({
    terrestrial: { flora: 0.75, fauna: 0.4 },
    oceanic: { flora: 0.6, fauna: 0.35 },
    volcanic: { flora: 0.35, fauna: 0.25 },
    arctic: { flora: 0.25, fauna: 0.2 },
    desert: { flora: 0.18, fauna: 0.2 },
    barren: { flora: 0, fauna: 0 }
});

/** Biome of each terrain style: the ground of the square of the stations. */
export const STYLE_BIOME = Object.freeze({
    colline: 'colline',
    terrazze: 'gradoni',
    pianura: 'prateria',
    arcipelago: 'arcipelago',
    atollo: 'atollo',
    fiordi: 'fiordi',
    dune: 'erg',
    canyon: 'canyon',
    mesa: 'mesa',
    crateri: 'crateri',
    altopiano: 'altopiano',
    dorsali: 'dorsali',
    ghiacciai: 'ghiacciaio',
    banchisa: 'banchisa',
    criovulcani: 'criovulcani',
    vulcani: 'vulcani',
    colate: 'colate',
    caldera: 'caldera'
});
