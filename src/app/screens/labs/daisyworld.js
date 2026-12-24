/** The laboratory of Daisyworld. */
import { color } from '../../../renderer/math.js';
import { palette } from '../../../ui/toolkit.js';
import { renderer, ui } from '../../core/context.js';
import { dec } from '../../core/numbers.js';
import { state } from '../../core/state.js';
import { openTheory } from '../../navigation/routes.js';
import { computeLab } from './model.js';

function drawPhonePage({ top, w, h, d }) {
    ui.panel(18, top, w - 36, 165, palette.cyan, 0.89);
    ui.slider(
        'lum',
        'LUMINOSITÀ L',
        37,
        top + 15,
        w - 74,
        state.lum,
        0.6,
        1.6,
        0.01,
        v => {
            state.lum = v;
            computeLab();
        },
        v => dec(v, 2)
    );
    ui.slider(
        'death',
        'MORTALITÀ γ',
        37,
        top + 75,
        w - 74,
        state.death,
        0.1,
        0.6,
        0.01,
        v => {
            state.death = v;
            computeLab();
        },
        v => dec(v, 2)
    );
    const gy = top + 210,
        gh = Math.max(95, h - gy - 185);
    ui.graph(
        59,
        gy,
        w - 95,
        gh,
        [
            { points: state.sweep.map(t => [t.luminosity, t.temperatureC]), color: palette.amber },
            { points: state.sweep.map(t => [t.luminosity, t.bareC]), color: palette.muted }
        ],
        { xmin: 0.6, xmax: 1.6, ymin: -20, ymax: 80, xLabel: 'L (adimensionale)', yLabel: 'Temperatura (°C)' }
    );
    ui.text(
        dec(d.temperatureC, 1) + ' °C · scure ' + dec(d.black * 100, 0) + '% · chiare ' + dec(d.white * 100, 0) + '%',
        34,
        h - 135,
        'mini',
        palette.lime
    );
}

/** The two graphs: temperature and cover against the luminosity. */
function drawResponse({ w, right, h, top }) {
    // Both graphs, their axis labels and legends fit inside the panel above the footer buttons.
    const gx = Math.max(470, w * 0.35),
        gw = right - gx - 28,
        avail = h - 125 - top - 73 - 49 - 59 - 66,
        gh = Math.max(120, avail * 0.6);
    ui.panel(gx - 34, top, gw + 63, h - top - 117, palette.cyan, 0.69);
    ui.tag('RISPOSTA ALLA LUMINOSITÀ', gx - 10, top + 19);
    ui.graph(
        gx,
        top + 73,
        gw,
        gh,
        [
            { points: state.sweep.map(t => [t.luminosity, t.temperatureC]), color: palette.amber },
            { points: state.sweep.map(t => [t.luminosity, t.bareC]), color: palette.muted }
        ],
        { xmin: 0.6, xmax: 1.6, ymin: -20, ymax: 80, xLabel: 'Luminosità L', yLabel: 'Temperatura (°C)' }
    );
    const mark = gx + (state.lum - 0.6) * gw;
    renderer.line([mark, top + 73], [mark, top + 73 + gh], color('#e6efe8', 0.65), 1);
    ui.text('● Con biologia', gx, top + gh + 122, 'micro', palette.amber);
    ui.text('● Suolo privo di organismi', gx + 130, top + gh + 122, 'micro', palette.muted);
    const py = top + gh + 181,
        ph = Math.max(48, h - 125 - 66 - py);
    ui.graph(
        gx,
        py,
        gw,
        ph,
        [
            { points: state.sweep.map(t => [t.luminosity, t.black]), color: palette.cyan },
            { points: state.sweep.map(t => [t.luminosity, t.white]), color: palette.lime }
        ],
        { xmin: 0.6, xmax: 1.6, ymin: 0, ymax: 1, xLabel: 'Luminosità L', yLabel: 'Frazione di superficie', ticks: 2 }
    );
    ui.text('● Margherite scure', gx, py + ph + 52, 'micro', palette.cyan);
    ui.text('● Margherite chiare', gx + 150, py + ph + 52, 'micro', palette.lime);

    return gx;
}

/** The current experiment: its numbers and its two parameters. */
function drawExperiment({ right, top, h, d }) {
    ui.panel(right, top, 270, h - top - 117, palette.lime, 0.84);
    ui.tag('ESPERIMENTO CORRENTE', right + 18, top + 18, palette.lime);
    // 1.105.0: the rows stay inside the panel and above the button, without the numbers meant for developers.
    ui.metric('TEMPERATURA', dec(d.temperatureC, 2) + ' °C', right + 18, top + 50, palette.amber);
    ui.text('Senza organismi: ' + dec(d.bareC, 2) + ' °C', right + 18, top + 117, 'mini', palette.muted);
    ui.slider(
        'lum',
        'LUMINOSITÀ L',
        right + 18,
        top + 150,
        234,
        state.lum,
        0.6,
        1.6,
        0.01,
        v => {
            state.lum = v;
            computeLab();
        },
        v => dec(v, 2)
    );
    ui.slider(
        'death',
        'MORTALITÀ γ',
        right + 18,
        top + 208,
        234,
        state.death,
        0.1,
        0.6,
        0.01,
        v => {
            state.death = v;
            computeLab();
        },
        v => dec(v, 2)
    );
    ui.text('Scure ' + dec(100 * d.black, 1) + '%', right + 18, top + 270, 'body', palette.cyan);
    ui.text('Chiare ' + dec(100 * d.white, 1) + '%', right + 140, top + 270, 'body', palette.lime);
    ui.text(
        'Albedo ' +
            dec(d.albedo, 3) +
            ' · ' +
            (state.sim.converged ? 'equilibrio raggiunto' : 'equilibrio non ancora raggiunto'),
        right + 18,
        top + 300,
        'mini',
        state.sim.converged ? palette.muted : palette.amber
    );
    if (state.labCompare?.lab === 'daisyworld')
        ui.text(
            'A: ' + dec(state.labCompare.data.final.temperatureC, 2) + ' °C',
            right + 18,
            top + 324,
            'mini',
            palette.amber
        );
    ui.button('gaia-model', 'EQUAZIONI E LIMITI', right + 16, Math.max(h - 173, top + 348), 238, 37, () =>
        openTheory('gaia', 3)
    );
}

export function daisyUI() {
    const w = renderer.w,
        h = renderer.h,
        d = state.sim.final,
        mobile = w < 1050;
    const right = mobile ? w - 285 : w - 305,
        top = 297;
    if (mobile) {
        drawPhonePage({ top, w, h, d });
        return;
    }
    const gx = drawResponse({ w, right, h, top });
    drawExperiment({ right, top, h, d });
    ui.tag('DAISYWORLD', 35, top + 20, palette.lime);
    ui.wrap(
        'Le tessere sulla sfera rappresentano coperture simulate. Il terreno esagonale è una visualizzazione separata.',
        35,
        h - 205,
        Math.max(260, gx - 100),
        palette.muted,
        24,
        3
    );
}
