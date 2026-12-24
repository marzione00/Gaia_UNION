/** Defence fleet (1.47.0): eleven ship classes, from the fighter to the super-carrier, and five defensive
 * stations, built in the defence style (src/craft/styles.js). Ships point the bow towards +z with y up, as in
 * src/craft/ships.js; their hulls are faceted and armoured, with laser turrets, point defence, launchers of
 * interceptor drones, radar masts, shield emitters, hangars and flight decks. The fleet guards the stations
 * and the gate of its system against the natural threats and the swarm of the later releases. Every model is
 * built from its seed, and its structural choices are written down as the recipe. */
import { baseflotta, fortezza, piattaforma, scudo, sorveglianza } from './defence/bases.js';
import { corazzata, incrociatore, incrociatorePesante, portaerei, superportaerei } from './defence/capital.js';
import { caccia, cacciatorpediniere, corvetta, fregata, intercettore, pattugliatore } from './defence/escorts.js';

/** The eleven classes of the defence fleet, from the smallest: builder, noun and gender, length, drawn
 * radius in system units, speed, docking time and the size of the formation it flies in. */
export const DEFENCE_SHIPS = {
    caccia: {
        name: 'Venator',
        gender: 'm',
        build: caccia,
        size: 'circa 18 m',
        drawn: 0.025,
        speed: 4.5,
        dock: 12,
        wing: 3,
        about: 'Caccia da intercettazione: vola in formazione di tre e ferma droni e frammenti prima che arrivino alle stazioni.'
    },
    intercettore: {
        name: 'Interceptor',
        gender: 'm',
        build: intercettore,
        size: 'circa 24 m',
        drawn: 0.03,
        speed: 5,
        dock: 10,
        wing: 2,
        about: 'Il più veloce della flotta: vola in coppia e raggiunge per primo ogni allarme.'
    },
    pattugliatore: {
        name: 'Excubitor',
        gender: 'm',
        build: pattugliatore,
        size: 'circa 40 m',
        drawn: 0.045,
        speed: 3.2,
        dock: 14,
        about: 'Piccola nave di ronda fra le stazioni, con una torretta laser e un faro.'
    },
    corvetta: {
        name: 'Liburna',
        gender: 'f',
        build: corvetta,
        size: 'circa 70 m',
        drawn: 0.055,
        speed: 2.8,
        dock: 16,
        about: 'Nave di scorta leggera con una torretta, lanciatori di droni intercettori e difese ravvicinate.'
    },
    fregata: {
        name: 'Celox',
        gender: 'f',
        build: fregata,
        size: 'circa 110 m',
        drawn: 0.07,
        speed: 2.5,
        dock: 18,
        about: 'Scorta i convogli alla porta; uno scafo hangar sul fianco ospita i droni di ricognizione.'
    },
    cacciatorpediniere: {
        name: 'Actuaria',
        gender: 'f',
        build: cacciatorpediniere,
        size: 'circa 150 m',
        drawn: 0.085,
        speed: 2.4,
        dock: 18,
        about: 'Nave lunga e veloce con tre punte di prua, tre torrette in fila e una batteria di lanciatori su un fianco.'
    },
    incrociatore: {
        name: 'Triremis',
        gender: 'f',
        build: incrociatore,
        size: 'circa 210 m',
        drawn: 0.11,
        speed: 2,
        dock: 22,
        about: 'Nave di linea con quattro torrette, un ponte di comando e un emettitore di scudo.'
    },
    incrociatorePesante: {
        name: 'Quinqueremis',
        gender: 'f',
        build: incrociatorePesante,
        size: 'circa 280 m',
        drawn: 0.13,
        speed: 1.8,
        dock: 24,
        about: 'Due punte di prua di lunghezza diversa, cinque torrette, lame sui fianchi e una batteria di lanciatori.'
    },
    corazzata: {
        name: 'Cataphracta',
        gender: 'f',
        build: corazzata,
        size: 'circa 380 m',
        drawn: 0.16,
        speed: 1.4,
        dock: 28,
        about: 'La nave più protetta della flotta: sei torrette, piastre di corazza e due emettitori di scudo.'
    },
    portaerei: {
        name: 'Nidus',
        gender: 'm',
        build: portaerei,
        size: 'circa 420 m',
        drawn: 0.18,
        speed: 1.4,
        dock: 28,
        about: "Uno scafo hangar con pista e bocca illuminata su un lato, uno scafo minore con la guglia di comando sull'altro."
    },
    superportaerei: {
        name: 'Nidus maximus',
        gender: 'm',
        build: superportaerei,
        size: 'circa 720 m',
        drawn: 0.26,
        speed: 1.1,
        dock: 32,
        about: 'Ammiraglia della frontiera: due scafi con due ponti di volo, torri di comando sulla trave centrale e un anello abitato che ruota.'
    }
};

export const DEFENCE_SHIP_KEYS = Object.keys(DEFENCE_SHIPS);

/** The five defensive stations: builder, name, drawn radius in system units, recipe and description. */
export const DEFENCE_STATIONS = {
    baseflotta: {
        name: 'Statio classis',
        build: baseflotta,
        size: 'circa 600 m',
        drawn: 0.22,
        works: 'difesa-base',
        about: "Ospita, rifornisce e ripara la flotta di difesa del sistema; le navi tornano qui fra una pattuglia e l'altra."
    },
    sorveglianza: {
        name: 'Specula vigilum',
        build: sorveglianza,
        size: 'circa 400 m',
        drawn: 0.16,
        works: 'difesa-sorveglianza',
        about: 'Schiere di antenne, parabole e un anello radar rotante osservano i confini del sistema.'
    },
    piattaforma: {
        name: 'Propugnaculum',
        build: piattaforma,
        size: 'circa 250 m',
        drawn: 0.12,
        works: 'difesa-piattaforma',
        about: 'Piattaforma esagonale con torrette laser contro frammenti e droni.'
    },
    fortezza: {
        name: 'Arx orbitalis',
        build: fortezza,
        size: 'circa 500 m',
        drawn: 0.2,
        works: 'difesa-fortezza',
        about: 'Nucleo corazzato con due piani di torrette e difese ravvicinate tutto attorno: protegge la porta del sistema.'
    },
    scudo: {
        name: 'Generator scuti',
        build: scudo,
        size: 'circa 450 m',
        drawn: 0.18,
        works: 'difesa-scudo',
        about: 'Anelli emettitori rotanti attorno a un reattore: stende uno scudo davanti alla porta.'
    }
};

export const DEFENCE_STATION_KEYS = Object.keys(DEFENCE_STATIONS);
