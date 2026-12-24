/** The goods, the recipe of every kind of station, the fleet and the rules of growth. */

/** Goods moved between stations, with their unit, the colour of the transfer seen near a station and their
 * family: raw goods extracted from rocks, ice and gas giants, processed goods, goods for life, advanced goods
 * and people. From 1.45.0 the goods are 24 and form production chains (RECIPES). */
export const RESOURCES = {
    minerale: { name: 'minerale', unit: 't', color: [0.9, 0.62, 0.36, 1], kind: 'grezzo' },
    ghiaccio: { name: 'ghiaccio', unit: 't', color: [0.75, 0.9, 1, 1], kind: 'grezzo' },
    idrogeno: { name: 'idrogeno', unit: 't', color: [0.95, 0.8, 0.55, 1], kind: 'grezzo' },
    silicati: { name: 'silicati', unit: 't', color: [0.8, 0.75, 0.65, 1], kind: 'grezzo' },
    terre: { name: 'terre rare', unit: 'kg', color: [0.85, 0.5, 0.9, 1], kind: 'grezzo' },
    metalli: { name: 'metalli', unit: 't', color: [0.78, 0.8, 0.85, 1], kind: 'lavorato' },
    acqua: { name: 'acqua', unit: 't', color: [0.4, 0.7, 1, 1], kind: 'lavorato' },
    ossigeno: { name: 'ossigeno', unit: 't', color: [0.7, 0.85, 1, 1], kind: 'lavorato' },
    vetro: { name: 'vetro', unit: 't', color: [0.7, 0.95, 0.95, 1], kind: 'lavorato' },
    carburante: { name: 'carburante', unit: 't', color: [1, 0.72, 0.3, 1], kind: 'lavorato' },
    polimeri: { name: 'polimeri', unit: 't', color: [0.95, 0.95, 0.7, 1], kind: 'lavorato' },
    fertilizzanti: { name: 'fertilizzanti', unit: 't', color: [0.75, 0.9, 0.4, 1], kind: 'lavorato' },
    semiconduttori: { name: 'semiconduttori', unit: 'kg', color: [0.55, 0.75, 0.95, 1], kind: 'lavorato' },
    leghe: { name: 'leghe', unit: 't', color: [0.9, 0.8, 0.6, 1], kind: 'lavorato' },
    cibo: { name: 'cibo', unit: 't', color: [0.5, 0.95, 0.55, 1], kind: 'vita' },
    biomassa: { name: 'biomassa', unit: 't', color: [0.4, 0.75, 0.35, 1], kind: 'vita' },
    medicinali: { name: 'medicinali', unit: 'kg', color: [1, 0.55, 0.6, 1], kind: 'vita' },
    energia: { name: 'energia', unit: 'celle', color: [0.6, 0.85, 1, 1], kind: 'vita' },
    parti: { name: 'parti di nave', unit: 'moduli', color: [0.92, 0.92, 0.86, 1], kind: 'avanzato' },
    elettronica: { name: 'elettronica', unit: 'moduli', color: [0.5, 1, 0.85, 1], kind: 'avanzato' },
    strumenti: { name: 'strumenti', unit: 'unità', color: [0.85, 0.85, 1, 1], kind: 'avanzato' },
    moduli: { name: 'moduli abitativi', unit: 'unità', color: [0.95, 0.85, 0.7, 1], kind: 'avanzato' },
    dati: { name: 'dati', unit: 'TB', color: [0.82, 0.72, 1, 1], kind: 'avanzato' },
    equipaggi: { name: 'equipaggi', unit: 'persone', color: [1, 0.86, 0.62, 1], kind: 'persone' }
};

/** A recipe from rates per second: the store holds 160 s of each product (at least 20) and 450 s of each
 * input (at least 20); a station asks for 300 s of each input (want) and keeps that much before supplying
 * others (keep, by default equal to want). With `inputs` a station stops when an input runs out; with
 * `soft` it works at half rate. */
