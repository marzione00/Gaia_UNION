/** The laboratories of mathematics: their numbers and their page. */
import {
    exponentialReserve,
    halfLife,
    intersectLines,
    radicalValue,
    rationalSignAnalysis,
    rationalValue,
    rectangleModel,
    transformFunction
} from '../../../models/math.js';
import { palette } from '../../../ui/toolkit.js';
import { renderer, ui } from '../../core/context.js';
import { dec, minus, plus } from '../../core/numbers.js';
import { state } from '../../core/state.js';

function mathData(v = state.labValues) {
    const n = 241,
        range = (a, b, fn) =>
            Array.from({ length: n }, (_, i) => {
                let x = a + ((b - a) * i) / (n - 1);
                return [x, fn(x)];
            });
    if (state.lab === 'rectangle') {
        const m = rectangleModel(v.p, v.x);
        return {
            series: [{ points: range(0, v.p / 2, x => x * (v.p / 2 - x)), color: palette.amber }],
            xmin: 0,
            xmax: v.p / 2,
            ymin: 0,
            ymax: ((v.p * v.p) / 16) * 1.1,
            formula: `A(x) = x · (${dec(v.p / 2, v.p % 2 ? 1 : 0)} − x)`,
            explain: `Lati ${dec(v.x, 1)} e ${dec(m.y, 1)} m. Area ${dec(m.area, 2)} m². Massimo ${dec(m.maxArea, 2)} m².`,
            result: m
        };
    }
    if (state.lab === 'transform') {
        const base = v.base || 'quadratic',
            b = v.b ?? 1;
        return {
            series: [
                {
                    points: range(-6, 6, x => transformFunction(x, { base, a: v.a, b, h: v.h, k: v.k })),
                    color: palette.cyan
                },
                { points: range(-6, 6, x => transformFunction(x, { base })), color: palette.dim }
            ],
            xmin: -6,
            xmax: 6,
            ymin: -8,
            ymax: 18,
            formula: `g(x) = ${v.a === 1 ? '' : v.a === -1 ? '−' : dec(v.a, 1) + ' '}f(${b === 1 ? minus('x', v.h, 1) : `${b === -1 ? '−' : dec(b, 1)}${v.h === 0 ? 'x' : `(${minus('x', v.h, 1)})`}`})${plus(v.k, 1)}`,
            explain: `Base f(x)=${base === 'sine' ? 'sin(x)' : base === 'absolute' ? '|x|' : 'x²'}. Grigio: base originale. a e b modificano scale e riflessioni; h e k traslano.`
        };
    }
    if (state.lab === 'radical') {
        const square = v.mode === 'square';
        return {
            series: [
                {
                    points: range(-6, 8, x => radicalValue(x, { index: v.index, h: v.h, mode: v.mode || 'root' })),
                    color: palette.lime
                }
            ],
            xmin: -6,
            xmax: 8,
            ymin: -4,
            ymax: square ? 12 : 5,
            formula: square
                ? `√((${minus('x', v.h)})²) = |${minus('x', v.h)}|`
                : `f(x) = radice di indice ${v.index} di (${minus('x', v.h)})`,
            explain: square
                ? 'Radice quadrata di un quadrato: dominio reale completo e risultato non negativo. L’indice è fissato a 2.'
                : v.index % 2 === 0
                  ? `Dominio reale: x ≥ ${String(v.h).replace('.', ',').replace('-', '−')}. Radice principale non negativa.`
                  : 'Indice dispari: tutti gli ingressi reali sono ammessi.'
        };
    }
    if (state.lab === 'linear') {
        const m = intersectLines(v.m1, v.q1, v.m2, v.q2);
        return {
            series: [
                { points: range(-6, 6, x => v.m1 * x + v.q1), color: palette.cyan },
                { points: range(-6, 6, x => v.m2 * x + v.q2), color: palette.amber }
            ],
            xmin: -6,
            xmax: 6,
            ymin: -7,
            ymax: 8,
            formula: `y = ${dec(v.m1, Number.isInteger(v.m1) ? 0 : 1)}x${plus(v.q1)}  ;  y = ${dec(v.m2, Number.isInteger(v.m2) ? 0 : 1)}x${plus(v.q2)}`,
            explain:
                m.type === 'unique'
                    ? `Unica soluzione: x = ${dec(m.x, 3)}, y = ${dec(m.y, 3)}. Sostituendo nelle due equazioni i due membri coincidono.`
                    : m.type === 'infinite'
                      ? 'Le due rette coincidono: infinite soluzioni.'
                      : 'Rette parallele distinte: nessuna soluzione.',
            result: m
        };
    }
    if (state.lab === 'reserve') {
        const value = exponentialReserve(v.initial, v.loss, v.t);
        return {
            series: [{ points: range(0, 50, t => exponentialReserve(v.initial, v.loss, t)), color: palette.lime }],
            xmin: 0,
            xmax: 50,
            ymin: 0,
            ymax: v.initial * 1.1,
            formula: `Q(t) = ${v.initial} · (1 − ${dec(v.loss, 2)})^t`,
            explain: `Dopo ${v.t} intervalli: ${dec(value, 3)}. Dimezzamento: ${dec(halfLife(v.loss), 3)} intervalli. Tasso costante assunto.`
        };
    }
    const m = rationalSignAnalysis(v.zeroA, v.zeroB, v.pole),
        pts = range(-7, 7, x => (Math.abs(x - v.pole) < 0.09 ? null : rationalValue(x, v.zeroA, v.zeroB, v.pole)));
    // 1.105.0: the vertical range follows the function away from the asymptote, so both branches stay in view.
    const far = pts
            .filter(([x, y]) => y !== null && Number.isFinite(y) && Math.abs(x - v.pole) > 1.2)
            .map(([, y]) => Math.abs(y)),
        top = Math.min(40, Math.max(10, Math.ceil((Math.max(0, ...far) * 1.15) / 5) * 5));
    const it = n => String(n).replace('.', ',').replace('-', '−');
    return {
        series: [{ points: pts, color: palette.cyan }],
        xmin: -7,
        xmax: 7,
        ymin: -top,
        ymax: top,
        formula: `f(x) = (${minus('x', v.zeroA)})(${minus('x', v.zeroB)}) / (${minus('x', v.pole)})`,
        explain: `Punto escluso: ${it(v.pole)}. Zeri ammessi: ${m.zeros.map(it).join(', ') || 'nessuno'}. ${m.removable ? 'Discontinuità eliminabile: la cancellazione non riempie il punto escluso.' : `Il numeratore non si annulla in x = ${it(v.pole)}: vicino al punto escluso la funzione diventa illimitata, con un asintoto verticale.`}`,
        result: m
    };
}

