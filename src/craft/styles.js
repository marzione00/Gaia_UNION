/** Construction styles of the stations and ships. Each discipline has its own colours and its own way of
 * building: mathematics uses faceted hulls and polyhedra, physics coils and antennas, chemistry pipes,
 * tanks and hazard stripes, biology smooth pods and green glass. The civil style is the one of the
 * traffic between systems (gates, freighters, passenger ships). */
export const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).concat(1);
const STYLES = {
    matematica: {
        key: 'matematica',
        name: 'Matematica',
        accent: hex('#f2b766'),
        hull: [0.55, 0.54, 0.52, 1],
        dark: [0.14, 0.13, 0.12, 1],
        steel: [0.36, 0.35, 0.34, 1],
        trim: [0.72, 0.55, 0.26, 1],
        glass: [0.12, 0.1, 0.06, 1],
        window: [1, 0.8, 0.5, 1],
        panel: [0.07, 0.08, 0.15, 1],
        seg: n => (n <= 8 ? 6 : n <= 20 ? 8 : 12),
        facets: 1
    },
    fisica: {
        key: 'fisica',
        name: 'Fisica',
        accent: hex('#7fb2ff'),
        hull: [0.5, 0.53, 0.57, 1],
        dark: [0.12, 0.14, 0.17, 1],
        steel: [0.32, 0.35, 0.4, 1],
        trim: [0.62, 0.45, 0.22, 1],
        glass: [0.05, 0.12, 0.18, 1],
        window: [0.6, 0.85, 1, 1],
        panel: [0.04, 0.08, 0.22, 1],
        seg: n => n,
        coils: 1
    },
    chimica: {
        key: 'chimica',
        name: 'Chimica',
        accent: hex('#b49cff'),
        hull: [0.52, 0.5, 0.54, 1],
        dark: [0.13, 0.12, 0.15, 1],
        steel: [0.34, 0.33, 0.37, 1],
        trim: [0.85, 0.7, 0.15, 1],
        glass: [0.1, 0.06, 0.16, 1],
        window: [1, 0.76, 0.52, 1],
        panel: [0.06, 0.07, 0.18, 1],
        seg: n => n,
        pipes: 1
    },
    biologia: {
        key: 'biologia',
        name: 'Biologia',
        accent: hex('#6fd3a0'),
        hull: [0.56, 0.57, 0.53, 1],
        dark: [0.11, 0.14, 0.12, 1],
        steel: [0.34, 0.37, 0.35, 1],
        trim: [0.6, 0.5, 0.3, 1],
        glass: [0.16, 0.42, 0.26, 1],
        window: [0.8, 1, 0.7, 1],
        panel: [0.05, 0.1, 0.12, 1],
        seg: n => Math.round(n * 1.4),
        smooth: 1
    },
    civile: {
        key: 'civile',
        name: 'Traffico civile',
        accent: hex('#ff9466'),
        hull: [0.52, 0.52, 0.52, 1],
        dark: [0.14, 0.14, 0.14, 1],
        steel: [0.35, 0.35, 0.37, 1],
        trim: [0.9, 0.75, 0.2, 1],
        glass: [0.06, 0.1, 0.14, 1],
        window: [1, 0.82, 0.55, 1],
        panel: [0.05, 0.09, 0.2, 1],
        seg: n => n,
        civil: 1
    },
    // Defence fleet (1.47.0): dark armour in charcoal and gunmetal, joints and blade edges in the fleet
    // colour, amber windows and engines, pale blue shields.
    difesa: {
        key: 'difesa',
        name: 'Flotta di difesa',
        accent: hex('#e8665a'),
        hull: [0.17, 0.175, 0.19, 1],
        dark: [0.06, 0.062, 0.07, 1],
        steel: [0.3, 0.31, 0.33, 1],
        trim: [0.86, 0.3, 0.12, 1],
        glass: [0.05, 0.04, 0.03, 1],
        window: [1, 0.58, 0.28, 1],
        panel: [0.06, 0.05, 0.05, 1],
        engine: [1, 0.62, 0.28, 1],
        seg: n => n,
        armour: 1
    }
};
export const DISCIPLINE_STYLES = ['matematica', 'fisica', 'chimica', 'biologia'];
/** Style by key; `field` is the colour of the gate field, which takes the discipline of its system. */
export function style(key, field = null) {
    const s = STYLES[key];
    return field ? { ...s, field } : s;
}
/** The styles of the stations and ships of the catalogue; the defence style is used only by the fleet. */
export const STYLE_KEYS = ['matematica', 'fisica', 'chimica', 'biologia', 'civile'];
export const DEFENCE_STYLE = 'difesa';
