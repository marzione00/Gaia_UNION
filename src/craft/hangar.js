/** The hangar of the explorer (1.99.0): the ships the explorer can fly over the planets, each with its model in flat
 * facets, its exhaust, the style of its legs and ramp and the way it flies. The handling multiplies the flight model
 * of the planet (src/worlds/flight.js, flightModel): top speed, afterburner, rate of the turns, acceleration, vertical
 * speed of the hover, and the reach of the scanner of the ship (src/worlds/regioni.js, scanReach). All three are 50 m
 * long, the length of the ship of the catalogue (src/worlds/lander.js, LANDER). */
import { rondineModel, rondineExhaust, RONDINE_STYLE } from './rondine.js';
import { rondoneModel, rondoneExhaust, RONDONE_STYLE } from './rondone.js';
import { albatroModel, albatroExhaust, ALBATRO_STYLE } from './albatro.js';

export const SHIPS = Object.freeze([
    Object.freeze({
        key: 'rondine',
        name: 'Hirundo',
        role: 'caccia esploratore',
        text: 'Ala a delta con un dente sul bordo d’attacco e due motori: equilibrata in velocità, virate e portata dello scanner.',
        handling: Object.freeze({ top: 1, boost: 1, yaw: 1, accel: 1, hover: 1, scan: 1 }),
        model: rondineModel,
        exhaust: rondineExhaust,
        style: RONDINE_STYLE
    }),
    Object.freeze({
        key: 'rondone',
        name: 'Apus',
        role: 'esploratore leggero',
        text: 'Ali a freccia negativa, coda a V e un solo grande motore: più veloce e più pronta nelle virate, con uno scanner più corto.',
        handling: Object.freeze({ top: 1.2, boost: 1.15, yaw: 1.3, accel: 1.35, hover: 0.85, scan: 0.8 }),
        model: rondoneModel,
        exhaust: rondoneExhaust,
        style: RONDONE_STYLE
    }),
    Object.freeze({
        key: 'albatro',
        name: 'Diomedea',
        role: 'esploratore pesante',
        text: 'Corpo portante largo, due gondole motore e un radar sul dorso: più lenta nelle virate, con motori di sostegno più forti e uno scanner che arriva più lontano.',
        handling: Object.freeze({ top: 0.8, boost: 0.85, yaw: 0.7, accel: 0.7, hover: 1.3, scan: 1.5 }),
        model: albatroModel,
        exhaust: albatroExhaust,
        style: ALBATRO_STYLE
    })
]);
/** The ship with key `key`, the Rondine when there is none. */
export const shipOf = key => SHIPS.find(s => s.key === key) || SHIPS[0];