export function mathLabUI() {
    const w = renderer.w,
        h = renderer.h,
        v = state.labValues,
        m = mathData(),
        mobile = w < 1050;
    const controls = {
        rectangle: [
            ['p', 'PERIMETRO P', 20, 160, 2],
            ['x', 'LATO x', 0.1, v.p / 2 - 0.1, 0.1]
        ],
        transform: [
            ['a', 'FATTORE a', -3, 3, 0.1],
            ['b', 'FATTORE b', -3, 3, 0.1],
            ['h', 'TRASLAZIONE h', -4, 4, 0.1],
            ['k', 'TRASLAZIONE k', -5, 5, 0.1]
        ],
        radical: [
            ['index', 'INDICE', 2, 5, 1],
            ['h', 'ORIGINE h', -4, 4, 0.5]
        ],
        linear: [
            ['m1', 'PENDENZA 1', -3, 3, 0.25],
            ['q1', 'INTERCETTA 1', -5, 5, 0.5],
            ['m2', 'PENDENZA 2', -3, 3, 0.25],
            ['q2', 'INTERCETTA 2', -5, 5, 0.5]
        ],
        reserve: [
            ['initial', 'QUANTITÀ INIZIALE', 20, 300, 10],
            ['loss', 'FRAZIONE PERSA', 0.02, 0.5, 0.01],
            ['t', 'TEMPO', 0, 50, 1]
        ],
        rational: [
            ['zeroA', 'ZERO a', -5, 5, 0.5],
            ['zeroB', 'ZERO b', -5, 5, 0.5],
            ['pole', 'PUNTO ESCLUSO', -5, 5, 0.5]
        ]
    }[state.lab];
    const hasChoice = state.lab === 'transform' || state.lab === 'radical';
    const cx = mobile ? 30 : 38,
        cy = hasChoice && mobile ? 341 : 300,
        cw = mobile ? w - 60 : 246;
    const cols = mobile && controls.length >= 3 ? 2 : 1;
    const rows = Math.ceil(controls.length / cols),
        cellWidth = cw / cols;
    ui.panel(cx - 10, cy, cw + 20, mobile ? rows * 61 + 12 : h - cy - 116, palette.cyan, 0.85);
    controls.forEach(([key, label, min, max, step], i) =>
        ui.slider(
            'param-' + key,
            label,
            cx + 8 + (i % cols) * cellWidth,
            cy + 16 + Math.floor(i / cols) * 61,
            cellWidth - 20,
            v[key],
            min,
            max,
            step,
            value => {
                v[key] = value;
                if (key === 'p') v.x = Math.min(v.x, v.p / 2 - 0.1);
            },
            n =>
                String(Number(n.toFixed(2)))
                    .replace('.', ',')
                    .replace('-', '−')
        )
    );
    const gx = mobile ? 65 : 365,
        gy = mobile ? cy + rows * 61 + 72 : 359,
        gw = mobile ? w - 105 : w - 425,
        gh = Math.max(100, h - gy - 216);
    if (hasChoice) {
        const choices =
            state.lab === 'transform'
                ? [
                      ['quadratic', 'PARABOLA'],
                      ['absolute', 'MODULO'],
                      ['sine', 'SENO']
                  ]
                : [
                      ['root', 'RADICE'],
                      ['square', 'RADICE DI QUADRATO']
                  ];
        const bx = mobile ? 30 : cx + 7,
            by = mobile ? 296 : cy + 16 + rows * 61 + 4,
            totalWidth = mobile ? w - 60 : cw - 14,
            bw = (totalWidth - (choices.length - 1) * 5) / choices.length;
        choices.forEach(([value, label], i) =>
            ui.button(
                'model-' + value,
                label,
                bx + i * (bw + 5),
                by,
                bw,
                32,
                () => {
                    if (state.lab === 'transform') v.base = value;
                    else v.mode = value;
                },
                { active: (state.lab === 'transform' ? v.base : v.mode) === value }
            )
        );
    }
    if (!mobile) ui.panel(gx - 40, 300, gw + 70, h - 416, palette.cyan, 0.78);
    ui.text(m.formula, mobile ? 34 : gx, gy - 43, mobile ? 'mini' : 'sub', palette.lime);
    if (state.labCompare?.lab === state.lab) {
        const old = mathData(state.labCompare.data);
        for (const line of old.series) m.series.push({ ...line, color: palette.purple });
    }
    ui.graph(gx, gy, gw, gh, m.series, {
        xmin: m.xmin,
        xmax: m.xmax,
        ymin: m.ymin,
        ymax: m.ymax,
        xLabel: state.lab === 'reserve' ? 't (intervalli)' : 'x',
        yLabel: state.lab === 'rectangle' ? 'A (m²)' : 'valore'
    });
    ui.wrap(m.explain, mobile ? 34 : gx - 15, h - 160, mobile ? w - 68 : gw + 10, palette.pale, 22, 2, 'mini');
    if (state.lab === 'rectangle' && mobile)
        ui.button('find-square', 'QUADRATO', 30, 206, 111, 27, () => (v.x = v.p / 4));
    if (state.lab === 'rectangle' && !mobile) {
        ui.button('find-square', 'TROVA IL QUADRATO', cx + 7, cy + 171, cw - 14, 38, () => (v.x = v.p / 4), {
            active: true
        });
        ui.text('Area: ' + dec(m.result.area, 2) + ' m²', cx + 7, cy + 235, 'body', palette.pale);
        ui.text('Massimo: ' + dec(m.result.maxArea, 2) + ' m²', cx + 7, cy + 269, 'body', palette.amber);
    }
    if (state.labCompare?.lab === state.lab) {
        const a = state.labCompare.data;
        ui.text('SCENARIO A CONSERVATO', mobile ? 34 : cx + 7, mobile ? h - 112 : cy + 335, 'micro', palette.amber);
    }
}
