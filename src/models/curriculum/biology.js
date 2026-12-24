/** The models of the units of biology: one curve for each unit, with its domain and its parameters. The fields are
 * described in src/models/curriculum.js. */
import { A, B, R } from './parts.js';

export const biologyModels = {
    // Biology: analytical teaching models, not clinical or ecological forecasts.
    'biology-01': {
        formula: 'T_eb = 1/(1/373,15 - R ln(p/101,325)/ΔH) - 273,15',
        xLabel: 'Pressione p',
        xUnit: 'kPa',
        yLabel: 'Temperatura di ebollizione',
        yUnit: '°C',
        domain: [1, 1000],
        controls: [A('Entalpia di vaporizzazione', 'kJ/mol', 38, 44, 0.1, 40.7)],
        fn: (x, p) => 1 / (1 / 373.15 - (R * Math.log(x / 101.325)) / (p.a * 1000)) - 273.15,
        fixture: [101.325, 1 / (1 / 373.15) - 273.15],
        kind: 'planet'
    },
    'biology-02': {
        formula: 'S/V = 6/d; d = a × fattore',
        xLabel: 'Fattore scala',
        xUnit: '1',
        yLabel: 'Superficie/volume',
        yUnit: '1/μm',
        domain: [0.5, 10],
        controls: [A('Diametro riferimento', 'μm', 1, 20, 1, 10)],
        fn: (x, p) => 6 / (p.a * x),
        fixture: [2, 0.3],
        kind: 'cell'
    },
    'biology-03': {
        formula: 'c_int/c_est = 1 - exp(-3Pt/r)',
        xLabel: 'Tempo t',
        xUnit: 'h',
        yLabel: 'Frazione di equilibrio',
        yUnit: '1',
        domain: [0, 24],
        controls: [A('Raggio r', 'nm', 25, 500, 25, 50), B('Permeabilità P', '10⁻¹⁰ cm/s', 0.1, 10, 0.1, 1)],
        fn: (x, p) => -Math.expm1((-10.8 * p.b * x) / p.a),
        fixture: [1, -Math.expm1(-0.216)],
        kind: 'cell'
    },
    'biology-04': {
        formula: 'k/A = exp(-E_a/(RT))',
        xLabel: 'Temperatura T',
        xUnit: 'K',
        yLabel: 'Velocità relativa',
        yUnit: '1',
        domain: [10, 300],
        controls: [A('Energia di attivazione', 'kJ/mol', 0, 10, 0.5, 2)],
        fn: (x, p) => Math.exp((-p.a * 1000) / (R * x)),
        fixture: [100, Math.exp(-2000 / (R * 100))],
        kind: 'molecule'
    },
    'biology-05': {
        formula: 'M_org = flusso × frazione × tempo',
        xLabel: 'Tempo',
        xUnit: 'milioni di anni',
        yLabel: 'Materia organica consegnata',
        yUnit: '10¹⁵ kg',
        domain: [0, 500],
        controls: [A('Flusso di materia', '10⁶ kg/anno', 1, 100, 1, 10), B('Frazione organica', '%', 0.1, 5, 0.1, 2)],
        fn: (x, p) => p.a * p.b * x * 1e-5,
        fixture: [100, 0.02],
        kind: 'planet'
    },
    'biology-06': {
        formula: 'ee_n = ee₀gⁿ/√(1+ee₀²(g²ⁿ-1))',
        xLabel: 'Cicli n',
        xUnit: '1',
        yLabel: 'Eccesso enantiomerico',
        yUnit: '%',
        domain: [0, 10],
        controls: [A('Eccesso iniziale ee₀', '%', 0.1, 10, 0.1, 1), B('Guadagno per ciclo g', '1', 1, 5, 0.5, 3)],
        fn: (x, p) => (((p.a / 100) * p.b ** x) / Math.sqrt(1 + (p.a / 100) ** 2 * (p.b ** (2 * x) - 1))) * 100,
        fixture: [3, (0.27 / Math.sqrt(1 + 1e-4 * 728)) * 100],
        discrete: true,
        kind: 'bars'
    },
    'biology-07': {
        formula: 'c(t) = (P/k)(1 - exp(-kt)), k = ln2/t½',
        xLabel: 'Tempo',
        xUnit: 'anni',
        yLabel: 'Concentrazione',
        yUnit: 'μmol/L',
        domain: [0, 200],
        controls: [
            A('Produzione P', 'μmol/(L·anno)', 0.1, 10, 0.1, 1),
            B('Tempo di dimezzamento t½', 'anni', 1, 100, 1, 20)
        ],
        fn: (x, p) => ((p.a * p.b) / Math.LN2) * -Math.expm1((-Math.LN2 / p.b) * x),
        fixture: [50, (20 / Math.LN2) * -Math.expm1(-Math.LN2 * 2.5)],
        kind: 'molecule'
    },
    'biology-08': {
        formula: 'v = V_max [S]/(K_m+[S])',
        xLabel: 'Substrato',
        xUnit: 'mmol/L',
        yLabel: 'Velocità iniziale',
        yUnit: 'μmol/min',
        domain: [0, 10],
        controls: [A('Velocità massima', 'μmol/min', 5, 30, 5, 10), B('Costante K_m', 'mmol/L', 0.5, 5, 0.5, 2)],
        fn: (x, p) => (p.a * x) / (p.b + x),
        fixture: [2, 5],
        kind: 'molecule'
    },
    'biology-09': {
        formula: 'ΔG = ΔG° - 4RT ln10·log p(H₂) + RT ln10·log(p(CH₄)/p(CO₂)); ΔG° = -130,6 kJ/mol',
        xLabel: 'log₁₀ p(H₂)',
        xUnit: 'bar',
        yLabel: 'Energia di Gibbs',
        yUnit: 'kJ/mol',
        domain: [-8, 0],
        controls: [A('log₁₀ p(CH₄)/p(CO₂)', '1', -6, 2, 1, 0)],
        fn: (x, p) => -130.62 - (4 * R * 298.15 * Math.LN10 * x) / 1000 + (R * 298.15 * Math.LN10 * p.a) / 1000,
        fixture: [-4, -130.62 + (4 * R * 298.15 * Math.LN10 * 4) / 1000],
        kind: 'molecule'
    },
    'biology-10': {
        formula: 'N_n = N₀ (1+f)ⁿ',
        xLabel: 'Cicli di copiatura',
        xUnit: '1',
        yLabel: 'Molecole di RNA',
        yUnit: 'molecole',
        domain: [0, 12],
        controls: [A('Molecole iniziali', 'molecole', 1, 5, 1, 1), B('Frazione copiata f', '1', 0.1, 1, 0.1, 1)],
        fn: (x, p) => p.a * (1 + p.b) ** x,
        fixture: [3, 8],
        discrete: true,
        kind: 'helix'
    },
    'biology-11': {
        formula: 'm(t) = α/δ (1-exp(-δt)), m(0)=0',
        xLabel: 'Tempo',
        xUnit: 'min',
        yLabel: 'mRNA atteso',
        yUnit: 'molecole',
        domain: [0, 20],
        controls: [A('Produzione α', 'molecole/min', 1, 10, 1, 5), B('Degradazione δ', '1/min', 0.1, 1, 0.1, 0.2)],
        fn: (x, p) => (p.a / p.b) * -Math.expm1(-p.b * x),
        fixture: [0, 0],
        kind: 'helix'
    },
    'biology-12': {
        formula: 'P(almeno un errore) = 1-(1-μ)^n',
        xLabel: 'Siti copiati n',
        xUnit: '1',
        yLabel: 'Probabilità di almeno un errore',
        yUnit: '1',
        domain: [0, 10000],
        controls: [A('Errore per sito μ', '1', 0.00001, 0.001, 0.00001, 0.0001)],
        fn: (x, p) => -Math.expm1(x * Math.log1p(-p.a)),
        fixture: [1, 0.0001],
        discrete: true
    },
    'biology-13': {
        formula: 'p′ = p(1+s)/(1+sp)',
        xLabel: 'Frequenza prima p',
        xUnit: '1',
        yLabel: 'Frequenza dopo selezione',
        yUnit: '1',
        domain: [0, 1],
        controls: [A('Vantaggio s', '1', -0.8, 1, 0.1, 0.2)],
        fn: (x, p) => (x * (1 + p.a)) / (1 + p.a * x),
        fixture: [0.5, 6 / 11]
    },
    'biology-14': {
        formula: 'σ_p = √(p(1-p)/(2N))',
        xLabel: 'Frequenza p',
        xUnit: '1',
        yLabel: 'Deviazione dopo deriva',
        yUnit: '1',
        domain: [0, 1],
        controls: [A('Dimensione diploide N', 'individui', 10, 1000, 10, 100)],
        fn: (x, p) => Math.sqrt((x * (1 - x)) / (2 * p.a)),
        fixture: [0.5, Math.sqrt(0.00125)]
    },
    'biology-15': {
        formula: 'Differenze attese = L × 3/4(1-exp(-4d/3))',
        xLabel: 'Divergenza d',
        xUnit: 'sostituzioni/sito',
        yLabel: 'Siti diversi attesi',
        yUnit: 'siti',
        domain: [0, 3],
        controls: [A('Lunghezza sequenza L', 'siti', 20, 1000, 20, 100)],
        fn: (x, p) => p.a * 0.75 * -Math.expm1((-4 * x) / 3),
        fixture: [0, 0],
        kind: 'helix'
    },
    'biology-16': {
        formula: 't = (t½/ln2)·ln(1 + D/P)',
        xLabel: 'Rapporto figlio/padre D/P',
        xUnit: '1',
        yLabel: 'Età',
        yUnit: 'miliardi di anni',
        domain: [0, 2],
        controls: [A('Tempo di dimezzamento', 'miliardi di anni', 0.1, 50, 0.1, 1.25)],
        fn: (x, p) => (p.a / Math.LN2) * Math.log1p(x),
        fixture: [1, 1.25],
        kind: 'curve'
    },
    'biology-17': {
        formula: 'O₂(t) = Sτ(1 - exp(-t/τ))',
        xLabel: 'Tempo',
        xUnit: 'milioni di anni',
        yLabel: 'Ossigeno accumulato',
        yUnit: 'u.a.',
        domain: [0, 500],
        controls: [
            A('Sorgente netta S', 'u.a./milione di anni', 0.1, 5, 0.1, 1),
            B('Tempo di permanenza τ', 'milioni di anni', 5, 200, 5, 50)
        ],
        fn: (x, p) => p.a * p.b * -Math.expm1(-x / p.b),
        fixture: [100, 50 * -Math.expm1(-2)],
        kind: 'planet'
    },
    'biology-18': {
        formula: 'S = 10^(-D/D₁₀)',
        xLabel: 'Dose D',
        xUnit: 'kGy',
        yLabel: 'Frazione sopravvissuta',
        yUnit: '1',
        domain: [0, 30],
        controls: [A('Dose decimale D₁₀', 'kGy', 0.1, 15, 0.1, 10)],
        fn: (x, p) => 10 ** (-x / p.a),
        fixture: [10, 0.1],
        kind: 'population'
    },
    'biology-19': {
        formula: 'ATP = resa × glucosio',
        xLabel: 'Glucosio utilizzato',
        xUnit: 'mmol',
        yLabel: 'ATP nel bilancio',
        yUnit: 'mmol',
        domain: [0, 10],
        controls: [A('Resa assunta', 'mol/mol', 2, 32, 2, 30)],
        fn: (x, p) => p.a * x,
        fixture: [2, 60]
    },
    'biology-20': {
        formula: 'Assimilazione = A_max I/(K+I)-R_d; R_d=2',
        xLabel: 'Luce I',
        xUnit: 'μmol/(m² s)',
        yLabel: 'Assimilazione netta',
        yUnit: 'μmol/(m² s)',
        domain: [0, 1000],
        controls: [
            A('Assimilazione massima', 'μmol/(m² s)', 10, 30, 5, 20),
            B('Scala luminosa K', 'μmol/(m² s)', 100, 400, 50, 200)
        ],
        fn: (x, p) => (p.a * x) / (p.b + x) - 2,
        fixture: [200, 8]
    },
    'biology-21': {
        formula: 'N = K/[1+(K/10-1) exp(-rt)]',
        xLabel: 'Tempo',
        xUnit: 'u.t.',
        yLabel: 'Popolazione',
        yUnit: 'individui',
        domain: [0, 30],
        controls: [A('Capacità K', 'individui', 20, 200, 10, 100), B('Tasso r', '1/u.t.', 0.1, 0.6, 0.1, 0.3)],
        fn: (x, p) => p.a / (1 + (p.a / 10 - 1) * Math.exp(-p.b * x)),
        fixture: [0, 10],
        kind: 'population'
    },
    'biology-22': {
        formula: 'd = √(L/S_eff)',
        xLabel: 'Luminosità L',
        xUnit: 'luminosità solari',
        yLabel: 'Distanza',
        yUnit: 'UA',
        domain: [0.01, 4],
        controls: [A('Flusso efficace S_eff', 'flussi terrestri', 0.3, 1.2, 0.05, 1)],
        fn: (x, p) => Math.sqrt(x / p.a),
        fixture: [1, 1],
        kind: 'orbit'
    },
    'biology-23': {
        formula: 'T_s = T_e (1 + 3τ/4)^(1/4) - 273,15',
        xLabel: 'Profondità ottica τ',
        xUnit: '1',
        yLabel: 'Temperatura superficiale',
        yUnit: '°C',
        domain: [0, 100],
        controls: [A('Temperatura di equilibrio T_e', 'K', 150, 320, 1, 255)],
        fn: (x, p) => p.a * (1 + 0.75 * x) ** 0.25 - 273.15,
        fixture: [1, 255 * 1.75 ** 0.25 - 273.15],
        kind: 'planet'
    },
    'biology-24': {
        formula: 'P = 365,25 √(a³/M) giorni',
        xLabel: 'Semiasse maggiore a',
        xUnit: 'UA',
        yLabel: 'Periodo orbitale',
        yUnit: 'giorni',
        domain: [0.01, 0.3],
        controls: [A('Massa della stella', 'masse solari', 0.08, 1, 0.01, 0.12)],
        fn: (x, p) => 365.25 * Math.sqrt(x ** 3 / p.a),
        fixture: [0.0485, 365.25 * Math.sqrt(0.0485 ** 3 / 0.12)],
        kind: 'orbit'
    },
    'biology-25': {
        formula: 'T = [917L(1-A)/σ]^(1/4)-273,15',
        xLabel: 'Luminosità L',
        xUnit: '1',
        yLabel: 'Temperatura radiativa',
        yUnit: '°C',
        domain: [0.6, 1.6],
        controls: [A('Albedo A', '1', 0.1, 0.9, 0.05, 0.5)],
        fn: (x, p) => ((917 * x * (1 - p.a)) / 5.67e-8) ** 0.25 - 273.15,
        fixture: [1, ((917 * 0.5) / 5.67e-8) ** 0.25 - 273.15],
        kind: 'planet'
    },
    'biology-26': {
        formula: 'GEL = V/(4πR²)',
        xLabel: "Volume d'acqua V",
        xUnit: 'milioni di km³',
        yLabel: 'Strato globale equivalente',
        yUnit: 'm',
        domain: [0, 50],
        controls: [A('Raggio del pianeta R', 'km', 2000, 7000, 10, 3389.5)],
        fn: (x, p) => (x * 1e15) / (4 * Math.PI * (p.a * 1e3) ** 2),
        fixture: [20, 2e16 / (4 * Math.PI * 3389500 ** 2)],
        kind: 'planet'
    },
    'biology-27': {
        formula: 'c(t) = c₀ exp(-t/τ)',
        xLabel: 'Tempo',
        xUnit: 'anni',
        yLabel: 'Metano residuo',
        yUnit: 'ppb',
        domain: [0, 2000],
        controls: [
            A('Concentrazione iniziale c₀', 'ppb', 0.1, 50, 0.1, 10),
            B('Tempo di vita τ', 'anni', 10, 1000, 10, 300)
        ],
        fn: (x, p) => p.a * Math.exp(-x / p.b),
        fixture: [300, 10 * Math.exp(-1)],
        kind: 'planet'
    },
    'biology-28': {
        formula: 'p = ρ g h',
        xLabel: 'Profondità h',
        xUnit: 'km',
        yLabel: 'Pressione',
        yUnit: 'MPa',
        domain: [0, 150],
        controls: [A('Gravità g', 'm/s²', 0.1, 2, 0.005, 1.315)],
        fn: (x, p) => p.a * x,
        fixture: [100, 131.5],
        kind: 'planet'
    },
    'biology-29': {
        formula: 'v_f = R √(8πGρ/3)',
        xLabel: 'Raggio R',
        xUnit: 'km',
        yLabel: 'Velocità di fuga',
        yUnit: 'm/s',
        domain: [100, 3000],
        controls: [A('Densità media ρ', 'g/cm³', 0.5, 4, 0.01, 1.61)],
        fn: (x, p) => x * 1e3 * Math.sqrt((8 * Math.PI * 6.6743e-11 * p.a * 1e3) / 3),
        fixture: [252.1, 252100 * Math.sqrt((8 * Math.PI * 6.6743e-11 * 1610) / 3)],
        kind: 'planet'
    },
    'biology-30': {
        formula: 'H = RT/(Mg)',
        xLabel: 'Temperatura T',
        xUnit: 'K',
        yLabel: 'Altezza di scala',
        yUnit: 'km',
        domain: [50, 300],
        controls: [A('Gravità g', 'm/s²', 0.5, 25, 0.01, 1.352), B('Massa molare M', 'g/mol', 2, 50, 1, 28)],
        fn: (x, p) => (R * x) / ((p.b / 1000) * p.a) / 1000,
        fixture: [94, (R * 94) / (0.028 * 1.352) / 1000],
        kind: 'planet'
    },
    'biology-31': {
        formula: 'δ = (R_p/R_s)²',
        xLabel: 'Raggio del pianeta',
        xUnit: 'raggi terrestri',
        yLabel: 'Profondità del transito',
        yUnit: 'ppm',
        domain: [0.5, 15],
        controls: [A('Raggio della stella', 'raggi solari', 0.1, 2, 0.01, 1)],
        fn: (x, p) => ((x * 6371) / (p.a * 695700)) ** 2 * 1e6,
        fixture: [1, (6371 / 695700) ** 2 * 1e6],
        kind: 'orbit'
    },
    'biology-32': {
        formula: 'ΔD = 2HR_p/R_s²',
        xLabel: 'Altezza di scala H',
        xUnit: 'km',
        yLabel: 'Segnale atmosferico',
        yUnit: 'ppm',
        domain: [5, 500],
        controls: [
            A('Raggio del pianeta', 'raggi terrestri', 0.5, 15, 0.1, 1),
            B('Raggio della stella', 'raggi solari', 0.1, 2, 0.01, 1)
        ],
        fn: (x, p) => ((2 * x * p.a * 6371) / (p.b * 695700) ** 2) * 1e6,
        fixture: [8.5, ((2 * 8.5 * 6371) / 695700 ** 2) * 1e6],
        kind: 'planet'
    },
    'biology-33': {
        formula: 'F = c/τ',
        xLabel: 'Tempo di vita τ',
        xUnit: 'anni',
        yLabel: 'Flusso necessario',
        yUnit: 'ppm/anno',
        domain: [1, 100],
        controls: [A('Abbondanza c', 'ppm', 0.1, 10, 0.1, 1.9)],
        fn: (x, p) => p.a / x,
        fixture: [10, 0.19],
        kind: 'planet'
    },
    'biology-34': {
        formula: 'S = 10^(-d·t/D₁₀)',
        xLabel: 'Tempo nello spazio',
        xUnit: 'anni',
        yLabel: 'Frazione sopravvissuta',
        yUnit: '1',
        domain: [0, 100],
        controls: [
            A('Dose annua d', 'Gy/anno', 0.1, 100, 0.1, 10),
            B('Dose decimale D₁₀', 'Gy', 100, 10000, 100, 1000)
        ],
        fn: (x, p) => 10 ** ((-p.a * x) / p.b),
        fixture: [10, 10 ** -0.1],
        kind: 'population'
    },
    'biology-35': {
        formula: 'N = (R* f_p n_e)(f_l f_i f_c) L',
        xLabel: 'Durata L',
        xUnit: 'anni',
        yLabel: 'Civiltà comunicanti',
        yUnit: '1',
        domain: [0, 100000],
        controls: [
            A('R* f_p n_e', 'pianeti abitabili/anno', 0.1, 10, 0.1, 1),
            B('f_l f_i f_c', '1', 0.0001, 1, 0.0001, 0.01)
        ],
        fn: (x, p) => p.a * p.b * x,
        fixture: [10000, 100],
        kind: 'curve'
    }
};
