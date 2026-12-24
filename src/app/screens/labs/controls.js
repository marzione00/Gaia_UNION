/** Commands shared by the laboratories: compare, save, export. */
import { renderer, ui } from '../../core/context.js';
import { say } from '../../core/messages.js';
import { labNames } from '../../core/names.js';
import { download } from '../../core/resources.js';
import { state, store } from '../../core/state.js';
import { computeLab } from './model.js';

export function saveScenario() {
    const label = labNames[state.lab],
        snapshot =
            state.lab === 'daisyworld'
                ? { parameters: state.sim.parameters, final: state.sim.final }
                : structuredClone(state.labValues);
    state.labCompare = { lab: state.lab, data: snapshot };
    store.data.scenarios.push({ label, lab: state.lab, data: snapshot, time: new Date().toISOString() });
    store.data.scenarios = store.data.scenarios.slice(-30);
    store.save();
    say('Scenario A conservato. Modifica un parametro per confrontare B.');
}

export function exportLab(csv = false) {
    if (state.lab === 'daisyworld') {
        if (csv) {
            const rows = ['t,temperature_C,black_fraction,white_fraction,ground_fraction,albedo,bare_temperature_C'];
            for (const p of state.sim.trace)
                rows.push([p.t, p.temperatureC, p.black, p.white, p.ground, p.albedo, p.bareC].join(','));
            download('GAIA_Daisyworld.csv', rows.join('\n'), 'text/csv');
        } else download('GAIA_Daisyworld.json', state.sim);
    } else
        download('GAIA_' + state.lab + '.json', {
            lab: state.lab,
            parameters: state.labValues,
            scenarioA: state.labCompare
        });
}

export function labControlsFooter() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 850,
        labels = [
            ['lab-save', 'CONSERVA A', saveScenario],
            [
                'lab-reset',
                'RIPRISTINA',
                () => {
                    state.lum = 1;
                    state.death = 0.3;
                    state.labValues = {
                        p: 80,
                        x: 13,
                        base: 'quadratic',
                        a: 1,
                        b: 1,
                        h: 0,
                        k: 0,
                        index: 2,
                        mode: 'root',
                        m1: 1,
                        q1: 0,
                        m2: -1,
                        q2: 5,
                        initial: 100,
                        loss: 0.1,
                        t: 10,
                        zeroA: -2,
                        zeroB: 1,
                        pole: 3
                    };
                    state.labCompare = null;
                    computeLab();
                }
            ],
            ['lab-export', 'ESPORTA JSON', () => exportLab(false)],
            ['lab-csv', 'ESPORTA CSV', () => exportLab(true)]
        ];
    const bw = mobile ? (w - 50) / 3 : 145;
    labels
        .slice(0, mobile ? 3 : state.lab === 'daisyworld' ? 4 : 3)
        .forEach(([id, label, act], i) =>
            ui.button(id, label, 30 + i * (bw + 8), h - 85, bw, 36, act, { small: mobile })
        );
}
