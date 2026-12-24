/** LABORATORI: the list of the laboratories and the open one. */
import { caseLabel } from '../../../ui/toolkit.js';
import { renderer, ui } from '../../core/context.js';
import { labGoals, labIds, labNames } from '../../core/names.js';
import { state } from '../../core/state.js';
import { title } from '../../frame/title.js';
import { apriFrontiera, updateHash } from '../../navigation/routes.js';
import { labControlsFooter } from './controls.js';
import { daisyUI } from './daisyworld.js';
import { mathLabUI } from './mathematics.js';
import { computeLab } from './model.js';

export function labUI() {
    const w = renderer.w,
        h = renderer.h,
        mobile = w < 1050;
    title('LABORATORI / MODELLI RIPRODUCIBILI', labNames[state.lab].toUpperCase(), labGoals[state.lab] || '');
    let x = 32,
        y = 242;
    // The tab of the frontier (3.2.0) opens its own laboratories; on phones it is in the first group of four.
    const tabs = mobile ? [...labIds.slice(0, 3), 'frontiera', ...labIds.slice(3)] : [...labIds, 'frontiera'],
        group = Math.floor(tabs.indexOf(state.lab) / 4),
        count = mobile ? 4 : tabs.length,
        bw = mobile ? (w - 73 - 66) / 4 : (w - 64 - 7 * (count - 1)) / count;
    // 3.1.0: where the buttons are narrow each one is as wide as its name asks, so no name is cut.
    const labTab = id =>
        id === 'daisyworld'
            ? 'DAISYWORLD'
            : id === 'rectangle'
              ? 'AREA'
              : id === 'transform'
                ? 'FUNZIONI'
                : id === 'radical'
                  ? 'RADICI'
                  : id === 'linear'
                    ? 'SISTEMI'
                    : id === 'reserve'
                      ? 'RISERVE'
                      : id === 'frontiera'
                        ? 'FRONTIERA'
                        : 'SEGNI';
    const shownLabs = mobile ? tabs.slice(group * 4, group * 4 + 4) : tabs,
        asked = shownLabs.map(id => (w < 600 ? renderer.textWidth(caseLabel(labTab(id)), 'micro') + 14 : bw)),
        room = w < 600 ? count * bw : 0,
        share = room ? (room - asked.reduce((p, q) => p + q, 0)) / shownLabs.length : 0;
    let labX = x;
    shownLabs.forEach((id, i) => {
        const lw = asked[i] + share;
        ui.button(
            'lab-' + id,
            labTab(id),
            labX,
            y,
            lw,
            33,
            () => {
                if (id === 'frontiera') {
                    apriFrontiera({ vista: 'elenco' });
                    return;
                }
                state.lab = id;
                state.labCompare = null;
                computeLab();
                updateHash();
            },
            { active: state.lab === id, small: true }
        );
        if (id === 'frontiera')
            ui.buttons.at(-1).label =
                'Laboratori di frontiera: autovettori, ricorsione, automi, macchina di Turing, circuiti quantistici';
        labX += lw + 7;
    });
    if (mobile)
        ui.button(
            'more-labs',
            'Altri ▸',
            w - 79,
            y,
            59,
            33,
            () => {
                state.lab = tabs[group ? 0 : 4];
                state.labCompare = null;
                computeLab();
            },
            { small: true }
        );
    if (state.lab === 'daisyworld') daisyUI();
    else mathLabUI();
    labControlsFooter();
}
