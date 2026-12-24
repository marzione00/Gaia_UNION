/** The twelve ship classes. A ship points its bow towards +z with y up; red light to port (+x), green to
 * starboard (−x). Hulls are lofted through seeded sections, and each class adds its own modules:
 * containers, tanks, claws, booms, rings, buoy racks, cranes. Choices are written down as the recipe. */
import { cargo, cisterna, gru, rimorchiatore } from './ships/freight.js';
import {
    band,
    canopy,
    engines,
    fins,
    hull,
    nozzle,
    sideWindows,
    styleDetail,
    widthAt,
    wingPair,
    WINGS
} from './ships/parts.js';
import { corriere, navetta, passeggeri, soccorso } from './ships/passengers.js';
import { esploratrice, posaboe, scientifica, sonda } from './ships/research.js';

export const SHIPS = {
    navetta: {
        name: 'Navicula',
        build: navetta,
        size: 'circa 50 m',
        about: 'Porta gli equipaggi fra le stazioni del sistema.'
    },
    corriere: {
        name: 'Tabellarius',
        build: corriere,
        size: 'circa 70 m',
        about: 'Nave veloce per dati e passeggeri urgenti.'
    },
    cargo: {
        name: 'Oneraria',
        build: cargo,
        size: 'circa 150 m',
        about: 'Trasporta in container minerale, parti, cibo e celle di energia.'
    },
    cisterna: {
        name: 'Cisterna',
        build: cisterna,
        size: 'circa 140 m',
        about: 'Trasporta carburante dalle raffinerie ai depositi e ai porti.'
    },
    rimorchiatore: {
        name: 'Tractor metallicus',
        build: rimorchiatore,
        size: 'circa 45 m',
        about: 'Porta il minerale dalla miniera al cantiere.'
    },
    scientifica: {
        name: 'Speculatrix',
        build: scientifica,
        size: 'circa 80 m',
        about: 'Osserva i pianeti del sistema e porta i dati alla porta.'
    },
    esploratrice: {
        name: 'Exploratrix',
        build: esploratrice,
        size: 'circa 100 m',
        about: 'Esplora i pianeti del sistema e ne riporta i dati.'
    },
    passeggeri: {
        name: 'Vectoria',
        build: passeggeri,
        size: 'circa 120 m',
        about: 'Collega porto, porta e stazioni con decine di passeggeri.'
    },
    posaboe: {
        name: 'Signifera',
        build: posaboe,
        size: 'circa 60 m',
        about: 'Mantiene le boe di segnalazione attorno alla porta.'
    },
    soccorso: {
        name: 'Auxiliatrix',
        build: soccorso,
        size: 'circa 60 m',
        about: 'Pattuglia le stazioni e porta celle di energia e cibo dove servono.'
    },
    sonda: {
        name: 'Bolis',
        build: sonda,
        size: 'circa 15 m',
        about: 'Sonda senza equipaggio che raccoglie dati sui pianeti.'
    },
    gru: {
        name: 'Tolleno',
        build: gru,
        size: 'circa 70 m',
        about: 'Lavora al cantiere e sposta parti di nave fra cantiere e porto.'
    }
};

export { hull, widthAt, band, sideWindows, canopy, nozzle, engines, wingPair, fins, styleDetail, WINGS };