function recipe(process, make, use = {}, more = {}) {
    const cap = {},
        want = {};
    for (const [r, v] of Object.entries(make)) cap[r] = Math.max(20, Math.round(v * 160));
    for (const [r, v] of Object.entries(use)) {
        cap[r] = Math.max(cap[r] || 0, 20, Math.round(v * 450));
        want[r] = Math.max(12, Math.round(v * 300));
    }
    return { process, make, use, ...more, cap: { ...cap, ...more.cap }, want: { ...want, ...more.want } };
}

/** What each kind of station makes and uses. The twelve classic types keep their names; the roles of the
 * type grammar have one recipe or more (their variants, chosen by the family: see `worksOf` in
 * src/craft/grammar.js). The chains follow real processes: ore is reduced to metals, silicates melt into
 * glass or grow into silicon crystals, ice melts into water, water splits into oxygen and hydrogen,
 * hydrogen gives ammonia for fertilisers, polymers and propellant, plants and algae turn light into food,
 * biomass and oxygen. */
export const RECIPES = {
    miniera: recipe('Estrazione', { minerale: 1.2, silicati: 0.5, ghiaccio: 0.4, terre: 0.08 }),
    raffineria: recipe('Distillazione dei gas', { idrogeno: 0.8, carburante: 0.6 }, { energia: 0.1 }, { soft: true }),
    serra: recipe(
        'Fotosintesi',
        { cibo: 0.8, biomassa: 0.3 },
        { acqua: 0.3, fertilizzanti: 0.08, energia: 0.08 },
        { soft: true }
    ),
    alghe: recipe('Fotobioreattore', { biomassa: 0.6, ossigeno: 0.25 }, { acqua: 0.3, energia: 0.05 }, { soft: true }),
    centrale: recipe("Fusione dell'idrogeno", { energia: 1.5 }, { idrogeno: 0.12 }, { soft: true }),
    solare: recipe('Pannelli solari', { energia: 1.1 }),
    telescopio: recipe('Osservazione del cielo', { dati: 0.5 }, { energia: 0.05 }, { soft: true }),
    radiotelescopio: recipe('Ascolto radio', { dati: 0.6 }, { energia: 0.05 }, { soft: true }),
    poliedrica: recipe('Calcolo', { dati: 0.4 }, { energia: 0.05 }, { soft: true }),
    laboratorio: recipe(
        'Esperimenti',
        { dati: 0.35, medicinali: 0.06 },
        { energia: 0.15, biomassa: 0.05, strumenti: 0.01 },
        { soft: true }
    ),
    cantiere: recipe(
        'Montaggio di navi',
        { parti: 0.25 },
        { metalli: 0.5, leghe: 0.06, polimeri: 0.12, energia: 0.3 },
        { inputs: true }
    ),
    montaggio: recipe(
        'Montaggio di parti',
        { parti: 0.25 },
        { metalli: 0.5, polimeri: 0.12, energia: 0.3 },
        { inputs: true }
    ),
    circuiti: recipe(
        'Assemblaggio di circuiti',
        { elettronica: 0.15 },
        { semiconduttori: 0.2, metalli: 0.1, energia: 0.2 },
        { inputs: true }
    ),
    moduli: recipe(
        'Costruzione di moduli',
        { moduli: 0.1 },
        { parti: 0.15, vetro: 0.2, elettronica: 0.05, energia: 0.2 },
        { inputs: true }
    ),
    altoforno: recipe('Riduzione del minerale', { metalli: 0.6 }, { minerale: 1, energia: 0.3 }, { inputs: true }),
    leghe: recipe('Fusione di leghe', { leghe: 0.25 }, { metalli: 0.4, terre: 0.05, energia: 0.25 }, { inputs: true }),
    vetreria: recipe('Fusione dei silicati', { vetro: 0.5 }, { silicati: 0.8, energia: 0.25 }, { inputs: true }),
    silicio: recipe(
        'Crescita del silicio',
        { semiconduttori: 0.12 },
        { silicati: 0.3, terre: 0.03, energia: 0.35 },
        { inputs: true }
    ),
    ghiaccio: recipe('Fusione del ghiaccio', { acqua: 1 }, { ghiaccio: 1.1, energia: 0.1 }, { inputs: true }),
    elettrolisi: recipe(
        "Elettrolisi dell'acqua",
        { ossigeno: 0.5, idrogeno: 0.1 },
        { acqua: 0.6, energia: 0.4 },
        { inputs: true }
    ),
    ammoniaca: recipe(
        "Sintesi dell'ammoniaca",
        { fertilizzanti: 0.3 },
        { idrogeno: 0.3, energia: 0.3 },
        { inputs: true }
    ),
    polimeri: recipe(
        'Polimerizzazione',
        { polimeri: 0.4 },
        { idrogeno: 0.25, biomassa: 0.1, energia: 0.2 },
        { inputs: true }
    ),
    propellente: recipe(
        'Sintesi del propellente',
        { carburante: 0.8 },
        { idrogeno: 0.5, ossigeno: 0.2 },
        { inputs: true }
    ),
    strumenti: recipe(
        'Costruzione di strumenti',
        { strumenti: 0.1 },
        { elettronica: 0.08, vetro: 0.1, energia: 0.2 },
        { inputs: true }
    ),
    farmaci: recipe(
        'Sintesi di farmaci',
        { medicinali: 0.15 },
        { biomassa: 0.2, acqua: 0.1, energia: 0.15 },
        { inputs: true }
    ),
    deposito: {
        process: 'Deposito',
        cap: { carburante: 400, acqua: 200, ossigeno: 160 },
        want: { carburante: 260, acqua: 120, ossigeno: 90 },
        keep: { carburante: 110, acqua: 50, ossigeno: 40 }
    },
    habitat: recipe(
        'Vita a bordo',
        { equipaggi: 0.2 },
        { cibo: 0.3, acqua: 0.25, ossigeno: 0.15, energia: 0.15, medicinali: 0.02, moduli: 0.01 },
        { cap: { equipaggi: 50 } }
    ),
    magazzino: {
        process: 'Smistamento',
        cap: { minerale: 200, metalli: 160, cibo: 150, acqua: 150, energia: 150, carburante: 200, parti: 60 },
        want: { minerale: 110, metalli: 80, cibo: 80, acqua: 80, energia: 80, carburante: 110, parti: 30 },
        keep: { minerale: 50, metalli: 35, cibo: 35, acqua: 35, energia: 35, carburante: 50, parti: 12 }
    },
    ripetitore: recipe('Ritrasmissione', {}, { energia: 0.12 }),
    porto: recipe(
        'Imbarco',
        { equipaggi: 0.25 },
        { cibo: 0.3, acqua: 0.2, ossigeno: 0.15, carburante: 0.35, energia: 0.15, medicinali: 0.02 },
        { cap: { equipaggi: 60 } }
    ),
    porta: { process: 'Porta', make: { equipaggi: 0.15 }, use: {}, cap: { equipaggi: 40 }, want: {}, keep: {} },
    // Defensive stations (1.47.0): the base supplies the fleet, the others use energy; without it they work
    // at half strength. The surveillance station sends out what it observes as data.
    'difesa-base': recipe(
        'Rifornimento della flotta',
        {},
        { carburante: 0.3, energia: 0.2, cibo: 0.08, parti: 0.03 },
        { soft: true }
    ),
    'difesa-sorveglianza': recipe('Sorveglianza dei confini', { dati: 0.25 }, { energia: 0.1 }, { soft: true }),
    'difesa-piattaforma': recipe('Difesa ravvicinata', {}, { energia: 0.12 }, { soft: true }),
    'difesa-fortezza': recipe('Difesa della porta', {}, { energia: 0.3, parti: 0.02 }, { soft: true }),
    'difesa-scudo': recipe('Scudo della porta', {}, { energia: 0.45, idrogeno: 0.03 }, { soft: true })
};

