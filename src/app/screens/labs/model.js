/** The numbers of the open laboratory, computed again when a parameter changes. */
import { simulate, sweep } from '../../../models/daisyworld.js';
import { state } from '../../core/state.js';

export function computeLab() {
    if (state.lab === 'daisyworld') {
        state.sim = simulate({ luminosity: state.lum, death: state.death });
        if (!state.sweep || state.sweepDeath !== state.death) {
            state.sweep = sweep({ death: state.death });
            state.sweepDeath = state.death;
        }
    }
}
