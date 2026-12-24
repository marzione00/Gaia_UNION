/** FLY: from the orbit to the flight over the base. */
import { descend } from '../navigation/transitions.js';

/** VOLA, from the orbit: the surface opens with the ship in flight over the base. */
export function flyFromOrbit() {
    descend(true);
}
