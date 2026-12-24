/** Kinds and states of the sites, words and numbers of their stories. */
import { METRE } from '../explorer.js';

/** Kinds of site, by state, with the Italian names used on the cards. */
export const SITE_KINDS = Object.freeze({
    avamposto: { state: 'abitato', label: 'avamposto di ricerca' },
    miniera: { state: 'abitato', label: 'miniera' },
    stazione: { state: 'abitato', label: 'stazione meteorologica' },
    serre: { state: 'abitato', label: 'serre' },
    campo: { state: 'abitato', label: 'campo stagionale dei nativi' },
    abbandonato: { state: 'abbandonato', label: 'avamposto abbandonato' },
    'miniera-abbandonata': { state: 'abbandonato', label: 'miniera abbandonata' },
    'serre-abbandonate': { state: 'abbandonato', label: 'serre abbandonate' },
    relitto: { state: 'relitto', label: 'relitto di una nave' },
    sonda: { state: 'relitto', label: 'sonda precipitata' },
    rovine: { state: 'rovina', label: 'rovine di un villaggio antico' },
    faro: { state: 'rovina', label: 'faro di atterraggio crollato' },
    osservatorio: { state: 'rovina', label: 'osservatorio della prima spedizione' },
    spedizione: { state: 'rovina', label: 'campo della prima spedizione' }
});

export const STATES = Object.freeze({
    abitato: 'Struttura abitata',
    abbandonato: 'Struttura abbandonata',
    relitto: 'Relitto',
    rovina: 'Rovina'
});

/** Least distance between two sites and from the base, and the number of sites (MOST_SITES at most). */
export const SITE_GAP = 280,
    SITE_INNER = 330,
    FEWEST_SITES = 14,
    MOST_SITES = 19;

export const HOSPITALITY = { terrestrial: 1, oceanic: 0.85, volcanic: 0.45, desert: 0.35, arctic: 0.35, barren: 0.15 };

/** Buildings of each kind of site in each kind of colony: the first one stands in the middle. */
export const BUILT = {
    sigillato: {
        avamposto: ['modulo', 'cupola', 'antenna', 'solare', 'piattaforma'],
        miniera: ['estrattore', 'schermato', 'radiatori', 'reattore', 'solare'],
        stazione: ['antenna', 'solare', 'radiatori'],
        serre: ['serra', 'serra', 'modulo', 'solare']
    },
    simbiotico: {
        avamposto: ['baccello', 'gemelli', 'regolatore', 'foglia'],
        miniera: ['bioreattore', 'gemelli', 'ramo', 'baccello'],
        stazione: ['regolatore', 'baccello', 'foglia'],
        serre: ['membrana', 'membrana', 'foglia', 'bioreattore']
    },
    adattato: {
        avamposto: ['piloni', 'antenna', 'energia', 'piattaforma'],
        miniera: ['container', 'sfere', 'hangar', 'processore'],
        stazione: ['antenna', 'energia', 'sfere'],
        serre: ['capannone', 'capannone', 'sfere', 'energia']
    }
};

/** The camp of the first expedition, in sealed modules; native camps are made of huts, a fire, a granary and a
 * totem. */
export const EXPEDITION = ['modulo', 'cupola', 'modulo', 'antenna', 'solare'],
    CAMP = ['focolare', 'capanna', 'capanna', 'capanna', 'granaio', 'totem'];

/** Article of a native people at the start of a sentence: «Gli Urqe», «I Kamo». */
export const the = people => (/^[AEIOU]/.test(people) ? 'Gli ' : 'I ') + people;

