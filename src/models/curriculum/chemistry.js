/** The models of the units of chemistry: one curve for each unit, with its domain and its parameters. The fields are
 * described in src/models/curriculum.js. */
import { A, B, pi, R } from './parts.js';

export const chemistryModels = {
    // Chemistry. Concentrations use ideal activities unless explicitly noted.
    'chemistry-01': {
        formula: 'ρ = m/V',
        xLabel: 'Volume',
        xUnit: 'cm³',
        yLabel: 'Densità',
        yUnit: 'g/cm³',
        domain: [1, 10],
        controls: [A('Massa', 'g', 1, 30, 1, 10)],
        fn: (x, p) => p.a / x,
        fixture: [2, 5]
    },
    'chemistry-02': {
        formula: 'm_media = x m₁+(1-x)m₂',
        xLabel: 'Frazione isotopo 1',
        xUnit: '1',
        yLabel: 'Massa media',
        yUnit: 'u',
        domain: [0, 1],
        controls: [A('Massa isotopo 1', 'u', 8, 12, 1, 10), B('Massa isotopo 2', 'u', 13, 16, 1, 14)],
        fn: (x, p) => x * p.a + (1 - x) * p.b,
        fixture: [0.25, 13],
        kind: 'atoms'
    },
    'chemistry-03': {
        formula: 'n = m/M',
        xLabel: 'Massa',
        xUnit: 'g',
        yLabel: 'Quantità di sostanza',
        yUnit: 'mol',
        domain: [0, 100],
        controls: [A('Massa molare', 'g/mol', 10, 100, 2, 18)],
        fn: (x, p) => x / p.a,
        fixture: [36, 2],
        kind: 'atoms'
    },
    'chemistry-04': {
        formula: 'ΔE = 13,6 Z²(1-1/n²)',
        xLabel: 'Livello iniziale n',
        xUnit: '1',
        yLabel: 'Energia emessa',
        yUnit: 'eV',
        domain: [2, 6],
        controls: [A('Numero atomico Z', '1', 1, 3, 1, 1)],
        fn: (x, p) => 13.6 * p.a * p.a * (1 - 1 / (x * x)),
        fixture: [2, 10.2],
        discrete: true,
        kind: 'levels'
    },
    'chemistry-05': {
        formula: 'r = 52,9 n²/Z_eff',
        xLabel: 'Carica efficace',
        xUnit: '1',
        yLabel: 'Raggio del modello',
        yUnit: 'pm',
        domain: [1, 10],
        controls: [A('Livello n', '1', 1, 4, 1, 1)],
        fn: (x, p) => (52.9 * p.a * p.a) / x,
        fixture: [2, 26.45],
        kind: 'atoms'
    },
    'chemistry-06': {
        formula: 'U = -138,935456 |z₁z₂| / r',
        xLabel: 'Distanza ionica',
        xUnit: 'nm',
        yLabel: 'Energia molare',
        yUnit: 'kJ/mol',
        domain: [0.2, 2],
        controls: [A('Prodotto |z₁z₂|', '1', 1, 4, 1, 1)],
        fn: (x, p) => (-138.935456 * p.a) / x,
        fixture: [1, -138.935456],
        kind: 'bond'
    },
    'chemistry-07': {
        formula: 'U = D(1-exp(-b(r/r₀-1)))²-D',
        xLabel: 'Distanza r/r₀',
        xUnit: '1',
        yLabel: 'Potenziale di Morse',
        yUnit: 'kJ/mol',
        domain: [0.4, 3],
        controls: [A('Profondità D', 'kJ/mol', 50, 200, 25, 100), B('Larghezza b', '1', 1, 3, 0.5, 2)],
        fn: (x, p) => p.a * (1 - Math.exp(-p.b * (x - 1))) ** 2 - p.a,
        fixture: [1, -100],
        kind: 'bond'
    },
    'chemistry-08': {
        formula: 'd = √(2 l²(1-cos θ))',
        xLabel: 'Angolo θ',
        xUnit: '°',
        yLabel: 'Distanza terminali',
        yUnit: 'Å',
        domain: [0, 180],
        controls: [A('Lunghezza legame l', 'Å', 0.5, 2, 0.1, 1)],
        fn: (x, p) => Math.sqrt(Math.max(0, 2 * p.a * p.a * (1 - Math.cos((x * pi) / 180)))),
        fixture: [60, 1],
        kind: 'molecule'
    },
    'chemistry-09': {
        formula: 'U = 4ε[(σ/r)^12-(σ/r)^6]',
        xLabel: 'Distanza',
        xUnit: 'u.l.',
        yLabel: 'Potenziale LJ',
        yUnit: 'u.E.',
        domain: [0.8, 3],
        controls: [A('Profondità ε', 'u.E.', 0.5, 3, 0.5, 1), B('Lunghezza σ', 'u.l.', 0.5, 1.2, 0.1, 1)],
        fn: (x, p) => 4 * p.a * ((p.b / x) ** 12 - (p.b / x) ** 6),
        fixture: [1, 0],
        kind: 'bond'
    },
    'chemistry-10': {
        formula: 'V = nRT/p; p=1 atm',
        xLabel: 'Temperatura',
        xUnit: 'K',
        yLabel: 'Volume ideale',
        yUnit: 'L',
        domain: [200, 600],
        controls: [A('Quantità n', 'mol', 0.5, 3, 0.5, 1)],
        fn: (x, p) => p.a * 0.082057366 * x,
        fixture: [300, 24.6172098]
    },
    'chemistry-11': {
        formula: 'Q = mL',
        xLabel: 'Massa',
        xUnit: 'kg',
        yLabel: 'Calore di transizione',
        yUnit: 'kJ',
        domain: [0, 2],
        controls: [A('Calore latente L', 'kJ/kg', 100, 500, 10, 334)],
        fn: (x, p) => p.a * x,
        fixture: [0.5, 167]
    },
    'chemistry-12': {
        formula: 'C_f = C_i V_i/V_f',
        xLabel: 'Volume finale',
        xUnit: 'L',
        yLabel: 'Concentrazione finale',
        yUnit: 'mol/L',
        domain: [0.1, 2],
        controls: [
            A('Concentrazione iniziale', 'mol/L', 0.5, 3, 0.5, 1),
            B('Volume iniziale', 'L', 0.05, 0.2, 0.05, 0.1)
        ],
        fn: (x, p) => (x >= p.b ? (p.a * p.b) / x : null),
        fixture: [0.5, 0.2]
    },
    'chemistry-13': {
        formula: 's(s+c)=K_sp; asse x = log₁₀ K_sp',
        xLabel: 'log₁₀ K_sp',
        xUnit: '1',
        yLabel: 'Solubilità s',
        yUnit: 'mol/L',
        domain: [-12, -2],
        controls: [A('Ione comune c', 'mol/L', 0, 0.01, 0.001, 0)],
        fn: (x, p) => {
            const k = 10 ** x;
            return (2 * k) / (Math.sqrt(p.a * p.a + 4 * k) + p.a);
        },
        fixture: [-8, 0.0001]
    },
    'chemistry-14': {
        formula: '2 H₂ + O₂ → 2 H₂O; n_acqua = min(n_H₂, 2n_O₂)',
        xLabel: 'Idrogeno iniziale',
        xUnit: 'mol',
        yLabel: 'Acqua teorica',
        yUnit: 'mol',
        domain: [0, 10],
        controls: [A('Ossigeno iniziale', 'mol', 0.5, 4, 0.5, 2)],
        fn: (x, p) => Math.min(x, 2 * p.a),
        fixture: [6, 4],
        kind: 'molecule'
    },
    'chemistry-15': {
        formula: 'm_reale = resa × m_teorica / 100',
        xLabel: 'Massa teorica',
        xUnit: 'g',
        yLabel: 'Massa ottenuta',
        yUnit: 'g',
        domain: [0, 100],
        controls: [A('Resa', '%', 10, 100, 5, 75)],
        fn: (x, p) => (p.a * x) / 100,
        fixture: [40, 30]
    },
    'chemistry-16': {
        formula: 'q_reazione = -m c ΔT; c=4,184 J/(g K)',
        xLabel: 'Aumento temperatura',
        xUnit: 'K',
        yLabel: 'Calore reazione',
        yUnit: 'kJ',
        domain: [0, 20],
        controls: [A('Massa soluzione', 'g', 50, 500, 50, 100)],
        fn: (x, p) => (-p.a * 4.184 * x) / 1000,
        fixture: [10, -4.184]
    },
    'chemistry-17': {
        formula: '[A](t) = [A]₀ exp(-kt)',
        xLabel: 'Tempo',
        xUnit: 'min',
        yLabel: 'Concentrazione reagente',
        yUnit: 'mol/L',
        domain: [0, 20],
        controls: [
            A('Concentrazione iniziale', 'mol/L', 0.5, 3, 0.5, 1),
            B('Costante k', '1/min', 0.05, 0.5, 0.05, 0.2)
        ],
        fn: (x, p) => p.a * Math.exp(-p.b * x),
        fixture: [0, 1]
    },
    'chemistry-18': {
        formula: 'k(T) = A exp(-E_a/(RT))',
        xLabel: 'Temperatura',
        xUnit: 'K',
        yLabel: 'Costante cinetica',
        yUnit: '1/s',
        domain: [250, 800],
        controls: [A('Fattore A', '1/s', 1e5, 2e6, 1e5, 1e6), B('Energia attivazione', 'kJ/mol', 20, 80, 5, 50)],
        fn: (x, p) => p.a * Math.exp((-p.b * 1000) / (R * x)),
        fixture: [500, 5.979129887968594]
    },
    'chemistry-19': {
        formula: '[B]_eq = C_tot K/(1+K)',
        xLabel: 'Costante K',
        xUnit: '1',
        yLabel: 'Concentrazione B',
        yUnit: 'mol/L',
        domain: [0.01, 10],
        controls: [A('Concentrazione totale', 'mol/L', 0.5, 3, 0.5, 1)],
        fn: (x, p) => (p.a * x) / (1 + x),
        fixture: [1, 0.5]
    },
    'chemistry-20': {
        formula: 'K(T) = K₀ exp[-ΔH/R(1/T-1/T₀)]',
        xLabel: 'Temperatura',
        xUnit: 'K',
        yLabel: 'Costante K',
        yUnit: '1',
        domain: [273, 500],
        controls: [A('K₀ a 298,15 K', '1', 0.5, 3, 0.5, 1), B('Entalpia ΔH', 'kJ/mol', -40, 40, 10, 20)],
        fn: (x, p) => p.a * Math.exp(((-p.b * 1000) / R) * (1 / x - 1 / 298.15)),
        fixture: [298.15, 1]
    },
    'chemistry-21': {
        formula: '[H⁺]=(C+√(C²+4K_w))/2; pH=-log₁₀[H⁺]',
        xLabel: '-log₁₀ C',
        xUnit: '1',
        yLabel: 'pH ideale',
        yUnit: '1',
        domain: [1, 9],
        controls: [A('pK_w', '1', 12, 16, 1, 14)],
        fn: (x, p) => -Math.log10((10 ** -x + Math.sqrt(10 ** (-2 * x) + 4 * 10 ** -p.a)) / 2),
        fixture: [3, 2.999999995657055]
    },
    'chemistry-22': {
        formula: 'pH = pK_a + log₁₀([A⁻]/[HA])',
        xLabel: 'Rapporto base/acido',
        xUnit: '1',
        yLabel: 'pH del tampone',
        yUnit: '1',
        domain: [0.1, 10],
        controls: [A('pK_a', '1', 3, 7, 0.2, 4.8)],
        fn: (x, p) => p.a + Math.log10(x),
        fixture: [1, 4.8]
    },
    'chemistry-23': {
        formula: 'E = E° - (0,05915935/n) log₁₀ Q',
        xLabel: 'Quoziente Q',
        xUnit: '1',
        yLabel: 'Potenziale a 298,15 K',
        yUnit: 'V',
        domain: [0.01, 10],
        controls: [A('Potenziale standard', 'V', -0.5, 2, 0.1, 1), B('Elettroni n', '1', 1, 4, 1, 2)],
        fn: (x, p) => p.a - (0.05915935 / p.b) * Math.log10(x),
        fixture: [1, 1]
    },
    'chemistry-24': {
        formula: 'C_nH_(2n+2): O₂ richiesto = m(3n+1)/2',
        xLabel: 'Atomi C per molecola',
        xUnit: '1',
        yLabel: 'Ossigeno richiesto',
        yUnit: 'mol',
        domain: [1, 12],
        controls: [A('Alcano m', 'mol', 0.5, 3, 0.5, 1)],
        fn: (x, p) => (p.a * (3 * x + 1)) / 2,
        fixture: [2, 3.5],
        discrete: true,
        kind: 'chain'
    },
    'chemistry-25': {
        formula: 'M_catena ≈ n M_unità',
        xLabel: 'Grado polimerizzazione',
        xUnit: '1',
        yLabel: 'Massa molare catena',
        yUnit: 'g/mol',
        domain: [1, 100],
        controls: [A('Massa unità ripetitiva', 'g/mol', 10, 100, 2, 28)],
        fn: (x, p) => p.a * x,
        fixture: [10, 280],
        discrete: true,
        kind: 'chain'
    }
};