/** Crews rotate on every station except the port, the habitats and the gate, where they arrive. */
export const CREW = { use: 0.06, cap: 24, want: 16 };

/** Ship classes: goods carried, capacity, cruise speed (system units per second), docking time (s) and
 * the behaviour when there is nothing to carry. */
export const FLEET = {
    navetta: {
        carries: ['equipaggi', 'cibo', 'acqua', 'ossigeno', 'medicinali', 'energia'],
        capacity: 12,
        speed: 2.6,
        dock: 6,
        idle: 'transfer'
    },
    corriere: {
        carries: ['dati', 'equipaggi', 'medicinali', 'elettronica', 'semiconduttori', 'strumenti', 'terre'],
        capacity: 30,
        speed: 3.2,
        dock: 5,
        idle: 'transfer'
    },
    cargo: {
        carries: [
            'minerale',
            'silicati',
            'terre',
            'idrogeno',
            'carburante',
            'cibo',
            'biomassa',
            'fertilizzanti',
            'polimeri',
            'metalli',
            'leghe',
            'vetro',
            'semiconduttori',
            'parti',
            'elettronica',
            'strumenti',
            'moduli',
            'medicinali',
            'energia'
        ],
        capacity: 70,
        speed: 1.6,
        dock: 10,
        idle: 'wait'
    },
    cisterna: {
        carries: ['carburante', 'acqua', 'ossigeno', 'idrogeno'],
        capacity: 80,
        speed: 1.5,
        dock: 10,
        idle: 'wait'
    },
    rimorchiatore: {
        carries: ['minerale', 'silicati', 'ghiaccio', 'biomassa', 'metalli', 'parti'],
        capacity: 50,
        speed: 1.4,
        dock: 9,
        idle: 'wait'
    },
    scientifica: {
        carries: ['dati', 'strumenti', 'elettronica', 'semiconduttori', 'energia'],
        capacity: 40,
        speed: 2,
        dock: 8,
        idle: 'survey'
    },
    esploratrice: { carries: ['dati', 'terre'], capacity: 30, speed: 2.2, dock: 8, idle: 'survey' },
    passeggeri: {
        carries: ['equipaggi', 'cibo', 'acqua', 'ossigeno', 'medicinali'],
        capacity: 40,
        speed: 2,
        dock: 9,
        idle: 'transfer'
    },
    posaboe: { carries: ['parti', 'energia', 'strumenti'], capacity: 20, speed: 1.6, dock: 8, idle: 'buoys' },
    soccorso: {
        carries: ['energia', 'cibo', 'carburante', 'ossigeno', 'acqua', 'medicinali'],
        capacity: 20,
        speed: 2.6,
        dock: 6,
        idle: 'patrol'
    },
    sonda: { carries: ['dati'], capacity: 15, speed: 2.4, dock: 4, idle: 'survey' },
    gru: {
        carries: ['parti', 'metalli', 'leghe', 'vetro', 'polimeri', 'elettronica', 'moduli', 'energia'],
        capacity: 30,
        speed: 1.2,
        dock: 12,
        idle: 'shipyard'
    }
};

