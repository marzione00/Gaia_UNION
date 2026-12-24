/** The twelve station archetypes. Each builder takes a dice (src/craft/kit.js) and a style
 * (src/craft/styles.js) and draws the structure from seeded choices: number and size of the modules,
 * their layout, the docking arms, the power systems. The choices are written down as the recipe of the
 * model, so the catalogue can check that no two models repeat the same structure. */
import { deposito, laboratorio, poliedrica, serra } from './stations/habitats.js';
import { cantiere, centrale, miniera, raffineria } from './stations/industry.js';
import { radiotelescopio, telescopio } from './stations/observatories.js';
import { porta, porto } from './stations/ports.js';

export const STATIONS = {
    porto: {
        name: 'Portus',
        build: porto,
        size: 'circa 1,2 km',
        about: 'Scalo principale del sistema, con attracchi per le navi e alloggi per gli equipaggi.'
    },
    porta: {
        name: 'Porta',
        build: porta,
        size: 'circa 2 km',
        about: 'Anello di passaggio verso gli altri sistemi della galassia, rivolto verso la stella.'
    },
    raffineria: {
        name: 'Destillatorium',
        build: raffineria,
        size: 'circa 1,6 km',
        about: 'Separa e immagazzina i gas raccolti nel sistema, con colonne di distillazione e serbatoi.'
    },
    radiotelescopio: {
        name: 'Radiotelescopium',
        build: radiotelescopio,
        size: 'circa 1,5 km',
        about: 'Ascolta il cielo nelle onde radio con una o più antenne paraboliche.'
    },
    telescopio: {
        name: 'Telescopium',
        build: telescopio,
        size: 'circa 1 km',
        about: "Osserva il cielo nel visibile e nell'infrarosso, lontano dalla luce della stella."
    },
    serra: {
        name: 'Viridarium',
        build: serra,
        size: 'circa 1,8 km',
        about: 'Coltiva piante in moduli trasparenti e nutre gli equipaggi del sistema.'
    },
    miniera: {
        name: 'Fodina',
        build: miniera,
        size: 'circa 1,5 km',
        about: 'Estrae metalli e ghiacci da un asteroide catturato nella fascia.'
    },
    cantiere: {
        name: 'Navale',
        build: cantiere,
        size: 'circa 1,4 km',
        about: 'Costruisce e ripara gli scafi delle navi, vicino al porto del sistema.'
    },
    centrale: {
        name: 'Generator',
        build: centrale,
        size: 'circa 1,3 km',
        about: 'Produce energia per il sistema e cede il calore allo spazio con grandi radiatori.'
    },
    laboratorio: {
        name: 'Laboratorium camporum',
        build: laboratorio,
        size: 'circa 1,2 km',
        about: 'Studia campi magnetici e plasmi con bobine, acceleratori e antenne.'
    },
    deposito: {
        name: 'Horreum gelidum',
        build: deposito,
        size: 'circa 1 km',
        about: 'Conserva gas liquefatti a bassissima temperatura, al riparo dalla luce della stella.'
    },
    poliedrica: {
        name: 'Statio polyhedra',
        build: poliedrica,
        size: 'circa 1 km',
        about: 'Stazione di calcolo costruita attorno a un poliedro.'
    }
};