/** What the research outposts study in each biome. */
export const TOPIC = {
    prateria: 'il carbonio immagazzinato nei suoli della prateria',
    colline: 'l’erosione dei versanti e il trasporto dei sedimenti',
    gradoni: 'la successione degli strati di roccia dei gradoni',
    foresta: 'la produzione primaria della foresta e l’anidride carbonica che assorbe',
    brughiera: 'i suoli acidi e poveri della brughiera',
    palude: 'la decomposizione senza ossigeno e il metano della palude',
    calanchi: 'l’erosione delle argille',
    steppa: 'la siccità e la resistenza delle piante della steppa',
    massi: 'la frantumazione delle rocce per gelo e calore',
    mesa: 'l’età degli strati delle mesa',
    arcipelago: 'l’isolamento delle popolazioni sulle isole',
    atollo: 'la crescita degli atolli e il livello del mare',
    fiordi: 'i ghiacciai del passato che hanno scavato i fiordi',
    laguna: 'la salinità della laguna e le maree',
    scogliera: 'l’erosione delle coste',
    salmastra: 'gli organismi che tollerano il sale',
    'dune-costiere': 'il trasporto della sabbia da parte del vento',
    'altopiano-vulcanico': 'l’età delle lave dell’altopiano',
    erg: 'lo spostamento delle dune',
    reg: 'il vento che asporta la sabbia fine',
    canyon: 'gli strati di roccia esposti nelle pareti del canyon',
    salina: 'la crosta di sali e l’evaporazione',
    yardang: 'l’erosione del vento',
    hamada: 'l’alterazione delle rocce nude',
    crateri: 'gli impatti e l’età della superficie',
    altopiano: 'le fratture della crosta',
    dorsali: 'la contrazione della crosta',
    'mare-basaltico': 'le antiche colate di basalto',
    scarpate: 'le faglie della crosta',
    regolite: 'la regolite e il vento stellare',
    bacino: 'il grande impatto che ha scavato il bacino',
    ghiacciaio: 'il flusso del ghiacciaio',
    banchisa: 'lo spessore del ghiaccio marino',
    criovulcani: 'i liquidi che risalgono dai criovulcani',
    crepacci: 'le tensioni nel ghiaccio',
    nevaio: 'l’albedo della neve e il bilancio dell’energia',
    tundra: 'il suolo gelato e il suo disgelo',
    morene: 'le tracce dei ghiacciai del passato',
    'ghiaccio-azzurro': 'le meteoriti che il vento scopre sul ghiaccio azzurro',
    vulcani: 'l’attività dei coni vulcanici',
    colate: 'il raffreddamento delle colate di lava',
    caldera: 'la camera magmatica sotto la caldera',
    cenere: 'la cenere delle eruzioni e il clima',
    fumarole: 'i gas delle fumarole e la chemiosintesi',
    colonnato: 'il raffreddamento lento delle lave colonnari',
    'foresta-cenere': 'la ricolonizzazione dei suoli vulcanici'
};

/** What the mines take from the ground, by family. */
export const ORE = {
    terrestrial: 'minerale di rame e di ferro',
    oceanic: 'minerale dei fondali costieri',
    desert: 'silicati per il vetro e i semiconduttori',
    barren: 'minerale e terre rare',
    arctic: 'ghiaccio d’acqua',
    volcanic: 'minerale ricco di zolfo'
};

/** Ships that may lie in a wreck, with their article: the twelve civil and scientific types. */
export const ARTICLE = {
    navetta: 'una navetta',
    corriere: 'un corriere',
    cargo: 'una nave cargo',
    cisterna: 'una cisterna',
    rimorchiatore: 'un rimorchiatore minerario',
    scientifica: 'una nave scientifica',
    esploratrice: 'una nave da esplorazione',
    passeggeri: 'una nave passeggeri',
    posaboe: 'un posaboe',
    soccorso: 'una nave di soccorso',
    sonda: 'una sonda',
    gru: 'una nave gru'
};

export const feminine = type => ARTICLE[type].startsWith('una ');

export const SYL = [
        'ra',
        'ne',
        'to',
        'li',
        'va',
        'mo',
        'se',
        'ca',
        'du',
        'ri',
        'pa',
        'lo',
        'ten',
        'mar',
        'sol',
        'ver',
        'ar',
        'el',
        'ora',
        'is'
    ],
    NATIVE_SYL = ['ka', 'ru', 'ti', 'mo', 'en', 'sha', 'lu', 'ok', 'ya', 'zi', 'ha', 'no', 'ur', 'qe', 'ma', 'tal'];

export const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];

export const word = (r, list, n) => {
    let w = '';
    for (let k = 0; k < n; k++) w += list[Math.floor(r() * list.length)];
    return w[0].toUpperCase() + w.slice(1);
};

export const it = (x, d = 1) =>
    x
        .toFixed(d)
        .replace('.', ',')
        .replace(/^-(?=[\d,]*[1-9])/, '−')
        .replace(/^-/, '');

export const km = u => it(u / METRE / 1000, 1);