export const ROMAN = ['', ' II', ' III', ' IV', ' V', ' VI', ' VII', ' VIII', ' IX', ' X', ' XI', ' XII'];

/** Growth of the stations (1.46.0): after 300 s at full rate per level a station asks for an expansion kit
 * (12 ship parts, or 4 habitat modules for habitats and ports) and, once it has it, moves up one level, up
 * to three: each level adds a quarter to its rates and a fifth to its stores. */
export const GROWTH = { time: 300, max: 3, rate: 0.25, store: 0.2 };

/** Shipyards launch a ship when they have 30 parts in store, at most every 120 s, while the fleet is below
 * its limit (the starting fleet plus a quarter of the stations, at least two). */
export const LAUNCH = { cost: 30, every: 120 };

/** Convoys from the neighbouring systems reach the gate every 60 to 120 s, unload what the system imports
 * and leave with what it exports. */
export const CONVOY = { every: [60, 120], approach: 14, dock: 10 };

export const YARDS = ['cantiere', 'montaggio'];

/** Stations that grow: those that produce, apart from the gate and the defensive stations. */
export const growsOf = s => Object.keys(s.make).length > 0 && s.entry.type !== 'porta' && !s.entry.defence;

export const kitOf = s =>
    ['habitat', 'porto'].includes(s.entry.works || s.entry.type) ? { moduli: 4 } : { parti: 12 };

export const scaled = (o, f) => Object.fromEntries(Object.entries(o).map(([r, v]) => [r, +(v * f).toFixed(4)]));
