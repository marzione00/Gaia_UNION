// Visual families inspired by Haegemonia; source maps are external NASA products.
// These are fictional worlds using Solar System analogues, not surveyed exoplanets.
export const PLANET_TYPES = Object.freeze({
    terrestrial: {
        name: 'Terrestre',
        texture: 'earth',
        biome: 'simbiosi',
        kind: 1,
        atmosphere: [0.11, 0.36, 0.81],
        clouds: true,
        ocean: true,
        solid: true
    },
    oceanic: {
        name: 'Oceanico',
        texture: 'earth-winter',
        biome: 'marea',
        kind: 2,
        atmosphere: [0.1, 0.36, 0.78],
        clouds: true,
        ocean: true,
        solid: true
    },
    desert: {
        name: 'Desertico',
        texture: 'mars',
        biome: 'esodo',
        kind: 3,
        atmosphere: [0.42, 0.24, 0.11],
        solid: true
    },
    rocky: { name: 'Roccioso', texture: 'mercury', biome: 'esodo', kind: 3, solid: true },
    barren: { name: 'Craterizzato', texture: 'moon', biome: 'esodo', kind: 3, solid: true },
    arctic: { name: 'Glaciale', texture: 'europa', biome: 'marea', kind: 2, solid: true },
    volcanic: { name: 'Vulcanico', texture: 'io', biome: 'esodo', kind: 4, solid: true },
    acid: {
        name: 'Atmosfera acida',
        texture: 'venus',
        biome: 'esodo',
        kind: 3,
        atmosphere: [0.65, 0.4, 0.15],
        solid: true
    },
    gas: {
        name: 'Gigante gassoso',
        texture: 'jupiter',
        biome: null,
        kind: 0,
        atmosphere: [0.35, 0.28, 0.2],
        solid: false
    },
    ringed: {
        name: 'Gigante con anelli',
        texture: 'saturn',
        biome: null,
        kind: 0,
        atmosphere: [0.45, 0.37, 0.22],
        solid: false
    },
    icegiant: {
        name: 'Gigante ghiacciato',
        texture: 'neptune',
        biome: null,
        kind: 0,
        atmosphere: [0.08, 0.2, 0.68],
        solid: false
    }
});
