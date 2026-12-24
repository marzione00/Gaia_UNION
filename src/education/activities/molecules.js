/** The shapes of the molecules. */

// ---------- VSEPR: domains around one central atom ----------
const SHAPES = {
    '2,0': { electron: 'lineare', shape: 'lineare', angle: '180°', examples: 'CO₂, BeCl₂' },
    '3,0': { electron: 'trigonale planare', shape: 'trigonale planare', angle: '120°', examples: 'BF₃, SO₃' },
    '2,1': {
        electron: 'trigonale planare',
        shape: 'angolata',
        angle: 'meno di 120° (SO₂: circa 119°)',
        examples: 'SO₂, O₃'
    },
    '4,0': { electron: 'tetraedrica', shape: 'tetraedrica', angle: '109,5°', examples: 'CH₄, CCl₄' },
    '3,1': {
        electron: 'tetraedrica',
        shape: 'piramidale trigonale',
        angle: 'meno di 109,5° (NH₃: circa 107°)',
        examples: 'NH₃, PCl₃'
    },
    '2,2': {
        electron: 'tetraedrica',
        shape: 'angolata',
        angle: 'meno di 109,5° (H₂O: circa 104,5°)',
        examples: 'H₂O, H₂S'
    },
    '5,0': {
        electron: 'bipiramidale trigonale',
        shape: 'bipiramidale trigonale',
        angle: '90° e 120°',
        examples: 'PCl₅'
    },
    '4,1': {
        electron: 'bipiramidale trigonale',
        shape: 'ad altalena',
        angle: 'meno di 90° e meno di 120°',
        examples: 'SF₄'
    },
    '3,2': { electron: 'bipiramidale trigonale', shape: 'a T', angle: 'meno di 90°', examples: 'ClF₃' },
    '2,3': { electron: 'bipiramidale trigonale', shape: 'lineare', angle: '180°', examples: 'XeF₂' },
    '6,0': { electron: 'ottaedrica', shape: 'ottaedrica', angle: '90°', examples: 'SF₆' },
    '5,1': { electron: 'ottaedrica', shape: 'piramidale quadrata', angle: 'meno di 90°', examples: 'BrF₅' },
    '4,2': { electron: 'ottaedrica', shape: 'planare quadrata', angle: '90°', examples: 'XeF₄' }
};

export const VSEPR_SHAPES = Object.freeze(
    Object.fromEntries(Object.entries(SHAPES).map(([k, v]) => [k, Object.freeze(v)]))
);

export const SHAPE_NAMES = Object.freeze([...new Set(Object.values(SHAPES).map(s => s.shape))]);

export function vseprValid(x, e) {
    return Number.isInteger(x) && Number.isInteger(e) && Object.hasOwn(SHAPES, x + ',' + e);
}

export function vseprInfo(x, e) {
    if (!vseprValid(x, e)) return null;
    return {
        x,
        e,
        domains: x + e,
        notation: 'AX' + sub(x) + (e ? 'E' + (e > 1 ? sub(e) : '') : ''),
        ...SHAPES[x + ',' + e]
    };
}

const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';

function sub(n) {
    return n === 1
        ? ''
        : String(n)
              .split('')
              .map(d => SUBSCRIPTS[d])
              .join('');
}

export const VSEPR_CHALLENGES = Object.freeze([
    {
        id: 'co2',
        formula: 'CO₂',
        hint: 'Carbonio centrale: due doppi legami con l’ossigeno, nessuna coppia solitaria.',
        x: 2,
        e: 0,
        multiple: 2
    },
    {
        id: 'h2o',
        formula: 'H₂O',
        hint: 'Ossigeno centrale: due legami semplici con l’idrogeno e due coppie solitarie.',
        x: 2,
        e: 2,
        multiple: 0
    },
    {
        id: 'nh3',
        formula: 'NH₃',
        hint: 'Azoto centrale: tre legami semplici con l’idrogeno e una coppia solitaria.',
        x: 3,
        e: 1,
        multiple: 0
    },
    {
        id: 'ch4',
        formula: 'CH₄',
        hint: 'Carbonio centrale: quattro legami semplici, nessuna coppia solitaria.',
        x: 4,
        e: 0,
        multiple: 0
    },
    {
        id: 'bf3',
        formula: 'BF₃',
        hint: 'Boro centrale: tre legami semplici, nessuna coppia solitaria. Il boro ha solo sei elettroni attorno a sé.',
        x: 3,
        e: 0,
        multiple: 0
    },
    {
        id: 'so2',
        formula: 'SO₂',
        hint: 'Zolfo centrale: un legame doppio e uno semplice con l’ossigeno, in risonanza, e una coppia solitaria.',
        x: 2,
        e: 1,
        multiple: 1
    },
    {
        id: 'sf4',
        formula: 'SF₄',
        hint: 'Zolfo centrale: quattro legami semplici con il fluoro e una coppia solitaria.',
        x: 4,
        e: 1,
        multiple: 0
    },
    {
        id: 'clf3',
        formula: 'ClF₃',
        hint: 'Cloro centrale: tre legami semplici con il fluoro e due coppie solitarie.',
        x: 3,
        e: 2,
        multiple: 0
    },
    {
        id: 'xef4',
        formula: 'XeF₄',
        hint: 'Xeno centrale: quattro legami semplici con il fluoro e due coppie solitarie.',
        x: 4,
        e: 2,
        multiple: 0
    },
    {
        id: 'sf6',
        formula: 'SF₆',
        hint: 'Zolfo centrale: sei legami semplici con il fluoro, nessuna coppia solitaria.',
        x: 6,
        e: 0,
        multiple: 0
    }
]);

export const vseprIds = new Set(VSEPR_CHALLENGES.map(c => c.id));

/** Four shape names for a challenge: the right one and three that correspond to typical errors. */
export function shapeOptions(challenge) {
    const right = SHAPES[challenge.x + ',' + challenge.e].shape,
        electron = SHAPES[challenge.x + ',' + challenge.e].electron;
    const ignoreLonePairs = SHAPES[challenge.x + ',0']?.shape;
    const pool = [right, electron, ignoreLonePairs, ...SHAPE_NAMES].filter((s, i, a) => s && a.indexOf(s) === i);
    const chosen = pool.slice(0, 4),
        shift = challenge.id.length % chosen.length;
    return [...chosen.slice(shift), ...chosen.slice(0, shift)];
}

export function checkVsepr(challenge, x, e, shape) {
    const info = vseprInfo(challenge.x, challenge.e);
    if (x === challenge.x && e === challenge.e && shape === info.shape)
        return {
            ok: true,
            message: `Esatto: ${challenge.formula} è ${info.notation}, geometria elettronica ${info.electron}, molecola ${info.shape}. Angolo: ${info.angle}.`
        };
    if (x === challenge.x && e === challenge.e)
        return {
            ok: false,
            message:
                shape === info.electron && info.electron !== info.shape
                    ? `I domini sono giusti, ma «${shape}» è la disposizione di tutti i domini. La forma della molecola considera solo gli atomi: le coppie solitarie non si vedono.`
                    : challenge.e === 0
                      ? `I domini sono giusti (${info.notation}). Senza coppie solitarie la forma coincide con la geometria elettronica: quale disposizione tiene ${challenge.x} domini il più lontano possibile?`
                      : `I domini sono giusti (${info.notation}). Ricontrolla il nome della forma: con ${challenge.e} ${challenge.e === 1 ? 'coppia solitaria' : 'coppie solitarie'} gli atomi non occupano tutte le posizioni della geometria ${info.electron}.`
        };
    if (challenge.multiple && x === challenge.x + challenge.multiple)
        return {
            ok: false,
            message:
                'Hai contato un legame multiplo come due domini. Un doppio o un triplo legame occupa una sola direzione: conta come un dominio.'
        };
    if (x === challenge.x)
        return {
            ok: false,
            message:
                'Gli atomi legati sono giusti. Ricontrolla le coppie solitarie dell’atomo centrale nella descrizione della struttura di Lewis.'
        };
    if (e === challenge.e)
        return {
            ok: false,
            message:
                'Le coppie solitarie sono giuste. Conta gli atomi legati all’atomo centrale, non gli elettroni dei legami.'
        };
    return {
        ok: false,
        message:
            'Riparti dalla struttura di Lewis: un dominio per ogni atomo legato e uno per ogni coppia solitaria dell’atomo centrale.'
    };
}

/** Unit vectors of the electron domains; lone pairs take the positions with fewer 90° neighbours. */
export function vseprPositions(x, e) {
    if (!vseprValid(x, e)) return null;
    const n = x + e,
        s = Math.sqrt(3);
    const base = {
        2: [
            [1, 0, 0],
            [-1, 0, 0]
        ],
        3: [
            [0, 1, 0],
            [-0.8660254, -0.5, 0],
            [0.8660254, -0.5, 0]
        ],
        4: [
            [1 / s, 1 / s, 1 / s],
            [1 / s, -1 / s, -1 / s],
            [-1 / s, 1 / s, -1 / s],
            [-1 / s, -1 / s, 1 / s]
        ],
        5: [
            [0, 1, 0],
            [0, -1, 0],
            [1, 0, 0],
            [-0.5, 0, 0.8660254],
            [-0.5, 0, -0.8660254]
        ],
        6: [
            [0, 1, 0],
            [0, -1, 0],
            [1, 0, 0],
            [-1, 0, 0],
            [0, 0, 1],
            [0, 0, -1]
        ]
    }[n];
    const lone =
        n === 5 ? [2, 3, 4].slice(0, e) : n === 6 ? [0, 1].slice(0, e) : Array.from({ length: e }, (_, i) => i);
    return { atoms: base.filter((_, i) => !lone.includes(i)), lonePairs: lone.map(i => base[i]) };
}
